/* NasLearn · Malay · Membaca dan memahami (Primary 2 reading comprehension)
   Read a short passage (petikan) of three to five simple sentences and go back
   to it for the answer: siapa and apa (lesson 1), di mana and bila (lesson 2),
   betul atau salah and urutan with selepas itu and akhirnya (lesson 3),
   mengapa with kerana, bagaimana, and the meaning of a new word from the
   sentences around it (lesson 4). The question words themselves are taught in
   Kata tanya (b-tanya); here they say what to look for in the passage.
   Real mistakes worked on: answering from the picture or from what she would
   do rather than from the passage; a word from the passage that answers a
   different question (a place for bila, a person for bagaimana); mixing up
   who did what; a sentence that is close but not true (dua for tiga); the
   result taken for the reason.
   Every passage is on the screen with its question. Pictures show the setting
   only and never the answer.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips. Passages, options,
   chips and sort items are Malay only.
   Topic widgets (prefix fhm):
     fhm-cari  the passage, one numbered sentence to a line; tap the sentence
               that holds the answer. When it is right, the answer words are
               underlined. A line under the passage says what each tap did.
     fhm-soal  Play: a passage with six question words. Tap a question word to
               see a question, then tap the sentence that answers it. Unmarked.
   Topic scenes (fhm-*): a market stall, sports day, an empty park, rain
   through a window, a crying toddler in a room. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="fhm-hl">${t}</span>`;
  const ans = (t) => `<span class="fhm-ans">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const qa = (rows) => box(`<div class="fhm-qa">${rows.map(([tag, h]) => `<p><span class="fhm-tag">${tag}</span>${h}</p>`).join('')}</div>`);
  const steps = (rows) => box(`<div class="fhm-steps">${rows.map(([a, b]) => `<div class="fhm-step"><b>${a}</b><span>${b}</span></div>`).join('')}</div>`);
  /** A passage in a box, for a screen's text, so it stays on screen with its question and is read aloud. */
  const pass = (p) => `<span class="fhm-pass">${p.t ? `<span class="fhm-pt">${p.t}</span>` : ''}${p.s.join(' ')}</span>`;
  const cari = (p, more) => Object.assign({ type: 'fhm-cari', title: p.t, sents: p.s }, more);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');

  S.css('b-faham', `
.fhm-pass{display:block;background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);border-radius:var(--radius);padding:11px 14px 12px;font-size:20px;line-height:1.55;color:var(--ink)}
.fhm-pt,.fhm-ft{display:block;font-size:16px;font-weight:700;color:var(--subj);margin-bottom:2px}
.fhm-hl{color:var(--subj);font-weight:700;border-bottom:2.5px solid var(--subj);padding:0 1px}
.fhm-ans{font-weight:700;border-bottom:3px double var(--ok)}
.fhm{display:grid;gap:10px;width:100%}
.fhm-sents{display:grid;gap:6px}
.fhm-s{appearance:none;display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;align-items:start;width:100%;margin:0;text-align:left;font:400 20px/1.4 var(--text);color:var(--ink);background:transparent;border:1.5px solid var(--line);border-radius:10px;min-height:48px;padding:9px 12px 9px 9px;cursor:pointer;touch-action:manipulation;transition:border-color .12s,background .12s}
.fhm-s:hover{border-color:var(--ink3)}
.fhm-n{display:grid;place-items:center;width:26px;height:26px;margin-top:1px;border-radius:50%;background:var(--soft);color:var(--subj);font:700 14px/1 var(--text)}
.fhm-s[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj)}
.fhm-s[aria-pressed=true] .fhm-n{background:var(--subj);color:var(--paper)}
.fhm-s.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 13%,var(--paper));box-shadow:inset 0 0 0 1px var(--ok)}
.fhm-s.right .fhm-n{background:var(--ok);color:var(--paper)}
.fhm-s.right .fhm-k{font-weight:700;border-bottom:3px solid var(--ok)}
.fhm-s.wrong{border-color:color-mix(in srgb,var(--shu) 70%,var(--line));background:color-mix(in srgb,var(--shu) 8%,var(--paper));box-shadow:none}
.fhm-s.wrong .fhm-n{background:color-mix(in srgb,var(--shu) 16%,var(--paper));color:var(--shu)}
.fhm.lock .fhm-s,.fhm.lock .fhm-w{pointer-events:none}
.fhm-note{font-size:16.5px;line-height:1.4;color:var(--ink2);min-height:24px}
.fhm-words{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.fhm-w{appearance:none;font:700 18px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.fhm-w[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1px var(--subj);color:var(--subj)}
.fhm-w.done::after{content:"✓";margin-left:6px;color:var(--ok)}
.fhm-card{padding:10px 14px;border-radius:var(--radius);background:var(--bg2);min-height:56px;font:700 20px/1.35 var(--text)}
.fhm-card .gloss{font-weight:400}
.fhm-qa{display:grid;gap:10px;font-size:20px;line-height:1.45;width:100%}
.fhm-tag{display:block;font:700 14px var(--text);color:var(--ink3);margin-bottom:1px}
.fhm-verdict{display:inline-block;margin-left:6px;padding:0 10px;border-radius:999px;border:1.5px solid var(--shu);color:var(--shu);font-size:16px;font-weight:700;line-height:1.6}
.fhm-steps{display:grid;gap:8px;width:100%}
.fhm-step{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:center;gap:10px;padding:9px 12px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.fhm-step b{font-size:17px;line-height:1.25;color:var(--subj)}
.fhm-step span{font-size:18px;line-height:1.35}
.fhm-line{font-size:23px;line-height:1.5;text-align:center}
.pic-svg .fhm-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .fhm-tear{fill:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.pic-svg .fhm-wheel{fill:none;stroke:var(--ink2);stroke-width:2.6}
.pic-svg .fhm-lane{stroke:var(--line2);stroke-width:2;stroke-dasharray:8 8}
@media(max-width:520px){.fhm-pass,.fhm-s{font-size:19px}.fhm-step{grid-template-columns:92px minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.fhm-s{transition:none}}
`);

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const nm = (x, t) => `<text class="fhm-name" x="${x}" y="167">${t}</text>`;
  const f1 = (v) => (+v).toFixed(1);
  const FISH = (x, y) => `<g transform="translate(${x} ${y}) scale(.5)"><path class="paper" d="M17 0l19-14v28z"/><path class="paper" d="M-32 0q25-28 52 0q-27 28-52 0z"/><circle class="dot" cx="-17" cy="-2" r="3"/><path class="ink" d="M-5 -10q6 10 0 20"/></g>`;

  // A market stall with fish, vegetables and fruit, and Emak and Siti in front of it.
  let awn = 'M150 30H332V48';
  for (let x = 332; x > 150; x -= 26) awn += `Q${x - 13} 62 ${x - 26} 48`;
  const PASAR_S = GR + `<path class="dye" d="${awn}Z"/><path class="ink" d="M160 52V150M322 52V150"/>`
    + '<rect class="fill" x="154" y="104" width="174" height="12" rx="2"/><path class="ink" d="M166 116v34M316 116v34"/>'
    + FISH(178, 97) + FISH(210, 97) + FISH(194, 85) + FISH(178, 74)
    + '<path class="ink" d="M240 104l4-22M250 104l2-26M260 104l-3-22"/><path class="dye" d="M244 84c-10-6-12-18-6-22 8 4 10 14 6 22zM252 80c-4-12 0-24 7-24 3 10 0 20-7 24zM257 84c2-12 12-18 17-14-2 8-8 14-17 14z"/>'
    + '<circle class="kin" cx="284" cy="96" r="8"/><circle class="shu" cx="301" cy="96" r="8"/><circle class="kin" cx="317" cy="96" r="7"/><circle class="shu" cx="292" cy="82" r="7"/><circle class="kin" cx="309" cy="82" r="7"/>'
    + P(62, FLOOR, 1.12, { hair: 'long' }) + P(114, FLOOR, 0.84, { hair: 'long' }) + nm(62, 'Emak') + nm(114, 'Siti');

  // Sports day: bunting, three runners with bibs, a finish post. No names, no clock.
  let flags = '<path class="ink" d="M10 16Q170 46 330 16"/>';
  ['dye', 'kin', 'shu', 'dye', 'kin', 'shu', 'dye', 'kin', 'shu'].forEach((c, k) => {
    const t = (k + 0.5) / 9, x = (1 - t) * (1 - t) * 10 + 2 * (1 - t) * t * 170 + t * t * 330, y = (1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 46 + t * t * 16;
    flags += `<path class="${c}" d="M${f1(x - 8)} ${f1(y)}L${f1(x + 8)} ${f1(y)}L${f1(x)} ${f1(y + 16)}Z"/>`;
  });
  const runner = (x, o) => P(x, FLOOR, 0.92, Object.assign({ run: true }, o)) + `<rect class="paper" x="${x - 6}" y="${f1(FLOOR - 40)}" width="12" height="10" rx="2"/>`;
  const SUKAN_S = flags + GR + '<line class="fhm-lane" x1="10" y1="163" x2="330" y2="163"/>'
    + '<path class="ink" d="M318 150V72"/><path class="shu" d="M318 72h16v11h-16z"/>'
    + runner(84) + runner(160, { hair: 'long' }) + runner(236)
    + '<path class="ink" d="M44 140h14M40 148h10M120 140h14M196 140h14" opacity=".55"/>';

  // An empty park: a tree, a bench, a ball under it and a bicycle. Nobody in it.
  const TAMAN_S = '<circle class="kin" cx="302" cy="32" r="15"/>' + GR
    + '<rect class="fill" x="51" y="88" width="14" height="62" rx="2"/><circle class="dye" cx="58" cy="68" r="32"/>'
    + '<rect class="dye" x="114" y="98" width="110" height="9" rx="2"/><rect class="dye" x="108" y="120" width="122" height="9" rx="2"/><path class="ink" d="M122 107v43M216 107v43M122 129v21M216 129v21"/>'
    + '<circle class="kin" cx="170" cy="142" r="8"/>'
    + '<circle class="fhm-wheel" cx="256" cy="136" r="14"/><circle class="fhm-wheel" cx="304" cy="136" r="14"/><path class="ink" d="M256 136l14-26h22l12 26M270 110l9 26h-23M292 110l-3-10M283 100h12M270 110l-3-8M262 102h10"/>';

  // Rain through a window.
  const cloud = (x, y) => `<path class="soft" d="M${x} ${y}c0-12 12-18 24-14 6-10 24-12 32 0 14-4 26 6 22 18H${x}z"/><path class="ink" d="M${x} ${y}c0-12 12-18 24-14 6-10 24-12 32 0 14-4 26 6 22 18H${x}z"/>`;
  const HUJAN_S = '<rect class="paper" x="60" y="14" width="220" height="118" rx="4"/>' + cloud(78, 50) + cloud(184, 44)
    + [[88, 66], [110, 84], [132, 64], [150, 98], [96, 106], [196, 60], [222, 80], [248, 62], [206, 104], [258, 100], [128, 116], [236, 118]].map(([x, y]) => `<path class="ink" d="M${x} ${y}l-4 10"/>`).join('')
    + '<path class="ink" d="M170 14v118M60 73h220"/><rect class="fill" x="48" y="132" width="244" height="10" rx="2"/>'
    + '<path class="dye" d="M246 132l-4-16h26l-4 16z"/><path class="dye" d="M255 116c-8-6-10-16-4-20 6 4 8 12 4 20zM257 116c2-10 10-16 15-12-2 8-8 12-15 12z"/>';

  // A toddler crying in a room with toys on the floor. No food or bottle.
  const CRY = (x, k) => `<g transform="translate(${x} ${FLOOR}) scale(${k})">
      <circle class="paper" cx="0" cy="-62" r="13"/>
      <path class="dye" d="M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>
      <path class="ink" d="M-8 -63q2.5 1.8 5 0M3 -63q2.5 1.8 5 0M-4 -53q4 -3.5 8 0"/>
      <path class="fhm-tear" d="M-8 -59c-2.4 3.6-2.4 6 0 6.8 2.4-.8 2.4-3.2 0-6.8zM8 -59c-2.4 3.6-2.4 6 0 6.8 2.4-.8 2.4-3.2 0-6.8z"/>
      <path class="fill" d="M-12 -46h24l4 30h-32z"/>
      <path class="ink" d="M-12 -42l-9 14M12 -42l9 14M-7 -16l-4 16M7 -16l4 16"/></g>`;
  const ADIK_S = '<rect class="paper" x="236" y="16" width="84" height="64" rx="3"/><path class="ink" d="M278 16v64M236 48h84"/><circle class="kin" cx="256" cy="32" r="6"/>'
    + GR + CRY(132, 1.2)
    + '<rect class="kin" x="204" y="134" width="16" height="16" rx="2"/><rect class="shu" x="222" y="134" width="16" height="16" rx="2"/><rect class="dye" x="213" y="118" width="16" height="16" rx="2"/>'
    + nm(132, 'Adik');

  S.scene('fhm-pasar', PASAR_S);
  S.scene('fhm-sukan', SUKAN_S);
  S.scene('fhm-taman', TAMAN_S);
  S.scene('fhm-hujan', HUJAN_S);
  S.scene('fhm-adik', ADIK_S);

  /* ---------- shared: one sentence of the passage as a button ---------- */
  const sentHTML = (s, key) => (key && s.includes(key) ? esc(s).replace(esc(key), () => `<span class="fhm-k">${esc(key)}</span>`) : esc(s));
  const sentBtn = (s, i) => `<button type="button" class="fhm-s" data-i="${i}" aria-pressed="false" aria-label="Ayat ${i + 1}: ${esc(s)}"><span class="fhm-n" aria-hidden="true">${i + 1}</span><span class="fhm-t">${esc(s)}</span></button>`;

  /* ---------- fhm-cari: tap the sentence that holds the answer ----------
     cfg: title (optional), sents ['…', …] (the passage, one sentence each, in order),
          answer (index of the sentence that holds the answer), key ('words' in that sentence
          to underline once it is right), notes { index: 'why this sentence is not the one' }.
     Tap a sentence to choose it; tap another to move the choice; tap it again to let it go.
     The line under the passage says what each tap did. */
  S.widget('fhm-cari', (host, cfg, ctx) => {
    const sents = cfg.sents || [];
    const want = cfg.answer;
    let sel = null, locked = false;
    const w = el('div', 'fhm');
    w.innerHTML = `${cfg.title ? `<div class="fhm-ft">${esc(cfg.title)}</div>` : ''}<div class="fhm-sents" role="group" aria-label="Petikan">${sents.map(sentBtn).join('')}</div><div class="fhm-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const btns = [...w.querySelectorAll('.fhm-s')], note = w.querySelector('.fhm-note');
    const say = (ms, en) => { note.innerHTML = g(ms, en); };
    const paint = () => btns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === sel)));
    const markRight = () => {
      btns.forEach((b, i) => {
        b.classList.remove('wrong'); b.classList.toggle('right', i === want); b.setAttribute('aria-pressed', 'false');
        b.querySelector('.fhm-t').innerHTML = sentHTML(sents[i], i === want ? cfg.key : '');
      });
    };
    say('Tekan ayat yang ada jawapannya.', 'Tap the sentence that holds the answer.');
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.fhm-s'); if (!b || locked) return;
      const i = +b.dataset.i;
      btns.forEach((x) => x.classList.remove('wrong', 'right'));
      if (sel === i) { sel = null; say('Tiada ayat yang dipilih. Tekan ayat yang ada jawapannya.', 'No sentence is chosen. Tap the sentence that holds the answer.'); }
      else {
        sel = i;
        say(`Kamu memilih ayat ${i + 1}. Tekan ayat lain untuk menukarnya.`, `You chose sentence ${i + 1}. Tap another sentence to change it.`);
        if (S.pref('readAloud', false)) S.speak(sents[i]);
      }
      S.sfx('tap'); paint(); ctx.changed();
    });
    // Enter on a sentence chooses it; it does not press the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.fhm-s')) ev.stopPropagation(); });
    return {
      speak: () => `${cfg.title ? cfg.title + '. ' : ''}${sents.join(' ')}`,
      ready: () => sel != null,
      check() {
        if (sel === want) {
          markRight();
          if (cfg.key) say(`Ayat ${want + 1} ada jawapannya. Lihat perkataan yang bergaris.`, `Sentence ${want + 1} holds the answer. Look at the underlined words.`);
          else say(`Ayat ${want + 1} ada jawapannya.`, `Sentence ${want + 1} holds the answer.`);
          return { ok: true };
        }
        btns[sel].classList.add('wrong');
        say(`Ayat ${sel + 1} tidak ada jawapannya.`, `Sentence ${sel + 1} does not hold the answer.`);
        return { ok: false, msg: (cfg.notes && cfg.notes[sel]) || g('Baca soalan sekali lagi. Cari perkataan dari soalan dalam petikan.', 'Read the question again. Look for its words in the passage.') };
      },
      retry() {
        btns.forEach((b) => b.classList.remove('wrong', 'right'));
        sel = null; paint();
        say('Cuba lagi. Tekan ayat lain.', 'Try again. Tap another sentence.');
      },
      reveal() {
        sel = want; markRight();
        say(`Inilah ayat yang ada jawapannya: ayat ${want + 1}.`, `Here is the sentence that holds the answer: sentence ${want + 1}.`);
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });

  /* ---------- fhm-soal: one passage, six question words (Play) ----------
     cfg: title, sents, qs [{ w: 'siapa', q: 'Siapakah …?', en: 'Who …?', a: index, key: 'words' }].
     Tap a question word to see its question, then tap the sentence that answers it. A found
     question gets a tick. It does not mark. */
  S.widget('fhm-soal', (host, cfg) => {
    const sents = cfg.sents || [], qs = cfg.qs || [];
    let pick = null, right = null, wrong = null, locked = false;
    const found = new Set();
    const w = el('div', 'fhm');
    w.innerHTML = `<div class="fhm-words" role="group" aria-label="Kata tanya">${qs.map((x, i) => `<button type="button" class="fhm-w" data-q="${i}" aria-pressed="false">${esc(x.w)}</button>`).join('')}</div>
      <div class="fhm-card" aria-live="polite"></div>
      ${cfg.title ? `<div class="fhm-ft">${esc(cfg.title)}</div>` : ''}<div class="fhm-sents" role="group" aria-label="Petikan">${sents.map(sentBtn).join('')}</div>
      <div class="fhm-note" aria-live="polite"></div>`;
    host.appendChild(w);
    const chips = [...w.querySelectorAll('.fhm-w')], btns = [...w.querySelectorAll('.fhm-s')];
    const card = w.querySelector('.fhm-card'), note = w.querySelector('.fhm-note');
    let said = ['Tekan satu kata tanya untuk melihat soalan.', 'Tap a question word to see a question.'];
    function paint() {
      chips.forEach((c, i) => { c.setAttribute('aria-pressed', String(i === pick)); c.classList.toggle('done', found.has(i)); });
      card.innerHTML = pick == null ? g('Soalan akan muncul di sini.', 'The question will show here.') : g(esc(qs[pick].q), esc(qs[pick].en));
      btns.forEach((b, i) => {
        b.classList.toggle('right', i === right); b.classList.toggle('wrong', i === wrong);
        b.querySelector('.fhm-t').innerHTML = sentHTML(sents[i], i === right && pick != null ? qs[pick].key : '');
      });
      note.innerHTML = g(said[0], said[1]);
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('.fhm-w'), b = ev.target.closest('.fhm-s');
      if (c) {
        pick = +c.dataset.q; right = null; wrong = null;
        said = ['Sekarang tekan ayat yang menjawab soalan ini.', 'Now tap the sentence that answers this question.'];
        if (S.pref('readAloud', false)) S.speak(qs[pick].q);
      } else if (b) {
        const i = +b.dataset.i;
        if (pick == null) said = ['Tekan satu kata tanya dahulu.', 'Tap a question word first.'];
        else if (i === qs[pick].a) {
          right = i; wrong = null; found.add(pick);
          said = found.size === qs.length
            ? [`Ya, ayat ${i + 1} menjawab soalan ini. Kamu sudah menjawab semua soalan.`, `Yes, sentence ${i + 1} answers it. You have answered every question.`]
            : [`Ya, ayat ${i + 1} menjawab soalan ini. Lihat perkataan yang bergaris. Cuba kata tanya yang lain.`, `Yes, sentence ${i + 1} answers it. Look at the underlined words. Try another question word.`];
        } else {
          wrong = i; right = null;
          said = [`Ayat ${i + 1} tidak menjawab soalan ini. Cuba ayat yang lain.`, `Sentence ${i + 1} does not answer this question. Try another sentence.`];
        }
      } else return;
      S.sfx('tap'); paint();
    });
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.fhm-s,.fhm-w')) ev.stopPropagation(); });
    paint();
    return {
      speak: () => (pick == null ? qs.map((x) => x.w).join(', ') + '. ' : qs[pick].q + ' ') + sents.join(' '),
      ready: () => true,
      check: () => ({ ok: true }),
      retry() {},
      reveal() { if (pick == null) pick = 0; right = qs[pick].a; wrong = null; found.add(pick); said = ['Inilah ayat yang menjawab soalan ini.', 'Here is the sentence that answers this question.']; paint(); },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); },
      destroy() {},
    };
  });
  void plain;

  /* ---------- the passages ---------- */
  const PASAR = { t: 'Ke pasar', s: ['Pada hari Sabtu, Siti pergi ke pasar bersama emak.', 'Emak membeli tiga ekor ikan.', 'Siti membawa beg sayur.', 'Mereka bertemu dengan Cikgu Rahmah.', 'Selepas itu, mereka menaiki bas pulang ke rumah.'] };
  const KELAS = { t: 'Membersihkan kelas', s: ['Pada hari Jumaat, murid membersihkan kelas.', 'Ali menyapu lantai.', 'Mira membersihkan papan putih.', 'Amin menyusun buku di atas meja.', 'Cikgu Aminah gembira melihat kelas yang bersih.'] };
  const KUCING = { t: 'Kucing saya', s: ['Saya ada seekor kucing bernama Comel.', 'Bulunya putih dan matanya biru.', 'Comel suka bermain bola.', 'Pada waktu malam, Comel tidur di dalam bakul.'] };
  const TAMAN = { t: 'Di taman', s: ['Pada waktu petang, Amin, Mira dan ayah pergi ke taman.', 'Amin bermain bola.', 'Mira menaiki basikal.', 'Ayah duduk di bangku.'] };
  const SUKAN = { t: 'Hari Sukan', s: ['Hari Sukan sekolah kami pada hari Jumaat.', 'Semua murid berkumpul di padang.', 'Perlumbaan bermula pada pukul lapan pagi.', 'Ali berlari paling laju.', 'Dia mendapat sebuah piala.'] };
  const HUJAN = { t: 'Hari hujan', s: ['Pagi tadi, hujan turun dengan lebat.', 'Amin tidak dapat bermain di padang.', 'Dia membaca buku di perpustakaan.', 'Pada waktu rehat, hujan berhenti.'] };
  const NENEK = { t: 'Ke rumah nenek', s: ['Pada hari Ahad, Mira pergi ke rumah nenek.', 'Nenek tinggal di Tampines.', 'Nenek memasak mi goreng untuk Mira.', 'Pada waktu petang, mereka berjalan di taman.'] };
  const PAGI = { t: 'Pagi Isnin', s: ['Amin bangun pada pukul enam pagi.', 'Dia mandi dan memakai baju sekolah.', 'Selepas itu, dia makan roti dan minum susu.', 'Akhirnya, ayah menghantar Amin ke sekolah.'] };
  const ADIK = { t: 'Adik menangis', s: ['Adik menangis di dalam bilik.', 'Dia menangis kerana dia lapar.', 'Kakak membuat susu untuk adik.', 'Selepas minum susu, adik tersenyum.'] };
  const SEKOLAH = { t: 'Ke sekolah', s: ['Setiap pagi, Siti dan abang pergi ke sekolah.', 'Mereka berjalan kaki kerana rumah mereka dekat dengan sekolah.', 'Mereka sampai di sekolah sebelum pukul tujuh.', 'Siti suka berjalan bersama abang.'] };
  const LICIN = { t: 'Ali terjatuh', s: ['Ali menaiki basikal di taman.', 'Jalan di taman itu licin kerana hujan.', 'Ali terjatuh dan lututnya luka.', 'Ayah membawa Ali pulang dan membersihkan lukanya.'] };
  const RIUH = { t: 'Cikgu keluar', s: ['Cikgu keluar dari kelas sebentar.', `Kelas itu menjadi ${hl('riuh')}.`, 'Murid bercakap dan ketawa dengan kuat.', 'Apabila cikgu masuk, semua murid diam.'] };
  const KENYANG = { t: 'Kek untuk adik', s: ['Mira makan dua pinggan nasi.', `Dia tidak mahu makan kek kerana perutnya ${hl('kenyang')}.`, 'Dia menyimpan kek itu untuk adik.'] };
  const KEK = { t: 'Membuat kek', s: ['Pada hari Ahad, Siti membuat kek bersama nenek.', 'Nenek memecahkan tiga biji telur.', 'Siti mengacau tepung dan gula.', 'Kek itu siap pada waktu petang.'] };
  const PANTAI = { t: 'Di pantai', s: ['Pada hari Sabtu, keluarga Amin pergi ke pantai.', 'Amin membina istana pasir.', 'Kakak berenang di laut.', 'Ayah membaca buku di bawah pokok.'] };
  const PAYUNG = { t: 'Payung Mira', s: ['Pada pagi Isnin, Mira pergi ke sekolah.', 'Dia membawa payung kerana langit gelap.', 'Di sekolah, dia bermain dengan Siti.'] };
  const REHAT = { t: 'Waktu rehat', s: ['Pada pukul sepuluh pagi, loceng berbunyi.', 'Siti dan Mira pergi ke kantin.', 'Mereka duduk di meja dekat tingkap.', 'Siti membeli mi goreng kerana dia lapar.', 'Selepas makan, mereka berjalan kaki ke perpustakaan.'] };

  const PASAR_P = pic('fhm-pasar', 'Emak dan Siti di sebuah gerai di pasar. Di atas meja ada ikan, sayur dan buah.');
  const TF = g('Setiap ayat ini betul atau salah?', 'Is each sentence true or false?');
  const TAP = (ms, en) => g(`${ms} Tekan ayat yang ada jawapannya.`, `${en} Tap the sentence that holds the answer.`);
  const ORDER = g('Susun ayat ini mengikut urutan dalam petikan.', 'Put these sentences in the order of the passage.');

  window.Studio.topic({
    id: 'b-faham', subject: 'malay', title: 'Membaca dan memahami',
    unit: 'Membaca dan menulis',
    blurb: g('Baca petikan pendek dan cari jawapannya: siapa, apa, di mana, bila, mengapa dan bagaimana. Semak ayat betul atau salah, susun mengikut urutan, dan cari makna perkataan baru.',
      'Read short passages and find the answers to who, what, where, when, why and how. Check whether a sentence is true or false, put things in order, and work out new words.'),
    badge: { name: 'Pembaca cekap', glyph: 'star' },
    lessons: [
      {
        id: 'siapa-apa', title: 'Siapa dan apa?', mins: 5,
        goal: g('Cari jawapan dalam petikan untuk soalan siapa dan apa.', 'Find the answer in the passage for who and what questions.'),
        screens: [
          { type: 'choice', fig: PASAR_P, text: pass({ t: PASAR.t, s: PASAR.s.slice(0, 2) }),
            ask: g('Apakah yang dibeli oleh emak?', 'What did Mum buy?'),
            options: ['ikan', 'buah', 'sayur'], answer: 0, cols: true,
            wrong: { 1: g('Ada buah dalam gambar, tetapi gambar tidak memberitahu apa yang dibeli oleh emak. Baca petikan.', 'There is fruit in the picture, but the picture does not tell what Mum bought. Read the passage.'),
              2: g('Ada sayur di gerai itu. Adakah petikan menyebut sayur?', 'There are vegetables at the stall. Does the passage talk about vegetables?') },
            hint: g('Cari perkataan membeli dalam petikan.', 'Find the word membeli (bought) in the passage.'),
            why: g('Petikan berkata, “Emak membeli tiga ekor ikan.” Jawapannya ada dalam petikan.', 'The passage says Mum bought three fish. The answer is in the passage.') },
          { type: 'say', title: 'Jawapan dalam petikan',
            text: g(`Ayat yang kita baca ialah ${term('petikan')}. Jawapan ada dalam petikan, bukan dalam gambar.`, 'The sentences we read are a passage. The answer is in the passage, not in the picture.'),
            fig: qa([['Soalan', 'Apakah yang dibeli oleh emak?'], ['Petikan', `Emak membeli tiga ekor ${hl('ikan')}.`]]) },
          { type: 'widget', ask: TAP('Siapakah yang menyapu lantai?', 'Who swept the floor?'),
            widget: cari(KELAS, { answer: 1, key: 'Ali',
              notes: { 0: g('Ayat ini tentang semua murid. Cari perkataan menyapu.', 'This sentence is about all the pupils. Look for the word menyapu (swept).'),
                2: g('Ayat ini tentang papan putih. Cari perkataan menyapu.', 'This sentence is about the whiteboard. Look for the word menyapu.'),
                3: g('Ayat ini tentang buku. Cari perkataan menyapu.', 'This sentence is about books. Look for the word menyapu.'),
                4: g('Ayat ini tentang Cikgu Aminah. Adakah dia menyapu lantai?', 'This sentence is about Cikgu Aminah. Did she sweep the floor?') } }),
            hint: g('Cari perkataan menyapu dalam petikan.', 'Find the word menyapu in the passage.'),
            why: g('“Ali menyapu lantai.” Perkataan menyapu lantai ada dalam soalan dan dalam ayat ini.', 'The words menyapu lantai (swept the floor) are in the question and in this sentence.') },
          { type: 'choice', text: pass(KELAS), ask: g('Siapakah yang membersihkan papan putih?', 'Who cleaned the whiteboard?'),
            options: ['Mira', 'Ali', 'Cikgu Aminah'], answer: 0,
            wrong: { 1: g('Ali ada dalam petikan, tetapi Ali menyapu lantai. Baca ayat tentang papan putih.', 'Ali is in the passage, but Ali swept the floor. Read the sentence about the whiteboard.'),
              2: g('Cikgu Aminah melihat kelas yang bersih. Adakah dia membersihkan papan putih?', 'Cikgu Aminah looked at the clean class. Did she clean the whiteboard?') },
            hint: g('Cari perkataan papan putih dalam petikan. Siapakah di sebelahnya?', 'Find the words papan putih (whiteboard) in the passage. Who is next to them?'),
            why: g('“Mira membersihkan papan putih.” Setiap murid membuat kerja yang berbeza.', 'Mira cleaned the whiteboard. Each pupil did a different job.') },
          { type: 'say', title: 'Perkataan yang sama',
            text: g('Cari perkataan dalam soalan yang sama dengan perkataan dalam petikan. Jawapannya dekat dengan perkataan itu.', 'Find words in the question that are the same as words in the passage. The answer is close to them.'),
            fig: qa([['Soalan', `Siapakah yang ${hl('membersihkan papan putih')}?`], ['Petikan', `${ans('Mira')} ${hl('membersihkan papan putih')}.`]]) },
          { type: 'choice', text: pass(KUCING), ask: g('Apakah warna bulu Comel?', 'What colour is Comel’s fur?'),
            options: ['putih', 'biru', 'hitam'], answer: 0, cols: true,
            wrong: { 1: g('Biru ada dalam petikan, tetapi biru ialah warna mata Comel. Baca ayat tentang bulu.', 'Blue is in the passage, but blue is the colour of Comel’s eyes. Read the part about the fur.'),
              2: g('Ramai kucing berbulu hitam. Tetapi apakah yang ditulis dalam petikan?', 'Lots of cats have black fur. But what does the passage say?') },
            hint: g('Cari perkataan bulu dalam petikan.', 'Find the word bulu (fur) in the passage.'),
            why: g('“Bulunya putih dan matanya biru.” Bulu Comel berwarna putih.', 'Comel’s fur is white. Blue is the colour of the eyes.') },
          { type: 'fill', fig: pic('cat', 'Seekor kucing duduk di atas tikar.'), text: pass(KUCING),
            ask: g('Isi tempat kosong dengan perkataan dari petikan.', 'Fill the gap with a word from the passage.'),
            template: 'Comel suka bermain {0}.', bank: ['bola', 'bakul', 'benang'], answers: ['bola'],
            wrong: { bakul: g('Bakul ada dalam petikan, tetapi bakul ialah tempat Comel tidur.', 'Bakul (basket) is in the passage, but it is where Comel sleeps.'),
              benang: g('Ramai kucing suka bermain benang. Adakah petikan menyebut benang?', 'Lots of cats like to play with yarn. Does the passage talk about yarn?') },
            hint: g('Cari perkataan bermain dalam petikan.', 'Find the word bermain (play) in the passage.'),
            why: g('“Comel suka bermain bola.” Perkataan itu ada dalam petikan.', 'Comel likes to play with a ball. The word is in the passage.') },
          { type: 'widget', ask: TAP('Siapakah yang menaiki basikal?', 'Who rode a bicycle?'),
            widget: cari(TAMAN, { answer: 2, key: 'Mira',
              notes: { 0: g('Ayat ini memberitahu siapa yang pergi ke taman. Cari perkataan basikal.', 'This sentence tells who went to the park. Look for the word basikal (bicycle).'),
                1: g('Ayat ini tentang bola. Cari perkataan basikal.', 'This sentence is about a ball. Look for the word basikal.'),
                3: g('Ayat ini tentang bangku. Cari perkataan basikal.', 'This sentence is about a bench. Look for the word basikal.') } }),
            hint: g('Cari perkataan basikal dalam petikan.', 'Find the word basikal in the passage.'),
            why: g('“Mira menaiki basikal.” Mira yang menaiki basikal, bukan Amin.', 'Mira rode the bicycle, not Amin.') },
          { type: 'choice', fig: pic('fhm-taman', 'Sebuah taman. Ada pokok, bangku, bola dan basikal. Tiada orang dalam gambar.'), text: pass(TAMAN),
            ask: g('Apakah yang dibuat oleh ayah di taman?', 'What did Dad do at the park?'),
            options: ['Ayah duduk di bangku.', 'Ayah bermain bola.', 'Ayah menaiki basikal.'], answer: 0,
            wrong: { 1: g('Ada bola dalam petikan, tetapi siapakah yang bermain bola?', 'There is a ball in the passage, but who played ball?'),
              2: g('Basikal ada dalam petikan. Siapakah yang menaiki basikal itu?', 'The bicycle is in the passage. Who rode it?') },
            hint: g('Cari perkataan ayah dalam petikan. Ada dua ayat tentang ayah.', 'Find the word ayah (Dad) in the passage. Two sentences mention Dad.'),
            why: g('“Ayah duduk di bangku.” Semak siapa yang membuat setiap perkara.', 'Dad sat on the bench. Check who did each thing.') },
        ],
        takeaways: [
          g('Jawapan ada dalam petikan. Baca petikan sekali lagi.', 'The answer is in the passage. Read the passage again.'),
          g('Jawab dengan apa yang ditulis, bukan dengan apa yang ada dalam gambar.', 'Answer with what is written, not with what is in the picture.'),
          g('Semak siapa yang membuat setiap perkara.', 'Check who did each thing.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: di manakah kamu mencari jawapan untuk soalan tentang petikan?', 'In your own words: where do you look for the answer to a question about a passage?'),
          ref: g('Saya mencari jawapan dalam petikan, bukan dalam gambar. Saya cari perkataan dari soalan dalam petikan.', 'I look for the answer in the passage, not in the picture. I find the question’s words in the passage.') },
      },
      {
        id: 'mana-bila', title: 'Di mana dan bila?', mins: 5,
        goal: g('Jawab di mana dengan tempat, dan bila dengan masa, dari petikan.', 'Answer where with a place, and when with a time, from the passage.'),
        screens: [
          { type: 'choice', fig: pic('fhm-sukan', 'Hari Sukan. Tiga orang murid berlari di padang. Ada bendera kecil di atas.'), text: pass({ t: SUKAN.t, s: SUKAN.s.slice(0, 3) }),
            ask: g('Bilakah Hari Sukan?', 'When is Sports Day?'),
            options: ['pada hari Jumaat', 'di padang', 'pada hari Sabtu'], answer: 0,
            wrong: { 1: g('Padang ada dalam petikan, tetapi padang ialah tempat. Bila bertanya tentang masa.', 'The field is in the passage, but a field is a place. Bila asks about a time.'),
              2: g('Ramai keluarga keluar pada hari Sabtu. Tetapi hari apakah yang ditulis dalam petikan?', 'Many families go out on Saturday. But which day does the passage say?') },
            hint: g('Bila bertanya tentang masa. Cari hari dalam petikan.', 'Bila asks about a time. Find a day in the passage.'),
            why: g('“Hari Sukan sekolah kami pada hari Jumaat.” Hari Jumaat ialah masa.', 'Sports Day is on Friday. Friday is a time.') },
          { type: 'say', title: 'Tempat dan masa',
            text: g(`Kamu sudah belajar ${term('kata tanya')}. Untuk di mana, cari tempat dalam petikan. Untuk bila, cari masa.`, 'You have met question words. For di mana (where), find a place in the passage. For bila (when), find a time.'),
            fig: grid([['di mana', 'tempat: di padang, di kantin'], ['bila', 'masa: pada hari Jumaat, pada pukul lapan pagi']]) },
          { type: 'widget', ask: TAP('Di manakah semua murid berkumpul?', 'Where did all the pupils gather?'),
            widget: cari(SUKAN, { answer: 1, key: 'di padang',
              notes: { 0: g('Ayat ini memberitahu hari. Soalan ini bertanya tentang tempat.', 'This sentence tells a day. This question asks about a place.'),
                2: g('Ayat ini memberitahu masa perlumbaan. Cari tempat.', 'This sentence tells the time of the race. Find a place.'),
                3: g('Ayat ini tentang Ali. Cari perkataan berkumpul.', 'This sentence is about Ali. Look for the word berkumpul (gathered).'),
                4: g('Ayat ini tentang piala. Cari perkataan berkumpul.', 'This sentence is about a trophy. Look for the word berkumpul.') } }),
            hint: g('Cari perkataan berkumpul dalam petikan.', 'Find the word berkumpul in the passage.'),
            why: g('“Semua murid berkumpul di padang.” Padang ialah tempat.', 'All the pupils gathered on the field. A field is a place.') },
          { type: 'choice', text: pass(SUKAN), ask: g('Bilakah perlumbaan bermula?', 'When did the race start?'),
            options: ['pada pukul lapan pagi', 'pada hari Jumaat', 'di padang'], answer: 0,
            wrong: { 1: g('Hari Jumaat ialah masa, tetapi ia memberitahu bila Hari Sukan. Baca ayat tentang perlumbaan.', 'Friday is a time, but it tells when Sports Day is. Read the sentence about the race.'),
              2: g('Padang ialah tempat. Bila bertanya tentang masa.', 'A field is a place. Bila asks about a time.') },
            hint: g('Cari perkataan perlumbaan dalam petikan.', 'Find the word perlumbaan (race) in the passage.'),
            why: g('“Perlumbaan bermula pada pukul lapan pagi.” Masa itu tentang perlumbaan.', 'The race started at eight in the morning. That time is about the race.') },
          { type: 'choice', fig: pic('fhm-hujan', 'Hujan turun di luar tingkap.'), text: pass(HUJAN),
            ask: g('Di manakah Amin membaca buku?', 'Where did Amin read a book?'),
            options: ['di perpustakaan', 'di padang', 'pada waktu rehat'], answer: 0,
            wrong: { 1: g('Padang ada dalam petikan, tetapi Amin tidak dapat bermain di padang. Baca ayat tentang buku.', 'The field is in the passage, but Amin could not play there. Read the sentence about the book.'),
              2: g('Waktu rehat ialah masa. Di mana bertanya tentang tempat.', 'Recess is a time. Di mana asks about a place.') },
            hint: g('Cari perkataan membaca dalam petikan.', 'Find the word membaca (read) in the passage.'),
            why: g('“Dia membaca buku di perpustakaan.” Perpustakaan ialah tempat.', 'He read a book in the library. The library is a place.') },
          { type: 'fill', text: pass(HUJAN), ask: g('Bilakah hujan berhenti? Isi tempat kosong.', 'When did the rain stop? Fill the gap.'),
            template: 'Hujan berhenti {0}.', bank: ['pada waktu rehat', 'pagi tadi', 'di perpustakaan'], answers: ['pada waktu rehat'],
            wrong: { 'pagi tadi': g('Pagi tadi ialah masa, tetapi ia memberitahu bila hujan turun. Baca ayat tentang hujan berhenti.', 'Pagi tadi (this morning) is a time, but it tells when the rain came. Read the sentence about the rain stopping.'),
              'di perpustakaan': g('Perpustakaan ialah tempat. Bila bertanya tentang masa.', 'The library is a place. Bila asks about a time.') },
            hint: g('Cari perkataan berhenti dalam petikan.', 'Find the word berhenti (stopped) in the passage.'),
            why: g('“Pada waktu rehat, hujan berhenti.” Masa itu tentang hujan berhenti.', 'The rain stopped at recess. That time is about the rain stopping.') },
          { type: 'say', title: 'Dua masa',
            text: g('Petikan boleh ada dua masa. Baca soalan dengan teliti. Masa itu untuk apa?', 'A passage can have two times. Read the question carefully. What is the time for?'),
            fig: steps([['Pagi tadi', 'hujan turun'], ['Pada waktu rehat', 'hujan berhenti']]) },
          { type: 'widget', ask: TAP('Di manakah nenek tinggal?', 'Where does Grandma live?'),
            widget: cari(NENEK, { answer: 1, key: 'di Tampines',
              notes: { 0: g('Ayat ini memberitahu bila Mira pergi. Cari perkataan tinggal.', 'This sentence tells when Mira went. Look for the word tinggal (lives).'),
                2: g('Ayat ini tentang mi goreng. Cari perkataan tinggal.', 'This sentence is about fried noodles. Look for the word tinggal.'),
                3: g('Taman ialah tempat, tetapi ayat ini tentang tempat mereka berjalan. Cari perkataan tinggal.', 'The park is a place, but this sentence is about where they walked. Look for the word tinggal.') } }),
            hint: g('Cari perkataan tinggal dalam petikan.', 'Find the word tinggal in the passage.'),
            why: g('“Nenek tinggal di Tampines.” Tampines ialah tempat.', 'Grandma lives in Tampines. Tampines is a place.') },
          { type: 'write', text: pass(NENEK),
            ask: g('Sekarang tulis jawapan dengan ayat yang lengkap. Di manakah nenek tinggal?', 'Now write the answer as a whole sentence. Where does Grandma live?'),
            need: ['Tampines'], min: 3, example: 'Nenek tinggal di Tampines.',
            short: g('Tulis ayat yang lengkap. Kamu boleh mulakan dengan Nenek tinggal.', 'Write a whole sentence. You can start with Nenek tinggal.'),
            hint: g('Gunakan perkataan dari soalan. Kamu boleh mulakan dengan Nenek tinggal.', 'Use words from the question. You can start with Nenek tinggal.'),
            why: g('Jawapan yang lengkap menggunakan perkataan dari soalan dan jawapan dari petikan: Nenek tinggal di Tampines.', 'A whole answer uses words from the question and the answer from the passage.') },
        ],
        takeaways: [
          g('Di mana: cari tempat dalam petikan.', 'Where: find a place in the passage.'),
          g('Bila: cari masa dalam petikan.', 'When: find a time in the passage.'),
          g('Petikan boleh ada dua masa atau dua tempat. Pilih yang menjawab soalan.', 'A passage can have two times or two places. Choose the one that answers the question.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah yang kamu cari untuk soalan bila?', 'In your own words: what do you look for in a when question?'),
          ref: g('Saya cari masa dalam petikan, seperti pada hari Jumaat. Masa itu mesti tentang perkara yang ditanya.', 'I look for a time in the passage, like on Friday. The time must be about the thing the question asks.') },
      },
      {
        id: 'betul-salah', title: 'Betul atau salah?', mins: 5,
        goal: g('Semak ayat dengan petikan, dan susun apa yang berlaku mengikut urutan.', 'Check a sentence against the passage, and put what happened in order.'),
        screens: [
          { type: 'choice', fig: PASAR_P, text: pass(PASAR),
            ask: g('“Emak membeli dua ekor ikan.” Betul atau salah?', '“Mum bought two fish.” True or false?'),
            options: ['Betul', 'Salah'], answer: 1, cols: true, keep: true,
            wrong: { 0: g('Emak memang membeli ikan. Sekarang lihat nombor dalam ayat tentang ikan.', 'Mum did buy fish. Now look at the number in the sentence about fish.') },
            hint: g('Baca ayat tentang ikan. Semak setiap perkataan.', 'Read the sentence about fish. Check every word.'),
            why: g('Salah. Petikan berkata emak membeli tiga ekor ikan, bukan dua.', 'False. The passage says Mum bought three fish, not two.') },
          { type: 'say', title: 'Betul atau salah',
            text: g(`Ayat itu ${term('betul')} jika petikan berkata begitu. Jika satu perkataan berbeza, ayat itu ${term('salah')}.`, 'A sentence is true if the passage says so. If one word is different, it is false.'),
            fig: qa([['Petikan', `Emak membeli ${hl('tiga')} ekor ikan.`], ['Ayat', `Emak membeli ${hl('dua')} ekor ikan. <span class="fhm-verdict">Salah</span>`]]) },
          { type: 'sort', text: pass(PASAR), ask: TF, bins: ['Betul', 'Salah'],
            items: [['Siti pergi ke pasar pada hari Sabtu.', 0], ['Siti pergi ke pasar bersama ayah.', 1], ['Siti membawa beg sayur.', 0], ['Mereka menaiki teksi pulang ke rumah.', 1]],
            hint: g('Semak setiap ayat dengan petikan. Cari perkataan yang berbeza.', 'Check each sentence against the passage. Look for a word that is different.'),
            why: g('Siti pergi bersama emak, bukan ayah. Mereka menaiki bas, bukan teksi.', 'Siti went with Mum, not Dad. They took the bus, not a taxi.') },
          { type: 'widget', ask: g('“Mereka menaiki teksi pulang ke rumah.” Ayat ini salah. Tekan ayat dalam petikan yang menunjukkannya.', '“They took a taxi home.” This sentence is false. Tap the sentence in the passage that shows it.'),
            widget: cari(PASAR, { answer: 4, key: 'menaiki bas',
              notes: { 0: g('Ayat ini memberitahu bila mereka pergi ke pasar. Cari ayat tentang pulang ke rumah.', 'This sentence tells when they went to the market. Find the sentence about going home.'),
                1: g('Ayat ini tentang ikan. Cari ayat tentang pulang ke rumah.', 'This sentence is about fish. Find the sentence about going home.'),
                2: g('Ayat ini tentang beg sayur. Cari ayat tentang pulang ke rumah.', 'This sentence is about the bag. Find the sentence about going home.'),
                3: g('Ayat ini tentang Cikgu Rahmah. Cari ayat tentang pulang ke rumah.', 'This sentence is about Cikgu Rahmah. Find the sentence about going home.') } }),
            hint: g('Cari perkataan pulang dalam petikan.', 'Find the word pulang (went home) in the passage.'),
            why: g('“Selepas itu, mereka menaiki bas pulang ke rumah.” Mereka menaiki bas, bukan teksi.', 'They took the bus home, not a taxi.') },
          { type: 'choice', text: pass(PASAR), ask: g('Ayat manakah yang betul?', 'Which sentence is true?'),
            options: ['Siti membawa beg sayur.', 'Emak membawa beg sayur.', 'Siti membeli tiga ekor ikan.'], answer: 0,
            wrong: { 1: g('Emak ada dalam petikan, tetapi siapakah yang membawa beg sayur?', 'Mum is in the passage, but who carried the bag?'),
              2: g('Tiga ekor ikan ada dalam petikan. Siapakah yang membelinya?', 'Three fish are in the passage. Who bought them?') },
            hint: g('Semak siapa yang membuat setiap perkara dalam petikan.', 'Check who did each thing in the passage.'),
            why: g('“Siti membawa beg sayur.” Emak membeli ikan, dan Siti membawa beg.', 'Mum bought the fish, and Siti carried the bag.') },
          { type: 'order', text: pass(PAGI), ask: ORDER,
            items: ['Amin bangun.', 'Amin mandi.', 'Amin makan roti.', 'Ayah menghantar Amin ke sekolah.'],
            hint: g('Baca petikan dari awal. Apakah yang berlaku dahulu?', 'Read the passage from the start. What happened first?'),
            why: g('Amin bangun dan mandi. Selepas itu, dia makan roti. Akhirnya, ayah menghantarnya ke sekolah.', 'Amin woke up and had a bath. After that, he ate bread. Finally, Dad took him to school.') },
          { type: 'say', title: 'Urutan',
            text: g(`Petikan bercerita mengikut ${term('urutan')}. Perkataan selepas itu dan akhirnya membantu kita.`, 'A passage tells things in order. The words selepas itu (after that) and akhirnya (finally) help us.'),
            fig: steps([['Pukul enam', 'Amin bangun dan mandi.'], ['Selepas itu', 'dia makan roti.'], ['Akhirnya', 'ayah menghantar Amin ke sekolah.']]) },
          { type: 'choice', text: pass(PAGI), ask: g('Selepas mandi, apakah yang dibuat oleh Amin?', 'After his bath, what did Amin do?'),
            options: ['Dia makan roti dan minum susu.', 'Dia bangun pada pukul enam.', 'Dia pergi ke sekolah.'], answer: 0,
            wrong: { 1: g('Amin bangun sebelum dia mandi. Apakah yang berlaku selepas mandi?', 'Amin woke up before his bath. What happened after the bath?'),
              2: g('Amin pergi ke sekolah pada akhir petikan. Ada sesuatu yang berlaku sebelum itu.', 'Amin went to school at the end of the passage. Something happened before that.') },
            hint: g('Cari ayat tentang mandi. Baca ayat yang selepasnya.', 'Find the sentence about the bath. Read the sentence after it.'),
            why: g('“Selepas itu, dia makan roti dan minum susu.” Selepas itu memberitahu urutannya.', 'After that, he ate bread and drank milk. Selepas itu tells us the order.') },
          { type: 'sort', text: pass(PAGI), ask: TF, bins: ['Betul', 'Salah'],
            items: [['Amin bangun pada pukul tujuh pagi.', 1], ['Amin minum susu.', 0], ['Emak menghantar Amin ke sekolah.', 1], ['Amin makan roti selepas mandi.', 0]],
            hint: g('Semak nombor, nama dan urutan dalam petikan.', 'Check the numbers, the names and the order in the passage.'),
            why: g('Amin bangun pada pukul enam, bukan tujuh. Ayah yang menghantarnya, bukan emak.', 'Amin woke up at six, not seven. Dad took him, not Mum.') },
        ],
        takeaways: [
          g('Ayat itu betul jika petikan berkata begitu.', 'A sentence is true if the passage says so.'),
          g('Jika satu perkataan berbeza, ayat itu salah.', 'If one word is different, the sentence is false.'),
          g('Selepas itu dan akhirnya membantu kita menyusun urutan.', 'Selepas itu (after that) and akhirnya (finally) help us put things in order.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu tahu ayat itu betul atau salah?', 'In your own words: how do you know if a sentence is true or false?'),
          ref: g('Saya semak ayat itu dengan petikan. Jika semua perkataan sama dengan petikan, ayat itu betul. Jika satu perkataan berbeza, ayat itu salah.', 'I check the sentence against the passage. If every word matches the passage, it is true. If one word is different, it is false.') },
      },
      {
        id: 'mengapa', title: 'Mengapa dan bagaimana?', mins: 5,
        goal: g('Cari sebab dan cara dalam petikan, dan cari makna perkataan baru.', 'Find reasons and ways in the passage, and work out new words.'),
        screens: [
          { type: 'choice', fig: pic('fhm-adik', 'Adik menangis di dalam bilik. Ada mainan di atas lantai.'), text: pass(ADIK),
            ask: g('Mengapakah adik menangis?', 'Why was Adik crying?'),
            options: ['kerana dia lapar', 'kerana dia jatuh', 'di dalam bilik'], answer: 0,
            wrong: { 1: g('Ramai budak menangis kerana jatuh. Tetapi apakah sebab yang ditulis dalam petikan?', 'Lots of children cry because they fall. But what reason does the passage give?'),
              2: g('Di dalam bilik ialah tempat. Mengapa bertanya tentang sebab.', 'In the room is a place. Mengapa asks for a reason.') },
            hint: g('Cari perkataan kerana dalam petikan.', 'Find the word kerana (because) in the passage.'),
            why: g('“Dia menangis kerana dia lapar.” Sebabnya ada selepas kerana.', 'He was crying because he was hungry. The reason comes after kerana.') },
          { type: 'say', title: 'Mengapa dan kerana',
            text: g('Untuk soalan mengapa, cari kata kerana dalam petikan. Sebabnya ada selepas kerana.', 'For a mengapa (why) question, find the word kerana (because) in the passage. The reason comes after it.'),
            fig: box(`<div class="fhm-line">Dia menangis ${hl('kerana')} ${ans('dia lapar')}.</div>`) },
          { type: 'widget', ask: TAP('Mengapakah Siti dan abang berjalan kaki?', 'Why do Siti and her brother walk?'),
            widget: cari(SEKOLAH, { answer: 1, key: 'kerana rumah mereka dekat dengan sekolah',
              notes: { 0: g('Ayat ini memberitahu siapa yang pergi ke sekolah. Cari perkataan kerana.', 'This sentence tells who goes to school. Look for the word kerana.'),
                2: g('Ayat ini memberitahu masa. Mengapa bertanya tentang sebab.', 'This sentence tells a time. Mengapa asks for a reason.'),
                3: g('Ayat ini memberitahu apa yang Siti suka. Cari perkataan kerana.', 'This sentence tells what Siti likes. Look for the word kerana.') } }),
            hint: g('Cari perkataan kerana dalam petikan.', 'Find the word kerana in the passage.'),
            why: g('“Mereka berjalan kaki kerana rumah mereka dekat dengan sekolah.” Sebabnya ada selepas kerana.', 'They walk because their house is near the school. The reason comes after kerana.') },
          { type: 'choice', text: [g(`${term('Bagaimana')} bertanya tentang cara.`, 'Bagaimana (how) asks about the way something is done.'), pass(SEKOLAH)],
            ask: g('Bagaimanakah Siti pergi ke sekolah?', 'How does Siti go to school?'),
            options: ['Dia berjalan kaki.', 'Dia menaiki bas.', 'Dia pergi bersama abang.'], answer: 0,
            wrong: { 1: g('Ramai murid menaiki bas ke sekolah. Tetapi apakah yang ditulis dalam petikan?', 'Lots of pupils take the bus to school. But what does the passage say?'),
              2: g('Abang ialah orang. Ayat itu memberitahu siapa yang pergi bersama Siti, bukan caranya.', 'Her brother is a person. That tells who goes with Siti, not the way she goes.') },
            hint: g('Bagaimana bertanya tentang cara. Bagaimanakah mereka sampai ke sekolah?', 'Bagaimana asks about the way. How do they get to school?'),
            why: g('“Mereka berjalan kaki.” Berjalan kaki ialah cara Siti pergi ke sekolah.', 'They walk. Walking is the way Siti goes to school.') },
          { type: 'fill', text: pass(LICIN), ask: g('Mengapakah jalan itu licin? Isi tempat kosong.', 'Why was the path slippery? Fill the gap.'),
            template: 'Jalan itu licin {0}.', bank: ['kerana hujan', 'kerana Ali terjatuh', 'di taman'], answers: ['kerana hujan'],
            wrong: { 'kerana Ali terjatuh': g('Ali terjatuh selepas itu. Adakah Ali yang membuat jalan itu licin?', 'Ali fell after that. Did Ali make the path slippery?'),
              'di taman': g('Di taman ialah tempat. Mengapa bertanya tentang sebab.', 'At the park is a place. Mengapa asks for a reason.') },
            hint: g('Cari perkataan licin dalam petikan. Baca perkataan selepasnya.', 'Find the word licin (slippery) in the passage. Read the words after it.'),
            why: g('“Jalan di taman itu licin kerana hujan.” Ali terjatuh kerana jalan licin, bukan sebaliknya.', 'The path was slippery because of the rain. Ali fell because the path was slippery, not the other way round.') },
          { type: 'choice', text: [g('Lihat perkataan yang bergaris.', 'Look at the underlined word.'), pass(RIUH)],
            ask: g('Apakah makna riuh?', 'What does riuh mean?'),
            options: ['bising', 'senyap', 'kotor'], answer: 0, cols: true,
            wrong: { 1: g('Murid diam apabila cikgu masuk. Bagaimanakah kelas itu sebelum cikgu masuk?', 'The pupils were quiet when the teacher came in. What was the class like before that?'),
              2: g('Petikan tidak menyebut sampah. Apakah yang murid buat dengan kuat?', 'The passage says nothing about rubbish. What did the pupils do loudly?') },
            hint: g('Baca ayat selepas riuh. Apakah yang murid buat?', 'Read the sentence after riuh. What did the pupils do?'),
            why: g('Riuh bermaksud bising. Murid bercakap dan ketawa dengan kuat.', 'Riuh means noisy. The pupils talked and laughed loudly.') },
          { type: 'say', title: 'Makna perkataan',
            text: g(`Jika kamu tidak tahu ${term('makna')} perkataan, baca ayat sebelum dan selepasnya. Ayat itu membantu kamu.`, 'If you do not know what a word means, read the sentences before and after it. They help you.'),
            fig: box(`<div class="fhm-line">Kelas itu menjadi ${hl('riuh')}. Murid ${ans('bercakap dan ketawa dengan kuat')}.</div>`) },
          { type: 'choice', text: pass(KENYANG), ask: g('Apakah makna kenyang?', 'What does kenyang mean?'),
            options: ['sudah cukup makan', 'masih lapar', 'sakit perut'], answer: 0,
            wrong: { 1: g('Mira tidak mahu makan kek. Adakah orang yang lapar tidak mahu makan kek?', 'Mira did not want any cake. Would a hungry person say no to cake?'),
              2: g('Petikan menyebut perut, tetapi tidak berkata perut Mira sakit. Apakah yang Mira makan dahulu?', 'The passage mentions her tummy, but does not say it hurt. What did Mira eat first?') },
            hint: g('Baca ayat sebelum kenyang. Berapa banyak Mira makan?', 'Read the sentence before kenyang. How much did Mira eat?'),
            why: g('Kenyang bermaksud sudah cukup makan. Mira makan dua pinggan nasi, jadi dia tidak mahu makan kek.', 'Kenyang means full: she had eaten enough. Mira ate two plates of rice, so she did not want cake.') },
          { type: 'sort', text: pass(KENYANG), ask: TF, bins: ['Betul', 'Salah'],
            items: [['Mira makan dua pinggan nasi.', 0], ['Mira makan kek itu.', 1], ['Mira menyimpan kek untuk adik.', 0], ['Mira masih lapar.', 1]],
            hint: g('Ingat makna kenyang. Semak setiap ayat dengan petikan.', 'Remember what kenyang means. Check each sentence against the passage.'),
            why: g('Mira tidak makan kek itu. Dia tidak lapar lagi kerana perutnya kenyang.', 'Mira did not eat the cake. She was not hungry any more because she was full.') },
        ],
        takeaways: [
          g('Untuk soalan mengapa, cari kerana dalam petikan.', 'For a why question, find kerana (because) in the passage.'),
          g('Untuk soalan bagaimana, cari caranya.', 'For a how question, find the way it was done.'),
          g('Untuk perkataan baru, baca ayat sebelum dan selepasnya.', 'For a new word, read the sentences before and after it.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kamu mencari makna perkataan baru?', 'In your own words: how do you work out what a new word means?'),
          ref: g('Saya baca ayat sebelum dan selepas perkataan itu. Ayat itu membantu saya meneka maknanya.', 'I read the sentences before and after the word. They help me guess what it means.') },
      },
    ],
    keyIdeas: [
      { id: 'petikan', text: g('Jawapan ada dalam <b>petikan</b>. Baca petikan sekali lagi untuk mencarinya.', 'The answer is in the passage. Read the passage again to find it.'),
        say: g('Di manakah kita mencari jawapan?', 'Where do we look for the answer?') },
      { id: 'gambar', text: g('Jawab dengan apa yang ditulis dalam petikan, bukan dengan apa yang ada dalam gambar atau apa yang kamu suka.', 'Answer with what the passage says, not with what is in the picture or what you like.'),
        say: g('Mengapakah kita tidak menjawab dari gambar?', 'Why do we not answer from the picture?') },
      { id: 'sama', text: g('Cari perkataan dalam soalan yang sama dengan perkataan dalam petikan. Jawapannya dekat dengan perkataan itu.', 'Find the words in the question that match words in the passage. The answer is close to them.'),
        say: g('Bagaimanakah kamu mencari ayat yang ada jawapannya?', 'How do you find the sentence that holds the answer?') },
      { id: 'tanya', text: g('Kata tanya memberitahu apa yang dicari: <b>siapa</b> untuk orang, <b>di mana</b> untuk tempat, <b>bila</b> untuk masa, <b>mengapa</b> untuk sebab.', 'The question word tells you what to look for: a person, a place, a time, a reason.'),
        say: g('Apakah yang kamu cari untuk soalan bila, dan untuk soalan di mana?', 'What do you look for in a when question, and in a where question?') },
      { id: 'betul', text: g('Ayat itu <b>betul</b> jika petikan berkata begitu. Jika satu perkataan berbeza, ayat itu <b>salah</b>.', 'A sentence is true if the passage says so. If one word is different, it is false.'),
        say: g('Bagaimanakah kamu tahu ayat itu salah?', 'How do you know a sentence is false?') },
      { id: 'urutan', text: g('<b>Selepas itu</b> dan <b>akhirnya</b> membantu kita menyusun apa yang berlaku mengikut urutan.', 'Selepas itu (after that) and akhirnya (finally) help us put what happened in order.'),
        say: g('Perkataan apakah yang membantu kamu menyusun urutan?', 'Which words help you put things in order?') },
      { id: 'makna', text: g('Untuk soalan mengapa, cari <b>kerana</b>. Untuk perkataan baru, baca ayat sebelum dan selepasnya.', 'For a why question, find kerana (because). For a new word, read the sentences before and after it.'),
        say: g('Bagaimanakah kamu mencari makna perkataan baru?', 'How do you work out a new word?') },
    ],
    glossary: [
      { term: 'petikan', def: g('Beberapa ayat yang kita baca, seperti cerita pendek.', 'A passage: a few sentences to read, like a short story.') },
      { term: 'kata tanya', def: g('Kata untuk bertanya: siapa, apa, di mana, bila, mengapa, bagaimana.', 'A question word.') },
      { term: 'betul', def: g('Sama dengan apa yang ditulis dalam petikan.', 'True: the same as what the passage says.') },
      { term: 'salah', def: g('Tidak sama dengan apa yang ditulis dalam petikan.', 'False: not the same as what the passage says.') },
      { term: 'urutan', def: g('Apa yang berlaku dahulu, dan apa yang berlaku selepas itu.', 'Order: what happened first, and what happened after.') },
      { term: 'makna', def: g('Erti sesuatu perkataan.', 'Meaning: what a word means.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'siapa-apa', text: pass({ t: 'Di dapur', s: ['Ayah memasak nasi goreng.', 'Kakak membasuh pinggan.', 'Adik menyapu lantai.'] }),
        ask: g('Siapakah yang membasuh pinggan?', 'Who washed the plates?'),
        options: ['Kakak', 'Ayah', 'Adik'], answer: 0, cols: true,
        why: g('“Kakak membasuh pinggan.” Ayah memasak, dan adik menyapu lantai.', 'Big sister washed the plates. Dad cooked, and Adik swept the floor.') },
      { type: 'widget', lesson: 'siapa-apa', ask: TAP('Apakah yang diberikan oleh nenek kepada Amin?', 'What did Grandma give Amin?'),
        widget: cari({ t: 'Hari jadi Amin', s: ['Hari ini hari jadi Amin.', 'Nenek memberi Amin sebuah buku cerita.', 'Ayah membeli sebiji kek coklat.', 'Amin membaca buku itu bersama adik.'] }, { answer: 1, key: 'sebuah buku cerita' }),
        why: g('“Nenek memberi Amin sebuah buku cerita.” Kek itu dibeli oleh ayah.', 'Grandma gave Amin a storybook. Dad bought the cake.') },
      { type: 'choice', lesson: 'mana-bila', text: pass({ t: 'Ke perpustakaan', s: ['Pada hari Rabu, Mira pergi ke perpustakaan.', 'Dia meminjam dua buah buku.', 'Pada waktu malam, dia membaca buku itu di dalam bilik.'] }),
        ask: g('Bilakah Mira pergi ke perpustakaan?', 'When did Mira go to the library?'),
        options: ['pada hari Rabu', 'pada waktu malam', 'di dalam bilik'], answer: 0,
        why: g('“Pada hari Rabu, Mira pergi ke perpustakaan.” Waktu malam ialah masa dia membaca buku itu.', 'Mira went on Wednesday. At night is when she read the book.') },
      { type: 'fill', lesson: 'mana-bila', text: pass({ t: 'Berkelah', s: ['Pada hari Ahad, keluarga Ali berkelah di pantai.', 'Mereka makan nasi lemak di bawah pokok.', 'Ali bermain pasir bersama kakak.'] }),
        ask: g('Di manakah keluarga Ali berkelah? Isi tempat kosong.', 'Where did Ali’s family have a picnic? Fill the gap.'),
        template: 'Keluarga Ali berkelah {0}.', bank: ['di pantai', 'di bawah pokok', 'pada hari Ahad'], answers: ['di pantai'],
        why: g('“Keluarga Ali berkelah di pantai.” Di bawah pokok ialah tempat mereka makan.', 'Ali’s family had a picnic at the beach. Under the tree is where they ate.') },
      { type: 'choice', lesson: 'betul-salah', text: pass({ t: 'Kucing Siti', s: ['Siti ada dua ekor kucing.', 'Kucing itu suka tidur di atas sofa.', 'Siti memberi kucingnya makan setiap pagi.'] }),
        ask: g('“Siti ada tiga ekor kucing.” Betul atau salah?', '“Siti has three cats.” True or false?'),
        options: ['Betul', 'Salah'], answer: 1, cols: true, keep: true,
        why: g('Salah. Petikan berkata Siti ada dua ekor kucing, bukan tiga.', 'False. The passage says Siti has two cats, not three.') },
      { type: 'order', lesson: 'betul-salah', text: pass({ t: 'Kad untuk cikgu', s: ['Pagi tadi, Amin membuat kad untuk cikgu.', 'Dia melukis bunga pada kad itu.', 'Selepas itu, dia menulis nama cikgu.', 'Akhirnya, dia memberikan kad itu kepada cikgu.'] }),
        ask: ORDER, items: ['Amin melukis bunga.', 'Amin menulis nama cikgu.', 'Amin memberikan kad kepada cikgu.'],
        why: g('Amin melukis bunga. Selepas itu, dia menulis nama cikgu. Akhirnya, dia memberikan kad itu.', 'Amin drew a flower, then wrote the teacher’s name, and finally gave the card.') },
      { type: 'choice', lesson: 'mengapa', text: pass({ t: 'Tidur awal', s: ['Adik bermain di taman sepanjang petang.', 'Pada waktu malam, adik tidur awal.', 'Dia tidur awal kerana dia penat.'] }),
        ask: g('Mengapakah adik tidur awal?', 'Why did Adik go to bed early?'),
        options: ['kerana dia penat', 'kerana dia lapar', 'pada waktu malam'], answer: 0,
        why: g('“Dia tidur awal kerana dia penat.” Sebabnya ada selepas kerana.', 'He went to bed early because he was tired. The reason comes after kerana.') },
      { type: 'choice', lesson: 'mengapa', text: pass({ t: 'Pagi Sabtu', s: [`Pasar itu ${hl('sesak')} pada pagi Sabtu.`, 'Ramai orang membeli sayur dan ikan.', 'Siti tidak dapat berjalan dengan cepat.'] }),
        ask: g('Apakah makna sesak?', 'What does sesak mean?'),
        options: ['penuh dengan orang', 'tidak ada orang', 'bersih dan cantik'], answer: 0,
        why: g('Sesak bermaksud penuh dengan orang. Ramai orang di pasar, jadi Siti tidak dapat berjalan dengan cepat.', 'Sesak means crowded. There were many people, so Siti could not walk fast.') },
    ],
    explain: [
      { q: g('Petikan: “Siti pergi ke pasar bersama emak. Emak membeli tiga ekor ikan.” Ali menulis, “Emak membeli dua ekor ikan.” Adakah ayat Ali betul? Mengapa?',
        'The passage says Siti went to the market with Mum, and Mum bought three fish. Ali wrote, “Mum bought two fish.” Is Ali’s sentence true? Why? You may answer in Malay or English.'),
        points: [g('Ayat Ali salah.', 'Ali’s sentence is false.'),
          g('Petikan berkata emak membeli tiga ekor ikan.', 'The passage says Mum bought three fish.'),
          g('Satu perkataan berbeza: dua, bukan tiga.', 'One word is different: two, not three.')],
        model: g('Ayat Ali salah. Petikan berkata emak membeli tiga ekor ikan, tetapi Ali menulis dua. Jika satu perkataan berbeza, ayat itu salah.',
          'Ali’s sentence is false. The passage says Mum bought three fish, but Ali wrote two. If one word is different, the sentence is false.') },
      { q: g('Petikan: “Pada waktu rehat, Amin membaca buku di perpustakaan.” Soalan: “Bilakah Amin membaca buku?” Mira menjawab, “Di perpustakaan.” Adakah jawapan Mira betul? Mengapa?',
        'The passage says Amin read a book in the library at recess. The question asks when Amin read. Mira answered, “In the library.” Is Mira’s answer right? Why? You may answer in Malay or English.'),
        points: [g('Jawapan Mira tidak betul.', 'Mira’s answer is not right.'),
          g('Bila bertanya tentang masa.', 'Bila asks about a time.'),
          g('Di perpustakaan ialah tempat. Jawapannya pada waktu rehat.', 'In the library is a place. The answer is at recess.')],
        model: g('Jawapan Mira tidak betul. Bila bertanya tentang masa, tetapi di perpustakaan ialah tempat. Mira patut menjawab, “Pada waktu rehat.”',
          'Mira’s answer is not right. Bila asks about a time, but in the library is a place. She should answer, “Pada waktu rehat” (at recess).') },
    ],
    simulate: [
      { title: 'Tanya tentang petikan',
        intro: g('Tekan satu kata tanya. Kemudian tekan ayat yang menjawab soalan itu.', 'Tap a question word. Then tap the sentence that answers its question.'),
        widget: { type: 'fhm-soal', title: REHAT.t, sents: REHAT.s, qs: [
          { w: 'siapa', q: 'Siapakah yang pergi ke kantin?', en: 'Who went to the canteen?', a: 1, key: 'Siti dan Mira' },
          { w: 'apa', q: 'Apakah yang dibeli oleh Siti?', en: 'What did Siti buy?', a: 3, key: 'mi goreng' },
          { w: 'di mana', q: 'Di manakah mereka duduk?', en: 'Where did they sit?', a: 2, key: 'di meja dekat tingkap' },
          { w: 'bila', q: 'Bilakah loceng berbunyi?', en: 'When did the bell ring?', a: 0, key: 'Pada pukul sepuluh pagi' },
          { w: 'mengapa', q: 'Mengapakah Siti membeli mi goreng?', en: 'Why did Siti buy fried noodles?', a: 3, key: 'kerana dia lapar' },
          { w: 'bagaimana', q: 'Bagaimanakah mereka pergi ke perpustakaan?', en: 'How did they go to the library?', a: 4, key: 'berjalan kaki' },
        ] },
        prompts: [
          g('Tekan bila, kemudian cari masa dalam petikan.', 'Tap bila, then find a time in the passage.'),
          g('Tekan mengapa. Cari perkataan kerana.', 'Tap mengapa. Look for the word kerana.'),
          g('Tekan apa dan mengapa. Adakah jawapannya dalam ayat yang sama?', 'Tap apa and mengapa. Are the answers in the same sentence?'),
          g('Cuba semua enam kata tanya.', 'Try all six question words.'),
        ] },
      { title: 'Betul atau salah?', intro: g('Baca petikan. Semak setiap ayat dengan petikan.', 'Read the passage. Check each sentence against it.'),
        screens: [
          { type: 'sort', text: pass(KEK), ask: TF, bins: ['Betul', 'Salah'],
            items: [['Siti membuat kek bersama emak.', 1], ['Nenek memecahkan tiga biji telur.', 0], ['Siti mengacau tepung dan gula.', 0], ['Kek itu siap pada waktu pagi.', 1]],
            hint: g('Semak nama dan masa dalam petikan.', 'Check the names and the time in the passage.'),
            why: g('Siti membuat kek bersama nenek, bukan emak. Kek itu siap pada waktu petang, bukan pagi.', 'Siti baked with Grandma, not Mum. The cake was ready in the afternoon, not the morning.') },
          { type: 'choice', text: pass(KEK), ask: g('“Siti memecahkan telur.” Betul atau salah?', '“Siti cracked the eggs.” True or false?'),
            options: ['Betul', 'Salah'], answer: 1, cols: true, keep: true,
            wrong: { 0: g('Ada telur dalam petikan. Siapakah yang memecahkannya?', 'There are eggs in the passage. Who cracked them?') },
            hint: g('Cari perkataan telur dalam petikan.', 'Find the word telur (eggs) in the passage.'),
            why: g('Salah. Nenek yang memecahkan telur. Siti mengacau tepung dan gula.', 'False. Grandma cracked the eggs. Siti stirred the flour and sugar.') },
          { type: 'order', text: pass(KEK), ask: ORDER,
            items: ['Nenek memecahkan telur.', 'Siti mengacau tepung dan gula.', 'Kek itu siap.'],
            hint: g('Baca petikan dari awal.', 'Read the passage from the start.'),
            why: g('Nenek memecahkan telur, Siti mengacau tepung, dan kek itu siap pada waktu petang.', 'Grandma cracked the eggs, Siti stirred the flour, and the cake was ready in the afternoon.') },
        ] },
      { title: 'Cari ayat', intro: g('Baca soalan. Tekan ayat dalam petikan yang ada jawapannya.', 'Read the question. Tap the sentence in the passage that holds the answer.'),
        screens: [
          { type: 'widget', ask: TAP('Siapakah yang berenang di laut?', 'Who swam in the sea?'),
            widget: cari(PANTAI, { answer: 2, key: 'Kakak' }),
            hint: g('Cari perkataan berenang dalam petikan.', 'Find the word berenang (swam) in the passage.'),
            why: g('“Kakak berenang di laut.”', 'Big sister swam in the sea.') },
          { type: 'widget', ask: TAP('Di manakah ayah membaca buku?', 'Where did Dad read a book?'),
            widget: cari(PANTAI, { answer: 3, key: 'di bawah pokok' }),
            hint: g('Cari perkataan membaca dalam petikan.', 'Find the word membaca (read) in the passage.'),
            why: g('“Ayah membaca buku di bawah pokok.” Pantai juga tempat, tetapi soalan ini tentang ayah membaca.', 'Dad read under a tree. The beach is a place too, but this question is about Dad reading.') },
          { type: 'widget', ask: TAP('Mengapakah Mira membawa payung?', 'Why did Mira take an umbrella?'),
            widget: cari(PAYUNG, { answer: 1, key: 'kerana langit gelap' }),
            hint: g('Cari perkataan kerana dalam petikan.', 'Find the word kerana in the passage.'),
            why: g('“Dia membawa payung kerana langit gelap.” Sebabnya ada selepas kerana.', 'She took an umbrella because the sky was dark.') },
        ] },
    ],
  });
})();
