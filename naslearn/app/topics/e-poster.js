/* NasLearn · English · Posters and notices (Primary 2 reading and viewing: visual texts)
   Reading posters, signs, notices, menus and simple timetables, and finding
   information in them. What a poster is for (to tell many people about
   something, to ask them to come or to do something) and who it is for;
   the title and the picture, and why they are big; finding what, when,
   where and who on a poster (who, what, where and when are taught in
   Reading for meaning, e-read, and only pointed to here); reading the small
   words too; answering from the words, not only the picture; what a sign or
   a notice asks you to do (Please keep the door closed. Wet Floor. No
   running.); reading a menu (prices in whole dollars, one simple total; money
   itself is taught in Money, m-money) and a simple timetable (what is on at
   10 o’clock; telling the time is taught in Time, m-time); making a small
   poster by choosing a title, a picture, when and where.
   Left out on purpose: adverts and persuasion, reading a map, prices with
   cents, finding change, a.m. against p.m. as a question, and writing a
   whole poster freely.
   Topic scenes (prefix psn): psn-board (children walk past a notice board),
   psn-bench (a freshly painted bench), psn-tank (a girl taps a fish tank).
   Two widgets of their own, registered here:
     psn-poster  a poster, sign, notice, menu or timetable, drawn in HTML
                 with a small SVG picture. As a figure (or static) it is a
                 picture with an alt text made from its words; hl lights up
                 one part, labels names each part. With answer, each part
                 (title, picture, line, or a cell on a row) is a button: tap
                 the part that answers the question; Check marks it.
     psn-make    a poster maker. The poster has four places (title, picture,
                 when, where); the lit place shows its chips below; tap a chip
                 and it goes in, and the next place lights up; tap a place to
                 change it. With want, Check marks it against a brief; with
                 own, Check asks only that every chip is in the right place
                 and the picture fits the title; free (Play) marks nothing and
                 the line of words reads the poster back. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('psn', `
.figbox:has(>.psn-w){background:var(--bg2);padding:12px}
.psn-w{display:grid;gap:12px;width:100%}
.psn{position:relative;display:grid;gap:6px;justify-items:center;align-content:start;text-align:center;width:100%;max-width:340px;margin:0 auto;padding:16px 12px 14px;background:var(--paper);color:var(--ink);border:1.5px solid var(--line2);border-top:8px solid var(--subj);border-radius:6px;box-shadow:0 3px 0 var(--line)}
.psn-hit{appearance:none;display:block;width:100%;margin:0;font:inherit;color:inherit;text-align:inherit;background:transparent;border:1.5px dashed var(--line2);border-radius:8px;min-height:46px;padding:6px 8px;cursor:pointer;touch-action:manipulation;transition:border-color .12s,background .12s}
.psn-hit:hover{border-color:var(--ink3)}
.psn-hit[aria-pressed=true]{border-style:solid;border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.psn-hit.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper));box-shadow:inset 0 0 0 1px var(--ok)}
.psn-hit.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.psn-w.locked .psn-hit{pointer-events:none}
.psn-t{font:700 28px/1.15 var(--text);color:var(--subj);letter-spacing:.01em}
.psn-ln{font:400 19px/1.35 var(--text);color:var(--ink)}
.psn-ln.psn-sm{font-size:16px;color:var(--ink2)}
.psn-p{display:grid;place-items:center}
.pic-svg.psn-ic{width:auto;height:64px;max-width:100%;margin:0 auto}
.pic-svg.psn-ic.psn-sm{height:38px;margin:0}
.pic-svg .psn-thin{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .psn-no{fill:none;stroke:var(--shu);stroke-width:5;stroke-linecap:round}
.psn-lab{display:block;font:700 13px/1.3 var(--text);color:var(--ink3);letter-spacing:.02em}
.psn-on{background:var(--soft);box-shadow:inset 0 -3px 0 var(--subj);border-radius:6px;padding:2px 8px}
.psn-gap{min-width:70%;padding:6px 10px;border:2px dashed var(--line2);border-radius:8px;color:var(--ink3)}
.psn-sign{background:color-mix(in srgb,var(--kin) 20%,var(--paper));border:3px solid var(--kin);border-radius:14px;box-shadow:0 3px 0 var(--line2);padding:14px 12px}
.psn-sign .psn-t{color:var(--ink);font-size:30px}
.psn-sign .pic-svg.psn-ic{height:92px}
.psn-notice{justify-items:start;text-align:left;border-top-width:1.5px;padding-top:24px}
.psn-notice .psn-t{font-size:24px;color:var(--ink);border-bottom:3px solid var(--subj);padding-bottom:2px}
.psn-pin{position:absolute;top:8px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--shu);box-shadow:0 2px 0 var(--line2)}
.psn-menu,.psn-table{justify-items:stretch;text-align:left;gap:0;padding:12px 12px 8px}
.psn-hd{display:flex;align-items:center;justify-content:center;gap:10px;padding:0 0 8px;border-bottom:2px solid var(--subj);margin-bottom:2px}
.psn-hd .psn-t{font-size:24px}
.psn-row{display:flex;align-items:center;gap:8px;min-height:48px;padding:2px 4px;border-bottom:1px solid var(--line)}
.psn-row:last-child{border-bottom:0}
.psn-row.psn-on{padding:2px 6px}
.psn-nm,.psn-ev{font:400 19px/1.3 var(--text);color:var(--ink)}
.psn-dots{flex:1;align-self:center;height:0;margin-top:10px;border-bottom:2px dotted var(--ink3);min-width:14px}
.psn-pr{font:700 19px/1.2 var(--mono);color:var(--ink);white-space:nowrap}
.psn-tm{font:700 18px/1.2 var(--text);color:var(--ink);white-space:nowrap}
.psn-hit.psn-pr{width:auto;flex:none;min-width:66px;text-align:center}
.psn-tr,.psn-th{display:grid;grid-template-columns:7.2em minmax(0,1fr);gap:8px}
.psn-tr{font-size:16px}
.psn-th{min-height:34px;font:700 15px/1.2 var(--text);color:var(--ink3)}
.psn-hit.psn-tm,.psn-hit.psn-ev{text-align:left;padding:6px 8px}
.psn-note,.psn-line{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:42ch;margin:0 auto}
.psn-line{min-height:2.8em}
.psn-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;background:var(--bg2);padding:12px}
.psn-two .psn{padding:12px 6px}
.psn-two .psn-t{font-size:21px}
.psn-two .pic-svg.psn-ic{height:56px}
.psn-slot{appearance:none;display:grid;place-items:center;width:100%;min-height:48px;margin:0;padding:6px 10px;font:inherit;color:var(--ink);text-align:center;background:transparent;border:1.5px dashed var(--line2);border-radius:8px;cursor:pointer;touch-action:manipulation}
.psn-slot:hover{background:var(--bg2)}
.psn-slot.empty{background:color-mix(in srgb,var(--bg2) 55%,var(--paper))}
.psn-slot.cur{border-style:solid;border-color:var(--subj);background:var(--soft);box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 18%,transparent)}
.psn-slot.right{border:1.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.psn-slot.wrong{border:1.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.psn-slot.psn-s-pic{min-height:80px}
.psn-slab{font:700 16px/1.3 var(--text);color:var(--ink3)}
.psn-slot.cur .psn-slab{color:var(--subj)}
.psn-pick{display:grid;gap:8px}
.psn-pick-h{font:700 16px/1.3 var(--text);color:var(--ink2);text-align:center}
.psn-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.psn-chip{appearance:none;display:inline-flex;align-items:center;gap:6px;font:400 18px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;max-width:100%;padding:6px 13px;text-align:left;cursor:pointer;touch-action:manipulation}
.psn-chip:hover{border-color:var(--ink3)}
.psn-chip:active{transform:translateY(2px)}
.psn-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.psn-chip .pic-svg.psn-ic{height:32px;margin:0}
.psn-acts{display:flex;justify-content:center}
@media (prefers-reduced-motion:reduce){.psn-hit{transition:none}.psn-chip:active{transform:none}}
`);

  /* ---------- small pictures for posters and signs (viewBox 0 0 80 56) ---------- */
  const ICON = {
    fair: ['balloons', '<path class="ink" d="M24 31q4 12 16 23M42 28q-1 14-2 26M58 32q-6 12-18 22"/>'
      + '<ellipse class="dye" cx="24" cy="18" rx="11" ry="13"/><ellipse class="kin" cx="42" cy="15" rx="11" ry="13"/><ellipse class="ink" cx="42" cy="15" rx="11" ry="13"/>'
      + '<ellipse class="shu" cx="58" cy="20" rx="10" ry="12"/><ellipse class="ink" cx="58" cy="20" rx="10" ry="12"/>'],
    book: ['books', '<path class="paper" d="M40 12c-8-5-19-6-30-3v38c11-3 22-2 30 3z"/><path class="paper" d="M40 12c8-5 19-6 30-3v38c-11-3-22-2-30 3z"/>'
      + '<path class="psn-thin" d="M17 19c6-1 11-1 16 1M17 26c6-1 11-1 16 1M17 33c6-1 11-1 16 1M47 20c5-2 10-2 16-1M47 27c5-2 10-2 16-1M47 34c5-2 10-2 16-1"/>'
      + '<path class="dye" d="M54 7v16l4-3 4 3V7z"/>'],
    cat: ['a cat', '<path class="ink" d="M55 50c10 0 14-8 10-15"/><path class="fill" d="M24 54c-3-17 4-28 16-28s19 11 16 28z"/><circle class="fill" cx="40" cy="18" r="12"/>'
      + '<path class="fill" d="M30 12l-2-10 9 5zM50 12l2-10-9 5z"/><circle class="dot" cx="36" cy="18" r="1.8"/><circle class="dot" cx="44" cy="18" r="1.8"/><path class="ink" d="M38 23q2 2 4 0"/>'],
    ball: ['a ball', '<circle class="paper" cx="40" cy="28" r="23"/><path class="dot" d="M40 18l9 6.5-3.4 10.5H34.4L31 24.5z"/>'
      + '<path class="psn-thin" d="M40 18V5M49 24.5l12-4M45.6 35l7.6 10M34.4 35l-7.6 10M31 24.5l-12-4"/>'],
    plant: ['a plant', '<path class="ink" d="M40 38V14"/><path class="fill" d="M40 26c-10 0-16-6-17-14 9 0 16 5 17 14zM40 20c8-1 13-7 13-15-8 1-13 7-13 15z"/>'
      + '<path class="dye" d="M27 38h26l-4 16H31z"/><rect class="dye" x="24" y="33" width="32" height="7" rx="2"/>'],
    recycle: ['a recycling bin', '<rect class="kin" x="25" y="1" width="11" height="12" rx="2"/><path class="psn-thin" d="M38 5l3 4"/>'
      + '<rect class="fill" x="14" y="16" width="38" height="7" rx="2"/><path class="dye" d="M17 23h32l-3 31H20z"/><path class="ink" d="M26 29v19M33 29v19M40 29v19"/>'
      + '<path class="paper" d="M60 54V34l3-6v-6h5v6l3 6v20z"/>'],
    wet: ['a person slipping on a wet floor', '<path class="kin" d="M40 3l35 50H5z"/><path class="ink" d="M40 3l35 50H5z"/>'
      + '<circle class="dot" cx="34" cy="20" r="3.8"/><path class="ink" d="M35 25l6 9M36 27l-8-3M37 28l9-2M41 34l9 4M41 34l-5 9"/><path class="psn-thin" d="M22 48q6-3 12 0t12 0 12 0"/>'],
    door: ['a door', '<path class="ink" d="M20 54V4h40v50M8 54h64"/><rect class="fill" x="24" y="8" width="32" height="46" rx="1"/><circle class="kin" cx="50" cy="32" r="3"/>'],
    food: ['a bowl of noodles', '<path class="psn-thin" d="M30 9q-3 4 0 8M40 7q-3 4 0 8M50 9q-3 4 0 8"/><path class="ink" d="M50 2l14 22M57 1l10 21"/>'
      + '<path class="paper" d="M12 26h56c0 15-12 26-28 26S12 41 12 26z"/><path class="psn-thin" d="M19 32q5 4 10 0t10 0 10 0 10 0"/>'],
    clock: ['a clock', '<circle class="paper" cx="40" cy="28" r="24"/><path class="ink" d="M40 28V13M40 28l10 6"/><circle class="dot" cx="40" cy="28" r="2.6"/>'
      + '<path class="psn-thin" d="M40 7v4M40 45v4M19 28h4M57 28h4"/>'],
    norun: ['a running child, crossed out', '<circle class="paper" cx="40" cy="28" r="24"/><circle class="dot" cx="45" cy="12" r="3.8"/>'
      + '<path class="ink" d="M43 17l-4 13 8 6M39 30l-7 10M41 20l-10 3M41 20l8 6"/><circle class="psn-no" cx="40" cy="28" r="24"/><path class="psn-no" d="M23 11l34 34"/>'],
    left: ['an arrow pointing left', '<path class="dye" d="M6 28L30 6v13h42v18H30v13z"/>'],
  };
  const icon = (k, cls) => (ICON[k] ? `<svg class="pic-svg psn-ic${cls ? ' ' + cls : ''}" viewBox="0 0 80 56" aria-hidden="true" focusable="false">${ICON[k][1]}</svg>` : '');
  const picName = (k) => (ICON[k] ? ICON[k][0] : String(k));

  const LAB = { title: 'Title', pic: 'Picture', what: 'What', when: 'When', where: 'Where', who: 'Who', small: 'Small words', ask: 'What to do' };
  const NOUN = { poster: 'poster', sign: 'sign', notice: 'notice', menu: 'menu', table: 'timetable' };
  const ends = (t) => /[.?!]$/.test(String(t));
  const ROWS = (kind) => kind === 'menu' || kind === 'table';

  /** The words of a poster, in reading order, for its alt text and for read aloud. */
  function said(cfg) {
    const bits = [];
    if (cfg.title === null) bits.push('The title is missing');
    else if (cfg.title) bits.push(cfg.title);
    if (cfg.pic) bits.push(`A picture of ${picName(cfg.pic)}`);
    (cfg.lines || []).forEach(([, t]) => bits.push(t));
    if (cfg.head) bits.push(cfg.head.join(', '));
    (cfg.rows || []).forEach(([a, b]) => bits.push(`${a}, ${b}`));
    return bits.map((b) => String(b).replace(/\.$/, '')).join('. ') + '.';
  }

  /** Words for a poster, with a.m. and p.m. kept on the same line as the time. */
  const tx = (t) => esc(t).replace(/ ([ap])\.m\./g, '&nbsp;$1.m.');
  /** The inside of a poster as HTML. o: { tap: parts are buttons, hl: the part to light up, labels: name each part } */
  function paperHTML(cfg, o) {
    o = o || {};
    const kind = cfg.kind || 'poster';
    const hit = (id, cls, inner, label) => `<button type="button" class="psn-hit ${cls}" data-id="${id}" aria-pressed="false"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</button>`;
    const div = (id, cls, inner) => `<div class="${cls}${o.hl === id ? ' psn-on' : ''}">${inner}</div>`;
    const lab = (id) => (o.labels && LAB[id] ? `<span class="psn-lab">${LAB[id]}</span>` : '');
    let h = kind === 'notice' ? '<span class="psn-pin" aria-hidden="true"></span>' : '';
    if (ROWS(kind)) {
      h += `<div class="psn-hd">${cfg.pic ? icon(cfg.pic, 'psn-sm') : ''}<span class="psn-t">${esc(cfg.title || '')}</span></div>`;
      if (cfg.head) h += `<div class="psn-row psn-th"><span>${esc(cfg.head[0])}</span><span>${esc(cfg.head[1])}</span></div>`;
      const at = cfg.tap != null ? cfg.tap : 1;
      (cfg.rows || []).forEach(([a, b], i) => {
        const id = 'r' + i;
        const cell = (txt, k) => {
          const cls = kind === 'menu' ? (k ? 'psn-pr' : 'psn-nm') : (k ? 'psn-ev' : 'psn-tm');
          return o.tap && k === at ? hit(id, cls, tx(txt), `${a}, ${b}`) : `<span class="${cls}">${tx(txt)}</span>`;
        };
        h += `<div class="psn-row${kind === 'table' ? ' psn-tr' : ''}${o.hl === id ? ' psn-on' : ''}">${cell(a, 0)}${kind === 'menu' ? '<i class="psn-dots" aria-hidden="true"></i>' : ''}${cell(b, 1)}</div>`;
      });
      return h;
    }
    if (cfg.title === null) h += '<div class="psn-t psn-gap">Title</div>';
    else if (cfg.title) h += o.tap ? hit('title', 'psn-t', esc(cfg.title)) : div('title', 'psn-t', lab('title') + esc(cfg.title));
    if (cfg.pic) h += o.tap ? hit('pic', 'psn-p', icon(cfg.pic), `The picture: ${picName(cfg.pic)}`) : div('pic', 'psn-p', lab('pic') + icon(cfg.pic));
    (cfg.lines || []).forEach(([id, t, size]) => {
      const cls = `psn-ln${size === 'small' ? ' psn-sm' : ''}`;
      h += o.tap ? hit(id, cls, tx(t)) : div(id, cls, lab(id) + tx(t));
    });
    return h;
  }
  const altOf = (cfg) => cfg.alt || `A ${NOUN[cfg.kind || 'poster']}: ${said(cfg)}`;

  /* ---------- psn-poster: a poster, sign, notice, menu or timetable ----------
     cfg: kind ('poster' | 'sign' | 'notice' | 'menu' | 'table'), title (null shows an empty title box),
          pic (a picture: fair, book, cat, ball, plant, recycle, wet, door, food, clock, norun, left),
          lines [[id, text, 'small'?], ...] (ids such as what, when, where, who, small, ask; each id once),
          rows [[left, right], ...] for a menu (food, price) or a timetable (time, what is on), head [two words],
          tap (on rows: 0 makes the left cell the button, 1 the right; default 1),
          static, hl (an id to light up: 'title', 'pic', a line id, or 'r2' for the third row), labels, alt.
          answer (an id) makes it a question: tap the part that answers it. notes { id: 'why not this part' }. */
  S.widget('psn-poster', (host, cfg, ctx) => {
    const kind = cfg.kind || 'poster';
    const still = !!cfg.static || !!ctx.figure || cfg.answer == null;
    const w = el('div', 'psn-w');
    w.innerHTML = `<div class="psn psn-${kind}" ${still ? `role="img" aria-label="${esc(altOf(cfg))}"` : `role="group" aria-label="The ${NOUN[kind]}"`}>${paperHTML(cfg, { tap: !still, hl: cfg.hl, labels: cfg.labels })}</div>${still ? '' : '<div class="psn-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const speak = () => said(cfg);
    if (still) return { speak, ready: () => true, check: () => ({ ok: true }) };

    const btns = [...w.querySelectorAll('.psn-hit')];
    const note = w.querySelector('.psn-note');
    const textOf = (id) => {
      if (id === 'title') return cfg.title;
      if (id === 'pic') return 'the picture';
      if (/^r\d+$/.test(id)) return cfg.rows[+id.slice(1)][cfg.tap != null ? cfg.tap : 1];
      const l = (cfg.lines || []).find((x) => x[0] === id);
      return l ? l[1] : '';
    };
    const ASK = ROWS(kind) ? 'Tap the one that answers the question.' : `Tap the part of the ${NOUN[kind]} that answers the question.`;
    const RIGHT = ROWS(kind) ? 'This is the one that answers it.' : 'These words answer the question.';
    let sel = null, locked = false;
    const paint = () => btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === sel)));
    note.textContent = ASK;
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.psn-hit');
      if (!b || locked) return;
      const id = b.dataset.id;
      sel = sel === id ? null : id;
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      paint(); S.sfx('tap');
      if (sel && S.pref('readAloud', false)) S.speak(id === 'pic' ? `The picture shows ${picName(cfg.pic)}.` : textOf(id));
      const t = textOf(id);
      note.textContent = !sel ? ASK : id === 'pic' ? 'You chose the picture. Tap another part to change it.' : `You chose “${t}”${ends(t) ? '' : '.'} Tap another part to change it.`;
      ctx.changed();
    });
    /** What a wrong part shows, said kindly, without naming the right one. */
    const about = (id) => {
      if (cfg.notes && cfg.notes[id]) return cfg.notes[id];
      if (id === 'pic') return 'The picture helps, but the answer is in the words. Which words tell you?';
      if (id === 'title') return 'The title tells what it is about. Read the question again, then find the words that answer it.';
      if (/^r\d+$/.test(id)) return `“${textOf(id)}” is on another line. Find the right line first, then read across.`;
      return 'Those words do not answer the question. Read the question again, then find the words that do.';
    };
    return {
      speak,
      ready: () => sel != null,
      check() {
        if (sel === cfg.answer) {
          btns.forEach((b) => b.classList.toggle('right', b.dataset.id === sel));
          note.textContent = RIGHT;
          return { ok: true };
        }
        btns.forEach((b) => b.classList.toggle('wrong', b.dataset.id === sel));
        note.textContent = 'The part marked does not answer it.';
        return { ok: false, msg: about(sel) };
      },
      retry() {
        btns.forEach((b) => { if (b.classList.contains('wrong')) sel = null; b.classList.remove('wrong', 'right'); });
        paint(); note.textContent = ASK;
      },
      reveal() {
        sel = cfg.answer; paint();
        btns.forEach((b) => { b.classList.remove('wrong'); b.classList.toggle('right', b.dataset.id === sel); });
        note.textContent = RIGHT;
      },
      lock(on) { locked = !!on; w.classList.toggle('locked', locked); },
      destroy() {},
    };
  });

  /* ---------- psn-make: a poster maker ----------
     cfg: places { title: [...], pic: [...], when: [...], where: [...] }: the chips for each place. A chip is its
          words (a picture name from the list above for pic), or [words, kind] for a chip that belongs in another
          place (['In the hall', 'where'] offered for when), so mixing up when and where can be marked.
          want { title, pic, when, where }: Check marks the poster against a brief. wrong { chip: 'message' } for a
          chip of the right kind that does not fit the brief.
          own: true: her own poster; Check asks only that every chip is of the right kind and the picture fits.
          fits { title: pic }: the picture that goes with each title.
          In ctx.free (Play), nothing is marked and the line of words reads the poster back. */
  const ORDER = ['title', 'pic', 'when', 'where'];
  const MK = { title: ['Title', 'the title', 'a title'], pic: ['Picture', 'the picture', 'a picture'], when: ['When', 'when', 'when'], where: ['Where', 'where', 'where'] };
  S.widget('psn-make', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const own = !free && !!cfg.own;
    const want = !free && !own ? (cfg.want || {}) : null;
    const opts = {};
    ORDER.forEach((k) => { opts[k] = ((cfg.places || {})[k] || []).map((o) => (Array.isArray(o) ? { t: o[0], kind: o[1] } : { t: o, kind: k })); });
    const START = 'Tap a chip below. It goes in the place that is lit up.';
    let pick = {}, mark = {}, cur = 'title', locked = false, lineTxt = START;
    const w = el('div', 'psn-w psn-mk');
    w.innerHTML = `<div class="psn psn-poster" role="group" aria-label="Your poster"></div><div class="psn-pick"></div><div class="psn-line" aria-live="polite"></div>${free ? '<div class="psn-acts"><button type="button" class="btn psn-again" data-again>Start again</button></div>' : ''}`;
    host.appendChild(w);
    const paper = w.querySelector('.psn'), pickEl = w.querySelector('.psn-pick'), lineEl = w.querySelector('.psn-line');
    const optAt = (k) => opts[k].find((o) => o.t === pick[k]);
    const nameOf = (k, t) => (k === 'pic' ? picName(t) : t);
    const nextEmpty = (from) => { const i = ORDER.indexOf(from); for (let n = 1; n <= ORDER.length; n++) { const k = ORDER[(i + n) % ORDER.length]; if (pick[k] == null) return k; } return null; };
    const full = () => ORDER.every((k) => pick[k] != null);
    const dot = (t) => `${t}${ends(t) ? '' : '.'}`;
    const readOut = () => ['title', 'when', 'where'].filter((k) => pick[k] != null).map((k) => dot(pick[k])).join(' ');
    const kindMsg = (o, k) => (k === 'title' ? `“${o.t}” tells ${o.kind}. A title tells what the poster is about.`
      : `“${o.t}” tells ${o.kind === 'title' ? 'what it is' : o.kind}. Which one tells ${k}?`);
    /** The first thing that is not right on her own poster: [place, message], or null. */
    function problem() {
      for (const k of ORDER) { const o = optAt(k); if (o && o.kind !== k) return [k, kindMsg(o, k)]; }
      if (cfg.fits && pick.title && pick.pic && cfg.fits[pick.title] && cfg.fits[pick.title] !== pick.pic) return ['pic', `The picture shows ${picName(pick.pic)}. Does it go with ${pick.title}?`];
      return null;
    }
    const verdict = () => { const p = problem(); return p ? ` ${p[1]}` : ` Your poster says: ${readOut()} Read it out loud.`; };
    const tell = (k) => (k === 'title' ? `The title says “${pick.title}”.` : k === 'pic' ? `The picture shows ${picName(pick.pic)}.` : `“${pick[k]}” is in the place for ${MK[k][1]}.`);

    function slotHTML(k) {
      const t = pick[k], on = k === cur && !locked;
      const cls = `psn-slot psn-s-${k}${t == null ? ' empty' : ''}${on ? ' cur' : ''}${mark[k] ? ' ' + mark[k] : ''}`;
      const inner = t == null ? `<span class="psn-slab">${MK[k][0]}</span>` : k === 'pic' ? icon(t) : `<span class="${k === 'title' ? 'psn-t' : 'psn-ln'}">${esc(t)}</span>`;
      const lab = `${MK[k][0]}: ${t == null ? 'empty' : nameOf(k, t)}${on ? ', lit up' : ''}`;
      return `<button type="button" class="${cls}" data-s="${k}" aria-label="${esc(lab)}">${inner}</button>`;
    }
    function paint() {
      paper.innerHTML = ORDER.map(slotHTML).join('');
      if (locked) pickEl.innerHTML = '';
      else if (!cur) pickEl.innerHTML = '<div class="psn-pick-h">Tap a place on the poster to change it.</div>';
      else {
        pickEl.innerHTML = `<div class="psn-pick-h">Choose ${MK[cur][2]}</div><div class="psn-chips" role="group" aria-label="Choose ${MK[cur][2]}">${opts[cur].map((o, i) => `<button type="button" class="psn-chip" data-c="${i}" aria-pressed="${pick[cur] === o.t}">${cur === 'pic' ? `${icon(o.t)}<span>${esc(picName(o.t))}</span>` : esc(o.t)}</button>`).join('')}</div>`;
      }
      lineEl.textContent = lineTxt;
    }
    function changed(kb, sel) {
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(lineTxt);
      if (kb) { const f = (sel && w.querySelector(sel)) || w.querySelector('.psn-chip') || w.querySelector('.psn-slot'); if (f) f.focus({ preventScroll: true }); }
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const kb = ev.detail === 0;
      if (ev.target.closest('[data-again]')) { pick = {}; mark = {}; cur = 'title'; lineTxt = `The poster is empty again. ${START}`; changed(kb); return; }
      const s = ev.target.closest('[data-s]');
      if (s) { cur = s.dataset.s; mark = {}; lineTxt = `The place for ${MK[cur][1]} is lit up. Choose ${MK[cur][2]} below.`; changed(kb, `[data-s="${cur}"]`); return; }
      const c = ev.target.closest('[data-c]');
      if (!c || !cur) return;
      const k = cur;
      pick[k] = opts[k][+c.dataset.c].t; mark = {};
      cur = nextEmpty(k);
      lineTxt = tell(k) + (cur ? ` Now choose ${MK[cur][2]}.` : free ? verdict() : ' Every place is full. Read your poster, then press Check.');
      changed(kb);
    });
    paint();

    return {
      speak: () => {
        const on = ORDER.map((k) => `${MK[k][0]}: ${pick[k] == null ? 'empty' : nameOf(k, pick[k])}.`).join(' ');
        return `Your poster. ${on}${cur && !locked ? ` Choose ${MK[cur][2]}: ${opts[cur].map((o) => nameOf(cur, o.t)).join(', ')}.` : ''}`;
      },
      ready: () => free || full(),
      check() {
        if (free) return { ok: true };
        mark = {};
        let msg = '';
        if (want) {
          ORDER.forEach((k) => { if (want[k] != null) mark[k] = pick[k] === want[k] ? 'right' : 'wrong'; });
          const bad = ORDER.find((k) => mark[k] === 'wrong');
          if (bad) { const o = optAt(bad); msg = o && o.kind !== bad ? kindMsg(o, bad) : (cfg.wrong && cfg.wrong[pick[bad]]) || `Read about it again. Which one fits ${MK[bad][1]}?`; }
        } else {
          const p = problem();
          if (p) { mark[p[0]] = 'wrong'; msg = p[1]; }
        }
        if (!msg) { ORDER.forEach((k) => { mark[k] = 'right'; }); lineTxt = `Your poster says: ${readOut()}`; paint(); return { ok: true }; }
        const n = ORDER.filter((k) => mark[k] === 'wrong').length;
        lineTxt = n === 1 ? 'The place marked needs another look.' : 'The places marked need another look.';
        paint();
        return { ok: false, msg };
      },
      retry() {
        const n = ORDER.filter((k) => mark[k] === 'wrong').length;
        ORDER.forEach((k) => { if (mark[k] === 'wrong') pick[k] = null; });
        mark = {}; cur = full() ? null : nextEmpty(ORDER[ORDER.length - 1]);
        lineTxt = cur ? `${n === 1 ? 'The place marked is' : 'The places marked are'} empty again. Choose ${MK[cur][2]}.` : START;
        paint();
      },
      reveal() {
        if (want) ORDER.forEach((k) => { if (want[k] != null) pick[k] = want[k]; });
        else {
          const t = opts.title.find((o) => o.kind === 'title');
          pick.title = t.t;
          pick.pic = (cfg.fits && cfg.fits[t.t]) || opts.pic[0].t;
          pick.when = opts.when.find((o) => o.kind === 'when').t;
          pick.where = opts.where.find((o) => o.kind === 'where').t;
        }
        ORDER.forEach((k) => { mark[k] = 'right'; }); cur = null;
        lineTxt = `Here is a poster with every place filled. It says: ${readOut()}`;
        paint();
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const ground = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  S.scene('psn-board', ground
    + '<rect class="fill" x="96" y="8" width="160" height="76" rx="4"/>'
    + '<rect class="paper" x="104" y="16" width="34" height="40" rx="2"/><path class="psn-thin" d="M109 26h24M109 33h20M109 40h22"/>'
    + '<rect class="paper" x="148" y="14" width="56" height="64" rx="2"/><rect class="dye" x="153" y="19" width="46" height="9" rx="2"/>'
    + '<path class="psn-thin" d="M168 50l6 12M183 47l-9 15"/><circle class="kin" cx="167" cy="44" r="7"/><circle class="shu" cx="183" cy="41" r="7"/>'
    + '<path class="psn-thin" d="M156 68h40M156 73h28"/>'
    + '<rect class="paper" x="214" y="20" width="34" height="44" rx="2"/><path class="psn-thin" d="M219 30h24M219 37h18M219 44h22"/>'
    + '<circle class="shu" cx="121" cy="16" r="2.6"/><circle class="shu" cx="176" cy="14" r="2.6"/><circle class="shu" cx="231" cy="20" r="2.6"/>'
    + S.PERSON(46, 160, 0.95, { run: true })
    + S.PERSON(176, 160, 0.95, { hair: 'long' })
    + S.PERSON(298, 160, 0.95, { run: true, hair: 'long' }));
  S.scene('psn-bench', ground + '<circle class="kin" cx="34" cy="34" r="14"/>'
    + '<rect class="dye" x="80" y="64" width="170" height="10" rx="3"/><rect class="dye" x="80" y="80" width="170" height="10" rx="3"/>'
    + '<path class="ink" d="M94 74v6M236 74v6M94 90v14M236 90v14"/>'
    + '<rect class="dye" x="72" y="104" width="186" height="12" rx="3"/><path class="ink" d="M88 116v44M242 116v44"/>'
    + '<path class="dye" d="M110 116v9a3 3 0 0 0 6 0v-9zM168 116v14a3 3 0 0 0 6 0v-14zM214 116v7a3 3 0 0 0 6 0v-7z"/>'
    + '<ellipse class="dye" cx="171" cy="158" rx="9" ry="2.6"/>'
    + '<path class="psn-thin" d="M118 56l-4-8M166 54v-9M214 56l4-8"/>'
    + '<rect class="fill" x="276" y="128" width="36" height="32" rx="3"/><ellipse class="dye" cx="294" cy="128" rx="18" ry="5"/>'
    + '<path class="ink" d="M300 124l14-30"/><path class="dye" d="M311 100l8 4 6-13-8-4z"/>');
  S.scene('psn-tank', ground
    + '<rect class="fill" x="150" y="122" width="176" height="8" rx="2"/><path class="ink" d="M162 130v30M314 130v30"/>'
    + '<rect class="paper" x="170" y="50" width="136" height="72" rx="4"/><rect class="soft" x="174" y="62" width="128" height="56" rx="2"/>'
    + '<path class="psn-thin" d="M174 62q8-4 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0"/>'
    + '<path class="ink" d="M190 118q-6-10 0-20t0-18M292 118q6-10 0-18"/>'
    + '<path class="dye" d="M253 86l-10-7v14z"/><ellipse class="dye" cx="265" cy="86" rx="13" ry="8"/><circle class="dot" cx="271" cy="84" r="1.8"/>'
    + '<path class="kin" d="M276 104l-8-5v10z"/><ellipse class="kin" cx="285" cy="104" rx="10" ry="6"/>'
    + '<path class="psn-thin" d="M236 84h-10M238 90h-12M262 104h-10"/>'
    + '<path class="ink" d="M163 84l5-5M165 96h6M163 107l5 4"/>'
    + S.PERSON(136, 160, 1, { hair: 'long', armUp2: true }));

  /* ---------- the posters, signs, menus and timetables ---------- */
  const FAIR = { title: 'School Fun Fair', pic: 'fair', lines: [['what', 'Games, food and a book sale'], ['when', 'Saturday 10 April, 9.00 a.m.'], ['where', 'School field'], ['who', 'Everyone is welcome'], ['small', 'If it rains, the fair will be in the school hall.', 'small']] };
  const LIB = { title: 'Story Time', pic: 'book', lines: [['what', 'Come and listen to a story'], ['when', 'Saturday, 10.00 a.m.'], ['where', 'Hilltop Library, Level 2'], ['who', 'For children 5 to 8 years old', 'small']] };
  const LOST = { title: 'Lost Cat', pic: 'cat', lines: [['what', 'Tiger is a grey cat with a white tail.'], ['when', 'He went missing on Monday.'], ['where', 'He was last seen at the playground.'], ['ask', 'If you find him, please bring him to Sam at Block 12.']] };
  const RECYCLE = { title: 'Please Recycle', pic: 'recycle', lines: [['ask', 'Put your cans and bottles in the recycling bin.'], ['thanks', 'Thank you for helping our school.', 'small']] };
  const PLANT = { title: null, pic: 'plant', lines: [['what', 'Little plants in pots, $2 each'], ['when', 'Friday, 2.00 p.m.'], ['where', 'School garden']] };
  const SPORTSP = { title: 'Sports Day', pic: 'ball', lines: [['what', 'Races, games and prizes'], ['when', 'Friday 21 May, 8.00 a.m.'], ['where', 'Hilltop Stadium'], ['small', 'Wear your PE shirt and bring a water bottle.', 'small']] };
  const WET = { kind: 'sign', title: 'Wet Floor', pic: 'wet' };
  const NORUN = { kind: 'sign', title: 'No Running', pic: 'norun' };
  const LEFT = { kind: 'sign', title: 'Keep Left', pic: 'left' };
  const DOOR = { kind: 'notice', title: 'Please keep the door closed.', lines: [['thanks', 'Thank you.', 'small']] };
  const RULES = { kind: 'notice', title: 'Library Rules', lines: [['a', 'Please speak softly.'], ['b', 'No food or drinks.'], ['c', 'Put books back on the shelf.'], ['d', 'Return books by Friday.']] };
  const CLOSED = { kind: 'notice', title: 'School Library', lines: [['a', 'Closed on Friday 7 May for cleaning'], ['b', 'Open again on Monday 10 May']] };
  const MENU = { kind: 'menu', title: 'Canteen Menu', pic: 'food', rows: [['Chicken rice', '$3'], ['Fried noodles', '$4'], ['Fish ball soup', '$5'], ['Roti prata', '$2'], ['Orange juice', '$1']] };
  const BOOKS = { kind: 'menu', title: 'Book Fair Prices', pic: 'book', rows: [['Storybook', '$4'], ['Colouring book', '$2'], ['Sticker book', '$3'], ['Bookmark', '$1']] };
  const SPORTS = { kind: 'table', title: 'Sports Day', pic: 'clock', head: ['Time', 'What is on'], rows: [['8.00 a.m.', 'Stretching'], ['9.00 a.m.', 'Running races'], ['10.00 a.m.', 'Snack break'], ['11.00 a.m.', 'Relay race'], ['11.30 a.m.', 'Prizes']] };
  const LIBDAY = { kind: 'table', title: 'Library on Saturday', pic: 'clock', head: ['Time', 'What is on'], rows: [['10.00 a.m.', 'Story time'], ['11.00 a.m.', 'Art and craft'], ['2.00 p.m.', 'Puppet show'], ['4.00 p.m.', 'Library quiz']] };

  const fig = (c, more) => Object.assign({ type: 'psn-poster' }, c, more || {}, { static: true });
  const tap = (c, more) => Object.assign({ type: 'psn-poster' }, c, more || {});
  const two = (a, b) => `<div class="figbox psn-two" role="group" aria-label="${esc(`Two signs: ${a.title} and ${b.title}`)}">${[a, b].map((c) => `<div class="psn psn-${c.kind || 'poster'}" role="img" aria-label="${esc(altOf(c))}">${paperHTML(c, {})}</div>`).join('')}</div>`;

  const FITS = { 'Fun Fair': 'fair', 'Book Sale': 'book', 'Sports Day': 'ball', 'Plant Sale': 'plant' };
  const OWN = {
    title: ['Fun Fair', 'Book Sale', 'Sports Day', 'Plant Sale'],
    pic: ['fair', 'book', 'ball', 'plant'],
    when: ['Monday at 9 o’clock', 'Friday at 2 o’clock', 'Saturday at 10 o’clock'],
    where: ['In the school hall', 'On the school field', 'In the school garden'],
  };
  const LOST_NOTES = {
    title: 'Lost Cat tells what the poster is about. Read the question again.',
    pic: 'The picture shows Tiger. The answer is in the words. Which words tell you?',
  };

  window.Studio.topic({
    id: 'e-poster', subject: 'english', title: 'Posters and notices',
    unit: 'Reading',
    blurb: 'Read posters, signs, menus and timetables. Find what, when and where, read the small words too, and make a poster of your own.',
    badge: { name: 'Poster reader', glyph: 'star' },
    lessons: [
      {
        id: 'for', title: 'What is a poster for?', mins: 5,
        goal: 'Tell what a poster is for, and use its title and picture to see what it is about.',
        screens: [
          { type: 'choice', fig: fig(FAIR), text: 'Mei sees this on the notice board at school.', ask: 'What is this poster about?',
            options: ['a fun fair at school', 'a birthday party', 'balloons for sale'], answer: 0,
            wrong: { 1: 'There are balloons at a party too. But what do the big words at the top say?', 2: 'The picture shows balloons. Do the words say they are for sale?' },
            hint: 'Read the big words at the top.',
            why: 'The big words say School Fun Fair. They tell you what the poster is about.' },
          { type: 'say', title: 'A poster',
            text: `A ${term('poster')} tells many people about something. It may ask them to come, or to do something. The big words at the top are the ${term('title')}.`,
            fig: fig(FAIR, { hl: 'title' }) },
          { type: 'choice', fig: pic('psn-board', 'Three children walk past a notice board with posters on it. One of them stops to read.'),
            text: 'The fun fair poster is on the notice board near the school gate. Lots of people walk past it.', ask: 'Who is the poster for?',
            options: ['everyone who walks past', 'only Mei, who read it', 'only the teachers at school'], answer: 0,
            wrong: { 1: 'Mei read it, but she is not the only one. Who else walks past the notice board?', 2: 'Teachers walk past too. Are they the only ones who can see it?' },
            hint: 'Look at the picture. Who can see the poster?',
            why: 'A poster is for many people. Everyone who walks past can read it. The fair poster even says “Everyone is welcome”.' },
          { type: 'sort', ask: 'Does the poster ask you to come to something, or to do something?', bins: ['Come', 'Do something'],
            items: [['School Fun Fair', 0], ['Library Story Time', 0], ['Please Recycle', 1], ['Keep Our Class Clean', 1], ['Sports Day', 0], ['Lost Cat: Please Help', 1]],
            hint: 'Does it happen on a day you can go to? Or does it ask you to help?',
            why: 'A fun fair, story time and sports day happen on a day, so those posters ask you to come. The others ask you to do something: recycle, keep the class clean, or help find a cat.' },
          { type: 'widget', text: 'Sam made this poster. He put it up near the lift.', ask: 'What does Sam ask people to do? Tap the words that tell you.',
            widget: tap(LOST, { answer: 'ask', notes: Object.assign({}, LOST_NOTES, {
              what: 'These words tell what Tiger looks like. Which words ask you to do something?',
              when: 'These words tell when Tiger went missing. Which words ask you to help?',
              where: 'These words tell where he was last seen. Which words ask you to help?' }) }),
            hint: 'Which words ask people to help Sam?',
            why: '“If you find him, please bring him to Sam at Block 12.” The word please asks people to help.' },
          { type: 'choice', fig: fig(LOST), text: 'Look at the picture on Sam’s poster.', ask: 'Why did Sam put a picture of Tiger on it?',
            options: ['so people know what Tiger looks like', 'so the poster looks bright and pretty', 'so people know where Tiger lives'], answer: 0,
            wrong: { 1: 'A picture can make a poster look nice. But how does this picture help people find Tiger?', 2: 'The picture shows only the cat. Which words tell a place?' },
            hint: 'Sam wants people to find Tiger. How does the picture help?',
            why: 'The picture shows people what Tiger looks like. Then they can spot him.' },
          { type: 'say', title: 'Big words and a picture',
            text: 'Big words and a picture help people see quickly what a poster is about. Then they stop and read the smaller words.',
            fig: fig(LIB, { hl: 'title' }) },
          { type: 'choice', fig: fig(RECYCLE), ask: 'What does this poster ask you to do?',
            options: ['put cans and bottles in the bin', 'come to a party at the school', 'buy a new bin for the school'], answer: 0,
            wrong: { 1: 'Some posters ask you to come. Does this one give a day or a place to come to?', 2: 'The picture shows a bin. But do the words say to buy one?' },
            hint: 'Read the words under the picture.',
            why: 'It asks you to put cans and bottles in the recycling bin. Not every poster asks you to come.' },
          { type: 'choice', fig: fig(PLANT), text: 'Class 2B made this poster, but they forgot the title.', ask: 'Which title fits it best?',
            options: ['Plant Sale', 'Friday Afternoon', 'School Garden'], answer: 0,
            wrong: { 1: 'That tells when. A title tells what the poster is about.', 2: 'That tells where. A title tells what the poster is about.' },
            hint: 'What is happening? A title says what the poster is about.',
            why: 'Plant Sale tells what it is about. Friday and the school garden are already on the poster, each on its own line.' },
        ],
        takeaways: ['A poster tells many people about something.', 'It may ask you to come, or to do something.', 'The big title and the picture show what it is about. Then read the smaller words.'],
        say: { prompt: 'In your own words: what is a poster for?', ref: 'A poster tells many people about something. It may ask them to come, or to do something. The big title says what it is about.' },
      },
      {
        id: 'when', title: 'When and where', mins: 5,
        goal: 'Find what, when, where and who on a poster, and read the small words too.',
        screens: [
          { type: 'choice', fig: fig(LIB), text: 'Ravi wants to go to story time.', ask: 'When is story time?',
            options: ['10.00 a.m. on Saturday', 'at Hilltop Library', 'for children 5 to 8 years old'], answer: 0,
            wrong: { 1: 'That is a place, so it tells where. When asks for a day or a time.', 2: 'That tells who it is for. When asks for a day or a time.' },
            hint: 'Find the line with a day or a time.',
            why: 'Story time is at 10.00 a.m. on Saturday. That line tells Ravi when to come.' },
          { type: 'say', title: 'What, when, where, who',
            text: 'You know who, what, where and when from stories. A poster answers them too, each on its own short line.',
            fig: fig(LIB, { labels: true }) },
          { type: 'widget', ask: 'Where is story time? Tap the words that tell you.',
            widget: tap(LIB, { answer: 'where', notes: {
              title: 'Story Time tells what it is. Which words name a place?',
              pic: 'The picture shows a book. Which words name a place?',
              what: 'These words tell what happens at story time. Which words name a place?',
              when: 'These words tell when: a day and a time. Which words name a place?',
              who: 'These words tell who it is for. Which words name a place?' } }),
            hint: 'Where asks for a place.',
            why: '“Hilltop Library, Level 2” names a place. It tells where story time is.' },
          { type: 'sort', ask: 'Does it tell when, or where?', bins: ['When', 'Where'],
            items: [['Friday, 2.00 p.m.', 0], ['School hall', 1], ['Saturday 10 April', 0], ['Block 12 playground', 1], ['Monday morning', 0], ['Hilltop Library, Level 2', 1]],
            hint: 'Is it a day or a time? Or is it a place? A place can have a number in it too.',
            why: 'Days, dates and times tell when. The hall, the playground and the library are places, so they tell where.' },
          { type: 'choice', fig: fig(LIB), text: 'Ravi’s little sister, Ana, is 3 years old.', ask: 'Can Ana go to story time?',
            options: ['No, it is only for children 5 to 8 years old', 'Yes, story time is for all the children', 'Yes, because story time is on a Saturday'], answer: 0,
            wrong: { 1: 'Read the small words at the bottom of the poster. Who is story time for?', 2: 'Saturday tells when. Does it tell who can go?' },
            hint: 'Read the small words at the bottom of the poster.',
            why: 'The small words say it is for children 5 to 8 years old. Ana is 3, so she is too young this time.' },
          { type: 'choice', fig: fig(FAIR), text: 'On the morning of the fun fair, it is raining hard.', ask: 'Where will the fun fair be?',
            options: ['in the school hall', 'on the school field', 'nowhere, because of the rain'], answer: 0,
            wrong: { 1: 'The poster says School field. But read the small words at the bottom too.', 2: 'Does the poster say the fair will stop? Read the small words at the bottom.' },
            hint: 'Find the small words at the bottom of the poster.',
            why: 'The small words say, “If it rains, the fair will be in the school hall.” Small words can tell you something important.' },
          { type: 'choice', fig: fig(FAIR), text: 'Look at the fun fair poster again.', ask: 'What is at the fun fair?',
            options: ['games, food and a book sale', 'balloons and a funny clown', 'rides on a big wheel'], answer: 0,
            wrong: { 1: 'The picture shows balloons. But what do the words say?', 2: 'Some fun fairs have rides. Does this poster say so?' },
            hint: 'Read the words. Do not only look at the picture.',
            why: 'The words say games, food and a book sale. Answer from the words, not only from the picture.' },
          { type: 'widget', text: 'Mr Tan’s class is having a book sale. It is on Friday at 10 o’clock, in the school hall.', ask: 'Make their poster. Fill each place.',
            widget: { type: 'psn-make',
              places: { title: ['Book Sale', 'Sports Day', ['Friday', 'when']], pic: ['book', 'ball', 'cat'],
                when: ['Friday at 10 o’clock', 'Monday at 10 o’clock', ['In the school hall', 'where']],
                where: ['In the school hall', 'In the canteen', ['Friday at 10 o’clock', 'when']] },
              want: { title: 'Book Sale', pic: 'book', when: 'Friday at 10 o’clock', where: 'In the school hall' },
              wrong: { 'Sports Day': 'Read about Mr Tan’s class again. Is it a sports day?', ball: 'A ball goes with games and sports. Which picture fits a book sale?', cat: 'A cat goes with a lost cat poster. Which picture fits a book sale?', 'Monday at 10 o’clock': 'Read about the sale again. Which day is it?', 'In the canteen': 'Read about the sale again. Where is it?' } },
            hint: 'Read about the book sale again: what, when and where.',
            why: 'Book Sale says what it is, and a picture of books fits it. Friday at 10 o’clock tells when, and the school hall tells where.' },
          { type: 'widget', text: 'Now make a poster of your own.', ask: 'Choose what it is for, a picture, when and where.',
            widget: { type: 'psn-make', own: true, places: OWN, fits: FITS },
            hint: 'Does your picture go with your title?',
            why: 'Your poster tells what, when and where. Now everyone who walks past will know.' },
        ],
        takeaways: ['When is a day or a time. Where is a place.', 'Read the small words too. They can tell who it is for, or what happens if it rains.', 'Answer from the words on the poster, not only from the picture.'],
        say: { prompt: 'In your own words: how do you find when and where on a poster?', ref: 'When is the line with a day or a time. Where is the line with a place. I read the small words too.' },
      },
      {
        id: 'signs', title: 'Signs and notices', mins: 5,
        goal: 'Read a sign or a notice and say what it asks you to do.',
        screens: [
          { type: 'choice', fig: fig(WET), text: 'Nas sees this sign in the school corridor.', ask: 'What should Nas do?',
            options: ['walk slowly and carefully', 'run past it very quickly', 'pick up the sign and move it'], answer: 0,
            wrong: { 1: 'What could happen if she runs on a wet floor?', 2: 'The sign is there to warn people. Does it ask her to move it?' },
            hint: 'Read the sign. Think about what a wet floor is like.',
            why: 'The floor is wet, so it is slippery. The sign tells Nas to take care and walk slowly.' },
          { type: 'say', title: 'Signs and notices',
            text: `A ${term('sign')} or a ${term('notice')} tells you what to do, or to take care. It has very few words, so read every one.`,
            fig: two(NORUN, LEFT) },
          { type: 'choice', fig: fig(DOOR), text: 'This notice is on the classroom door.', ask: 'What does the notice ask you to do?',
            options: ['close the door after you go in', 'stay out of the classroom', 'knock on the door first'], answer: 0,
            wrong: { 1: 'Read it again. Does it say you cannot go in?', 2: 'Knocking is polite. But does the notice ask you to knock?' },
            hint: 'Read every word on the notice.',
            why: 'It asks you to keep the door closed. So close it each time you go in or out.' },
          { type: 'sort', ask: 'Does the sign tell you to do it, or not to do it?', bins: ['Do it', 'Do not do it'],
            items: [['Please walk.', 0], ['No running.', 1], ['Keep left.', 0], ['No food or drinks.', 1], ['Please queue here.', 0], ['Do not touch.', 1]],
            hint: 'Look at the first word of each sign.',
            why: 'Please walk, keep left and please queue here tell you what to do. No running, no food or drinks and do not touch tell you what not to do.' },
          { type: 'fill', text: 'Mrs Lee is making a notice for the corridor. She wants children to walk, not run.', ask: 'Fill in both gaps.',
            template: '{0} running. {1} walk.', bank: ['No', 'Please', 'Can'], answers: ['No', 'Please'],
            wrong: { Please: 'Read it out loud. Does “Please running” tell children not to run?', No: 'Read it out loud. Does “No walk” ask children to walk?', Can: 'Read it out loud. Does “Can walk” sound like a notice? Which word tells children not to do something, and which asks nicely?' },
            hint: 'One gap tells children not to do something. The other asks them nicely.',
            why: '“No running.” tells children not to run. “Please walk.” asks them nicely to walk.' },
          { type: 'widget', text: 'Mei wants to eat her sandwich in the library.', ask: 'Tap the rule that tells her she cannot.',
            widget: tap(RULES, { answer: 'b', notes: {
              title: 'Library Rules tells what the notice is about. Which rule is about eating?',
              a: 'This rule is about talking. Which rule is about eating?',
              c: 'This rule is about books. Which rule is about eating?',
              d: 'This rule tells when to bring books back. Which rule is about eating?' } }),
            hint: 'Read each rule. Which one is about eating?',
            why: '“No food or drinks.” Mei must eat her sandwich outside the library.' },
          { type: 'choice', fig: fig(CLOSED), text: 'Ali wants to borrow a book on Friday 7 May.', ask: 'What will he find?',
            options: ['The library will be closed.', 'The library will be open.', 'The library will have new books.'], answer: 0,
            wrong: { 1: 'The big words say School Library. Now read the line under them.', 2: 'Cleaning does not mean new books. Read the line under the big words again.' },
            hint: 'Read the line just under the big words.',
            why: 'The notice says the library is closed on Friday 7 May for cleaning. Ali can go on Monday instead.' },
          { type: 'choice', fig: pic('psn-bench', 'A bench with fresh paint dripping from the seat. A pot of paint and a brush are next to it.'),
            text: 'Mr Lim has just painted the bench in the garden.', ask: 'Which sign should he put on it?',
            options: ['Wet Paint. Please do not sit here.', 'Wet Floor. Please walk slowly.', 'Please keep the door closed.'], answer: 0,
            wrong: { 1: 'Is the floor wet? Look at what Mr Lim painted.', 2: 'That notice is for a door. What is wet in the picture?' },
            hint: 'Look at the picture. What is wet, and what should people not do?',
            why: 'The paint is wet, so people should not sit on the bench. The sign keeps their clothes clean.' },
          { type: 'write', fig: pic('psn-tank', 'A girl taps on the glass of a fish tank. The fish swim away from her.'),
            text: 'Some children tap on the glass of the class fish tank. It scares the fish.', ask: 'Write a notice for the tank. Start with Please.',
            need: ['please'], needMsg: 'A notice that asks nicely starts with Please.', min: 3,
            short: 'Add a few more words. What should the children not do?',
            example: 'Please do not tap on the glass.',
            hint: 'What should the children not do?',
            why: 'Please asks nicely. A short notice tells everyone what to do.' },
        ],
        takeaways: ['A sign or a notice tells you what to do, or what not to do.', 'It has very few words, so read every one.', 'Please asks you to do something. No and do not tell you not to.'],
        say: { prompt: 'In your own words: what does a Wet Floor sign ask you to do, and why?', ref: 'It asks me to walk slowly and carefully, because the floor is wet and I could slip.' },
      },
      {
        id: 'menu', title: 'Menus and timetables', mins: 5,
        goal: 'Find a price on a menu, and what is on at a time on a timetable.',
        screens: [
          { type: 'choice', fig: fig(MENU), text: 'This is the menu at the school canteen.', ask: 'How much is the chicken rice?',
            options: ['$3', '$4', '$5'], answer: 0, cols: true,
            wrong: { 1: '$4 is the price on the next line, for the fried noodles. Which price is on the chicken rice line?', 2: '$5 is the price of the fish ball soup. Find chicken rice, then read across the same line.' },
            hint: 'Find chicken rice. Then follow its line across to the price.',
            why: 'Chicken rice costs $3. Its price is on the same line.' },
          { type: 'say', title: 'A menu',
            text: `A ${term('menu')} shows the food you can buy and the price of each one. Find the food, then read across the same line.`,
            fig: fig(MENU, { hl: 'r0' }) },
          { type: 'widget', ask: 'Tap the price of the fish ball soup.',
            widget: tap(MENU, { answer: 'r2', notes: {
              r0: '$3 is the price of the chicken rice. Find fish ball soup first.',
              r1: '$4 is the price of the fried noodles, just above. Go back to fish ball soup and read across.',
              r3: '$2 is the price of the roti prata, just below. Go back to fish ball soup and read across.',
              r4: '$1 is the price of the orange juice. Find fish ball soup first.' } }),
            hint: 'Put your finger on fish ball soup. Move it across to the price.',
            why: 'Fish ball soup costs $5. The price is on the same line as the food.' },
          { type: 'number', fig: fig(MENU), text: 'Ravi buys a fish ball soup and an orange juice.', ask: 'How much does he pay altogether?', answer: 6, unit: 'dollars',
            wrong: { 5: 'Check the price of the fish ball soup. Read across its own line.', 7: 'Check the price of the orange juice. Read across its own line.', 4: 'Altogether means you put the two prices together.' },
            hint: 'Find each price on the menu. Then add them.',
            why: 'Fish ball soup is $5 and orange juice is $1. $5 + $1 = $6.' },
          { type: 'choice', fig: fig(SPORTS), text: 'Here is the plan for Sports Day.', ask: 'What is on at 10 o’clock?',
            options: ['Snack break', 'Running races', 'Relay race'], answer: 0,
            wrong: { 1: 'Running races are at 9.00, on the line above. Find 10.00 first.', 2: 'The relay race is at 11.00, on the line below. Find 10.00 first.' },
            hint: 'Find 10.00 in the time column. Then read across.',
            why: 'At 10.00 a.m. there is a snack break. It is on the same line as the time.' },
          { type: 'say', title: 'A timetable',
            text: `A ${term('timetable')} shows what happens at each time. Find the time first, then read across the same line.`,
            fig: fig(SPORTS, { hl: 'r2' }) },
          { type: 'widget', ask: 'When is the relay race? Tap its time.',
            widget: tap(SPORTS, { tap: 0, answer: 'r3', notes: {
              r0: '8.00 a.m. is when Sports Day starts, with stretching. Find the relay race first.',
              r1: '9.00 a.m. is the time of the running races. Find the relay race first.',
              r2: '10.00 a.m. is the time of the snack break, on the line above. Find the relay race first.',
              r4: '11.30 a.m. is the time of the prizes, on the line below. Find the relay race first.' } }),
            hint: 'Find the relay race. Then read back across to its time.',
            why: 'The relay race is at 11.00 a.m. The time is on the same line.' },
          { type: 'order', fig: fig(LIBDAY), text: 'Mei spends all of Saturday at the library.', ask: 'Put what she does in order, from first to last.',
            items: ['Story time', 'Art and craft', 'Puppet show', 'Library quiz'],
            hint: 'Look down the time column. Which time comes first?',
            why: 'Story time is at 10.00 a.m. and art and craft at 11.00 a.m. The puppet show is at 2.00 p.m. and the quiz at 4.00 p.m.' },
          { type: 'write', fig: fig(LIBDAY), text: 'Look at the library timetable again.', ask: 'What is on at 2.00 p.m.? Write a whole sentence.',
            need: ['puppet'], needMsg: 'Find 2.00 p.m. on the timetable. What does its line say is on?', min: 4,
            short: 'Write a whole sentence. You can start with At 2.00 p.m.',
            example: 'At 2.00 p.m., there is a puppet show.',
            hint: 'Find 2.00 p.m. and read across. You can start with At 2.00 p.m.',
            why: 'A whole sentence uses the time and what is on: At 2.00 p.m., there is a puppet show.' },
        ],
        takeaways: ['A menu shows each food and its price.', 'Find the food first, then read across the same line to its price.', 'On a timetable, find the time first, then read across to see what is on.'],
        say: { prompt: 'In your own words: how do you find a price on a menu?', ref: 'Find the food first. Then follow the same line across to its price.' },
      },
    ],
    keyIdeas: [
      { id: 'for', text: 'A <b>poster</b> tells many people about something. It may ask them to come, or to do something.', say: 'What is a poster for?', fig: fig(FAIR) },
      { id: 'title', text: 'The big words are the <b>title</b>. They tell what the poster is about. The picture helps you see it quickly.', say: 'Why are the words at the top of a poster so big?' },
      { id: 'www', text: 'Find <b>what</b>, <b>when</b> and <b>where</b> in the words. When is a day or a time. Where is a place.', say: 'How do you tell when from where on a poster?' },
      { id: 'small', text: 'Read the <b>small words</b> too. They can say who it is for, or what happens if it rains.', say: 'Why should you read the small words on a poster?' },
      { id: 'words', text: 'Answer from the <b>words</b>, not only from the picture.', say: 'A poster shows balloons, but the words say games and food. What is at the fair?' },
      { id: 'signs', text: 'A <b>sign</b> or a <b>notice</b> tells you what to do, or what not to do: Please keep the door closed. Wet Floor.', say: 'What does a Wet Floor sign ask you to do?' },
      { id: 'menu', text: 'On a <b>menu</b> or a <b>timetable</b>, find the food or the time first. Then read across the same line.', say: 'How do you find what is on at 10 o’clock on a timetable?' },
    ],
    glossary: [
      { term: 'poster', def: 'A big sheet with words and a picture. It tells many people about something.' },
      { term: 'title', def: 'The big words at the top. They tell what a poster is about.' },
      { term: 'notice', def: 'A short message put up for everyone to read: Please keep the door closed.' },
      { term: 'sign', def: 'A board with a few words or a picture that tells you what to do: Wet Floor.' },
      { term: 'menu', def: 'A list of food and drinks, with the price of each one.' },
      { term: 'timetable', def: 'A list of times, and what happens at each time.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'for', ask: 'What is a poster for?',
        options: ['to tell many people about something', 'to tell one friend a secret', 'to tell a long story with a lesson'], answer: 0,
        why: 'A poster tells many people about something. It may ask them to come, or to do something.' },
      { type: 'choice', lesson: 'for', fig: fig(LOST), ask: 'What does the Lost Cat poster ask people to do?',
        options: ['bring Tiger to Sam if they find him', 'give Tiger some food and some water', 'come and see Sam’s new grey cat'], answer: 0,
        why: 'The poster says, “If you find him, please bring him to Sam at Block 12.”' },
      { type: 'choice', lesson: 'when', fig: fig(LIB), ask: 'When is story time at Hilltop Library?',
        options: ['10.00 a.m. on Saturday', 'at Hilltop Library, Level 2', 'for children 5 to 8 years old'], answer: 0,
        why: 'Story time is at 10.00 a.m. on Saturday. When is a day or a time.' },
      { type: 'widget', lesson: 'when', ask: 'It rains on the day of the School Fun Fair. Tap the words on the poster that tell where the fair will be.',
        widget: tap(FAIR, { answer: 'small', notes: { where: 'The poster says School field, but it is raining. Read the small words at the bottom.' } }),
        why: 'The small words say, “If it rains, the fair will be in the school hall.”' },
      { type: 'choice', lesson: 'signs', fig: fig(WET), ask: 'You see this sign in a corridor. What should you do?',
        options: ['walk slowly and carefully', 'run past it very quickly', 'pick up the sign and move it'], answer: 0,
        why: 'The floor is wet and slippery, so walk slowly and carefully.' },
      { type: 'choice', lesson: 'signs', ask: 'A sign in the library says “No food or drinks.” What does it mean?',
        options: ['You must not eat or drink in the library.', 'The library sells food and drinks.', 'You must bring your own food and drinks.'], answer: 0,
        why: '“No” tells you not to do something. You must not eat or drink in the library.' },
      { type: 'number', lesson: 'menu', fig: fig(MENU), ask: 'At the school canteen, how much do a chicken rice and an orange juice cost altogether?', answer: 4, unit: 'dollars',
        why: 'Chicken rice is $3 and orange juice is $1. $3 + $1 = $4.' },
      { type: 'choice', lesson: 'menu', fig: fig(SPORTS), ask: 'On Sports Day, what is on at 9 o’clock?',
        options: ['Running races', 'Snack break', 'Stretching'], answer: 0,
        why: 'At 9.00 a.m. there are running races. Find the time, then read across.' },
    ],
    explain: [
      { q: 'Sam’s Lost Cat poster has a big title and a picture of Tiger. Why do the big words and the picture matter? Tell me why.',
        points: ['The big title shows what the poster is about, even from far away.', 'The picture shows what Tiger looks like.', 'This helps people spot Tiger and bring him home.'],
        model: 'The big title, Lost Cat, lets people see what the poster is about as they walk past. The picture shows what Tiger looks like, so people can spot him and bring him home to Sam.' },
      { q: 'A fun fair poster says the fair is on the “School field”. At the bottom, in small words, it says “If it rains, the fair will be in the school hall.” Why should you read the small words too? Tell me why.',
        points: ['The small words can tell you something important.', 'If it rains, the fair moves to the school hall.', 'If you stop before the small words, you could go to the wrong place.'],
        model: 'The small words can tell you something important. If it rains, the fair will be in the school hall, not on the field. If I stopped before the small words, I could go to the wrong place.' },
    ],
    simulate: [
      { title: 'Poster maker', intro: 'Make a poster of your own. Choose a title, a picture, when and where. The poster draws itself.',
        widget: { type: 'psn-make', places: OWN, fits: FITS },
        prompts: ['Make a poster for a plant sale. Which picture fits it?', 'Now change when. Can you make it on a Saturday?', 'Read your poster out loud. Does it tell what, when and where?'] },
      { title: 'Find it on the poster', intro: 'Tap the words that answer each question.',
        screens: [
          { type: 'widget', ask: 'When is Sports Day? Tap the words.', widget: tap(SPORTSP, { answer: 'when', notes: { where: 'Hilltop Stadium is a place, so it tells where. Which words have a day or a time?' } }),
            hint: 'When asks for a day or a time.', why: '“Friday 21 May, 8.00 a.m.” has a day, a date and a time.' },
          { type: 'widget', ask: 'Where is Sports Day? Tap the words.', widget: tap(SPORTSP, { answer: 'where', notes: { when: 'These words have a day and a time, so they tell when. Which words name a place?' } }),
            hint: 'Where asks for a place.', why: '“Hilltop Stadium” names a place.' },
          { type: 'widget', ask: 'What should you bring to Sports Day? Tap the words.', widget: tap(SPORTSP, { answer: 'small', notes: { what: 'These words tell what is on. Read the small words at the bottom.' } }),
            hint: 'Read the small words at the bottom.', why: 'The small words say to wear your PE shirt and bring a water bottle.' },
          { type: 'widget', ask: 'When did Tiger go missing? Tap the words.', widget: tap(LOST, { answer: 'when', notes: Object.assign({}, LOST_NOTES, { where: 'These words tell where he was last seen. Which words tell when?' }) }),
            hint: 'When asks for a day or a time.', why: '“He went missing on Monday.”' },
          { type: 'widget', ask: 'What does Tiger look like? Tap the words, not the picture.', widget: tap(LOST, { answer: 'what', notes: LOST_NOTES }),
            hint: 'Find the words that tell his colour.', why: '“Tiger is a grey cat with a white tail.” The words tell you his colours.' },
        ] },
      { title: 'Signs, menus and timetables', intro: 'Read each one, then answer.',
        screens: [
          { type: 'choice', fig: fig(NORUN), ask: 'This sign is next to the swimming pool. What does it ask you to do?',
            options: ['walk, and do not run', 'run to the pool quickly', 'swim as fast as you can'], answer: 0,
            wrong: { 1: 'The running child is crossed out. What does that tell you?', 2: 'The sign is about the side of the pool. Does it say anything about swimming?' },
            why: 'No Running means walk, and do not run. The floor near a pool can be wet.' },
          { type: 'number', fig: fig(BOOKS), ask: 'Nas buys a storybook and a bookmark. How much does she pay altogether?', answer: 5, unit: 'dollars',
            wrong: { 6: 'Check the price of the bookmark. Read across its own line.', 3: 'Altogether means you put the two prices together.' },
            hint: 'Find each price. Then add them.', why: 'The storybook is $4 and the bookmark is $1. $4 + $1 = $5.' },
          { type: 'widget', ask: 'What is on at the library at 4.00 p.m.? Tap it.', widget: tap(LIBDAY, { answer: 'r3' }),
            hint: 'Find 4.00 p.m. in the time column. Then read across.', why: 'At 4.00 p.m. there is a library quiz.' },
          { type: 'choice', fig: fig(BOOKS), ask: 'Which one costs $3?',
            options: ['the sticker book', 'the storybook', 'the colouring book'], answer: 0,
            wrong: { 1: 'The storybook costs $4. Find $3, then read back across to the book.', 2: 'The colouring book costs $2. Find $3, then read back across to the book.' },
            why: 'The sticker book costs $3. The price and the book are on the same line.' },
          { type: 'choice', fig: fig(LEFT), ask: 'This sign is on the school stairs. What does it ask you to do?',
            options: ['walk on the left side', 'walk on the right side', 'turn left at the top'], answer: 0,
            wrong: { 1: 'Look at the way the arrow points. Which side is that?', 2: 'The sign says Keep Left. Does it say turn?' },
            why: 'Keep Left means walk on the left side, so people going up and down do not bump into each other.' },
          { type: 'choice', fig: fig(LIBDAY), ask: 'Mei gets to the library at 11 o’clock on Saturday. What is on when she gets there?',
            options: ['art and craft', 'story time', 'a puppet show'], answer: 0,
            wrong: { 1: 'Story time is at 10.00, so it is over by 11.00. Find 11.00 first.', 2: 'The puppet show is at 2.00 p.m., in the afternoon. Find 11.00 first.' },
            why: 'At 11.00 a.m. there is art and craft. That is on the same line as her time.' },
        ] },
    ],
  });
})();
