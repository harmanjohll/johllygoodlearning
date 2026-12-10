/* NasLearn · English · Listening carefully (Primary 2 listening comprehension)
   Listening and Viewing: listen to a short text read aloud, once or twice,
   with the words hidden, then answer. Details (names, numbers, colours, days,
   places); who, what, where and when; who is speaking in a conversation (Mum
   said, Ravi said); why (because and so) and the big idea; small words that
   change the meaning (not, before, after); following spoken instructions in
   the order heard. Kinds of spoken text: a story, a school announcement, a
   phone message, two people talking, instructions. The habit in every
   lesson: read the question first, then answer with what you heard.
   Question words, reasons and the big idea are taught in Reading for meaning
   (e-read), and order words in Giving instructions (e-steps); here they are
   only pointed to.
   Real mistakes used as wrong answers: answering with a guess rather than
   what was heard; mixing up two names or two numbers in one passage; doing
   instructions in the order heard when before or after changes it; missing
   not.
   Left out on purpose: note taking, longer passages, and colouring by
   instruction.
   Topic scenes (drawn inside the widget, not registered for pic): a bedroom,
   a desk and a park, each with things to tap.
   Topic CSS (prefix lis): lis-tips, lis-convo, lis-ln, lis-two and the widget
   classes below.
   One widget of its own, registered here:
     lis-play  a listening card. A big Listen button reads the passage aloud
               (S.speak) and becomes Listen again; Show the words appears once
               she has listened (or at once with a note if the device cannot
               speak). The words stay hidden until the question on the screen
               is finished (right, Show me, or a quiz miss), then show so she
               can see why. As a figure nothing is marked. With tap, it is the
               task: a picture of things to tap in the order the voice said,
               with a line that says what she tapped; Check marks the order. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const tips = (list) => box(`<div class="lis-tips">${list.map(([lab, txt], i) => `<div><i>${i + 1}</i><span><small>${lab}</small><b>${txt}</b></span></div>`).join('')}</div>`);
  const convo = (pairs) => box(`<div class="lis-convo">${pairs.map(([who, said], i) => `<div class="${i % 2 ? 'b' : 'a'}"><small>${who} said,</small><span>“${said}”</span></div>`).join('')}</div>`);
  const lns = (...hs) => box(hs.map((h) => `<div class="lis-ln">${h}</div>`).join(''));

  S.css('e-listen', `
.figbox:has(>.lis){padding:12px}
.lis{display:grid;gap:12px;width:100%}
.lis-card{display:grid;gap:10px}
.lis-kind{display:flex;align-items:center;gap:8px;font:700 15.5px/1.3 var(--text);color:var(--subj)}
.lis-kind svg{width:22px;height:22px;flex:none}
.lis-bar{display:flex;flex-wrap:wrap;gap:8px}
.lis-go{appearance:none;flex:1 1 170px;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:58px;margin:0;padding:0 20px;border-radius:12px;border:1.5px solid var(--subj);background:var(--subj);color:var(--on);font:700 20px/1 var(--text);cursor:pointer;touch-action:manipulation;transition:background .15s,color .15s}
.lis-go svg{width:26px;height:26px;flex:none}
.lis-go:hover{background:color-mix(in srgb,var(--subj) 86%,var(--ink))}
.lis-go[aria-pressed=true]{background:var(--soft);color:var(--subj)}
.lis-go[aria-pressed=true] svg{animation:lis-pulse 1.1s ease-in-out infinite}
.lis-show{appearance:none;flex:1 1 140px;min-height:58px;margin:0;padding:0 16px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);font:700 17px/1.2 var(--text);cursor:pointer;touch-action:manipulation}
.lis-show:hover{background:var(--bg2);border-color:var(--ink3)}
.lis-note{font-size:16px;line-height:1.4;color:var(--ink2)}
.lis-words{display:grid;gap:5px;padding:10px 12px 11px;border-left:4px solid var(--subj);border-radius:4px 10px 10px 4px;background:color-mix(in srgb,var(--subj) 7%,var(--paper))}
.lis-words small{font:700 14px/1.3 var(--text);color:var(--ink3)}
.lis-words p{font-size:19px;line-height:1.45;color:var(--ink)}
.lis-who{font-weight:700;color:var(--subj)}
.ls-ctl.locked .lis-bar button{pointer-events:auto}
.lis-pic{position:relative;width:100%;max-width:420px;margin:0 auto;aspect-ratio:340/172;border-radius:10px;background:var(--paper)}
.lis-pic>svg{position:absolute;inset:0;width:100%;height:100%;max-width:none}
.lis-t{position:absolute;appearance:none;margin:0;padding:0;background:transparent;border:2px dashed transparent;border-radius:12px;cursor:pointer;touch-action:manipulation;transition:background .12s,border-color .12s}
.lis-t:hover{border-color:var(--line2)}
.lis-t:focus-visible{outline:2px solid var(--subj);outline-offset:1px}
.lis-t.on{border-color:var(--subj);border-style:solid;background:color-mix(in srgb,var(--subj) 12%,transparent)}
.lis-t.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
.lis-t.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 12%,transparent)}
.lis-t:disabled{cursor:default}
.lis-n{position:absolute;top:3px;right:3px;width:28px;height:28px;border-radius:50%;display:none;place-items:center;background:var(--subj);color:var(--on);font:700 16px/1 var(--text)}
.lis-t.on .lis-n{display:grid}
.lis-t.on.new .lis-n{animation:lis-pop .3s ease-out}
.lis-t.right .lis-n{background:var(--ok)}
.lis-t.wrong .lis-n{background:var(--shu)}
.lis-line{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:2.8em;max-width:40ch;margin:0 auto}
.pic-svg .lis-green{fill:var(--ok);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .lis-thin{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linecap:round}
.lis-tips{display:grid;gap:8px;width:100%;max-width:420px;margin:0 auto}
.lis-tips>div{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:center;padding:8px 12px 8px 8px;border-radius:12px;background:var(--paper);border:1.5px solid var(--line2)}
.lis-tips i{font:700 18px/1 var(--text);font-style:normal;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--soft);color:var(--subj);border:1.5px solid var(--subj)}
.lis-tips span{display:grid;gap:1px}
.lis-tips small{font-size:15px;font-weight:700;color:var(--ink3)}
.lis-tips b{font:400 19px/1.35 var(--text)}
.lis-convo{display:grid;gap:10px;width:100%;max-width:420px;margin:0 auto}
.lis-convo>div{display:grid;gap:2px;max-width:86%;padding:9px 13px 10px;border-radius:14px;border:1.5px solid var(--line2);background:var(--paper)}
.lis-convo>div.a{justify-self:start;border-bottom-left-radius:4px}
.lis-convo>div.b{justify-self:end;border-bottom-right-radius:4px;border-color:var(--subj);background:var(--soft)}
.lis-convo small{font:700 15px/1.3 var(--text);color:var(--subj)}
.lis-convo span{font-size:20px;line-height:1.35}
.lis-ln{font-size:22px;line-height:1.5;text-align:center;padding:4px 0}
.lis-ln+.lis-ln{border-top:1.5px dashed var(--line2);margin-top:6px;padding-top:10px}
.lis-ln .hl{color:var(--subj);font-weight:700;padding:0 3px;border-bottom:3px solid var(--subj)}
.lis-two{display:grid;gap:8px;width:100%}
.lis-two>div{display:grid;gap:4px;padding:9px 12px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper)}
.lis-two>div+div{border-color:var(--subj);background:var(--soft)}
.lis-two small{font:700 15px/1.3 var(--text);color:var(--ink3)}
.lis-two b{font:400 20px/1.4 var(--text)}
.lis-two .hl{color:var(--subj);font-weight:700;border-bottom:3px solid var(--subj)}
@keyframes lis-pulse{50%{transform:scale(1.18)}}
@keyframes lis-pop{from{transform:scale(1.35)}to{transform:none}}
@media (max-width:520px){.lis-words p{font-size:18.5px}.lis-go{font-size:19px}}
@media (prefers-reduced-motion:reduce){.lis-go[aria-pressed=true] svg,.lis-t.on.new .lis-n{animation:none}.lis-go,.lis-t{transition:none}}
`);

  /* ---------- the kinds of spoken text ---------- */
  const ICON = {
    story: '<path d="M3 5.5c3-1.2 6-1.2 9 1 3-2.2 6-2.2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5v13"/>',
    news: '<path d="M4 9.5v5h3l7 4.5v-14L7 9.5z"/><path d="M17.5 9a4 4 0 0 1 0 6"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.8 18.2h2.4"/>',
    talk: '<path d="M3 5h11v8H8l-3.5 3v-3H3z"/><path d="M17 9h4v8h-1.5v3L16 17h-4v-1.5"/>',
    steps: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 6l1.3 1.3L7.5 5M4 12l1.3 1.3 2.2-2.3M4 18l1.3 1.3 2.2-2.3"/>',
  };
  const KIND = { story: 'A story', news: 'A school announcement', phone: 'A phone message', talk: 'Two people talking', steps: 'Listen and do' };
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ICON.story}</svg>`;

  /* ---------- the pictures to tap (viewBox 0 0 340 172; each thing has a box of at least 50 by 50) ---------- */
  const GR = '<line class="ground" x1="8" y1="160" x2="332" y2="160"/>';
  const PLACES = {
    room: {
      alt: 'A bedroom with a clock, a window, a teddy bear, a ball, a lamp and a bed.',
      svg: GR
        // clock
        + '<circle class="paper" cx="58" cy="42" r="21"/><path class="ink" d="M58 24v3M58 57v3M40 42h3M73 42h3"/><path class="ink" d="M58 42V30M58 42l9 5"/><circle class="dot" cx="58" cy="42" r="2.2"/>'
        // window
        + '<rect class="paper" x="222" y="16" width="80" height="54" rx="3"/><rect class="soft" x="229" y="23" width="66" height="40"/><circle class="kin" cx="282" cy="34" r="6"/><rect class="ink" x="229" y="23" width="66" height="40"/><path class="ink" d="M262 23v40M229 43h66"/>'
        // teddy bear
        + '<circle class="fill" cx="41" cy="103" r="5.5"/><circle class="fill" cx="63" cy="103" r="5.5"/><ellipse class="fill" cx="34" cy="136" rx="6" ry="9"/><ellipse class="fill" cx="70" cy="136" rx="6" ry="9"/><ellipse class="fill" cx="52" cy="140" rx="17" ry="18"/><ellipse class="paper" cx="52" cy="142" rx="9" ry="10"/><ellipse class="fill" cx="42" cy="156" rx="8" ry="5"/><ellipse class="fill" cx="62" cy="156" rx="8" ry="5"/><circle class="fill" cx="52" cy="114" r="13"/><ellipse class="paper" cx="52" cy="119" rx="5.5" ry="4"/><circle class="dot" cx="47" cy="111" r="1.7"/><circle class="dot" cx="57" cy="111" r="1.7"/><circle class="dot" cx="52" cy="117.5" r="1.6"/>'
        // ball
        + '<circle class="dye" cx="116" cy="145" r="14"/><path class="lis-thin" d="M102.5 141q13.5 8 27 0M110 132q9 13 1 26"/>'
        // lamp on a small table
        + '<rect class="fill" x="152" y="122" width="46" height="38" rx="2"/><path class="ink" d="M152 140h46"/><circle class="dot" cx="175" cy="131" r="2"/><path class="ink" d="M175 119V97"/><ellipse class="paper" cx="175" cy="120" rx="10" ry="3"/><path class="kin" d="M161 97h28l-6-23h-16z"/><path class="ink" d="M161 97h28l-6-23h-16z"/>'
        // bed
        + '<rect class="fill" x="310" y="94" width="14" height="66" rx="3"/><rect class="fill" x="212" y="112" width="10" height="48" rx="3"/><rect class="fill" x="222" y="132" width="88" height="12"/><rect class="paper" x="222" y="118" width="88" height="16"/><rect class="paper" x="282" y="106" width="25" height="13" rx="5"/><rect class="dye" x="222" y="115" width="56" height="22" rx="3"/>',
      things: [
        { id: 'clock', name: 'the clock', x: 30, y: 14, w: 56, h: 56 },
        { id: 'window', name: 'the window', x: 214, y: 10, w: 96, h: 66 },
        { id: 'teddy', name: 'the teddy bear', x: 22, y: 94, w: 62, h: 66 },
        { id: 'ball', name: 'the ball', x: 90, y: 110, w: 52, h: 50 },
        { id: 'lamp', name: 'the lamp', x: 148, y: 64, w: 54, h: 60 },
        { id: 'bed', name: 'the bed', x: 208, y: 90, w: 122, h: 70 },
      ],
    },
    desk: {
      alt: 'A desk with a book, a pencil, a ruler and a cup on it. A school bag is on the floor.',
      svg: GR
        // desk
        + '<rect class="fill" x="94" y="118" width="238" height="9" rx="2"/><path class="ink" d="M106 127V160M320 127V160"/>'
        // bag
        + '<path class="ink" d="M37 112q9-14 18 0"/><rect class="dye" x="24" y="110" width="44" height="50" rx="11"/><path class="ink" d="M28 128h36"/><rect class="paper" x="34" y="136" width="24" height="16" rx="4"/>'
        // book
        + '<rect class="paper" x="106" y="74" width="46" height="44" rx="2"/><path class="lis-thin" d="M148 78v36"/><rect class="dye" x="104" y="74" width="40" height="44" rx="2"/><rect class="paper" x="111" y="84" width="26" height="9" rx="2"/>'
        // pencil
        + '<g transform="rotate(-48 187 96)"><rect class="kin" x="168" y="91" width="34" height="10"/><rect class="ink" x="168" y="91" width="34" height="10"/><rect class="shu" x="161" y="91" width="7" height="10"/><path class="paper" d="M202 91l11 5-11 5z"/><circle class="dot" cx="211" cy="96" r="1.6"/></g>'
        // ruler
        + '<g transform="rotate(-24 246 98)"><rect class="paper" x="217" y="92" width="58" height="13" rx="1.5"/><path class="lis-thin" d="M223 92v6M229 92v4M235 92v6M241 92v4M247 92v6M253 92v4M259 92v6M265 92v4M271 92v6"/></g>'
        // cup
        + '<path class="ink" d="M311 90q12 1 10 13q-2 8-12 8"/><path class="paper" d="M284 82h30l-3 36h-24z"/><path class="lis-thin" d="M294 74q-4-6 0-12M304 74q-4-6 0-12"/>',
      things: [
        { id: 'bag', name: 'the bag', x: 14, y: 96, w: 64, h: 64 },
        { id: 'book', name: 'the book', x: 98, y: 64, w: 58, h: 56 },
        { id: 'pencil', name: 'the pencil', x: 160, y: 64, w: 54, h: 56 },
        { id: 'ruler', name: 'the ruler', x: 217, y: 64, w: 58, h: 56 },
        { id: 'cup', name: 'the cup', x: 278, y: 58, w: 54, h: 62 },
      ],
    },
    park: {
      alt: 'A park with a tree, a bird in the sky, a bench, a dog and a slide.',
      svg: GR
        // tree
        + '<rect class="fill" x="40" y="96" width="14" height="64" rx="2"/><circle class="lis-green" cx="47" cy="70" r="31"/>'
        // bird
        + '<path class="paper" d="M134 37l-10-6v12z"/><ellipse class="paper" cx="146" cy="37" rx="13" ry="9"/><circle class="paper" cx="159" cy="30" r="6.5"/><path class="kin" d="M165 29l7 2.5-7 2.5z"/><circle class="dot" cx="160.5" cy="29" r="1.4"/><path class="ink" d="M140 35q5-13 14-4"/>'
        // bench
        + '<rect class="dye" x="102" y="110" width="66" height="7" rx="2"/><rect class="dye" x="102" y="126" width="66" height="7" rx="2"/><path class="ink" d="M110 117v9M160 117v9M110 133v27M160 133v27"/>'
        // dog
        + '<path class="ink" d="M187 134q-9-5-7-15"/><ellipse class="fill" cx="204" cy="138" rx="18" ry="9"/><path class="ink" d="M192 145v14M199 146v13M210 146v13M217 145v14"/><circle class="fill" cx="224" cy="126" r="9.5"/><ellipse class="dye" cx="219" cy="122" rx="3.5" ry="7" transform="rotate(20 219 122)"/><circle class="dot" cx="227" cy="124" r="1.6"/><circle class="dot" cx="233.2" cy="127.5" r="1.8"/>'
        // slide
        + '<path class="ink" d="M258 160V78M276 160V78M258 98h18M258 118h18M258 138h18"/><rect class="fill" x="254" y="72" width="28" height="7" rx="2"/><path class="dye" d="M279 74l50 80h-11l-46-72z"/>',
      things: [
        { id: 'tree', name: 'the tree', x: 10, y: 34, w: 76, h: 126 },
        { id: 'bird', name: 'the bird', x: 118, y: 12, w: 60, h: 50 },
        { id: 'bench', name: 'the bench', x: 96, y: 100, w: 78, h: 60 },
        { id: 'dog', name: 'the dog', x: 178, y: 106, w: 62, h: 54 },
        { id: 'slide', name: 'the slide', x: 248, y: 62, w: 86, h: 98 },
      ],
    },
  };

  /* ---------- lis-play: the listening card ----------
     cfg: kind ('story' | 'news' | 'phone' | 'talk' | 'steps'), label (in place of the kind's name),
          lines ['…', …] (the passage, one sentence or one turn to a line; heard joined, shown one to a line),
          tap { place: 'room' | 'desk' | 'park', order: ['lamp', 'ball'] (the things to tap, in order),
                wrong { thing: 'message when that thing is tapped' }, msg (the right things in the wrong order) },
          static (words shown at once, nothing to tap).
     As a figure (ctx.figure) nothing is marked: the words show once the screen is finished, found by
     the feedback the player shows (right, Show me, or any answer in a quiz). With tap and not a figure,
     the widget is the task and marks itself. Never needs audio to be answered. */
  S.widget('lis-play', (host, cfg, ctx) => {
    const lines = cfg.lines || [];
    const said = lines.join(' ');
    const P = cfg.tap && PLACES[cfg.tap.place] ? PLACES[cfg.tap.place] : null;
    const tapping = !!P && !cfg.static && !(ctx.figure && !ctx.free);
    const marked = tapping && !ctx.free;
    const voice = S.canSpeak();
    let heard = false, playing = false, shown = !voice || !!cfg.static, done = !!cfg.static, noVoice = !voice;
    let run = 0, timers = [], mo = null, dead = false, locked = false;
    let seq = [], marks = null, fresh = null, lineTxt = '';

    const w = el('div', 'lis');
    const kind = KIND[cfg.kind] ? cfg.kind : 'story';
    const lineHTML = (t) => (kind === 'talk' ? esc(t).replace(/^([^,“]{1,24} said),/, '<span class="lis-who">$1,</span>') : esc(t));
    w.innerHTML = `<div class="lis-card">
        <div class="lis-kind">${icon(kind)}<span>${esc(cfg.label || KIND[kind])}</span></div>
        <div class="lis-bar"><button type="button" class="lis-go" aria-pressed="false"></button><button type="button" class="lis-show" hidden>Show the words</button></div>
        <div class="lis-note" aria-live="polite"></div>
        <div class="lis-words" hidden><small>The words</small>${lines.map((t) => `<p>${lineHTML(t)}</p>`).join('')}</div></div>
      ${P ? `<div class="lis-pic"><svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(P.alt)}">${P.svg}</svg>${tapping ? P.things.map((t) => `<button type="button" class="lis-t" data-t="${t.id}" style="left:${(t.x / 3.4).toFixed(2)}%;top:${(t.y / 1.72).toFixed(2)}%;width:${(t.w / 3.4).toFixed(2)}%;height:${(t.h / 1.72).toFixed(2)}%"><span class="lis-n" aria-hidden="true"></span></button>`).join('') : ''}</div>` : ''}
      ${tapping ? '<div class="lis-line" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const go = w.querySelector('.lis-go'), showBtn = w.querySelector('.lis-show'), note = w.querySelector('.lis-note'), words = w.querySelector('.lis-words'), lineEl = w.querySelector('.lis-line');
    const tbtn = [...w.querySelectorAll('.lis-t')];
    const nameOf = (id) => (P.things.find((t) => t.id === id) || { name: id }).name;
    const list = (ids) => ids.map(nameOf).join(', then ');
    const START = 'Tap a thing to number it. Tap it again to take it away.';
    const now = () => (seq.length ? `You tapped ${list(seq)}.` : START);
    lineTxt = START;

    function paint() {
      go.innerHTML = `${S.SPEAK_SVG}<span>${playing ? 'Stop' : heard ? 'Listen again' : 'Listen'}</span>`;
      go.setAttribute('aria-pressed', String(playing));
      go.setAttribute('aria-label', playing ? 'Stop' : heard ? 'Listen again' : 'Listen');
      go.hidden = noVoice;
      showBtn.hidden = !(!noVoice && heard && !shown && !playing);
      words.hidden = !shown;
      words.querySelector('small').textContent = done ? 'The words you heard' : 'The words';
      note.textContent = noVoice ? 'Ask a grown up to read it to you, or read it yourself.'
        : playing ? 'Listen carefully.'
          : done ? 'Read the words. You can listen again too.'
            : shown ? 'Here are the words. You can listen again too.'
              : heard ? 'Listen again, or show the words.'
                : tapping ? 'Tap Listen. Then do what the voice says.' : 'Read the question below first. Then tap Listen.';
      if (!tapping) return;
      tbtn.forEach((b) => {
        const id = b.dataset.t, k = seq.indexOf(id);
        b.classList.toggle('on', k >= 0);
        b.classList.toggle('new', id === fresh);
        b.classList.toggle('right', !!marks && k >= 0 && marks[k] === 'right');
        b.classList.toggle('wrong', !!marks && k >= 0 && marks[k] === 'wrong');
        b.querySelector('.lis-n').textContent = k >= 0 ? k + 1 : '';
        b.setAttribute('aria-pressed', String(k >= 0));
        b.setAttribute('aria-label', `${nameOf(id)}${k >= 0 ? `, tapped number ${k + 1}` : ''}`);
        b.disabled = locked;
      });
      lineEl.textContent = lineTxt;
    }
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    function ended(r, e) {
      if (r !== run || !playing) return;
      playing = false; heard = true; clear();
      // the voice failed (no voice on this device): show the words, as when the device cannot speak at all
      if (e && e.error && !/interrupted|canceled/.test(e.error)) { noVoice = true; shown = true; }
      paint();
    }
    function stop() { run++; playing = false; heard = true; clear(); S.hush(); paint(); }
    function listen() {
      if (playing) { stop(); return; }
      const r = ++run;
      if (!S.speak(said, { onEnd: (e) => ended(r, e) })) { noVoice = true; shown = true; paint(); return; }
      playing = true; clear();
      const n = said.split(/\s+/).length;
      // A device can say it speaks and have no voice: if nothing is being said soon after, or when the
      // passage should have finished, the card moves on as if it had ended.
      timers.push(setTimeout(() => ended(r), Math.min(20000, 2000 + 520 * n)));
      timers.push(setTimeout(() => { try { if (!speechSynthesis.speaking && !speechSynthesis.pending) ended(r); } catch (_) { ended(r); } }, 1500));
      paint();
    }
    function finish() { done = true; shown = true; paint(); if (mo) { mo.disconnect(); mo = null; } }
    w.addEventListener('click', (ev) => {
      if (ev.target.closest('.lis-go')) { listen(); return; }
      if (ev.target.closest('.lis-show')) { shown = true; S.sfx('tap'); paint(); return; }
      const b = ev.target.closest('.lis-t');
      if (!b || !tapping || locked || w.closest('.ls-ctl.locked')) return;
      const id = b.dataset.t, k = seq.indexOf(id);
      marks = null; fresh = null;
      if (k >= 0) {
        const gone = seq.splice(k);
        lineTxt = `You took away ${nameOf(id)}${gone.length > 1 ? ' and the ones after it' : ''}. ${now()}`;
      } else { seq.push(id); fresh = id; lineTxt = now(); }
      S.sfx('tap'); paint(); ctx.changed();
      if (ev.detail === 0) { const f = w.querySelector(`[data-t="${id}"]`); if (f) f.focus({ preventScroll: true }); }
    });
    paint();

    // As a figure: watch for the player's feedback, after the screen is in place (a microtask runs
    // after the player has cleared the last screen's feedback).
    if (!marked && !done) {
      Promise.resolve().then(() => {
        if (dead) return;
        const root = w.closest('.ls, .mini');
        if (!root) return;
        const test = () => {
          const fb = root.querySelector('.ls-fbwrap .ls-fb, .mini-fb .ls-fb');
          if (fb && (fb.classList.contains('ok') || fb.classList.contains('info') || (ctx.quiz && fb.classList.contains('no')))) finish();
        };
        mo = new MutationObserver(test);
        mo.observe(root, { childList: true, subtree: true });
        test();
      });
    }

    const destroy = () => { dead = true; clear(); if (playing) { run++; S.hush(); } if (mo) { mo.disconnect(); mo = null; } };
    if (!marked) return { ready: () => true, check: () => ({ ok: true }), destroy };
    const want = cfg.tap.order;
    return {
      speak: () => lineTxt,
      ready: () => seq.length > 0,
      check() {
        fresh = null;
        if (seq.length === want.length && seq.every((x, i) => x === want[i])) {
          marks = seq.map(() => 'right'); lineTxt = `${list(seq).replace(/^t/, 'T')}. That is the order you heard.`;
          finish(); return { ok: true };
        }
        marks = seq.map((x, i) => (x === want[i] ? 'right' : 'wrong'));
        const extra = seq.find((x) => !want.includes(x));
        let msg;
        if (extra) msg = (cfg.tap.wrong && cfg.tap.wrong[extra]) || `The voice did not ask you to tap ${nameOf(extra)}. Listen again.`;
        else if (marks.every((m) => m === 'right')) msg = 'Those are right so far. Listen again: there is more to do.';
        else msg = cfg.tap.msg || 'You tapped things the voice said, but not in the order you heard. Listen again for the order.';
        lineTxt = marks.every((m) => m === 'right') ? `${now()} There is more to do.` : `${now()} The ones marked need another look.`;
        paint();
        return { ok: false, msg };
      },
      retry() {
        const k = marks ? marks.indexOf('wrong') : -1;
        if (k >= 0) seq = seq.slice(0, k);
        marks = null; fresh = null;
        lineTxt = seq.length ? `${now()} Tap the rest in the order you hear.` : 'Start again. Tap the things in the order you hear.';
        paint();
      },
      reveal() {
        seq = want.slice(); marks = seq.map(() => 'right'); fresh = null;
        lineTxt = `Here is the order you heard: ${list(seq)}.`;
        finish();
      },
      lock(on) { locked = !!on; paint(); },
      destroy,
    };
  });

  const L = (kind, lines, more) => Object.assign({ type: 'lis-play', kind, lines }, more || {});
  const tap = (place, lines, order, more) => ({ type: 'lis-play', kind: 'steps', lines, tap: Object.assign({ place, order }, more || {}) });

  window.Studio.topic({
    id: 'e-listen', subject: 'english', title: 'Listening carefully',
    unit: 'Listening',
    blurb: 'Listen to a story, a message or two people talking, then answer from what you heard. Listen for details, for who, where, when and why, and follow instructions in order.',
    badge: { name: 'Careful listener', glyph: 'say' },
    lessons: [
      {
        id: 'details', title: 'Listen for details', mins: 5,
        goal: 'Listen for names, numbers, colours, days and places, and answer with what you heard.',
        screens: [
          { type: 'choice', text: 'Listen carefully to the story.',
            fig: L('story', ['Mei has a new kite.', 'It is red and yellow, with a long tail.', 'On Saturday, she flies it at the beach with her brother Jun.']),
            ask: 'What colours is Mei’s kite?', options: ['red and yellow', 'red and blue', 'green and yellow'], answer: 0,
            wrong: { 1: 'One of those colours was in the story, and one was not. Listen again for both colours.', 2: 'One of those colours was in the story, and one was not. Listen again for both colours.' },
            hint: 'Tap Listen again. Listen for the colour words.',
            why: 'The story said, “It is red and yellow, with a long tail.” Red and yellow are the colours you heard.' },
          { type: 'say', title: 'Details',
            text: `The small facts you hear are ${term('details')}: names, numbers, colours, days and places. Listen for them.`,
            fig: grid([['names', 'Mei, Jun'], ['numbers', '3, 10'], ['colours', 'red, yellow'], ['days', 'Saturday'], ['places', 'the beach'], ['times', '4 o’clock']]) },
          { type: 'multi',
            fig: L('story', ['Ravi and Dad went to the night market.', 'Ravi bought a toy car and a bag of peanuts.', 'Dad bought two bowls of noodles.']),
            ask: 'What did Ravi buy?', options: ['a toy car', 'a bag of peanuts', 'two bowls of noodles', 'a balloon'], answers: [0, 1],
            hint: 'Two people bought things. Listen for what goes with Ravi’s name.',
            why: 'Ravi bought a toy car and a bag of peanuts. The noodles were what Dad bought.' },
          { type: 'say', title: 'Listening tips',
            text: `Three tips help you listen well. ${term('Key words')} are the words that answer the question, like names and numbers.`,
            fig: tips([['Before you listen', 'Read the question.'], ['As you listen', 'Picture it in your head.'], ['Listen for key words', 'names, numbers, days']]) },
          { type: 'number',
            fig: L('phone', ['Hello, Jun. This is Grandma.', 'Please come to my flat for dinner on Sunday.', 'I live in Block 25.', 'Come at 6 o’clock.']),
            ask: 'What time should Jun come?', answer: 6, unit: 'o’clock',
            wrong: { 25: 'You did hear 25. But 25 was the number of Grandma’s block. Listen again for the time.' },
            hint: 'The question asks for a time. Listen for o’clock.',
            why: 'Grandma said, “Come at 6 o’clock.” The 25 was the number of her block, not the time.' },
          { type: 'choice',
            fig: L('news', ['Good morning, pupils. This is Mrs Lim.', 'The school library will be closed on Tuesday.', 'It will open again on Wednesday.', 'Thank you.']),
            ask: 'On which day will the library be closed?', options: ['on Tuesday', 'on Wednesday', 'on Thursday'], answer: 0, cols: true,
            wrong: { 1: 'Wednesday was in the announcement too. Listen again: what will happen to the library on Wednesday?', 2: 'Thursday was not in the announcement. Listen again for the days.' },
            hint: 'Two days were in the announcement. Listen for the word closed.',
            why: 'Mrs Lim said the library will be closed on Tuesday. On Wednesday it will open again.' },
          { type: 'fill',
            fig: L('phone', ['Hello, Hana. This is Miss Wong.', 'There is no art class on Monday.', 'Your next art class is on Friday.', 'Please bring your paint box.']),
            ask: 'Fill in both gaps.',
            template: 'Hana’s next art class is on {0}. She must bring her {1}.', bank: ['Monday', 'Friday', 'paint box', 'water bottle'], answers: ['Friday', 'paint box'],
            wrong: { Monday: 'Monday was in the message. Listen again: what did Miss Wong say about Monday?', 'water bottle': 'A water bottle is a good guess, but was it in the message? Listen for the word bring.' },
            hint: 'Listen for the word next. Then listen for the word bring.',
            why: 'There is no class on Monday. The next class is on Friday, and Hana must bring her paint box.' },
          { type: 'choice', text: 'Here is a new story.',
            fig: L('story', ['Jun has 3 goldfish.', 'His sister Mei has 5 goldfish.', 'They feed their fish every morning.']),
            ask: 'How many goldfish does Mei have?', options: ['3', '5', '8'], answer: 1, cols: true,
            wrong: { 0: 'You did hear 3, but that number went with Jun. Listen again for Mei’s name.', 2: 'That is how many fish they have together. The question asks about Mei only.' },
            hint: 'Two numbers were in the story. Listen for Mei’s name.',
            why: '“His sister Mei has 5 goldfish.” The 3 goldfish are Jun’s.' },
          { type: 'write',
            fig: L('story', ['Ben has a cat called Coco.', 'She is black, with white paws.', 'She likes to sleep on Ben’s bed.']),
            ask: 'What colour is Coco? Write a whole sentence.', need: ['black'], min: 3,
            needMsg: 'Listen again for Coco’s colour, and put it in your sentence.',
            short: 'Write a whole sentence. You can start with Coco is.',
            example: 'Coco is black, with white paws.',
            hint: 'You can start with Coco is.',
            why: 'The story said Coco is black, with white paws. A whole sentence uses words from the question.' },
        ],
        takeaways: ['Details are small facts, like names, numbers, colours, days and places.', 'Read the question first, so you know what to listen for.', 'Answer with what you heard, not with a guess.'],
        say: { prompt: 'In your own words: how do you listen for a detail?', ref: 'Read the question first, so you know what to listen for. Then listen for the key word, like a name or a number, and answer with what you heard.' },
      },
      {
        id: 'who', title: 'Who, where and when', mins: 5,
        goal: 'Listen for who, what, where and when, and tell who is speaking when two people talk.',
        screens: [
          { type: 'choice', text: 'Read the question first. Then listen.',
            fig: L('story', ['On Sunday morning, Priya and her grandpa went to the beach.', 'They built a big sandcastle.', 'Then they ate ice cream under a tree.']),
            ask: 'Where did Priya and Grandpa go?', options: ['to the beach', 'to the park', 'to the zoo'], answer: 0,
            wrong: { 1: 'There was a tree in the story, but that is not the place they went to. Listen again.', 2: 'The zoo was not in the story. Listen again for a place.' },
            hint: 'Where asks for a place. Listen for the words went to.',
            why: 'The story said they went to the beach. Where asks for a place.' },
          { type: 'say', title: 'What to listen for',
            text: 'The question word tells you what to listen for. You met these in Reading for meaning.',
            fig: grid([['who', 'a person'], ['what', 'a thing, or what happened'], ['where', 'a place'], ['when', 'a day or a time']]) },
          { type: 'fill', text: `An ${term('announcement')} is a message read out to everyone.`,
            fig: L('news', ['Good afternoon, everyone.', 'Our school concert will be on Friday evening.', 'It will be in the school hall.', 'Please come with your family.']),
            ask: 'When and where is the concert?',
            template: 'The concert will be on {0}, in the {1}.', bank: ['Friday', 'Monday', 'hall', 'canteen'], answers: ['Friday', 'hall'],
            wrong: { Monday: 'Monday was not in the announcement. Listen again for the day.', canteen: 'The canteen was not in the announcement. Listen again for the place.' },
            hint: 'Listen for a day, and then for a place.',
            why: 'The concert will be on Friday evening, in the school hall. When asks for a day or a time; where asks for a place.' },
          { type: 'say', title: 'Two people talking',
            text: `In a ${term('conversation')}, people take turns to speak. The name before said tells you who is speaking.`,
            fig: convo([['Mum', 'Where is your hat?'], ['Ravi', 'It is in my bag.']]) },
          { type: 'choice',
            fig: L('talk', ['Mum said, “Ravi, where is your water bottle?”', 'Ravi said, “I left it in the classroom.”', 'Mum said, “Please bring it home tomorrow.”']),
            ask: 'Who left the water bottle in the classroom?', options: ['Ravi', 'Mum', 'Ravi’s teacher'], answer: 0,
            wrong: { 1: 'Mum asked where the bottle was. Listen again: who answered her?', 2: 'A teacher did not speak in this conversation. Listen for the two names.' },
            hint: 'Listen for who talks about the classroom.',
            why: 'Ravi said, “I left it in the classroom.” The name before said tells you who is speaking.' },
          { type: 'choice',
            fig: L('talk', ['Lina said, “Siti, may I borrow your blue pencil?”', 'Siti said, “Yes, you may. Please give it back after class.”']),
            ask: 'Who wants to borrow a pencil?', options: ['Lina', 'Siti', 'Mei'], answer: 0, cols: true,
            wrong: { 1: 'Siti is the one with the pencil. Listen again: who asked for it?', 2: 'Mei was not in this conversation. Listen for the two names.' },
            hint: 'Listen for who asks the question.',
            why: 'Lina said, “Siti, may I borrow your blue pencil?” Lina asked, and the pencil is Siti’s.' },
          { type: 'number',
            fig: L('phone', ['Hi, Farah. This is Dad.', 'I will pick you up from school at 3 o’clock, not 2 o’clock.', 'Please wait for me at the front gate.']),
            ask: 'What time will Dad pick Farah up?', answer: 3, unit: 'o’clock',
            wrong: { 2: 'You did hear 2 o’clock. Listen again for the small word just before it.' },
            hint: 'Two times were in the message. Listen to every word about them.',
            why: 'Dad said 3 o’clock, not 2 o’clock. The word not tells you 2 o’clock is wrong.' },
          { type: 'order', text: 'Here is a new story.',
            fig: L('story', ['After school, Wei Ming went to the library.', 'Then he played football at the field with Ben.', 'At 6 o’clock, he went home for dinner.']),
            ask: 'Where did Wei Ming go? Put the places in the order you heard.', items: ['the library', 'the field', 'home'],
            hint: 'Picture Wei Ming after school. Where did he go first?',
            why: 'First he went to the library, then to the field, and last he went home for dinner.' },
          { type: 'write',
            fig: L('news', ['Good morning, Primary 2.', 'Sports Day will be on Thursday, at the stadium.', 'Please bring a cap and a water bottle.']),
            ask: 'When is Sports Day? Write a whole sentence.', need: ['thursday'], min: 3,
            needMsg: 'Listen again for the day, and put it in your sentence.',
            short: 'Write a whole sentence. You can start with Sports Day is on.',
            example: 'Sports Day is on Thursday.',
            hint: 'You can start with Sports Day is on.',
            why: 'The announcement said Sports Day will be on Thursday. When asks for a day or a time.' },
        ],
        takeaways: ['Who asks for a person, where for a place, and when for a day or a time.', 'When two people talk, the name before said tells you who is speaking.', 'Two names or two numbers? Listen for the one that goes with the question.'],
        say: { prompt: 'In your own words: how do you know who said something when two people talk?', ref: 'Listen for the name before said, like Mum said or Ravi said. That person said the words that come after it.' },
      },
      {
        id: 'why', title: 'Why and the big idea', mins: 5,
        goal: 'Listen for the reason, listen for small words like not, and say what a story is mostly about.',
        screens: [
          { type: 'choice', text: 'Read the question first. Then listen.',
            fig: L('story', ['Hana did not go to school on Monday.', 'She had a fever, so Mum took her to the doctor.', 'Hana stayed in bed all day.']),
            ask: 'Why did Hana not go to school?', options: ['She had a fever.', 'It was a holiday.', 'She missed the bus.'], answer: 0,
            wrong: { 1: 'Children stay at home on a holiday, but did the story say that? Listen again.', 2: 'That can happen, but it was not in the story. Listen again for the reason.' },
            hint: 'Why asks for a reason. Listen for the word so.',
            why: 'Hana had a fever, so she stayed at home. The reason was in the story.' },
          { type: 'say', title: 'Because and so',
            text: `A why question asks for a ${term('reason')}. When you hear because or so, the reason is close by.`,
            fig: lns(`Hana stayed at home ${hl('because')} she had a fever.`, `She had a fever, ${hl('so')} she stayed at home.`) },
          { type: 'choice',
            fig: L('phone', ['Hello, Mrs Tan. This is Ali’s mum.', 'Ali cannot come to the party today because he has a bad cough.', 'He is very sorry.']),
            ask: 'Why can Ali not come to the party?', options: ['He has a bad cough.', 'He is going on a trip.', 'He forgot about it.'], answer: 0,
            wrong: { 1: 'A trip is a guess. It was not in the message. Listen for the word because.', 2: 'That can happen, but Ali’s mum did not say it. Listen for the word because.' },
            hint: 'Listen for the word because. The reason comes after it.',
            why: 'Ali’s mum said he cannot come because he has a bad cough. The reason came after because.' },
          { type: 'multi',
            fig: L('story', ['Mei likes apples and pears.', 'She does not like bananas.', 'Her brother Ben likes bananas best.']),
            ask: 'Which fruits does Mei like?', options: ['apples', 'pears', 'bananas', 'oranges'], answers: [0, 1], cols: true,
            hint: 'Listen to every word about Mei, right to the end of each sentence.',
            why: 'Mei likes apples and pears. She does not like bananas. Bananas are what Ben likes.' },
          { type: 'say', title: 'Small words matter',
            text: 'A small word like not, before or after can change what a sentence means. Listen for it.',
            fig: lns('Mei likes bananas.', `Mei does ${hl('not')} like bananas.`) },
          { type: 'choice',
            fig: L('story', ['Ravi’s class went to the zoo.', 'They saw elephants, monkeys and a white tiger.', 'At lunch, they ate sandwiches by the lake.', 'Ravi said it was the best day of the year.']),
            ask: 'What is this story mostly about?', options: ['a class trip to the zoo', 'the white tiger they saw', 'sandwiches by the lake'], answer: 0,
            wrong: { 1: 'The tiger was in the story, but it was one small part. What is the whole story about?', 2: 'The sandwiches were one small part of the story. What is the whole story about?' },
            hint: 'Which one fits the whole story, not just one part?',
            why: 'Every sentence is about the class trip to the zoo. That is the big idea.' },
          { type: 'fill',
            fig: L('talk', ['Dad said, “Priya, why are you taking your raincoat?”', 'Priya said, “Because the sky is dark, and I think it will rain.”']),
            ask: 'Fill in both gaps.',
            template: 'Priya is taking her raincoat {0} the sky is {1}.', bank: ['because', 'so', 'dark', 'blue'], answers: ['because', 'dark'],
            wrong: { so: 'So comes before what happens next. Which word comes before a reason?', blue: 'Blue is a guess. Listen again: what did Priya say about the sky?' },
            hint: 'Listen to what Priya says about the sky.',
            why: 'Priya is taking her raincoat because the sky is dark. The reason comes after because.' },
          { type: 'choice', text: 'Here is a new announcement.',
            fig: L('news', ['Good morning, pupils.', 'Next week, there will be a book fair in the school hall.', 'You can buy storybooks and comics there.', 'Please bring some money if you want to buy a book.']),
            ask: 'What is the announcement mostly about?', options: ['a book fair at school', 'money for the canteen', 'a new school hall'], answer: 0,
            wrong: { 1: 'Money was in the announcement, but not for the canteen. What is the whole announcement about?', 2: 'The hall was in the announcement, but only as the place. What is the whole announcement about?' },
            hint: 'Which one fits every part of the announcement?',
            why: 'Every part is about the book fair: where it is, what you can buy and what to bring.' },
          { type: 'write',
            fig: L('phone', ['Hi, Ben. It is Grandpa.', 'I cannot take you to the park today because my car is broken.', 'Let us go on Sunday instead.']),
            ask: 'Why can Grandpa not take Ben to the park? Write a sentence with because.', need: ['because', ['car', 'broken']], min: 4,
            needMsg: 'Use because, then give the reason Grandpa said.',
            short: 'Write a whole sentence with because.',
            example: 'Grandpa cannot take Ben to the park because his car is broken.',
            hint: 'Listen for the word because. You can start with Grandpa cannot.',
            why: 'Grandpa said his car is broken. A sentence with because gives the reason.' },
        ],
        takeaways: ['A why question asks for a reason. Listen for because and so.', 'Small words like not can change what a sentence means.', 'The big idea is what the whole story or message is mostly about.'],
        say: { prompt: 'In your own words: what do you listen for when a question asks why?', ref: 'A why question asks for a reason. Listen for because or so, and answer with because.' },
      },
      {
        id: 'follow', title: 'Follow what you hear', mins: 5,
        goal: 'Follow spoken instructions in the order you hear them, and listen for before, after and not.',
        screens: [
          { type: 'widget', text: 'This time, the voice tells you what to do.', ask: 'Tap the things in the order you hear.',
            widget: tap('room', ['Tap the lamp.', 'Then tap the ball.'], ['lamp', 'ball']),
            hint: 'Listen again. Which thing did the voice say first?',
            why: 'The voice said the lamp first, then the ball. You did them in the order you heard.' },
          { type: 'say', title: 'Do it in order',
            text: `${term('Instructions')} tell you what to do. Do the steps in the order you hear them.`,
            fig: tips([['First', 'Tap the lamp.'], ['Then', 'Tap the ball.']]) },
          { type: 'widget', ask: 'Listen, then tap the things in order.',
            widget: tap('desk', ['First, tap the pencil.', 'Then tap the book.', 'Last, tap the cup.'], ['pencil', 'book', 'cup']),
            hint: 'Listen for first, then and last.',
            why: 'First the pencil, then the book, and last the cup. The order words told you.' },
          { type: 'order',
            fig: L('steps', ['Before you draw a cat, draw a house.', 'Last, colour the sky blue.'], { label: 'Mrs Lim’s instructions' }),
            ask: 'Put the steps in the order you will do them.', items: ['Draw a house.', 'Draw a cat.', 'Colour the sky blue.'],
            hint: 'Listen for the word before. Which drawing comes first?',
            why: '“Before you draw a cat, draw a house” means the house comes first. Then the cat, and last the blue sky.' },
          { type: 'say', title: 'Before and after',
            text: 'Before and after tell you the order. You may hear a step first, but do it second.',
            fig: box(`<div class="lis-two"><div><small>You hear</small><b>${hl('Before')} you draw a cat, draw a house.</b></div><div><small>You do</small><b>1. Draw a house.<br>2. Draw a cat.</b></div></div>`) },
          { type: 'widget', ask: 'Listen, then tap the things in order.',
            widget: tap('park', ['Tap the bench after you tap the tree.', 'Last, tap the bird.'], ['tree', 'bench', 'bird'],
              { msg: 'You tapped the things the voice said, but not in the right order. Listen again for the word after.' }),
            hint: 'Listen for the word after. Which thing do you tap first?',
            why: '“Tap the bench after you tap the tree” means the tree comes first. Then the bench, and last the bird.' },
          { type: 'widget', ask: 'Listen, then do what the voice says.',
            widget: tap('room', ['Tap the teddy bear.', 'Then tap the clock.', 'Do not tap the bed.'], ['teddy', 'clock'],
              { wrong: { bed: 'You tapped the bed. Listen again: what did the voice say about the bed?' } }),
            hint: 'Listen to every step, right to the end.',
            why: 'The teddy bear, then the clock. The voice said do not tap the bed, so the bed is left alone.' },
          { type: 'choice', text: 'Now a new announcement.',
            fig: L('news', ['Primary 2, please listen.', 'When the bell rings, line up outside your classroom.', 'Do not run on the stairs.', 'Walk quietly to the hall.']),
            ask: 'What should the pupils do first when the bell rings?', options: ['Line up outside the classroom.', 'Walk quietly to the hall.', 'Run down the stairs to the hall.'], answer: 0,
            wrong: { 1: 'That was in the announcement, but it comes later. What do the pupils do first?', 2: 'Listen again. What did the announcement say about running?' },
            hint: 'Picture the bell ringing. What do the pupils do straight away?',
            why: 'First they line up outside the classroom. Then they walk to the hall, and they do not run.' },
          { type: 'widget', ask: 'Listen to every step, then tap.',
            widget: tap('desk', ['First, tap the ruler.', 'Next, tap the cup.', 'Do not tap the bag.', 'Last, tap the pencil.'], ['ruler', 'cup', 'pencil'],
              { wrong: { bag: 'You tapped the bag. Listen again: what did the voice say about the bag?' } }),
            hint: 'Listen for first, next and last, and for the word not.',
            why: 'The ruler first, then the cup, and last the pencil. The voice said do not tap the bag.' },
        ],
        takeaways: ['Do the steps in the order you hear them.', 'Before and after can change the order.', 'Listen right to the end. Not tells you what you must not do.'],
        say: { prompt: 'In your own words: how do you follow instructions that you hear?', ref: 'Listen to every step, right to the end. Do the steps in the order you heard, and watch for before, after and not.' },
      },
    ],
    keyIdeas: [
      { id: 'first', text: '<b>Read the question first</b>, so you know what to listen for.', say: 'What should you do before you listen?' },
      { id: 'details', text: 'Listen for <b>details</b>: names, numbers, colours, days and places.', say: 'What are details? Give two kinds.' },
      { id: 'heard', text: 'Answer with <b>what you heard</b>, not with a guess. Two names or two numbers? Find the one that goes with the question.', say: 'Where does your answer come from?' },
      { id: 'who', text: 'When two people talk, the <b>name before said</b> tells you who is speaking: Mum said, Ravi said.', say: 'How do you know who is speaking?' },
      { id: 'why', text: 'A <b>why</b> question asks for a reason. Listen for because and so.', say: 'What do you listen for when a question asks why?' },
      { id: 'big', text: 'The <b>big idea</b> is what the whole story or message is mostly about, not one small part.', say: 'What is the big idea?' },
      { id: 'steps', text: 'Do instructions <b>in the order you hear them</b>. Before, after and not can change what you do.', say: 'Which small words can change what you do?' },
    ],
    glossary: [
      { term: 'detail', def: 'A small fact, such as a name, a number, a colour, a day or a place.' },
      { term: 'key word', def: 'An important word to listen for, such as a name, a number or a day.' },
      { term: 'announcement', def: 'A message read out to everyone, such as to the whole school.' },
      { term: 'phone message', def: 'A message someone leaves for you on the phone.' },
      { term: 'conversation', def: 'Two or more people talking, taking turns to speak.' },
      { term: 'instructions', def: 'Steps that tell you what to do, in order.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'details', fig: L('story', ['Aisha has a new bicycle.', 'It is green, with a silver bell.', 'She rides it to the park every Sunday.']),
        ask: 'What colour is Aisha’s bicycle?', options: ['green', 'silver', 'blue'], answer: 0, cols: true,
        why: 'The story said, “It is green, with a silver bell.” Silver is the colour of the bell.' },
      { type: 'number', lesson: 'details', fig: L('phone', ['Hello, Ken. This is Uncle Raj.', 'Please come to Mei’s party on Saturday.', 'It is at my flat, in Block 12.', 'It starts at 2 o’clock.']),
        ask: 'What time does the party start?', answer: 2, unit: 'o’clock',
        why: 'Uncle Raj said the party starts at 2 o’clock. The 12 is the number of his block.' },
      { type: 'choice', lesson: 'who', fig: L('talk', ['Dad said, “Jun, have you fed the cat?”', 'Jun said, “Not yet. I will feed her after my homework.”']),
        ask: 'Who will feed the cat?', options: ['Jun', 'Dad', 'Mum'], answer: 0, cols: true,
        why: 'Jun said, “I will feed her after my homework.” Dad asked the question.' },
      { type: 'fill', lesson: 'who', fig: L('news', ['Good morning, pupils.', 'The school bookshop will be closed on Monday.', 'You can buy your books on Tuesday, in the canteen.']),
        ask: 'When and where can the pupils buy books?',
        template: 'They can buy books on {0}, in the {1}.', bank: ['Monday', 'Tuesday', 'canteen', 'library'], answers: ['Tuesday', 'canteen'],
        why: 'The bookshop is closed on Monday. The pupils can buy books on Tuesday, in the canteen.' },
      { type: 'choice', lesson: 'why', fig: L('story', ['Wei Ming was late for school.', 'His alarm clock did not ring, so he woke up late.', 'He ran all the way to the bus stop.']),
        ask: 'Why was Wei Ming late for school?', options: ['His alarm clock did not ring.', 'He missed the school bus.', 'He was feeling sick.'], answer: 0,
        why: 'His alarm clock did not ring, so he woke up late. The reason came before so.' },
      { type: 'choice', lesson: 'why', fig: L('news', ['Good morning, Primary 2.', 'On Friday, our class will visit the Science Centre.', 'The bus will leave school at 8 o’clock.', 'Please bring a snack and a water bottle.']),
        ask: 'What is the announcement mostly about?', options: ['a class trip to the Science Centre', 'a snack to eat on the bus', 'a water bottle for each pupil'], answer: 0,
        why: 'Every part is about the trip: when it is, when the bus leaves and what to bring.' },
      { type: 'widget', lesson: 'follow', ask: 'Listen, then tap the things in order.',
        widget: tap('park', ['First, tap the dog.', 'Then tap the slide.', 'Do not tap the tree.'], ['dog', 'slide']),
        why: 'The dog first, then the slide. The voice said do not tap the tree.' },
      { type: 'order', lesson: 'follow', fig: L('steps', ['Put on your shoes after you pack your bag.', 'Last, wait for Dad at the door.'], { label: 'Mum’s instructions' }),
        ask: 'Put the steps in the order you will do them.', items: ['Pack your bag.', 'Put on your shoes.', 'Wait for Dad at the door.'],
        why: '“Put on your shoes after you pack your bag” means the bag comes first. Then the shoes, and last wait for Dad.' },
    ],
    explain: [
      { q: 'Ben heard, “Tap the cat. Do not tap the dog.” He tapped the cat and the dog. Why was Ben wrong? Tell me why.',
        points: ['Ben missed the small word not.', 'Do not tap the dog means leave the dog alone.', 'He should tap only the cat.'],
        model: 'Ben was wrong because he missed the word not. The voice said do not tap the dog, so he should only tap the cat.' },
      { q: 'Why is it a good idea to read the question before you listen? Tell me why.',
        points: ['You know what to listen for.', 'You can listen for the key word, such as a name, a number or a day.', 'You can catch the answer when you hear it.'],
        model: 'It is a good idea because then you know what to listen for. If the question asks when, you listen for a day or a time, and you catch the answer when you hear it.' },
    ],
    simulate: [
      { title: 'Phone messages', intro: 'Listen to each message, then answer the question.',
        screens: [
          { type: 'choice', fig: L('phone', ['Hello, Mei. This is Aunty Lin.', 'This week, your ballet class is on Wednesday, not Tuesday.', 'See you at 5 o’clock.']),
            ask: 'On which day is Mei’s ballet class this week?', options: ['on Wednesday', 'on Tuesday', 'on Thursday'], answer: 0,
            hint: 'Listen for the small word not.', why: 'Aunty Lin said Wednesday, not Tuesday.' },
          { type: 'number', fig: L('phone', ['Hi, Sam. This is Mum.', 'I am at the supermarket.', 'I will buy 6 eggs and 2 loaves of bread.', 'See you soon.']),
            ask: 'How many eggs will Mum buy?', answer: 6,
            hint: 'Two numbers were in the message. Listen for the word eggs.', why: 'Mum will buy 6 eggs. The 2 was for the bread.' },
          { type: 'fill', fig: L('phone', ['Hello, Ali. This is Mr Tan, your football coach.', 'Training is on Saturday, at the field.', 'Please bring your football boots.']),
            ask: 'Fill in both gaps.', template: 'Training is on {0}. Ali must bring his {1}.', bank: ['Saturday', 'Sunday', 'football boots', 'swimming goggles'], answers: ['Saturday', 'football boots'],
            hint: 'Listen for the day, and for the word bring.', why: 'Training is on Saturday, and Ali must bring his football boots.' },
        ] },
      { title: 'Who said it?', intro: 'Listen to the people talking. Then say who said what.',
        screens: [
          { type: 'choice', fig: L('talk', ['Hana said, “Ben, is this your red cap?”', 'Ben said, “No, it is Lily’s. Mine is blue.”']),
            ask: 'Whose red cap is it?', options: ['Lily’s', 'Ben’s', 'Hana’s'], answer: 0, cols: true,
            hint: 'Listen to what Ben says.', why: 'Ben said, “No, it is Lily’s.” His own cap is blue.' },
          { type: 'choice', fig: L('talk', ['Grandma said, “Who wants some soup?”', 'Ravi said, “I do, please.”', 'Priya said, “Not me, thank you. I am full.”']),
            ask: 'Who is full?', options: ['Priya', 'Ravi', 'Grandma'], answer: 0, cols: true,
            hint: 'Listen to each person in turn.', why: 'Priya said, “Not me, thank you. I am full.”' },
          { type: 'choice', fig: L('talk', ['Mr Lee said, “Class, where shall we go for our walk?”', 'Mei said, “Let us go to the garden.”', 'Jun said, “I want to see the fish pond.”']),
            ask: 'Where does Jun want to go?', options: ['to the fish pond', 'to the garden', 'to the canteen'], answer: 0,
            hint: 'Listen for Jun’s name, then for what he says.', why: 'Jun said, “I want to see the fish pond.” The garden was Mei’s idea.' },
        ] },
      { title: 'Listen and tap', intro: 'Listen to the voice, then tap the things in the order you hear.',
        screens: [
          { type: 'widget', ask: 'Tap the things in order.', widget: tap('room', ['Tap the window.', 'Then tap the teddy bear.'], ['window', 'teddy']),
            hint: 'Which thing did the voice say first?', why: 'The window first, then the teddy bear.' },
          { type: 'widget', ask: 'Tap the things in order.', widget: tap('desk', ['Tap the cup after you tap the bag.', 'Last, tap the book.'], ['bag', 'cup', 'book']),
            hint: 'Listen for the word after.', why: 'The bag first, because the cup comes after it. Then the book.' },
          { type: 'widget', ask: 'Tap the things in order.', widget: tap('park', ['First, tap the bird.', 'Do not tap the dog.', 'Then tap the bench.'], ['bird', 'bench'], { wrong: { dog: 'You tapped the dog. Listen again: what did the voice say about the dog?' } }),
            hint: 'Listen for the word not.', why: 'The bird, then the bench. The voice said do not tap the dog.' },
        ] },
    ],
  });
})();
