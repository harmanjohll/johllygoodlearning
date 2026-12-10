/* NasLearn · English · Tomorrow and later (Primary 2 grammar)
   The simple future with will. Will and a doing word tell about the future,
   something that has not happened yet (Tomorrow I will swim. Sam will visit
   his grandmother.). After will the doing word stays as it is (will swim,
   not will swims, will swam or will swimming), and nothing goes in between
   (not I will to swim). Time words that point to the future (tomorrow,
   tonight, soon, later, next week, on Saturday), set against yesterday and
   every day, and the three times side by side (Yesterday I walked. Every day
   I walk. Tomorrow I will walk.), with the mixes P2 children make (Tomorrow
   I went; Yesterday I will go). Will not, and its short form won’t, with the
   apostrophe where the o of not was. Asking about the future (Will it rain
   tomorrow? What will you do on Sunday?), answering with will, and writing
   plans (On Saturday I will …).
   Builds on Yesterday and today (e-past: the past, and the doing word as it
   is after did), Happening now (e-ing: every day), Is or are? (e-agree: the s
   for one) and Short forms (e-short: the apostrophe in not words), which are
   pointed to, not taught again.
   Left out on purpose: going to, shall, will for offers and promises, will
   be and will have. The present for a fixed plan (Next week Ravi visits the
   zoo) is good English, so no screen marks it wrong: where the time line
   keeps a future time word, the event cannot be planned (feel better).
   Topic scenes (prefix wil): wil-clouds (grey clouds, no rain yet), wil-bed
   (a boy in bed thinking about a football match), wil-bus (an empty road at
   a bus stop), wil-swimbag (a girl with her swim bag, thinking about the
   pool), wil-week (a week from Monday to Sunday, with Wednesday as today),
   wil-car (Dad, Nas, a bucket and a dusty car), wil-phone (Nas calls
   Grandma). Topic CSS classes start with wil.
   Two widgets of its own, registered here:
     wil-line  a time line with three spots (Yesterday, Every day,
               Tomorrow). Tap a spot: the child walks there, the sentence
               below changes to match (walked, walks, will walk), and a line
               of words says the sentence. The time word can be held still
               (Next week), so only the doing word changes, or the doing word
               held still (will swim), so only the time word changes; Check
               marks the spot that fits. A list of sentences makes a free
               board with a chip for each.
     wil-sort  sort sentences or short phrases into two or three groups.
               Each row has its own buttons under it, so three long group
               names fit at 390 px. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const pic = (scene, alt, cap) => (cap ? { type: 'pic', scene, alt, cap } : { type: 'pic', scene, alt });

  /* ---------- figures made of words ---------- */
  const WHEN3 = ['Yesterday', 'Every day', 'Tomorrow'];
  const three = (who, forms) => box(`<div class="wil-three">${WHEN3.map((t, i) => `<div class="${i === 2 ? 'later' : ''}"><small>${t}</small><b>${who} <em>${forms[i]}</em>.</b></div>`).join('')}</div>`);
  const THREE = three('I', ['walked', 'walk', 'will walk']);
  const SAME = box('<div class="wil-same"><p>Nas will <span class="wil-hl">swim</span>.</p><p class="wil-no"><s>will swims</s><s>will swam</s><s>will swimming</s></p></div>');
  const LATER = box(`<div class="sx-chips">${['tomorrow', 'tonight', 'soon', 'later', 'next week', 'on Saturday'].map((t) => `<span>${t}</span>`).join('')}</div>`);
  const WONT = box(`<div class="wil-short"><span>will not</span><i aria-hidden="true">→</i><b>won’t</b></div><div class="wil-ex">Will it rain? No, it ${hl('won’t')}.</div>`);

  S.css('e-will', `
.wil-three{display:grid;gap:6px;width:100%}
.wil-three div{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 12px;padding:8px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.wil-three .later{border-color:var(--subj);background:var(--soft)}
.wil-three small{flex:0 0 92px;font-size:15px;font-weight:700;color:var(--ink3)}
.wil-three b{font:400 23px/1.35 var(--text)}
.wil-three em{font-style:normal;font-weight:700;color:var(--subj)}
.wil-same{display:grid;gap:10px;justify-items:center;text-align:center}
.wil-same p{font-size:30px;line-height:1.3}
.wil-same .wil-no{display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;font-size:19px;color:var(--ink3)}
.wil-same s{text-decoration-color:var(--shu);text-decoration-thickness:2.5px}
.wil-short{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 14px;font-size:30px;line-height:1.3}
.wil-short i{font-style:normal;font-size:20px;color:var(--ink3)}
.wil-short b{color:var(--subj)}
.wil-ex{font-size:23px;line-height:1.4;text-align:center;margin-top:10px}
.wil-ex .hl{color:var(--subj);font-weight:700;padding:0 3px;border-bottom:3px solid var(--subj)}
.wil-hl{color:var(--subj);font-weight:700;padding:0 2px;border-bottom:3px solid var(--subj)}
.pic-svg .wil-t{font:700 13px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .wil-tt{font:700 13px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .wil-sign{font:700 12px var(--text);fill:var(--paper);text-anchor:middle;letter-spacing:.06em}
.pic-svg .wil-q{font:700 24px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .wil-cloud{fill:var(--line2);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .wil-grey{fill:var(--line);stroke:var(--ink2);stroke-width:1.8}
.pic-svg .wil-day{fill:var(--paper);stroke:var(--line2);stroke-width:1.6}
.pic-svg .wil-past{fill:var(--bg2);stroke:var(--line2);stroke-width:1.6}
.pic-svg .wil-today{fill:var(--soft);stroke:var(--subj);stroke-width:3}
.pic-svg .wil-road{stroke:var(--line2);stroke-width:2.2;stroke-dasharray:12 10}
.pic-svg .wil-div{stroke:var(--line2);stroke-dasharray:3 4}
.pic-svg .wil-dust{fill:var(--ink3);opacity:.45}
.pic-svg .wil-net{fill:none;stroke:var(--ink3);stroke-width:1.2}
.wil-line{display:grid;gap:10px;justify-items:center}
.wil-pick{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.wil-chip{appearance:none;font:700 18px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;min-height:46px;min-width:52px;padding:0 12px;cursor:pointer;touch-action:manipulation}
.wil-chip:hover{border-color:var(--ink3)}
.wil-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.wil-svg{width:100%;max-width:420px;margin:0 auto}
.wil-svg .wil-track{stroke:var(--ink3);stroke-width:3;stroke-linecap:round}
.wil-svg .wil-arrow{fill:none;stroke:var(--ink3);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.wil-svg .wil-spot{fill:var(--paper);stroke:var(--ink2);stroke-width:2.2}
.wil-svg .wil-spot.on{fill:var(--subj);stroke:var(--subj)}
.wil-kid.go{transition:transform .5s ease-in-out}
.wil-spots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:420px}
.wil-spotb{appearance:none;font:700 16px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:54px;padding:4px 6px;cursor:pointer;touch-action:manipulation}
.wil-spotb:hover{border-color:var(--ink3)}
.wil-spotb:active{transform:translateY(2px)}
.wil-spotb[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.wil-say{font-size:24px;line-height:1.4;text-align:center;padding:10px 12px;border:2px solid var(--line2);border-radius:14px;background:var(--paper);box-shadow:0 3px 0 var(--line);width:100%;max-width:420px;min-height:64px}
.wil-say.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.wil-say.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.wil-say.new .wil-hl{animation:wil-pop .3s ease-out}
@keyframes wil-pop{from{opacity:.3}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.wil-say.new .wil-hl{animation:none}.wil-kid.go{transition:none}}
.wil-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:40ch;margin:0 auto}
.wil-sort{display:grid;gap:8px}
.wil-row{display:grid;gap:6px;padding:8px 8px 8px 12px;background:var(--paper);border:1.5px solid var(--line);border-radius:var(--radius)}
.wil-row.right{border-color:var(--ok)}
.wil-row.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 6%,var(--paper))}
.wil-item{font-size:20px;line-height:1.35}
.wil-bins{display:grid;gap:6px}
.wil-bins button{appearance:none;font:700 15px/1.2 var(--text);color:var(--ink2);background:var(--bg);border:1.5px solid var(--line2);border-radius:10px;min-height:48px;padding:4px 6px;cursor:pointer;touch-action:manipulation}
.wil-bins button:hover{border-color:var(--ink3)}
.wil-bins button[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
`);

  /* ---------- wil-line: a time line with three spots ----------
     cfg: who ('Nas'), forms ['walked', 'walks', 'will walk'], end ('to school.'), hair ('long' for a girl)
          times: the names of the three spots (default Yesterday, Every day, Tomorrow); the sentence
            starts with the name of the spot the child stands on.
          when ('Next week'): a time word that stays; only the doing word changes as the child moves.
            The spots are then named Already happened, Every day, Not yet, unless times says otherwise.
          word (2): keep forms[word]; only the time word changes as the child moves.
          want (0, 1 or 2): the spot that fits, marked by Check. start: where the child stands first.
          all: true makes Check wait until every spot has been tried.
          wrong { spot: 'message' }: in place of the built in message.
          list [{ base, who, forms, end, hair }]: a free board, with a chip for each sentence.
     In ctx.figure or ctx.free mode, with a list, or with no want, nothing is marked. */
  const SPOTS = [57, 170, 283];
  const KINDS = ['Already happened', 'Every day', 'Not yet'];
  S.widget('wil-line', (host, cfg, ctx) => {
    const list = cfg.list || [cfg];
    const marked = !ctx.figure && !ctx.free && !cfg.list && cfg.want != null;
    const times = cfg.times || (cfg.when ? KINDS : WHEN3);
    const fixWord = cfg.word != null;
    let item = 0, mark = '', locked = false, touched = false, timer = null;
    let spot = cfg.start != null ? cfg.start : cfg.want === 1 ? 0 : 1;
    const seen = new Set([spot]);
    const cur = () => list[item];
    const w = el('div', 'wil-line');
    w.innerHTML = `${cfg.list ? `<div class="wil-pick" role="group" aria-label="Choose a sentence">${list.map((it, k) => `<button type="button" class="wil-chip" data-c="${k}" aria-pressed="false">${esc(it.base)}</button>`).join('')}</div>` : ''}
      <svg class="pic-svg wil-svg" viewBox="0 0 340 110" role="img">
        <line class="wil-track" x1="14" y1="98" x2="322" y2="98"/><path class="wil-arrow" d="M312 90l10 8-10 8"/>
        ${SPOTS.map((x) => `<circle class="wil-spot" cx="${x}" cy="98" r="8"/>`).join('')}
        <g class="wil-kid"></g>
      </svg>
      <div class="wil-spots" role="group" aria-label="Spots on the time line">${times.map((t, i) => `<button type="button" class="wil-spotb" data-s="${i}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>
      <div class="wil-say"></div>
      <div class="wil-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), kidG = w.querySelector('.wil-kid'), sayEl = w.querySelector('.wil-say'), note = w.querySelector('.wil-note');
    const dots = [...w.querySelectorAll('.wil-spot')], btns = [...w.querySelectorAll('.wil-spotb')], chips = [...w.querySelectorAll('.wil-chip')];

    const timeOf = (k) => cfg.when || times[k];
    const formOf = (k) => cur().forms[fixWord ? cfg.word : k];
    const sentence = (k) => `${timeOf(k)} ${cur().who} ${formOf(k)} ${cur().end}`;
    const sayHTML = (k) => {
      const t = esc(timeOf(k)), d = esc(formOf(k));
      return `${cfg.when ? t : `<span class="wil-hl">${t}</span>`} ${esc(cur().who)} ${fixWord ? d : `<span class="wil-hl">${d}</span>`} ${esc(cur().end)}`;
    };
    // Only when both parts move does the line say why; held still, it would give the answer away.
    const WHY = [`${times[0]} is already over.`, `${times[1]}: again and again.`, `${times[2]} has not come yet.`];
    const told = (k) => `“${sentence(k)}”${!cfg.when && !fixWord ? ' ' + WHY[k] : ''}`;
    const left = () => (cfg.all && marked && seen.size < 3 ? ` ${3 - seen.size === 1 ? 'One more spot' : 'Two more spots'} to try.` : '');
    const drawKid = (run) => { kidG.innerHTML = S.PERSON(0, 89, 0.95, { hair: cur().hair, run }); };

    function paint(fresh) {
      dots.forEach((d, i) => d.classList.toggle('on', i === spot));
      btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === spot)));
      chips.forEach((c, k) => c.setAttribute('aria-pressed', String(k === item)));
      kidG.style.transform = `translate(${SPOTS[spot]}px,0px)`;
      sayEl.innerHTML = sayHTML(spot);
      sayEl.className = 'wil-say' + (mark ? ' ' + mark : '');
      if (fresh && !S.reducedMotion()) { void sayEl.offsetWidth; sayEl.classList.add('new'); }
      const name = /^(I|we)$/.test(cur().who) ? 'A child' : cur().who;
      svg.setAttribute('aria-label', `A time line with three spots: ${times.join(', ')}. ${name} stands on ${times[spot]}.`);
    }
    function move(k) {
      const was = spot;
      spot = k; seen.add(k); touched = true; mark = '';
      S.sfx('tap');
      if (was !== k && !S.reducedMotion()) { drawKid(true); clearTimeout(timer); timer = setTimeout(() => drawKid(false), 500); }
      paint(true);
      note.textContent = told(k) + left();
      if (S.pref('readAloud', false)) S.speak(sentence(k));
      ctx.changed();
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('[data-s]');
      if (b) { move(+b.dataset.s); return; }
      const c = ev.target.closest('[data-c]');
      if (c) {
        item = +c.dataset.c; mark = ''; S.sfx('tap'); drawKid(false); paint(true);
        note.textContent = told(spot);
        if (S.pref('readAloud', false)) S.speak(sentence(spot));
      }
    });
    drawKid(false); paint(false);
    note.textContent = cfg.list ? 'Choose a sentence, then tap a spot on the time line.' : 'Tap a spot on the time line. The sentence changes to match.';
    requestAnimationFrame(() => kidG.classList.add('go'));

    return {
      speak: () => `${sentence(spot)} The spots are: ${times.join(', ')}.`,
      ready: () => !marked || (cfg.all ? seen.size === 3 : touched),
      check() {
        if (!marked) return { ok: true };
        if (spot === cfg.want) { mark = 'right'; paint(false); note.textContent = `“${sentence(spot)}” That fits.`; return { ok: true }; }
        mark = 'wrong'; paint(false);
        note.textContent = `“${sentence(spot)}”`;
        return { ok: false, msg: (cfg.wrong && cfg.wrong[spot]) || `Read it out loud: “${sentence(spot)}” Do the time word and the doing word go together?` };
      },
      retry() { mark = ''; paint(false); note.textContent = 'Tap another spot on the time line.'; },
      reveal() {
        if (cfg.want != null) spot = cfg.want;
        [0, 1, 2].forEach((k) => seen.add(k)); touched = true; mark = marked ? 'right' : '';
        drawKid(false); paint(false); note.textContent = `“${sentence(spot)}”`;
      },
      lock(on) { locked = !!on; },
      destroy() { clearTimeout(timer); },
    };
  });

  /* ---------- wil-sort: put each one in a group ----------
     cfg: bins ['Already happened', 'Every day', 'Not yet'], items [['text', bin, 'message if put in the wrong group']],
          msg: what to say when some are wrong and the first wrong one has no message of its own.
     Each row has its own row of buttons under it. In ctx.figure or ctx.free mode nothing is marked. */
  S.widget('wil-sort', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const n = cfg.bins.length;
    const pick = cfg.items.map(() => null);
    const w = el('div', 'wil-sort');
    const order = S.shuffled(cfg.items, cfg.bins.join('') + cfg.items.length);
    w.innerHTML = order.map(([it, i]) => `<div class="wil-row" data-i="${i}"><span class="wil-item">${esc(it[0])}</span>`
      + `<div class="wil-bins" role="group" aria-label="${esc(it[0])}" style="grid-template-columns:repeat(${n},minmax(0,1fr))">`
      + `${cfg.bins.map((b, k) => `<button type="button" data-b="${k}" aria-pressed="false">${esc(b)}</button>`).join('')}</div></div>`).join('')
      + '<div class="wil-note" aria-live="polite">Choose a group for each one.</div>';
    host.appendChild(w);
    const rows = [...w.querySelectorAll('.wil-row')], note = w.querySelector('.wil-note');
    const setRow = (r) => { const i = +r.dataset.i; r.querySelectorAll('[data-b]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.b === pick[i]))); };
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-b]'); if (!b) return;
      const r = b.closest('.wil-row'), i = +r.dataset.i;
      pick[i] = +b.dataset.b; S.sfx('tap'); setRow(r); r.classList.remove('right', 'wrong');
      const left = pick.filter((v) => v == null).length;
      note.textContent = `“${cfg.items[i][0]}”: ${cfg.bins[pick[i]]}.${left ? ` ${left} more to go.` : ''}`;
      ctx.changed();
    });
    return {
      speak: () => `Choose ${cfg.bins.join(' or ')} for each one. ${order.map(([it]) => it[0]).join(' ')}`,
      ready: () => pick.every((v) => v != null),
      check() {
        if (!marked) return { ok: true };
        let first = null;
        rows.forEach((r) => { const i = +r.dataset.i, good = pick[i] === cfg.items[i][1]; r.classList.add(good ? 'right' : 'wrong'); if (!good && first == null) first = i; });
        if (first == null) { note.textContent = 'Every one is in the right group.'; return { ok: true }; }
        note.textContent = 'The ones marked need another look.';
        return { ok: false, msg: cfg.items[first][2] || cfg.msg || 'The ones marked need another look. Read the time word and the doing word again.' };
      },
      retry() { rows.forEach((r) => { if (r.classList.contains('wrong')) { r.classList.remove('wrong'); pick[+r.dataset.i] = null; setRow(r); } }); note.textContent = 'Choose again for the ones that are not marked right.'; },
      reveal() { rows.forEach((r) => { const i = +r.dataset.i; pick[i] = cfg.items[i][1]; setRow(r); r.classList.remove('wrong'); r.classList.add('right'); }); note.textContent = 'Every one is in the right group.'; },
      lock() {},
      destroy() {},
    };
  });

  /* ---------- drawings for the scenes ---------- */
  const HAIR = {
    short: '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>',
    long: '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>',
    gran: '<circle class="wil-grey" cx="0" cy="-79" r="6"/><path class="wil-grey" d="M-12 -66c2-9 8-12 12-12s10 3 12 12c-4-4-8-5-12-5s-8 1-12 5z"/>',
  };
  /** A face centred on (0, -62), as in S.PERSON. o: hair 'long' or 'gran' (grey bun and glasses), up (looking up). */
  const face = (o) => `<circle class="paper" cx="0" cy="-62" r="13"/>${HAIR[o.hair] || HAIR.short}`
    + (o.hair === 'gran'
      ? '<circle class="dot" cx="-4.5" cy="-62" r="1.4"/><circle class="dot" cx="4.5" cy="-62" r="1.4"/><path class="ink" style="stroke-width:1.4" d="M-8 -62a3.5 3.5 0 0 1 7 0a3.5 3.5 0 0 1 -7 0M1 -62a3.5 3.5 0 0 1 7 0a3.5 3.5 0 0 1 -7 0M-1 -62h2"/>'
      : `<circle class="dot" cx="-4.5" cy="${o.up ? -64.5 : -62}" r="1.6"/><circle class="dot" cx="4.5" cy="${o.up ? -64.5 : -62}" r="1.6"/>`)
    + '<path class="ink" d="M-4 -56q4 3 8 0"/>';
  /** A person standing on (x, y), like S.PERSON, with arms of our own (a path) and something in front. dress: a dyed top. */
  const kid = (x, y, k, o) => {
    o = o || {};
    return `<g transform="translate(${x} ${y}) scale(${k})">${face(o)}<path class="${o.dress ? 'dye' : 'fill'}" d="M-12 -46h24l4 30h-32z"/>`
      + `<path class="ink" d="${o.arms || 'M-12 -42l-12 18M12 -42l12 18'}M-7 -16l-4 16M7 -16l4 16"/>${o.front || ''}</g>`;
  };
  /** Just a head, centred on (x, y). */
  const head = (x, y, o) => `<g transform="translate(${x} ${y + 62})">${face(o || {})}</g>`;
  const ground = (x1, x2, y) => `<line class="ground" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
  /** A cloud about 88 wide and 45 high, its flat bottom on (x, y + 14) at scale 1. */
  const cloud = (x, y, s, cls) => `<path class="${cls || 'wil-cloud'}" vector-effect="non-scaling-stroke" transform="translate(${x} ${y}) scale(${s})" d="M-44 14a14 14 0 0 1 4 -26a18 18 0 0 1 30 -10a20 20 0 0 1 36 4a19 19 0 0 1 18 32z"/>`;
  /** A thought bubble: little circles from a head at (hx, hy), then a big cloud at (x, y). */
  const bubble = (hx, hy, x, y, inner) => {
    const dots = [[0.22, 3.5], [0.45, 5.5], [0.7, 7]].map(([t, r]) => `<circle class="paper" cx="${hx + (x - 70 - hx) * t}" cy="${hy + (y + 18 - hy) * t}" r="${r}"/>`).join('');
    return dots + cloud(x, y, 1.6, 'paper') + inner;
  };
  const sun = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r}"/>`;
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  /* ---------- scenes ---------- */
  S.scene('wil-clouds', ground(10, 330, 160)
    + cloud(90, 44, 1) + cloud(200, 50, 1.2) + cloud(294, 60, 0.9)
    + '<rect class="fill" x="28" y="106" width="12" height="54" rx="2"/><circle class="dye" cx="34" cy="92" r="26"/>'
    + kid(200, 160, 1.1, { hair: 'long', up: true, arms: 'M-12 -42l-12 18M12 -42l14 -24' })
    + '<path class="dye" d="M171 130l7 1-3 26-6-1z"/><path class="ink" d="M174 131q0-8 7-8"/>'
    + '<path class="ink" d="M70 160l-3 -8M76 160l1 -9M252 160l-3 -8M258 160l2 -9M302 160l-2 -7" opacity=".6"/>');
  S.scene('wil-bed', '<path class="kin" d="M40 14A18 18 0 0 0 40 50A9 18 0 0 1 40 14Z"/>'
    + [[78, 22], [18, 74], [118, 30], [140, 12]].map(([x, y]) => `<circle class="kin" cx="${x}" cy="${y}" r="2.4"/>`).join('')
    + ground(10, 330, 160)
    + '<path class="ink" d="M40 96V160M212 116V160"/><rect class="fill" x="40" y="126" width="172" height="12" rx="3"/>'
    + '<ellipse class="paper" cx="72" cy="122" rx="22" ry="7"/>' + head(72, 106, { up: true })
    + '<path class="dye" d="M88 126c0-16 10-22 28-22h72c14 0 24 8 24 22z"/>'
    + bubble(80, 90, 240, 56, '<circle class="paper" cx="212" cy="52" r="11"/><path class="dot" d="M212 47l4.8 3.5-1.8 5.6h-6l-1.8-5.6z"/>'
      + '<path class="ink" d="M234 72V34H290V72"/><path class="wil-net" d="M234 47H290M234 60H290M248 34V72M262 34V72M276 34V72"/>'));
  S.scene('wil-bus', sun(250, 28, 13)
    + '<rect class="soft" x="10" y="148" width="320" height="22" rx="3"/><line class="wil-road" x1="22" y1="159" x2="318" y2="159"/>' + ground(10, 330, 146)
    + '<path class="ink" d="M64 146V58"/><rect class="dye" x="40" y="34" width="48" height="26" rx="4"/><text class="wil-sign" x="64" y="52">BUS</text>'
    + '<rect class="paper" x="88" y="116" width="58" height="8" rx="2"/><path class="ink" d="M94 124V146M140 124V146"/>'
    + S.PERSON(176, 146, 1.15) + S.PERSON(220, 146, 0.88, { hair: 'long' })
    + '<rect class="fill" x="290" y="100" width="10" height="46" rx="2"/><circle class="dye" cx="295" cy="86" r="22"/>');
  S.scene('wil-swimbag', ground(10, 330, 160)
    + kid(84, 160, 1.15, { hair: 'long', up: true, arms: 'M-12 -42l-12 18M12 -42l14 14' })
    + '<path class="ink" d="M106 132q6 -12 14 -2"/><rect class="dye" x="100" y="130" width="34" height="24" rx="5"/><path class="paper" d="M106 130q8 -8 16 0z"/>'
    + bubble(96, 78, 238, 56, '<rect class="soft" x="186" y="52" width="104" height="24" rx="4"/>'
      + '<path class="ink" d="M190 62q6 -5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" opacity=".7"/>'
      + '<path class="ink" d="M226 60l-12 -12M250 60l12 -12"/>' + `<g transform="translate(238 52) scale(.6) translate(0 62)">${face({ hair: 'long' })}</g>`));
  S.scene('wil-week', DAYS.map((d, i) => {
    const x = 9 + i * 46;
    return `<rect class="${i < 2 ? 'wil-past' : i === 2 ? 'wil-today' : 'wil-day'}" x="${x}" y="30" width="44" height="122" rx="6"/><text class="${i === 2 ? 'wil-tt' : 'wil-t'}" x="${x + 22}" y="50">${d}</text>`;
  }).join('') + '<text class="wil-tt" x="123" y="20">Today</text>'
    + '<circle class="paper" cx="31" cy="100" r="13"/><path class="dot" d="M31 94l5.7 4.1-2.2 6.7h-7l-2.2-6.7z"/><path class="ink" style="stroke-width:1.4" d="M31 94v-7M36.7 98.1l6.6-2.1M34.5 104.8l4 5.4M27.5 104.8l-4 5.4M25.3 98.1l-6.6-2.1"/>'
    + '<g transform="translate(77 110)"><path class="paper" d="M0 -16q-9 -5 -18 -2v20q9 -3 18 2z"/><path class="paper" d="M0 -16q9 -5 18 -2v20q-9 -3 -18 2z"/></g>'
    + '<path class="ink" d="M117 92q6 -10 12 0"/><rect class="dye" x="111" y="90" width="24" height="28" rx="5"/><rect class="paper" x="115" y="102" width="16" height="9" rx="2"/>'
    + '<rect class="soft" x="243" y="98" width="36" height="22" rx="3"/><path class="ink" d="M250 104l-7 -9M272 104l7 -9"/>' + `<g transform="translate(261 99) scale(.55) translate(0 62)">${face({ hair: 'long' })}</g>`
    + '<path class="ink" d="M243 108q4.5 -4 9 0t9 0 9 0 9 0" opacity=".7"/>'
    + kid(307, 146, 0.62, { hair: 'gran', dress: true }));
  S.scene('wil-car', sun(40, 30, 14) + ground(10, 330, 160)
    + '<path class="fill" d="M160 144V118q0-6 6-6h30l16-26h60l20 26h22q8 0 8 8v24z"/>'
    + '<path class="paper" d="M204 110l11 -18h22v18z"/><path class="paper" d="M244 92h24l13 18h-37z"/>'
    + [[178, 124], [228, 132], [262, 122], [300, 130], [212, 120], [286, 138]].map(([x, y]) => `<circle class="wil-dust" cx="${x}" cy="${y}" r="3"/>`).join('')
    + '<circle class="dot" cx="192" cy="146" r="13"/><circle class="paper" cx="192" cy="146" r="5"/><circle class="dot" cx="292" cy="146" r="13"/><circle class="paper" cx="292" cy="146" r="5"/>'
    + kid(124, 160, 1.15, { arms: 'M-12 -42l-12 18M12 -42l16 -14' }) + '<rect class="kin" x="149" y="88" width="16" height="11" rx="3"/>'
    + '<path class="dye" d="M64 136h30l-4 24h-22z"/><path class="ink" d="M66 136q13 -16 26 0"/>'
    + '<circle class="paper" cx="72" cy="132" r="5"/><circle class="paper" cx="82" cy="129" r="6"/><circle class="paper" cx="90" cy="133" r="4"/>'
    + kid(30, 160, 0.9, { hair: 'long' }));
  S.scene('wil-phone', '<line class="wil-div" x1="170" y1="14" x2="170" y2="156"/>' + ground(14, 156, 156) + ground(184, 326, 156)
    + kid(80, 156, 1.1, { hair: 'long', arms: 'M-12 -42l-12 18M12 -42l8 -12l-4 -14', front: '<rect class="dye" x="9" y="-79" width="7" height="16" rx="2"/>' })
    + '<path class="paper" d="M110 22h46q6 0 6 6v22q0 6 -6 6h-28l-12 10v-10h-6q-6 0 -6 -6v-22q0 -6 6 -6z"/><text class="wil-q" x="133" y="47">?</text>'
    + kid(258, 156, 1.1, { hair: 'gran', dress: true, arms: 'M12 -42l12 18M-12 -42l-8 -12l4 -14', front: '<rect class="dye" x="-16" y="-79" width="7" height="16" rx="2"/>' })
    + '<rect class="paper" x="292" y="34" width="30" height="24" rx="2"/><path class="ink" d="M296 54l8 -10l6 6l4 -4l6 8"/>');

  window.Studio.topic({
    id: 'e-will', subject: 'english', title: 'Tomorrow and later',
    unit: 'Grammar',
    blurb: 'Tell what has not happened yet with will and a doing word that stays as it is. Match walked, walks and will walk to their time words, then ask about the future and write your own plans.',
    badge: { name: 'Tomorrow teller', glyph: 'week' },
    lessons: [
      {
        id: 'later', title: 'What has not happened yet', mins: 5,
        goal: 'Use will and a doing word to tell what has not happened yet.',
        screens: [
          { type: 'choice', fig: pic('wil-clouds', 'Grey clouds fill the sky. A girl points up at them. The ground is dry and no rain is falling.'),
            text: 'Grey clouds fill the sky. No rain is falling yet.',
            ask: 'What can Nas say?', options: ['It will rain soon.', 'It rained just now.', 'It is raining now.'], answer: 0,
            wrong: { 1: '“Just now” means a little while ago. Look at the ground in the picture. Has any rain fallen?', 2: 'Look at the sky in the picture. Is rain falling right now?' },
            hint: 'Look at the picture. Has the rain started yet?',
            why: '“It will rain soon.” The rain has not started yet. Will tells about something that has not happened yet.' },
          { type: 'say', title: 'Will',
            text: [`${term('Will')} tells about something that has not happened yet.`, `That time is the ${term('future')}: later today, tomorrow or next week.`],
            fig: lines(`It ${hl('will rain')} soon.`, `Tomorrow I ${hl('will swim')}.`) },
          { type: 'widget', ask: 'Tap the two words that tell what Ravi does tomorrow.',
            widget: { type: 'mark', text: 'Tomorrow Ravi will visit the zoo.', answers: [2, 3], what: 'word that tells what Ravi does', whats: 'words that tell what Ravi does',
              notes: { Tomorrow: '“Tomorrow” tells when. Which two words tell what Ravi does then?', Ravi: '“Ravi” is a name. Which two words tell what he does?', the: '“the” is a small word before zoo. Which two words tell what Ravi does?', zoo: '“zoo” names a place. Which two words tell what Ravi does?' } },
            hint: 'Find the doing word. Look at the word just before it too.',
            why: '“Will visit” tells what Ravi does tomorrow. Will and visit work together.' },
          { type: 'choice', fig: pic('wil-bed', 'At night, a boy lies in bed. A thought bubble above him shows a football and a goal.'),
            text: 'It is night. Ali thinks about the match tomorrow.',
            ask: '“Tomorrow I … football.” What does Ali say?', options: ['will play', 'played', 'playing'], answer: 0, cols: true,
            wrong: { 1: '“Played” tells about something that is already over. Has tomorrow come yet?', 2: 'Read it out loud: “Tomorrow I playing football.” A word is missing. Which word tells about later?' },
            hint: 'Tomorrow has not come yet. Which words tell about later?',
            why: '“Tomorrow I will play football.” Tomorrow has not come yet, so we use will.' },
          { type: 'widget', text: 'Mei tells Grandma about her week.', ask: 'Tap the two time words that tell about the future.',
            widget: { type: 'mark', text: 'Yesterday I painted, but tomorrow I will skate and tonight I will sing.', answers: [4, 9], what: 'time word for the future', whats: 'time words for the future',
              notes: { Yesterday: '“Yesterday” is a time word, but it is already over. Which time words tell about later?', will: '“will” tells about the future, but it is not a time word. Which words tell when?', painted: '“painted” is a doing word. Which words tell when?', skate: '“skate” is a doing word. Which words tell when?', sing: '“sing” is a doing word. Which words tell when?', I: '“I” is Mei, the one talking. Which words tell when?', but: '“but” joins two ideas. Which words tell when?', and: '“and” joins two ideas. Which words tell when?' } },
            hint: 'Which words tell when? Which of those have not come yet?',
            why: '“Tomorrow” and “tonight” tell about the future. Yesterday is already over.' },
          { type: 'say', title: 'Time words for later',
            text: [`${term('Time words')} tell when.`, 'These time words tell about the future, so they go with will.'],
            fig: LATER },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['Mei', 'will', 'bake', 'a', 'cake', 'tomorrow', '.'], extra: ['baked'],
              wrong: { baked: '“baked” tells about something already over. Look at the time word.' } },
            why: '“Mei will bake a cake tomorrow.” A time word can come at the end too. Tomorrow has not come yet, so will bake.' },
          { type: 'choice', fig: pic('wil-bus', 'A man and a girl stand at a bus stop. The road is empty. No bus is coming yet.'),
            text: 'Nas and Dad wait at the bus stop.',
            ask: 'Which sentence fits the picture?', options: ['The bus will come soon.', 'The bus came just now.', 'The bus is here now.'], answer: 0,
            wrong: { 1: '“Just now” means a little while ago. If the bus came, would Nas and Dad still be waiting?', 2: 'Look at the road in the picture. Can you see a bus?' },
            hint: 'Look at the road. Is there a bus yet?',
            why: '“The bus will come soon.” The bus has not come yet. Will works for things too, not only for people.' },
          { type: 'write', starter: 'Tonight I will', ask: 'What will you do tonight? Finish the sentence.', min: 2,
            short: 'Add a few more words. What will you do tonight?',
            example: 'Tonight I will read a story with Mum.',
            hint: 'Think of something you do before bed.',
            why: 'Tonight has not come yet, so the sentence uses will.' },
        ],
        takeaways: ['Will tells about something that has not happened yet: the future.', 'Will works with a doing word: will play, will rain.', 'Time words like tomorrow, tonight, soon and next week tell about the future.'],
        say: { prompt: 'In your own words: when do you use will?', ref: 'Use will for something that has not happened yet, like tomorrow, tonight or next week.' },
      },
      {
        id: 'stays', title: 'Will and a doing word', mins: 5,
        goal: 'Keep the doing word as it is after will: will swim, not will swims.',
        screens: [
          { type: 'choice', fig: pic('wil-swimbag', 'A girl holds her swim bag. A thought bubble shows her swimming in a pool.'),
            text: 'Nas packs her swim bag. She thinks about tomorrow.',
            ask: '“Tomorrow Nas will … in the pool.” Which word fits?', options: ['swim', 'swims', 'swam'], answer: 0, cols: true,
            wrong: { 1: 'Read it out loud: “Nas will swims.” Listen to the s at the end. Does it sound right after will?', 2: '“Swam” tells about something already over. Has tomorrow come yet?' },
            hint: 'Read each one out loud after will.',
            why: '“Tomorrow Nas will swim in the pool.” After will, swim stays as it is.' },
          { type: 'say', title: 'Stays as it is',
            text: ['After will, the doing word stays as it is.', 'Add nothing to it: no s, no ed and no ing.'],
            fig: SAME },
          { type: 'widget', text: 'Sam wrote about his plan.', ask: 'One word does not sound right. Tap it.',
            widget: { type: 'mark', text: 'Sam will visits his grandmother on Sunday.', answers: [2], what: 'word that needs fixing', whats: 'words that need fixing',
              notes: { will: '“will” fits. Sunday has not come yet. Look at the word just after it.', Sam: '“Sam” is a name. Look at the doing word.', his: '“his” tells whose grandmother. Look at the doing word.', grandmother: '“grandmother” names a person. Look at the doing word.', on: '“on” goes with Sunday. Look at the doing word.', Sunday: '“Sunday” is a day. Look at the doing word.' } },
            hint: 'Read the sentence out loud. Which word sounds wrong?',
            why: '“Sam will visit his grandmother on Sunday.” After will, visit stays as it is. No s.' },
          { type: 'fill', template: 'Dad will {0} us to the park.', bank: ['take', 'takes', 'took', 'taking'], answers: ['take'],
            ask: 'Which word fits?',
            wrong: { takes: 'Read it out loud: “Dad will takes us.” Does the s sound right after will?', took: '“took” tells about something already over. Does the doing word change after will?', taking: 'Read it out loud: “Dad will taking us.” Does an ing word sound right after will?' },
            hint: 'After will, does the doing word change?',
            why: '“Dad will take us to the park.” After will, take stays as it is.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['I', 'will', 'help', 'Mum', 'tonight', '.'], extra: ['to'],
              wrong: { to: '“to” does not belong here. Read it out loud: “I will to help.” Does it sound right?' } },
            why: '“I will help Mum tonight.” Will goes straight to the doing word, with nothing in between.' },
          { type: 'choice', text: 'Ravi tells his friend about Saturday.', ask: 'Which sentence is right?',
            options: ['I will go to the library.', 'I will goes to the library.', 'I will going to the library.'], answer: 0,
            wrong: { 1: 'Read “I will goes” out loud. Listen to the end of goes. Does it sound right after will?', 2: 'Read “I will going” out loud. Does an ing word sound right straight after will?' },
            hint: 'Look at the word after will in each one.',
            why: '“I will go to the library.” After will, go stays as it is.' },
          { type: 'widget', ask: 'Say each one out loud. Does it sound right?',
            widget: { type: 'wil-sort', bins: ['Sounds right', 'Needs fixing'],
              items: [['will swim', 0], ['will swims', 1, '“will swims” has an s on the doing word. Say it out loud. Does it sound right?'], ['will play', 0],
                ['will played', 1, '“will played” has ed on the doing word. Does the doing word change after will?'], ['will to eat', 1, '“will to eat” has a word in between. Say it out loud. Does it sound right?'], ['will eat', 0]],
              msg: 'The ones marked need another look. Say each one out loud.' },
            hint: 'Does the doing word stay as it is? Is anything in between?',
            why: 'Will swim, will play and will eat sound right. After will, the doing word stays as it is, with nothing in between.' },
          { type: 'choice', fig: pic('rain', 'A child holds an umbrella. Rain is falling.'),
            text: 'It is raining hard. The class will stay inside.',
            ask: '“Today we … in the field.” Which words fit?', options: ['will not play', 'will not plays', 'will not played'], answer: 0,
            wrong: { 1: 'Read “we will not plays” out loud. Listen to the end of plays. Does the doing word stay as it is?', 2: '“Played” tells about something already over. Does the doing word change after will not?' },
            hint: 'Look at the doing word after will not.',
            why: '“Today we will not play in the field.” After will not, play still stays as it is.' },
          { type: 'write', starter: 'Tomorrow I will not', ask: 'Think of something you will not do tomorrow. Finish the sentence.', min: 2,
            short: 'Add a few more words. What will you not do?',
            example: 'Tomorrow I will not forget my water bottle.',
            hint: 'Think of something you must remember, or something you must not do.',
            why: 'After will not, the doing word stays as it is, just as after will.' },
        ],
        takeaways: ['After will, the doing word stays as it is: will swim.', 'Add no s, no ed and no ing: not will swims, will swam or will swimming.', 'Nothing goes in between: I will help, not I will to help.'],
        say: { prompt: 'In your own words: what happens to the doing word after will?', ref: 'It stays as it is. We add no s, no ed and no ing: will swim.' },
      },
      {
        id: 'times', title: 'Yesterday, every day, tomorrow', mins: 5,
        goal: 'Choose the doing word that fits the time word: walked, walks or will walk.',
        screens: [
          { type: 'widget', text: 'This is a time line. Nas walks along it.', ask: 'Tap every spot, and read the sentence each time. Then stop on Tomorrow.',
            widget: { type: 'wil-line', who: 'Nas', hair: 'long', forms: ['walked', 'walks', 'will walk'], end: 'to school.', want: 2, start: 1, all: true,
              wrong: { 0: 'Nas is standing on Yesterday. Where does the question ask her to stop?', 1: 'Nas is standing on Every day. Where does the question ask her to stop?' } },
            hint: 'Tap each of the three spots once. Watch the doing word.',
            why: 'Yesterday Nas walked. Every day Nas walks. Tomorrow Nas will walk. The doing word changes with the time word.' },
          { type: 'say', title: 'Three times',
            text: ['Yesterday is over: I walked.', 'Every day, again and again: I walk.', 'Tomorrow has not come yet: I will walk.'],
            fig: THREE },
          { type: 'widget', text: 'Ravi has a cold. Now the time word stays the same. Only the doing word changes.', ask: 'Move Ravi to the spot that fits “next week”.',
            widget: { type: 'wil-line', who: 'Ravi', forms: ['felt', 'feels', 'will feel'], end: 'better.', when: 'Next week', want: 2, start: 0,
              wrong: { 0: 'Read it out loud: “Next week Ravi felt better.” Felt is for something already over. Has next week come yet?', 1: 'Read it out loud: “Next week Ravi feels better.” Feels is for now. Has next week come yet?' } },
            hint: 'Has next week happened yet?',
            why: '“Next week Ravi will feel better.” Next week has not come yet, so will feel.' },
          { type: 'widget', ask: 'When does it happen? Choose for each one.',
            widget: { type: 'wil-sort', bins: ['Already happened', 'Every day', 'Not yet'],
              items: [['Last night we watched the stars.', 0, 'Look at “Last night we watched the stars.” Is last night still to come?'], ['I brush my teeth every morning.', 1, 'Look at “I brush my teeth every morning.” Does every morning happen once, or again and again?'],
                ['Soon the bell will ring.', 2, 'Look at “Soon the bell will ring.” Has the bell rung yet?'], ['We played chess yesterday.', 0, 'Look at “We played chess yesterday.” Is yesterday still to come?'],
                ['Mum always cooks rice.', 1, 'Look at “Mum always cooks rice.” Does always mean once, or again and again?'], ['Tonight we will eat noodles.', 2, 'Look at “Tonight we will eat noodles.” Have they eaten yet?']] },
            hint: 'Look at the time word and the doing word in each one.',
            why: 'Last night and yesterday are over: watched, played. Every morning and always mean again and again: brush, cooks. Soon and tonight have not come yet: will ring, will eat.' },
          // Will for a habit (Every day he will kick) and the present for a plan (Tomorrow he kicks) are good English, so the swapped pair passes too.
          { type: 'fill', template: 'Yesterday Ali {0} the ball.<br>Every day he {1} the ball.<br>Tomorrow he {2} the ball.', bank: ['kicked', 'kicks', 'will kick', 'will kicks'], answers: ['kicked', ['kicks', 'will kick'], ['will kick', 'kicks']],
            ask: 'Fill in all three gaps.',
            wrong: { kicked: '“kicked” is for something already over. Look at the time word before the marked gap.', kicks: '“kicks” is for every day. Look at the time word before the marked gap.', 'will kick': '“will kick” is for later. Look at the time word before the marked gap.', 'will kicks': 'Read “will kicks” out loud. After will, does the doing word change?' },
            hint: 'Look at the time word at the start of each line.',
            why: '“Yesterday Ali kicked the ball. Every day he kicks the ball. Tomorrow he will kick the ball.”' },
          { type: 'widget', text: 'This time the doing word stays the same. Only the time word changes.', ask: 'Move Mei to the time that fits “will swim”.',
            widget: { type: 'wil-line', who: 'Mei', hair: 'long', forms: ['swam', 'swims', 'will swim'], word: 2, end: 'in the sea.', times: ['Last Sunday', 'Yesterday', 'Next Sunday'], want: 2, start: 0,
              wrong: { 0: 'Read it out loud: “Last Sunday Mei will swim in the sea.” Has last Sunday happened already?', 1: 'Read it out loud: “Yesterday Mei will swim in the sea.” Has yesterday happened already?' } },
            hint: 'What does will tell about? Which time is that?',
            why: '“Next Sunday Mei will swim in the sea.” Next Sunday has not come yet, so it goes with will swim.' },
          { type: 'widget', text: 'Ravi wrote about his week.', ask: 'One doing word does not fit its time word. Tap it.',
            widget: { type: 'mark', text: 'Yesterday Ravi played in the park. Tomorrow he went to the zoo.', answers: [8], what: 'word that needs fixing', whats: 'words that need fixing',
              notes: { played: '“played” goes with yesterday. That fits. Look at the other doing word.', Yesterday: '“Yesterday” is a time word. Look at the doing words.', Tomorrow: '“Tomorrow” is a time word. Look at the doing words.', Ravi: '“Ravi” is a name. Look at the doing words.', he: '“he” is Ravi. Look at the doing words.', park: '“park” names a place. Look at the doing words.', zoo: '“zoo” names a place. Look at the doing words.' } },
            hint: 'Find the two doing words. Does each one fit its time word?',
            why: '“Went” is for something already over, but tomorrow has not come yet. It should be “Tomorrow he will go to the zoo.”' },
          { type: 'fill', fig: pic('wil-week', 'A week from Monday to Sunday. Wednesday is today. Monday shows a football, Tuesday a book, Saturday swimming and Sunday Grandma.', 'Today is Wednesday.'),
            text: 'This is Nas’s week.', template: 'On Monday Nas {0} football.<br>On Sunday she {1} Grandma.', bank: ['played', 'will play', 'visited', 'will visit'], answers: ['played', 'will visit'],
            ask: 'Fill in both gaps.',
            wrong: { 'will play': 'Look at the week. Is Monday before today, or after?', visited: 'Look at the week. Is Sunday before today, or after?', played: 'Read the second sentence with “played”. Does it make sense with Grandma?', 'will visit': 'Read the first sentence with “will visit”. Does it make sense with football?' },
            hint: 'Find today. Which days come before it, and which come after?',
            why: 'Monday comes before Wednesday, so it is over: played. Sunday comes after, so it has not come yet: will visit.' },
          { type: 'write', fig: pic('wil-week', 'A week from Monday to Sunday. Wednesday is today. Monday shows a football, Tuesday a book, Saturday swimming and Sunday Grandma.', 'Today is Wednesday.'),
            starter: 'On Saturday Nas', ask: 'What will Nas do on Saturday? Look at her week, and finish the sentence.',
            need: ['will'], needMsg: 'Look at the week. Is Saturday before today, or after? Choose your words to match.', min: 2,
            short: 'Add a few more words. What will Nas do?',
            example: 'On Saturday Nas will swim in the pool.',
            hint: 'Look at the picture for Saturday. Is it before today, or after?',
            why: 'Saturday comes after Wednesday, so it has not come yet. Will tells about it.' },
        ],
        takeaways: ['Match the doing word to the time word.', 'Yesterday I walked. Every day I walk. Tomorrow I will walk.', 'Never mix them: not “Tomorrow I went” or “Yesterday I will go”.'],
        say: { prompt: 'In your own words: how do you choose between walked, walk and will walk?', ref: 'Look at the time word. If it is over, walked. If it is every day, walk. If it has not come yet, will walk.' },
      },
      {
        id: 'plans', title: 'My plans', mins: 5,
        goal: 'Ask about the future, answer with will or won’t, and write your own plans.',
        screens: [
          { type: 'choice', fig: pic('wil-clouds', 'Grey clouds fill the sky. A girl points up at them. The ground is dry and no rain is falling.'),
            text: 'Mei sees grey clouds. She wants to know about tomorrow.',
            ask: 'What does Mei ask Dad?', options: ['Will it rain tomorrow?', 'It will rain tomorrow?', 'Will it rains tomorrow?'], answer: 0,
            wrong: { 1: 'Read it out loud. It sounds like a telling sentence with a question mark on the end. Which word should come first?', 2: 'Read “Will it rains” out loud. After will, does the doing word change?' },
            hint: 'In an asking sentence, which word comes first?',
            why: '“Will it rain tomorrow?” To ask about the future, will comes first. Rain stays as it is.' },
          { type: 'say', title: 'Asking about the future',
            text: ['To ask about the future, start with will.', 'Or start with a question word, then will.'],
            fig: lines(`${hl('Will')} it rain tomorrow?`, `What ${hl('will')} you do on Sunday?`) },
          { type: 'widget', ask: 'Make the question. One tile does not belong.',
            widget: { type: 'build', words: ['Will', 'Sam', 'visit', 'his', 'grandmother', '?'], extra: ['visits'],
              wrong: { visits: '“visits” has an s. Read “Will Sam visits” out loud. Does it sound right?' } },
            why: '“Will Sam visit his grandmother?” Will comes first, and visit stays as it is.' },
          { type: 'fill', text: 'Ravi answers, “I will fly my kite.”', template: '{0} will you do on Sunday?', bank: ['What', 'Where', 'Who'], answers: ['What'],
            ask: 'Which question word fits?',
            wrong: { Where: '“Where” asks about a place. Read it out loud: “Where will you do on Sunday?” Does it sound right?', Who: '“Who” asks about a person. Ravi’s answer is not a person.' },
            hint: 'Look at Ravi’s answer. Is it a person, a place, or something he will do?',
            why: '“What will you do on Sunday?” What asks about a thing or a plan. Then comes will, then you, then do.' },
          { type: 'choice', fig: pic('wil-car', 'A man stands by a dusty car with a sponge. A bucket of soapy water is on the ground, and a girl stands next to it.'),
            text: 'Dad asks, “Will you help me wash the car?” Nas wants to help.',
            ask: 'What does Nas say?', options: ['Yes, I will.', 'Yes, I do.', 'Yes, I did.'], answer: 0, cols: true,
            wrong: { 1: '“Yes, I do” answers a question that starts with do. Look at the first word of Dad’s question.', 2: '“Yes, I did” is about something already over. Has the car been washed yet?' },
            hint: 'Look at the first word of Dad’s question.',
            why: '“Yes, I will.” A question that starts with will gets an answer with will.' },
          { type: 'say', title: 'Won’t',
            text: ['To say no, use will not. It has a short form: won’t.', 'Like don’t, the apostrophe takes the place of the o in not.'],
            fig: WONT },
          { type: 'choice', text: 'Ben writes a note to Mum.', ask: '“I … forget my lunch box.” Which one is spelt right?',
            options: ['won’t', 'wont', 'wo’nt'], answer: 0, cols: true,
            wrong: { 1: '“wont” has no apostrophe. A short form needs one where a letter dropped out.', 2: '“wo’nt” has the apostrophe in another place. Which letter of not dropped out? The apostrophe goes there.' },
            hint: 'Find the apostrophe. Is it where the o of not was?',
            why: '“I won’t forget my lunch box.” The apostrophe takes the place of the o in not.' },
          { type: 'write', fig: pic('wil-phone', 'A girl talks on the phone. On the other side, Grandma holds a phone too.'),
            text: 'Nas has a school concert on Friday. She calls Grandma.', ask: 'Write the question Nas asks Grandma. Use will.',
            need: ['will'], end: '?', min: 4,
            short: 'Add a few more words. What does Nas want to know?',
            example: 'Will you come to my concert on Friday?',
            hint: 'Nas wants Grandma to come. Start with the word that asks about the future.',
            why: 'A question about the future can start with will. It ends with a question mark.' },
          { type: 'write', starter: 'On Saturday I will', ask: 'What will you do on Saturday? Write your plan.', min: 2,
            short: 'Add a few more words. What will you do, and where?',
            example: 'On Saturday I will visit my cousins.',
            hint: 'Think of something you would like to do.',
            why: 'Saturday has not come yet, so a plan for it uses will.' },
        ],
        takeaways: ['To ask about the future, start with will: Will it rain tomorrow?', 'Or start with a question word, then will: What will you do?', 'Will not has a short form, won’t, with the apostrophe where the o of not was.'],
        say: { prompt: 'In your own words: how do you ask a question about the future?', ref: 'Start with will, like “Will it rain tomorrow?”, or with a question word and then will, like “What will you do?”' },
      },
    ],
    keyIdeas: [
      { id: 'will', text: '<b>Will</b> and a doing word tell about the <b>future</b>, something that has not happened yet: Tomorrow I will swim.', say: 'When do you use will?' },
      { id: 'time', text: '<b>Time words</b> like tomorrow, tonight, soon, later, next week and on Saturday tell about the future.', say: 'Which time words tell about the future?', fig: LATER },
      { id: 'stays', text: 'After will, the doing word <b>stays as it is</b>: will swim, not will swims, will swam or will swimming.', say: 'What happens to the doing word after will?', fig: SAME },
      { id: 'between', text: 'Will goes <b>straight to</b> the doing word, with nothing in between: I will help, not I will to help.', say: 'What is wrong with “I will to help”?' },
      { id: 'three', text: 'Match the doing word to the time word. <b>Yesterday</b> I walked. <b>Every day</b> I walk. <b>Tomorrow</b> I will walk.', say: 'How do you choose between walked, walk and will walk?', fig: THREE },
      { id: 'wont', text: '<b>Will not</b> has a short form: <b>won’t</b>. The apostrophe takes the place of the o in not.', say: 'What is won’t short for, and where does the apostrophe go?' },
      { id: 'ask', text: 'To ask about the future, start with <b>will</b>, or a question word and then will: Will it rain? What will you do?', say: 'How do you ask a question about the future?' },
    ],
    glossary: [
      { term: 'will', def: 'A word that tells about the future. It goes with a doing word: I will swim.' },
      { term: 'future', def: 'The time that has not come yet, like tonight, tomorrow or next week.' },
      { term: 'time words', def: 'Words that tell when, like yesterday, every day, tomorrow and next week.' },
      { term: 'won’t', def: 'The short form of will not: I won’t forget.' },
      { term: 'doing word', def: 'A word that tells what someone does, like swim or visit. Also called a verb.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'later', ask: '“Next week Mei … her cousins.” Which words fit?', options: ['will visit', 'visited', 'visiting'], answer: 0, cols: true,
        why: '“Next week Mei will visit her cousins.” Next week has not come yet, so we use will.' },
      { type: 'widget', lesson: 'later', ask: 'Tap the time word that tells about the future.',
        widget: { type: 'mark', text: 'Yesterday Ali was sick, but tomorrow he will play.', answers: [5], what: 'time word for the future', whats: 'time words for the future',
          notes: { Yesterday: '“Yesterday” is a time word, but it is already over.', will: '“will” tells about the future, but it is not a time word.' } },
        why: '“Tomorrow” tells about the future. “Yesterday” is already over.' },
      { type: 'choice', lesson: 'stays', ask: 'Which sentence is right?', options: ['Sam will visit his grandmother.', 'Sam will visits his grandmother.', 'Sam will visited his grandmother.'], answer: 0,
        why: '“Sam will visit his grandmother.” After will, the doing word stays as it is.' },
      { type: 'widget', lesson: 'stays', ask: 'Make the sentence. One tile does not belong.',
        widget: { type: 'build', words: ['Dad', 'will', 'cook', 'dinner', 'tonight', '.'], extra: ['to'],
          wrong: { to: '“to” does not belong after will. Will goes straight to the doing word.' } },
        why: '“Dad will cook dinner tonight.” Will goes straight to the doing word, with nothing in between.' },
      { type: 'fill', lesson: 'times', ask: 'Fill in both gaps.', template: 'Every day Nas {0} to school.<br>Tomorrow she will {1} to the park.', bank: ['walks', 'walk', 'walking'], answers: ['walks', 'walk'],
        why: 'Every day Nas walks: one girl, again and again, so walks. After will the doing word stays plain: will walk.' },
      { type: 'widget', lesson: 'times', ask: 'Move Mei to the spot that fits “last night”.',
        widget: { type: 'wil-line', who: 'Mei', hair: 'long', forms: ['painted', 'paints', 'will paint'], end: 'a picture.', when: 'Last night', want: 0, start: 2 },
        why: '“Last night Mei painted a picture.” Last night is already over, so painted.' },
      { type: 'choice', lesson: 'plans', ask: 'Which question is right?', options: ['What will you do on Sunday?', 'What you will do on Sunday?', 'What will you did on Sunday?'], answer: 0,
        why: '“What will you do on Sunday?” Will comes before you, and do stays as it is.' },
      { type: 'choice', lesson: 'plans', ask: '“It … rain today.” Which one is spelt right?', options: ['won’t', 'wont', 'wo’nt'], answer: 0, cols: true,
        why: '“It won’t rain today.” Won’t is short for will not. The apostrophe takes the place of the o in not.' },
    ],
    explain: [
      { q: 'Ali wrote: “Tomorrow I will goes to the pool.” What needs fixing? Tell me why.',
        points: ['It should be “Tomorrow I will go to the pool.”', 'After will, the doing word stays as it is.', 'We add no s, no ed and no ing after will.'],
        model: 'It should be “Tomorrow I will go to the pool.” After will, the doing word stays as it is, so goes becomes go. We add no s, no ed and no ing after will.' },
      { q: 'Mei wrote: “Yesterday I will visit my cousin.” What needs fixing? Tell me why.',
        points: ['Yesterday is already over, so will does not fit.', 'It should be “Yesterday I visited my cousin.”', 'Will is only for what has not happened yet, like tomorrow.'],
        model: 'It should be “Yesterday I visited my cousin.” Yesterday is already over, so the doing word goes into the past. Will is only for things that have not happened yet, like tomorrow or next week.' },
    ],
    simulate: [
      { title: 'Time line', intro: 'Choose a sentence. Tap a spot to move the child, and watch the doing word change.',
        widget: { type: 'wil-line', list: [
          { base: 'walk', who: 'Nas', hair: 'long', forms: ['walked', 'walks', 'will walk'], end: 'to school.' },
          { base: 'swim', who: 'Ravi', forms: ['swam', 'swims', 'will swim'], end: 'in the pool.' },
          { base: 'eat', who: 'I', hair: 'long', forms: ['ate', 'eat', 'will eat'], end: 'noodles.' },
          { base: 'go', who: 'Mei', hair: 'long', forms: ['went', 'goes', 'will go'], end: 'to the library.' },
          { base: 'visit', who: 'Sam', forms: ['visited', 'visits', 'will visit'], end: 'his grandmother.' },
          { base: 'play', who: 'we', hair: 'long', forms: ['played', 'play', 'will play'], end: 'chess.' },
        ] },
        prompts: ['Try go. At which spot does it change into a new word?', 'Move to Tomorrow with every sentence. Does the doing word ever change after will?', 'On Every day, which sentences have an s on the doing word? Who are they about?'] },
      { title: 'Fix the slip', intro: 'Each sentence has one word that needs fixing. Find it.',
        screens: [
          { type: 'widget', ask: 'Tap the word that needs fixing.', widget: { type: 'mark', text: 'Tomorrow Ravi will swims in the sea.', answers: [3], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Swims should be swim: “Tomorrow Ravi will swim in the sea.”' },
          { type: 'widget', ask: 'Tap the word that needs fixing.', widget: { type: 'mark', text: 'Next week we will visited the museum.', answers: [4], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Visited should be visit: “Next week we will visit the museum.”' },
          { type: 'widget', ask: 'Tap the word that does not belong.', widget: { type: 'mark', text: 'I will to help Grandma tonight.', answers: [2], what: 'word that does not belong', whats: 'words that do not belong' },
            why: 'To does not belong: “I will help Grandma tonight.”' },
          { type: 'widget', ask: 'Tap the word that needs fixing.', widget: { type: 'mark', text: 'Tomorrow Mei went to the dentist.', answers: [2], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Went is for something already over: “Tomorrow Mei will go to the dentist.”' },
          { type: 'widget', ask: 'Tap the word that needs fixing.', widget: { type: 'mark', text: 'Soon the baby will sleeping.', answers: [4], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Sleeping should be sleep: “Soon the baby will sleep.”' },
          { type: 'widget', ask: 'Tap the word that needs fixing.', widget: { type: 'mark', text: 'I wont forget your birthday.', answers: [1], what: 'word that needs fixing', whats: 'words that need fixing' },
            why: 'Wont needs an apostrophe: “I won’t forget your birthday.”' },
        ] },
      { title: 'Which words fit?', intro: 'Choose the words that fit the time word.',
        screens: [
          { type: 'choice', ask: '“Tonight Dad … fish for dinner.” Which words fit?', options: ['will cook', 'cooked'], answer: 0, cols: true, why: 'Tonight has not come yet, so will cook.' },
          { type: 'choice', ask: '“Last Saturday we … a kite.” Which words fit?', options: ['made', 'will make'], answer: 0, cols: true, why: 'Last Saturday is already over, so made.' },
          { type: 'choice', ask: '“Will you … with me after school?” Which word fits?', options: ['play', 'played'], answer: 0, cols: true, why: 'After will, the doing word stays as it is: Will you play with me after school?' },
          { type: 'choice', ask: '“Next week Sam … his grandmother.” Which words fit?', options: ['will visit', 'visited'], answer: 0, cols: true, why: 'Next week has not come yet, so will visit.' },
          { type: 'choice', ask: '“Yesterday the bus … late.” Which words fit?', options: ['came', 'will come'], answer: 0, cols: true, why: 'Yesterday is already over, so came.' },
          { type: 'choice', ask: '“Will Grandma come tonight?” Which answer fits?', options: ['Yes, she will.', 'Yes, she did.'], answer: 0, cols: true, why: 'A question that starts with will gets an answer with will: Yes, she will.' },
        ] },
    ],
  });
})();
