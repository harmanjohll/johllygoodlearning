/* =========================================================
   NasLearn: interactives for Primary 2 English
   build   tap word tiles into order to make a sentence
   mark    tap the words in a sentence that are a certain kind
   fix     tap words to give them capital letters; choose the end mark
   pic     a small drawn scene (figure)
   Each follows the contract in AUTHORING.md.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const PUNCT = /^[.?!,]$/;

  S.css('english', `
.wd{display:grid;gap:14px}
.wd-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:66px;padding:10px;border-bottom:2.5px solid var(--ink3);background:transparent}
.wd-line:empty::before{content:"Tap the words in order";color:var(--ink3);font-size:17px;padding:4px}
.wd-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:56px}
.wd-tile{appearance:none;font:400 22px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:44px;padding:0 14px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.wd-tile:active{transform:translateY(2px)}
.wd-tile.p{font-weight:700;font-size:28px;min-width:44px;padding:0 10px}
.wd-line .wd-tile{border-color:var(--subj);background:var(--soft)}
.wd-tile.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.wd-tile.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.wd-tile.ghost{visibility:hidden}
.mk-text{font-size:24px;line-height:2.1}
.mk-word{appearance:none;font:inherit;color:var(--ink);background:transparent;border:0;border-bottom:3px solid transparent;border-radius:6px;padding:2px 5px;margin:0 -1px;cursor:pointer;touch-action:manipulation}
.mk-word:hover{background:var(--bg2)}
.mk-word[aria-pressed=true]{background:var(--soft);border-bottom-color:var(--subj);box-shadow:inset 0 0 0 1.5px var(--subj)}
.mk-word.right{background:color-mix(in srgb,var(--ok) 16%,transparent);border-bottom-color:var(--ok);box-shadow:none}
.mk-word.wrong{background:color-mix(in srgb,var(--shu) 12%,transparent);border-bottom-color:var(--shu);box-shadow:none}
.mk-word.miss{border-bottom:3px dashed var(--ok)}
.mk-p{margin-left:-4px}
.fx-text{font-size:26px;line-height:2.2}
.fx-end{appearance:none;display:inline-grid;place-items:center;vertical-align:middle;min-width:48px;height:48px;margin-left:4px;border:1.5px dashed var(--subj);border-radius:10px;background:var(--paper);font:700 30px var(--text);color:var(--ink);cursor:pointer}
.fx-end.set{border-style:solid}
.fx-end.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.fx-end.wrong{border-color:var(--shu)}
.fx-help{font-size:15.5px;color:var(--ink2)}
.sx{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
.sx-part{display:grid;gap:4px;justify-items:center;padding:10px 14px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.sx-part small{font-size:14px;font-weight:700;color:var(--ink3)}
.sx-part b{font:400 24px var(--text)}
.sx-part.a{border-color:var(--subj);background:var(--soft)}
.sx-line{font-size:30px;text-align:center;line-height:1.5}
.sx-line .hl{color:var(--subj);font-weight:700;padding:0 3px;border-bottom:3px solid var(--subj)}
.sx-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sx-chips span{font:700 20px var(--text);padding:8px 14px;border-radius:999px;background:var(--soft);border:1.5px solid var(--subj)}
.sx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.sx-grid div{padding:10px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2);display:grid;gap:2px}
.sx-grid b{font-size:22px;color:var(--subj)}
.sx-grid span{font-size:15.5px;color:var(--ink2);line-height:1.35}
.pic-svg{width:100%;height:auto;max-width:420px;margin:0 auto}
.pic-svg .ink{fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .fill{fill:var(--soft);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .dye{fill:var(--subj);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .kin{fill:var(--kin)}
.pic-svg .shu{fill:var(--shu)}
.pic-svg .paper{fill:var(--paper);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .ground{stroke:var(--line2);stroke-width:2.4;stroke-linecap:round}
.pic-svg .soft{fill:var(--bg2)}
.pic-svg .dot{fill:var(--ink2)}
`);

  /* ---------- build: word tiles into a sentence ----------
     cfg: words (in the right order, end mark included), extra (tiles that do not belong),
          alts (other right orders), wrong { tile: 'why it does not belong' }, hint */
  S.widget('build', (host, cfg, ctx) => {
    const tiles = cfg.words.concat(cfg.extra || []);
    const order = S.shuffled(tiles, tiles.join(' ') + (cfg.seed || ''));
    const placed = [];
    const w = el('div', 'wd');
    w.innerHTML = '<div class="wd-line" aria-label="Your sentence"></div><div class="wd-bank" aria-label="Words to use"></div>';
    host.appendChild(w);
    const line = w.querySelector('.wd-line'), bank = w.querySelector('.wd-bank');
    order.forEach(([t, i]) => { const b = el('button', `wd-tile${PUNCT.test(t) ? ' p' : ''}`, esc(t)); b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-label', PUNCT.test(t) ? ({ '.': 'full stop', '?': 'question mark', '!': 'exclamation mark', ',': 'comma' })[t] : t); bank.appendChild(b); });
    const ghostOf = (i) => bank.querySelector(`[data-i="${i}"]`);
    function paint() {
      line.innerHTML = '';
      placed.forEach((i) => { const b = el('button', `wd-tile${PUNCT.test(tiles[i]) ? ' p' : ''}`, esc(tiles[i])); b.type = 'button'; b.dataset.i = i; b.dataset.in = '1'; line.appendChild(b); });
      [...bank.children].forEach((b) => b.classList.toggle('ghost', placed.includes(+b.dataset.i)));
    }
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.wd-tile'); if (!b) return;
      const i = +b.dataset.i;
      if (b.dataset.in) placed.splice(placed.indexOf(i), 1);
      else if (!placed.includes(i)) { placed.push(i); if (S.pref('readAloud', false) && !PUNCT.test(tiles[i])) S.speak(tiles[i]); }
      S.sfx('tap'); paint(); ctx.changed();
    });
    void ghostOf;
    paint();
    const got = () => placed.map((i) => tiles[i]);
    const same = (a, b) => a.length === b.length && a.every((x, k) => x === b[k]);
    return {
      speak: () => (S.lang === 'ms' ? '' : 'The words are: ') + tiles.filter((t) => !PUNCT.test(t)).join(', '),
      ready: () => placed.length >= 2,
      check() {
        const g = got();
        const ok = [cfg.words].concat(cfg.alts || []).some((r) => same(g, r));
        const lineTiles = [...line.children];
        if (ok) { lineTiles.forEach((b) => b.classList.add('right')); return { ok }; }
        const extra = g.find((t, k) => (cfg.extra || []).includes(t) && !cfg.words.includes(t));
        const end = cfg.words[cfg.words.length - 1];
        let msg;
        if (extra) { msg = (cfg.wrong && cfg.wrong[extra]) || `“${extra}” does not belong in this sentence.`; lineTiles.forEach((b) => { if (tiles[+b.dataset.i] === extra) b.classList.add('wrong'); }); }
        else if (g.length && g[0] !== cfg.words[0] && g[0].toLowerCase() === cfg.words[0].toLowerCase()) msg = 'A sentence starts with a capital letter. Which tile has one?';
        else if (g.length < cfg.words.length) msg = (cfg.extra && cfg.extra.length) ? 'Some words you need are still waiting below.' : 'Some words are still waiting below. Every word belongs.';
        else if (PUNCT.test(end) && g[g.length - 1] !== end) msg = 'Look at the end. Which mark goes last?';
        else msg = cfg.hint || 'The right words, in a different order. Who is it about? Start there.';
        return { ok: false, msg };
      },
      retry() { [...line.children].forEach((b) => b.classList.remove('wrong')); const ex = (cfg.extra || []); for (let k = placed.length - 1; k >= 0; k--) if (ex.includes(tiles[placed[k]]) && !cfg.words.includes(tiles[placed[k]])) placed.splice(k, 1); paint(); },
      reveal() { placed.length = 0; cfg.words.forEach((t) => { const i = tiles.findIndex((x, k) => x === t && !placed.includes(k)); placed.push(i); }); paint(); [...line.children].forEach((b) => b.classList.add('right')); },
    };
  });

  /* ---------- mark: tap the words of one kind ----------
     cfg: text, answers (indices of words, counting from 0), what ('naming word'), whats (plural),
          notes { word: 'why not' } */
  S.widget('mark', (host, cfg, ctx) => {
    const toks = cfg.text.split(/\s+/).map((t) => { const m = t.match(/^(.*?)([.,?!]*)$/); return { w: m[1], p: m[2] }; });
    const want = new Set(cfg.answers);
    const sel = new Set();
    const w = el('div', 'mk-text');
    w.innerHTML = toks.map((t, i) => `<button type="button" class="mk-word" data-i="${i}" aria-pressed="false">${esc(t.w)}</button>${t.p ? `<span class="mk-p">${esc(t.p)}</span>` : ''}`).join(' ');
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.mk-word')];
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.mk-word'); if (!b) return;
      const i = +b.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i);
      b.setAttribute('aria-pressed', String(sel.has(i))); b.classList.remove('wrong', 'right');
      S.sfx('tap'); ctx.changed();
    });
    const what = cfg.what || 'word', whats = cfg.whats || what + 's';
    return {
      speak: () => cfg.text,
      ready: () => sel.size > 0,
      check() {
        const extra = [...sel].filter((i) => !want.has(i)), missing = [...want].filter((i) => !sel.has(i));
        if (!extra.length && !missing.length) { btns.forEach((b, i) => b.classList.toggle('right', want.has(i))); return { ok: true }; }
        extra.forEach((i) => btns[i].classList.add('wrong'));
        if (extra.length) { const t = toks[extra[0]].w; return { ok: false, msg: (cfg.notes && (cfg.notes[t] || cfg.notes[t.toLowerCase()])) || `“${t}” is not a ${what}.` }; }
        return { ok: false, msg: `There ${missing.length === 1 ? 'is' : 'are'} ${missing.length} more ${missing.length === 1 ? what : whats} to find.` };
      },
      retry() { btns.forEach((b, i) => { if (b.classList.contains('wrong')) { sel.delete(i); b.setAttribute('aria-pressed', 'false'); } b.classList.remove('wrong'); }); },
      reveal() { sel.clear(); want.forEach((i) => sel.add(i)); btns.forEach((b, i) => { b.setAttribute('aria-pressed', 'false'); b.classList.remove('wrong'); b.classList.toggle('right', want.has(i)); }); },
    };
  });

  /* ---------- fix: capitals and the end mark ----------
     cfg: text (as shown, usually all small letters), caps (indices that must start with a capital),
          end ('.' | '?' | '!'), why { index: 'reason this word needs a capital' } */
  S.widget('fix', (host, cfg, ctx) => {
    const words = cfg.text.split(/\s+/);
    const isCap = words.map((x) => /^[A-Z]/.test(x));
    const want = words.map((_, i) => (cfg.caps || []).includes(i));
    let end = '';
    const ENDS = ['', '.', '?', '!'];
    const w = el('div', 'wd');
    w.innerHTML = `<div class="fx-text"></div><div class="fx-help">Tap a word to give it a capital letter. Tap the box at the end to choose the mark.</div>`;
    host.appendChild(w);
    const txt = w.querySelector('.fx-text');
    const show = (i) => (isCap[i] ? words[i][0].toUpperCase() + words[i].slice(1) : words[i][0].toLowerCase() + words[i].slice(1));
    function paint(marks) {
      txt.innerHTML = words.map((_, i) => `<button type="button" class="mk-word ${marks ? marks[i] || '' : ''}" data-i="${i}" aria-label="${esc(show(i))}${isCap[i] ? ', has a capital' : ''}">${esc(show(i))}</button>`).join(' ')
        + `<button type="button" class="fx-end ${end ? 'set' : ''} ${marks ? marks.end || '' : ''}" data-end aria-label="End mark: ${end ? ({ '.': 'full stop', '?': 'question mark', '!': 'exclamation mark' })[end] : 'none yet'}">${end || ' '}</button>`;
    }
    let touched = false;
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-i]');
      if (b) { const i = +b.dataset.i; isCap[i] = !isCap[i]; touched = true; S.sfx('tap'); paint(); ctx.changed(); return; }
      if (ev.target.closest('[data-end]')) { end = ENDS[(ENDS.indexOf(end) + 1) % ENDS.length]; touched = true; S.sfx('tap'); paint(); ctx.changed(); }
    });
    paint();
    return {
      speak: () => cfg.text,
      ready: () => touched,
      check() {
        const marks = words.map((_, i) => (isCap[i] === want[i] ? '' : 'wrong'));
        const endOk = end === cfg.end;
        marks.end = endOk ? 'right' : 'wrong';
        const bad = marks.findIndex((m) => m === 'wrong');
        if (bad === -1 && endOk) { paint(words.map((_, i) => (want[i] ? 'right' : ''))); txt.querySelector('[data-end]').classList.add('right'); return { ok: true }; }
        paint(marks);
        let msg;
        if (bad !== -1) {
          const wd = words[bad].toLowerCase();
          if (want[bad] && bad === 0) msg = 'A sentence starts with a capital letter.';
          else if (want[bad] && wd === 'i') msg = 'When you write about yourself, “I” is always a capital letter.';
          else if (want[bad]) msg = (cfg.why && cfg.why[bad]) || `“${words[bad]}” is a name. Names start with a capital letter.`;
          else msg = `“${show(bad)}” does not need a capital letter here.`;
        } else if (!end) msg = 'How does this sentence end? Tap the box at the end.';
        else if (cfg.end === '?') msg = 'This sentence asks something. Which mark ends an asking sentence?';
        else if (cfg.end === '!') msg = 'This sentence shows a strong feeling. Which mark shows that?';
        else msg = 'This sentence tells us something. Which mark ends a telling sentence?';
        return { ok: false, msg };
      },
      retry() { paint(); },
      reveal() { touched = true; want.forEach((v, i) => { isCap[i] = v; }); end = cfg.end; paint(words.map((_, i) => (want[i] ? 'right' : ''))); txt.querySelector('[data-end]').classList.add('right'); },
    };
  });

  /* ---------- pic: small drawn scenes ---------- */
  const G = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const PERSON = (x, y, s, opts) => {
    const k = s || 1, o = opts || {};
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <circle class="paper" cx="0" cy="-62" r="13"/>
      ${o.hair === 'long' ? '<path class="dye" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>' : '<path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>'}
      <circle class="dot" cx="-4.5" cy="-62" r="1.6"/><circle class="dot" cx="4.5" cy="-62" r="1.6"/>
      <path class="ink" d="M-4 -56q4 3 8 0"/>
      <path class="fill" d="M-12 -46h24l4 30h-32z"/>
      <path class="ink" d="${o.run ? 'M-12 -42l-14 -12M12 -42l12 20M-7 -16l-14 12M7 -16l12 16' : `M-12 -42l-12 ${o.armUp ? -22 : 18}M12 -42l12 ${o.armUp2 ? -22 : 18}M-7 -16l-4 16M7 -16l4 16`}"/>
    </g>`;
  };
  const SCENES = {
    dog: `<circle class="kin" cx="290" cy="38" r="18"/>${G}
      <g transform="translate(150 0)"><path class="dye" d="M10 118c0-12 14-18 40-18h22c10 0 16 6 16 14v10c0 8-6 12-14 12H24c-8 0-14-6-14-18z"/>
      <path class="dye" d="M76 104c0-14 8-22 20-22 8 0 14 6 14 14s-6 12-12 14z"/><circle class="dot" cx="100" cy="94" r="2.2"/><path class="dye" d="M88 84l-6-12 12 6z"/>
      <path class="ink" d="M24 136l-14 22M40 136l6 22M66 136l-8 22M80 136l14 20M12 112c-10-4-16-14-12-22"/></g>
      <path class="ink" d="M40 150c10-4 20-4 30 0M60 140c8-3 16-3 24 0" opacity=".6"/>`,
    cake: `${G}<rect class="soft" x="40" y="146" width="260" height="14" rx="3"/>
      <path class="fill" d="M90 146v-40h160v40z"/><path class="dye" d="M90 106c20 14 40-10 53 4s27-10 40 2 26-10 40 0 14 8 27-6v-6H90z"/>
      <path class="fill" d="M110 106v-28h120v28z"/>
      ${[130, 170, 210].map((x) => `<rect class="paper" x="${x - 4}" y="56" width="8" height="22" rx="2"/><path class="kin" d="M${x} 38c6 7 6 13 0 16-6-3-6-9 0-16z"/>`).join('')}`,
    rain: `${G}<path class="soft" d="M60 40c0-14 14-22 28-18 6-12 26-14 36-2 16-4 30 8 26 22H60z"/>
      ${[[70, 70], [100, 92], [130, 66], [210, 60], [250, 84], [290, 64], [230, 112], [80, 118], [300, 118]].map(([x, y]) => `<path class="ink" d="M${x} ${y}l-4 10"/>`).join('')}
      <path class="dye" d="M120 88a50 34 0 0 1 100 0q-12-8-25 0q-12-8-25 0q-12-8-25 0q-12-8-25 0z"/><path class="ink" d="M170 88v52q0 8 8 8"/>
      ${PERSON(170, 160, 1, { armUp: true })}`,
    cat: `${G}<rect class="dye" x="110" y="150" width="130" height="10" rx="3"/>
      <path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/>
      <path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/>
      <path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/>`,
    kite: `${G}<circle class="kin" cx="60" cy="40" r="16"/>
      <path class="dye" d="M240 20l34 30-34 40-34-40z"/><path class="ink" d="M240 20v70M206 50h68"/>
      <path class="ink" d="M240 90c-8 14 6 20-2 32" /><path class="ink" d="M240 90C200 120 160 110 130 106"/>
      ${PERSON(120, 160, 1, { armUp2: true, hair: 'long' })}`,
    ball: `${G}<rect class="paper" x="180" y="122" width="120" height="12" rx="3"/><path class="ink" d="M190 134v26M290 134v26"/>
      <circle class="dye" cx="250" cy="150" r="10"/>
      ${PERSON(110, 160, 1)}<path class="ink" d="M140 70q12-14 22 0" opacity=".7"/><text x="146" y="64" style="font:700 22px var(--text);fill:var(--shu)">?</text>`,
    shop: `${G}<rect class="fill" x="70" y="60" width="200" height="100"/><path class="dye" d="M60 60h220l-12-26H72z"/>
      <rect class="paper" x="150" y="100" width="40" height="60"/><rect class="paper" x="90" y="84" width="40" height="30"/><rect class="paper" x="210" y="84" width="40" height="30"/>
      <circle class="kin" cx="104" cy="100" r="6"/><circle class="shu" cx="118" cy="102" r="6"/><circle class="kin" cx="230" cy="100" r="6"/>`,
    park: `${G}<rect class="fill" x="52" y="96" width="14" height="64" rx="2"/><circle class="dye" cx="59" cy="78" r="34"/>
      <path class="ink" d="M118 44q8-9 16 0q8-9 16 0M168 30q6-7 12 0q6-7 12 0"/>
      ${PERSON(200, 160, 1, { run: true, hair: 'long' })}<circle class="kin" cx="272" cy="150" r="10"/><path class="ink" d="M246 146h-14M250 138h-10" opacity=".6"/>`,
    swim: `<rect class="soft" x="10" y="100" width="320" height="60" rx="6"/><path class="ink" d="M20 112q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".7"/>
      <circle class="paper" cx="170" cy="96" r="13"/><path class="dye" d="M158 92c2-9 8-12 12-12s10 3 12 12c-4-3-8-4-12-4s-8 1-12 4z"/><path class="ink" d="M150 110l-18-24M190 110l18-24"/><circle class="kin" cx="282" cy="38" r="16"/>`,
  };
  /** scene(name, svg): add a drawn scene for the pic widget. Use the classes ground, ink, fill, dye, soft,
      paper, dot, kin and shu so both themes work. S.PERSON(x, y, scale, { armUp, armUp2, run, hair }) draws a child. */
  S.scene = (name, svgText) => { SCENES[name] = svgText; };
  S.PERSON = PERSON;
  S.widget('pic', (host, cfg) => {
    const box = el('div', 'nw');
    box.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'A picture')}">${SCENES[cfg.scene] || ''}</svg>`;
    host.appendChild(box);
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  S.SCENES = Object.keys(SCENES);
})();
