/* NasLearn · English · Rhymes and poems (Primary 2 listening, reading and enjoying language)
   Words that rhyme end with the same sound (cat, hat, mat; cake, lake): take
   away the first sound and the part left is the same. Starting the same is
   not rhyming (cat and car). Word families end with the same letters (at,
   ake, ing): change the first letter to make new words, and check each one
   is a real word. Rhyming is about sound, not letters: shoe, glue and two
   rhyme; toe looks like shoe but does not. In a poem the last words of the
   lines often rhyme in pairs; a poem has a beat, clapped as in Sounds and
   spelling (e-phon), one clap for each beat; what a poem is about and how
   the writer feels, from what the writer says and does. Finishing a rhyme
   with a word that rhymes and makes sense, keeping the beat, and writing a
   two line rhyme of her own.
   Every poem here is written for this topic.
   Left out on purpose: the strong beat (stress) in a line, so "beat" means
   one clap, as in Sounds and spelling; rhyme patterns other than pairs;
   the words verse, stanza and near rhyme; words that look alike but do not
   rhyme beyond shoe and toe.
   Topic scenes (prefix rhy): rhy-cathatmat, rhy-star, rhy-shoeglue (labelled
   pictures in a row), rhy-frog (a frog on a log), rhy-storm (a child hiding
   in bed in a storm), rhy-shoes (a girl in new shoes, walking to school),
   rhy-bee (a bee by a tree), rhy-night (the moon over a house).
   Topic CSS: rhy-pm (a poem in a box, inside text), rhy-pt, rhy-hl, rhy-nw,
   rhy-fams, rhy-ck, rhy-t, rhy-v and the widgets' own classes below.
   Three widgets of its own, registered here:
     rhy-wheel  a word wheel: turn it, or tap a letter, to change the first
                letter in front of a family ending (at, ake, ug, ig); a line
                of words says whether each word is real. Make some real
                words, or finish a line of a rhyme with a word that makes
                sense, or (Play) switch families freely.
     rhy-poem   a short poem, line by line; tap the words that rhyme, or
                the word that shows something. Static as a figure.
     rhy-beat   clap the beats in one line of a poem. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const and = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`);
  /** Mark the given words in a line of text. */
  const mark = (ln, hl) => (hl || []).reduce((s, w) => s.replace(new RegExp(`\\b${w}\\b`), `<span class="rhy-hl">${w}</span>`), ln);
  /** A poem in a box, for a screen's text, so it stays on screen with its question and is read aloud. */
  const poem = (p, hl) => `<span class="rhy-pm">${p.t ? `<span class="rhy-pt">${p.t}</span><br>` : ''}${p.l.map((ln) => mark(ln, hl)).join('<br>')}</span>`;
  /** Rows of words with the part that rhymes marked: [['at family', [['c', 'at'], ['h', 'at']]]]. */
  const fams = (rows) => box(`<div class="rhy-fams">${rows.map(([lab, ws]) => `<div class="rhy-fam">${lab ? `<small>${lab}</small>` : ''}${ws.map(([a, b]) => `<span class="rhy-w">${a}<em>${b}</em></span>`).join('')}</div>`).join('')}</div>`);
  const CHECKS = box(`<div class="rhy-ck"><div class="h"><span></span><b>Rhymes with bee?</b><b>Makes sense?</b></div>${[['tree', 1, 1], ['sea', 1, 0], ['sky', 0, 1]]
    .map(([w, a, b]) => `<div${a && b ? ' class="best"' : ''}><span>${w}</span><i class="${a ? 'y' : 'n'}">${a ? 'yes' : 'no'}</i><i class="${b ? 'y' : 'n'}">${b ? 'yes' : 'no'}</i></div>`).join('')}</div>`);

  /* ---------- the poems, all written for this topic ---------- */
  const THUNDER = { t: 'Thunder', l: ['The thunder goes boom,', 'a flash lights my room.', 'I hide in my bed,', 'a sheet on my head.'] };
  const SHOES = { t: 'New Shoes', l: ['My shoes are new,', 'so bright and blue.', 'I walk to school,', 'I feel so cool.'] };
  const RAIN = { t: 'Rain', l: ['The rain comes down', 'all over town.', 'I splash and play', 'on this wet day.'] };
  const BALLOON = { t: 'My Balloon', l: ['I let go of my red balloon.', 'It floated up, up to the moon.', 'I watched it go, and gave a cry.', 'I did not get to say goodbye.'] };
  const POOL = { t: 'The Pool', l: ['Into the pool,', 'so blue and cool.', 'We kick and splash,', 'we race, we dash.'] };

  S.css('e-poem', `
.rhy-nw{white-space:nowrap}
.rhy-pm{display:block;background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);border-radius:var(--radius);padding:10px 16px 12px;font-size:21px;line-height:1.6;color:var(--ink)}
.figbox .rhy-pm{border:0;background:none;padding:0 4px}
.rhy-pt{display:inline-block;font-size:16px;font-weight:700;color:var(--subj);margin-bottom:2px}
.rhy-hl{color:var(--subj);font-weight:700;border-bottom:2.5px solid var(--subj)}
.rhy-fams{display:grid;gap:8px;width:100%}
.rhy-fam{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:4px 16px;padding:8px 10px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.rhy-fam small{flex-basis:100%;text-align:center;font-size:15px;font-weight:700;color:var(--ink3)}
.rhy-w{font-size:26px;line-height:1.35}
.rhy-w em{font-style:normal;font-weight:700;color:var(--subj);border-bottom:3px solid var(--subj)}
.rhy-ck{display:grid;gap:6px;width:100%}
.rhy-ck>div{display:grid;grid-template-columns:62px minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:center;padding:2px 4px;border-radius:12px}
.rhy-ck>div.best{background:var(--soft)}
.rhy-ck span{font-size:22px;font-weight:700}
.rhy-ck b{font-size:15px;line-height:1.25;color:var(--ink3);text-align:center}
.rhy-ck i{font-style:normal;text-align:center;font-size:18px;font-weight:700;padding:5px 4px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper)}
.rhy-ck i.y{border-color:var(--ok);color:var(--ok)}
.rhy-ck i.n{border-color:var(--shu);color:var(--shu)}
.pic-svg .rhy-t{font:700 19px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .rhy-v *{vector-effect:non-scaling-stroke}
.pic-svg .rhy-thick{stroke-width:4.5}
.pic-svg .rhy-trail{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:4 6;stroke-linecap:round}
.pic-svg .rhy-bolt{fill:var(--kin);stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round}
.rhy-note{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:24px;max-width:38ch;margin:0 auto}
.rhy-wh{display:grid;gap:12px;justify-items:center}
.rhy-fchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.rhy-chip{appearance:none;font:700 19px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;min-width:58px;padding:0 14px;cursor:pointer;touch-action:manipulation}
.rhy-chip:hover{border-color:var(--ink3)}
.rhy-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.rhy-lines{font-size:21px;line-height:1.7;text-align:center}
.rhy-gap{display:inline-block;padding:0 2px;border-bottom:3px solid var(--subj);color:var(--subj);font-weight:700}
.rhy-dial{position:relative;width:264px;height:264px;flex:none}
.rhy-face{position:absolute;inset:3px;border-radius:50%;background:var(--paper);border:2px solid var(--line2);box-shadow:0 3px 0 var(--line)}
.rhy-ring{position:absolute;inset:0;transition:transform .45s cubic-bezier(.3,.7,.3,1)}
.rhy-l{appearance:none;position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;padding:0;border:1.5px solid var(--line2);border-radius:50%;background:var(--bg2);font:700 24px/1 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation}
.rhy-l span{display:block;transition:transform .45s cubic-bezier(.3,.7,.3,1)}
.rhy-l:hover{border-color:var(--ink3)}
.rhy-l.on{background:var(--subj);border-color:var(--subj);color:var(--on)}
.rhy-sel{position:absolute;left:50%;top:1px;width:62px;height:62px;margin-left:-31px;border-radius:50%;border:3px solid var(--subj);pointer-events:none}
.rhy-hub{position:absolute;left:50%;top:50%;width:140px;height:140px;margin:-70px 0 0 -70px;border-radius:50%;display:grid;place-items:center;align-content:center;gap:2px;background:var(--bg2);border:2px dashed var(--line2)}
.rhy-hub.real{border-style:solid;border-color:var(--subj);background:var(--soft)}
.rhy-hub.right{border:2.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.rhy-hub.wrong{border:2.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.rhy-word{font:400 40px/1.1 var(--text);white-space:nowrap}
.rhy-word b{color:var(--subj);font-weight:700}
.rhy-word span{display:inline-block;line-height:1.05;padding-bottom:4px;border-bottom:3px solid var(--ink3)}
.rhy-tag{font-size:14px;font-weight:700;color:var(--ink3)}
.rhy-hub.real .rhy-tag{color:var(--subj)}
.rhy-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.rhy-acts .btn{min-height:50px}
.rhy-acts svg,.rhy-bt .btn svg{width:20px;height:20px}
.rhy-turn{border-color:var(--subj);color:var(--subj)}
.rhy-found{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;min-height:34px;max-width:340px}
.rhy-found small{flex-basis:100%;text-align:center;font-size:15px;font-weight:700;color:var(--ink3)}
.rhy-found span{font:700 18px var(--text);padding:3px 12px;border-radius:999px;background:var(--soft);border:1.5px solid var(--subj)}
.rhy-pc{display:grid;gap:10px}
.rhy-pc>.rhy-pt{font-size:17px}
.rhy-pls{display:grid;gap:2px;font-size:23px;line-height:1.5}
.rhy-pw{appearance:none;font:inherit;color:var(--ink);background:transparent;border:0;border-bottom:3px solid transparent;border-radius:6px;padding:3px 5px;margin:0 -2px;min-height:46px;cursor:pointer;touch-action:manipulation}
.rhy-pw:hover{background:var(--bg2)}
.rhy-pw[aria-pressed=true]{background:var(--soft);border-bottom-color:var(--subj);box-shadow:inset 0 0 0 1.5px var(--subj)}
.rhy-pw.right{background:color-mix(in srgb,var(--ok) 16%,transparent);border-bottom-color:var(--ok);box-shadow:none}
.rhy-pw.wrong{background:color-mix(in srgb,var(--shu) 12%,transparent);border-bottom-color:var(--shu);box-shadow:none}
.rhy-pp{margin-left:-3px}
.rhy-pc.locked .rhy-pw{pointer-events:none}
.rhy-bt{display:grid;gap:12px;justify-items:center}
.rhy-bt-line{font:700 26px/1.35 var(--text);text-align:center;max-width:100%;overflow-wrap:anywhere}
.rhy-bt-line i{font-style:normal;color:var(--ink3);padding:0 4px}
.rhy-clap{appearance:none;display:grid;place-items:center;align-content:center;gap:2px;width:104px;height:104px;border-radius:50%;border:0;background:var(--subj);color:var(--on);font:700 20px var(--text);cursor:pointer;touch-action:manipulation;box-shadow:0 4px 0 color-mix(in srgb,var(--subj) 55%,var(--ink))}
.rhy-clap:active{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--subj) 55%,var(--ink))}
.rhy-clap svg{width:34px;height:16px}
.rhy-dots{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:22px;max-width:300px}
.rhy-dots i{width:22px;height:22px;border-radius:50%;background:var(--subj)}
.rhy-bt.right .rhy-dots i{background:var(--ok)}
.rhy-bt.wrong .rhy-dots i{background:var(--shu)}
@media (prefers-reduced-motion:no-preference){.rhy-dots i.new{animation:rhy-pop .25s ease-out}}
@keyframes rhy-pop{from{transform:scale(.3)}to{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.rhy-ring,.rhy-l span{transition:none}}
@media (max-width:520px){.rhy-pm{font-size:20px}.rhy-pls{font-size:22px}.rhy-bt-line{font-size:23px}}
`);

  /* ---------- rhy-wheel: a word wheel ----------
     cfg: fam ('at', 'ake', 'ug' or 'ig', from FAM below), or end, letters and real for a family of your own.
          find: 3, make this many different real words (ready once she has), or
          target ('cake', or a list) with lines ['Today we will bake,', 'a big birthday ___.']: turn the wheel
          to the word that finishes the line; wrong { word: 'message' } replaces the built in message.
          families ['at', 'ake', ...]: a free wheel with a chip for each family (Play).
          start: the letter at the top to begin with (an index; best one that makes a word that is not real).
     Turn the wheel, or tap a letter to turn it to the top. The line of words says whether the word is real.
     In ctx.figure or ctx.free mode nothing is marked. */
  const FAM = {
    at: { end: 'at', letters: ['z', 'c', 'h', 'm', 'd', 'b', 's', 'r', 'p'], real: ['cat', 'hat', 'mat', 'bat', 'sat', 'rat', 'pat'] },
    ake: { end: 'ake', letters: ['n', 'c', 'l', 'm', 'g', 'b', 't', 'w', 'r'], real: ['cake', 'lake', 'make', 'bake', 'take', 'wake', 'rake'] },
    ug: { end: 'ug', letters: ['z', 'b', 'h', 'j', 'k', 'm', 'r', 't', 'd'], real: ['bug', 'hug', 'jug', 'mug', 'rug', 'tug', 'dug'] },
    ig: { end: 'ig', letters: ['h', 'b', 'd', 'f', 'k', 'p', 'w'], real: ['big', 'dig', 'fig', 'pig', 'wig'] },
  };
  const TURN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4.5H15"/></svg>';
  S.widget('rhy-wheel', (host, cfg, ctx) => {
    const marked = !ctx.figure && !ctx.free;
    const fams = (cfg.families || (cfg.fam ? [cfg.fam] : [])).map((k) => (typeof k === 'string' ? FAM[k] : k)).filter(Boolean);
    if (!fams.length) fams.push({ end: cfg.end, letters: cfg.letters, real: cfg.real });
    const targets = cfg.target ? [].concat(cfg.target) : null;
    const find = marked && !targets ? (cfg.find || 3) : 0;
    const R = 100;
    let F = fams[0], pos = cfg.start || 0, touched = false, locked = false, hub = '';
    const found = [];
    const mod = (a, n) => ((a % n) + n) % n;
    const n = () => F.letters.length;
    const step = () => 360 / n();
    const top = () => mod(pos, n());
    const letter = () => F.letters[top()];
    const word = () => letter() + F.end;
    const real = (w) => F.real.includes(w);
    const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const w = el('div', 'rhy-wh');
    w.innerHTML = `${fams.length > 1 ? `<div class="rhy-fchips" role="group" aria-label="Choose a word family">${fams.map((f, k) => `<button type="button" class="rhy-chip" data-f="${k}" aria-pressed="false">${esc(f.end)}</button>`).join('')}</div>` : ''}
      ${cfg.lines ? '<div class="rhy-lines"></div>' : ''}
      <div class="rhy-dial"><div class="rhy-face"></div><div class="rhy-ring" role="group" aria-label="Letters on the wheel"></div><div class="rhy-sel" aria-hidden="true"></div><div class="rhy-hub"><div class="rhy-word"></div><div class="rhy-tag"></div></div></div>
      <div class="rhy-acts"><button type="button" class="btn rhy-turn" data-a="turn">${TURN_SVG}<span>Turn the wheel</span></button>${S.canSpeak() ? `<button type="button" class="btn" data-a="hear">${S.SPEAK_SVG}<span>Hear it</span></button>` : ''}</div>
      <div class="rhy-note" aria-live="polite"></div>${targets ? '' : '<div class="rhy-found"></div>'}`;
    host.appendChild(w);
    const ring = w.querySelector('.rhy-ring'), hubEl = w.querySelector('.rhy-hub'), wordEl = w.querySelector('.rhy-word'), tagEl = w.querySelector('.rhy-tag');
    const noteEl = w.querySelector('.rhy-note'), foundEl = w.querySelector('.rhy-found'), linesEl = w.querySelector('.rhy-lines');
    const say = (t) => { noteEl.textContent = t; };
    const TAP = 'Turn the wheel, or tap a letter, to change the first letter.';
    const about = () => `“${letter()}” and “${F.end}” make “${word()}”. ${real(word()) ? `${cap(word())} is a real word.` : 'That is not a real word.'}`;
    const linesText = (wd) => (cfg.lines || []).map((ln) => ln.replace('___', wd)).join(' ');
    const madeAll = () => `You made ${found.length} real ${found.length === 1 ? 'word' : 'words'}: ${and(found)}.`;
    const keep = () => { if (real(word()) && !found.includes(word())) found.push(word()); };

    function build() {
      ring.innerHTML = F.letters.map((l, k) => `<button type="button" class="rhy-l" data-k="${k}" aria-label="${esc(l)}" style="transform:rotate(${k * step()}deg) translateY(-${R}px) rotate(${-k * step()}deg)"><span>${esc(l)}</span></button>`).join('');
      w.querySelectorAll('[data-f]').forEach((c) => c.setAttribute('aria-pressed', String(fams[+c.dataset.f] === F)));
    }
    function paint(still) {
      if (still) ring.style.transition = 'none';
      ring.style.transform = `rotate(${-pos * step()}deg)`;
      ring.querySelectorAll('.rhy-l').forEach((b, k) => {
        const sp = b.firstElementChild;
        if (still) sp.style.transition = 'none';
        sp.style.transform = `rotate(${pos * step()}deg)`;
        b.classList.toggle('on', k === top()); b.setAttribute('aria-pressed', String(k === top()));
      });
      if (still) { void ring.offsetWidth; ring.style.transition = ''; ring.querySelectorAll('.rhy-l span').forEach((sp) => { sp.style.transition = ''; }); }
      wordEl.innerHTML = `<b>${esc(letter())}</b><span>${esc(F.end)}</span>`;
      wordEl.setAttribute('aria-label', word());
      tagEl.textContent = real(word()) ? 'a real word' : 'not a word';
      hubEl.className = `rhy-hub${hub ? ' ' + hub : real(word()) ? ' real' : ''}`;
      if (linesEl) linesEl.innerHTML = cfg.lines.map((ln) => esc(ln).replace('___', `<span class="rhy-gap">${esc(word())}</span>`)).join('<br>');
      if (foundEl) foundEl.innerHTML = `<small>${found.length ? `Real words you made${find ? ` (${Math.min(found.length, find)} of ${find})` : ''}:` : 'The real words you make go here.'}</small>${found.map((x) => `<span>${esc(x)}</span>`).join('')}`;
    }
    function turnTo(k) { let d = k - top(); if (d > n() / 2) d -= n(); if (d < -n() / 2) d += n(); pos += d; }
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const fc = ev.target.closest('[data-f]');
      if (fc) {
        F = fams[+fc.dataset.f]; pos = 0; found.length = 0; hub = ''; keep();
        build(); paint(true); S.sfx('tap'); say(`The ${F.end} family. ${about()}`); ctx.changed(); return;
      }
      const a = ev.target.closest('[data-a]');
      if (a && a.dataset.a === 'hear') { if (S.canSpeak()) S.speak(word()); say(`You heard “${word()}”.`); return; }
      const lb = ev.target.closest('.rhy-l');
      if (a && a.dataset.a === 'turn') pos += 1;
      else if (lb && +lb.dataset.k !== top()) turnTo(+lb.dataset.k);
      else if (lb) { say(about()); return; }
      else return;
      touched = true; hub = ''; keep(); S.sfx('tap');
      if (S.pref('readAloud', false)) S.speak(word());
      paint(false); say(about()); ctx.changed();
    });
    build(); keep(); paint(true); say(`${about()} ${TAP}`);

    return {
      speak: () => `${cfg.lines ? cfg.lines.map((ln) => ln.replace('___', 'blank')).join(' ') + ' ' : ''}The word wheel makes words that end in ${F.end}. It now says ${word()}.`,
      ready: () => (!marked ? true : targets ? touched : found.length >= find),
      check() {
        if (!marked) return { ok: true };
        const wd = word();
        if (targets) {
          if (targets.includes(wd)) { hub = 'right'; paint(false); say(linesText(wd)); return { ok: true }; }
          hub = 'wrong'; paint(false); say(about());
          if (cfg.wrong && cfg.wrong[wd]) return { ok: false, msg: cfg.wrong[wd] };
          return { ok: false, msg: real(wd) ? `“${wd}” rhymes, and it is a real word. Does it make sense in the line?` : `“${wd}” is not a real word. Turn the wheel to another letter.` };
        }
        if (found.length >= find) { hub = 'right'; paint(false); say(madeAll()); return { ok: true }; }
        return { ok: false, msg: `You have made ${found.length} real ${found.length === 1 ? 'word' : 'words'}. Turn the wheel to make ${find - found.length} more.` };
      },
      retry() { hub = ''; paint(false); say(TAP); },
      reveal() {
        if (targets) { const k = F.letters.findIndex((l) => targets.includes(l + F.end)); if (k >= 0) turnTo(k); }
        else {
          F.letters.forEach((l) => { const wd = l + F.end; if (found.length < find && real(wd) && !found.includes(wd)) found.push(wd); });
          const k = F.letters.findIndex((l) => l + F.end === found[found.length - 1]); if (k >= 0) turnTo(k);
        }
        touched = true; hub = 'right'; paint(false);
        say(targets ? linesText(word()) : madeAll());
      },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- rhy-poem: tap words in a poem ----------
     cfg: title, lines ['The thunder goes boom,', …], answers ['boom', 'room', …] (the words to tap; every word
          in the poem that matches is one to find), what ('rhyming word'), whats (plural), notes { word: 'why not' },
          other: the message for a word with no note of its own. static: true (or as a figure) shows the poem
          only, with the words in hl marked. */
  S.widget('rhy-poem', (host, cfg, ctx) => {
    const still = !!(cfg.static || ctx.figure);
    const marked = !still && !ctx.free;
    const norm = (s) => String(s).toLowerCase().replace(/[^a-z’']/g, '');
    let i = 0, locked = false;
    const L = cfg.lines.map((ln) => ln.split(/\s+/).filter(Boolean).map((t) => {
      const m = t.match(/^([“‘"(]*)(.*?)([.,?!;:”’")]*)$/);
      return { pre: m[1], w: m[2], p: m[3], i: i++ };
    }));
    const toks = [].concat(...L);
    const ans = (cfg.answers || []).map(norm), hls = (cfg.hl || []).map(norm);
    const want = new Set(toks.filter((t) => ans.includes(norm(t.w))).map((t) => t.i));
    const sel = new Set();
    const what = cfg.what || 'word', whats = cfg.whats || what + 's';
    const word = (t) => (still
      ? `${esc(t.pre)}${hls.includes(norm(t.w)) ? `<span class="rhy-hl">${esc(t.w)}</span>` : esc(t.w)}${esc(t.p)}`
      : `${esc(t.pre)}<button type="button" class="rhy-pw" data-i="${t.i}" aria-pressed="false">${esc(t.w)}</button>${t.p ? `<span class="rhy-pp">${esc(t.p)}</span>` : ''}`);
    const w = el('div', 'rhy-pc');
    w.innerHTML = `${cfg.title ? `<div class="rhy-pt">${esc(cfg.title)}</div>` : ''}<div class="rhy-pls">${L.map((ts) => `<div class="rhy-pl">${ts.map(word).join(' ')}</div>`).join('')}</div>${still ? '' : '<div class="rhy-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const speak = () => `${cfg.title ? cfg.title + '. ' : ''}${cfg.lines.map((ln) => ln.replace(/[,;:]$/, '')).join('. ')}`;
    if (still) return { speak, ready: () => true, check: () => ({ ok: true }) };
    const btns = [...w.querySelectorAll('.rhy-pw')];
    const noteEl = w.querySelector('.rhy-note');
    const TAP = 'Tap a word to choose it. Tap it again to let it go.';
    const status = () => (sel.size ? `You chose ${sel.size} ${sel.size === 1 ? 'word' : 'words'}.` : TAP);
    const paint = () => btns.forEach((b, k) => b.setAttribute('aria-pressed', String(sel.has(k))));
    const doneText = () => `${and(toks.filter((t) => want.has(t.i)).map((t) => t.w))}.`;
    noteEl.textContent = TAP;
    w.addEventListener('click', (ev) => {
      const b = ev.target.closest('.rhy-pw');
      if (!b || locked) return;
      const k = +b.dataset.i;
      if (sel.has(k)) sel.delete(k); else sel.add(k);
      btns.forEach((x) => x.classList.remove('wrong', 'right'));
      paint(); S.sfx('tap');
      if (sel.has(k) && S.pref('readAloud', false)) S.speak(toks[k].w);
      noteEl.textContent = status();
      ctx.changed();
    });
    return {
      speak,
      ready: () => !marked || sel.size > 0,
      check() {
        if (!marked) return { ok: true };
        const extra = [...sel].filter((k) => !want.has(k)), missing = [...want].filter((k) => !sel.has(k));
        if (!extra.length && !missing.length) { btns.forEach((b, k) => b.classList.toggle('right', want.has(k))); noteEl.textContent = doneText(); return { ok: true }; }
        if (extra.length) {
          extra.forEach((k) => btns[k].classList.add('wrong'));
          noteEl.textContent = extra.length === 1 ? 'The word marked needs another look.' : 'The words marked need another look.';
          const t = toks[extra[0]].w, nt = cfg.notes || {};
          return { ok: false, msg: nt[t] || nt[norm(t)] || cfg.other || `“${t}” is not a ${what}.` };
        }
        noteEl.textContent = `You found ${sel.size}. Look for ${missing.length} more.`;
        return { ok: false, msg: `There ${missing.length === 1 ? 'is' : 'are'} ${missing.length} more ${missing.length === 1 ? what : whats} to find.` };
      },
      retry() { btns.forEach((b, k) => { if (b.classList.contains('wrong')) sel.delete(k); b.classList.remove('wrong', 'right'); }); paint(); noteEl.textContent = status(); },
      reveal() { sel.clear(); want.forEach((k) => sel.add(k)); paint(); btns.forEach((b, k) => { b.classList.remove('wrong'); b.classList.toggle('right', want.has(k)); }); noteEl.textContent = doneText(); },
      lock(on) { locked = !!on; w.classList.toggle('locked', !!on); },
      destroy() {},
    };
  });

  /* ---------- rhy-beat: clap the beats in a line ----------
     cfg: line ('The thunder goes boom'), beats ['The', 'thun', 'der', 'goes', 'boom'].
     In ctx.figure or ctx.free mode nothing is marked. */
  const CLAP = '<svg viewBox="0 0 34 16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M17 2v8M5 5l5 7M29 5l-5 7"/></svg>';
  S.widget('rhy-beat', (host, cfg, ctx) => {
    const live = !ctx.figure && !ctx.free, MAX = 14, len = cfg.beats.length;
    let n = 0, locked = false;
    const w = el('div', 'rhy-bt');
    w.innerHTML = `<div class="rhy-bt-line">${esc(cfg.line)}</div>${S.canSpeak() ? `<button type="button" class="btn small" data-a="hear">${S.SPEAK_SVG}<span>Hear the line</span></button>` : ''}
      <button type="button" class="rhy-clap" data-a="clap" aria-label="Clap">${CLAP}<span>Clap</span></button>
      <div class="rhy-dots" aria-hidden="true"></div><div class="rhy-note" aria-live="polite"></div>
      <button type="button" class="btn quiet small" data-a="again" hidden>Start again</button>`;
    host.appendChild(w);
    const lineEl = w.querySelector('.rhy-bt-line'), dots = w.querySelector('.rhy-dots'), noteEl = w.querySelector('.rhy-note'), again = w.querySelector('[data-a="again"]');
    const TAP = 'Say the line slowly. Tap Clap once for each beat.';
    const note = (t) => { noteEl.textContent = t; };
    const times = (k) => `${k} ${k === 1 ? 'time' : 'times'}`;
    function paint(mk, added) {
      dots.innerHTML = '<i></i>'.repeat(n);
      if (added && dots.lastChild) dots.lastChild.className = 'new';
      w.classList.remove('right', 'wrong'); if (mk) w.classList.add(mk);
      again.hidden = n === 0 || !!mk;
    }
    const split = () => { lineEl.innerHTML = cfg.beats.map(esc).join('<i>·</i><wbr>'); note(`${cfg.beats.join(', ')}: ${len} beats.`); };
    w.addEventListener('click', (ev) => {
      if (locked) return;
      const a = ev.target.closest('[data-a]'); if (!a) return;
      if (a.dataset.a === 'hear') { if (S.canSpeak()) S.speak(cfg.line); return; }
      if (a.dataset.a === 'again') { n = 0; S.sfx('tap'); note(TAP); paint(); ctx.changed(); w.querySelector('.rhy-clap').focus({ preventScroll: true }); return; }
      if (n >= MAX) { note('That is a lot of claps. Tap Start again to count again.'); return; }
      n++; S.sfx('tap');
      note(`${n} ${n === 1 ? 'clap' : 'claps'}.`);
      paint('', true); ctx.changed();
    });
    note(TAP); paint();
    return {
      speak: () => `The line is: ${cfg.line}.`,
      ready: () => n > 0,
      check() {
        if (!live) return { ok: true };
        if (n === len) { paint('right'); split(); return { ok: true }; }
        paint('wrong'); note(`You clapped ${times(n)}.`);
        return { ok: false, msg: n < len ? `You clapped ${times(n)}. Say the line slowly. Did every beat get a clap?` : `You clapped ${times(n)}. Say the line slowly. Did you clap more than once on a beat?` };
      },
      retry() { n = 0; note(TAP); paint(); },
      reveal() { n = len; paint('right'); split(); },
      lock(on) { locked = !!on; },
      destroy() {},
    };
  });

  /* ---------- drawings ---------- */
  const ground = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const starD = (cx, cy, r) => { let d = ''; for (let k = 0; k < 10; k++) { const a = Math.PI / 5 * k - Math.PI / 2, rr = k % 2 ? r * 0.45 : r; d += `${k ? 'L' : 'M'}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; };
  const STAR = (cx, cy, r, edge) => `<path class="kin" d="${starD(cx, cy, r)}"/>${edge ? `<path class="ink" d="${starD(cx, cy, r)}"/>` : ''}`;
  /** Small pictures, each standing on (0, 0). */
  const ICON = {
    cat: '<g class="rhy-v" transform="scale(.82) translate(-178 -150)"><path class="ink" d="M202 140c20 0 26-14 18-26"/><path class="fill" d="M140 150c-6-30 6-50 30-50s38 20 32 50z"/><circle class="fill" cx="172" cy="86" r="22"/><path class="fill" d="M154 74l-4-20 16 10zM190 74l4-20-16 10z"/><circle class="dot" cx="164" cy="86" r="2.4"/><circle class="dot" cx="180" cy="86" r="2.4"/><path class="ink" d="M168 94q4 3 8 0"/></g>',
    hat: '<ellipse class="dye" cx="0" cy="-10" rx="44" ry="9"/><path class="dye" d="M-25 -12C-25 -41 -14 -51 0 -51S25 -41 25 -12Z"/><rect class="kin" x="-22.5" y="-31" width="45" height="7"/>',
    mat: '<path class="ink" d="M-40 0v7M-30 0v7M-20 0v7M-10 0v7M0 0v7M10 0v7M20 0v7M30 0v7M40 0v7"/><path class="dye" d="M-46 0l13-24h66l13 24z"/><path class="ink" d="M-40 -8h80M-35 -16h70" opacity=".55"/>',
    star: STAR(0, -42, 40, true),
    shoe: '<path class="dye" d="M-40 -6V-29q0-6 6-6h11q3 9 13 9q9 0 11-6l16 10q14 6 19 14v8z"/><rect class="paper" x="-43" y="-8" width="83" height="8" rx="3"/><path class="ink" d="M-5 -27l5-7M3 -24l5-7M11 -21l5-7"/>',
    glue: '<rect class="paper" x="-18" y="-54" width="36" height="54" rx="6"/><rect class="kin" x="-13" y="-40" width="26" height="18" rx="2"/><path class="dye" d="M-9 -54v-8h18v8z"/><path class="dye" d="M-4 -62l4-14 4 14z"/>',
  };
  /** Pictures in a row, each with its word under it. */
  const strip = (items) => items.map(([lab, svg], k) => { const x = Math.round(340 / items.length * (k + 0.5)); return `<g transform="translate(${x} 128)">${svg}</g><text class="rhy-t" x="${x}" y="162">${lab}</text>`; }).join('');
  const FROG = '<path class="dye" d="M-31 0q-5-13 7-15l7 15zM31 0q5-13-7-15l-7 15z"/><ellipse class="dye" cx="0" cy="-16" rx="26" ry="16"/>'
    + '<circle class="dye" cx="-13" cy="-32" r="9"/><circle class="dye" cx="13" cy="-32" r="9"/><circle class="paper" cx="-13" cy="-33" r="5"/><circle class="paper" cx="13" cy="-33" r="5"/>'
    + '<circle class="dot" cx="-13" cy="-33" r="2.4"/><circle class="dot" cx="13" cy="-33" r="2.4"/><path class="ink" d="M-12 -19q12 8 24 0"/>';
  const BEE = '<ellipse class="paper" cx="-5" cy="-14" rx="8" ry="12" transform="rotate(-25 -5 -14)"/><ellipse class="paper" cx="7" cy="-14" rx="8" ry="12" transform="rotate(25 7 -14)"/>'
    + '<ellipse class="kin" cx="0" cy="0" rx="18" ry="12"/><path class="ink rhy-thick" d="M-6 -11q-3 11 0 22M5 -11q3 11 0 22"/><ellipse class="ink" cx="0" cy="0" rx="18" ry="12"/>'
    + '<circle class="dot" cx="19" cy="-3" r="7"/><path class="ink" d="M-18 1h-7M21 -9q2-8 7-10"/>';

  /* ---------- scenes ---------- */
  S.scene('rhy-cathatmat', strip([['cat', ICON.cat], ['hat', ICON.hat], ['mat', ICON.mat]]));
  S.scene('rhy-star', `<g transform="translate(170 126) scale(1.25)" class="rhy-v">${ICON.star}</g><text class="rhy-t" x="170" y="162">star</text>`
    + STAR(46, 40, 8) + STAR(292, 30, 10) + STAR(300, 104, 6) + STAR(36, 112, 6));
  S.scene('rhy-shoeglue', strip([['shoe', `<g transform="scale(1.2)" class="rhy-v">${ICON.shoe}</g>`], ['glue', `<g transform="scale(1.2)" class="rhy-v">${ICON.glue}</g>`]]));
  S.scene('rhy-frog', '<ellipse class="soft" cx="170" cy="148" rx="164" ry="22"/>'
    + '<path class="ink" d="M28 152V92M40 152V104M302 152V96M314 152V84"/><rect class="dye" x="24" y="80" width="8" height="20" rx="4"/><rect class="dye" x="310" y="72" width="8" height="20" rx="4"/>'
    + '<rect class="fill" x="86" y="112" width="168" height="30" rx="15"/><ellipse class="paper" cx="246" cy="127" rx="10" ry="15"/><path class="ink" d="M241 127a5 7 0 1 0 10 0a5 7 0 1 0 -10 0M110 124h40M170 132h46" opacity=".7"/>'
    + '<g transform="translate(164 113) scale(1.35)">' + FROG + '</g>'
    + '<circle class="dot" cx="248" cy="46" r="3.5"/><path class="ink" d="M245 42l-5-6M251 42l5-6" opacity=".8"/><path class="rhy-trail" d="M238 52q-20 10-36 4"/>'
    + '<path class="ink" d="M60 150q12-6 24 0M262 154q12-6 24 0" opacity=".5"/>');
  S.scene('rhy-storm', ground(158)
    + '<rect class="soft" x="198" y="18" width="120" height="92" rx="3"/><path class="rhy-bolt" d="M262 24l-18 34h14l-12 32 30-42h-15l13-24z"/>'
    + [[212, 30], [226, 66], [292, 28], [300, 66], [214, 92], [284, 90]].map(([x, y]) => `<path class="ink" d="M${x} ${y}l-4 10"/>`).join('')
    + '<rect class="paper" x="198" y="18" width="120" height="92" rx="3" style="fill:none"/><path class="ink" d="M258 18v92M198 64h120"/>'
    + '<path class="ink" d="M226 4l-4 8M290 4l4 8M300 10l8 4" opacity=".7"/>'
    + '<rect class="fill" x="20" y="72" width="12" height="86" rx="3"/><path class="ink" d="M36 138v20M176 138v20"/><rect class="fill" x="26" y="124" width="160" height="16" rx="4"/>'
    + '<path class="dye" d="M40 126c0-40 14-52 32-52s30 14 30 34c22-6 56-6 82 2 4 6 4 12 2 16z"/>'
    + '<ellipse class="paper" cx="72" cy="104" rx="15" ry="7"/><circle class="dot" cx="66" cy="104" r="2.4"/><circle class="dot" cx="78" cy="104" r="2.4"/>'
    + '<path class="ink" d="M58 118q14 8 28 0" opacity=".5"/>');
  S.scene('rhy-shoes', ground(156)
    + '<rect class="fill" x="210" y="74" width="112" height="82"/><path class="dye" d="M200 76l66-34 66 34z"/><rect class="paper" x="254" y="116" width="24" height="40"/>'
    + '<rect class="paper" x="222" y="90" width="20" height="16"/><rect class="paper" x="290" y="90" width="20" height="16"/><circle class="paper" cx="266" cy="60" r="8"/><path class="ink" d="M266 55v5l3 2"/>'
    + '<circle class="kin" cx="44" cy="36" r="16"/>' + S.PERSON(112, 150, 1.15, { hair: 'long' })
    + '<ellipse class="dye" cx="97" cy="151" rx="11" ry="6"/><ellipse class="dye" cx="128" cy="151" rx="11" ry="6"/>'
    + STAR(76, 136, 6) + STAR(150, 132, 7) + STAR(84, 118, 4) + STAR(144, 112, 4));
  S.scene('rhy-bee', ground(158) + '<circle class="kin" cx="302" cy="34" r="16"/>'
    + '<g transform="translate(-38 -2)"><path class="fill" d="M161 160v-58h18v58z"/><path class="dye" d="M128 112c-24 0-32-30-12-42-2-24 24-38 42-28 10-18 40-16 48 4 22-2 34 20 26 36 12 16-2 36-20 30z"/></g>'
    + '<path class="rhy-trail" d="M310 128q-30-10-46-40q-10-20-30-20"/><g transform="translate(222 62) scale(1.1)">' + BEE + '</g>'
    + '<path class="ink" d="M40 158q8-12 16 0M250 158q8-12 16 0" opacity=".6"/>');
  S.scene('rhy-night', ground(152)
    + '<circle class="kin" cx="250" cy="54" r="28"/><circle class="soft" cx="242" cy="46" r="5"/><circle class="soft" cx="258" cy="64" r="4"/><circle class="soft" cx="262" cy="44" r="3"/>'
    + STAR(46, 30, 8) + STAR(150, 22, 6) + STAR(316, 104, 7) + STAR(186, 70, 5) + STAR(28, 92, 5) + STAR(310, 22, 6)
    + '<path class="fill" d="M64 152v-46l44-34 44 34v46z"/><rect class="kin" x="94" y="112" width="28" height="24" rx="2"/><path class="ink" d="M108 112v24M94 124h28"/>');

  /* ---------- the topic ---------- */
  window.Studio.topic({
    id: 'e-poem', subject: 'english', title: 'Rhymes and poems',
    unit: 'Words and sounds',
    blurb: 'Hear words that rhyme, make word families on a word wheel, and find the rhymes and the beat in a short poem. Then finish a rhyme, and write one of your own.',
    badge: { name: 'Rhyme maker', glyph: 'say' },
    lessons: [
      {
        id: 'rhyme', title: 'Words that rhyme', mins: 5,
        goal: 'Hear when two words rhyme: they end with the same sound.',
        screens: [
          { type: 'choice', fig: pic('rhy-cathatmat', 'A cat, a hat and a mat, each with its word under it'), text: 'Say the three words out loud.',
            ask: 'What is the same about cat, hat and mat?', options: ['They end with the same sound.', 'They start with the same sound.', 'They are all the same thing.'], answer: 0,
            wrong: { 1: 'Say the three words again, and listen to the very start of each one. Is the start the same?', 2: 'A cat, a hat and a mat are three different things. Listen to the words as you say them.' },
            hint: 'Say each word slowly. Listen to the start, then the end.',
            why: 'Cat, hat and mat all end with the same sound: at. Words like these rhyme.' },
          { type: 'say', title: 'Words that rhyme',
            text: [`Words ${term('rhyme')} when they end with the same sound.`, 'Take away the first sound: cat becomes at, and hat becomes at too. The part left is the same.'],
            fig: fams([['', [['c', 'at'], ['h', 'at'], ['m', 'at']]], ['', [['c', 'ake'], ['l', 'ake']]]]) },
          { type: 'choice', fig: pic('cake', 'A birthday cake with three candles'), ask: 'Which word rhymes with the picture?',
            options: ['lake', 'came', 'cook'], answer: 0, cols: true,
            wrong: { 1: 'Came starts like cake, and has the same a sound. Now listen to the very last sound of each word.', 2: 'Cook starts with the same sound as cake. Rhyming words end the same, not start the same.' },
            hint: 'Take away the first sound of cake. Which word has the same part left?',
            why: 'Cake and lake rhyme. Take away the first sound, and both say ake.' },
          { type: 'sort', ask: 'Does it rhyme with cat?', bins: ['Rhymes', 'No rhyme'],
            items: [['hat', 0], ['car', 1], ['mat', 0], ['cap', 1], ['sat', 0], ['can', 1]],
            hint: 'Starting like cat is not enough. Listen to the end of each word.',
            why: 'Hat, mat and sat end with at, like cat. Car, cap and can start like cat, but they do not end the same, so they do not rhyme.' },
          { type: 'choice', text: 'Use the trick: take away the first sound, then listen to what is left.', ask: 'Which two words rhyme?',
            options: ['bee and tree', 'bee and bed', 'tree and trip'], answer: 0,
            wrong: { 1: 'Bee and bed start the same. Take away the b from each. Is the part left the same?', 2: 'Tree and trip start the same. Take away the tr from each. Is the part left the same?' },
            hint: 'Take away the first sound of each word. Listen to what is left.',
            why: 'Take away the start of each word: b from bee leaves ee, and tr from tree leaves ee too. So bee and tree rhyme.' },
          { type: 'multi', fig: pic('rhy-star', 'A big star in the night sky, with the word star under it'), ask: 'Which words rhyme with star?',
            options: ['car', 'jar', 'stop', 'far', 'step'], answers: [0, 1, 3], cols: true,
            hint: 'Take away the st from star. Which words end with the same part?',
            why: 'Car, jar and far rhyme with star: they all end with ar. Stop and step start like star, but they do not end the same.' },
          { type: 'widget', text: 'Here is a tiny poem.', ask: 'Tap the two words that rhyme.',
            widget: { type: 'rhy-poem', lines: ['The big red bus', 'is waiting for us.'], answers: ['bus', 'us'], what: 'rhyming word', whats: 'rhyming words',
              other: 'That word does not rhyme with another word here. Look at the last word of each line.' },
            hint: 'Look at the last word of each line. Do they sound the same at the end?',
            why: 'Bus and us rhyme. In a poem, rhymes often come at the ends of the lines.' },
          { type: 'choice', fig: pic('rhy-frog', 'A frog sits on a log in a pond. A fly buzzes nearby.'), ask: 'Look at the picture. Which word rhymes with frog?',
            options: ['log', 'from', 'fruit'], answer: 0, cols: true,
            wrong: { 1: 'From starts like frog. Listen to the very last sound of each word.', 2: 'Fruit starts like frog. Rhyming words end the same, not start the same.' },
            hint: 'Take away the fr from frog. Which word ends with the same part?',
            why: 'Frog and log rhyme: take away fr from frog and l from log, and both say og. The frog is sitting on a log.' },
        ],
        takeaways: ['Words rhyme when they end with the same sound: cat, hat, mat.', 'Starting the same is not rhyming: cat and car do not rhyme.', 'To check, take away the first sound and listen to what is left.'],
        say: { prompt: 'In your own words: when do two words rhyme? Give two words that do.', ref: 'Two words rhyme when they end with the same sound, like cat and hat. Starting the same is not rhyming.' },
      },
      {
        id: 'family', title: 'Word families', mins: 5,
        goal: 'Make words in a word family by changing the first letter, and hear rhymes that are spelt differently.',
        screens: [
          { type: 'widget', text: 'This is a word wheel. Each turn changes the first letter.', ask: 'Turn the wheel. Make 3 real words that end in at.',
            widget: { type: 'rhy-wheel', fam: 'at', find: 3 },
            hint: 'Turn the wheel, then read the line under it. It tells you if the word is real.',
            why: 'Cat, hat, mat, bat, sat, rat and pat are real words. They all end in at, so they all rhyme.' },
          { type: 'say', title: 'Word families',
            text: [`Words that end with the same letters, like cat, hat and mat, make a ${term('word family')}.`, 'Words in a family rhyme.'],
            fig: fams([['the at family', [['c', 'at'], ['h', 'at'], ['m', 'at']]], ['the ake family', [['c', 'ake'], ['l', 'ake'], ['sn', 'ake']]], ['the ing family', [['k', 'ing'], ['r', 'ing'], ['s', 'ing']]]]) },
          { type: 'sort', ask: 'Does it rhyme with cat, or with cake?', bins: ['cat', 'cake'],
            items: [['bat', 0], ['bake', 1], ['mat', 0], ['make', 1], ['hat', 0], ['lake', 1]],
            hint: 'Look at the end of each word. Is it at, or ake?',
            why: 'Bat, mat and hat are in the at family, like cat. Bake, make and lake are in the ake family, like cake.' },
          { type: 'widget', text: 'Here is a new family.', ask: 'Turn the wheel. Make 3 real words that end in ake.',
            widget: { type: 'rhy-wheel', fam: 'ake', find: 3 },
            hint: 'Read the line under the wheel after every turn.',
            why: 'Cake, lake, make, bake, take, wake and rake are real words in the ake family.' },
          { type: 'fill', text: 'Change the first letter of king to make a new word.', ask: 'Which letter makes the sentence make sense?',
            template: 'I wear a <span class="rhy-nw">{0}ing</span> on my finger.', bank: ['r', 's', 'w'], answers: ['r'],
            wrong: { s: 'Sing is a real word in the ing family. But can you wear a sing on your finger?', w: 'Wing is a real word in the ing family. But can you wear a wing on your finger?' },
            hint: 'Read the sentence with each letter. Which word makes sense?',
            why: 'Ring is in the ing family, with king, sing and wing. You wear a ring on your finger.' },
          { type: 'choice', fig: pic('rhy-shoeglue', 'A shoe and a bottle of glue, each with its word under it'), text: 'Say shoe and glue out loud.',
            ask: 'Do shoe and glue rhyme?', options: ['Yes, they end with the same sound.', 'No, they end with different letters.'], answer: 0,
            wrong: { 1: 'They do end with different letters. But say them again and listen. Is the sound at the end the same?' },
            hint: 'Use your ears, not your eyes. Say both words.',
            why: 'Shoe and glue rhyme. They end with the same sound, even though the letters are different.' },
          { type: 'say', title: 'Listen, do not look',
            text: ['Rhyming is about sound. Most rhymes end with the same letters, but not all of them.', 'Shoe, glue, two and zoo all rhyme.'],
            fig: fams([['same sound, different letters', [['sh', 'oe'], ['gl', 'ue'], ['t', 'wo'], ['z', 'oo']]]]) },
          { type: 'choice', ask: 'Which word rhymes with shoe?', options: ['two', 'toe', 'show'], answer: 0, cols: true,
            wrong: { 1: 'Toe ends with the same letters as shoe. Say both words. Do they sound the same at the end?', 2: 'Show starts like shoe. Rhyming words end with the same sound.' },
            hint: 'Say each word, then say shoe. Listen to the end.',
            why: 'Shoe and two rhyme. They sound the same at the end, but they are spelt differently. Toe looks like shoe, but it does not rhyme.' },
          { type: 'widget', ask: 'Tap the two words that rhyme. Listen, do not look.',
            widget: { type: 'rhy-poem', lines: ['Look up high,', 'a bird is in the sky.'], answers: ['high', 'sky'], what: 'rhyming word', whats: 'rhyming words',
              other: 'That word does not rhyme with another word here. Say the last word of each line.' },
            hint: 'Say the last word of each line. Do they sound the same at the end?',
            why: 'High and sky rhyme. They end with the same sound, but they are spelt differently: igh and y.' },
        ],
        takeaways: ['A word family ends with the same letters: cat, hat, mat.', 'Change the first letter to make new words in the family. Check that each one is a real word.', 'Rhyming is about sound: shoe and glue rhyme, but they are spelt differently.'],
        say: { prompt: 'In your own words: what is a word family? Give three words in one.', ref: 'A word family is a group of words that end with the same letters and rhyme, like cake, lake and make.' },
      },
      {
        id: 'poem', title: 'Rhymes in a poem', mins: 5,
        goal: 'Read a short poem, find the words that rhyme, clap its beat, and say what it is about.',
        screens: [
          { type: 'choice', text: poem(THUNDER), ask: 'What is the poem about?',
            options: ['a thunderstorm', 'going to bed', 'a noisy drum'], answer: 0,
            wrong: { 1: 'The writer is in bed, but why? What goes boom, and what makes the flash?', 2: 'A drum can go boom. But read the first line again. What goes boom in this poem?' },
            hint: 'What goes boom, and what makes the flash?',
            why: 'The poem is about a thunderstorm. The thunder goes boom, and the lightning flashes.' },
          { type: 'widget', fig: pic('rhy-storm', 'A child hides in bed under a blanket, with just the eyes peeking out. Lightning flashes at the window.'),
            ask: 'Tap the four words that rhyme.',
            widget: { type: 'rhy-poem', title: THUNDER.t, lines: THUNDER.l, answers: ['boom', 'room', 'bed', 'head'], what: 'rhyming word', whats: 'rhyming words',
              notes: { thunder: '“thunder” is not at the end of a line. Which words end the lines?', flash: '“flash” is not at the end of a line. Which words end the lines?', hide: '“hide” is not at the end of a line. Which words end the lines?', sheet: '“sheet” is not at the end of a line. Which words end the lines?', I: '“I” is not at the end of a line. Which words end the lines?', my: '“my” is not at the end of a line. Which words end the lines?' },
              other: 'That word does not rhyme with another word in the poem. Look at the last word of each line.' },
            hint: 'Say the last word of each line. Which ones sound the same at the end?',
            why: 'Boom rhymes with room, and bed rhymes with head. They come at the ends of the lines.' },
          { type: 'say', title: 'Rhymes in a poem',
            text: ['In many poems, the last words of the lines rhyme, two lines at a time.', 'Bed and head rhyme, even though they are spelt differently.'],
            fig: box(poem(THUNDER, ['boom', 'room', 'bed', 'head'])) },
          { type: 'widget', text: 'A poem has beats, just like a word. You clapped the beats in a word in Sounds and spelling.',
            ask: 'Say the first line slowly. Tap Clap once for each beat.',
            widget: { type: 'rhy-beat', line: 'The thunder goes boom', beats: ['The', 'thun', 'der', 'goes', 'boom'] },
            hint: 'Say it slowly, like a robot. Some words have more than one beat.',
            why: 'The, thun, der, goes, boom: 5 beats.' },
          { type: 'number', text: 'Now say the second line: “a flash lights my room”.', ask: 'How many beats does it have?', answer: 5,
            wrong: { 4: 'Say the line slowly again. Did every word get a clap?', 6: 'Each word in this line has just 1 beat. Say it slowly and clap again.' },
            hint: 'Clap as you say the line. One clap for each beat.',
            why: 'A, flash, lights, my, room: 5 beats, the same as the first line. Lines with the same beat give a poem its steady beat, like a song.' },
          { type: 'choice', text: poem(THUNDER), ask: 'How does the writer feel?',
            options: ['scared', 'sleepy', 'happy'], answer: 0, cols: true,
            wrong: { 1: 'The writer is in bed, but is it to sleep? Look at what the writer does when the thunder booms.', 2: 'Would you hide under a sheet if you felt happy? Look at what the writer does.' },
            hint: 'Look at what the writer does when the thunder booms.',
            why: 'The writer feels scared. The writer hides in bed, with a sheet on their head.' },
          { type: 'widget', ask: 'Which word shows that the writer is scared? Tap it.',
            widget: { type: 'rhy-poem', title: THUNDER.t, lines: THUNDER.l, answers: ['hide'], what: 'word that shows it', whats: 'words that show it',
              notes: { bed: '“bed” tells where the writer is. Which word tells what the writer does?', boom: '“boom” is the sound the thunder makes. Which word tells what the writer does?', sheet: '“sheet” names a thing. Which word tells what the writer does?', head: '“head” names a part of the body. Which word tells what the writer does?', flash: '“flash” is what the lightning does. Which word tells what the writer does?' },
              other: 'Look for the doing word that tells what the writer does.' },
            hint: 'Find the doing word that tells what the writer does.',
            why: '“I hide in my bed.” We hide when we are scared.' },
          { type: 'widget', fig: pic('rhy-shoes', 'A girl walks to school in bright new shoes that sparkle.'), text: 'Here is a new poem.',
            ask: 'Tap the four words that rhyme.',
            widget: { type: 'rhy-poem', title: SHOES.t, lines: SHOES.l, answers: ['new', 'blue', 'school', 'cool'], what: 'rhyming word', whats: 'rhyming words',
              notes: { my: '“My” is not at the end of a line. Which words end the lines?', I: '“I” is not at the end of a line. Which words end the lines?', to: '“to” is not at the end of a line. Which words end the lines?' },
              other: 'That word does not rhyme with another word in the poem. Look at the last word of each line.' },
            hint: 'Say the last word of each line. Listen, do not look.',
            why: 'New rhymes with blue, and school rhymes with cool. New and blue end with different letters, but with the same sound.' },
          { type: 'choice', text: poem(SHOES), ask: 'How does the writer feel about the new shoes?',
            options: ['happy', 'worried', 'sleepy'], answer: 0, cols: true,
            wrong: { 1: 'Read the last line again. Does it sound like a worried writer?', 2: 'The writer is walking to school, not going to sleep. Read the last line again.' },
            hint: 'Read the last line again. What does the writer say?',
            why: '“I feel so cool.” The writer is happy and proud of the new shoes.' },
        ],
        takeaways: ['In many poems, the last words of the lines rhyme.', 'A poem has a beat. Clap it as you say each line.', 'Look at what the writer says and does to tell how the writer feels.'],
        say: { prompt: 'In your own words: where do you look for the rhymes in a poem?', ref: 'Look at the last word of each line. The lines often rhyme two at a time, like boom and room.' },
      },
      {
        id: 'mine', title: 'My own rhyme', mins: 5,
        goal: 'Finish a rhyme with a word that rhymes and makes sense, and write a two line rhyme of your own.',
        storyTitle: 'Your rhyme',
        screens: [
          { type: 'fill', fig: pic('rhy-bee', 'A bee flies up to the top of a tree on a sunny day.'), text: 'Mei is writing a rhyme.', ask: 'Which word finishes it?',
            template: 'I can see a bee.<br>It is up in the {0}.', bank: ['tree', 'sea', 'sky'], answers: ['tree'],
            wrong: { sea: 'Sea rhymes with bee. But can a bee be up in the sea?', sky: 'A bee can fly up in the sky. But does sky rhyme with bee?' },
            hint: 'Try each word in the line. Does it rhyme? Does it make sense?',
            why: 'Tree rhymes with bee, and a bee can be up in a tree. It does both jobs.' },
          { type: 'say', title: 'Two checks',
            text: ['The word that finishes a rhyme has two jobs.', 'It must rhyme. It must make sense in the line.'],
            fig: CHECKS },
          { type: 'choice', fig: pic('dog', 'A dog runs on the grass in the sun.'), text: poem({ l: ['My dog likes to run.', 'He plays in the …'] }),
            ask: 'Which word finishes the rhyme?', options: ['sun', 'bun', 'park'], answer: 0, cols: true,
            wrong: { 1: 'Bun rhymes with run. But can a dog play in a bun?', 2: 'A dog can play in the park. But does park rhyme with run?' },
            hint: 'Ask both questions about each word: does it rhyme, and does it make sense?',
            why: 'Sun rhymes with run, and a dog can play in the sun.' },
          { type: 'widget', ask: 'Turn the wheel to finish the rhyme. The word must make sense.',
            widget: { type: 'rhy-wheel', fam: 'ake', target: 'cake', lines: ['Today we will bake', 'a big birthday ___.'] },
            hint: 'Every word on this wheel rhymes with bake. Which one makes sense in the line?',
            why: '“Today we will bake a big birthday cake.” Cake rhymes with bake, and it makes sense.' },
          { type: 'choice', text: 'Ravi starts a rhyme: “I like to play”. Clap it: it has 4 beats.', ask: 'Which line is the best way to finish it?',
            options: ['with Dad all day', 'with my friends at the park on a hot sunny day', 'with my big ball'], answer: 0, keep: true,
            wrong: { 1: 'That line rhymes and makes sense. Now clap it. Does it keep the same beat as “I like to play”?', 2: 'That line keeps the beat and makes sense. Does ball rhyme with play?' },
            hint: 'Check all three: does it rhyme, does it make sense, and does it keep the beat?',
            why: '“With Dad all day” rhymes with play and makes sense. It has 4 beats, just like “I like to play”, so the two lines keep the same beat.' },
          { type: 'write', fig: pic('rhy-night', 'A round moon and stars shine over a house at night.'), starter: 'I can see the moon,',
            ask: 'Finish the rhyme. End with a word that rhymes with moon.', need: [['soon', 'spoon', 'noon', 'June', 'tune', 'balloon', 'afternoon', 'cartoon', 'monsoon', 'raccoon', 'baboon', 'lagoon']], needMsg: 'End your line with a word that rhymes with moon. Say moon, then say your word. Do they end the same way?', min: 2,
            short: 'Add a few more words. What happens next?',
            example: 'I can see the moon, so I will sleep soon.',
            hint: 'Say moon. Think of a word that ends the same, then build the line to it.',
            why: 'Your rhyming word ends with the same sound as moon. Read the whole line aloud: does it make sense?' },
          { type: 'widget', text: 'Ben wrote a rhyme, but one word at the end of a line does not rhyme.', ask: 'Tap the word that does not rhyme.',
            widget: { type: 'rhy-poem', lines: ['My cat is black,', 'she naps on my rug.'], answers: ['rug'], what: 'word that does not rhyme', whats: 'words that do not rhyme',
              notes: { black: '“black” ends the first line. Which word should rhyme with it?', cat: '“cat” is not at the end of a line. Look at the last word of each line.' },
              other: 'Look at the last word of each line. Which one does not rhyme?' },
            hint: 'Say black, then say the last word of the second line. Do they sound the same at the end?',
            why: 'Rug does not rhyme with black. “She naps on my back” would rhyme and make sense.' },
          { type: 'write', story: true, text: 'Now write a rhyme of your own. You can use a word family, like cat, hat and mat.',
            ask: 'Write two lines. Make the last words rhyme.', min: 6,
            short: 'Write two lines, with a few words in each.',
            example: 'I have a cat. She sleeps on my hat.',
            hint: 'Write the first line. Then think of a word that rhymes with its last word.',
            why: 'Read your rhyme aloud. Do the last words rhyme? Does each line make sense?' },
        ],
        takeaways: ['The last word of a rhyme must rhyme and make sense.', 'Try each word in the line. Ask: does it rhyme? Does it make sense?', 'Clap both lines. Lines that keep the same beat sound good together.'],
        say: { prompt: 'In your own words: how do you choose a word to finish a rhyme?', ref: 'Choose a word that rhymes with the last word of the line before, and that makes sense in the line.' },
      },
    ],
    keyIdeas: [
      { id: 'rhyme', text: 'Words <b>rhyme</b> when they end with the same sound: cat, hat, mat; cake, lake.', say: 'When do two words rhyme?' },
      { id: 'start', text: 'Starting the same is <b>not</b> rhyming. Cat and car start the same, but they do not rhyme. Take away the first sound and listen to what is left.', say: 'Do cat and car rhyme? Why?' },
      { id: 'family', text: 'A <b>word family</b> ends with the same letters: at, ake, ing. Change the first letter to make new words that rhyme, and check each one is a real word.', say: 'How can you make new words in the at family?',
        fig: fams([['', [['c', 'at'], ['h', 'at'], ['m', 'at']]], ['', [['c', 'ake'], ['l', 'ake'], ['m', 'ake']]]]) },
      { id: 'sound', text: 'Rhyming is about <b>sound</b>, not letters. Shoe and glue rhyme, but they are spelt differently. Toe looks like shoe, but it does not rhyme.', say: 'Do shoe and glue rhyme? How do you know?' },
      { id: 'poem', text: 'In many <b>poems</b>, the last words of the lines rhyme. A poem has a beat too: clap it as you say each line.', say: 'Where do you look for the rhymes in a poem?' },
      { id: 'finish', text: 'To finish a rhyme, choose a word that <b>rhymes and makes sense</b>: I can see a bee. It is up in the tree.', say: 'What two jobs does the last word of a rhyme do?' },
    ],
    glossary: [
      { term: 'rhyme', def: 'Words rhyme when they end with the same sound: cat, hat.' },
      { term: 'word family', def: 'Words that end with the same letters and rhyme: cake, lake, make.' },
      { term: 'poem', def: 'Writing set out in lines. Many poems have rhymes and a beat.' },
      { term: 'line', def: 'One row of words in a poem.' },
      { term: 'beat', def: 'One clap as you say a word or a line. Thunder has 2 beats: thun, der.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'rhyme', ask: 'Which word rhymes with hat?', options: ['bat', 'ham', 'hot'], answer: 0, cols: true,
        why: 'Hat and bat rhyme: take away the first sound, and both say at. Ham and hot start like hat, but they do not end the same.' },
      { type: 'choice', lesson: 'rhyme', ask: 'Which two words rhyme?', options: ['bell and shell', 'bell and ball', 'shell and ship'], answer: 0,
        why: 'Bell and shell end with the same sound, ell. Bell and ball only start the same, and so do shell and ship.' },
      { type: 'sort', lesson: 'family', ask: 'Does it rhyme with cat, or with cake?', bins: ['cat', 'cake'],
        items: [['rat', 0], ['take', 1], ['pat', 0], ['wake', 1], ['sat', 0], ['rake', 1]],
        why: 'Rat, pat and sat are in the at family, like cat. Take, wake and rake are in the ake family, like cake.' },
      { type: 'choice', lesson: 'family', ask: 'Which word rhymes with blue?', options: ['shoe', 'blow', 'black'], answer: 0, cols: true,
        why: 'Blue and shoe rhyme. They end with the same sound, even though they are spelt differently. Blow and black only start like blue.' },
      { type: 'choice', lesson: 'poem', text: poem(RAIN), ask: 'Which two words in the poem rhyme with each other?',
        options: ['down and town', 'rain and down', 'splash and play'], answer: 0,
        why: 'Down and town end with the same sound. They come at the ends of the first two lines.' },
      { type: 'choice', lesson: 'poem', text: poem(BALLOON), ask: 'How does the writer feel?', options: ['sad', 'happy', 'scared'], answer: 0, cols: true,
        why: 'The writer feels sad. The balloon floated away, and the writer gave a cry and did not get to say goodbye.' },
      { type: 'widget', lesson: 'mine', ask: 'Use the word wheel to finish the rhyme. The word must make sense.',
        widget: { type: 'rhy-wheel', fam: 'at', target: 'bat', lines: ['Ravi puts on his red hat.', 'He hits the ball with a ___.'] },
        why: '“He hits the ball with a bat.” Bat rhymes with hat, and you can hit a ball with a bat.' },
      { type: 'choice', lesson: 'mine', text: poem({ l: ['It is time for bed.', 'I rest my sleepy …'] }), ask: 'Which word finishes the rhyme?',
        options: ['head', 'red', 'feet'], answer: 0, cols: true,
        why: 'Head rhymes with bed and makes sense. Red rhymes, but “my sleepy red” does not make sense. Feet makes sense, but it does not rhyme.' },
    ],
    explain: [
      { q: 'Ben says cat and car rhyme. Is he right? Tell me why.',
        points: ['No, cat and car do not rhyme.', 'They only start with the same sound.', 'Rhyming words end with the same sound, like cat and hat.'],
        model: 'No, Ben is not right. Cat and car start with the same sound, but they do not end the same. Words rhyme when they end with the same sound, like cat and hat.' },
      { q: 'Lily wrote: “The sun is hot. I sit in a pot.” Hot and pot rhyme. Is it a good rhyme? Tell me why.',
        points: ['Hot and pot rhyme, because they end with the same sound.', 'But the line does not make sense: you do not sit in a pot.', 'The last word must rhyme and make sense, like “I drink a lot.”'],
        model: 'It is not a good rhyme yet. Hot and pot rhyme, but sitting in a pot does not make sense. The last word must rhyme and make sense, like “The sun is hot. I drink a lot.”' },
    ],
    simulate: [
      { title: 'Word wheel', intro: 'Choose a word family, then turn the wheel. The line under it tells you if each word is real.',
        widget: { type: 'rhy-wheel', families: ['at', 'ake', 'ug', 'ig'] },
        prompts: ['Find every real word in the at family.', 'Which letters make words that are not real?', 'Try the ug family. Say each real word out loud. Do they all rhyme?'] },
      { title: 'Finish the rhyme', intro: 'Choose the word that rhymes and makes sense.',
        screens: [
          { type: 'choice', text: poem({ l: ['I have a new kite.', 'It is red and …'] }), ask: 'Which word finishes the rhyme?', options: ['white', 'bite', 'blue'], answer: 0, cols: true,
            wrong: { 1: 'Bite rhymes with kite. Does “red and bite” make sense?', 2: 'A kite can be blue. Does blue rhyme with kite? Say them both.' },
            why: 'White rhymes with kite, and a kite can be red and white.' },
          { type: 'choice', text: poem({ l: ['Look at the ship.', 'It is going on a …'] }), ask: 'Which word finishes the rhyme?', options: ['trip', 'lip', 'boat'], answer: 0, cols: true,
            wrong: { 1: 'Lip rhymes with ship. Can a ship go on a lip?', 2: 'A ship is a kind of boat. Does boat rhyme with ship? Say them both.' },
            why: 'Trip rhymes with ship, and a ship can go on a trip.' },
          { type: 'choice', text: poem({ l: ['I like to eat cake.', 'Mum helps me to …'] }), ask: 'Which word finishes the rhyme?', options: ['bake', 'snake', 'cook'], answer: 0, cols: true,
            wrong: { 1: 'Snake rhymes with cake. Does “Mum helps me to snake” make sense?', 2: 'Mum can help me to cook. Does cook rhyme with cake? Say them both.' },
            why: 'Bake rhymes with cake, and Mum can help me to bake.' },
          { type: 'choice', text: poem({ l: ['My fish is gold.', 'The water is …'] }), ask: 'Which word finishes the rhyme?', options: ['cold', 'sold', 'wet'], answer: 0, cols: true,
            wrong: { 1: 'Sold rhymes with gold. Does “the water is sold” make sense?', 2: 'Water is wet. Does wet rhyme with gold? Say them both.' },
            why: 'Cold rhymes with gold, and water can be cold.' },
          { type: 'choice', text: poem({ l: ['I am going to the zoo.', 'Will you come …'] }), ask: 'Which word finishes the rhyme?', options: ['too', 'shoe', 'home'], answer: 0, cols: true,
            wrong: { 1: 'Shoe rhymes with zoo. Does “will you come shoe” make sense?', 2: 'That makes sense. Does home rhyme with zoo? Say them both.' },
            why: 'Too rhymes with zoo: will you come too? Shoe rhymes, but it does not make sense.' },
        ] },
      { title: 'Poem time', intro: 'Read the poem out loud. Find the rhymes and clap the beat.',
        screens: [
          { type: 'widget', ask: 'Tap the four words that rhyme.',
            widget: { type: 'rhy-poem', title: POOL.t, lines: POOL.l, answers: ['pool', 'cool', 'splash', 'dash'], what: 'rhyming word', whats: 'rhyming words',
              other: 'That word does not rhyme with another word in the poem. Look at the last word of each line.' },
            why: 'Pool rhymes with cool, and splash rhymes with dash.' },
          { type: 'widget', ask: 'Tap Clap once for each beat.', widget: { type: 'rhy-beat', line: 'We kick and splash', beats: ['We', 'kick', 'and', 'splash'] },
            why: 'We, kick, and, splash: 4 beats.' },
          { type: 'number', text: poem(POOL), ask: 'How many beats are in the line “so blue and cool”?', answer: 4,
            hint: 'Say the line slowly and clap. One clap for each beat.',
            why: 'So, blue, and, cool: 4 beats. Every line in this poem has 4 beats.' },
          { type: 'choice', text: poem(POOL), ask: 'How does the writer feel in the pool?', options: ['happy', 'scared', 'cross'], answer: 0, cols: true,
            wrong: { 1: 'Look at what the writer does: kick, splash, race. Does that sound scary?', 2: 'Look at what the writer does: kick, splash, race. Is anyone cross in the poem?' },
            why: 'The writer kicks, splashes and races. That sounds like fun, so the writer feels happy.' },
          { type: 'widget', ask: 'Tap Clap once for each beat.', widget: { type: 'rhy-beat', line: 'I let go of my red balloon', beats: ['I', 'let', 'go', 'of', 'my', 'red', 'bal', 'loon'] },
            why: 'I, let, go, of, my, red, bal, loon: 8 beats.' },
        ] },
    ],
  });
})();
