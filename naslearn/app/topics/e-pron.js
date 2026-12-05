/* NasLearn · English · He, she, it and they (Primary 2 grammar)
   Pronouns: a word that takes the place of a naming word so we do not repeat
   it; he, she, it and they; I, you and we, with I always a capital letter;
   I, he, she, we and they before the doing word, me, him, her, us and them
   after it ("Mum called me", "Ali and I went"); my, his, her, its, our and
   their to tell who something belongs to.
   Topic scenes (prefix prn): children and grown ups with names under them,
   speech bubbles for the one who talks. Topic CSS: prn-name, prn-say,
   prn-ring, prn-look, prn-cap, prn-str.
   One widget of its own, registered here:
     prn-swap  tap a naming word that is said again, then tap a pronoun to
               put in its place */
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

  S.css('e-pron', `
.pic-svg .prn-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .prn-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .prn-ring{fill:none;stroke:var(--subj);stroke-width:2.2;stroke-dasharray:7 5}
.pic-svg .prn-look{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 6;stroke-linecap:round}
.pic-svg .prn-cap{fill:var(--kin);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .prn-str{fill:none;stroke:var(--ink3);stroke-width:1.4}
.prn{display:grid;gap:14px}
.prn-text{font-size:24px;line-height:2.3}
.prn-w{appearance:none;display:inline-flex;align-items:center;min-height:46px;padding:0 8px;margin:0 1px;vertical-align:middle;font:inherit;line-height:1.2;color:var(--ink);background:var(--paper);border:0;border-bottom:3px dashed var(--subj);border-radius:8px 8px 3px 3px;cursor:pointer;touch-action:manipulation}
.prn-w:hover{background:var(--bg2)}
.prn-w.sw{border-bottom-style:solid;background:var(--soft);font-weight:700;color:var(--subj)}
.prn-w[aria-pressed=true]{background:var(--soft);box-shadow:inset 0 0 0 2px var(--subj)}
.prn-w.right{border-bottom:3px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));color:var(--ink)}
.prn-w.wrong{border-bottom:3px solid var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper))}
.prn-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.prn-chip{appearance:none;font:700 20px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:52px;min-width:52px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.prn-chip:active{transform:translateY(2px)}
.prn-chip.back{font-weight:400;border-style:dashed}
.prn-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.prn-chip:disabled{opacity:.4;cursor:default;transform:none}
.prn-note{font-size:16.5px;color:var(--ink2);text-align:center;min-height:24px}
`);

  /* ---------- prn-swap: swap a naming word that is said again for a pronoun ----------
     cfg: text, with the words to tap in square brackets. [Mei] should stay as it is (the first time
          we name her, so we know who it is); [Mei|she] should be swapped for she.
          bank: the pronouns to choose from, in small letters (I stays a capital).
          wrong { pronoun: 'message' } replaces the built in message for that choice; keepMsg.
     Tap a word, then tap a pronoun, or the word itself to put it back. A pronoun that starts a
     sentence is shown with its capital letter. In ctx.figure or ctx.free mode nothing is marked. */
  const KIND = {
    i: ['me', 's'], me: ['me', 'o'], my: ['me', 'p'], you: ['you', 's'], your: ['you', 'p'],
    he: ['boy', 's'], him: ['boy', 'o'], his: ['boy', 'p'], she: ['girl', 's'], her: ['girl', 'o'],
    it: ['thing', 's'], its: ['thing', 'p'], we: ['we', 's'], us: ['we', 'o'], our: ['we', 'p'],
    they: ['many', 's'], them: ['many', 'o'], their: ['many', 'p'],
  };
  const FOR = { me: 'the one who is talking', you: 'the one you talk to', boy: 'one boy or one man', girl: 'one girl or one woman', thing: 'a thing or an animal', we: 'the one talking and others', many: 'more than one' };
  const DOES = { i: 'I run', you: 'You run', he: 'He runs', she: 'She runs', it: 'It runs', we: 'We run', they: 'They run' };

  S.widget('prn-swap', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const slots = [], bits = [];
    const re = /\[([^\]|]+)(?:\|([^\]]+))?\]/g;
    let at = 0, m;
    while ((m = re.exec(cfg.text))) {
      if (m.index > at) bits.push(cfg.text.slice(at, m.index));
      const before = cfg.text.slice(0, m.index).trim();
      slots.push({ orig: m[1], want: m[2] ? m[2].toLowerCase() : null, cur: null, mark: '', start: !before || /[.?!][”’]?$/.test(before) });
      bits.push({ k: slots.length - 1 });
      at = re.lastIndex;
    }
    if (at < cfg.text.length) bits.push(cfg.text.slice(at));
    const bank = cfg.bank || ['he', 'she', 'it', 'they'];
    let sel = -1, touched = false, locked = false;
    const w = el('div', 'prn');
    w.innerHTML = '<div class="prn-text"></div><div class="prn-bank" role="group" aria-label="Words to swap in"></div><div class="prn-note" aria-live="polite"></div>';
    host.appendChild(w);
    const txt = w.querySelector('.prn-text'), bk = w.querySelector('.prn-bank'), note = w.querySelector('.prn-note');
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const form = (p, start) => (p.toLowerCase() === 'i' ? 'I' : start ? cap(p) : p);
    const shown = (s) => (s.cur == null ? s.orig : form(s.cur, s.start));
    const plain = () => bits.map((b) => (typeof b === 'string' ? b : shown(slots[b.k]))).join('');
    const TAP = 'Tap a word with a line under it.';
    note.textContent = TAP;

    function paint() {
      txt.innerHTML = bits.map((b) => {
        if (typeof b === 'string') return esc(b);
        const s = slots[b.k];
        return `<button type="button" class="prn-w${s.cur != null ? ' sw' : ''}${s.mark ? ' ' + s.mark : ''}" data-k="${b.k}" aria-pressed="${sel === b.k}">${esc(shown(s))}</button>`;
      }).join('');
      const s = slots[sel];
      const chips = s ? [''].concat(bank) : bank;
      bk.innerHTML = chips.map((p) => {
        const label = p === '' ? s.orig : form(p, s ? s.start : false);
        const on = s && (p === '' ? s.cur == null : s.cur === p);
        return `<button type="button" class="prn-chip${p === '' ? ' back' : ''}" data-p="${esc(p)}" aria-pressed="${!!on}"${s ? '' : ' disabled'}${p === '' ? ` aria-label="Put back ${esc(s.orig)}"` : ''}>${esc(label)}</button>`;
      }).join('');
    }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const wb = ev.target.closest('[data-k]');
      if (wb) {
        const k = +wb.dataset.k;
        sel = sel === k ? -1 : k;
        slots.forEach((x) => { x.mark = ''; });
        S.sfx('tap');
        note.textContent = sel === -1 ? TAP : `Now tap the word to put in place of “${slots[k].orig}”.`;
        paint();
        if (ev.detail === 0) { const f = sel === -1 ? txt.querySelector(`[data-k="${k}"]`) : bk.querySelector('button'); if (f) f.focus({ preventScroll: true }); }
        return;
      }
      const c = ev.target.closest('[data-p]');
      if (c && sel !== -1) {
        const k = sel, s = slots[k], p = c.dataset.p;
        s.cur = p === '' ? null : p; s.mark = '';
        touched = true; S.sfx('tap');
        if (S.pref('readAloud', false)) S.speak(shown(s));
        note.textContent = s.cur == null ? `“${s.orig}” is back.` : `“${s.orig}” is now “${shown(s)}”.`;
        sel = -1; paint(); ctx.changed();
        if (ev.detail === 0) { const f = txt.querySelector(`[data-k="${k}"]`); if (f) f.focus({ preventScroll: true }); }
      }
    });
    paint();

    /** Why this pronoun does not fit here, without naming the one that does. */
    function whyNot(s) {
      const c = s.cur.toLowerCase(), C = form(s.cur, true), name = s.orig.replace(/’s$/, '');
      const [cp, cf] = KIND[c] || ['', ''];
      let [wp, wf] = KIND[s.want] || ['', ''];
      if (s.want === 'her' && /’s$/.test(s.orig)) wf = 'p';
      if (cp && wp && cp !== wp) {
        const q = wp === 'many' ? `Is “${name}” just one?` : cp === 'many' ? `Is “${name}” more than one?` : wp === 'thing' ? `What is “${name}”?` : `Who is “${name}”?`;
        return `“${C}” is for ${FOR[cp]}. ${q}`;
      }
      if (wf === 'p') return `“${C}” does not tell whose it is. Which word tells who it belongs to?`;
      if (cf === 'p') return `“${C}” tells whose something is, like “${c} bag”. Say the sentence with it. Does it sound right?`;
      if (wf === 's') return `“${C}” comes after a doing word, like “Mum hugs ${c}”. Here, the word comes before the doing word.`;
      return `“${C}” comes before the doing word, like “${DOES[c] || C + ' runs'}”. Here, the word comes after it.`;
    }

    return {
      speak: () => plain(),
      ready: () => touched,
      check() {
        if (!marked) return { ok: true };
        let msg = '';
        slots.forEach((s) => {
          let bad = '';
          if (s.want == null) { if (s.cur != null) bad = cfg.keepMsg || `Keep “${s.orig}” the first time, so we know who or what it is.`; }
          else if (s.cur == null) bad = `“${s.orig}” is said again. Which word can take its place?`;
          else if (s.cur.toLowerCase() !== s.want) bad = (cfg.wrong && cfg.wrong[s.cur.toLowerCase()]) || whyNot(s);
          s.mark = bad ? 'wrong' : s.want != null ? 'right' : '';
          if (bad && !msg) msg = bad;
        });
        sel = -1; paint();
        note.textContent = msg ? 'The words marked need another look.' : plain();
        return msg ? { ok: false, msg } : { ok: true };
      },
      retry() {
        slots.forEach((s) => { if (s.mark === 'wrong') s.cur = null; s.mark = ''; });
        sel = -1; note.textContent = TAP; paint();
      },
      reveal() {
        slots.forEach((s) => { s.cur = s.want; s.mark = s.want != null ? 'right' : ''; });
        touched = true; sel = -1; note.textContent = plain(); paint();
      },
      lock(on) { locked = !!on; if (locked) { sel = -1; paint(); } },
      destroy() {},
    };
  });

  /* ---------- scenes: who is who, and who is talking ---------- */
  const P = S.PERSON;
  const F = 150;
  const GR = `<line class="ground" x1="10" y1="${F}" x2="330" y2="${F}"/>`;
  const nm = (x, t) => `<text class="prn-name" x="${x}" y="168">${t}</text>`;
  /** S.PERSON, with hair that falls to the shoulders for a girl or a woman, so she is easy to tell apart. */
  const locks = (x, k) => `<g transform="translate(${x} ${F}) scale(${k})"><path class="dye" d="M-12 -71C-18 -64 -19 -50 -17 -38H-9C-10 -48 -10 -58 -8 -64Z"/><path class="dye" d="M12 -71C18 -64 19 -50 17 -38H9C10 -48 10 -58 8 -64Z"/></g>`;
  const who = (x, k, o) => (o && o.hair === 'long' ? locks(x, k) : '') + P(x, F, k, o || {});
  const kid = (x, o) => who(x, (o && o.k) || 0.95, o);
  const BIG = 1.2;
  const grown = (x, o) => who(x, BIG, o);
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 8}"/>`;
  const zoom = (x, y) => `<path class="ink" d="M${x} ${y - 5}h-14M${x + 4} ${y + 5}h-10" opacity=".6"/>`;
  /** A speech bubble along the top, its tail on the head of the one at x (drawn at scale k). */
  function bub(x, k, txt) {
    const w = Math.max(64, Math.round(txt.length * 8.2 + 28));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 6, h = 32, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(F - 84 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="prn-say" x="${cx}" y="${y + 21}">${txt}</text>`;
  }
  const cat = (x, k) => `<g transform="translate(${(x - 172 * k).toFixed(1)} ${(F - 150 * k).toFixed(1)}) scale(${k})"><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.2"/><circle class="dot" cx="180" cy="86" r="2.2"/><path class="ink" d="M168 94q4 3 8 0M202 140c20 0 26-14 18-26"/></g>`;
  const pair = (bubble) => GR + kid(70) + kid(128) + '<ellipse class="prn-ring" cx="99" cy="108" rx="60" ry="46"/>' + kid(262, { hair: 'long' }) + bub(70, 0.95, bubble) + nm(70, 'Ali') + nm(128, 'Ben') + nm(262, 'Mei');

  S.scene('prn-ali', GR + P(140, F, 1, { run: true }) + ball(172, 141, 9) + nm(140, 'Ali'));
  S.scene('prn-mei', GR + who(150, 1, { hair: 'long' }) + '<path class="paper" d="M126 106l24 5 24-5v18l-24 5-24-5z"/><path class="ink" d="M150 111v18"/>' + nm(150, 'Mei'));
  S.scene('prn-kids', GR + kid(70, { armUp2: true }) + kid(170, { hair: 'long', armUp: true, armUp2: true }) + kid(270, { armUp: true }) + ball(222, 46, 9) + nm(70, 'Ali') + nm(170, 'Mei') + nm(270, 'Ben'));
  S.scene('prn-mum', GR + grown(160, { hair: 'long' }) + '<path class="dye" d="M179 122h22l3 25h-28z"/><path class="ink" d="M184 122q6-11 12 0"/>' + nm(160, 'Mum'));
  S.scene('prn-dad', GR + grown(160) + '<rect class="paper" x="181" y="106" width="16" height="18" rx="2"/><path class="ink" d="M197 110q7 0 7 5t-7 5M185 100q-3-4 0-8M192 100q-3-4 0-8"/>' + nm(160, 'Dad'));
  S.scene('prn-gpa', GR + grown(105) + '<path class="ink" d="M78 116l-7 34M78 116q1-7 7-6"/>' + cat(232, 0.72) + '<path class="paper" d="M150 150a16 9 0 0 1 32 0z"/>' + nm(105, 'Grandpa'));
  S.scene('prn-i', GR + kid(95, { hair: 'long' }) + kid(245) + bub(95, 0.95, 'I am seven.') + nm(95, 'Mei') + nm(245, 'Ali'));
  S.scene('prn-you', GR + kid(95, { hair: 'long' }) + kid(232)
    + '<rect class="paper" x="250" y="94" width="42" height="32" rx="2"/><circle class="ink" cx="271" cy="112" r="7"/><path class="ink" d="M265 107l-1-7 5 3M277 107l1-7-5 3"/>'
    + bub(95, 0.95, '… drew a nice cat.') + nm(95, 'Mei') + nm(232, 'Ali'));
  S.scene('prn-we', pair('… are in the same class.'));
  S.scene('prn-we2', pair('… are going to the zoo.'));
  S.scene('prn-teach', GR + grown(72, { hair: 'long', armUp2: true }) + kid(196, { k: 0.78 }) + kid(246, { k: 0.78, hair: 'long' }) + kid(296, { k: 0.78 })
    + bub(72, BIG, '… must line up now.') + nm(72, 'Miss Tan'));
  S.scene('prn-call', GR + grown(80, { hair: 'long', armUp2: true }) + kid(250, { hair: 'long' }) + bub(80, BIG, 'Mei, come here.') + nm(80, 'Mum') + nm(250, 'Mei'));
  S.scene('prn-pass', GR + who(90, 0.95, { hair: 'long', run: true }) + ball(170, 142, 8) + zoom(154, 142) + kid(262, { armUp: true, armUp2: true }) + nm(90, 'Mei') + nm(262, 'Ali'));
  S.scene('prn-wave', GR + kid(55, { armUp2: true }) + kid(112, { hair: 'long', armUp2: true }) + kid(169, { armUp2: true }) + grown(275, { hair: 'long', armUp: true }) + nm(275, 'Grandma'));
  S.scene('prn-bro', GR + kid(110, { hair: 'long' }) + P(238, F, 0.72) + '<path class="prn-look" d="M136 84Q190 70 222 92"/>' + bub(110, 0.95, '… is my brother.') + nm(110, 'Mei') + nm(238, 'Jun'));
  S.scene('prn-bag', GR + kid(150, { hair: 'long' }) + '<rect class="dye" x="164" y="124" width="30" height="24" rx="5"/><path class="ink" d="M169 124q10-11 20 0M164 133h30"/>' + nm(150, 'Mei'));
  S.scene('prn-cap', GR + kid(150) + '<path class="prn-cap" d="M137 84c0-11 6-15 13-15s13 4 13 15z"/><path class="prn-cap" d="M160 84h17q0 4-4 4h-13z"/>' + nm(150, 'Ali'));
  S.scene('prn-kite', GR + kid(112, { armUp2: true }) + kid(222, { hair: 'long', armUp: true })
    + '<path class="prn-str" d="M135 89L167 62M199 89L167 62"/><path class="dye" d="M167 6l22 24-22 32-22-32z"/><path class="ink" d="M167 6v56M145 30h44M167 62c-5 5 5 9 0 15"/>'
    + nm(112, 'Ben') + nm(222, 'Mei'));
  S.scene('prn-my', GR + kid(95, { hair: 'long' }) + '<rect class="dye" x="110" y="108" width="22" height="28" rx="2"/><path class="ink" d="M114 108v28"/>' + kid(245) + bub(95, 0.95, 'This is … book.') + nm(95, 'Mei') + nm(245, 'Ali'));
  S.scene('prn-our', GR + kid(70) + kid(128) + '<ellipse class="prn-ring" cx="99" cy="108" rx="60" ry="46"/>' + ball(99, 142, 8) + kid(262, { hair: 'long' }) + bub(70, 0.95, 'This is … ball.') + nm(70, 'Ali') + nm(128, 'Ben') + nm(262, 'Mei'));

  const ALI = pic('prn-ali', 'Ali, a boy, kicks a ball.');
  const MEI = pic('prn-mei', 'Mei, a girl, reads a book.');
  const KIDS = pic('prn-kids', 'Three children, Ali, Mei and Ben, play catch with a ball.');
  const MUM = pic('prn-mum', 'Mum holds a shopping bag.');
  const DAD = pic('prn-dad', 'Dad holds a cup of tea.');
  const GPA = pic('prn-gpa', 'Grandpa stands next to his cat and its bowl.');
  const KITE = pic('kite', 'A girl flies a kite on a sunny day.');
  const DOG = pic('dog', 'A dog runs and wags its tail.');
  const WE = pic('prn-we', 'Ali and Ben stand together in a ring. Ali talks to Mei: “… are in the same class.”');
  const KITE2 = pic('prn-kite', 'Ben and Mei hold the string of one kite together. It flies high.');

  window.Studio.topic({
    id: 'e-pron', subject: 'english', title: 'He, she, it and they',
    unit: 'Grammar',
    blurb: 'Swap a naming word for he, she, it or they, so you do not say it again. Then use I, me, we and us, and tell whose it is with my, his, her and their.',
    badge: { name: 'Word swapper', glyph: 'words' },
    lessons: [
      {
        id: 'who', title: 'Who is it?', mins: 5,
        goal: 'Use he, she, it or they in place of a naming word.',
        screens: [
          { type: 'choice', fig: ALI, ask: 'Which one sounds better?',
            options: ['Ali has a ball. Ali kicks the ball.', 'Ali has a ball. He kicks the ball.'], answer: 1,
            wrong: { 0: 'Read it out loud. Ali is said two times. Is there a word that can take his place?' },
            hint: 'Listen for a naming word that is said two times.',
            why: 'He takes the place of Ali, so we do not say Ali two times.' },
          { type: 'say', title: 'Pronouns',
            text: `A word that takes the place of a naming word is a ${term('pronoun')}. He takes the place of Ali, so we do not say Ali again.`,
            fig: lines('Ali has a ball.', `${hl('He')} kicks the ball.`) },
          { type: 'choice', fig: MEI, text: '“Mei reads a book. … likes the story.”', ask: 'Which word takes the place of Mei?',
            options: ['She', 'He', 'They'], answer: 0, cols: true,
            wrong: { 1: 'He is for a boy or a man. Look at Mei in the picture.', 2: 'They is for more than one. How many children can you see?' },
            hint: 'Look at the picture. Is Mei a boy or a girl?',
            why: '“She likes the story.” She takes the place of Mei, a girl.' },
          { type: 'choice', fig: KITE, text: '“Look at the kite. … flies high.”', ask: 'Which word takes the place of the kite?',
            options: ['It', 'She', 'They'], answer: 0, cols: true,
            wrong: { 1: 'She is for a girl or a woman. Does the girl fly high in the sky?', 2: 'They is for more than one. How many kites are there?' },
            hint: 'Is a kite a person, or a thing?',
            why: '“It flies high.” It takes the place of a thing, the kite.' },
          { type: 'say', title: 'He, she, it and they',
            text: 'Choose the pronoun that fits the naming word.',
            fig: grid([['he', 'a boy or a man'], ['she', 'a girl or a woman'], ['it', 'a thing or an animal'], ['they', 'more than one']]) },
          { type: 'choice', fig: KIDS, text: '“Ali, Mei and Ben play catch. … have fun.”', ask: 'Which word takes the place of Ali, Mei and Ben?',
            options: ['They', 'He', 'She'], answer: 0, cols: true,
            wrong: { 1: 'He is for one boy. Count the children.', 2: 'She is for one girl. Count the children.' },
            hint: 'How many children are there?',
            why: '“They have fun.” Three children are more than one, so we use they.' },
          { type: 'fill', fig: MUM, template: 'Mum is at the shop. {0} buys some eggs.', bank: ['She', 'He', 'It'], answers: ['She'],
            wrong: { He: 'He is for a boy or a man. Who is at the shop?', It: 'It is for a thing or an animal. Is Mum a thing?' },
            ask: 'Which pronoun takes the place of Mum?',
            hint: 'Is Mum a man or a woman?',
            why: '“She buys some eggs.” She takes the place of Mum, because Mum is a woman.' },
          { type: 'widget', fig: GPA, ask: 'Swap each naming word that is said again for a pronoun.',
            widget: { type: 'prn-swap', text: '[Grandpa] has a cat. [Grandpa|he] feeds [the cat|it] every day.', bank: ['he', 'she', 'it', 'they'] },
            hint: 'Find the naming words you hear for the second time.',
            why: '“Grandpa has a cat. He feeds it every day.” He takes the place of Grandpa, and it takes the place of the cat.' },
          { type: 'write', fig: DAD, ask: 'Write a sentence about Dad. Start with He.', need: ['he'], min: 3,
            short: 'Add a few more words. What does Dad do?',
            example: 'He drinks a cup of tea.',
            hint: 'Look at the picture. What is Dad holding?',
            why: 'He takes the place of Dad, because Dad is a man.' },
        ],
        takeaways: ['A pronoun takes the place of a naming word, so we do not say it again.', 'He is for a boy or a man. She is for a girl or a woman.', 'It is for a thing or an animal. They is for more than one.'],
        say: { prompt: 'In your own words: what is a pronoun? Give two.', ref: 'A pronoun is a word that takes the place of a naming word, like he and they.' },
      },
      {
        id: 'speak', title: 'I, you and we', mins: 5,
        goal: 'Say I for yourself, you for the one you talk to, and we for yourself and others.',
        screens: [
          { type: 'choice', fig: pic('prn-i', 'Mei talks to Ali. Mei says: “I am seven.”'), ask: 'Mei says, “I am seven.” Who is seven?',
            options: ['Mei', 'Ali'], answer: 0, cols: true,
            wrong: { 1: 'Ali is listening. Look at who is talking.' },
            hint: 'Find the speech bubble. Who is talking?',
            why: 'Mei is talking about herself, so she says I.' },
          { type: 'say', title: 'I and you',
            text: 'When you talk about yourself, say I. When you talk to someone, call them you. I is always a capital letter.',
            fig: lines(`${hl('I')} am seven.`, `How old are ${hl('you')}?`) },
          { type: 'choice', fig: pic('prn-you', 'Ali holds up his drawing of a cat. Mei talks to Ali.'), ask: 'Mei talks to Ali about his drawing. What does she say?',
            options: ['You drew a nice cat.', 'I drew a nice cat.', 'They drew a nice cat.'], answer: 0,
            wrong: { 1: 'I would mean Mei drew it. Who is holding the drawing?', 2: 'They is for other people. Who is Mei talking to?' },
            hint: 'Mei is talking to Ali. What does she call him?',
            why: '“You drew a nice cat.” Mei is talking to Ali, so she calls him you.' },
          { type: 'widget', ask: 'Fix this sentence.', widget: { type: 'fix', text: 'mei and i like to draw', caps: [0, 2], end: '.' },
            why: '“Mei and I like to draw.” Mei is a name, and I is always a capital letter.' },
          { type: 'choice', fig: WE, ask: 'Ali talks about Ben and himself. Which word fits?',
            options: ['We', 'I', 'They'], answer: 0, cols: true,
            wrong: { 1: 'I is just for Ali. Who else is in the ring with him?', 2: 'They is for other people. Ali is one of the two.' },
            hint: 'Look at the ring. Who is in it?',
            why: '“We are in the same class.” Ali means himself and Ben, so he says we.' },
          { type: 'say', title: 'We',
            text: 'When you talk about yourself and others together, say we.',
            fig: grid([['I', 'the one talking'], ['you', 'the one I talk to'], ['we', 'me and others'], ['they', 'other people or things']]) },
          { type: 'fill', template: 'Mei says to Ali, “{0} have a new pencil. Do {1} want to see it?”', bank: ['I', 'you', 'we', 'they'], answers: ['I', 'you'],
            wrong: { you: 'You is for the one Mei talks to. Whose pencil is it?', I: 'I is for the one talking. Who does Mei ask?', we: 'We is for Mei and others together. Who has the new pencil?', they: 'They is for other people. Mei is talking to Ali about herself.' },
            ask: 'Fill in both gaps.',
            hint: 'The first gap is about Mei. The second gap is about Ali.',
            why: '“I have a new pencil. Do you want to see it?” Mei says I for herself and you for Ali.' },
          { type: 'choice', fig: pic('prn-teach', 'Miss Tan, a teacher, talks to three children. She says: “… must line up now.”'), text: 'Miss Tan says to her class, “… must line up now.”', ask: 'Which word fits the gap?',
            options: ['You', 'We', 'They'], answer: 0, cols: true,
            wrong: { 1: 'We would mean Miss Tan lines up too. Who must line up?', 2: 'They is for people you talk about. Miss Tan is talking to the children.' },
            hint: 'Who is Miss Tan talking to?',
            why: '“You must line up now.” Miss Tan is talking to the children, so she says you. You can be one person or many.' },
          { type: 'write', ask: 'Write a sentence about you and a friend. Start with We.', need: ['we'], min: 3,
            short: 'Add a few more words. What do you do together?',
            example: 'We like to play tag.',
            hint: 'What do you and your friend like to do together?',
            why: 'We means you and your friend together.' },
        ],
        takeaways: ['Say I for yourself. I is always a capital letter.', 'Say you for the one you talk to.', 'Say we for yourself and others together.'],
        say: { prompt: 'In your own words: when do you say I, you and we?', ref: 'I is for me, the one talking. You is for the one I talk to. We is for me and others together.' },
      },
      {
        id: 'after', title: 'Me, him, her and them', mins: 5,
        goal: 'Use I, he, she, we and they before the doing word, and me, him, her, us and them after it.',
        screens: [
          { type: 'choice', fig: pic('prn-call', 'Mum calls to Mei: “Mei, come here.”'), text: 'Later, Mei tells Dad what happened.', ask: 'Which sentence is right?',
            options: ['Mum called me.', 'Mum called I.'], answer: 0,
            wrong: { 1: 'Say it out loud: “Mum called I.” Does it sound right?' },
            hint: 'Read both out loud. Which one sounds right?',
            why: '“Mum called me.” Mum did the calling. Mei was called, so she says me.' },
          { type: 'say', title: 'Before or after',
            text: 'I, he, she, we and they come before the doing word. Me, him, her, us and them come after it.',
            fig: lines(`${hl('I')} called Mum.`, `Mum called ${hl('me')}.`) },
          { type: 'choice', fig: pic('prn-pass', 'Mei kicks the ball to Ali.'), text: '“Mei kicks the ball to Ali.”', ask: 'She kicks it to …',
            options: ['him', 'he', 'she'], answer: 0, cols: true,
            wrong: { 1: 'He comes before the doing word, like “He runs.” Here the word comes after kicks.', 2: 'She is for a girl. Who gets the ball?' },
            hint: 'Who gets the ball? Does the word come before or after kicks?',
            why: '“She kicks it to him.” Him comes after the doing word kicks, and Ali is a boy.' },
          { type: 'sort', ask: 'Before the doing word, or after it?', bins: ['Before', 'After'],
            items: [['I', 0], ['me', 1], ['he', 0], ['him', 1], ['they', 0], ['them', 1]],
            hint: 'Try each word in “… waved.” and in “Mum waved at …”.',
            why: 'I, he and they come before the doing word: I waved. Me, him and them come after it: Mum waved at me.' },
          { type: 'fill', fig: pic('prn-wave', 'Three children wave at Grandma. Grandma waves back.'), template: 'The children wave at Grandma. She waves back at {0}.', bank: ['them', 'they', 'it'], answers: ['them'],
            wrong: { they: 'They comes before the doing word, like “They wave.” Here the word comes after it.', it: 'It is for a thing or an animal. Who does Grandma wave at?' },
            ask: 'Which word fits?',
            hint: 'Who does Grandma wave at? How many are there?',
            why: '“She waves back at them.” Them is for more than one, after the doing word.' },
          { type: 'choice', text: 'Mei wrote about her day.', ask: 'Which sentence is right?',
            options: ['Me and Ali went to the park.', 'Ali and I went to the park.', 'Ali and me went to the park.'], answer: 1,
            wrong: { 0: 'Take away “and Ali”. Would you say “Me went to the park”?', 2: 'Take away “Ali and”. Would you say “Me went to the park”?' },
            hint: 'Take away Ali, then read each one again.',
            why: '“Ali and I went to the park.” Take away Ali: “I went to the park” sounds right. We name the other person first.' },
          { type: 'widget', ask: 'Make the sentence. One tile does not belong.',
            widget: { type: 'build', words: ['Ali', 'and', 'I', 'play', 'chess', '.'], extra: ['me'],
              wrong: { me: 'Take away “Ali and”. Would you say “me play chess”?' }, hint: 'Name Ali first, then yourself.' },
            why: '“Ali and I play chess.” Take away Ali, and “I play chess” sounds right.' },
          { type: 'choice', fig: pic('prn-bro', 'Mei looks at a small boy, Jun, and says: “… is my brother.”'), ask: 'Which word fits?',
            options: ['He', 'Him', 'She'], answer: 0, cols: true,
            wrong: { 1: 'Say it out loud: “Him is my brother.” Him comes after a doing word, like “I see him.”', 2: 'She is for a girl or a woman. Look at Jun.' },
            hint: 'Jun is a boy. Read the sentence with each word.',
            why: '“He is my brother.” He starts the sentence. Him comes after a doing word, like “I see him.”' },
          { type: 'fill', template: 'My sister and I love Grandma’s cake. Every Sunday, {0} visit her, and she bakes for {1}.', bank: ['we', 'us', 'they', 'them'], answers: ['we', 'us'],
            wrong: { us: 'Us comes after the doing word. Who does the visiting?', we: 'We comes before the doing word. Here, the word comes after bakes for.', they: 'They is for other people. Who visits Grandma?', them: 'Them is for other people. Who does Grandma bake for?' },
            ask: 'Fill in both gaps.',
            hint: 'Both gaps mean my sister and me. Which one comes before the doing word?',
            why: '“Every Sunday, we visit her, and she bakes for us.” We comes before the doing word visit. Us comes after bakes.' },
        ],
        takeaways: ['I, he, she, we and they come before the doing word.', 'Me, him, her, us and them come after it: Mum called me.', 'Take away the other name to check: Ali and I went.'],
        say: { prompt: 'In your own words: why do we say “Mum called me”, not “Mum called I”?', ref: 'Me comes after the doing word. I comes before it, like “I called Mum”.' },
      },
      {
        id: 'whose', title: 'Whose is it?', mins: 5,
        goal: 'Use my, his, her, its, our and their to tell who something belongs to.',
        screens: [
          { type: 'choice', fig: pic('prn-bag', 'Mei holds her bag.'), ask: 'The bag belongs to Mei. Which is right?',
            options: ['This is her bag.', 'This is his bag.', 'This is she bag.'], answer: 0,
            wrong: { 1: 'His is for a boy or a man. Who has the bag?', 2: 'Say it out loud: “This is she bag.” Does it sound right?' },
            hint: 'Read each one out loud. Who has the bag?',
            why: '“This is her bag.” Her takes the place of Mei’s. It tells us whose bag it is.' },
          { type: 'say', title: 'Whose is it?',
            text: 'Some pronouns tell who something belongs to. Mei’s bag is her bag.',
            fig: grid([['my', 'it belongs to me'], ['his', 'it belongs to him'], ['her', 'it belongs to her'], ['its', 'it belongs to an animal or a thing'], ['our', 'it belongs to us'], ['their', 'it belongs to them']]) },
          { type: 'choice', fig: pic('prn-cap', 'Ali wears a cap.'), text: '“Ali wears a cap. … cap is new.”', ask: 'Which word fits?',
            options: ['His', 'Her', 'He'], answer: 0, cols: true,
            wrong: { 1: 'Her is for a girl or a woman. Who wears the cap?', 2: 'Say it out loud: “He cap is new.” Which word tells whose cap it is?' },
            hint: 'The cap belongs to Ali.',
            why: '“His cap is new.” His tells us the cap belongs to Ali.' },
          { type: 'fill', fig: KITE2, template: 'Ben and Mei made a kite. {0} kite flies high.', bank: ['Their', 'They', 'His'], answers: ['Their'],
            wrong: { They: 'Say it out loud: “They kite flies high.” Which word tells whose kite it is?', His: 'His is for one boy or one man. Who made the kite?' },
            ask: 'Which word fits?',
            hint: 'The kite belongs to Ben and Mei.',
            why: '“Their kite flies high.” Their tells us the kite belongs to more than one person.' },
          { type: 'widget', fig: DOG, ask: 'Swap the naming word that is said again.',
            widget: { type: 'prn-swap', text: '[The dog] wags [the dog’s|its] tail.', bank: ['its', 'his', 'it', 'their'],
              wrong: { his: 'We do not say if the dog is a boy or a girl. Which word is for an animal?' } },
            hint: 'Whose tail is it?',
            why: '“The dog wags its tail.” Its tells us the tail belongs to the dog.' },
          { type: 'choice', fig: pic('prn-my', 'Mei holds a book and talks to Ali: “This is … book.”'), ask: 'Mei talks about her own book. Which word fits?',
            options: ['my', 'her', 'your'], answer: 0, cols: true,
            wrong: { 1: 'Her is for a girl you talk about. Mei is talking about herself.', 2: 'Your is for the one you talk to. Whose book is it?' },
            hint: 'Mei is talking about herself. Which word goes with I?',
            why: '“This is my book.” When you talk about your own things, say my.' },
          { type: 'choice', fig: pic('prn-our', 'Ali and Ben stand in a ring with one ball. Ali talks to Mei: “This is … ball.”'), ask: 'The ball belongs to Ali and Ben. What does Ali say?',
            options: ['our', 'my', 'their'], answer: 0, cols: true,
            wrong: { 1: 'My is for one person. The ball belongs to Ali and Ben.', 2: 'Their is for other people. Ali is one of the two.' },
            hint: 'Ali is talking about himself and Ben.',
            why: '“This is our ball.” Ali is talking, and the ball belongs to Ali and Ben.' },
          { type: 'widget', ask: 'Swap each naming word that is said again.',
            widget: { type: 'prn-swap', text: '[Ali] lost [Ali’s|his] pencil. [Mei] lent [Ali|him] [Mei’s|her] pencil.', bank: ['he', 'him', 'his', 'she', 'her'] },
            hint: 'Find the names you hear for the second time.',
            why: '“Ali lost his pencil. Mei lent him her pencil.” His and her tell whose pencil. Him comes after the doing word lent.' },
          { type: 'write', ask: 'Write a sentence about something that belongs to you. Use my.', need: ['my'], min: 3,
            short: 'Add a few more words. What is it like?',
            example: 'My bag is blue.',
            hint: 'Think of your bag, your bed or your pet.',
            why: 'My tells us the thing belongs to you.' },
        ],
        takeaways: ['My, his, her, its, our and their tell who something belongs to.', 'Mei’s bag is her bag. Ali’s cap is his cap.', 'The dog wags its tail. Ben and Mei fly their kite.'],
        say: { prompt: 'In your own words: what do my, his, her and their tell us? Give an example.', ref: 'They tell who something belongs to, like “This is her bag.”' },
      },
    ],
    keyIdeas: [
      { id: 'pronoun', text: 'A <b>pronoun</b> is a word that takes the place of a naming word, so we do not say it again: Ali has a ball. He kicks it.', say: 'What does a pronoun do?' },
      { id: 'hesheit', text: '<b>He</b> is for a boy or a man. <b>She</b> is for a girl or a woman. <b>It</b> is for a thing, or an animal when we do not say if it is a boy or a girl. <b>They</b> is for more than one.', say: 'When do you use she, and when do you use they?' },
      { id: 'iyouwe', text: 'Say <b>I</b> for yourself, <b>you</b> for the one you talk to, and <b>we</b> for yourself and others. I is always a capital letter.', say: 'Which word do you use for yourself?' },
      { id: 'after', text: '<b>I, he, she, we</b> and <b>they</b> come before the doing word. <b>Me, him, her, us</b> and <b>them</b> come after it: Mum called me.', say: 'Why do we say “Mum called me”, not “Mum called I”?' },
      { id: 'check', text: 'To check, <b>take away the other name</b>. Ali and I went: I went. Mum called Ali and me: Mum called me.', say: 'How can you check “Ali and I”?' },
      { id: 'whose', text: '<b>My, his, her, its, our</b> and <b>their</b> tell who something belongs to: This is her bag. Ben and Mei fly their kite.', say: 'What does their tell us?', fig: KITE2 },
    ],
    glossary: [
      { term: 'pronoun', def: 'A word that takes the place of a naming word. Ali runs. He runs fast.' },
      { term: 'naming word', def: 'A word that names a person, an animal, a place or a thing. A pronoun can take its place.' },
      { term: 'he, she, it, they', def: 'He for a boy or a man, she for a girl or a woman, it for a thing or an animal, they for more than one.' },
      { term: 'I and me', def: 'Both are for the one talking. I comes before the doing word, me comes after it. I called Mum. Mum called me.' },
      { term: 'my, his, her, their', def: 'Words that tell who something belongs to: my book, his cap, her bag, their kite.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'who', fig: pic('cake', 'A big birthday cake with candles.'), text: '“The cake is on the table. … looks yummy.”', ask: 'Which word takes the place of the cake?',
        options: ['It', 'She', 'They'], answer: 0, cols: true,
        why: 'The cake is a thing, so we use it.' },
      { type: 'choice', lesson: 'who', text: '“The birds are in the tree. … sing every morning.”', ask: 'Which word takes the place of the birds?',
        options: ['They', 'It', 'He'], answer: 0, cols: true,
        why: 'There is more than one bird, so we use they.' },
      { type: 'widget', lesson: 'speak', ask: 'Fix this sentence.', widget: { type: 'fix', text: 'can i sit with you', caps: [0, 1], end: '?' },
        why: '“Can I sit with you?” I is always a capital letter, and the sentence asks something.' },
      { type: 'choice', lesson: 'speak', fig: pic('prn-we2', 'Ali and Ben stand together in a ring. Ali talks to Mei: “… are going to the zoo.”'), ask: 'Ali talks about Ben and himself. Which word fits?',
        options: ['We', 'They', 'I'], answer: 0, cols: true,
        why: '“We are going to the zoo.” Ali means himself and Ben, so he says we.' },
      { type: 'choice', lesson: 'after', ask: 'Which sentence is right?',
        options: ['Ben and me walk to school.', 'Ben and I walk to school.', 'Me and Ben walk to school.'], answer: 1,
        why: '“Ben and I walk to school.” Take away Ben: “I walk to school” sounds right.' },
      { type: 'fill', lesson: 'after', template: 'Mum hugs Ali and Mei. She loves {0} very much.', bank: ['them', 'they', 'it'], answers: ['them'],
        why: 'Them is for more than one, after the doing word loves.' },
      { type: 'fill', lesson: 'whose', template: 'Mei has a new bike. {0} bike is red.', bank: ['Her', 'She', 'His'], answers: ['Her'],
        why: 'Her tells us the bike belongs to Mei.' },
      { type: 'fill', lesson: 'whose', template: 'The children live here. This is {0} house.', bank: ['their', 'they', 'them'], answers: ['their'],
        why: 'Their tells us the house belongs to the children.' },
    ],
    explain: [
      { q: 'Mei wrote: “Me and Ali went to the park.” What needs fixing? Tell me why.',
        points: ['It should be “Ali and I went to the park.”', 'Take away Ali: we say “I went”, not “me went”.', 'I comes before the doing word went.'],
        model: 'It should be “Ali and I went to the park.” If we take away Ali, “I went to the park” sounds right and “Me went to the park” does not. I comes before the doing word.' },
      { q: 'Ravi wrote: “My sister is kind. It helps me read.” What needs fixing? Tell me why.',
        points: ['It should be she, not it.', 'It is for a thing or an animal, not a person.', 'My sister is a girl, so we use she.'],
        model: 'It should be “She helps me read.” It is for a thing or an animal. My sister is a girl, so the pronoun is she.' },
    ],
    simulate: [
      { title: 'Word swapper', intro: 'Tap a naming word that is said again, then tap a pronoun to swap it in.',
        screens: [
          { type: 'widget', ask: 'Swap each naming word that is said again.', widget: { type: 'prn-swap', text: '[Ben] has a new bike. [Ben|he] rides [the bike|it] to school.', bank: ['he', 'she', 'it', 'they'] },
            why: '“Ben has a new bike. He rides it to school.”' },
          { type: 'widget', ask: 'Swap each naming word that is said again.', widget: { type: 'prn-swap', text: '[Mei] and [Lily] are friends. [Mei and Lily|they] sit together.', bank: ['he', 'she', 'it', 'they'] },
            why: '“Mei and Lily are friends. They sit together.” Two girls are more than one.' },
          { type: 'widget', ask: 'Swap each naming word that is said again.', widget: { type: 'prn-swap', text: '[My sister] is sleepy. Mum puts [my sister|her] to bed.', bank: ['she', 'her', 'it', 'they'] },
            why: '“Mum puts her to bed.” Her comes after the doing word puts.' },
          { type: 'widget', ask: 'Swap each naming word that is said again.', widget: { type: 'prn-swap', text: '[Ali] and I made a sandcastle. [Ali and I|we] like [the sandcastle|it] very much.', bank: ['we', 'us', 'it', 'they'] },
            why: '“We like it very much.” We is for Ali and me together, and it is for the sandcastle.' },
          { type: 'widget', ask: 'Swap each naming word that is said again.', widget: { type: 'prn-swap', text: '[Grandma] gave [Ravi] a hug. [Grandma|she] loves [Ravi|him].', bank: ['he', 'him', 'she', 'her'] },
            why: '“She loves him.” She comes before the doing word, and him comes after it.' },
        ] },
      { title: 'Who is it?', intro: 'Look at the picture. Choose the pronoun that takes its place.',
        screens: [
          { type: 'choice', fig: MUM, ask: 'Which word takes the place of Mum?', options: ['he', 'she', 'it', 'they'], answer: 1, cols: true, why: 'Mum is a woman, so we use she.' },
          { type: 'choice', fig: DAD, ask: 'Which word takes the place of Dad?', options: ['he', 'she', 'it', 'they'], answer: 0, cols: true, why: 'Dad is a man, so we use he.' },
          { type: 'choice', fig: pic('cat', 'A cat sits on a mat.'), ask: 'Which word takes the place of the cat?', options: ['he', 'she', 'it', 'they'], answer: 2, cols: true, why: 'We do not say if the cat is a boy or a girl, so we use it.' },
          { type: 'choice', fig: KIDS, ask: 'Which word takes the place of Ali, Mei and Ben?', options: ['he', 'she', 'it', 'they'], answer: 3, cols: true, why: 'Three children are more than one, so we use they.' },
          { type: 'choice', fig: MEI, ask: 'Which word takes the place of the book?', options: ['he', 'she', 'it', 'they'], answer: 2, cols: true, why: 'A book is a thing, so we use it.' },
        ] },
      { title: 'Before or after?', intro: 'Choose the word that fits. Is it before or after the doing word?',
        screens: [
          { type: 'choice', ask: '… like ice cream.', options: ['I', 'Me'], answer: 0, cols: true, why: '“I like ice cream.” I comes before the doing word.' },
          { type: 'choice', ask: 'Dad drove … to school.', options: ['I', 'me'], answer: 1, cols: true, why: '“Dad drove me to school.” Me comes after the doing word.' },
          { type: 'choice', ask: '… is my best friend.', options: ['He', 'Him'], answer: 0, cols: true, why: '“He is my best friend.” He starts the sentence.' },
          { type: 'choice', ask: 'Grandma made a cake for …', options: ['we', 'us'], answer: 1, cols: true, why: '“Grandma made a cake for us.” Us comes after the doing word.' },
          { type: 'choice', ask: 'Ali and … play football every day.', options: ['I', 'me'], answer: 0, cols: true, why: 'Take away Ali: “I play football” sounds right, so it is Ali and I.' },
          { type: 'choice', ask: '… live next door.', options: ['They', 'Them'], answer: 0, cols: true, why: '“They live next door.” They comes before the doing word.' },
        ] },
    ],
  });
})();
