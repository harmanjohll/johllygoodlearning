/* NasLearn · Malay · Kata hubung (Primary 2 tatabahasa)
   Joining words: dan adds one more thing (Ali makan nasi dan ayam); atau
   gives a choice, and we pick one (Kamu mahu teh atau kopi?); tetapi joins
   two things that are different or opposite (Ali rajin tetapi adiknya
   malas); kerana gives the reason, and the reason comes after it (Siti
   menangis kerana dia jatuh). Joining two short sentences into one: the
   full stop in the middle goes and the joining word sits between them.
   The mistakes it targets: dan where the two ideas differ, atau in a
   telling sentence where both things are true, and kerana with the result
   after it. Kemudian and lalu are left out.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic scenes (prefix hbg): Ali at a meal, a drinks stall, a fruit shop,
   a hardworking boy and a sleeping sister, tall and short, Siti fallen,
   a hot day, bedtime, rain, a window.
   Topic widget: hbg-sambung joins two sentence cards with a joining word
   chip, with a Tukar button to swap their order. In a lesson it marks
   itself (want); in Play it is free and says whether each sentence makes
   sense. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const parts = (list) => box(`<div class="sx">${list.map(([lab, txt, on]) => `<div class="sx-part ${on ? 'a' : ''}"><small>${lab}</small><b>${txt}</b></div>`).join('')}</div>`);
  /** Two sentences above, the joined sentence below. */
  const joinFig = (a, b, out) => box(`<div class="hbg-jf"><div class="hbg-jf-two"><span>${a}</span><span>${b}</span></div><div class="hbg-jf-arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3v13M5 11l5 5 5-5"/></svg></div><div class="hbg-jf-one">${out}</div></div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  /** A note for every word in a mark sentence that is not the answer. */
  const notes = (words, msg) => Object.fromEntries(words.map((w) => [w, msg]));

  S.css('b-hubung', `
.pic-svg .hbg-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .hbg-lab{font:700 13px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hbg-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .hbg-z{font:700 16px var(--text);fill:var(--ink3)}
.pic-svg .hbg-tear{fill:var(--subj)}
.pic-svg .hbg-mud{fill:var(--ink3)}
.pic-svg .hbg-rain{stroke:var(--ink3);stroke-width:2;stroke-linecap:round}
.pic-svg .hbg-div{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:3 4}
.hbg-jf{display:grid;gap:8px;justify-items:center;width:100%}
.hbg-jf-two{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.hbg-jf-two span{font-size:20px;line-height:1.3;padding:8px 12px;border:1.5px solid var(--line2);border-radius:10px;background:var(--bg2)}
.hbg-jf-arrow{color:var(--ink3);width:26px;height:26px}
.hbg-jf-arrow svg{width:100%;height:100%}
.hbg-jf-one{font-size:23px;line-height:1.45;text-align:center;padding:10px 14px;border:1.5px solid var(--subj);border-radius:12px;background:var(--soft)}
.hbg-jf .hl,.hbg-w{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj);padding:0 2px}
.hbg{display:grid;gap:14px;width:100%}
.hbg-sets{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.hbg-set{appearance:none;font:700 17px var(--text);color:var(--ink2);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:46px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.hbg-set[aria-pressed=true]{color:var(--subj);border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.hbg-pair{display:grid;gap:8px;justify-items:center}
.hbg-card{display:flex;align-items:center;gap:10px;width:100%;padding:10px 14px;border:1.5px solid var(--line2);border-radius:var(--radius);background:var(--bg2);font-size:21px;line-height:1.3}
.hbg-n{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--paper);color:var(--ink2);font:700 15px var(--text)}
.hbg-swap{appearance:none;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 18px;border:1.5px solid var(--subj);border-radius:999px;background:var(--paper);color:var(--subj);font:700 17px var(--text);cursor:pointer;touch-action:manipulation}
.hbg-swap svg{width:20px;height:20px;flex:none}
.hbg-plus{font:700 22px var(--text);color:var(--ink3);line-height:1}
.hbg-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.hbg-chip{appearance:none;font:400 21px/1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:64px;padding:0 16px;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.hbg-chip:active{transform:translateY(2px)}
.hbg-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj);font-weight:700}
.hbg-out{display:grid;gap:6px;padding:12px 14px;border:1.5px dashed var(--line2);border-radius:var(--radius);background:var(--paper)}
.hbg-out.full{border-style:solid;border-color:var(--subj)}
.hbg-out.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 10%,var(--paper))}
.hbg-out.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 7%,var(--paper))}
.hbg-lab{font:700 14px var(--text);color:var(--ink3)}
.hbg-new{font-size:23px;line-height:1.45}
.hbg-gap{display:inline-block;vertical-align:middle;width:64px;height:30px;border:2px dashed var(--subj);border-radius:8px}
.hbg-fit{justify-self:start;font:700 15px var(--text);padding:3px 10px;border-radius:999px;border:1.5px solid currentColor}
.hbg-fit.f2{color:var(--ok)}
.hbg-fit.f1{color:var(--ink2)}
.hbg-fit.f0{color:var(--shu)}
.hbg-note{min-height:1.5em;font-size:17px;line-height:1.4;color:var(--ink2);text-align:center}
.hbg.lock .hbg-words,.hbg.lock .hbg-swap,.hbg.lock .hbg-sets{opacity:.6}
.hbg.lock button{pointer-events:none}
@media (prefers-reduced-motion: reduce){.hbg-chip{transition:none}}
`);

  /* ---------- hbg-sambung: join two sentences ----------
     cfg: a, b: { solo: 'Hari hujan.', first: 'Hari hujan', next: 'hari hujan' }
            solo is the sentence on its own; first is how it starts a joined
            sentence; next is how it reads after the joining word.
          words: the chips (default dan, atau, tetapi, kerana)
          swap: true to show the Tukar button (swap the order)
          want: { w: 'kerana', order: 'ab' | 'ba' | 'any' }: in a lesson, the
            answer. 'ba' means b must come first.
          wrong: { word: msg, 'word~': msg when b is first }
          sets: [{ name, a, b, says }] for Play (free): says { word | 'word~':
            [fit 2|1|0, ms, en] } is shown as soon as a word is chosen. */
  const SWAP_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v13M2.5 12.5L6 16l3.5-3.5M14 17V4M10.5 7.5L14 4l3.5 3.5"/></svg>';
  const FIT = [['Tidak masuk akal.', 'This does not make sense.', '× Tidak masuk akal'], ['Kurang sesuai.', 'This is not the best fit.', 'Kurang sesuai'], ['Masuk akal.', 'This makes sense.', '✓ Masuk akal']];
  S.widget('hbg-sambung', (host, cfg, ctx) => {
    const free = !cfg.want;
    const sets = cfg.sets || [cfg];
    const WORDS = cfg.words || ['dan', 'atau', 'tetapi', 'kerana'];
    const canSwap = free || !!cfg.swap;
    let si = 0, w = null, sw = false;
    const root = el('div', 'hbg');
    root.innerHTML = `${sets.length > 1 ? `<div class="hbg-sets" role="group" aria-label="Pilih dua ayat">${sets.map((s, i) => `<button type="button" class="hbg-set" data-s="${i}" aria-pressed="false">${esc(s.name)}</button>`).join('')}</div>` : ''}
      <div class="hbg-pair"><div class="hbg-card"><span class="hbg-n">1</span><span class="hbg-t"></span></div>${canSwap ? `<button type="button" class="hbg-swap" data-swap aria-label="Tukar susunan ayat">${SWAP_SVG}<span>Tukar</span></button>` : '<div class="hbg-plus" aria-hidden="true">+</div>'}<div class="hbg-card"><span class="hbg-n">2</span><span class="hbg-t"></span></div></div>
      <div class="hbg-words" role="group" aria-label="Kata hubung">${WORDS.map((x) => `<button type="button" class="hbg-chip" data-w="${x}" aria-pressed="false">${x}</button>`).join('')}</div>
      <div class="hbg-out"><span class="hbg-lab">Ayat yang disambung</span><p class="hbg-new"></p>${free ? '<span class="hbg-fit" hidden></span>' : ''}</div>
      <div class="hbg-note" aria-live="polite"></div>`;
    host.appendChild(root);
    const cards = [...root.querySelectorAll('.hbg-t')], chips = [...root.querySelectorAll('.hbg-chip')], setBtns = [...root.querySelectorAll('.hbg-set')];
    const out = root.querySelector('.hbg-out'), neu = root.querySelector('.hbg-new'), fit = root.querySelector('.hbg-fit'), note = root.querySelector('.hbg-note');
    const order = () => { const s = sets[si]; return sw ? [s.b, s.a] : [s.a, s.b]; };
    const key = () => w + (sw ? '~' : '');
    const says = () => { const s = sets[si].says || {}; return s[key()] || s[w] || null; };
    const plain = () => { const [x, y] = order(); return `${x.first} ${w || '…'} ${y.next}${sets[si].end || '.'}`; };
    const tell = (ms, en) => { note.innerHTML = g(ms, en); };
    function paint() {
      const [x, y] = order();
      cards[0].textContent = x.solo; cards[1].textContent = y.solo;
      neu.innerHTML = `${esc(x.first)} ${w ? `<span class="hbg-w">${esc(w)}</span>` : '<span class="hbg-gap" role="img" aria-label="tempat kosong"></span>'} ${esc(y.next)}${esc(sets[si].end || '.')}`;
      out.classList.toggle('full', !!w);
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.w === w)));
      setBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === si)));
      if (fit) {
        const s = w && says();
        fit.hidden = !s;
        if (s) { fit.className = `hbg-fit f${s[0]}`; fit.textContent = FIT[s[0]][2]; }
      }
    }
    function freeNote() {
      const s = w && says();
      if (s) tell(`${FIT[s[0]][0]} ${s[1]}`, `${FIT[s[0]][1]} ${s[2]}`);
      else tell('Pilih kata hubung untuk menyambung dua ayat.', 'Choose a joining word to join the two sentences.');
    }
    root.addEventListener('click', (ev) => {
      const sb = ev.target.closest('.hbg-set'), chip = ev.target.closest('.hbg-chip'), swp = ev.target.closest('[data-swap]');
      if (sb) {
        si = +sb.dataset.s; w = null; sw = false;
        tell(`Dua ayat lain: ${sets[si].name}. Pilih kata hubung.`, 'Two new sentences. Choose a joining word.');
      } else if (chip) {
        w = chip.dataset.w;
        if (free) freeNote(); else tell(`Kamu memilih ${w}. Baca ayat itu.`, `You chose ${w}. Read the sentence.`);
      } else if (swp) {
        sw = !sw;
        if (free && w) freeNote();
        else if (w) tell('Susunan ayat bertukar. Baca ayat itu sekali lagi.', 'The order changed. Read the sentence again.');
        else tell('Susunan ayat bertukar. Sekarang pilih kata hubung.', 'The order changed. Now choose a joining word.');
      } else return;
      out.classList.remove('right', 'wrong');
      S.sfx('tap'); paint(); if (ctx.changed) ctx.changed();
      if (w && S.pref('readAloud', false)) S.speak(plain());
    });
    // Enter on a chip or a button acts on that button, not on the lesson's Check button.
    root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    paint();
    if (free) freeNote();
    else if (canSwap) tell('Pilih kata hubung. Tekan Tukar untuk menukar susunan ayat.', 'Choose a joining word. Tap Tukar to swap the order.');
    else tell('Pilih kata hubung.', 'Choose a joining word.');
    return {
      speak: () => { const [x, y] = order(); return `Ayat 1: ${x.solo} Ayat 2: ${y.solo} Kata hubung: ${WORDS.join(', ')}.${w ? ' Ayat yang disambung: ' + plain() : ''}`; },
      ready: () => free || w != null,
      check() {
        if (free) return { ok: true };
        const want = cfg.want;
        const ok = w === want.w && (!want.order || want.order === 'any' || (want.order === 'ba') === sw);
        out.classList.add(ok ? 'right' : 'wrong');
        if (ok) return { ok: true };
        const m = cfg.wrong && (cfg.wrong[key()] || cfg.wrong[w]);
        return { ok: false, msg: m || g('Baca ayat itu sekali lagi. Adakah ayat itu masuk akal?', 'Read the sentence again. Does it make sense?') };
      },
      retry() {
        out.classList.remove('wrong');
        if (canSwap) tell('Cuba lagi. Tukar kata hubung, atau tukar susunan ayat.', 'Try again. Change the joining word, or swap the order.');
        else tell('Cuba kata hubung yang lain.', 'Try another joining word.');
      },
      reveal() {
        if (free) return;
        w = cfg.want.w; sw = cfg.want.order === 'ba';
        paint(); out.classList.remove('wrong'); out.classList.add('right');
        tell('Inilah ayat yang betul.', 'Here is the right sentence.');
      },
      lock(on) { root.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- scenes ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const kid = (x, o) => P(x, FLOOR, (o && o.k) || 0.95, o || {});
  const nm = (x, t) => `<text class="hbg-name" x="${x}" y="168">${t}</text>`;
  const lab = (x, y, t) => `<text class="hbg-lab" x="${x}" y="${y}">${t}</text>`;
  const mirror = (x, svg) => `<g transform="matrix(-1 0 0 1 ${2 * x} 0)">${svg}</g>`;
  /** A speech bubble along the top, with its tail on the head of the person at x (scale k). */
  function bub(x, k, txt) {
    const w = Math.max(64, Math.round(txt.length * 8.4 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 8, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FLOOR - 84 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="hbg-say" x="${cx}" y="${y + 22}">${txt}</text>`;
  }
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 9}"/><circle class="ink" cx="${x}" cy="${y}" r="${r || 9}"/>`;
  const table = (x1, x2, y) => `<rect class="fill" x="${x1}" y="${y}" width="${x2 - x1}" height="9" rx="2"/><path class="ink" d="M${x1 + 12} ${y + 9}V${FLOOR}M${x2 - 12} ${y + 9}V${FLOOR}"/>`;
  const sun = (cx, cy) => `<circle class="kin" cx="${cx}" cy="${cy}" r="17"/><path class="ink" d="M${cx} ${cy - 29}v6M${cx} ${cy + 23}v6M${cx - 29} ${cy}h6M${cx + 23} ${cy}h6M${cx - 21} ${cy - 21}l4 4M${cx + 17} ${cy + 17}l4 4M${cx + 21} ${cy - 21}l-4 4M${cx - 17} ${cy + 17}l-4 4"/>`;
  const cloud = (x, y, k) => `<path class="soft" transform="translate(${x} ${y}) scale(${k || 1})" d="M0 22c0-14 14-22 28-18 6-12 26-14 36-2 16-4 30 8 26 20z"/>`;
  const rain = (pts) => pts.map(([x, y]) => `<path class="hbg-rain" d="M${x} ${y}l-4 10"/>`).join('');
  const tear = (x, y) => `<path class="hbg-tear" d="M${x} ${y}q-3 6 0 8q3-2 0-8z"/>`;
  const apple = (x, y) => { const d = `M${x} ${y - 20}c-5-5-15-3-15 6 0 9 7 14 15 14s15-5 15-14c0-9-10-11-15-6z`; return `<path class="shu" d="${d}"/><path class="ink" d="${d}M${x} ${y - 20}q1-6 5-8"/>`; };
  const orange = (x, y) => `<circle class="kin" cx="${x}" cy="${y - 13}" r="13"/><circle class="ink" cx="${x}" cy="${y - 13}" r="13"/><path class="fill" d="M${x} ${y - 26}c3-5 9-5 11-3-3 4-7 5-11 3z"/>`;
  const cup = (x, liq) => `<path class="ink" d="M${x - 4} 72q-4-6 0-12M${x + 4} 72q-4-6 0-12" opacity=".5"/><path class="ink" d="M${x + 12} 84c8 0 8 12-1 12"/><path class="paper" d="M${x - 13} 78h26l-3 26h-20z"/><path class="${liq}" d="M${x - 12} 82h24l-.6 5h-22.8z"/>`;
  const drumstick = (x, y) => `<g transform="translate(${x} ${y}) rotate(-35)"><rect class="paper" x="10" y="-3" width="20" height="6" rx="3"/><circle class="paper" cx="31" cy="-4" r="4"/><circle class="paper" cx="31" cy="4" r="4"/><ellipse class="kin" cx="0" cy="0" rx="15" ry="11"/><ellipse class="ink" cx="0" cy="0" rx="15" ry="11"/></g>`;

  S.scene('hbg-makan', GR + kid(78) + table(118, 318, 110)
    + '<ellipse class="paper" cx="218" cy="106" rx="64" ry="9"/>'
    + '<path class="paper" d="M170 104c3-22 45-22 48 0z"/><path class="ink" d="M184 92l3 1M198 89l3 1M202 97l3 1M190 98l3 1" style="stroke-width:1.6" opacity=".6"/>'
    + drumstick(244, 96) + lab(194, 136, 'nasi') + lab(252, 136, 'ayam') + nm(78, 'Ali'));
  S.scene('hbg-bola', GR + kid(100, { run: true }) + mirror(240, kid(240, { run: true, hair: 'long' })) + ball(170, 141)
    + nm(100, 'Ali') + nm(240, 'Siti'));
  const minum = (t) => GR + kid(82) + P(290, FLOOR, 1.1, { hair: 'long' })
    + '<rect class="fill" x="160" y="104" width="170" height="46"/>' + cup(196, 'kin') + cup(240, 'dot')
    + lab(196, 130, 'teh') + lab(240, 130, 'kopi') + bub(290, 1.1, t) + nm(82, 'Ali') + nm(290, 'Mak Cik');
  S.scene('hbg-minum', minum('Kamu mahu teh atau kopi?'));
  S.scene('hbg-minum-q', minum('…'));
  S.scene('hbg-buah', GR + kid(66, { hair: 'long' }) + table(124, 236, 114) + apple(158, 114) + orange(202, 114)
    + lab(158, 138, 'epal') + lab(202, 138, 'oren') + P(286, FLOOR, 1.1, { hair: 'long', armUp: true }) + bub(286, 1.1, '…') + nm(66, 'Siti') + nm(286, 'Emak'));
  S.scene('hbg-rajin', GR + kid(64) + '<rect class="fill" x="88" y="108" width="74" height="8" rx="2"/><path class="ink" d="M98 116V150M152 116V150"/>'
    + '<path class="paper" d="M100 106c6-7 14-7 20-2c6-5 14-5 20 2z"/><path class="ink" d="M120 104v3"/>'
    + '<line class="hbg-div" x1="182" y1="18" x2="182" y2="160"/>'
    + '<rect class="dye" x="196" y="142" width="128" height="8" rx="3"/>'
    + '<rect class="fill" x="226" y="120" width="58" height="21" rx="9"/><path class="ink" d="M284 127h26M284 135h26"/>'
    + '<circle class="paper" cx="214" cy="129" r="11"/><path class="dye" d="M203 127c0-8 5-13 11-13s11 5 11 13c-3-4-7-6-11-6s-8 2-11 6z"/>'
    + '<path class="ink" d="M208 131q2 2 4 0M216 131q2 2 4 0" style="stroke-width:1.8"/>'
    + '<text class="hbg-z" x="226" y="108">z</text><text class="hbg-z" x="238" y="92" style="font-size:21px">Z</text>'
    + nm(64, 'Ali') + nm(254, 'adik'));
  S.scene('hbg-tinggi', GR + '<rect class="paper" x="266" y="30" width="24" height="120"/><path class="ink" d="M266 50h10M266 70h6M266 90h10M266 110h6M266 130h10"/>'
    + P(120, FLOOR, 1.25) + P(208, FLOOR, 0.72, { hair: 'long' }) + nm(120, 'abang') + nm(208, 'adik'));
  S.scene('hbg-jatuh', GR + '<path class="soft" d="M234 150c0-12 9-18 19-18s19 6 19 18z"/><path class="ink" d="M234 150c0-12 9-18 19-18s19 6 19 18"/>'
    + '<path class="ink" d="M206 136l8-4M210 144l10-2" opacity=".6"/>'
    + '<path class="ink" d="M160 147h40M160 140l40 3"/><path class="ink" d="M200 147l4-7M200 143l3-7" style="stroke-width:3"/><circle class="shu" cx="184" cy="141.5" r="3.5"/>'
    + '<path class="fill" d="M140 112h20l5 36h-30z"/><path class="ink" d="M140 116l-12 31M160 116l12 22"/>'
    + '<circle class="paper" cx="150" cy="96" r="13"/><path class="dye" transform="translate(150 158)" d="M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z"/>'
    + '<path class="ink" d="M142 95q3-2 5 0M153 95q3-2 5 0" style="stroke-width:1.8"/><path class="ink" d="M145 104q5-4 10 0"/>'
    + tear(141, 98) + tear(159, 98) + nm(158, 'Siti'));
  S.scene('hbg-panas', sun(286, 40) + GR + kid(150, { armUp2: true })
    + '<g transform="translate(155 97) rotate(-34)"><rect class="paper" x="0" y="-2.5" width="7" height="5" rx="1"/><rect class="paper" x="6" y="-6.5" width="23" height="13" rx="3"/><rect class="hbg-tear" x="16" y="-5" width="12" height="10" rx="2"/></g>'
    + tear(128, 74) + tear(124, 92) + nm(150, 'Ali'));
  S.scene('hbg-tidur', '<path class="kin" d="M70 18a20 20 0 1 0 16 32a16 16 0 1 1-16-32z"/><circle class="kin" cx="250" cy="30" r="2.5"/><circle class="kin" cx="292" cy="54" r="2"/><circle class="kin" cx="214" cy="60" r="2"/>'
    + GR + '<rect class="dye" x="96" y="96" width="12" height="54" rx="3"/><rect class="paper" x="104" y="120" width="190" height="14" rx="3"/><path class="ink" d="M286 134v16"/>'
    + '<ellipse class="paper" cx="132" cy="114" rx="20" ry="8"/>'
    + '<circle class="paper" cx="136" cy="104" r="11"/><path class="dye" d="M125 101c1-7 6-10 11-10s10 3 11 10c-3-3-7-4-11-4s-8 1-11 4z"/>'
    + '<path class="ink" d="M131 106q2 2 4 0M138 106q2 2 4 0" style="stroke-width:1.8"/>'
    + '<path class="fill" d="M150 120c0-12 8-18 20-18h108c8 0 12 6 12 18z"/>'
    + '<text class="hbg-z" x="156" y="88">z</text><text class="hbg-z" x="168" y="72" style="font-size:21px">Z</text>' + nm(200, 'Amin'));
  S.scene('hbg-basah', cloud(52, 14) + cloud(200, 8, 1.1)
    + rain([[70, 54], [96, 66], [124, 52], [214, 52], [246, 64], [282, 50], [300, 80], [60, 92], [236, 98], [270, 112], [96, 112], [300, 120]])
    + GR + '<ellipse class="soft" cx="170" cy="152" rx="54" ry="5"/>' + kid(170, { armUp: true, armUp2: true })
    + tear(152, 112) + tear(190, 104) + nm(170, 'Ali'));
  S.scene('hbg-baju', GR + kid(110) + kid(230)
    + '<path class="ink" d="M80 104l-7-4M78 116h-8M140 104l7-4M142 116h8" opacity=".6"/>'
    + '<circle class="hbg-mud" cx="224" cy="114" r="3.5"/><circle class="hbg-mud" cx="236" cy="124" r="4.5"/><circle class="hbg-mud" cx="230" cy="131" r="3"/><circle class="hbg-mud" cx="240" cy="110" r="2.5"/>'
    + '<ellipse class="hbg-mud" cx="262" cy="151" rx="22" ry="3.5" opacity=".6"/>' + nm(110, 'Ali') + nm(230, 'Amin'));
  S.scene('hbg-kedai', GR + '<rect class="fill" x="60" y="58" width="220" height="92"/><path class="dye" d="M50 60h240l-12-26H62z"/>'
    + '<rect class="paper" x="70" y="114" width="200" height="36"/>'
    + '<path class="paper" d="M92 114l6 -14h44l6 14z"/><path class="paper" d="M192 114l6 -14h44l6 14z"/>'
    + [[106, 100], [120, 100], [134, 100], [113, 88], [127, 88]].map(([x, y]) => apple(x, y + 6)).join('')
    + [[206, 100], [220, 100], [234, 100], [213, 88], [227, 88]].map(([x, y]) => orange(x, y + 4)).join('')
    + lab(120, 138, 'epal') + lab(220, 138, 'oren'));
  S.scene('hbg-tingkap', GR + '<rect class="paper" x="178" y="24" width="132" height="96" rx="3"/><rect class="soft" x="186" y="32" width="116" height="80"/>'
    + cloud(196, 34, 0.9) + rain([[206, 72], [226, 86], [248, 70], [270, 84], [290, 72], [214, 96], [258, 98], [284, 100]])
    + '<path class="ink" d="M244 32v80M186 72h116"/>' + kid(104, { armUp2: true }) + ball(126, 80) + nm(104, 'Ali'));

  const MAKAN = pic('hbg-makan', 'Ali di meja makan. Di dalam pinggannya ada nasi dan ayam.');
  const MINUM = pic('hbg-minum', 'Mak Cik di gerai minuman. Ada secawan teh dan secawan kopi. Mak Cik bertanya kepada Ali: Kamu mahu teh atau kopi?');
  const TINGGI = pic('hbg-tinggi', 'Abang berdiri di sebelah adik.');
  const RAJIN = pic('hbg-rajin', 'Ali duduk di meja dan membaca buku. Adiknya tidur di atas tikar.');
  const JATUH = pic('hbg-jatuh', 'Siti duduk di atas tanah dan menangis. Lututnya luka. Ada batu di sebelahnya.');

  /* ---------- Play: the sets for the free joining machine ---------- */
  const ATAU0 = [0, 'Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.'];
  const SETS = [
    { name: 'Siti jatuh',
      a: { solo: 'Siti menangis.', first: 'Siti menangis', next: 'dia menangis' },
      b: { solo: 'Siti jatuh.', first: 'Siti jatuh', next: 'dia jatuh' },
      says: {
        kerana: [2, 'Kerana memberi sebab. Siti menangis. Sebabnya, dia jatuh.', 'Kerana gives the reason. Siti cries. The reason: she fell.'],
        'kerana~': [0, 'Adakah menangis membuat Siti jatuh? Tidak. Sebabnya di tempat yang salah.', 'Did crying make Siti fall? No. The reason is in the wrong place.'],
        dan: [1, 'Ayat ini bermaksud Siti menangis dahulu, kemudian dia jatuh. Bunyinya pelik.', 'This means Siti cried first, then fell. It sounds odd.'],
        'dan~': [2, 'Dan menambah satu lagi perkara yang berlaku. Siti jatuh, kemudian dia menangis.', 'Dan adds one more thing that happened. Siti fell, then she cried.'],
        tetapi: [0, 'Tetapi untuk perkara yang berbeza. Jatuh dan menangis tidak berlawanan.', 'Tetapi is for things that are different. Falling and crying are not opposites.'],
        atau: ATAU0,
      } },
    { name: 'Abang dan adik',
      a: { solo: 'Abang tinggi.', first: 'Abang tinggi', next: 'abang tinggi' },
      b: { solo: 'Adik rendah.', first: 'Adik rendah', next: 'adik rendah' },
      says: {
        tetapi: [2, 'Tetapi menyambung dua perkara yang berlawanan: tinggi dan rendah.', 'Tetapi joins two opposite things: tall and short.'],
        'tetapi~': [2, 'Susunan bertukar, dan ayat ini masih masuk akal. Rendah dan tinggi berlawanan.', 'The order changed, and it still makes sense. Short and tall are opposites.'],
        dan: [1, 'Tinggi dan rendah berlawanan. Dan tidak menunjukkan perbezaan itu.', 'Tall and short are opposites. Dan does not show that difference.'],
        kerana: [0, 'Adakah abang tinggi sebab adik rendah? Tidak. Di sini tiada sebab.', 'Is big brother tall because the little one is short? No. There is no reason here.'],
        'kerana~': [0, 'Adakah adik rendah sebab abang tinggi? Tidak. Di sini tiada sebab.', 'Is the little one short because big brother is tall? No. There is no reason here.'],
        atau: ATAU0,
      } },
    { name: 'Petang ini',
      a: { solo: 'Kita boleh bermain bola.', first: 'Kita boleh bermain bola', next: 'bermain bola' },
      b: { solo: 'Kita boleh berenang.', first: 'Kita boleh berenang', next: 'berenang' },
      says: {
        atau: [2, 'Atau memberi pilihan. Kita memilih satu permainan sahaja.', 'Atau gives a choice. We pick just one game.'],
        dan: [2, 'Dan bermaksud kita membuat dua perkara itu. Ayat ini masuk akal juga, tetapi maksudnya lain.', 'Dan means we do both. This makes sense too, but it means something different.'],
        tetapi: [0, 'Bermain bola dan berenang tidak berlawanan. Bunyi ayat ini pelik.', 'Playing football and swimming are not opposites. This sounds odd.'],
        kerana: [0, 'Adakah berenang menjadi sebab kita boleh bermain bola? Tidak.', 'Is swimming the reason we can play football? No.'],
        'kerana~': [0, 'Adakah bermain bola menjadi sebab kita boleh berenang? Tidak.', 'Is playing football the reason we can swim? No.'],
      } },
  ];

  /* ---------- the topic ---------- */
  const CHOOSE = g('Pilih kata hubung yang betul.', 'Choose the right joining word.');
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const JOIN = g('Sambungkan dua ayat ini menjadi satu ayat.', 'Join these two sentences into one.');
  const RIGHT = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const ALL4 = ['dan', 'atau', 'tetapi', 'kerana'];

  window.Studio.topic({
    id: 'b-hubung', subject: 'malay', title: 'Kata hubung',
    unit: 'Tatabahasa',
    blurb: g('Kenali empat kata hubung: dan, atau, tetapi, kerana. Sambungkan dua perkataan atau dua ayat menjadi satu ayat.', 'Meet four joining words: dan, atau, tetapi and kerana. Join two words or two sentences into one.'),
    badge: { name: 'Pandai menyambung', glyph: 'plus' },
    lessons: [
      {
        id: 'dan', title: 'Dan', mins: 5,
        goal: g('Gunakan dan untuk menambah satu lagi perkara, dan untuk menyambung dua ayat.', 'Use dan to add one more thing, and to join two sentences.'),
        screens: [
          { type: 'choice', fig: MAKAN, text: g('Ali makan nasi. Ali makan ayam.', 'Ali eats rice. Ali eats chicken.'),
            ask: g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?'),
            options: ['Ali makan nasi dan ayam.', 'Ali makan nasi atau ayam.', 'Ali makan nasi tetapi ayam.'], answer: 0,
            wrong: { 1: g('Ayat ini bermaksud Ali makan satu sahaja. Lihat pinggan Ali.', 'This means Ali eats only one of them. Look at Ali’s plate.'),
              2: g('Bunyi ayat ini pelik. Kita tidak mahu menunjukkan perbezaan. Kita mahu menambah ayam.', 'This sounds odd. We do not want to show a difference. We want to add the chicken.') },
            hint: g('Ali makan nasi. Ali makan ayam juga. Ayat manakah yang bermaksud begitu?', 'Ali eats rice. He eats chicken too. Which sentence means that?'),
            why: g('Ali makan nasi dan ayam. Dan menambah satu lagi perkara.', 'Dan adds one more thing.') },
          { type: 'say', title: 'Kata hubung',
            fig: joinFig('Ali makan nasi.', 'Ali makan ayam.', `Ali makan nasi ${hl('dan')} ayam.`),
            text: g(`${term('Dan')} ialah ${term('kata hubung')}. Kata hubung menyambung perkataan atau ayat. Dan menambah satu lagi perkara.`, 'Dan is a joining word. Joining words join words or sentences. Dan adds one more thing.') },
          { type: 'fill', fig: pic('hbg-bola', 'Ali dan Siti bermain bola bersama.'), ask: FILL,
            template: 'Ali {0} Siti bermain bola.', bank: ['dan', 'atau', 'tetapi'], answers: ['dan'],
            wrong: { atau: g('Atau bermaksud satu orang sahaja yang bermain. Lihat gambar.', 'Atau would mean only one of them plays. Look at the picture.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Mereka berdua membuat perkara yang sama.', 'Tetapi is for things that are different. They are both doing the same thing.') },
            hint: g('Lihat gambar. Berapa orang yang bermain bola?', 'Look at the picture. How many children are playing football?'),
            why: g('Ali dan Siti bermain bola. Dan menyambung dua nama.', 'Dan joins two names.') },
          { type: 'widget', text: g('Emak membeli ikan. Emak membeli sayur.', 'Mum buys fish. Mum buys vegetables.'), ask: JOIN,
            widget: { type: 'build', words: ['Emak', 'membeli', 'ikan', 'dan', 'sayur', '.'], alts: [['Emak', 'membeli', 'sayur', 'dan', 'ikan', '.']], extra: ['tetapi'],
              hint: g('Mulakan dengan Emak membeli. Kemudian sebut dua benda yang dibeli.', 'Start with Emak membeli. Then name the two things she buys.'),
              wrong: { tetapi: g('Tetapi untuk perkara yang berbeza. Di sini emak hanya membeli satu lagi benda.', 'Tetapi is for things that are different. Here Mum just buys one more thing.') } },
            why: g('“Emak membeli ikan dan sayur.” Kita tidak perlu menyebut emak membeli dua kali.', 'We do not need to say “Emak membeli” twice.') },
          { type: 'widget', text: g('Dan boleh menyambung dua ayat juga.', 'Dan can join two sentences too.'),
            ask: g('Tekan kata hubung dalam ayat ini.', 'Tap the joining word in this sentence.'),
            widget: { type: 'mark', text: 'Abang membaca buku dan adik melukis gambar.', answers: [3], what: 'kata hubung', whats: 'kata hubung',
              notes: notes(['Abang', 'membaca', 'buku', 'adik', 'melukis', 'gambar'], g('Kata ini bukan kata hubung. Cari kata yang menyambung dua ayat.', 'This is not a joining word. Find the word that joins two sentences.')) },
            hint: g('Cari kata di antara dua ayat.', 'Find the word between the two sentences.'),
            why: g('Dan menyambung dua ayat: Abang membaca buku. Adik melukis gambar.', 'Dan joins two sentences: Big brother reads a book. Little sister draws a picture.') },
          { type: 'choice', text: g('Ayah memasak. Emak menyapu lantai.', 'Dad cooks. Mum sweeps the floor.'),
            ask: g('Ayat manakah yang menyambung dua ayat ini dengan betul?', 'Which sentence joins these two correctly?'),
            options: ['Ayah memasak dan emak menyapu lantai.', 'Ayah memasak. dan emak menyapu lantai.', 'Ayah memasak emak menyapu lantai.'], answer: 0,
            wrong: { 1: g('Ada titik di tengah ayat. Apabila dua ayat disambung, titik itu hilang.', 'There is a full stop in the middle. When two sentences are joined, that full stop goes.'),
              2: g('Dua ayat ini belum disambung. Apakah yang perlu ada di tengah?', 'These two sentences are not joined yet. What is needed in the middle?') },
            hint: g('Lihat bahagian tengah setiap ayat.', 'Look at the middle of each sentence.'),
            why: g('Ayah memasak dan emak menyapu lantai. Satu ayat, satu titik di hujung.', 'One sentence, one full stop at the end.') },
          { type: 'widget', fig: pic('hbg-kedai', 'Sebuah kedai buah. Ada epal dalam satu bakul dan oren dalam bakul yang lain.'),
            ask: g('Lihat gambar. Bina ayat tentang kedai ini.', 'Look at the picture. Build a sentence about this shop.'),
            widget: { type: 'build', words: ['Kedai', 'itu', 'menjual', 'epal', 'dan', 'oren', '.'], alts: [['Kedai', 'itu', 'menjual', 'oren', 'dan', 'epal', '.']], extra: ['atau'],
              hint: g('Mulakan dengan Kedai itu menjual.', 'Start with Kedai itu menjual.'),
              wrong: { atau: g('Atau bermaksud kedai itu menjual satu sahaja. Lihat gambar. Ada berapa jenis buah?', 'Atau would mean the shop sells only one of them. Look at the picture. How many kinds of fruit are there?') } },
            why: g('“Kedai itu menjual epal dan oren.” Dan menambah satu lagi buah.', 'Dan adds one more fruit.') },
          { type: 'write', text: g('Sekarang tulis ayat kamu sendiri.', 'Now write your own sentence.'),
            starter: 'Saya suka', ask: g('Tulis tentang dua perkara yang kamu suka. Gunakan dan.', 'Write about two things you like. Use dan.'),
            need: ['dan'], min: 3, short: g('Tulis dua perkara yang kamu suka.', 'Write two things you like.'),
            example: 'Saya suka kucing dan arnab.',
            hint: g('Apakah dua perkara yang kamu suka?', 'What are two things you like?'),
            why: g('Dan menyambung dua perkara yang kamu suka.', 'Dan joins the two things you like.') },
        ],
        takeaways: [
          g('Kata hubung menyambung perkataan atau ayat.', 'A joining word joins words or sentences.'),
          g('Dan menambah satu lagi perkara: nasi dan ayam.', 'Dan adds one more thing: rice and chicken.'),
          g('Apabila dua ayat disambung, titik di tengah hilang.', 'When two sentences are joined, the full stop in the middle goes.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah tugas kata hubung dan?', 'In your own words: what job does the joining word dan do?'),
          ref: g('Dan menambah satu lagi perkara. Dan boleh menyambung dua perkataan atau dua ayat.', 'Dan adds one more thing. It can join two words or two sentences.') },
      },
      {
        id: 'atau', title: 'Atau', mins: 5,
        goal: g('Gunakan atau untuk memberi pilihan. Kita memilih satu sahaja.', 'Use atau to give a choice: we pick just one.'),
        screens: [
          { type: 'choice', fig: MINUM, text: g('Mak Cik bertanya kepada Ali.', 'Mak Cik asks Ali a question.'),
            ask: g('Ali akan mendapat berapa cawan minuman?', 'How many cups of drink will Ali get?'),
            options: ['satu cawan', 'dua cawan'], answer: 0, cols: true,
            wrong: { 1: g('Dua cawan bermaksud teh dan kopi. Dengar soalan Mak Cik sekali lagi.', 'Two cups would mean tea and coffee. Listen to Mak Cik’s question again.') },
            hint: g('Baca soalan Mak Cik. Perlukah Ali memilih?', 'Read Mak Cik’s question. Does Ali have to choose?'),
            why: g('Satu cawan sahaja. Ali perlu memilih teh atau kopi.', 'Only one cup. Ali must choose tea or coffee.') },
          { type: 'say', title: 'Atau', fig: line(`Kamu mahu teh ${hl('atau')} kopi?`),
            text: g(`${term('Atau')} ialah kata hubung yang memberi pilihan. Kita memilih satu sahaja.`, 'Atau is a joining word that gives a choice. We choose just one.') },
          { type: 'choice', fig: pic('hbg-buah', 'Emak berdiri di sebelah meja. Di atas meja ada sebiji epal dan sebiji oren. Siti melihat buah itu.'),
            text: g('Siti boleh mengambil sebiji buah sahaja.', 'Siti may take only one fruit.'),
            ask: g('Apakah soalan emak kepada Siti?', 'What does Mum ask Siti?'),
            options: ['Siti mahu epal atau oren?', 'Siti mahu epal dan oren?'], answer: 0,
            wrong: { 1: g('Soalan ini bermaksud Siti mendapat dua biji buah. Siti boleh mengambil sebiji sahaja.', 'This question means Siti gets two fruits. Siti may take only one.') },
            hint: g('Siti perlu memilih. Soalan manakah yang memberi pilihan?', 'Siti must choose. Which question gives a choice?'),
            why: g('“Siti mahu epal atau oren?” Siti memilih satu sahaja.', 'Siti chooses only one.') },
          { type: 'fill', text: g('Cikgu bertanya. Kamu boleh memilih satu sahaja.', 'The teacher asks. You may choose only one.'), ask: FILL,
            template: 'Kamu mahu pensel merah {0} pensel biru?', bank: ['atau', 'dan', 'tetapi'], answers: ['atau'],
            wrong: { dan: g('Dengan dan, kamu akan mendapat dua batang pensel. Cikgu mahu kamu memilih satu.', 'With dan, you would get two pencils. The teacher wants you to choose one.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Di sini kamu perlu memilih.', 'Tetapi is for things that are different. Here you need to choose.') },
            hint: g('Perlukah kamu memilih satu sahaja?', 'Do you have to choose just one?'),
            why: g('Kamu mahu pensel merah atau pensel biru? Atau memberi pilihan.', 'Atau gives a choice.') },
          { type: 'widget', text: g('Ayah bertanya kepada Amin. Amin boleh memilih satu tempat sahaja.', 'Dad asks Amin. Amin may choose only one place.'),
            ask: g('Bina soalan ayah.', 'Build Dad’s question.'),
            widget: { type: 'build', words: ['Kamu', 'mahu', 'pergi', 'ke', 'taman', 'atau', 'ke', 'pantai', '?'], alts: [['Kamu', 'mahu', 'pergi', 'ke', 'pantai', 'atau', 'ke', 'taman', '?']], extra: ['dan'],
              hint: g('Mulakan dengan Kamu mahu pergi. Akhiri dengan tanda soal.', 'Start with Kamu mahu pergi. End with a question mark.'),
              wrong: { dan: g('Dengan dan, Amin pergi ke dua tempat itu. Ayah mahu Amin memilih satu.', 'With dan, Amin would go to both places. Dad wants Amin to choose one.') } },
            why: g('“Kamu mahu pergi ke taman atau ke pantai?” Amin memilih satu tempat.', 'Amin chooses one place.') },
          { type: 'choice', fig: MAKAN, text: g('Lihat pinggan Ali sekali lagi.', 'Look at Ali’s plate again.'), ask: RIGHT,
            options: ['Ali makan nasi dan ayam.', 'Ali makan nasi atau ayam.'], answer: 0,
            wrong: { 1: g('Atau bermaksud satu sahaja. Lihat pinggan Ali. Ada berapa jenis makanan?', 'Atau means just one. Look at Ali’s plate. How many kinds of food are there?') },
            hint: g('Ali makan nasi. Adakah dia makan ayam juga?', 'Ali eats rice. Does he eat chicken too?'),
            why: g('Ali makan nasi dan ayam. Dua perkara itu benar, jadi kita menggunakan dan.', 'Both things are true, so we use dan.') },
          { type: 'sort', ask: g('Pilih kata hubung untuk setiap ayat.', 'Choose the joining word for each sentence.'), bins: ['dan', 'atau'],
            items: [['Kamu mahu teh ___ kopi?', 1], ['Ali ___ Siti bermain bola.', 0], ['Kamu mahu nasi ___ mi?', 1], ['Emak membeli ikan ___ sayur.', 0], ['Mahu duduk di hadapan ___ di belakang?', 1]],
            hint: g('Tanya diri kamu: perlukah kita memilih satu sahaja?', 'Ask yourself: do we have to choose just one?'),
            why: g('Soalan yang memberi pilihan menggunakan atau. Apabila semua perkara benar, kita menggunakan dan.', 'A question that gives a choice uses atau. When all the things are true, we use dan.') },
          { type: 'choice', text: g('Hari sudah petang. Ada masa untuk satu permainan sahaja.', 'It is late in the afternoon. There is time for one game only.'), ask: RIGHT,
            options: ['Kita boleh berenang atau bermain bola.', 'Kita boleh berenang dan bermain bola.'], answer: 0,
            wrong: { 1: g('Dengan dan, kita membuat dua perkara itu. Ada masa untuk satu sahaja.', 'With dan, we would do both. There is time for only one.') },
            hint: g('Ada masa untuk berapa permainan?', 'There is time for how many games?'),
            why: g('Kita boleh berenang atau bermain bola. Atau boleh memberi pilihan dalam ayat yang memberitahu juga.', 'Atau can give a choice in a telling sentence too.') },
          { type: 'write', text: g('Sekarang tanya kawan kamu. Berikan dia pilihan.', 'Now ask your friend. Give them a choice.'),
            starter: 'Kamu mahu', ask: g('Lengkapkan soalan ini. Gunakan atau.', 'Finish this question. Use atau.'),
            need: ['atau'], end: '?', min: 3, short: g('Tulis dua pilihan.', 'Write two choices.'),
            example: 'Kamu mahu bermain bola atau berenang?',
            hint: g('Apakah dua perkara yang kawan kamu boleh pilih?', 'What are two things your friend can choose from?'),
            why: g('Atau memberi kawan kamu pilihan. Soalan berakhir dengan tanda soal.', 'Atau gives your friend a choice. A question ends with a question mark.') },
        ],
        takeaways: [
          g('Atau memberi pilihan. Kita memilih satu sahaja.', 'Atau gives a choice. We choose just one.'),
          g('Kamu mahu teh atau kopi? Ali mendapat satu cawan.', 'Tea or coffee? Ali gets one cup.'),
          g('Jika semua perkara benar, gunakan dan, bukan atau.', 'If all the things are true, use dan, not atau.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara dan dengan atau?', 'In your own words: what is the difference between dan and atau?'),
          ref: g('Dan menambah satu lagi perkara. Atau memberi pilihan, dan kita memilih satu sahaja.', 'Dan adds one more thing. Atau gives a choice, and we pick just one.') },
      },
      {
        id: 'tetapi', title: 'Tetapi', mins: 5,
        goal: g('Gunakan tetapi untuk menyambung dua perkara yang berbeza.', 'Use tetapi to join two things that are different.'),
        screens: [
          { type: 'choice', fig: RAJIN, text: g('Ali membaca buku. Adiknya tidur.', 'Ali is reading. His little sister is asleep.'),
            ask: g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?'),
            options: ['Ali rajin tetapi adiknya malas.', 'Ali malas tetapi adiknya rajin.', 'Ali rajin kerana adiknya malas.'], answer: 0,
            wrong: { 1: g('Lihat gambar sekali lagi. Siapakah yang sedang membaca?', 'Look at the picture again. Who is reading?'),
              2: g('Ayat ini bermaksud Ali rajin sebab adiknya malas. Adakah itu sebabnya?', 'This means Ali works hard because his sister is lazy. Is that the reason?') },
            hint: g('Siapakah yang rajin? Siapakah yang malas?', 'Who is hardworking? Who is lazy?'),
            why: g('Ali rajin tetapi adiknya malas. Rajin dan malas berlawanan.', 'Hardworking and lazy are opposites.') },
          { type: 'say', title: 'Tetapi',
            fig: joinFig('Ali rajin.', 'Adiknya malas.', `Ali rajin ${hl('tetapi')} adiknya malas.`),
            text: g(`${term('Tetapi')} menyambung dua perkara yang berbeza atau berlawanan.`, 'Tetapi joins two things that are different or opposite.') },
          { type: 'fill', fig: TINGGI, ask: g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gap.'),
            template: 'Abang tinggi tetapi adik {0}.', bank: ['rendah', 'tinggi'], answers: ['rendah'],
            wrong: { tinggi: g('Lihat gambar. Adakah adik setinggi abang?', 'Look at the picture. Is the little one as tall as big brother?') },
            hint: g('Selepas tetapi, ada perkara yang berbeza. Lihat adik.', 'After tetapi comes something different. Look at the little one.'),
            why: g('Abang tinggi tetapi adik rendah. Tinggi dan rendah berlawanan.', 'Tall and short are opposites.') },
          { type: 'fill', fig: { type: 'pic', scene: 'cake', alt: 'Sebiji kek hari jadi yang cantik dengan lilin.' }, ask: CHOOSE,
            template: 'Kek itu cantik {0} rasanya tidak sedap.', bank: ['tetapi', 'dan', 'atau'], answers: ['tetapi'],
            wrong: { dan: g('Dan menambah perkara yang sama jenis. Adakah cantik dan tidak sedap sama jenis?', 'Dan adds things of the same kind. Are pretty and not tasty the same kind?'),
              atau: g('Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.') },
            hint: g('Cantik itu baik. Tidak sedap itu tidak baik. Dua perkara ini sama atau berbeza?', 'Pretty is good. Not tasty is not good. Are these the same or different?'),
            why: g('Kek itu cantik tetapi rasanya tidak sedap. Dua perkara ini berbeza.', 'These two things are different.') },
          { type: 'widget', fig: pic('hbg-baju', 'Ali memakai baju yang bersih. Amin memakai baju yang kotor.'),
            text: g('Baju Ali bersih. Baju Amin kotor.', 'Ali’s shirt is clean. Amin’s shirt is dirty.'), ask: JOIN,
            widget: { type: 'build', words: ['Baju', 'Ali', 'bersih', 'tetapi', 'baju', 'Amin', 'kotor', '.'], alts: [['Baju', 'Amin', 'kotor', 'tetapi', 'baju', 'Ali', 'bersih', '.']], extra: ['dan'],
              hint: g('Mulakan dengan baju Ali. Hanya perkataan pertama ada huruf besar.', 'Start with Ali’s shirt. Only the first word has a capital letter.'),
              wrong: { dan: g('Bersih dan kotor berlawanan. Dan tidak menunjukkan perbezaan itu.', 'Clean and dirty are opposites. Dan does not show that difference.') } },
            why: g('“Baju Ali bersih tetapi baju Amin kotor.” Bersih dan kotor berlawanan.', 'Clean and dirty are opposites.') },
          { type: 'sort', ask: g('Dan atau tetapi?', 'Dan or tetapi?'), bins: ['dan', 'tetapi'],
            items: [['Gajah besar ___ semut kecil.', 1], ['Mira pandai menyanyi ___ menari.', 0], ['Kopi itu panas ___ air itu sejuk.', 1], ['Saya suka epal ___ oren.', 0], ['Rumah Siti besar ___ cantik.', 0]],
            hint: g('Adakah dua perkara itu sama jenis, atau berbeza?', 'Are the two things the same kind, or different?'),
            why: g('Besar dan kecil berbeza, jadi tetapi. Menyanyi dan menari sama jenis, jadi dan.', 'Big and small are different, so tetapi. Singing and dancing are the same kind, so dan.') },
          { type: 'widget', ask: g('Sambungkan dua ayat ini. Pilih kata hubung yang sesuai.', 'Join these two sentences. Choose the joining word that fits.'),
            widget: { type: 'hbg-sambung',
              a: { solo: 'Siti suka kucing.', first: 'Siti suka kucing', next: 'Siti suka kucing' },
              b: { solo: 'Amin takut kucing.', first: 'Amin takut kucing', next: 'Amin takut kucing' },
              words: ALL4, swap: true, want: { w: 'tetapi', order: 'any' },
              wrong: { dan: g('Suka dan takut berbeza. Dan tidak menunjukkan perbezaan itu.', 'Liking and being afraid are different. Dan does not show that difference.'),
                atau: g('Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.'),
                kerana: g('Adakah Siti suka kucing sebab Amin takut kucing? Bukan itu sebabnya.', 'Does Siti like cats because Amin is afraid of them? That is not the reason.'),
                'kerana~': g('Adakah Amin takut kucing sebab Siti suka kucing? Bukan itu sebabnya.', 'Is Amin afraid of cats because Siti likes them? That is not the reason.') } },
            hint: g('Suka dan takut: sama, atau berbeza?', 'Liking and being afraid: the same, or different?'),
            why: g('Siti suka kucing tetapi Amin takut kucing. Suka dan takut berbeza. Susunan ayat boleh ditukar.', 'Liking and being afraid are different. The two sentences can go in either order.') },
          { type: 'choice', fig: pic('hbg-basah', 'Hari hujan. Ali berdiri di dalam hujan tanpa payung. Dia basah.'),
            ask: g('Ayat manakah yang sesuai dengan gambar?', 'Which sentence fits the picture?'),
            options: ['Hari hujan tetapi Ali tidak membawa payung.', 'Hari hujan dan Ali membawa payung.', 'Hari hujan kerana Ali tidak membawa payung.'], answer: 0,
            wrong: { 1: g('Lihat gambar. Adakah Ali memegang payung?', 'Look at the picture. Is Ali holding an umbrella?'),
              2: g('Ayat ini bermaksud hujan turun sebab Ali tidak membawa payung. Adakah itu masuk akal?', 'This means it rains because Ali has no umbrella. Does that make sense?') },
            hint: g('Apabila hujan, kita biasanya membawa payung. Bagaimana dengan Ali?', 'When it rains, we usually take an umbrella. What about Ali?'),
            why: g('Hari hujan tetapi Ali tidak membawa payung. Ini berbeza daripada biasa, jadi kita menggunakan tetapi.', 'This is different from what we expect, so we use tetapi.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            starter: 'Saya suka', ask: g('Tulis sesuatu yang kamu suka dan sesuatu yang kamu tidak suka. Gunakan tetapi.', 'Write something you like and something you do not like. Use tetapi.'),
            need: ['tetapi'], min: 4, short: g('Tulis apa yang kamu suka, kemudian apa yang kamu tidak suka.', 'Write what you like, then what you do not like.'),
            example: 'Saya suka epal tetapi saya tidak suka durian.',
            hint: g('Apakah yang kamu suka? Apakah yang kamu tidak suka?', 'What do you like? What do you not like?'),
            why: g('Tetapi menyambung dua perkara yang berbeza: suka dan tidak suka.', 'Tetapi joins two different things: liking and not liking.') },
        ],
        takeaways: [
          g('Tetapi menyambung dua perkara yang berbeza atau berlawanan.', 'Tetapi joins two things that are different or opposite.'),
          g('Ali rajin tetapi adiknya malas. Rajin dan malas berlawanan.', 'Hardworking and lazy are opposites.'),
          g('Jika dua perkara itu berbeza, jangan gunakan dan.', 'If the two things are different, do not use dan.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bilakah kita menggunakan tetapi?', 'In your own words: when do we use tetapi?'),
          ref: g('Kita menggunakan tetapi untuk menyambung dua perkara yang berbeza atau berlawanan, seperti rajin dan malas.', 'We use tetapi to join two things that are different or opposite, like hardworking and lazy.') },
      },
      {
        id: 'kerana', title: 'Kerana', mins: 5,
        goal: g('Gunakan kerana untuk memberi sebab, dan sambungkan dua ayat menjadi satu.', 'Use kerana to give a reason, and join two sentences into one.'),
        screens: [
          { type: 'choice', fig: JATUH, ask: g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?'),
            options: ['Siti menangis kerana dia jatuh.', 'Siti jatuh kerana dia menangis.'], answer: 0,
            wrong: { 1: g('Adakah menangis membuat Siti jatuh? Apakah yang berlaku dahulu?', 'Did crying make Siti fall? What happened first?') },
            hint: g('Mengapakah Siti menangis? Lihat gambar.', 'Why is Siti crying? Look at the picture.'),
            why: g('Siti menangis kerana dia jatuh. Jatuh ialah sebab Siti menangis.', 'Falling is the reason Siti is crying.') },
          { type: 'say', title: 'Kerana',
            fig: parts([['Apa yang berlaku', 'Siti menangis'], ['Kata hubung', 'kerana', true], ['Sebab', 'dia jatuh']]),
            text: g(`${term('Kerana')} memberi sebab. Selepas kerana, kita menyebut sebabnya.`, 'Kerana gives the reason. After kerana, we say the reason.') },
          { type: 'fill', fig: pic('hbg-panas', 'Hari panas. Ali minum air dari botol.'), ask: FILL,
            template: 'Ali minum air {0} dia haus.', bank: ['kerana', 'tetapi', 'atau'], answers: ['kerana'],
            wrong: { tetapi: g('Tetapi untuk perkara yang berbeza. Adakah haus dan minum air berlawanan?', 'Tetapi is for things that are different. Are being thirsty and drinking water opposites?'),
              atau: g('Atau memberi pilihan. Adakah Ali perlu memilih?', 'Atau gives a choice. Does Ali have to choose?') },
            hint: g('Mengapakah Ali minum air?', 'Why is Ali drinking water?'),
            why: g('Ali minum air kerana dia haus. Haus ialah sebabnya.', 'Being thirsty is the reason.') },
          { type: 'choice', fig: pic('hbg-tidur', 'Waktu malam. Amin tidur di atas katil.'), text: g('Amin penat. Dia tidur awal.', 'Amin is tired. He goes to bed early.'), ask: RIGHT,
            options: ['Amin tidur awal kerana dia penat.', 'Amin penat kerana dia tidur awal.'], answer: 0,
            wrong: { 1: g('Adakah tidur awal membuat Amin penat? Bahagian selepas kerana mesti sebabnya.', 'Does going to bed early make Amin tired? The part after kerana must be the reason.') },
            hint: g('Apakah sebab Amin tidur awal?', 'What is the reason Amin goes to bed early?'),
            why: g('Amin tidur awal kerana dia penat. Penat ialah sebabnya.', 'Being tired is the reason.') },
          { type: 'widget',
            ask: g('Bina satu ayat yang memberi sebab Ali membawa payung.', 'Build one sentence that gives the reason Ali takes an umbrella.'),
            widget: { type: 'hbg-sambung',
              a: { solo: 'Hari hujan.', first: 'Hari hujan', next: 'hari hujan' },
              b: { solo: 'Ali membawa payung.', first: 'Ali membawa payung', next: 'Ali membawa payung' },
              words: ['dan', 'tetapi', 'kerana'], swap: true, want: { w: 'kerana', order: 'ba' },
              wrong: { kerana: g('Ayat kamu bermaksud hujan turun sebab Ali membawa payung. Adakah payung membuat hujan turun?', 'Your sentence means it rains because Ali has an umbrella. Does an umbrella make it rain?'),
                dan: g('Dan hanya menambah perkara. Ayat ini belum memberi sebab.', 'Dan only adds things. This sentence does not give a reason yet.'),
                tetapi: g('Tetapi untuk perkara yang berbeza. Hujan dan payung tidak berlawanan.', 'Tetapi is for things that are different. Rain and an umbrella are not opposites.') } },
            hint: g('Apakah sebab Ali membawa payung? Sebab itu mesti datang di hujung ayat.', 'What is the reason Ali takes an umbrella? It must come at the end.'),
            why: g('Ali membawa payung kerana hari hujan. Hujan ialah sebabnya, jadi hari hujan datang selepas kerana.', 'Rain is the reason, so hari hujan comes after kerana.') },
          { type: 'say', title: 'Dua ayat menjadi satu',
            fig: joinFig('Aiskrim itu cair.', 'Hari panas.', `Aiskrim itu cair ${hl('kerana')} hari panas.`),
            text: g('Kita boleh menyambung dua ayat menjadi satu ayat. Titik di tengah hilang. Kata hubung datang di antara dua ayat itu.', 'We can join two sentences into one. The full stop in the middle goes. The joining word comes between them.') },
          { type: 'widget', text: g('Mira gembira. Dia mendapat hadiah.', 'Mira is happy. She got a present.'),
            ask: g('Sambungkan dua ayat ini dengan kata hubung yang memberi sebab.', 'Join these two sentences with the joining word that gives a reason.'),
            widget: { type: 'build', words: ['Mira', 'gembira', 'kerana', 'dia', 'mendapat', 'hadiah', '.'], extra: ['tetapi'],
              hint: g('Mulakan dengan apa yang berlaku. Kemudian sebut sebabnya.', 'Start with what happens. Then say the reason.'),
              wrong: { tetapi: g('Tetapi untuk perkara yang berbeza. Gembira dan hadiah tidak berlawanan.', 'Tetapi is for things that are different. Being happy and a present are not opposites.') } },
            why: g('“Mira gembira kerana dia mendapat hadiah.” Hadiah itu sebab Mira gembira. Perkataan dia kini bermula dengan huruf kecil.', 'The present is the reason Mira is happy. The word dia now starts with a small letter.') },
          { type: 'fill', fig: pic('hbg-tingkap', 'Ali memegang bola dan melihat hujan di luar tingkap.'), ask: CHOOSE,
            template: 'Ali mahu bermain di luar {0} hari hujan.', bank: ['tetapi', 'kerana', 'atau'], answers: ['tetapi'],
            wrong: { kerana: g('Adakah hujan menjadi sebab Ali mahu bermain di luar? Bukan itu sebabnya.', 'Is the rain the reason Ali wants to play outside? That is not the reason.'),
              atau: g('Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.') },
            hint: g('Ali mahu bermain di luar. Apakah masalahnya?', 'Ali wants to play outside. What is the problem?'),
            why: g('Ali mahu bermain di luar tetapi hari hujan. Hujan bukan sebabnya. Hujan ialah masalahnya.', 'The rain is not the reason. The rain is the problem.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            starter: 'Saya gembira kerana', ask: g('Lengkapkan ayat ini. Berikan sebabnya.', 'Finish this sentence. Give the reason.'),
            min: 2, short: g('Tulis sebab kamu gembira.', 'Write why you are happy.'),
            example: 'Saya gembira kerana hari ini hari jadi saya.',
            hint: g('Apakah yang membuat kamu gembira?', 'What makes you happy?'),
            why: g('Selepas kerana, kamu menulis sebab kamu gembira.', 'After kerana, you wrote the reason you are happy.') },
        ],
        takeaways: [
          g('Kerana memberi sebab. Sebabnya datang selepas kerana.', 'Kerana gives the reason. The reason comes after kerana.'),
          g('Siti menangis kerana dia jatuh. Kita tidak berkata Siti jatuh kerana dia menangis.', 'Siti cries because she fell, not the other way round.'),
          g('Untuk menyambung dua ayat, letakkan kata hubung di antara dua ayat itu.', 'To join two sentences, put the joining word between them.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah tugas kerana dalam ayat?', 'In your own words: what job does kerana do in a sentence?'),
          ref: g('Kerana memberi sebab. Selepas kerana, kita menyebut sebab sesuatu berlaku.', 'Kerana gives the reason. After kerana, we say why something happens.') },
      },
    ],
    keyIdeas: [
      { id: 'hubung', text: g('<b>Kata hubung</b> menyambung dua perkataan atau dua ayat menjadi satu.', 'A joining word joins two words or two sentences into one.'),
        say: g('Apakah tugas kata hubung?', 'What job does a joining word do?') },
      { id: 'dan', text: g('<b>Dan</b> menambah satu lagi perkara: Ali makan nasi dan ayam.', 'Dan adds one more thing: Ali eats rice and chicken.'),
        say: g('Bilakah kita menggunakan dan?', 'When do we use dan?') },
      { id: 'atau', text: g('<b>Atau</b> memberi pilihan. Kita memilih satu sahaja: Kamu mahu teh atau kopi?', 'Atau gives a choice. We choose just one: tea or coffee?'),
        say: g('Apakah perbezaan antara dan dengan atau?', 'What is the difference between dan and atau?') },
      { id: 'tetapi', text: g('<b>Tetapi</b> menyambung dua perkara yang berbeza atau berlawanan: Ali rajin tetapi adiknya malas.', 'Tetapi joins two things that are different or opposite: Ali works hard but his sister is lazy.'),
        say: g('Bilakah kita menggunakan tetapi?', 'When do we use tetapi?'), fig: RAJIN },
      { id: 'kerana', text: g('<b>Kerana</b> memberi sebab. Sebabnya datang selepas kerana: Siti menangis kerana dia jatuh.', 'Kerana gives the reason. The reason comes after kerana: Siti cries because she fell.'),
        say: g('Apakah yang datang selepas kerana?', 'What comes after kerana?'), fig: JATUH },
      { id: 'sambung', text: g('Apabila dua ayat <b>disambung</b>, titik di tengah hilang. Kata hubung datang di antara dua ayat itu.', 'When two sentences are joined, the full stop in the middle goes. The joining word comes between them.'),
        say: g('Bagaimanakah kita menyambung dua ayat?', 'How do we join two sentences?') },
    ],
    glossary: [
      { term: 'kata hubung', def: g('Kata yang menyambung perkataan atau ayat: dan, atau, tetapi, kerana.', 'A joining word, such as dan, atau, tetapi and kerana.') },
      { term: 'dan', def: g('Menambah satu lagi perkara.', 'And: adds one more thing.') },
      { term: 'atau', def: g('Memberi pilihan. Kita memilih satu sahaja.', 'Or: gives a choice, and we pick one.') },
      { term: 'tetapi', def: g('Menyambung dua perkara yang berbeza atau berlawanan.', 'But: joins two things that are different or opposite.') },
      { term: 'kerana', def: g('Memberi sebab. Sebabnya datang selepas kerana.', 'Because: gives the reason, which comes after it.') },
      { term: 'sebab', def: g('Mengapa sesuatu berlaku.', 'A reason: why something happens.') },
    ],
    quiz: [
      { type: 'fill', lesson: 'dan', ask: CHOOSE,
        template: 'Adik suka minum susu {0} jus oren.', bank: ['dan', 'tetapi', 'kerana'], answers: ['dan'],
        why: g('Adik suka minum susu dan jus oren. Dan menambah satu lagi minuman.', 'Dan adds one more drink.') },
      { type: 'choice', lesson: 'dan', text: g('Ali menyanyi. Siti menari.', 'Ali sings. Siti dances.'),
        ask: g('Ayat manakah yang menyambung dua ayat ini dengan betul?', 'Which sentence joins these two correctly?'),
        options: ['Ali menyanyi dan Siti menari.', 'Ali menyanyi. dan Siti menari.', 'Ali menyanyi Siti menari.'], answer: 0,
        why: g('Ali menyanyi dan Siti menari. Kata hubung di tengah, satu titik di hujung.', 'The joining word in the middle, one full stop at the end.') },
      { type: 'choice', lesson: 'atau', fig: pic('hbg-minum-q', 'Mak Cik di gerai minuman. Ada secawan teh dan secawan kopi. Mak Cik bercakap kepada Ali.'),
        text: g('Mak Cik mahu Ali memilih satu minuman.', 'Mak Cik wants Ali to choose one drink.'),
        ask: g('Apakah soalan Mak Cik?', 'What does Mak Cik ask?'),
        options: ['Kamu mahu teh atau kopi?', 'Kamu mahu teh dan kopi?'], answer: 0,
        why: g('Atau memberi pilihan. Ali memilih satu.', 'Atau gives a choice. Ali chooses one.') },
      { type: 'choice', lesson: 'atau', text: g('Siti makan roti. Siti makan telur juga.', 'Siti eats bread. She eats an egg too.'), ask: RIGHT,
        options: ['Siti makan roti dan telur.', 'Siti makan roti atau telur.'], answer: 0,
        why: g('Siti makan dua makanan itu. Kita menggunakan dan, bukan atau.', 'Siti eats both foods. We use dan, not atau.') },
      { type: 'fill', lesson: 'tetapi', ask: CHOOSE,
        template: 'Waktu siang terang {0} waktu malam gelap.', bank: ['tetapi', 'dan', 'kerana'], answers: ['tetapi'],
        why: g('Terang dan gelap berlawanan, jadi kita menggunakan tetapi.', 'Light and dark are opposites, so we use tetapi.') },
      { type: 'choice', lesson: 'tetapi', fig: TINGGI, ask: g('Lihat gambar. Ayat manakah yang betul?', 'Look at the picture. Which sentence is right?'),
        options: ['Abang tinggi tetapi adik rendah.', 'Abang rendah tetapi adik tinggi.', 'Abang tinggi kerana adik rendah.'], answer: 0,
        why: g('Abang tinggi tetapi adik rendah. Tinggi dan rendah berlawanan.', 'Tall and short are opposites.') },
      { type: 'choice', lesson: 'kerana', ask: RIGHT,
        options: ['Mira memakai topi kerana hari panas.', 'Hari panas kerana Mira memakai topi.'], answer: 0,
        why: g('Hari panas ialah sebab Mira memakai topi. Sebabnya datang selepas kerana.', 'The hot day is the reason Mira wears a hat. The reason comes after kerana.') },
      { type: 'widget', lesson: 'kerana', text: g('Amin lapar. Dia belum makan.', 'Amin is hungry. He has not eaten yet.'), ask: JOIN,
        widget: { type: 'build', words: ['Amin', 'lapar', 'kerana', 'dia', 'belum', 'makan', '.'], extra: ['atau'] },
        why: g('“Amin lapar kerana dia belum makan.” Belum makan ialah sebab Amin lapar.', 'Not having eaten is the reason Amin is hungry.') },
    ],
    explain: [
      { q: g('Amin menulis, “Saya lapar kerana saya makan nasi.” Apakah yang salah? Mengapa?', 'Amin wrote, “Saya lapar kerana saya makan nasi.” What is wrong? Why?'),
        points: [g('Sebabnya di tempat yang salah.', 'The reason is in the wrong place.'),
          g('Amin makan nasi kerana dia lapar. Lapar ialah sebabnya.', 'Amin eats rice because he is hungry. Being hungry is the reason.'),
          g('Selepas kerana, kita menyebut sebabnya.', 'After kerana, we say the reason.')],
        model: g('Amin patut menulis, “Saya makan nasi kerana saya lapar.” Lapar ialah sebab Amin makan. Selepas kerana, kita menyebut sebabnya.', 'Amin should write, “Saya makan nasi kerana saya lapar.” Being hungry is the reason he eats. After kerana, we say the reason.') },
      { q: g('Mira menulis, “Abang rajin dan adik malas.” Kata hubung manakah yang lebih baik? Mengapa?', 'Mira wrote, “Abang rajin dan adik malas.” Which joining word is better? Why?'),
        points: [g('Tetapi lebih baik daripada dan.', 'Tetapi is better than dan.'),
          g('Rajin dan malas berlawanan.', 'Hardworking and lazy are opposites.'),
          g('Tetapi menyambung dua perkara yang berbeza atau berlawanan.', 'Tetapi joins two things that are different or opposite.')],
        model: g('Mira patut menulis, “Abang rajin tetapi adik malas.” Rajin dan malas berlawanan. Kita menggunakan tetapi untuk dua perkara yang berbeza. Dan hanya menambah perkara.', 'Mira should write, “Abang rajin tetapi adik malas.” Hardworking and lazy are opposites. We use tetapi for two things that are different. Dan only adds things.') },
    ],
    simulate: [
      { title: 'Mesin sambung',
        intro: g('Pilih dua ayat, kemudian pilih kata hubung. Tekan Tukar untuk menukar susunan. Adakah ayat itu masuk akal?', 'Choose two sentences, then a joining word. Tap Tukar to swap the order. Does the sentence make sense?'),
        widget: { type: 'hbg-sambung', sets: SETS },
        prompts: [
          g('Siti jatuh: cuba kerana. Kemudian tekan Tukar. Apakah yang berubah?', 'Siti jatuh: try kerana. Then tap Tukar. What changes?'),
          g('Abang dan adik: dengan tetapi, adakah susunan ayat penting?', 'Abang dan adik: with tetapi, does the order matter?'),
          g('Petang ini: apakah perbezaan antara dan dengan atau?', 'Petang ini: what is the difference between dan and atau?'),
        ] },
      { title: 'Pilih kata hubung',
        intro: g('Isi setiap tempat kosong dengan kata hubung yang betul.', 'Fill each gap with the right joining word.'),
        screens: [
          { type: 'fill', ask: CHOOSE, template: 'Saya ada sebatang pensel {0} sebuah buku.', bank: ALL4, answers: ['dan'],
            wrong: { atau: g('Atau memberi pilihan. Saya ada pensel, dan buku juga.', 'Atau gives a choice. I have a pencil, and a book too.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Pensel dan buku tidak berlawanan.', 'Tetapi is for things that are different. A pencil and a book are not opposites.'),
              kerana: g('Kerana memberi sebab. Buku bukan sebab saya ada pensel.', 'Kerana gives a reason. The book is not the reason I have a pencil.') },
            why: g('Saya ada sebatang pensel dan sebuah buku. Dan menambah satu lagi benda.', 'Dan adds one more thing.') },
          { type: 'fill', ask: CHOOSE, template: 'Kamu mahu duduk di hadapan {0} di belakang?', bank: ALL4, answers: ['atau'],
            wrong: { dan: g('Kamu tidak boleh duduk di dua tempat. Kamu perlu memilih.', 'You cannot sit in two places. You need to choose.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Soalan ini meminta kamu memilih.', 'Tetapi is for things that are different. This question asks you to choose.'),
              kerana: g('Kerana memberi sebab. Soalan ini tidak bertanya tentang sebab.', 'Kerana gives a reason. This question does not ask about a reason.') },
            why: g('Kamu mahu duduk di hadapan atau di belakang? Kamu memilih satu tempat.', 'You choose one place.') },
          { type: 'fill', ask: CHOOSE, template: 'Beg itu cantik {0} berat.', bank: ALL4, answers: ['tetapi'],
            wrong: { dan: g('Cantik itu baik. Berat itu tidak baik. Dua perkara ini sama jenis?', 'Pretty is good. Heavy is not good. Are they the same kind?'),
              atau: g('Atau memberi pilihan. Beg itu cantik, dan berat juga. Tiada pilihan.', 'Atau gives a choice. The bag is pretty, and heavy too. There is no choice.'),
              kerana: g('Kerana memberi sebab. Berat bukan sebab beg itu cantik.', 'Kerana gives a reason. Being heavy is not why the bag is pretty.') },
            why: g('Beg itu cantik tetapi berat. Cantik itu baik, berat itu tidak baik. Dua perkara ini berbeza.', 'Pretty is good, heavy is not. These two things are different.') },
          { type: 'fill', ask: CHOOSE, template: 'Jalan itu basah {0} hari hujan.', bank: ALL4, answers: ['kerana'],
            wrong: { dan: g('Dan hanya menambah perkara. Mengapakah jalan itu basah?', 'Dan only adds things. Why is the road wet?'),
              atau: g('Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Hujan dan jalan basah tidak berlawanan.', 'Tetapi is for things that are different. Rain and a wet road are not opposites.') },
            why: g('Jalan itu basah kerana hari hujan. Hujan ialah sebabnya.', 'The rain is the reason.') },
          { type: 'fill', ask: CHOOSE, template: 'Kami tidak pergi ke taman {0} hari hujan.', bank: ALL4, answers: ['kerana'],
            wrong: { dan: g('Dan hanya menambah perkara. Mengapakah kami tidak pergi?', 'Dan only adds things. Why did we not go?'),
              atau: g('Atau memberi pilihan. Di sini tiada pilihan.', 'Atau gives a choice. There is no choice here.'),
              tetapi: g('Tetapi untuk perkara yang berbeza. Hujan ialah sebab kami tidak pergi.', 'Tetapi is for things that are different. The rain is why we did not go.') },
            why: g('Kami tidak pergi ke taman kerana hari hujan. Hujan ialah sebabnya.', 'The rain is the reason.') },
        ] },
      { title: 'Dua ayat menjadi satu',
        intro: g('Sambungkan dua ayat menjadi satu ayat. Ada satu kata yang tidak sesuai.', 'Join two sentences into one. One word does not belong.'),
        screens: [
          { type: 'widget', text: g('Saya suka kucing. Saya suka arnab.', 'I like cats. I like rabbits.'), ask: JOIN,
            widget: { type: 'build', words: ['Saya', 'suka', 'kucing', 'dan', 'arnab', '.'], alts: [['Saya', 'suka', 'arnab', 'dan', 'kucing', '.']], extra: ['tetapi'],
              wrong: { tetapi: g('Tetapi untuk perkara yang berbeza. Di sini saya suka satu lagi haiwan.', 'Tetapi is for things that are different. Here I just like one more animal.') } },
            why: g('“Saya suka kucing dan arnab.” Dan menambah satu lagi haiwan.', 'Dan adds one more animal.') },
          { type: 'widget', text: g('Kamu mahu roti? Kamu mahu nasi?', 'Do you want bread? Do you want rice?'), ask: JOIN,
            widget: { type: 'build', words: ['Kamu', 'mahu', 'roti', 'atau', 'nasi', '?'], alts: [['Kamu', 'mahu', 'nasi', 'atau', 'roti', '?']], extra: ['dan'],
              wrong: { dan: g('Dengan dan, kamu mendapat roti dan nasi. Soalan ini memberi pilihan.', 'With dan, you would get bread and rice. This question gives a choice.') } },
            why: g('“Kamu mahu roti atau nasi?” Atau memberi pilihan.', 'Atau gives a choice.') },
          { type: 'widget', text: g('Pensel itu panjang. Pemadam itu pendek.', 'The pencil is long. The eraser is short.'), ask: JOIN,
            widget: { type: 'build', words: ['Pensel', 'itu', 'panjang', 'tetapi', 'pemadam', 'itu', 'pendek', '.'], alts: [['Pemadam', 'itu', 'pendek', 'tetapi', 'pensel', 'itu', 'panjang', '.']], extra: ['kerana'],
              hint: g('Mulakan dengan pensel itu.', 'Start with the pencil.'),
              wrong: { kerana: g('Kerana memberi sebab. Pemadam pendek bukan sebab pensel panjang.', 'Kerana gives a reason. A short eraser is not why the pencil is long.') } },
            why: g('“Pensel itu panjang tetapi pemadam itu pendek.” Panjang dan pendek berlawanan.', 'Long and short are opposites.') },
          { type: 'widget', text: g('Adik tidur. Dia mengantuk.', 'The little one is asleep. She is sleepy.'), ask: JOIN,
            widget: { type: 'build', words: ['Adik', 'tidur', 'kerana', 'dia', 'mengantuk', '.'], extra: ['tetapi'],
              hint: g('Mulakan dengan apa yang berlaku. Kemudian sebut sebabnya.', 'Start with what happens. Then say the reason.'),
              wrong: { tetapi: g('Tetapi untuk perkara yang berbeza. Tidur dan mengantuk tidak berlawanan.', 'Tetapi is for things that are different. Sleeping and being sleepy are not opposites.') } },
            why: g('“Adik tidur kerana dia mengantuk.” Mengantuk ialah sebabnya.', 'Being sleepy is the reason.') },
          { type: 'widget', text: g('Hari panas. Amin memakai baju sejuk.', 'It is a hot day. Amin is wearing a jacket.'), ask: JOIN,
            widget: { type: 'build', words: ['Hari', 'panas', 'tetapi', 'Amin', 'memakai', 'baju', 'sejuk', '.'], extra: ['kerana'],
              hint: g('Mulakan dengan hari panas.', 'Start with the hot day.'),
              wrong: { kerana: g('Adakah hari panas sebab Amin memakai baju sejuk? Bunyinya pelik.', 'Is the hot day the reason Amin wears a jacket? That sounds odd.') } },
            why: g('“Hari panas tetapi Amin memakai baju sejuk.” Ini berbeza daripada biasa.', 'This is different from what we expect.') },
        ] },
    ],
  });
})();
