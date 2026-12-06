/* NasLearn · English · Cards and messages (Primary 2 writing: short functional texts)
   Writing a short text for a purpose and a reader. The parts of a card: who it
   is for (Dear Grandma,), the message, who it is from (Love, Nas or From, Nas),
   with a comma after the name at the top and after Love or From. A thank you
   card says what you are thankful for and why, and stays about the gift; a
   birthday or get well card chooses kind words for the reader. An invitation
   says what, when and where, and who it is from (who, what and where are
   taught in Reading for meaning, e-read, and only pointed to here). A note
   tells the facts: where you are and when you will be back.
   Left out on purpose: letters and emails, addresses and dates written on a
   card, P.S., "Yours sincerely" and other formal endings, RSVP.
   Topic scenes (prefix crd): crd-gift (Grandma gives a present), crd-sick (a
   boy in bed), crd-picnic (a tree by a pond), crd-note (Mum reads a note on
   the fridge).
   One widget of its own, registered here:
     crd-card  a card, invitation or note. Static (a figure): the finished
               card, with labels or one part lit up if asked. Marked: tap a
               part from the bank and it goes into the place that is lit up;
               tap a place to light it up or to take its part out; Check marks
               the parts in the wrong place. Free (Play): choose a card from
               the chips; the line of words says when every part is in place.
               With story: true on the screen, value() gives the parts she
               placed, so a signed ending joins "Your card" on the end page. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const lines = (...hs) => box(hs.map((h) => `<div class="sx-line">${h}</div>`).join(''));
  const hl = (t) => `<span class="hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });

  S.css('crd', `
.figbox:has(>.crd){background:var(--bg2);padding:12px}
.crd{display:grid;gap:12px;width:100%}
.crd-paper{position:relative;display:grid;gap:5px;align-content:start;width:100%;max-width:400px;margin:0 auto;padding:28px 12px 12px;background:var(--paper);border:1.5px solid var(--line2);border-top:6px solid var(--subj);border-radius:4px 4px 8px 8px;box-shadow:0 3px 0 var(--line)}
.crd-paper.crd-note{border-top-width:1.5px;border-color:color-mix(in srgb,var(--kin) 50%,var(--line2));background:color-mix(in srgb,var(--kin) 12%,var(--paper));border-radius:3px}
.crd-deco{position:absolute;top:5px;right:9px;width:22px;height:22px}
.crd-deco.tall{height:30px;top:3px}
.crd-deco .k{fill:var(--kin)}
.crd-deco .d{fill:var(--subj)}
.crd-deco .s{fill:none;stroke:var(--ink3);stroke-width:1.5;stroke-linecap:round}
.crd-pin{position:absolute;top:8px;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--shu);box-shadow:0 2px 0 var(--line2)}
.crd-ln{display:grid;justify-items:start;text-align:left;font:400 20px/1.4 var(--text);color:var(--ink);padding:2px 6px}
.crd-ln.r{justify-items:end;text-align:right}
.crd-tag{font:700 13.5px/1.3 var(--text);color:var(--subj)}
.crd-ln.hl .crd-tx{background:var(--soft);box-shadow:inset 0 -3px 0 var(--subj);border-radius:4px;padding:0 3px}
.crd-slot{appearance:none;display:grid;align-items:center;justify-items:start;width:100%;min-height:46px;margin:0;padding:6px 10px;font:400 20px/1.35 var(--text);color:var(--ink);text-align:left;background:transparent;border:1.5px dashed transparent;border-radius:8px;cursor:pointer;touch-action:manipulation}
.crd-slot.r{justify-self:end;justify-items:end;text-align:right;width:auto;min-width:min(170px,100%)}
.crd-slot.empty{border-color:var(--line2);background:color-mix(in srgb,var(--bg2) 55%,var(--paper))}
.crd-slot.cur{border-style:solid;border-color:var(--subj);background:var(--soft);box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 18%,transparent)}
.crd-slot.full{border-color:transparent;border-bottom:1.5px dashed var(--line2);border-radius:8px 8px 2px 2px}
.crd-slot.full:hover{background:var(--bg2)}
.crd-slot.right{border:1.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.crd-slot.wrong{border:1.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.crd-lab{font:700 15.5px/1.3 var(--text);color:var(--ink3)}
.crd-slot.cur .crd-lab{color:var(--subj)}
.crd-txt.new{animation:crd-pop .3s ease-out}
@keyframes crd-pop{from{transform:scale(1.08)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.crd-txt.new{animation:none}}
.crd-ghost{display:grid;gap:10px;padding:4px 6px 8px}
.crd-ghost i{display:block;height:10px;border-radius:5px;background:var(--line)}
.crd-ghost i:nth-child(odd){width:62%}
.crd-ghost i:nth-child(even){width:88%}
.crd-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.crd-tile{appearance:none;font:400 18px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;max-width:100%;padding:8px 13px;text-align:left;cursor:pointer;touch-action:manipulation}
.crd-tile:hover{border-color:var(--ink3)}
.crd-tile:active{transform:translateY(2px)}
.crd-tile.used{background:transparent;border-style:dashed;border-bottom-width:1.5px;color:transparent;pointer-events:none}
.crd.full .crd-tile.used{display:none}
.crd.full .crd-bank:not(:has(.crd-tile:not(.used))){display:none}
.crd-line{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:2.8em;max-width:42ch;margin:0 auto}
.crd-sets{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.crd-set{appearance:none;font:700 17px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.crd-set:hover{border-color:var(--ink3)}
.crd-set[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.crd-acts{display:flex;justify-content:center}
.crd-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;background:var(--bg2);padding:10px}
.crd-two .crd-paper{padding:26px 6px 8px;gap:3px}
.crd-two .crd-ln{font-size:15.5px;line-height:1.35;padding:1px 3px}
.crd-ab{display:block;text-align:center;font:700 15.5px var(--text);color:var(--ink2);margin-bottom:4px}
.pic-svg .crd-thin{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linecap:round}
`);

  /* ---------- crd-card: a card, an invitation or a note ----------
     cfg: parts [[kind, text], ...] in order from the top. A text may be a list of texts that are all
          right (['Love,', 'From,']). {me} in a text is the child's name from Grown ups (Nas by default).
          kinds: to (who it is for), msg (the message), what, when, where (an invitation, or where and
          when in a note), end (Love or From), name (who it is from).
          extras: tiles that do not belong. wrong { tile: 'message' } when that tile is in a wrong place.
          style: 'note' for a note. noun: 'invitation' (default card, or note with style note).
          static: show the finished card. labels: name each part (static). hl: a kind to light up (static).
          bare: no labels in the empty places. ghost: number of grey lines before the places, standing
          for what she has already written. sets [{ name, parts, extras, style, noun }]: a free board
          with a chip for each card (Play). seed: changes the order of the tiles. */
  const KIND = {
    to: ['Who it is for', 'who it is for'], msg: ['The message', 'the message'],
    what: ['What it is', 'what it is'], when: ['When it is', 'when it is'], where: ['Where it is', 'where it is'],
    end: ['Love or From', 'the ending'], name: ['Who it is from', 'who it is from'],
  };
  const NOTE_K = { where: ['Where you are', 'where you are'], when: ['When you will be back', 'when you will be back'] };
  const RIGHT = { end: 1, name: 1 };
  const meName = () => String(S.pref('name', 'Nas') || 'Nas').trim() || 'Nas';
  const put = (t) => String(t).replace(/\{me\}/g, meName());
  const norm = (list) => (list || []).map(([kind, t]) => ({ kind, ok: (Array.isArray(t) ? t : [t]).map(put) }));
  const kindOf = (st, k) => (st.style === 'note' && NOTE_K[k]) || KIND[k] || ['', ''];
  const nounOf = (st) => st.noun || (st.style === 'note' ? 'note' : 'card');
  const DECO = {
    card: '<svg class="crd-deco" viewBox="0 0 24 24" aria-hidden="true"><path class="k" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"/></svg>',
    invitation: '<svg class="crd-deco tall" viewBox="0 0 24 32" aria-hidden="true"><ellipse class="d" cx="12" cy="11" rx="8" ry="10"/><path class="d" d="M12 20l-2.5 3.5h5z"/><path class="s" d="M12 23.5q-4 4 0 8"/></svg>',
  };
  const deco = (st) => (st.style === 'note' ? '<span class="crd-pin" aria-hidden="true"></span>' : DECO[nounOf(st)] || DECO.card);
  /** The finished card as HTML: for figures, and for two cards side by side. */
  function paperHTML(st, o) {
    const parts = norm(st.parts), opt = o || {};
    const rows = parts.map((p, i) => {
      const prev = i ? parts[i - 1].kind : '';
      const tag = !opt.labels ? '' : p.kind === 'end' ? 'Who it is from' : p.kind === 'name' ? (prev === 'end' ? '' : 'Who it is from') : p.kind === 'msg' && prev === 'msg' ? '' : kindOf(st, p.kind)[0];
      return `<div class="crd-ln${RIGHT[p.kind] ? ' r' : ''}${opt.hl === p.kind ? ' hl' : ''}">${tag ? `<span class="crd-tag">${esc(tag)}</span>` : ''}<span class="crd-tx">${esc(p.ok[0])}</span></div>`;
    }).join('');
    const said = parts.map((p) => p.ok[0]).join(' ');
    return `<div class="crd-paper${st.style === 'note' ? ' crd-note' : ''}" role="img" aria-label="${esc(`A ${nounOf(st)}: ${said}`)}">${deco(st)}${rows}</div>`;
  }

  S.widget('crd-card', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const still = !!cfg.static || (!!ctx.figure && !free);
    const marked = !still && !free;
    const w = el('div', 'crd');
    host.appendChild(w);
    if (still) {
      w.innerHTML = paperHTML(cfg, { labels: cfg.labels, hl: cfg.hl });
      return { speak: () => norm(cfg.parts).map((p) => p.ok[0]).join(' '), ready: () => true, check: () => ({ ok: true }) };
    }
    const sets = cfg.sets && cfg.sets.length ? cfg.sets : [cfg];
    let si = 0, st, parts, tiles, slot, mark, cur = 0, fresh = -1, locked = false, revealed = false, lineTxt = '';
    w.innerHTML = `${sets.length > 1 ? `<div class="crd-sets" role="group" aria-label="Choose a card">${sets.map((s, k) => `<button type="button" class="crd-set" data-set="${k}" aria-pressed="false">${esc(s.name || `Card ${k + 1}`)}</button>`).join('')}</div>` : ''}
      <div class="crd-paper"></div><div class="crd-bank" role="group" aria-label="Parts to use"></div><div class="crd-line" aria-live="polite"></div>${free ? '<div class="crd-acts"><button type="button" class="btn crd-again" data-again>Start again</button></div>' : ''}`;
    const paper = w.querySelector('.crd-paper'), bank = w.querySelector('.crd-bank'), lineEl = w.querySelector('.crd-line');
    const lab = (i) => kindOf(st, parts[i].kind)[0];
    const sayK = (i) => kindOf(st, parts[i].kind)[1];
    const tellK = (i) => (parts[i].kind === 'msg' ? 'is the message' : `tells ${sayK(i)}`);
    const noun = () => nounOf(st);
    const textAt = (i) => (slot[i] == null ? '' : tiles[slot[i]]);
    const full = () => slot.every((v) => v != null);
    const firstEmpty = (from) => { for (let k = 0; k < parts.length; k++) { const i = (from + k) % parts.length; if (slot[i] == null) return i; } return -1; };
    const START = 'Tap a part below. It goes in the place that is lit up.';

    function load(k) {
      si = k; st = sets[k]; parts = norm(st.parts);
      const all = [];
      parts.forEach((p) => p.ok.forEach((t) => { if (!all.includes(t)) all.push(t); }));
      (st.extras || []).map(put).forEach((t) => { if (!all.includes(t)) all.push(t); });
      tiles = S.shuffled(all, all.join('|') + (cfg.seed || '')).map(([t]) => t);
      slot = parts.map(() => null); mark = parts.map(() => '');
      cur = 0; fresh = -1; revealed = false; lineTxt = START;
    }

    /** What a tile in the wrong place shows, said kindly, without saying where it goes. */
    function about(i) {
      const t = textAt(i), W = st.wrong || cfg.wrong || {};
      if (W[t]) return W[t];
      const home = parts.findIndex((p) => p.ok.includes(t));
      if (home < 0) return `“${t}” does not belong on this ${noun()}. Read it again.`;
      const hk = parts[home].kind, here = parts[i].kind;
      if (hk === 'name' && here === 'end') return `“${t}” is a name. Does the name go before Love or From, or after it?`;
      if (hk === 'end' && here === 'name') return `“${t}” is an ending. Does it go before the name, or after it?`;
      if (hk === 'name') return `“${t}” is a name. Is it who the ${noun()} is for, or who it is from?`;
      if (hk === 'to') return `“${t}” tells who the ${noun()} is for. Where does that go?`;
      if (hk === 'end') return `“${t}” is an ending. Where does an ending go on a ${noun()}?`;
      return `“${t}” ${tellK(home)}. Is this the place for that?`;
    }
    /** Free board: once every place is full, say whether each part is in its place. */
    function verdict() {
      const bad = parts.findIndex((p, i) => !p.ok.includes(textAt(i)));
      return bad < 0 ? ` Every part is in its place. Read your ${noun()} out loud.` : ` Not yet. ${about(bad)}`;
    }

    function paint() {
      w.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.set === si)));
      paper.className = `crd-paper${st.style === 'note' ? ' crd-note' : ''}`;
      paper.setAttribute('role', 'group');
      paper.setAttribute('aria-label', `The ${noun()}`);
      paper.innerHTML = deco(st) + (st.ghost || cfg.ghost ? `<div class="crd-ghost" aria-hidden="true">${'<i></i>'.repeat(st.ghost || cfg.ghost)}</div>` : '')
        + parts.map((p, i) => {
          const t = textAt(i), on = !t && i === cur && !locked;
          const cls = `crd-slot${RIGHT[p.kind] ? ' r' : ''}${t ? ' full' : ' empty'}${on ? ' cur' : ''}${mark[i] ? ' ' + mark[i] : ''}`;
          const inner = t ? `<span class="crd-txt${i === fresh && !S.reducedMotion() ? ' new' : ''}">${esc(t)}</span>` : (cfg.bare || st.bare ? '' : `<span class="crd-lab">${esc(lab(i))}</span>`);
          return `<button type="button" class="${cls}" data-s="${i}" aria-label="${esc(`${lab(i)}: ${t || 'empty'}${on ? ', lit up' : ''}`)}">${inner}</button>`;
        }).join('');
      bank.innerHTML = tiles.map((t, k) => {
        const used = slot.includes(k);
        return `<button type="button" class="crd-tile${used ? ' used' : ''}" data-t="${k}"${used ? ' tabindex="-1" aria-hidden="true"' : ''}>${esc(t)}</button>`;
      }).join('');
      lineEl.textContent = lineTxt;
      w.classList.toggle('full', full());
    }
    function changed(kb, sel) {
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(lineTxt);
      if (kb) { const f = (sel && w.querySelector(`${sel}:not(.used)`)) || w.querySelector('.crd-tile:not(.used)') || w.querySelector('.crd-slot'); if (f) f.focus({ preventScroll: true }); }
    }

    w.addEventListener('click', (ev) => {
      if (locked) return;
      const kb = ev.detail === 0;
      const sb = ev.target.closest('[data-set]');
      if (sb) { load(+sb.dataset.set); changed(kb, `[data-set="${si}"]`); return; }
      if (ev.target.closest('[data-again]')) { load(si); lineTxt = `The ${noun()} is empty again. ${START}`; changed(kb); return; }
      const sl = ev.target.closest('[data-s]');
      if (sl) {
        const i = +sl.dataset.s;
        mark.fill(''); fresh = -1;
        if (slot[i] != null) { const t = textAt(i); slot[i] = null; cur = i; lineTxt = `You took out “${t}”. Choose a part for ${sayK(i)}.`; }
        else { cur = i; lineTxt = `The place for ${sayK(i)} is lit up. Tap a part for it.`; }
        changed(kb, `[data-s="${i}"]`); return;
      }
      const tb = ev.target.closest('[data-t]');
      if (!tb) return;
      const k = +tb.dataset.t;
      if (slot.includes(k)) return;
      mark.fill('');
      if (cur < 0 || slot[cur] != null) cur = firstEmpty(0);
      if (cur < 0) { lineTxt = 'Every place is full. Tap a part on the card to take it out.'; changed(kb); return; }
      const i = cur;
      slot[i] = k; fresh = i;
      cur = firstEmpty(i + 1);
      lineTxt = `“${tiles[k]}” is in the place for ${sayK(i)}.`
        + (cur >= 0 ? ` Now choose ${sayK(cur)}.` : free ? verdict() : ` Every place is full. Read your ${noun()}, then press Check.`);
      changed(kb);
    });
    load(0); paint();

    return {
      speak: () => {
        const on = parts.map((p, i) => textAt(i) || `an empty place for ${sayK(i)},`).join(' ');
        const left = tiles.filter((_, k) => !slot.includes(k));
        return `The ${noun()}: ${on} ${left.length ? `The parts to use: ${left.join(' ')}` : ''}`.trim();
      },
      ready: () => !marked || full(),
      check() {
        if (!marked) return { ok: true };
        const bad = [];
        parts.forEach((p, i) => { const good = p.ok.includes(textAt(i)); mark[i] = good ? 'right' : 'wrong'; if (!good) bad.push(i); });
        fresh = -1;
        if (!bad.length) { lineTxt = `Every part is in its place.`; paint(); return { ok: true }; }
        lineTxt = bad.length === 1 ? 'The part marked needs another look.' : 'The parts marked need another look.';
        paint();
        return { ok: false, msg: about(bad[0]) };
      },
      value: () => (revealed ? '' : parts.map((_, i) => textAt(i)).filter(Boolean).join(' ')),
      retry() {
        parts.forEach((_, i) => { if (mark[i] === 'wrong') slot[i] = null; });
        mark.fill(''); fresh = -1; cur = firstEmpty(0);
        lineTxt = cur >= 0 ? `The parts marked went back. Choose a part for ${sayK(cur)}.` : START;
        paint();
      },
      reveal() {
        slot = parts.map((p) => tiles.indexOf(p.ok[0]));
        mark = parts.map(() => 'right'); cur = -1; fresh = -1; revealed = true;
        lineTxt = `Here is the ${noun()} with every part in its place.`;
        paint();
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const at = (x, y, k, inner) => `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  S.scene('crd-gift', ground(160)
    + '<rect class="paper" x="262" y="26" width="54" height="50" rx="3"/><path class="crd-thin" d="M289 26v50M262 51h54"/>'
    + at(112, 160, 1.1, '<circle class="dye" cx="0" cy="-79" r="6.5"/>')
    + S.PERSON(112, 160, 1.1, { hair: 'long', armUp2: true })
    + at(112, 160, 1.1, '<circle class="ink" cx="-4.5" cy="-62" r="4"/><circle class="ink" cx="4.5" cy="-62" r="4"/>')
    + '<rect class="dye" x="134" y="66" width="40" height="28" rx="3"/><rect class="kin" x="151.5" y="66" width="5" height="28"/><rect class="kin" x="134" y="77.5" width="40" height="5"/>'
    + '<path class="kin" d="M154 66c-8-10-16-4-10 0zM154 66c8-10 16-4 10 0z"/>'
    + '<path class="ink" d="M186 62l8-6M190 76h10M186 90l8 6" opacity=".6"/>'
    + S.PERSON(232, 160, 0.85, { armUp: true }));
  S.scene('crd-sick', ground(160)
    + '<rect class="fill" x="50" y="86" width="12" height="74" rx="3"/><rect class="fill" x="286" y="110" width="10" height="50" rx="3"/>'
    + '<rect class="paper" x="58" y="124" width="232" height="14" rx="4"/><path class="ink" d="M70 138v22M278 138v22"/>'
    + '<ellipse class="paper" cx="94" cy="116" rx="26" ry="10"/><circle class="paper" cx="100" cy="103" r="14"/>'
    + '<path class="dye" d="M87 99c2-10 8-14 13-14s11 4 13 14c-4-4-8-5-13-5s-9 1-13 5z"/>'
    + '<path class="ink" d="M93 103q2.5 2 5 0M102 103q2.5 2 5 0M97 111q3-2 6 0"/>'
    + '<path class="ink" d="M106 110l14 6"/><circle class="shu" cx="121" cy="116.5" r="2.8"/>'
    + '<path class="dye" d="M116 124c0-14 10-22 30-22h118c14 0 24 8 24 22z"/>'
    + '<rect class="fill" x="302" y="122" width="26" height="38" rx="2"/><path class="paper" d="M306 122l9-18 9 18z"/><circle class="kin" cx="315" cy="114" r="3"/>'
    + '<path class="ink" d="M140 70q6-8 12 0M160 58q5-7 10 0" opacity=".5"/>');
  S.scene('crd-picnic', ground(160) + '<circle class="kin" cx="300" cy="32" r="15"/>'
    + '<ellipse class="fill" cx="262" cy="151" rx="64" ry="11"/><path class="ink" d="M226 151q8-4 16 0M262 147q8-4 16 0M282 155q8-4 16 0" opacity=".5"/>'
    + '<rect class="fill" x="140" y="88" width="16" height="72" rx="2"/><circle class="dye" cx="148" cy="64" r="38"/>'
    + '<path class="paper" d="M150 160l16-12h56l-14 12z"/><path class="crd-thin" d="M170 148l-10 12M186 148l-10 12M202 148l-10 12"/>'
    + '<rect class="fill" x="176" y="132" width="24" height="14" rx="3"/><path class="ink" d="M180 132q8-11 16 0"/>'
    + S.PERSON(72, 160, 0.9, { hair: 'long', armUp: true }));
  S.scene('crd-note', ground(160)
    + '<circle class="paper" cx="58" cy="46" r="16"/><path class="ink" d="M58 46v-9M58 46l7 4"/>'
    + '<rect class="fill" x="196" y="28" width="80" height="132" rx="6"/><path class="ink" d="M196 78h80M206 48v20M206 90v30"/>'
    + '<rect class="paper" x="220" y="90" width="42" height="40" rx="2"/><path class="crd-thin" d="M226 102h22M226 110h28M226 118h16"/><circle class="shu" cx="241" cy="90" r="4"/>'
    + S.PERSON(126, 160, 1.15, { hair: 'long', armUp2: true }));

  /* ---------- the cards used on more than one screen ---------- */
  const card = (parts, more) => Object.assign({ type: 'crd-card', parts }, more || {});
  const still = (parts, more) => card(parts, Object.assign({ static: true }, more || {}));
  const MEI_P = [['to', 'Dear Grandma,'], ['msg', 'Thank you for the storybook. I read it every night.'], ['end', 'Love,'], ['name', 'Mei']];
  const INV_P = [['to', 'Dear Ali,'], ['what', 'Please come to my birthday party.'], ['when', 'It is on Saturday at 3 o’clock.'], ['where', 'It is at my house.'], ['end', 'From,'], ['name', 'Mei']];
  const NOTE_P = [['to', 'Mum,'], ['where', 'I am at Mei’s house.'], ['when', 'I will be home at 5 o’clock.'], ['name', 'Nas']];
  const MEI_CARD = still(MEI_P, { labels: true });
  const SIGN_WRONG = { Dear: '“Dear” goes at the top of a card, before the name of the person it is for.', Love: 'Look at the very end of “Love”. What goes after Love on a card?' };
  /** Two finished cards side by side, as a picture. */
  const two = (a, b, names) => `<div class="figbox crd-two" role="group" aria-label="${esc(names.join(' and '))}">${[a, b].map((st, k) => `<div><span class="crd-ab">${names[k]}</span>${paperHTML(st, {})}</div>`).join('')}</div>`;

  window.Studio.topic({
    id: 'e-card', subject: 'english', title: 'Cards and messages',
    unit: 'Writing',
    blurb: 'Write a card, an invitation and a note: who it is for, the message, and who it is from. Choose kind words for a card, and the facts for a note.',
    badge: { name: 'Card writer', glyph: 'sentence' },
    lessons: [
      {
        id: 'dear', title: 'Dear and from', mins: 5,
        goal: 'Write who a card is for, the message, and who it is from.',
        screens: [
          { type: 'choice', fig: still(MEI_P), text: 'Look at this card.', ask: 'Who wrote this card?',
            options: ['Mei', 'Grandma'], answer: 0, cols: true,
            wrong: { 1: 'Grandma comes just after Dear. That tells who will read the card. Who wrote it?' },
            hint: 'Look at the very end of the card.',
            why: 'The name at the end tells who the card is from. Mei wrote it for Grandma.' },
          { type: 'say', title: 'Three parts',
            text: `A card has three parts: who it is for, the ${term('message')}, and who it is from.`,
            fig: MEI_CARD },
          { type: 'widget', text: 'Ali made a card for his teacher, Miss Lim.', ask: 'Put each part in its place on Ali’s card.',
            widget: card([['to', 'Dear Miss Lim,'], ['msg', 'Thank you for helping me to read.'], ['end', 'From,'], ['name', 'Ali']]),
            hint: 'Start at the top. Who is the card for?',
            why: '“Dear Miss Lim,” goes at the top. The message goes in the middle. “From,” and Ali’s name go at the end.' },
          { type: 'choice', fig: still(MEI_P, { hl: 'to' }), text: 'Look at the first line of Mei’s card.', ask: 'Which mark comes just after Grandma?',
            options: ['a comma', 'a full stop', 'a question mark'], answer: 0,
            wrong: { 1: 'Look again, very closely. Is the mark after Grandma just a dot?', 2: 'A question mark ends an asking sentence. Look again at the mark after Grandma.' },
            hint: 'Look at the very end of the first line.',
            why: 'A comma comes just after Dear Grandma. There is a comma after Love, too.' },
          { type: 'say', title: 'Commas on a card',
            text: 'A comma goes after the name at the top, and after Love or From at the end.',
            fig: lines(`Dear Grandma${hl(',')}`, `Love${hl(',')}`) },
          { type: 'widget', text: 'Mei made a birthday card for Uncle Raj.', ask: 'Put each part in its place. Two parts do not belong.',
            widget: card([['to', 'Dear Uncle Raj,'], ['msg', 'Happy birthday. I hope you have a fun day.'], ['end', 'Love,'], ['name', 'Mei']], {
              extras: ['Dear Uncle Raj', 'Love'],
              wrong: { 'Dear Uncle Raj': 'Look at the very end of “Dear Uncle Raj”. What goes after the name at the top?', Love: 'Look at the very end of “Love”. What goes after Love on a card?' } }),
            hint: 'Two parts look almost the same. Look at the end of each one.',
            why: '“Dear Uncle Raj,” and “Love,” each end with a comma. The two parts without a comma do not belong.' },
          { type: 'choice', fig: still([['to', 'Dear Ben,'], ['msg', 'Happy birthday. I hope you like the toy car.']]), text: 'Ravi gave this card to his friend Ben.',
            ask: 'What is missing from Ravi’s card?', options: ['who it is from', 'who it is for', 'the message'], answer: 0,
            wrong: { 1: 'Look at the top. “Dear Ben,” tells who it is for. Which part is not there?', 2: 'Read the middle again. There is a message. Which part is not there?' },
            hint: 'Read the card from the top to the bottom. Which part is not there?',
            why: 'There is no name at the end, so Ben will not know who the card is from. Ravi needs to add From, and his name.' },
          { type: 'order', text: 'Lily made a get well card for Grandpa. The parts are mixed up.', ask: 'Tap the parts in order, from the top of the card.',
            items: ['Dear Grandpa,', 'Get well soon. I hope your leg feels better.', 'Love,', 'Lily'],
            hint: 'Who is the card for? Start with that.',
            why: 'Who it is for goes at the top. The message comes next. “Love,” and Lily’s name go at the end.' },
          { type: 'write', text: 'Now start a card of your own.', ask: 'Who is your card for? Write the first line.',
            starter: 'Dear', min: 1, end: ',', caps: true, capsMsg: 'The name after Dear starts with a capital letter.',
            short: 'Write the name of the person your card is for.',
            example: 'Dear Grandma,',
            hint: 'Think of someone you would like to make a card for.',
            why: 'Dear, a name and a comma. Now the reader knows the card is for them.' },
        ],
        takeaways: ['A card has three parts: who it is for, the message, and who it is from.', 'Start with Dear and a name, then a comma: Dear Grandma,', 'End with Love or From and a comma, then your name.'],
        say: { prompt: 'In your own words: what are the three parts of a card?', ref: 'Who it is for, like Dear Grandma, at the top. The message in the middle. Who it is from, like Love, Nas, at the end.' },
      },
      {
        id: 'thanks', title: 'Thank you', mins: 5, storyTitle: 'Your thank you card',
        goal: 'Write a thank you card that says what you are thankful for, and why.',
        screens: [
          { type: 'choice', fig: pic('crd-gift', 'Grandma gives Nas a present with a ribbon on it.'), text: 'Grandma gave Nas a storybook.',
            ask: 'Which message is better for Nas’s thank you card?',
            options: ['Thank you for the storybook. I read it every night.', 'I have lots of books. I like to read at night.'], answer: 0,
            wrong: { 1: 'This tells Grandma about Nas. Does it say thank you, or what for?' },
            hint: 'A thank you card is about the gift, and the person who gave it.',
            why: 'It says thank you, and what for: the storybook. Then it tells Grandma why Nas likes it.' },
          { type: 'say', title: 'Thank you',
            text: 'A thank you card says what you are thankful for, and why. Keep it about the gift, or the kind thing they did.',
            fig: grid([['What for', 'Thank you for the storybook.'], ['Why', 'I read it every night.']]) },
          { type: 'sort', ask: 'Does it say what for, or why?', bins: ['What for', 'Why'],
            items: [['Thank you for the kite.', 0], ['It flies very high.', 1], ['Thank you for helping me.', 0], ['Now I can tie my shoes.', 1], ['Thank you for the noodles.', 0], ['They were very tasty.', 1]],
            hint: 'Which lines name the gift or the kind thing? Which lines tell more about it?',
            why: 'Thank you for the kite, for helping me and for the noodles say what for. The other lines tell why: what was good about it.' },
          { type: 'widget', text: 'Aunty May gave Ben a kite.', ask: 'Make Ben’s thank you card. One part does not belong.',
            widget: card([['to', 'Dear Aunty May,'], ['msg', 'Thank you for the kite. I fly it at the park every day.'], ['end', 'Love,'], ['name', 'Ben']], {
              extras: ['I am very good at flying kites.'],
              wrong: { 'I am very good at flying kites.': 'This tells Aunty May about Ben. Which message thanks her, and says what for?' } }),
            hint: 'Which message thanks Aunty May for her gift?',
            why: 'The message thanks Aunty May for the kite and says why Ben likes it. The card is about her gift.' },
          { type: 'choice', fig: still([['to', 'Dear Mei,'], ['msg', 'I fell down at recess. My knee hurt a lot.'], ['end', 'From,'], ['name', 'Ali']]),
            text: 'Mei helped Ali when he fell at recess. Ali made her this card.', ask: 'What does Ali’s card need?',
            options: ['A thank you, and what it is for.', 'More about how Ali fell down.', 'Nothing, because it is a good card.'], answer: 0,
            wrong: { 1: 'The card is already all about Ali. What did Mei do for him?', 2: 'Read it again. Does Ali say thank you to Mei?' },
            hint: 'Why did Ali make the card? Does the card say so?',
            why: 'Ali’s card is all about Ali. It needs a thank you, and what for: Thank you for helping me when I fell.' },
          { type: 'choice', fig: pic('crd-sick', 'Ben lies in bed with a thermometer in his mouth.'), text: 'Ben is sick in bed. Mei makes him a card.',
            ask: 'Which message fits Mei’s card for Ben?',
            options: ['Get well soon. I hope you feel better.', 'Happy birthday. I hope you have fun.', 'Thank you for the gift. I like it a lot.'], answer: 0,
            wrong: { 1: 'Is it Ben’s birthday? Look at the picture again. What has happened to Ben?', 2: 'Did Ben give Mei a gift? Look at the picture again.' },
            hint: 'Look at Ben. What would you wish him?',
            why: 'Ben is sick, so a get well card fits. Choose kind words for the person who will read it.' },
          { type: 'write', story: true, text: 'Now make your own thank you card. Think of someone who gave you something, or helped you.',
            ask: 'Who is it for? Write the first line.',
            starter: 'Dear', min: 1, end: ',', caps: true, capsMsg: 'The name after Dear starts with a capital letter.',
            short: 'Write the name of the person your card is for.',
            example: 'Dear Grandma,',
            hint: 'Who gave you something, or did something kind for you?',
            why: 'Your card starts with who it is for, and a comma.' },
          { type: 'write', story: true, ask: 'Say what you are thankful for. Then add a sentence that says why.',
            starter: 'Thank you for', min: 5,
            short: 'Now add a sentence that says why. What is good about it?',
            example: 'Thank you for the storybook. I read it every night.',
            hint: 'Name the gift or the kind thing. Then say what you like about it.',
            why: 'Your message says what for, and why. That is what a thank you card needs.' },
          { type: 'widget', story: true, ask: 'Finish your card. Tap an ending, then your name.',
            widget: card([['end', ['Love,', 'From,']], ['name', '{me}']], { extras: ['Dear', 'Love'], ghost: 3, wrong: SIGN_WRONG }),
            hint: 'Who is the card from?',
            why: 'Love or From, a comma, then your name. Now your card says who it is from.' },
        ],
        takeaways: ['A thank you card says what you are thankful for, and why.', 'Keep it about the gift or the kind thing, not only about you.', 'Choose kind words that fit: get well soon, or happy birthday.'],
        say: { prompt: 'In your own words: what does a good thank you card say?', ref: 'It says thank you, what for, and why you like it. It is about the gift or the kind thing they did.' },
      },
      {
        id: 'invite', title: 'You are invited', mins: 5, storyTitle: 'Your invitation',
        goal: 'Write an invitation that says what it is, when it is and where it is.',
        screens: [
          { type: 'choice', fig: still(INV_P, { noun: 'invitation' }), text: 'Mei wrote this to her friend Ali.', ask: 'When is Mei’s party?',
            options: ['On Saturday at 3 o’clock', 'At Mei’s house', 'A birthday party'], answer: 0,
            wrong: { 1: 'That tells where the party is. When asks for a time.', 2: 'That tells what it is. When asks for a time.' },
            hint: 'Find the line with a day and a time.',
            why: 'The party is on Saturday at 3 o’clock. That line tells Ali when to come.' },
          { type: 'say', title: 'An invitation',
            text: `An ${term('invitation')} asks someone to come. Like a story question, it tells what, when and where. Then it says who it is from.`,
            fig: still(INV_P, { noun: 'invitation', labels: true }) },
          { type: 'widget', text: 'Lily is having a picnic. She invites Ravi.', ask: 'Make Lily’s invitation. One part does not belong.',
            widget: card([['to', 'Dear Ravi,'], ['what', 'Please come to my picnic.'], ['when', 'It is on Sunday at 10 o’clock.'], ['where', 'It is at East Coast Park.'], ['end', 'From,'], ['name', 'Lily']], {
              noun: 'invitation', extras: ['It will be lots of fun.'],
              wrong: { 'It will be lots of fun.': 'That is a happy line, but does it tell Ravi what, when or where?' } }),
            hint: 'Start with who it is for. Then what, when and where.',
            why: 'Now Ravi knows what it is, when it is and where it is, and that it is from Lily.' },
          { type: 'choice', fig: still([['to', 'Dear Ali,'], ['what', 'Please come to my party.'], ['where', 'It is at my house.'], ['end', 'From,'], ['name', 'Ben']], { noun: 'invitation' }),
            text: 'Ben wrote this invitation to Ali.', ask: 'What is missing?',
            options: ['when the party is', 'where the party is', 'who it is from'], answer: 0,
            wrong: { 1: '“It is at my house.” tells where. What else does Ali need to know?', 2: 'Look at the end. Ben wrote his name. What else does Ali need to know?' },
            hint: 'Could Ali come with only this card? What would he ask Ben?',
            why: 'Ben did not say when. Ali will not know which day, or what time, to come.' },
          { type: 'fill', text: 'Ben adds a line to say when the party is.', ask: 'Fill in both gaps.',
            template: 'It is on {0} at {1}.', bank: ['Friday', '4 o’clock', 'my house', 'cake'], answers: ['Friday', '4 o’clock'],
            wrong: { 'my house': '“My house” tells where. Which words tell a day or a time?', cake: 'Cake is something at the party. Which words tell a day or a time?' },
            hint: 'When needs a day and a time.',
            why: '“It is on Friday at 4 o’clock.” Now Ali knows the day and the time.' },
          { type: 'choice', fig: pic('crd-picnic', 'Lily waves next to a big tree by a pond. A picnic mat and a basket are under the tree.'),
            text: 'Lily wants her friends to find her picnic.', ask: 'Which line should she add to her invitation?',
            options: ['It is at the big tree near the pond.', 'It will be the best picnic ever.', 'I hope you can come to it.'], answer: 0,
            wrong: { 1: 'That sounds fun. But can her friends find the picnic with it?', 2: 'That is a kind line. But will her friends know which way to go?' },
            hint: 'Look at the picture. What would help her friends find Lily?',
            why: 'It tells where: at the big tree near the pond. An invitation needs the facts, so friends can come.' },
          { type: 'write', story: true, text: 'Now write an invitation of your own.', ask: 'What is it for? Finish the sentence.',
            starter: 'Please come to my', min: 1,
            short: 'Say what it is, like a party or a picnic.',
            example: 'Please come to my birthday party.',
            hint: 'Think of a party, a picnic or a play date.',
            why: 'The first line tells what it is.' },
          { type: 'write', story: true, ask: 'When is it? Write the day, then the time.',
            starter: 'It is on', min: 3, need: ['at'], caps: true, capsMsg: 'Start with the day. The name of a day starts with a capital letter.',
            short: 'Add the time too. When does it start?',
            example: 'It is on Saturday at 3 o’clock.',
            hint: 'Choose a day of the week, then a time.',
            why: 'The day and the time tell your friends when to come.' },
          { type: 'write', story: true, ask: 'Where is it? Finish the sentence.',
            starter: 'It is at', min: 1,
            short: 'Say the place, so your friends can find it.',
            example: 'It is at my house.',
            hint: 'Name a place your friends can find.',
            why: 'Now your invitation says what, when and where.' },
        ],
        takeaways: ['An invitation asks someone to come.', 'It must say what it is, when it is and where it is.', 'It ends with who it is from.'],
        say: { prompt: 'In your own words: what must an invitation tell?', ref: 'What it is, when it is and where it is, and who it is from. Then your friend knows how to come.' },
      },
      {
        id: 'note', title: 'Leaving a note', mins: 5, storyTitle: 'Your note',
        goal: 'Write a short note that tells the facts: where you are, and when you will be back.',
        screens: [
          { type: 'choice', fig: still(NOTE_P, { style: 'note' }), text: 'Mum comes home. Nas is not there, but there is a note on the fridge.', ask: 'Where is Nas?',
            options: ['At Mei’s house', 'At home', 'At school'], answer: 0,
            wrong: { 1: 'Mum is at home, and Nas is not there. Read the note again.', 2: 'Does the note say school? Read it again.' },
            hint: 'Read the line just after Mum.',
            why: 'The note says Nas is at Mei’s house, and she will be home at 5 o’clock. Now Mum knows.' },
          { type: 'say', title: 'A note',
            text: `A ${term('note')} is a short message you leave for someone. It tells the facts: where you are, and when you will be back.`,
            fig: still(NOTE_P, { style: 'note', labels: true }) },
          { type: 'widget', text: 'Ben is going to the playground with Ali.', ask: 'Make Ben’s note for Dad. One part does not belong.',
            widget: card([['to', 'Dad,'], ['where', 'I am at the playground with Ali.'], ['when', 'I will be back at 6 o’clock.'], ['name', 'Ben']], {
              style: 'note', extras: ['I like the playground a lot.'],
              wrong: { 'I like the playground a lot.': 'That is true, but does it help Dad know where Ben is, or when he will be back?' } }),
            hint: 'What does Dad need to know?',
            why: 'Now Dad knows where Ben is, who he is with, and when he will be back.' },
          { type: 'choice', text: 'Ali goes to the shop with his brother Sam. Which note should he leave for Mum?',
            fig: two({ style: 'note', parts: [['to', 'Mum,'], ['where', 'I am at the shop with Sam.'], ['when', 'We will be back at 4 o’clock.'], ['name', 'Ali']] },
              { style: 'note', parts: [['to', 'Mum,'], ['msg', 'You are the best mum. I love you a lot.'], ['name', 'Ali']] }, ['Note A', 'Note B']),
            ask: 'Which note is better, and why?',
            options: ['Note A. It tells Mum where Ali is and when he is back.', 'Note B. It has kind words that tell Mum how Ali feels.'], answer: 0,
            wrong: { 1: 'Note B is kind, and kind words are lovely in a card. But when Mum gets home, what will she want to know?' },
            hint: 'Mum comes home and Ali is not there. What will she wonder?',
            why: 'A note needs the facts: where Ali is, who is with him, and when he will be back. Kind words are lovely in a card.' },
          { type: 'choice', fig: still([['to', 'Mum,'], ['where', 'I am at the library with Dad.'], ['name', 'Nas']], { style: 'note' }),
            text: 'Nas left this note for Mum.', ask: 'What does Mum still need to know?',
            options: ['when Nas will be back', 'where Nas is', 'who wrote the note'], answer: 0,
            wrong: { 1: 'The note says the library. That tells where.', 2: 'Look at the end of the note. Whose name is there?' },
            hint: 'Read the note. Which question can Mum not answer?',
            why: 'The note does not say when Nas will be back. Mum may worry if it gets late.' },
          { type: 'fill', text: 'Lily goes to the market with Mum. She leaves a note for Grandpa.', ask: 'Fill in both gaps.',
            template: 'Grandpa,<br>I am {0} with Mum. We will be back {1}.<br>Lily',
            bank: ['at the market', 'at 11 o’clock', 'very happy', 'every day'], answers: ['at the market', 'at 11 o’clock'],
            wrong: { 'very happy': '“Very happy” tells how Lily feels. Does it tell Grandpa where she is?', 'every day': '“Every day” is not a time on the clock. When will they be back?' },
            hint: 'The first gap tells where. The second gap tells when.',
            why: '“I am at the market with Mum. We will be back at 11 o’clock.” Grandpa knows where Lily is, and when she will be back.' },
          { type: 'write', story: true, fig: pic('crd-note', 'Mum reads a note stuck on the fridge.'), text: 'Now write a note for Mum. Think of a place you might go.',
            ask: 'Where are you? Finish the sentence.',
            starter: 'Mum, I am at', min: 1,
            short: 'Say the place.',
            example: 'Mum, I am at Mei’s house.',
            hint: 'A friend’s house, the park or the library?',
            why: 'Now Mum knows where you are.' },
          { type: 'write', story: true, ask: 'When will you be home? Finish the sentence.',
            starter: 'I will be home at', min: 1,
            short: 'Write the time with o’clock, like 4 o’clock.',
            example: 'I will be home at 5 o’clock.',
            hint: 'Choose a time on the clock.',
            why: 'Now Mum knows when you will be back.' },
          { type: 'widget', story: true, ask: 'Sign your note. Tap your name.',
            widget: card([['name', '{me}']], { style: 'note', ghost: 2, extras: ['Mum', 'Dear'],
              wrong: { Mum: 'The note is for Mum, so her name is at the top. Whose name goes at the end?', Dear: '“Dear” goes before a name at the top. What goes at the end of a note?' } }),
            hint: 'Who wrote the note?',
            why: 'Your name at the end tells Mum who the note is from.' },
        ],
        takeaways: ['A note tells the facts: where you are, and when you will be back.', 'A note can start with just a name: Mum,', 'Sign it with your name, so they know who it is from.'],
        say: { prompt: 'In your own words: what should a note for Mum tell her?', ref: 'Where I am, and when I will be back. My name goes at the end, so she knows it is from me.' },
      },
    ],
    keyIdeas: [
      { id: 'parts', text: 'A card has three parts: <b>who it is for</b>, the <b>message</b>, and <b>who it is from</b>.', say: 'What are the three parts of a card?', fig: MEI_CARD },
      { id: 'comma', text: 'A <b>comma</b> goes after the name at the top, like Dear Grandma, and after Love or From at the end.', say: 'Where do the commas go on a card?' },
      { id: 'thanks', text: 'A <b>thank you</b> card says what you are thankful for, and why. Keep it about the gift, not only about you.', say: 'What does a thank you card say?' },
      { id: 'reader', text: 'Choose words for the <b>reader</b>: get well soon for someone who is sick, happy birthday on a birthday.', say: 'What would you write on a card for a friend who is sick?' },
      { id: 'invite', text: 'An <b>invitation</b> says what it is, when it is and where it is, and who it is from.', say: 'What must an invitation tell?' },
      { id: 'note', text: 'A <b>note</b> tells the facts: where you are, and when you will be back. Sign it with your name.', say: 'What does a note for Mum need to tell her?' },
    ],
    glossary: [
      { term: 'card', def: 'A short message for someone: to say happy birthday, thank you, or get well soon.' },
      { term: 'message', def: 'What you want to say. It goes in the middle of a card or a note.' },
      { term: 'Dear', def: 'The word before the name at the top of a card: Dear Grandma,' },
      { term: 'Love and From', def: 'Words that go before your name at the end of a card: Love, Nas or From, Nas.' },
      { term: 'invitation', def: 'A card that asks someone to come. It tells what, when and where.' },
      { term: 'note', def: 'A short message you leave for someone: Mum, I am at Mei’s house.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'dear', ask: 'On a card, where does the name of the person who wrote it go?',
        options: ['At the end, after Love or From', 'At the top, after Dear', 'In the middle, in the message'], answer: 0,
        why: 'The name at the end tells who the card is from. Dear and a name at the top tell who it is for.' },
      { type: 'fill', lesson: 'dear', ask: 'Which mark goes after the name at the top of a card?', template: 'Dear Aunty Mei{0}', bank: [',', '.', '?'], answers: [','],
        why: 'A comma goes after the name at the top of a card: Dear Aunty Mei,' },
      { type: 'order', lesson: 'dear', ask: 'Ben made a birthday card for Ravi. Tap the parts in order, from the top.',
        items: ['Dear Ravi,', 'Happy birthday. I hope you like the robot.', 'From,', 'Ben'],
        why: 'Who it is for goes at the top, then the message. “From,” and the name go at the end.' },
      { type: 'choice', lesson: 'thanks', ask: 'Grandpa gave Mei a bicycle. Which message is better for her thank you card?',
        options: ['Thank you for the bicycle. I ride it every day.', 'I can ride very fast. I am the best in my class.'], answer: 0,
        why: 'It thanks Grandpa, says what for, and says why Mei likes it. The other message is only about Mei.' },
      { type: 'choice', lesson: 'thanks', ask: 'Ali’s friend Ben has a broken arm. Which message fits a card for Ben?',
        options: ['Get well soon. I hope your arm feels better.', 'Happy birthday. I hope you have a fun day.', 'Thank you for the gift. I like it a lot.'], answer: 0,
        why: 'Ben is hurt, so kind words that wish him better fit his card.' },
      { type: 'choice', lesson: 'invite', fig: still([['to', 'Dear Ravi,'], ['what', 'Please come to my picnic.'], ['when', 'It is on Sunday at 10 o’clock.'], ['end', 'From,'], ['name', 'Lily']], { noun: 'invitation' }),
        ask: 'What is missing from Lily’s invitation to Ravi?', options: ['where the picnic is', 'when the picnic is', 'who it is from'], answer: 0,
        why: 'Lily did not say where the picnic is. Ravi will not know where to go.' },
      { type: 'choice', lesson: 'invite', ask: 'Which line of an invitation tells when the party is?',
        options: ['It is on Sunday at 4 o’clock.', 'It is at my house.', 'Please come to my party.'], answer: 0,
        why: 'Sunday at 4 o’clock is a day and a time, so it tells when.' },
      { type: 'widget', lesson: 'note', ask: 'Make Ravi’s note for Mum. One part does not belong.',
        widget: card([['to', 'Mum,'], ['where', 'I am at the park with Dad.'], ['when', 'We will be back at 6 o’clock.'], ['name', 'Ravi']], {
          style: 'note', extras: ['The park is very big.'],
          wrong: { 'The park is very big.': 'That is true, but does it help Mum know where Ravi is, or when he will be back?' } }),
        why: 'The note tells Mum where Ravi is and when he will be back, and it ends with his name.' },
    ],
    explain: [
      { q: 'Ben’s invitation to Ali only says, “Please come to my party.” What is missing? Tell me why it matters.',
        points: ['It does not say when the party is.', 'It does not say where the party is.', 'Ali needs to know when and where, or he cannot come.'],
        model: 'Ben did not say when or where the party is. Ali needs to know the day, the time and the place, or he will not know how to come.' },
      { q: 'Grandma gave Nas a storybook. Nas’s card says, “I like reading. I read every night.” How can she make it better? Tell me why.',
        points: ['She should say thank you, and what for: thank you for the storybook.', 'A thank you card is about the gift or the person who gave it, not only about you.', 'She can keep a line that says why she likes it.'],
        model: 'Nas should say thank you and what for: “Thank you for the storybook.” A thank you card is about Grandma’s gift, not only about Nas. Then she can say why she likes it: “I read it every night.”' },
    ],
    simulate: [
      { title: 'Card maker', intro: 'Choose a card. Tap the parts into place, then read it out loud.',
        widget: { type: 'crd-card', sets: [
          { name: 'Thank you', parts: [['to', 'Dear Grandma,'], ['msg', 'Thank you for the cake. It was very tasty.'], ['end', ['Love,', 'From,']], ['name', '{me}']], extras: ['I like cake.'] },
          { name: 'Get well', parts: [['to', 'Dear Ben,'], ['msg', 'Get well soon. I hope you feel better.'], ['end', ['Love,', 'From,']], ['name', '{me}']], extras: ['Happy birthday.'] },
          { name: 'Invitation', noun: 'invitation', parts: [['to', 'Dear Ali,'], ['what', 'Please come to my party.'], ['when', 'It is on Saturday at 2 o’clock.'], ['where', 'It is at my house.'], ['end', 'From,'], ['name', '{me}']] },
          { name: 'Note', style: 'note', parts: [['to', 'Mum,'], ['where', 'I am at the park with Dad.'], ['when', 'We will be home at 6 o’clock.'], ['name', '{me}']] },
        ] },
        prompts: ['Make the thank you card. Which part goes at the very top?', 'Make the invitation. Can you find what, when and where?', 'Make the note. How does a note start?'] },
      { title: 'Fix the card', intro: 'Each one has a part that is not right yet.',
        screens: [
          { type: 'widget', ask: 'Make Mei’s card for Grandpa. Two parts do not belong.',
            widget: card([['to', 'Dear Grandpa,'], ['msg', 'Get well soon. I miss our walks.'], ['end', 'Love,'], ['name', 'Mei']], {
              extras: ['Dear Grandpa', 'Love'], seed: 'p1',
              wrong: { 'Dear Grandpa': 'Look at the very end of “Dear Grandpa”. What goes after the name at the top?', Love: 'Look at the very end of “Love”. What goes after Love on a card?' } }),
            why: '“Dear Grandpa,” and “Love,” each need a comma.' },
          { type: 'fill', ask: 'Which mark goes after Love?', template: 'Love{0} Mei', bank: [',', '.', '?'], answers: [','],
            why: 'A comma goes after Love. Then the name comes after it.' },
          { type: 'choice', fig: still([['msg', 'Thank you for the crayons. I use them every day.'], ['end', 'Love,'], ['name', 'Ravi']]),
            ask: 'What is missing from Ravi’s card?', options: ['who it is for', 'who it is from', 'the message'], answer: 0,
            why: 'There is no Dear and a name at the top, so we do not know who the card is for.' },
          { type: 'choice', ask: 'Uncle Tan gave Lily a puzzle. Which message is better for her thank you card?',
            options: ['Thank you for the puzzle. I did it with Dad.', 'I am very clever. I can do any puzzle.'], answer: 0,
            why: 'It thanks Uncle Tan, says what for, and says what Lily did with it.' },
          { type: 'order', ask: 'Tap the parts of Ali’s note for Grandma in order, from the top.',
            items: ['Grandma,', 'I am at the field with Ravi.', 'I will be home at 6 o’clock.', 'Ali'],
            why: 'Who it is for, where Ali is, when he will be home, and then his name.' },
        ] },
      { title: 'What is missing?', intro: 'Read each one. What does the reader still need to know?',
        screens: [
          { type: 'choice', fig: still([['to', 'Dear Mei,'], ['what', 'Please come to my party.'], ['where', 'It is at my house.'], ['end', 'From,'], ['name', 'Lily']], { noun: 'invitation' }),
            ask: 'What is missing from Lily’s invitation?', options: ['when it is', 'where it is', 'who it is from'], answer: 0,
            why: 'There is no day and no time, so Mei will not know when to come.' },
          { type: 'choice', fig: still([['to', 'Dad,'], ['where', 'I am at the pool with Uncle Raj.'], ['when', 'I will be home at 4 o’clock.']], { style: 'note' }),
            ask: 'What is missing from this note?', options: ['who wrote it', 'where they are', 'when they will be home'], answer: 0,
            why: 'There is no name at the end, so Dad does not know who wrote it.' },
          { type: 'choice', fig: still([['to', 'Dear Ben,'], ['what', 'Please come to my picnic.'], ['when', 'It is on Sunday at 9 o’clock.'], ['end', 'From,'], ['name', 'Ravi']], { noun: 'invitation' }),
            ask: 'What is missing from Ravi’s invitation?', options: ['where it is', 'when it is', 'who it is from'], answer: 0,
            why: 'There is no place, so Ben will not know where to go.' },
          { type: 'choice', fig: still([['to', 'Grandma,'], ['where', 'I am at Ali’s house.'], ['name', 'Ben']], { style: 'note' }),
            ask: 'What is missing from Ben’s note?', options: ['when he will be back', 'where he is', 'who wrote it'], answer: 0,
            why: 'Ben did not say when he will be back, so Grandma may worry.' },
        ] },
    ],
  });
})();
