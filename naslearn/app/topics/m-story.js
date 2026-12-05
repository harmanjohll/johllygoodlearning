/* NasLearn · Maths · Story sums (Primary 2)
   Word problems with bar models: part and whole, comparing (more and fewer),
   two step stories with adding and taking away, and one step stories with
   equal groups (× and ÷). The habit: read the story, draw the model, put a
   question mark on what is missing, then write the number sentence and the
   answer statement.
   Registered here:
     stybar   label a bar model by tapping: tap a box, then the number (or ?)
              that goes in it. In a comparison, a Swap button gives the longer
              bar to the one with more.
     sty-bus  a drawn scene: a bus at a stop.
   Small bar model pictures for choice options are drawn by miniPart and miniCmp. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const term = (t) => `<span class="term">${t}</span>`;
  const M = '−';

  S.css('m-story', `
.sty{display:grid;gap:14px;justify-items:center;width:100%}
.sty-mod{display:grid;gap:4px;width:100%;max-width:460px}
.sty-top{display:grid;justify-items:center;gap:6px}
.sty-brace{width:100%;height:14px;border:2px solid var(--ink2);border-bottom:0;border-radius:12px 12px 0 0;position:relative}
.sty-brace::after{content:"";position:absolute;left:50%;top:-8px;width:2px;height:8px;background:var(--ink2);transform:translateX(-50%)}
.sty-row,.sty-labs,.sty-track{display:flex;width:100%}
.sty-seg{display:grid;place-items:center;min-width:56px;min-height:60px;padding:6px 3px;background:var(--soft);border:1.6px solid var(--subj);border-left-width:0}
.sty-seg:first-child{border-left-width:1.6px;border-radius:6px 0 0 6px}
.sty-seg:last-child{border-radius:0 6px 6px 0}
.sty-seg:only-child{border-radius:6px}
.sty-seg.b2{background:color-mix(in srgb,var(--subj) 28%,var(--paper))}
.sty-seg.sty-gap{background:var(--paper);border-style:dashed;border-left-width:0}
.sty-seg.unk{background:var(--paper);border-style:dashed}
.sty-labs span{min-width:56px;padding:2px 2px 0;font-size:15px;line-height:1.25;color:var(--ink2);text-align:center}
.sty-val{font:700 20px var(--text);color:var(--ink);min-height:24px}
.sty-val.q,.sty-slot.q,.sty-chip.q{color:var(--shu)}
.sty-slot.q-slot{min-width:48px;margin:0;padding:0 8px}
.sty-slot.filled{background:var(--paper)}
.sty-slot.right{background:color-mix(in srgb,var(--ok) 15%,var(--paper))}
.sty-slot.wrong{background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.sty-cmp{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px 10px;align-items:center;width:100%;max-width:460px}
.sty-name{font:700 16px var(--text);color:var(--ink2)}
.sty-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sty-chip.q-chip{min-width:60px}
.sty-swap{appearance:none;font:700 16px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--subj);border-radius:10px;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.sty-swap:active{transform:scale(.96)}
.sty button:disabled{cursor:default}
.sty-swap:disabled{opacity:.45}
.sty-mini{width:250px;max-width:100%;height:auto}
.sty-mini .b{fill:var(--soft);stroke:var(--subj);stroke-width:1.5}
.sty-mini .b2{fill:color-mix(in srgb,var(--subj) 28%,var(--paper))}
.sty-mini .u{fill:var(--paper);stroke-dasharray:5 4}
.sty-mini text{font:700 15px var(--text);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.sty-mini .lab{font-size:13px;fill:var(--ink2)}
.sty-mini .nm{font-size:14px;fill:var(--ink2);text-anchor:start}
.sty-mini .q{fill:var(--shu)}
.sty-mini .br{fill:none;stroke:var(--ink2);stroke-width:1.5}
`);

  const isQ = (v) => String(v) === '?';
  const spoken = (v) => (isQ(v) ? 'the question mark' : String(v));
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- stybar: label a bar model ----------
     cfg: kind 'part' | 'compare', chips ['245', '130', '?'] (each used once), wrong { 'chip@slot' | 'chip': message }.
       part:    parts [{ w, label, a | v }], total { a | v } (optional). A part or the total with `a` is a box to fill
                (a is the chip that belongs there); with `v` it is printed (v: '' leaves an equal part blank).
       compare: bars [{ name, w, a | v }] in the right order, diff { a | v }. The difference piece sits on the shorter bar.
                swap: true shows a Swap the names button; startSwapped: true starts with the names the wrong way round,
                so she decides who gets the longer bar. swapMsg: what to say if the names are the wrong way round.
     Slot keys for wrong: p0, p1 and so on, total, b0 and b1 (the bars in cfg order), diff.
     As a figure (ctx.figure or static) every box shows its answer. In ctx.free mode nothing is marked. */
  S.widget('stybar', (host, cfg, ctx) => {
    const cmp = cfg.kind === 'compare';
    const picture = !!(cfg.static || ctx.figure);
    const marked = !picture && !ctx.free && !cfg.free;
    const chips = (cfg.chips || []).map(String);
    const slots = [];
    if (cmp) {
      cfg.bars.forEach((b, i) => { if (b.a != null) slots.push({ k: 'b' + i, a: String(b.a), name: `${b.name}’s bar` }); });
      if (cfg.diff && cfg.diff.a != null) slots.push({ k: 'diff', a: String(cfg.diff.a), name: 'the difference' });
    } else {
      cfg.parts.forEach((p, i) => { if (p.a != null) slots.push({ k: 'p' + i, a: String(p.a), name: p.label ? `the part marked “${p.label}”` : `part ${i + 1}` }); });
      if (cfg.total && cfg.total.a != null) slots.push({ k: 'total', a: String(cfg.total.a), name: 'the whole' });
    }
    const byKey = {}; slots.forEach((s) => { byKey[s.k] = s; });
    const put = {}, mark = {};
    let cur = slots.length ? slots[0].k : null, locked = false;
    let swapped = !!(cmp && cfg.swap && cfg.startSwapped && !picture);

    const w = el('div', 'sty');
    w.innerHTML = `<div class="sty-model"></div>
      ${picture ? '' : `<div class="sty-chips">${chips.map((c, i) => `<button type="button" class="q-chip mathy sty-chip${isQ(c) ? ' q' : ''}" data-chip="${i}"${isQ(c) ? ' aria-label="question mark"' : ''}>${c}</button>`).join('')}</div>
      ${cmp && cfg.swap ? '<button type="button" class="sty-swap" data-swap>Swap the names</button>' : ''}
      <div class="nw-note" aria-live="polite">Tap a box, then tap what goes in it.</div>`}`;
    host.appendChild(w);
    const model = w.querySelector('.sty-model'), note = w.querySelector('.nw-note');
    model.style.width = '100%';
    const say = (t) => { if (note) note.textContent = t; };

    const cell = (k, o) => {
      if (o.a != null && !picture) return `<button type="button" class="q-slot sty-slot" data-slot="${k}"></button>`;
      const v = o.v != null ? o.v : o.a != null ? o.a : '';
      return `<b class="sty-val${isQ(v) ? ' q' : ''}">${v}</b>`;
    };
    const fixedUnknown = (o) => o.a == null && isQ(o.v);

    function build() {
      if (cmp) {
        const ws = cfg.bars.map((b) => b.w), maxW = Math.max(...ws);
        const shortRow = ws.indexOf(Math.min(...ws));
        const order = swapped ? [1, 0] : [0, 1];
        model.innerHTML = `<div class="sty-cmp">${order.map((p, r) => {
          const b = cfg.bars[p], pct = (ws[r] / maxW) * 100;
          const gap = r === shortRow && cfg.diff ? `<div class="sty-seg sty-gap" style="flex:1 1 0px">${cell('diff', cfg.diff)}</div>` : '';
          return `<div class="sty-name">${b.name}</div><div class="sty-track"><div class="sty-seg${r ? ' b2' : ''}${fixedUnknown(b) ? ' unk' : ''}" style="flex:0 0 ${pct.toFixed(2)}%">${cell('b' + p, b)}</div>${gap}</div>`;
        }).join('')}</div>`;
        const names = order.map((p) => cfg.bars[p].name);
        model.setAttribute('role', picture ? 'img' : 'group');
        model.setAttribute('aria-label', `Two bars. ${names[0]} has the longer bar, ${names[1]} the shorter one.`);
      } else {
        const labelled = cfg.parts.some((p) => p.label);
        const fx = (p) => `flex:${p.w} 1 0px`;
        model.innerHTML = `<div class="sty-mod">
          ${cfg.total ? `<div class="sty-top">${cell('total', cfg.total)}<div class="sty-brace"></div></div>` : ''}
          <div class="sty-row">${cfg.parts.map((p, i) => `<div class="sty-seg${fixedUnknown(p) ? ' unk' : ''}" style="${fx(p)}">${cell('p' + i, p)}</div>`).join('')}</div>
          ${labelled ? `<div class="sty-labs">${cfg.parts.map((p) => `<span style="${fx(p)}">${p.label || ''}</span>`).join('')}</div>` : ''}
        </div>`;
        model.setAttribute('role', picture ? 'img' : 'group');
        model.setAttribute('aria-label', `A bar model with ${cfg.parts.length} parts${cfg.total ? ' and a whole' : ''}.`);
      }
      refresh();
    }

    function refresh() {
      model.querySelectorAll('[data-slot]').forEach((b) => {
        const k = b.dataset.slot, s = byKey[k], v = put[k] == null ? null : chips[put[k]];
        b.textContent = v == null ? '' : v;
        b.classList.toggle('filled', v != null);
        b.classList.toggle('q', v != null && isQ(v));
        b.classList.toggle('cur', !locked && k === cur && v == null);
        b.classList.toggle('right', mark[k] === 'right');
        b.classList.toggle('wrong', mark[k] === 'wrong');
        b.disabled = locked;
        b.setAttribute('aria-label', `${cap(s.name)}: ${v == null ? 'empty' : isQ(v) ? 'question mark' : v}`);
      });
      const used = new Set(Object.values(put));
      w.querySelectorAll('[data-chip]').forEach((c) => {
        const u = used.has(+c.dataset.chip);
        c.classList.toggle('used', u);
        c.disabled = locked || u;
      });
      const sw = w.querySelector('[data-swap]'); if (sw) sw.disabled = locked;
    }
    /** The next empty box after `from`, wrapping round; the first empty box if `from` is not a box. */
    const nextEmpty = (from) => {
      const ks = slots.map((s) => s.k), at = ks.indexOf(from);
      for (let n = 0; n < ks.length; n++) { const k = ks[(at + 1 + n) % ks.length]; if (put[k] == null) return k; }
      return null;
    };

    if (!picture) {
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const sl = ev.target.closest('[data-slot]');
        if (sl) {
          const k = sl.dataset.slot, s = byKey[k];
          S.sfx('tap');
          if (put[k] != null) { const v = chips[put[k]]; delete put[k]; delete mark[k]; cur = k; say(`Took ${spoken(v)} off ${s.name}.`); }
          else { cur = k; say(`Now tap what goes on ${s.name}.`); }
          refresh(); ctx.changed(); return;
        }
        const ch = ev.target.closest('[data-chip]');
        if (ch) {
          if (cur == null || put[cur] != null) cur = nextEmpty(cur);
          if (cur == null) { say('Every box has something in it. Tap a box to change it.'); return; }
          const i = +ch.dataset.chip, k = cur;
          put[k] = i; delete mark[k]; S.sfx('tap');
          say(`${cap(spoken(chips[i]))} is on ${byKey[k].name}.`);
          cur = nextEmpty(k);
          refresh(); ctx.changed(); return;
        }
        if (ev.target.closest('[data-swap]')) {
          swapped = !swapped; S.sfx('tap');
          build();
          const order = swapped ? [1, 0] : [0, 1];
          say(`Swapped. Now ${cfg.bars[order[0]].name} has the longer bar.`);
          ctx.changed();
        }
      });
    }
    build();

    if (picture) return { ready: () => true, check: () => ({ ok: true }) };
    return {
      speak: () => `Put these on the model: ${chips.map((c) => (isQ(c) ? 'question mark' : c)).join(', ')}.${cfg.swap ? ' You can swap the names.' : ''}`,
      ready: () => slots.every((s) => put[s.k] != null),
      check() {
        if (!marked) return { ok: true };
        if (cmp && cfg.swap && swapped) return { ok: false, msg: cfg.swapMsg || 'Who has more? That one needs the longer bar. Press Swap the names.' };
        let first = null;
        slots.forEach((s) => {
          const v = put[s.k] == null ? null : chips[put[s.k]];
          const ok = v === s.a;
          mark[s.k] = ok ? 'right' : 'wrong';
          if (!ok && !first) first = { s, v };
        });
        refresh();
        if (!first) return { ok: true };
        const wr = cfg.wrong || {};
        const v = first.v, s = first.s;
        const msg = wr[`${v}@${s.k}`] || wr[v] || (isQ(v)
          ? 'The question mark goes on the number the story does not tell us. What does the question ask for?'
          : isQ(s.a)
            ? `The story tells us ${v}. Which number does it not tell us? That one gets the question mark.`
            : `Does ${v} go on ${s.name}? Read the story again: what is ${v}?`);
        return { ok: false, msg };
      },
      retry() {
        let moved = false;
        slots.forEach((s) => { if (mark[s.k] === 'wrong') { delete put[s.k]; moved = true; } delete mark[s.k]; });
        cur = nextEmpty(null);
        say(moved ? 'The ones that did not fit are back in the row.' : 'Tap a box, then tap what goes in it.');
        refresh();
      },
      reveal() {
        swapped = false;
        Object.keys(put).forEach((k) => delete put[k]);
        slots.forEach((s) => {
          const used = new Set(Object.values(put));
          const i = chips.findIndex((c, j) => c === s.a && !used.has(j));
          if (i !== -1) put[s.k] = i;
          mark[s.k] = 'right';
        });
        cur = null;
        build();
        say('');
      },
      lock(on) { locked = !!on; refresh(); },
      destroy() {},
    };
  });

  /* ---------- small bar model pictures, for choice options ---------- */
  const tx = (x, y, t, cls) => `<text x="${typeof x === 'number' ? x.toFixed(1) : x}" y="${y}"${cls ? ` class="${cls}"` : ''}>${t}</text>`;
  /** A part whole model: parts [{ v, w, label }], total (number or '?'). */
  function miniPart(parts, total) {
    const L = 8, R = 242, sum = parts.reduce((s, p) => s + p.w, 0), sc = (R - L) / sum, mid = (L + R) / 2;
    let x = L, body = '';
    parts.forEach((p) => {
      const wd = p.w * sc;
      body += `<rect class="b${isQ(p.v) ? ' u' : ''}" x="${x.toFixed(1)}" y="40" width="${wd.toFixed(1)}" height="30" rx="3"/>`;
      body += tx(x + wd / 2, 55, p.v, isQ(p.v) ? 'q' : '');
      if (p.label) body += tx(x + wd / 2, 84, p.label, 'lab');
      x += wd;
    });
    const brace = `<path class="br" d="M${L} 34 Q${L} 26 ${L + 8} 26 L${mid - 8} 26 Q${mid} 26 ${mid} 18 Q${mid} 26 ${mid + 8} 26 L${R - 8} 26 Q${R} 26 ${R} 34"/>`;
    const lab = `A whole of ${isQ(total) ? 'question mark' : total}, in parts ${parts.map((p) => (isQ(p.v) ? 'question mark' : p.v)).join(' and ')}`;
    return `<svg class="sty-mini" viewBox="0 0 250 94" role="img" aria-label="${lab}">${tx(mid, 9, total, isQ(total) ? 'q' : '')}${brace}${body}</svg>`;
  }
  /** Two bars to compare: bars [{ name, v, w }], diff (number or '?') on the shorter bar. */
  function miniCmp(bars, diff) {
    const L = 62, R = 242, maxW = Math.max(...bars.map((b) => b.w)), sc = (R - L) / maxW;
    let body = '';
    bars.forEach((b, i) => {
      const y = 8 + i * 44, wd = b.w * sc;
      body += tx(4, y + 15, b.name, 'nm');
      body += `<rect class="b${i ? ' b2' : ''}${isQ(b.v) ? ' u' : ''}" x="${L}" y="${y}" width="${wd.toFixed(1)}" height="30" rx="3"/>`;
      body += tx(L + wd / 2, y + 15, b.v, isQ(b.v) ? 'q' : '');
    });
    if (diff != null) {
      const sh = bars.reduce((m, b, i) => (b.w < bars[m].w ? i : m), 0), y = 8 + sh * 44, x0 = L + bars[sh].w * sc;
      body += `<rect class="b u" x="${x0.toFixed(1)}" y="${y}" width="${(R - x0).toFixed(1)}" height="30" rx="3"/>`;
      body += tx((x0 + R) / 2, y + 15, diff, isQ(diff) ? 'q' : '');
    }
    const long = bars.reduce((m, b) => (b.w > m.w ? b : m), bars[0]);
    const lab = bars.map((b) => `${b.name}: ${isQ(b.v) ? 'question mark' : b.v}`).join(', ')
      + (diff != null ? `. ${long.name}’s bar is longer, by ${isQ(diff) ? 'question mark' : diff}` : '');
    return `<svg class="sty-mini" viewBox="0 0 250 90" role="img" aria-label="${lab}">${body}</svg>`;
  }

  /* ---------- a drawn scene ---------- */
  S.scene('sty-bus', `<line class="ground" x1="10" y1="160" x2="330" y2="160"/><circle class="kin" cx="306" cy="32" r="14"/>
    <rect class="dye" x="20" y="40" width="234" height="104" rx="14"/>
    ${[34, 80, 126].map((x) => `<rect class="paper" x="${x}" y="54" width="38" height="36" rx="4"/><circle class="fill" cx="${x + 19}" cy="80" r="7"/>`).join('')}
    <rect class="paper" x="176" y="54" width="44" height="84" rx="4"/><path class="ink" d="M198 54v84"/>
    <rect class="paper" x="228" y="54" width="16" height="40" rx="3"/>
    <circle class="fill" cx="62" cy="144" r="15"/><circle class="dot" cx="62" cy="144" r="4"/>
    <circle class="fill" cx="146" cy="144" r="15"/><circle class="dot" cx="146" cy="144" r="4"/>
    ${S.PERSON ? S.PERSON(290, 160, 0.82, { armUp2: true, hair: 'long' }) : ''}`);

  /* ---------- the topic ---------- */
  const part = (parts, total) => ({ type: 'bar', kind: 'part', parts, total });
  const cmpBar = (bars, diff) => ({ type: 'bar', kind: 'compare', bars, diff });
  const units = (n, v, total, label) => ({ type: 'bar', kind: 'part', total, parts: Array.from({ length: n }, (_, i) => ({ v: i === 0 ? v : (isQ(v) ? '' : v), w: 1, label: i === 0 ? label : '' })) });

  /** Keep a sum such as 245 + 130 = 375 on one line: non breaking spaces round the signs, in every visible string. */
  const SKIP = new Set(['id', 'type', 'kind', 'lesson', 'glyph', 'answers', 'bank', 'chips', 'a', 'scene']);
  const keepSums = (v) => {
    if (typeof v === 'string') return v.replace(/ ([×÷=+−]) /g, ' $1 ');
    if (Array.isArray(v)) return v.map(keepSums);
    if (v && typeof v === 'object') { const o = {}; Object.keys(v).forEach((k) => { o[k] = SKIP.has(k) ? v[k] : keepSums(v[k]); }); return o; }
    return v;
  };

  const DRINKS = part([{ v: 245, w: 245, label: 'morning' }, { v: 130, w: 130, label: 'afternoon' }], '?');
  const HALL = part([{ v: 185, w: 185, label: 'girls' }, { v: '?', w: 135, label: 'boys' }], 320);
  const BUS = part([{ v: 26, w: 26, label: 'got off' }, { v: 48, w: 48, label: 'still on' }], '?');
  const MARBLES = cmpBar([{ name: 'Siti', v: 52, w: 52 }, { name: 'Ravi', v: 34, w: 34 }], '?');
  const BEADS = cmpBar([{ name: 'Mei', v: 75, w: 75 }, { name: 'Jun', v: 48, w: 48 }], '?');
  const STICK = cmpBar([{ name: 'Ali', v: '?', w: 45 }, { name: 'Ben', v: 30, w: 30 }], 15);
  const CARDS = cmpBar([{ name: 'Ken', v: 64, w: 64 }, { name: 'Sam', v: '?', w: 39 }], 25);
  const STEP1 = part([{ v: 245, w: 245, label: 'had' }, { v: 130, w: 130, label: 'bought' }], '?');
  const STEP2 = part([{ v: 90, w: 90, label: 'gave away' }, { v: '?', w: 285, label: 'left' }], 375);
  const ORANGES = units(5, 4, '?', 'one bag');
  const SWEETS = units(3, '?', 24, 'one child');
  const STEPS = ['One step', 'Two steps'];

  window.Studio.topic(keepSums({
    id: 'm-story', subject: 'maths', title: 'Story sums',
    unit: 'Word problems',
    blurb: 'Read a story, draw a bar model and find the missing number. Compare with more and fewer, solve stories in two steps, and use equal groups.',
    badge: { name: 'Bar model builder', glyph: 'blocks' },
    lessons: [
      {
        id: 'part', title: 'Part and whole', mins: 5,
        goal: 'Draw a part whole model, then find the whole or a missing part.',
        screens: [
          { type: 'widget', text: 'The canteen sold 245 drinks in the morning and 130 in the afternoon. How many drinks did it sell in all?',
            ask: 'Label the model. The question mark goes on what we must find.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 245, label: 'morning', a: '245' }, { w: 130, label: 'afternoon', a: '130' }], total: { a: '?' }, chips: ['245', '130', '?'],
              wrong: { '?': 'The story tells us the morning and the afternoon. What does the question ask for?' } },
            hint: 'Morning and afternoon are two parts. All the drinks together is the whole.',
            why: 'The morning and the afternoon are the parts. All the drinks is the whole, so the question mark goes over the whole bar.' },
          { type: 'say', title: 'Read, draw, find',
            text: [`The ${term('parts')} make the ${term('whole')}.`, 'Read the story. Draw the model. Put a question mark on what is missing. Then write the number sentence and the answer.'],
            fig: DRINKS },
          { type: 'fill', mathy: true, text: `Now write the ${term('number sentence')}.`, fig: DRINKS,
            template: '{0} {1} {2} = {3}', bank: ['245', '130', '+', M, '375', '115'], answers: [['245', '130'], '+', ['130', '245'], '375'],
            wrong: { [M]: 'Taking away finds a part. Here we know both parts, and we need the whole.', 115: '115 is the difference between the parts. The whole is bigger than both parts.', 375: '375 is the whole. That is the answer, so it goes after the = sign.' },
            hint: 'Both parts are known. Put them together to find the whole.',
            why: '245 + 130 = 375. Adding the parts gives the whole.' },
          { type: 'choice', text: ['245 + 130 = 375.', 'The question was: how many drinks did the canteen sell in all?'], ask: `Which ${term('answer statement')} fits?`,
            options: ['The canteen sold 375 drinks in all.', '375 drinks were sold in the morning.', '375'], answer: 0,
            wrong: { 1: 'Only 245 drinks were sold in the morning. 375 is the morning and the afternoon together.', 2: '375 is the right number. An answer statement says it in a sentence: 375 what?' },
            hint: 'An answer statement answers the question in a full sentence.',
            why: 'An answer statement answers the question in words: the canteen sold 375 drinks in all.' },
          { type: 'widget', text: 'There are 320 children in the hall. 185 are girls. The rest are boys. How many boys are there?', ask: 'Label the model.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 185, label: 'girls', a: '185' }, { w: 135, label: 'boys', a: '?' }], total: { a: '320' }, chips: ['320', '185', '?'],
              wrong: { '320@p0': '320 is all the children, not only the girls.', '320@p1': '320 is all the children, not only the boys.' } },
            hint: 'All the children make the whole. The girls and the boys are the parts.',
            why: 'All 320 children are the whole. The girls, 185, are one part. The boys are the missing part, so they get the question mark.' },
          { type: 'say', title: 'Finding a part',
            text: 'When you know the whole and one part, take that part away from the whole. What is left is the other part.',
            fig: HALL },
          { type: 'number', ask: 'How many boys are there?', fig: HALL, answer: 135,
            wrong: { 505: '505 is 320 + 185. That is more than all the children. Can a part be bigger than the whole?', 265: 'Check the ones: 0 take away 5 cannot be done. Regroup first.', 145: 'Check the tens. After you regroup for the ones, the 2 tens become 1 ten.' },
            hint: 'Take the part you know away from the whole.',
            why: '320 − 185 = 135. There are 135 boys. Check: 135 + 185 = 320.' },
          { type: 'choice', text: 'Some people were on a bus. At a stop, 26 got off. Now 48 are still on the bus. How many were on the bus at first?',
            ask: 'Which model fits the story?',
            options: [
              miniPart([{ v: 26, w: 26, label: 'got off' }, { v: 48, w: 48, label: 'still on' }], '?'),
              miniPart([{ v: 26, w: 26, label: 'got off' }, { v: '?', w: 22, label: 'still on' }], 48),
              miniCmp([{ name: 'still on', v: 48, w: 48 }, { name: 'got off', v: 26, w: 26 }], '?'),
            ], answer: 0,
            wrong: { 1: 'Here 48 is the whole. But 48 are only the people still on the bus. Were there more at first?', 2: 'This model compares two numbers. The question does not ask how many more. It asks how many were on the bus at first.' },
            hint: 'Think about the start. Who was on the bus at first?',
            why: 'Everyone was on the bus at first. Some got off and some are still on. So 26 and 48 are the parts, and the whole is the question mark.' },
          { type: 'number', text: '26 got off. 48 are still on the bus.', ask: 'How many people were on the bus at first?', fig: BUS, answer: 74,
            wrong: { 22: '22 is 48 − 26. “Got off” does not always mean take away. Look at the model: where is the question mark?', 64: 'Check the ones: 6 + 8 is 14. Did you carry the 1 ten?' },
            hint: 'The question mark is over the whole bar. Put the parts together.',
            why: '26 + 48 = 74. There were 74 people on the bus at first.' },
        ],
        takeaways: ['Read the story, draw the model, and put a question mark on what is missing.', 'Know both parts? Add them to find the whole.', 'Know the whole and one part? Take away to find the other part.'],
        say: { prompt: 'In your own words: how do you find a missing part?', ref: 'The parts make the whole. I take the part I know away from the whole, and what is left is the missing part.' },
      },
      {
        id: 'compare', title: 'More and fewer', mins: 5,
        goal: 'Compare two amounts with two bars, and find the difference or a missing amount.',
        screens: [
          { type: 'choice', text: 'Siti has 52 marbles. Ravi has 34 marbles.', fig: MARBLES,
            ask: 'What does the question mark stand for?',
            options: ['How many more marbles Siti has', 'How many marbles they have in all', 'How many marbles Ravi has'], answer: 0,
            wrong: { 1: 'In all would be one long bar with both amounts in it. Here one bar is under the other.', 2: 'Ravi’s bar already says 34. The question mark is on the piece after it.' },
            hint: 'Look at where the question mark is: at the end of Ravi’s bar, under Siti’s.',
            why: 'The question mark is the piece of Siti’s bar that Ravi’s bar does not reach. It shows how many more marbles Siti has.' },
          { type: 'say', title: 'The difference',
            text: `To ${term('compare')}, draw one bar under the other, starting at the same place. The extra piece on the longer bar is the ${term('difference')}.`,
            fig: MARBLES },
          { type: 'number', text: 'Siti has 52 marbles. Ravi has 34.', ask: 'How many more marbles does Siti have?', fig: MARBLES, answer: 18,
            wrong: { 86: '86 is 52 + 34. “How many more” asks for the difference, not for both together.', 22: 'Check the ones: 2 take away 4 cannot be done. Regroup 1 ten first.', 28: 'Check the tens. After you regroup, the 5 tens become 4 tens.' },
            hint: 'Take the smaller number from the bigger one.',
            why: '52 − 34 = 18. Siti has 18 more marbles than Ravi.' },
          { type: 'choice', text: 'Mei has 75 beads. Jun has 48 beads.', fig: BEADS,
            ask: 'How many fewer beads does Jun have?', options: ['27', '33', '123'], answer: 0, cols: true,
            wrong: { 1: 'Check the ones: 5 take away 8 cannot be done. Regroup 1 ten first.', 2: '123 is 75 + 48. “How many fewer” asks for the difference too.' },
            hint: '“Fewer” also asks for the difference. Take the smaller from the bigger.',
            why: '75 − 48 = 27. Jun has 27 fewer beads than Mei.' },
          { type: 'widget', text: 'Ali has 15 more stickers than Ben. Ben has 30 stickers. How many stickers does Ali have?',
            ask: 'Give the longer bar to the one with more. Then label the model.',
            widget: { type: 'stybar', kind: 'compare', bars: [{ name: 'Ali', w: 45, a: '?' }, { name: 'Ben', w: 30, a: '30' }], diff: { a: '15' }, swap: true, startSwapped: true, chips: ['30', '15', '?'],
              wrong: { '15@b0': '15 is not how many Ali has. It is how many more Ali has than Ben.', '15@b1': '15 is not how many Ben has. It is how many more Ali has than Ben.' } },
            hint: 'Who has more stickers, Ali or Ben?',
            why: 'Ali has more, so Ali gets the longer bar. Ben’s bar is 30. The extra piece is 15. Ali’s bar gets the question mark.' },
          { type: 'number', text: 'Ali has 15 more stickers than Ben. Ben has 30.', ask: 'How many stickers does Ali have?', fig: STICK, answer: 45,
            wrong: { 15: '15 is only the extra piece. Ali’s bar is longer than that.', 30: '30 is how many Ben has. Ali has more than Ben.' },
            hint: 'Ali’s bar is as long as Ben’s bar, and then the extra piece.',
            why: '30 + 15 = 45. Ali has 45 stickers.' },
          { type: 'say', title: 'Read the question',
            text: 'The word “more” does not tell you to add. Draw the bars first. The model shows you whether to add or take away.',
            fig: STICK },
          { type: 'choice', text: 'Ken has 64 cards. He has 25 more cards than Sam. How many cards does Sam have?',
            ask: 'Which model fits the story?',
            options: [
              miniCmp([{ name: 'Ken', v: 64, w: 64 }, { name: 'Sam', v: '?', w: 39 }], 25),
              miniCmp([{ name: 'Ken', v: 64, w: 39 }, { name: 'Sam', v: '?', w: 64 }], 25),
              miniCmp([{ name: 'Ken', v: 64, w: 64 }, { name: 'Sam', v: 25, w: 25 }], '?'),
            ], answer: 0,
            wrong: { 1: 'In this model Sam’s bar is longer. Who has more cards?', 2: 'Here 25 is on Sam’s bar. But 25 is how many more Ken has, not how many Sam has.' },
            hint: 'Who has more cards? That one gets the longer bar.',
            why: 'Ken has more, so Ken’s bar is longer, by 25. Sam’s bar is the shorter one, with the question mark.' },
          { type: 'number', text: 'Ken has 64 cards. He has 25 more cards than Sam.', ask: 'How many cards does Sam have?', fig: CARDS, answer: 39,
            wrong: { 89: '89 is 64 + 25. Ken has more, so Sam has fewer than 64.', 41: 'Check the ones: 4 take away 5 cannot be done. Regroup 1 ten first.', 49: 'Check the tens. After you regroup, the 6 tens become 5 tens.' },
            hint: 'Sam’s bar is shorter. Take the extra piece away from Ken’s 64.',
            why: '64 − 25 = 39. Sam has 39 cards.' },
        ],
        takeaways: ['To compare, draw one bar under the other.', 'The difference is the extra piece on the longer bar.', 'The one with more gets the longer bar. “More” does not always mean add.'],
        say: { prompt: 'In your own words: Ken has 25 more cards than Sam. Whose bar is longer, and why?', ref: 'Ken’s bar is longer, because Ken has more cards. Sam’s bar is shorter by 25.' },
      },
      {
        id: 'two', title: 'Two steps', mins: 5,
        goal: 'Solve a story in two steps, using the answer to step 1 in step 2.',
        screens: [
          { type: 'widget', text: 'Mei had 245 stickers. She bought 130 more. Then she gave away 90. How many stickers does she have now?',
            ask: 'Step 1 is about buying. Label the model for step 1.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 245, label: 'had', a: '245' }, { w: 130, label: 'bought', a: '130' }], total: { a: '?' }, chips: ['245', '130', '90', '?'],
              wrong: { 90: '90 is for step 2, when she gave some away. Step 1 is only about buying.' } },
            hint: 'Step 1 puts together what she had and what she bought.',
            why: 'Step 1 puts together what Mei had and what she bought. The whole gets the question mark. The 90 waits for step 2.' },
          { type: 'number', ask: 'Step 1: how many stickers did Mei have after buying?', fig: STEP1, answer: 375,
            wrong: { 115: '115 is 245 − 130. Buying more makes the number bigger.', 285: 'That gives away the 90 as well. Step 1 stops after the buying.' },
            hint: 'Add what she had and what she bought.',
            why: '245 + 130 = 375. That is step 1. She has not given any away yet.' },
          { type: 'say', title: 'Two steps',
            text: [`This story needs ${term('two steps')}.`, 'The answer to step 1 becomes the whole in step 2. Now take away the 90 she gave away.'],
            fig: STEP2 },
          { type: 'number', ask: 'Step 2: how many stickers does Mei have now?', fig: STEP2, answer: 285,
            wrong: { 375: '375 is the answer to step 1. She gave some away after that.', 465: '465 is 375 + 90. Giving away makes the number smaller.', 155: '155 is 245 − 90. That leaves out the 130 she bought.', 325: 'Check the tens: 7 tens take away 9 tens cannot be done. Regroup 1 hundred first.' },
            hint: 'The whole is 375. Take away the part she gave away.',
            why: '375 − 90 = 285. Mei has 285 stickers now.' },
          { type: 'choice', text: 'Raj wrote: 245 + 130 = 375. Mei has 375 stickers now.', ask: 'What did Raj forget?',
            options: ['Step 2: she gave away 90', 'To add the 90 too', 'Nothing. He is right.'], answer: 0,
            wrong: { 1: 'Adding 90 makes the number bigger. Did Mei get more stickers, or give some away?', 2: 'Read the story to the end. What did Mei do after she bought more?' },
            hint: 'Read the story again, right to the end.',
            why: 'Raj stopped after step 1. Mei gave away 90 after that: 375 − 90 = 285.' },
          { type: 'number', text: 'A bus had 48 people on it. At a stop, 15 got off and 22 got on.', ask: 'How many people are on the bus now?',
            fig: { type: 'pic', scene: 'sty-bus', alt: 'A bus at a stop, with a girl who has just got off.' }, answer: 55,
            wrong: { 33: '33 is how many were left after 15 got off. Then 22 got on.', 85: '85 adds all three numbers. The 15 who got off left the bus.', 11: '11 takes away the 22 as well. People who get on make the number bigger.' },
            hint: 'Step 1: some got off. Step 2: some got on.',
            hint2: 'After 15 got off, there were 48 − 15 people. Then 22 got on.',
            why: '48 − 15 = 33. Then 33 + 22 = 55. There are 55 people on the bus now.' },
          { type: 'number', text: 'Wei has 30 stickers. Nur has 15 more stickers than Wei.', ask: 'How many stickers do they have altogether?',
            fig: cmpBar([{ name: 'Wei', v: 30, w: 30 }, { name: 'Nur', v: '?', w: 45 }], 15), answer: 75,
            wrong: { 45: '45 is how many Nur has. That is step 1. The question asks for both of them together.', 60: '60 is 30 + 30. Nur has more than Wei.' },
            hint: 'Step 1: find how many Nur has.',
            hint2: 'Nur has 30 + 15. Then put Wei’s and Nur’s together.',
            why: '30 + 15 = 45, so Nur has 45. Then 30 + 45 = 75. They have 75 stickers altogether.' },
          { type: 'number', text: 'The library had 400 books. It lent out 150 books on Monday and 120 on Tuesday.', ask: 'How many books are still in the library?',
            fig: part([{ v: 150, w: 150, label: 'Monday' }, { v: 120, w: 120, label: 'Tuesday' }, { v: '?', w: 130, label: 'still there' }], 400), answer: 130,
            wrong: { 670: '670 adds all three numbers. Books that are lent out leave the library.', 250: '250 is 400 − 150. More books were lent out on Tuesday.', 270: '270 is how many were lent out. The question asks how many are still there.' },
            hint: 'First find how many were lent out. Then take that from 400.',
            hint2: '150 + 120 = 270 were lent out. Now work out 400 − 270.',
            why: '150 + 120 = 270 books were lent out. 400 − 270 = 130 books are still in the library.' },
          { type: 'choice', text: 'Siti has 56 beads. Lily has 18 fewer beads than Siti.', ask: 'How many beads do they have altogether?',
            fig: cmpBar([{ name: 'Siti', v: 56, w: 56 }, { name: 'Lily', v: '?', w: 38 }], 18),
            options: ['94', '38', '74'], answer: 0, cols: true,
            wrong: { 1: '38 is how many Lily has. That is step 1. The question asks for both girls.', 2: '74 is 56 + 18. Lily has fewer beads than Siti, so her bar is shorter.' },
            hint: 'Step 1: how many does Lily have? Step 2: put both girls together.',
            why: '56 − 18 = 38, so Lily has 38. Then 56 + 38 = 94. They have 94 beads altogether.' },
        ],
        takeaways: ['Some stories need two steps.', 'The answer to step 1 is used in step 2.', 'Read to the end of the story before you write the answer.'],
        say: { prompt: 'In your own words: why should you not stop after the first step?', ref: 'The first step only gives a number on the way. The story keeps going, so I use that number in step 2 to answer the question.' },
      },
      {
        id: 'groups', title: 'Equal groups in stories', mins: 5,
        goal: 'Use a bar with equal parts to solve times and divide stories.',
        screens: [
          { type: 'widget', text: 'There are 5 bags. Each bag has 4 oranges. How many oranges are there?', ask: 'Label the model. Tap a box, then tap what goes in it.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 1, label: 'one bag', a: '4' }, { w: 1, v: '' }, { w: 1, v: '' }, { w: 1, v: '' }, { w: 1, v: '' }], total: { a: '?' }, chips: ['5', '4', '?'],
              wrong: { '5@p0': '5 is how many bags there are. Count the boxes: there are 5. What goes inside one box?', '5@total': '5 is how many bags there are. Is that all the oranges?' } },
            hint: 'Each box is one bag. The whole bar is all the oranges.',
            why: 'Each box is one bag, so 4 goes in a box. The 5 bags are the 5 boxes. All the oranges is the whole, with the question mark.' },
          { type: 'say', title: 'Equal parts',
            text: `Every box is the same size, because every bag has 4. These are ${term('equal parts')}. 5 bags of 4 is 5 × 4.`,
            fig: ORANGES },
          { type: 'number', ask: 'How many oranges are there in all?', fig: ORANGES, answer: 20,
            wrong: { 9: '9 is 5 + 4. There are 5 bags, and each bag has its own 4.', 16: 'That is 4 bags of 4. Count one more 4.', 25: 'That is 5 bags of 5. Each bag has 4.' },
            hint: 'Count in 4s, once for each bag.',
            why: '5 × 4 = 20. Count in 4s: 4, 8, 12, 16, 20.' },
          { type: 'choice', text: '24 sweets are shared equally among 3 children.', fig: SWEETS,
            ask: 'Which number sentence finds how many each child gets?', options: ['24 ÷ 3', `24 ${M} 3`, '24 × 3'], answer: 0, cols: true,
            wrong: { 1: '24 − 3 takes away just 3 sweets. Sharing gives every child the same number.', 2: '24 × 3 makes more than 24. Sharing gives each child fewer than 24.' },
            hint: 'Sharing equally makes equal parts. Which sign shares?',
            why: 'Sharing equally is dividing. 24 ÷ 3 shares the 24 sweets into 3 equal parts.' },
          { type: 'number', ask: 'How many sweets does each child get?', fig: SWEETS, answer: 8,
            wrong: { 21: '21 is 24 − 3. Share the 24 into 3 equal parts.', 27: '27 is 24 + 3. Each child gets fewer than 24.', 72: '72 is 24 × 3. Each child gets fewer than 24.' },
            hint: 'Which number goes 3 times to make 24? Think of 3 × ? = 24.',
            why: '3 × 8 = 24, so 24 ÷ 3 = 8. Each child gets 8 sweets.' },
          { type: 'say', title: 'Sharing and grouping',
            text: ['Sharing: you know how many groups. Find how many go in each.', 'Grouping: you know how many go in each. Find how many groups.', 'Both use ÷.'] },
          { type: 'sort', text: 'Each story is missing a number. Is it sharing or grouping?', bins: ['Sharing', 'Grouping'],
            items: [['20 pupils in 4 teams', 0], ['20 pupils, 5 in each team', 1], ['18 buns, 6 in each box', 1], ['15 stickers for 3 friends', 0]],
            hint: 'Does the story tell you how many groups, or how many go in each?',
            why: 'If you know how many groups, you share. If you know how many go in each group, you make groups.' },
          { type: 'number', text: 'The canteen has 18 eggs. The cook puts 3 eggs in each bowl.', ask: 'How many bowls does the cook fill?', answer: 6,
            wrong: { 15: '15 is 18 − 3. That fills only one bowl. Keep making bowls of 3.', 21: '21 is 18 + 3. The bowls share out the 18 eggs.', 54: '54 is 18 × 3. That is more eggs than the canteen has.' },
            hint: 'How many 3s make 18? Count in 3s.',
            why: '3, 6, 9, 12, 15, 18: that is 6 threes. 18 ÷ 3 = 6, so the cook fills 6 bowls.' },
          { type: 'choice', ask: 'Which story goes with 12 ÷ 4?',
            options: ['12 cakes shared equally on 4 plates', '12 cakes and 4 more cakes', '4 plates with 12 cakes on each plate'], answer: 0,
            wrong: { 1: 'That story adds: 12 + 4. Dividing makes equal groups.', 2: 'That puts 12 on every plate, which is more than 12 cakes in all. 12 ÷ 4 shares out just 12.' },
            hint: 'The ÷ sign shares a number into equal groups.',
            why: '12 ÷ 4 shares 12 into 4 equal groups: 3 cakes on each plate.' },
        ],
        takeaways: ['Equal groups make a bar with equal parts.', 'Know the groups and how many in each? Multiply to find the total.', 'To share equally, or to make equal groups, divide.'],
        say: { prompt: 'In your own words: 24 sweets are shared among 3 children. How do you find how many each child gets?', ref: 'Draw a bar of 24 with 3 equal parts. Share 24 into 3: 24 ÷ 3 = 8, because 3 × 8 = 24. Each child gets 8.' },
      },
    ],
    keyIdeas: [
      { id: 'habit', text: 'For a story sum: read, <b>draw a bar model</b>, put a question mark on what is missing, then write the number sentence and the answer statement.', say: 'What are the steps for a story sum?' },
      { id: 'part', text: 'In a <b>part whole</b> model, the parts make the whole. Add the parts to find the whole. Take a part from the whole to find the other part.', say: 'You know the whole and one part. How do you find the other part?', fig: HALL },
      { id: 'compare', text: 'To <b>compare</b>, draw one bar under the other. The extra piece on the longer bar is the difference.', say: 'How do you find how many more?', fig: MARBLES },
      { id: 'more', text: '<b>“More” does not always mean add.</b> The one with more gets the longer bar. Then the model shows whether to add or take away.', say: 'Ken has 25 more cards than Sam. Ken has 64. How do you find Sam’s cards?', fig: CARDS },
      { id: 'two', text: 'A <b>two step</b> story needs two number sentences. The answer to step 1 is used in step 2.', say: 'Why should you not stop after the first step?' },
      { id: 'groups', text: 'In an <b>equal groups</b> story, use × to find the total. Use ÷ to share equally, or to make equal groups.', say: '24 sweets are shared among 3 children. Which sign do you use?', fig: SWEETS },
    ],
    glossary: [
      { term: 'bar model', def: 'Bars drawn to show the numbers in a story, with a question mark on the number to find.' },
      { term: 'whole', def: 'All of it together. The parts make the whole.' },
      { term: 'part', def: 'One piece of the whole. 3 and 4 are the parts of 7.' },
      { term: 'difference', def: 'How many more, or how many fewer. The difference between 52 and 34 is 18.' },
      { term: 'number sentence', def: 'A sum written with numbers and signs, such as 245 + 130 = 375.' },
      { term: 'answer statement', def: 'A sentence that answers the question in words, such as “Mei has 285 stickers now.”' },
    ],
    quiz: [
      { type: 'number', lesson: 'part', text: 'A canteen sold 136 curry puffs and 248 sandwiches.', ask: 'How many did it sell in all?', answer: 384,
        why: '136 + 248 = 384. The two parts make the whole.' },
      { type: 'choice', lesson: 'part', text: 'There are 450 pupils. 280 of them are in the hall. The rest are in class.', ask: 'Which number sentence finds the pupils in class?',
        fig: part([{ v: 280, w: 280, label: 'hall' }, { v: '?', w: 170, label: 'class' }], 450),
        options: [`450 ${M} 280`, '450 + 280', `280 ${M} 450`], answer: 0,
        why: 'The whole is 450 and the hall is one part. The whole take away a part gives the other part: 450 − 280.' },
      { type: 'number', lesson: 'compare', text: 'Ravi read 92 pages. Amy read 57 pages.', ask: 'How many more pages did Ravi read?', answer: 35,
        why: '92 − 57 = 35. Ravi read 35 more pages than Amy.' },
      { type: 'choice', lesson: 'compare', text: 'Dev has 40 marbles. He has 12 more marbles than Lin. How many marbles does Lin have?', ask: 'Which model fits the story?',
        options: [
          miniCmp([{ name: 'Dev', v: 40, w: 40 }, { name: 'Lin', v: '?', w: 28 }], 12),
          miniCmp([{ name: 'Dev', v: 40, w: 28 }, { name: 'Lin', v: '?', w: 40 }], 12),
          miniCmp([{ name: 'Dev', v: 40, w: 40 }, { name: 'Lin', v: 12, w: 12 }], '?'),
        ], answer: 0,
        why: 'Dev has more, so Dev has the longer bar. Lin’s bar is shorter by 12, and Lin’s bar has the question mark.' },
      { type: 'number', lesson: 'two', text: 'Mei had 160 stickers. She bought 75 more. Then she gave 50 to her brother.', ask: 'How many stickers does Mei have now?', answer: 185,
        why: 'Step 1: 160 + 75 = 235. Step 2: 235 − 50 = 185. Mei has 185 stickers now.' },
      { type: 'number', lesson: 'two', text: 'A bus had 35 people on it. At a stop, 12 got off and 9 got on.', ask: 'How many people are on the bus now?', answer: 32,
        why: 'Step 1: 35 − 12 = 23. Step 2: 23 + 9 = 32. There are 32 people on the bus now.' },
      { type: 'number', lesson: 'groups', text: 'There are 4 boxes. Each box has 5 cakes.', ask: 'How many cakes are there?', answer: 20,
        why: '4 × 5 = 20. Count in 5s: 5, 10, 15, 20.' },
      { type: 'choice', lesson: 'groups', text: '20 pupils make teams of 5.', ask: 'Which number sentence finds how many teams there are?',
        options: ['20 ÷ 5', `20 ${M} 5`, '20 × 5'], answer: 0, cols: true,
        why: 'Making equal groups of 5 is dividing. 20 ÷ 5 = 4, so there are 4 teams.' },
    ],
    explain: [
      { q: 'Ken has 64 cards. He has 25 more cards than Sam. Jo says Sam has 89 cards, because “more” means add. Is Jo right? Tell me why.',
        points: ['No, Sam has 39 cards.', 'Ken has more, so Ken has the longer bar.', 'Sam has 25 fewer cards than Ken.', 'So take away: 64 − 25 = 39.'],
        model: 'Jo is not right. Ken has more cards, so Ken has the longer bar and Sam has fewer. Sam has 25 fewer than Ken: 64 − 25 = 39. The word “more” does not always mean add.' },
      { q: 'A bus had 40 people. At a stop, 15 got off and then 8 got on. Tom says there are 25 people on the bus now. What did Tom forget? Tell me why it matters.',
        points: ['40 − 15 = 25 is only step 1.', 'After that, 8 people got on.', 'People getting on make the number bigger: 25 + 8 = 33.', 'Read to the end of the story before you answer.'],
        model: 'Tom stopped after the first step. 40 − 15 = 25 people were left after 15 got off, but then 8 got on. 25 + 8 = 33, so there are 33 people on the bus now.' },
    ],
    simulate: [
      { title: 'Label the model', intro: 'Read each story. Tap a box, then tap the number or the question mark that goes in it.',
        screens: [
          { type: 'widget', text: 'Ravi has 36 red marbles and 25 blue marbles. How many marbles does he have?', ask: 'Label the model.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 36, label: 'red', a: '36' }, { w: 25, label: 'blue', a: '25' }], total: { a: '?' }, chips: ['36', '25', '?'] },
            why: 'Red and blue are the parts. All the marbles is the whole, with the question mark. 36 + 25 = 61.' },
          { type: 'widget', text: 'A shop had 90 balloons. It sold some. Now 35 are left. How many did it sell?', ask: 'Label the model.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 55, label: 'sold', a: '?' }, { w: 35, label: 'left', a: '35' }], total: { a: '90' }, chips: ['90', '35', '?'] },
            why: '90 is the whole. The 35 left are one part. The balloons sold are the missing part. 90 − 35 = 55.' },
          { type: 'widget', text: 'Amy has 62 stamps. Raj has 38. How many more stamps does Amy have?', ask: 'Label the model.',
            widget: { type: 'stybar', kind: 'compare', bars: [{ name: 'Amy', w: 62, a: '62' }, { name: 'Raj', w: 38, a: '38' }], diff: { a: '?' }, chips: ['62', '38', '?'] },
            why: 'Amy has more, so her bar is longer. The difference gets the question mark. 62 − 38 = 24.' },
          { type: 'widget', text: 'Lin has 20 fewer shells than Dev. Lin has 45 shells. How many shells does Dev have?', ask: 'Give the longer bar to the one with more. Then label it.',
            widget: { type: 'stybar', kind: 'compare', bars: [{ name: 'Dev', w: 65, a: '?' }, { name: 'Lin', w: 45, a: '45' }], diff: { a: '20' }, swap: true, startSwapped: true, chips: ['45', '20', '?'] },
            why: 'Lin has fewer, so Dev has more and gets the longer bar. Dev’s bar has the question mark. 45 + 20 = 65.' },
          { type: 'widget', text: 'There are 3 plates. Each plate has 5 buns. How many buns are there?', ask: 'Label the model.',
            widget: { type: 'stybar', kind: 'part', parts: [{ w: 1, label: 'one plate', a: '5' }, { w: 1, v: '' }, { w: 1, v: '' }], total: { a: '?' }, chips: ['3', '5', '?'] },
            why: 'Each box is one plate of 5. All the buns is the whole, with the question mark. 3 × 5 = 15.' },
        ] },
      { title: 'Story sums mix', intro: 'Draw the model in your head, or on paper. Then work it out.',
        screens: [
          { type: 'number', text: 'There are 250 pupils in Primary 2. 130 of them are boys.', ask: 'How many girls are there?', answer: 120,
            hint: 'The whole is 250. Take away the part you know.', why: '250 − 130 = 120. There are 120 girls.' },
          { type: 'number', text: 'The library has 280 English books. It has 150 fewer Malay books than English books.', ask: 'How many Malay books does it have?', answer: 130,
            hint: 'Fewer Malay books means the Malay bar is shorter.', why: '280 − 150 = 130. The library has 130 Malay books.' },
          { type: 'number', text: 'Jun scored 46 points. Ali scored 28 more points than Jun.', ask: 'How many points did Ali score?', answer: 74,
            hint: 'Ali scored more, so Ali’s bar is longer.', why: '46 + 28 = 74. Ali scored 74 points.' },
          { type: 'number', text: 'A tray had 60 curry puffs. The canteen sold 25, then baked 30 more.', ask: 'How many curry puffs are on the tray now?', answer: 65,
            hint: 'Step 1: some were sold. Step 2: more were baked.', why: '60 − 25 = 35. Then 35 + 30 = 65.' },
          { type: 'number', text: 'There are 6 tables. Each table has 4 chairs.', ask: 'How many chairs are there?', answer: 24,
            hint: '6 groups of 4. Count in 4s.', why: '6 × 4 = 24. There are 24 chairs.' },
          { type: 'number', text: '35 stickers are shared equally among 5 children.', ask: 'How many stickers does each child get?', answer: 7,
            hint: 'Which number goes 5 times to make 35?', why: '5 × 7 = 35, so 35 ÷ 5 = 7. Each child gets 7 stickers.' },
        ] },
      { title: 'One step or two?', intro: 'No working out this time. Just decide how many steps each story needs.',
        screens: [
          { type: 'choice', text: 'Mei had 80 beads. She used 35. How many beads are left?', ask: 'How many steps does this story need?', options: STEPS, answer: 0, keep: true, cols: true,
            why: 'One take away answers it: 80 − 35 = 45.' },
          { type: 'choice', text: 'Mei had 80 beads. She used 35, then bought 20 more. How many beads does she have now?', ask: 'How many steps does this story need?', options: STEPS, answer: 1, keep: true, cols: true,
            why: 'Step 1: 80 − 35 = 45. Step 2: 45 + 20 = 65.' },
          { type: 'choice', text: 'Ali has 40 cards. Ben has 12 more than Ali. How many cards does Ben have?', ask: 'How many steps does this story need?', options: STEPS, answer: 0, keep: true, cols: true,
            why: 'One step: 40 + 12 = 52.' },
          { type: 'choice', text: 'Ali has 40 cards. Ben has 12 more than Ali. How many cards do they have altogether?', ask: 'How many steps does this story need?', options: STEPS, answer: 1, keep: true, cols: true,
            why: 'Step 1: Ben has 40 + 12 = 52. Step 2: 40 + 52 = 92 altogether.' },
          { type: 'choice', text: 'There are 4 vans. Each van carries 5 boxes. How many boxes are there?', ask: 'How many steps does this story need?', options: STEPS, answer: 0, keep: true, cols: true,
            why: 'One step: 4 × 5 = 20.' },
        ] },
    ],
  }));
})();
