/* NasLearn · English · Giving instructions (Primary 2 reading and writing: procedures)
   What instructions are for (to show someone how to make or do something);
   their three parts: a title that says what you will make or do, a list of
   what you need, then numbered steps in order; each step starts with an action
   word (a doing word that tells you what to do) and is short; reading
   instructions carefully and following them one step at a time; spotting a
   step out of order or a missing step; writing her own steps for washing
   hands. Order words (First, Next, Then, Finally) are taught as time words in
   Writing a story (e-write) and only pointed to here.
   Real mistakes used as wrong answers: steps out of order; a missing step; a
   step that tells a story (I put the bread) instead of telling someone what
   to do; two or three steps squashed into one long one; a list of what you
   need written as a sentence; forgetting the title.
   Left out on purpose: knives, stoves, kettles and anything hot; recipes with
   amounts; warnings and tips; "Method" and "Materials" as headings.
   Topic scenes (prefix ins): ins-<task>-<n> for each task below after n steps
   (ins-sandwich-0 to ins-sandwich-4, and so on), ins-pour (a jug and a cup),
   ins-fish (a boy and his fish tank).
   One widget of its own, registered here:
     ins-follow  an instruction follower. A card of steps sits beside a picture.
                 Tap a step to do it: if it is the next step, it happens in the
                 picture; if it is too soon, nothing happens and the line says
                 why. The line of words always says what changed.
                 mode 'follow': the card as written, numbered; tap each step.
                 mode 'order': the steps are mixed up; tap them in the order
                 that works, and they take their numbers as they are done.
                 missing (follow): one step is left off the card; when she gets
                 stuck, she chooses the missing step from options, and Check
                 marks it. Static (a figure): the card and the picture.
                 Free (Play): a chip for each task, mixed up, and Start again. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const hl = (t) => `<span class="hl">${t}</span>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const f1 = (n) => +n.toFixed(1);

  S.css('e-steps', `
.figbox:has(>.ins),.figbox.ins-fig{padding:10px}
.figbox.ins-fig{background:var(--bg2)}
.ins{display:grid;gap:10px;width:100%}
.ins-tasks{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ins-task{appearance:none;font:700 16.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:48px;padding:0 13px;cursor:pointer;touch-action:manipulation}
.ins-task:hover{border-color:var(--ink3)}
.ins-task[aria-pressed=true]{border-color:var(--subj);background:var(--soft);color:var(--subj)}
.ins-main{display:grid;gap:10px;align-items:start;width:100%}
@media (min-width:720px){.ins-main{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.ins-view{display:grid;gap:6px;align-content:start}
.ins-view .pic-svg{border-radius:10px;background:var(--paper)}
.ins-line{font-size:16.5px;line-height:1.4;color:var(--ink2);text-align:center;min-height:2.8em;max-width:40ch;margin:0 auto}
@media (max-width:719px) and (min-height:600px){.ls-body .ins-view.ins-stick{position:sticky;top:0;z-index:2;background:var(--paper);padding-bottom:6px;border-bottom:1.5px solid var(--line)}}
.ins-paper{display:grid;gap:8px;align-content:start;width:100%;max-width:440px;margin:0 auto;padding:12px 12px 14px;background:var(--paper);border:1.5px solid var(--line2);border-top:6px solid var(--subj);border-radius:4px 4px 8px 8px;box-shadow:0 3px 0 var(--line);text-align:left;color:var(--ink)}
.ins-part{display:grid;gap:3px}
.ins-part.hl{background:var(--soft);box-shadow:inset 3px 0 0 var(--subj);border-radius:6px;padding:4px 6px 4px 9px}
.ins-title{font:700 19px/1.3 var(--text);color:var(--ink)}
.ins-h{font:700 15.5px/1.3 var(--text);color:var(--ink2)}
.ins-tag{display:block;font:700 13.5px/1.3 var(--text);color:var(--subj)}
.ins-list{margin:0;padding:0 0 0 22px;font-size:17px;line-height:1.45}
.ins-ptext{font-size:17px;line-height:1.45}
.ins-blank{height:30px;width:82%;border:1.5px dashed var(--line2);border-radius:6px;background:color-mix(in srgb,var(--bg2) 55%,var(--paper))}
.ins-ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.ins-ol li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:start;font-size:17px;line-height:1.35}
.ins-n{display:grid;place-items:center;width:28px;height:28px;border-radius:999px;border:1.5px solid var(--line2);font:700 15px/1 var(--text);color:var(--ink2);background:var(--paper)}
.ins-ol .ins-n{margin-top:-2px}
.ins-steps{display:grid;gap:6px}
.ins-step{appearance:none;display:grid;grid-template-columns:30px minmax(0,1fr);gap:8px;align-items:center;width:100%;min-height:50px;margin:0;padding:6px 10px 6px 7px;text-align:left;font:400 17.5px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3px;border-radius:10px;cursor:pointer;touch-action:manipulation;transition:border-color .15s,background .15s}
.ins-step:hover{border-color:var(--ink3)}
.ins-step:active{transform:translateY(1px)}
.ins-step:disabled{cursor:default;color:var(--ink)}
.ins-step .ins-n.ins-blankn{border-style:dashed}
.ins-step.done{background:var(--soft);border-color:var(--subj)}
.ins-step.done .ins-n{background:var(--subj);border-color:var(--subj);color:var(--on)}
.ins-step.new .ins-n{animation:ins-pop .3s ease-out}
.ins-step.no{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper));animation:ins-shake .32s}
.ins-step.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.ins-step.right .ins-n{background:var(--ok);border-color:var(--ok);color:var(--on)}
.ins-miss{display:grid;gap:8px;margin-top:4px;padding-top:10px;border-top:1.5px dashed var(--line2)}
.ins-q{font:700 16.5px/1.3 var(--text);color:var(--ink)}
.ins-opts{display:grid;gap:6px}
.ins-opt{appearance:none;width:100%;min-height:48px;margin:0;padding:8px 12px;text-align:left;font:400 17px/1.3 var(--text);color:var(--ink);background:var(--paper);border:1.5px dashed var(--subj);border-radius:10px;cursor:pointer;touch-action:manipulation}
.ins-opt:hover{background:var(--bg2)}
.ins-opt[aria-pressed=true]{border-style:solid;background:var(--soft);box-shadow:0 0 0 3px color-mix(in srgb,var(--subj) 18%,transparent)}
.ins-opt.right{border:1.5px solid var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper));box-shadow:none}
.ins-opt.wrong{border:1.5px solid var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.ins-opt:disabled{cursor:default;color:var(--ink)}
.ins-acts{display:flex;justify-content:center}
.ins-acts .btn{min-height:48px}
.ins-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;align-items:start}
.ins-two .ins-paper{padding:10px 8px;gap:6px}
.ins-two .ins-title{font-size:16px}
.ins-two .ins-list,.ins-two .ins-ptext,.ins-two .ins-ol li{font-size:15px;line-height:1.35}
.ins-two .ins-list{padding-left:18px}
.ins-two .ins-ol li{grid-template-columns:22px minmax(0,1fr);gap:5px}
.ins-two .ins-n{width:22px;height:22px;font-size:13px}
.ins-ab{display:block;text-align:center;font:700 15.5px var(--text);color:var(--ink2);margin-bottom:4px}
.ins-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:100%}
@media (max-width:479px){.ins-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 8px}}
.ins-strip>div{display:grid;gap:4px;justify-items:center;text-align:center;font-size:15px;line-height:1.25;color:var(--ink2)}
.ins-strip .pic-svg{width:100%;border:1.5px solid var(--line2);border-radius:8px;background:var(--paper)}
.ins-strip b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:999px;background:var(--subj);color:var(--on);font-size:14px;margin-right:2px}
@keyframes ins-pop{from{transform:scale(1.3)}to{transform:none}}
@keyframes ins-shake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
@media (prefers-reduced-motion:reduce){.ins-step,.ins-step.no,.ins-step.new .ins-n{animation:none;transition:none}.ins-step:active{transform:none}}
.pic-svg .ins-bread{fill:color-mix(in srgb,var(--kin) 24%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .ins-leaf{fill:var(--ok);stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .ins-stripe{fill:var(--subj)}
.pic-svg .ins-thin{stroke-width:1.2}
.pic-svg .ins-tape{fill:color-mix(in srgb,var(--kin) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.6}
.pic-svg .ins-soil{fill:color-mix(in srgb,var(--kin) 30%,var(--ink3));stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round}
.pic-svg .ins-seed{fill:var(--kin);stroke:var(--ink2);stroke-width:1.6}
.pic-svg .ins-drop{fill:var(--malay)}
.pic-svg .ins-water{fill:none;stroke:var(--malay);stroke-width:3.5;stroke-linecap:round;opacity:.8}
.pic-svg .ins-handle{fill:none;stroke:var(--subj);stroke-width:5;stroke-linecap:round}
.pic-svg .ins-paste{fill:color-mix(in srgb,var(--malay) 45%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.pic-svg .ins-spark{fill:none;stroke:var(--kin);stroke-width:2.4;stroke-linecap:round}
.pic-svg .ins-glass{fill:color-mix(in srgb,var(--malay) 14%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .ins-pipe{fill:none;stroke:var(--ink2);stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
.pic-svg .ins-weed{fill:none;stroke:var(--ok);stroke-width:3;stroke-linecap:round}
`);

  /* ---------- drawing parts (the pic widget's classes, so both themes work) ---------- */
  const GR = '<line class="ground" x1="10" y1="160" x2="330" y2="160"/>';
  const TABLE = (a, b) => `<rect class="fill" x="${a}" y="120" width="${b - a}" height="7" rx="2"/><path class="ink" d="M${a + 12} 127V160M${b - 12} 127V160"/>`;
  const SPARK = (x, y) => `<path class="ins-spark" d="M${x} ${y - 8}v16M${x - 8} ${y}h16M${x - 5.5} ${y - 5.5}l11 11M${x + 5.5} ${y - 5.5}l-11 11"/>`;
  const DROP = (x, y) => `<path class="ins-drop" d="M${x} ${y}q4.5 6.5 0 10q-4.5 -3.5 0 -10z"/>`;
  const BUB = (list) => list.map(([x, y, r]) => `<circle class="paper ins-thin" cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const LEAF = (a, b, top, bot) => { const n = 7, wd = (b - a) / n; let d = `M${a} ${bot}V${top + 5}`; for (let i = 0; i < n; i++) d += `q${f1(wd / 2)} -9 ${f1(wd)} 0`; return `<path class="ins-leaf" d="${d}V${bot}z"/>`; };
  const KID = (x, o) => S.PERSON(x, 160, 1, o || {});
  const HAND = (x, right) => `<path class="paper" d="M${x} 120V84q0 -13 12 -13t12 13V120z"/>`
    + (right ? `<path class="paper" d="M${x + 24} 104q11 -3 12 -14q-8 -1 -12 6z"/>` : `<path class="paper" d="M${x} 104q-11 -3 -12 -14q8 -1 12 6z"/>`);

  function drawSandwich(k, bare) {
    return (bare ? '' : GR + TABLE(160, 326) + KID(92, { hair: 'long', armUp: k >= 4, armUp2: k >= 4 }))
      + '<ellipse class="paper" cx="243" cy="117" rx="64" ry="6"/>'
      + (k >= 1 ? '<rect class="ins-bread" x="191" y="101" width="104" height="14" rx="5"/>' : '')
      + (k >= 2 ? '<rect class="kin" x="193" y="94" width="100" height="7" rx="1.5"/><path class="kin" d="M214 100l5 7 5 -7zM262 100l4 6 4 -6z"/>' : '')
      + (k >= 3 ? LEAF(187, 299, 85, 94) : '')
      + (k >= 4 ? '<rect class="ins-bread" x="191" y="68" width="104" height="17" rx="7"/>' + (bare ? '' : SPARK(314, 56)) : '');
  }
  function drawFan(k, bare) {
    let s = bare ? '' : GR + KID(88, { armUp: k >= 4, armUp2: k >= 4 });
    if (k <= 0) {
      s += '<rect class="paper" x="194" y="40" width="100" height="72"/>'
        + [0, 1, 2, 3, 4].map((i) => `<rect class="ins-stripe" x="${199 + 20 * i}" y="40" width="10" height="72"/>`).join('')
        + '<rect class="ink" x="194" y="40" width="100" height="72"/>';
    } else if (k <= 3) {
      const zig = (j) => 40 + (j % 2) * 6;
      const b0 = k === 1 ? 220 : 238, bw = k === 1 ? 6 : 1.5;
      for (let i = 0; i < 8; i++) {
        s += `<path class="${i % 2 ? 'paper' : 'dye'} ins-thin" d="M${220 + 6 * i} ${zig(i)}L${220 + 6 * (i + 1)} ${zig(i + 1)}L${f1(b0 + bw * (i + 1))} 112L${f1(b0 + bw * i)} 112z"/>`;
      }
      if (k === 3) s += '<rect class="ins-tape" x="232" y="95" width="24" height="11" rx="2"/>';
    } else {
      const P = (a) => `${f1(244 + 68 * Math.cos(a * Math.PI / 180))} ${f1(104 + 68 * Math.sin(a * Math.PI / 180))}`;
      for (let i = 0; i < 8; i++) {
        const a0 = 200 + 17.5 * i;
        s += `<path class="${i % 2 ? 'paper' : 'dye'} ins-thin" d="M244 104L${P(a0)}A68 68 0 0 1 ${P(a0 + 17.5)}z"/>`;
      }
      s += '<path class="paper" d="M238 104h12l-1.5 14h-9z"/><rect class="ins-tape" x="235" y="104" width="18" height="9" rx="2"/>';
      if (!bare) s += '<path class="ink" opacity=".5" d="M308 46q8 -5 16 0M312 62q8 -5 16 0"/>';
    }
    return s;
  }
  function drawSeed(k, bare) {
    const cx = k >= 4 ? 288 : 210;
    let s = bare ? '' : GR + TABLE(150, 326) + KID(86, { hair: 'long', armUp: k >= 4, armUp2: k >= 4 });
    s += '<rect class="paper" x="258" y="12" width="60" height="56" rx="2"/><circle class="kin" cx="273" cy="26" r="7"/><path class="ink" d="M288 12v56M258 40h60"/>';
    s += `<path class="paper" d="M${cx - 26} 76H${cx + 26}L${cx + 20} 120H${cx - 20}z"/>`;
    if (k >= 1) s += `<path class="ins-soil" d="M${f1(cx - 24.6)} 86H${f1(cx + 24.6)}L${f1(cx + 20.4)} 117H${f1(cx - 20.4)}z"/>`;
    s += k >= 2 ? `<ellipse class="ins-seed" cx="${cx}" cy="100" rx="7" ry="4.5"/>` : `<ellipse class="ins-seed" cx="${cx + 46}" cy="115" rx="7" ry="4.5"/>`;
    if (k >= 3) s += DROP(cx - 13, 90) + DROP(cx + 11, 93) + DROP(cx - 3, 106);
    if (k === 3) s += DROP(cx - 9, 50) + DROP(cx + 7, 58) + DROP(cx - 1, 38);
    return s;
  }
  function drawTeeth(k, bare) {
    let s = bare ? '' : GR + KID(104, k >= 4 ? { armUp: true, armUp2: true } : { armUp2: k === 2 || k === 3 });
    s += '<rect class="fill" x="244" y="130" width="22" height="30"/><path class="fill" d="M192 108H318L306 132H204z"/><path class="ins-pipe" d="M302 108V90H286V96"/>';
    if (k !== 3) s += '<path class="paper" d="M204 86H222L219 108H207z"/>';
    if (k === 0 || k >= 4) s += '<path class="ins-handle" d="M212 94L216 64"/><rect class="paper" x="212" y="51" width="9" height="13" rx="2"/>';
    s += k >= 1 ? '<path class="paper" d="M284 102H304L308 105L304 108H284z"/><rect class="dye" x="278" y="102.5" width="6" height="5" rx="1.5"/>'
      : '<path class="paper" d="M252 99H286L292 103.5L286 108H252z"/><rect class="dye" x="244" y="100.5" width="8" height="6" rx="1.5"/>';
    if (k === 1) s += '<path class="ins-handle" d="M246 104H276"/><rect class="paper" x="230" y="100" width="16" height="7" rx="2"/><path class="ins-paste" d="M231 100q7 -10 14 0z"/>';
    if (k === 2) s += '<path class="ins-handle" d="M128 96L114 102"/><rect class="paper" x="104" y="99" width="11" height="7" rx="2"/>' + BUB([[96, 109, 3], [101, 114, 2.5], [111, 111, 2.4]]);
    if (k === 3) s += '<path class="ins-handle" d="M246 104H276"/><rect class="paper" x="230" y="100" width="16" height="7" rx="2"/>' + BUB([[236, 96, 2.5], [242, 93, 2]])
      + '<path class="paper" d="M121 84H135L133 100H123z"/>';
    if (k >= 4 && !bare) s += SPARK(140, 74);
    return s;
  }
  function drawHands(k) {
    let s = '<path class="fill" d="M30 124H310Q300 162 170 162T30 124z"/><path class="ins-pipe" d="M326 22H170V36"/>';
    s += '<ellipse class="paper" cx="66" cy="117" rx="26" ry="5"/>' + (k >= 2 ? '<rect class="fill" x="54" y="105" width="24" height="11" rx="5"/>' : '<rect class="fill" x="50" y="101" width="32" height="15" rx="6"/>');
    s += '<path class="ink" d="M262 64H322"/>';
    if (k < 4) s += '<path class="dye" d="M268 64H316V114H268z"/><path class="ink" opacity=".5" d="M268 102H316"/>';
    s += '<rect class="dye" x="142" y="116" width="30" height="20" rx="4"/><rect class="dye" x="168" y="116" width="30" height="20" rx="4"/>' + HAND(146) + HAND(170, true);
    if (k === 1 || k === 3) s += '<path class="ins-water" d="M166 40V68M174 40V66"/>' + DROP(152, 92) + DROP(186, 98) + DROP(160, 108);
    if (k === 2) s += BUB([[142, 86, 6], [134, 100, 5], [150, 74, 4], [196, 80, 6], [205, 96, 5], [190, 68, 4], [158, 96, 4], [180, 104, 5], [170, 84, 4]]);
    if (k === 3) s += BUB([[120, 140, 4], [214, 142, 5], [228, 134, 3]]);
    if (k >= 4) s += '<path class="dye" d="M132 98Q170 92 210 98V138H132z"/><path class="ink" opacity=".5" d="M132 128H210"/>' + SPARK(232, 60);
    return s;
  }

  /* ---------- the tasks: title, what you need, steps ----------
     A step: t (as written), did (what changed, said after it is done), lack (what is missing
     while this step is not done yet), soon (said when this step is tapped too soon). */
  const TASKS = {
    sandwich: { name: 'Sandwich', title: 'How to make a cheese sandwich', who: 'Mei stands by a table.', start: 'There is an empty plate on it.',
      need: ['two slices of bread', 'a slice of cheese', 'a lettuce leaf', 'a plate'], crop: '176 52 136 76', vb: '0 40 340 124', draw: drawSandwich,
      steps: [
        { t: 'Put a slice of bread on the plate.', did: 'A slice of bread is on the plate.', lack: 'There is no bread on the plate.' },
        { t: 'Put a slice of cheese on the bread.', did: 'The cheese is on the bread.', lack: 'There is no cheese on the bread.', soon: 'You cannot put the cheese on yet.' },
        { t: 'Put a lettuce leaf on the cheese.', did: 'The lettuce is on the cheese.', lack: 'There is no lettuce on the cheese.', soon: 'You cannot put the lettuce on yet.' },
        { t: 'Put the other slice of bread on top.', did: 'The sandwich is ready to eat.', soon: 'You cannot put the top on yet.' },
      ] },
    fan: { name: 'Paper fan', title: 'How to make a paper fan', who: 'Ravi stands next to a sheet of paper.', start: 'The paper is flat. It has stripes on it.',
      need: ['a sheet of paper', 'sticky tape'], crop: '172 30 148 92', vb: '0 28 340 136', draw: drawFan,
      steps: [
        { t: 'Fold the paper back and forth.', did: 'The paper is folded into a thin strip.', lack: 'The paper is still flat.' },
        { t: 'Pinch the folds together at one end.', did: 'One end is pinched together.', lack: 'The folds are not pinched together.', soon: 'You cannot pinch the folds yet.' },
        { t: 'Wrap tape round the pinched end.', did: 'The tape holds the pinched end.', lack: 'The pinched end has no tape, so it would spring open.', soon: 'You cannot tape it yet.' },
        { t: 'Open out the other end.', did: 'The top opens out into a fan.', soon: 'You cannot open it out yet.' },
      ] },
    seed: { name: 'Seed in a cup', title: 'How to plant a seed in a cup', who: 'Lily stands by a table near a window.', start: 'There is an empty cup and a bean seed on it.',
      need: ['a plastic cup', 'some soil', 'a bean seed', 'some water'], crop: '176 8 150 116', vb: '0 6 340 160', draw: drawSeed,
      steps: [
        { t: 'Fill the cup with soil.', did: 'The cup is full of soil.', lack: 'The cup is empty.' },
        { t: 'Push the seed into the soil.', did: 'The seed is in the soil.', lack: 'There is no seed in the soil.', soon: 'You cannot push the seed in yet.' },
        { t: 'Water the soil.', did: 'The soil is wet now.', lack: 'The soil has no water.', soon: 'It is too soon to water.' },
        { t: 'Put the cup near a window.', did: 'The cup is by the window. Check it every day.', soon: 'It is too soon to move the cup.' },
      ] },
    teeth: { name: 'Brushing teeth', title: 'How to brush your teeth', who: 'Ali stands by a sink.', start: 'His toothbrush is in a cup, next to the toothpaste.',
      need: ['a toothbrush', 'toothpaste', 'a cup of water'], crop: '70 30 250 112', vb: '0 44 340 120', draw: drawTeeth,
      steps: [
        { t: 'Squeeze toothpaste onto your toothbrush.', did: 'There is toothpaste on the toothbrush.', lack: 'There is no toothpaste on the toothbrush.' },
        { t: 'Brush your teeth.', did: 'The teeth are brushed. There is foam in Ali’s mouth.', lack: 'The teeth are not brushed.', soon: 'You cannot brush yet.' },
        { t: 'Rinse your mouth with water.', did: 'The foam is gone from Ali’s mouth.', lack: 'There is still foam in the mouth.', soon: 'It is too soon to rinse.' },
        { t: 'Wash your toothbrush.', did: 'The toothbrush is clean, and so are Ali’s teeth.', soon: 'It is too soon to wash the toothbrush.' },
      ] },
    hands: { name: 'Washing hands', title: 'How to wash your hands', who: 'Two hands over a sink.', start: 'The tap is off. There is soap on a dish and a towel on a rail.',
      need: ['soap', 'water', 'a towel'], crop: '20 14 310 152', vb: '0 14 340 152', draw: drawHands,
      steps: [
        { t: 'Wet your hands with water.', did: 'The hands are wet.', lack: 'The hands are dry.' },
        { t: 'Rub soap all over your hands.', did: 'The hands are covered in soapy bubbles.', lack: 'There is no soap on the hands.', soon: 'It is too soon for soap.' },
        { t: 'Rinse off the soap with water.', did: 'The soap is gone. The hands are clean.', lack: 'The hands are still soapy.', soon: 'You cannot rinse yet.' },
        { t: 'Dry your hands with a towel.', did: 'The hands are clean and dry.', soon: 'It is too soon to dry your hands.' },
      ] },
  };
  const altAt = (T, k) => `${T.who} ${k ? T.steps[k - 1].did : T.start}`;
  Object.keys(TASKS).forEach((id) => { for (let k = 0; k <= TASKS[id].steps.length; k++) S.scene(`ins-${id}-${k}`, TASKS[id].draw(k)); });
  const stage = (id, k) => pic(`ins-${id}-${k}`, altAt(TASKS[id], k));
  const stepsOf = (id) => TASKS[id].steps.map((s) => s.t);

  S.scene('ins-pour', GR + TABLE(160, 326) + KID(90, { hair: 'long' })
    + '<path class="ins-glass" d="M202 70H246L252 120H196z"/><path class="ins-drop" d="M199.4 94H248.6L251.6 119H196.4z"/><path class="ink" d="M202 70H246L252 120H196zM202 70L192 64M246 80Q266 86 250 108"/>'
    + '<path class="paper" d="M274 94H302L298 120H278z"/>');
  S.scene('ins-fish', GR + TABLE(150, 326) + KID(88)
    + '<rect class="ins-glass" x="190" y="58" width="126" height="62" rx="4"/><path class="ink" opacity=".5" d="M194 70q8 -4 16 0t16 0t16 0t16 0t16 0t16 0t16 0"/>'
    + '<path class="ins-weed" d="M296 118q-6 -12 0 -24t0 -18M206 118q6 -10 0 -20"/>'
    + '<path class="dye" d="M238 96q16 -13 32 0q-16 13 -32 0z"/><path class="dye" d="M240 96l-12 -8v16z"/><circle class="dot" cx="262" cy="94" r="1.8"/>' + BUB([[278, 84, 2.6], [284, 75, 2]])
    + '<rect class="paper" x="160" y="104" width="18" height="16" rx="2"/><rect class="kin" x="158" y="100" width="22" height="5" rx="1.5"/>');
  const POUR = pic('ins-pour', 'Mei stands by a table. On it are a jug of water and an empty cup.');
  const FISH = pic('ins-fish', 'Ben stands by a table with a fish tank on it. Next to the tank is a small tub of fish food.');

  /* ---------- a card of instructions, as HTML (figures, and the widget's card) ----------
     o: title (or blank: true for an empty place), need (a list) or needText (a sentence), steps (a list)
        or stepsText (one paragraph), labels (name each part), hl ('title' | 'need' | 'steps'). */
  function paperHTML(o) {
    const tag = (t) => (o.labels ? `<span class="ins-tag">${t}</span>` : '');
    const part = (k, inner) => `<div class="ins-part${o.hl === k ? ' hl' : ''}">${inner}</div>`;
    const bits = [], said = [];
    if (o.title) { bits.push(part('title', `${tag('Title')}<div class="ins-title">${esc(o.title)}</div>`)); said.push(o.title); }
    else if (o.blank) bits.push(part('title', '<div class="ins-blank"></div>'));
    if (o.need) { bits.push(part('need', `${tag('What you need')}${o.labels ? '' : '<div class="ins-h">You need:</div>'}<ul class="ins-list">${o.need.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)); said.push(`You need: ${o.need.join(', ')}.`); }
    else if (o.needText) { bits.push(part('need', `${tag('What you need')}<p class="ins-ptext">${esc(o.needText)}</p>`)); said.push(o.needText); }
    if (o.steps) { bits.push(part('steps', `${tag('Steps in order')}${o.labels ? '' : '<div class="ins-h">Steps:</div>'}<ol class="ins-ol">${o.steps.map((x, i) => `<li><span class="ins-n">${i + 1}</span><span>${esc(x)}</span></li>`).join('')}</ol>`)); said.push(o.steps.map((x, i) => `${i + 1}. ${x}`).join(' ')); }
    else if (o.stepsText) { bits.push(part('steps', `<p class="ins-ptext">${esc(o.stepsText)}</p>`)); said.push(o.stepsText); }
    return `<div class="ins-paper" role="img" aria-label="${esc(said.join(' '))}">${bits.join('')}</div>`;
  }
  const card = (id, more) => Object.assign({ title: TASKS[id].title, need: TASKS[id].need, steps: stepsOf(id) }, more || {});
  const cardFig = (o) => `<div class="figbox ins-fig">${paperHTML(o)}</div>`;
  /** Two cards side by side, with a name over each. */
  const two = (a, b, names) => `<div class="figbox ins-fig"><div class="ins-two">${[a, b].map((o, k) => `<div><span class="ins-ab">${names[k]}</span>${paperHTML(o)}</div>`).join('')}</div></div>`;
  /** A task's pictures after each step, in a row, with a number and a short label. */
  const strip = (id, labels) => {
    const T = TASKS[id];
    return `<div class="figbox ins-fig"><div class="ins-strip" role="img" aria-label="${esc(T.steps.map((s, i) => `${i + 1}. ${s.t}`).join(' '))}">${T.steps.map((s, i) => `<div><svg class="pic-svg" viewBox="${T.crop}" aria-hidden="true">${T.draw(i + 1, true)}</svg><span><b>${i + 1}</b>${labels[i]}</span></div>`).join('')}</div></div>`;
  };

  /* ---------- ins-follow: the instruction follower ----------
     cfg: task ('sandwich' | 'fan' | 'seed' | 'teeth' | 'hands'), mode ('follow' | 'order'),
          missing (follow: the index of a step left off the card), options (steps to choose from for
          the gap; the missing step is added if it is not there), wrong { option: 'message' },
          need (true: show what you need on the card; hidden by default), seed (the mix).
          static: the card and the picture after `at` steps (all by default); card: false or
          pic: false shows only one of them. tasks ['sandwich', ...]: a free board (Play). */
  S.widget('ins-follow', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const still = !!cfg.static || (!!ctx.figure && !free);
    const w = el('div', 'ins');
    host.appendChild(w);
    if (still) {
      const T = TASKS[cfg.task] || TASKS.sandwich, at = cfg.at == null ? T.steps.length : cfg.at;
      w.innerHTML = `<div class="ins-main">${cfg.pic === false ? '' : `<div class="ins-view"><svg class="pic-svg" viewBox="${T.vb}" role="img" aria-label="${esc(altAt(T, at))}">${T.draw(at)}</svg></div>`}${cfg.card === false ? '' : paperHTML(card(cfg.task in TASKS ? cfg.task : 'sandwich', { need: cfg.need === false ? null : T.need }))}</div>`;
      return { speak: () => `${T.title}. ${T.steps.map((s, i) => `${i + 1}. ${s.t}`).join(' ')}`, ready: () => true, check: () => ({ ok: true }) };
    }
    const ids = free ? (cfg.tasks || Object.keys(TASKS)).filter((x) => TASKS[x]) : [TASKS[cfg.task] ? cfg.task : 'sandwich'];
    const mode = free ? 'order' : (cfg.mode || 'follow');
    const marked = !free;
    let id, T, N, k, mix, miss, stuck, solved, revealed, chosen, optMark, opts, flash, fresh, round = 0, locked = false, peek = false, lineTxt = '';

    function load(x) {
      id = x; T = TASKS[x]; N = T.steps.length; k = 0; flash = -1; fresh = -1;
      stuck = false; solved = false; revealed = false; chosen = null; optMark = '';
      miss = !free && mode === 'follow' && Number.isInteger(cfg.missing) && cfg.missing >= 0 && cfg.missing < N - 1 ? cfg.missing : -1;
      mix = mode === 'order' ? S.shuffled(stepsOf(x), x + (cfg.seed || '') + round).map(([, i]) => i) : T.steps.map((_, i) => i);
      opts = [];
      if (miss >= 0) {
        const list = (cfg.options || []).slice();
        if (!list.includes(T.steps[miss].t)) list.push(T.steps[miss].t);
        opts = S.shuffled(list, list.join('|') + (cfg.seed || '')).map(([t]) => t);
      }
      lineTxt = startLine();
    }
    const startLine = () => (mode === 'order' ? 'Which step comes first? Tap it.' : 'Read step 1. Tap it to do it.');
    /** The steps in the order they are shown. */
    const shown = () => (mode === 'order' ? T.steps.map((_, i) => i).filter((i) => i < k).concat(mix.filter((i) => i >= k))
      : T.steps.map((_, i) => i).filter((i) => i !== miss || solved));
    const numOf = (i, pos) => (mode === 'order' ? (i < k ? i + 1 : 0) : pos + 1);
    const showNeed = () => !!cfg.need;

    function frame() {
      w.innerHTML = `${ids.length > 1 ? `<div class="ins-tasks" role="group" aria-label="Choose what to make or do">${ids.map((x) => `<button type="button" class="ins-task" data-task="${x}" aria-pressed="false">${esc(TASKS[x].name)}</button>`).join('')}</div>` : ''}
        <div class="ins-main"><div class="ins-view ins-stick"><svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg><div class="ins-line" aria-live="polite"></div></div>
        <div class="ins-paper"><div class="ins-part"><div class="ins-title"></div></div><div class="ins-part ins-needp"><div class="ins-h">You need:</div><ul class="ins-list"></ul></div>
        <div class="ins-part"><div class="ins-h">Steps:</div><div class="ins-steps" role="group" aria-label="Steps"></div></div>
        <div class="ins-miss" hidden><div class="ins-q">A step is missing. Which one? Tap it.</div><div class="ins-opts" role="group" aria-label="Steps to choose from"></div></div></div></div>
        ${free ? '<div class="ins-acts"><button type="button" class="btn ins-again" data-again>Start again</button></div>' : ''}`;
    }
    const $ = (s) => w.querySelector(s);
    function paint() {
      w.querySelectorAll('[data-task]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.task === id)));
      const at = solved || revealed ? N : k;
      const svg = $('.ins-view svg');
      svg.setAttribute('viewBox', T.vb);
      svg.innerHTML = T.draw(at);
      svg.setAttribute('aria-label', altAt(T, at));
      $('.ins-line').textContent = lineTxt;
      $('.ins-title').textContent = T.title;
      $('.ins-needp').hidden = !showNeed();
      $('.ins-list').innerHTML = T.need.map((x) => `<li>${esc(x)}</li>`).join('');
      $('.ins-steps').innerHTML = shown().map((i, pos) => {
        const done = i < at, n = numOf(i, pos);
        const cls = `ins-step${done ? ' done' : ''}${i === fresh && !S.reducedMotion() ? ' new' : ''}${i === flash ? ' no' : ''}${(revealed || (solved && i === miss)) ? ' right' : ''}`;
        const lab = `${n ? `Step ${n}: ` : ''}${T.steps[i].t}${done ? ' Done.' : ''}`;
        return `<button type="button" class="${cls}" data-i="${i}" aria-label="${esc(lab)}"${locked ? ' disabled' : ''}><span class="ins-n${n ? '' : ' ins-blankn'}" aria-hidden="true">${n || ''}</span><span>${esc(T.steps[i].t)}</span></button>`;
      }).join('');
      const mb = $('.ins-miss');
      mb.hidden = !(miss >= 0 && stuck && !solved);
      $('.ins-opts').innerHTML = opts.map((t, j) => `<button type="button" class="ins-opt${j === chosen && optMark ? ' ' + optMark : ''}" data-o="${j}" aria-pressed="${j === chosen}"${locked ? ' disabled' : ''}>${esc(t)}</button>`).join('');
    }
    function said(kb, sel) {
      paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(lineTxt);
      if (kb && sel) { const f = w.querySelector(sel); if (f) f.focus({ preventScroll: true }); }
      if (peek) { peek = false; $('.ins-miss').scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' }); }
    }
    function tapStep(i) {
      flash = -1; fresh = -1;
      if (solved || revealed) { lineTxt = 'Every step is done.'; return; }
      if (i < k) lineTxt = mode === 'order' ? `That step is done. It is number ${i + 1}.` : 'That step is done already.';
      else if (i === k) {
        k++; fresh = i;
        lineTxt = `Done. ${T.steps[i].did}`;
        if (k === N) lineTxt += free ? ' Every step is done. Tap Start again, or choose another one.' : ' Every step is done.';
        else if (mode === 'order') lineTxt += ' Which step comes next?';
      } else {
        flash = i;
        lineTxt = `${T.steps[i].soon} ${T.steps[k].lack}`;
        if (miss >= 0 && k === miss) { if (!stuck) peek = true; stuck = true; lineTxt += ' A step is missing. Which one? Tap it below.'; }
      }
    }
    w.addEventListener('click', (ev) => {
      const kb = ev.detail === 0;
      const tb = ev.target.closest('[data-task]');
      if (tb) { load(tb.dataset.task); S.sfx('tap'); said(kb, `[data-task="${id}"]`); return; }
      if (ev.target.closest('[data-again]')) { const was = mix.join(); do { round++; load(id); } while (mix.join() === was && round < 99); lineTxt = `The steps are mixed up again. ${startLine()}`; S.sfx('tap'); said(kb, '[data-again]'); return; }
      if (locked) return;
      const ob = ev.target.closest('[data-o]');
      if (ob) { chosen = +ob.dataset.o; optMark = ''; lineTxt = `You chose: ${opts[chosen]} Press Check to see if it fills the gap.`; S.sfx('tap'); said(kb, `[data-o="${chosen}"]`); return; }
      const sb = ev.target.closest('[data-i]');
      if (!sb) return;
      tapStep(+sb.dataset.i); S.sfx('tap'); said(kb, `[data-i="${sb.dataset.i}"]`);
    });
    load(ids[0]); frame(); paint();

    function solve(msg) { solved = true; stuck = false; k = N; fresh = -1; flash = -1; chosen = opts.indexOf(T.steps[miss].t); optMark = 'right'; lineTxt = msg; paint(); }
    return {
      speak: () => `${T.title}. ${showNeed() ? `You need: ${T.need.join(', ')}. ` : ''}The steps: ${shown().map((i, pos) => { const n = numOf(i, pos); return `${n ? `${n}. ` : ''}${T.steps[i].t}`; }).join(' ')} ${lineTxt}`,
      ready: () => (!marked ? true : miss >= 0 ? solved || chosen != null : k === N || revealed),
      check() {
        if (!marked) return { ok: true };
        if (miss >= 0) {
          if (solved) return { ok: true };
          const t = opts[chosen];
          if (t === T.steps[miss].t) { solve(`That is the missing step. Now every step works. ${T.steps[N - 1].did}`); return { ok: true }; }
          optMark = 'wrong'; lineTxt = 'That step does not fill the gap.'; paint();
          return { ok: false, msg: (cfg.wrong && cfg.wrong[t]) || 'Read the step where you got stuck. What has to happen just before it?' };
        }
        return k === N || revealed ? { ok: true } : { ok: false, msg: 'Some steps are still to do.' };
      },
      retry() { if (miss >= 0 && !solved) { chosen = null; optMark = ''; lineTxt = 'Choose another step for the gap.'; paint(); } },
      reveal() {
        if (miss >= 0) { solve(`Here is the missing step: ${T.steps[miss].t} Now every step works.`); return; }
        revealed = true; k = N; fresh = -1; flash = -1;
        lineTxt = `Here are the steps in order. ${T.steps[N - 1].did}`;
        paint();
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  const follow = (task, more) => Object.assign({ type: 'ins-follow', task }, more || {});

  window.Studio.topic({
    id: 'e-steps', subject: 'english', title: 'Giving instructions',
    unit: 'Writing',
    blurb: 'Follow instructions one step at a time, and spot a step that is out of order or missing. Then write your own: a title, what you need, and short steps that start with action words.',
    badge: { name: 'Instruction writer', glyph: 'three' },
    lessons: [
      {
        id: 'order', title: 'Steps in order', mins: 5,
        goal: 'Follow instructions one step at a time, and put mixed up steps in order.',
        screens: [
          { type: 'widget', text: 'Mei found this card in the kitchen.', ask: 'Do what the card says. Tap each step to do it.',
            widget: follow('sandwich'),
            hint: 'Start with step 1.',
            why: 'Mei did one step at a time, in order. Now she has a cheese sandwich.' },
          { type: 'say', title: 'Instructions',
            text: `${term('Instructions')} show you how to make or do something. The ${term('steps')} have numbers. Do them one at a time, in order.`,
            fig: cardFig(card('sandwich')) },
          { type: 'choice', ask: 'Which one would be instructions?',
            options: ['How to make a paper boat', 'Ben’s trip to the zoo', 'A birthday card for Grandma'], answer: 0,
            wrong: { 1: 'A trip to the zoo is a story about what happened. Would it show you how to make or do something?', 2: 'A birthday card sends kind words to someone. Would it show you how to make or do something?' },
            hint: 'Which one would teach you to make or do something?',
            why: 'How to make a paper boat would show you the steps, one at a time.' },
          { type: 'widget', text: 'Ravi cut up his card for a paper fan. Now the steps are mixed up.', ask: 'Tap the steps in the order that works. Watch the paper.',
            widget: follow('fan', { mode: 'order' }),
            hint: 'Which step can you do to a flat sheet of paper?',
            why: 'Fold the paper first. Then pinch one end, wrap tape round it, and open out the other end.' },
          { type: 'say', title: 'Order matters',
            text: 'Each step needs the step before it. If you do a step too soon, it will not work.',
            fig: strip('fan', ['Fold', 'Pinch', 'Tape', 'Open']) },
          { type: 'order', ask: 'Tap the steps for brushing your teeth, in order.',
            items: stepsOf('teeth'),
            hint: 'What must be on the toothbrush before you can brush?',
            why: 'Toothpaste goes on first, so you can brush. Then rinse your mouth, and wash your toothbrush.' },
          { type: 'choice', fig: cardFig({ title: 'How to wash your hands', steps: ['Wet your hands with water.', 'Dry your hands with a towel.', 'Rub soap all over your hands.', 'Rinse off the soap with water.'] }),
            text: 'Lily wrote these steps. One step is in the wrong place.', ask: 'Which step is in the wrong place?',
            options: ['Dry your hands with a towel.', 'Wet your hands with water.', 'Rub soap all over your hands.'], answer: 0,
            wrong: { 1: 'Wetting your hands is a good first step. Which step comes too soon?', 2: 'Soap after wet hands makes sense. Which step comes too soon?' },
            hint: 'Do the steps in your head, one at a time. Where does it go wrong?',
            why: 'You cannot dry your hands before you wash them. Drying is the last step.' },
          { type: 'widget', text: 'Lily wants to plant a bean seed. Her steps are mixed up too.', ask: 'Tap the steps in the order that works.',
            widget: follow('seed', { mode: 'order' }),
            hint: 'What does the cup need before anything else can happen?',
            why: 'The cup needs soil first, so the seed has somewhere to go. Then water it, and put it near a window.' },
          { type: 'fill', text: 'In Writing a story, you used First, Next, Then and Finally. They help in instructions too.',
            template: 'First, fill the cup with soil. {0}, push the seed into the soil. Then, water the soil. {1}, put the cup near a window.',
            bank: ['Next', 'Finally', 'One day'], answers: ['Next', 'Finally'],
            wrong: { 'One day': 'One day starts a story. Instructions do not tell a story.', Finally: 'Finally is for the very last step. Is this the last one?', Next: 'Next tells you there is more to come. Is there a step after this one?' },
            ask: 'Fill in both gaps.',
            hint: 'One gap is the second step. The other is the last step.',
            why: 'Next comes before the middle steps, and Finally comes before the last step.' },
        ],
        takeaways: ['Instructions show you how to make or do something.', 'Do the steps one at a time, in order.', 'Each step needs the step before it.'],
        say: { prompt: 'In your own words: why must the steps be in order?', ref: 'Each step needs the step before it. If you do a step too soon, it does not work.' },
      },
      {
        id: 'action', title: 'Action words', mins: 5,
        goal: 'Start each step with an action word that tells someone what to do, and keep each step short.',
        screens: [
          { type: 'choice', fig: stage('sandwich', 1), text: 'Ben is making a sandwich too. The bread is on the plate. He asks Mei, “What do I do next?”',
            ask: 'What does Mei say?', options: ['Put the cheese on the bread.', 'I put the cheese on the bread.'], answer: 0,
            wrong: { 1: 'That tells what Mei did, like a story. Ben wants to know what he should do.' },
            hint: 'Ben is asking what to do.',
            why: '“Put the cheese on the bread.” tells Ben what to do. It starts with Put.' },
          { type: 'say', title: 'Action words',
            text: `Each step starts with a ${term('action word')}. It is a doing word that tells you what to do: Put, Mix, Pour, Fold, Wash.`,
            fig: line(`${hl('Put')} the cheese on the bread.`) },
          { type: 'widget', text: 'Here are two steps from Ravi’s fan card.', ask: 'Tap the action word in each step.',
            widget: { type: 'mark', text: 'Fold the paper. Wrap tape round the end.', answers: [0, 3], what: 'action word', whats: 'action words',
              notes: { the: '“the” is a small word. Look for a doing word.', paper: 'Paper is a thing. Which word tells you what to do with it?', tape: 'Tape is a thing. Which word tells you what to do with it?', round: '“round” tells where the tape goes. Which word tells you what to do?', end: '“end” tells where. Which word tells you what to do?' } },
            hint: 'Which words tell you to do something?',
            why: 'Fold and Wrap are action words. Each one starts a step and tells you what to do.' },
          { type: 'fill', fig: POUR, ask: 'Which action word fits?', template: '{0} the water into the cup.', bank: ['Pour', 'Fold', 'Poured'], answers: ['Pour'],
            wrong: { Fold: 'You fold paper or clothes. Can you fold water?', Poured: 'Poured tells what already happened, like a story. A step tells what to do now.' },
            hint: 'What do you do with water from a jug?',
            why: 'Pour tells you what to do with the water.' },
          { type: 'choice', ask: 'Which one is a step for instructions?', options: ['Wash the cup.', 'I washed the cup.', 'Mum washes the cup.'], answer: 0,
            wrong: { 1: 'This tells what I did, like a story. Who is a step for?', 2: 'This tells what Mum does. A step talks to the person doing the job.' },
            hint: 'Which one tells you what to do?',
            why: '“Wash the cup.” starts with the action word Wash. It tells you what to do.' },
          { type: 'widget', fig: stage('seed', 2), text: 'Lily’s seed is in the soil. Now it needs water.', ask: 'Make the step. One tile does not belong.',
            widget: { type: 'build', words: ['Pour', 'some', 'water', 'on', 'the', 'soil', '.'], extra: ['Poured'],
              wrong: { Poured: 'Poured tells what already happened. A step tells someone what to do now.' },
              hint: 'Start with the action word. Then say what to pour, and where.' },
            why: '“Pour some water on the soil.” starts with the action word Pour.' },
          { type: 'choice', text: ['Ravi wrote one long step:', '“Fold the paper and then pinch one end and then wrap tape round it.”'],
            ask: 'How can Ravi make it better?',
            options: ['Split it into three short steps.', 'Add more words to the step.', 'Take out the action words.'], answer: 0,
            wrong: { 1: 'More words make the step even longer. Would that be easier to follow?', 2: 'Without action words, how would you know what to do?' },
            hint: 'How many things does this step tell you to do?',
            why: 'It has three things to do. Three short steps are easier to follow: Fold the paper. Pinch one end. Wrap tape round it.' },
          { type: 'widget', fig: FISH, text: 'Ben has a new pet fish. Mum wrote three steps for him.', ask: 'Tap the action word in each step.',
            widget: { type: 'mark', text: 'Open the tub. Shake a little food into the tank. Close the tub.', answers: [0, 3, 10], what: 'action word', whats: 'action words',
              notes: { the: '“the” is a small word. Look for a doing word.', tub: 'Tub is a thing. Which word tells you what to do with it?', a: '“a” is a small word. Look for a doing word.', little: '“little” tells how much. Which word tells you what to do?', food: 'Food is a thing. Which word tells you what to do with it?', into: '“into” tells where. Which word tells you what to do?', tank: 'Tank is a thing. Which word tells you what to do with it?' } },
            hint: 'There is one action word in each step.',
            why: 'Open, Shake and Close are action words. Each one starts a step.' },
          { type: 'choice', fig: FISH, text: 'Ben wants to add a last step.', ask: 'Which step is written well?',
            options: ['Wash your hands when you finish.', 'I wash my hands when I finish.', 'Wash your hands and feed the cat.'], answer: 0,
            wrong: { 1: 'This tells what I do, like a story. Who is the step for?', 2: 'This step has two things to do. Can you spot them both?' },
            hint: 'Look for an action word, and one thing to do.',
            why: '“Wash your hands when you finish.” starts with an action word and has one thing to do.' },
        ],
        takeaways: ['Each step starts with an action word, like Put, Mix or Fold.', 'A step tells someone what to do. It does not tell what I did.', 'Keep each step short: one thing to do.'],
        say: { prompt: 'In your own words: what is an action word?', ref: 'An action word is a doing word at the start of a step. It tells you what to do, like Put, Mix or Fold.' },
      },
      {
        id: 'need', title: 'What you need', mins: 5,
        goal: 'Give instructions a title and a list of what you need, and spot a part that is missing.',
        screens: [
          { type: 'choice', fig: cardFig(card('sandwich')), text: 'Look at the very top of Mei’s card.', ask: 'What does the top line tell you?',
            options: ['What you will make.', 'What you need.', 'What to do first.'], answer: 0,
            wrong: { 1: 'The things you need come next, in a list. Look above them.', 2: 'The first step has the number 1. Look above it.' },
            hint: 'Read the line in big letters at the top.',
            why: 'The top line is the title: How to make a cheese sandwich. It tells you what you will make.' },
          { type: 'say', title: 'Three parts',
            text: `Instructions have three parts: a ${term('title')} that says what you will make or do, a list of ${term('what you need')}, then the steps.`,
            fig: cardFig(card('sandwich', { labels: true })) },
          { type: 'choice', fig: cardFig(card('fan', { title: null, blank: true })), text: 'Ravi’s fan card has no title yet.', ask: 'Which is the best title?',
            options: ['How to make a paper fan', 'Fold the paper back and forth', 'I made a paper fan'], answer: 0,
            wrong: { 1: 'That is one of the steps. A title is about the whole card.', 2: 'That tells what Ravi did, like a story. A title says what the card helps you do.' },
            hint: 'A title tells you what the whole card is for.',
            why: '“How to make a paper fan” tells you what the card helps you make.' },
          { type: 'sort', ask: 'Is it something you need, or a step?', bins: ['What you need', 'A step'],
            items: [['a plastic cup', 0], ['some soil', 0], ['a bean seed', 0], ['Fill the cup with soil.', 1], ['Push the seed into the soil.', 1], ['Water the soil.', 1]],
            hint: 'Does it start with an action word?',
            why: 'A cup, some soil and a seed are things you need. The steps start with action words: Fill, Push, Water.' },
          { type: 'choice', text: 'Lily and Ali each wrote what you need to plant a seed.',
            fig: two({ title: 'How to plant a seed in a cup', need: TASKS.seed.need }, { title: 'How to plant a seed in a cup', needText: 'I need a plastic cup and some soil and a bean seed and some water.' }, ['Lily’s card', 'Ali’s card']),
            ask: 'Which one is easier to check?', options: ['Lily’s card', 'Ali’s card'], answer: 0, cols: true,
            wrong: { 1: 'Ali wrote one long sentence. Can you see each thing at a glance?' },
            hint: 'Pretend you are getting the things ready. Which card helps you check each one?',
            why: 'Lily put one thing on each line. A list is quick to check, and it does not need to be a sentence.' },
          { type: 'widget', text: 'Ali wrote steps for washing your hands. Follow them.', ask: 'Tap each step. If you get stuck, choose the missing step.',
            widget: follow('hands', { missing: 1, options: ['Rub soap all over your hands.', 'Turn off the tap.', 'Dry your hands with a towel.'],
              wrong: { 'Turn off the tap.': 'You can turn off the tap at the end. What has to happen before you can rinse?', 'Dry your hands with a towel.': 'Drying is already the last step. What has to happen before you can rinse?' } }),
            hint: 'Where did you get stuck? What has to happen just before that step?',
            why: 'Without soap, there is nothing to rinse off. The missing step is: Rub soap all over your hands.' },
          { type: 'choice', fig: cardFig({ need: TASKS.teeth.need, steps: stepsOf('teeth') }), text: 'Ravi wrote these instructions.', ask: 'What is missing?',
            options: ['the title', 'what you need', 'the steps'], answer: 0,
            wrong: { 1: 'The list of things is there: a toothbrush, toothpaste and a cup of water. What else should a card have?', 2: 'The numbered steps are there. Check all three parts again.' },
            hint: 'Check the three parts, one at a time.',
            why: 'There is no title, so you do not know what the card is for until you read it all. It needs one: How to brush your teeth.' },
          { type: 'fill', fig: stage('fan', 4), text: 'Ravi is writing what you need for his paper fan.', ask: 'Fill in the list.',
            template: 'You need:<br>a sheet of {0}<br>some sticky {1}', bank: ['paper', 'tape', 'soil', 'Fold'], answers: ['paper', 'tape'],
            wrong: { soil: 'Soil is for planting. What is a fan made of?', Fold: 'Fold is an action word for a step. This list is for things.' },
            hint: 'Look at the fan. What is it made of, and what holds it together?',
            why: 'You need a sheet of paper and some sticky tape. The list names things, not steps.' },
          { type: 'widget', fig: FISH, text: 'Mum’s card for Ben needs a title.', ask: 'Make the title. One tile does not belong.',
            widget: { type: 'build', words: ['How', 'to', 'feed', 'a', 'fish'], extra: ['I'],
              wrong: { I: 'A title does not say I. It says what the card helps you do.' },
              hint: 'Titles for instructions often start with How to.' },
            why: '“How to feed a fish” tells you what the card is for. A title does not need a full stop.' },
        ],
        takeaways: ['Start with a title that says what you will make or do.', 'Then list what you need, one thing on each line.', 'Then write the steps in order. Check that no step is missing.'],
        say: { prompt: 'In your own words: what are the three parts of instructions?', ref: 'A title that says what you will make, a list of what you need, and the steps in order.' },
      },
      {
        id: 'own', title: 'My own instructions', mins: 6, storyTitle: 'How to wash your hands',
        goal: 'Write your own instructions for washing your hands, one short step at a time.',
        screens: [
          { type: 'choice', text: 'Mei and Ravi both wrote instructions for a paper fan.',
            fig: two(card('fan'), { stepsText: 'I folded my paper and then I pinched it and then I put tape on it and I opened it.' }, ['Mei’s card', 'Ravi’s card']),
            ask: 'Which card is easier to follow?', options: ['Mei’s card', 'Ravi’s card'], answer: 0, cols: true,
            wrong: { 1: 'Ravi tells what he did, in one long sentence. Where does each step start?' },
            hint: 'Which one could you follow one step at a time?',
            why: 'Mei’s card has a title, a list of what you need, and short numbered steps that start with action words.' },
          { type: 'say', title: 'Good instructions',
            text: 'Good instructions have all of these. Keep each step short, with one thing to do.',
            fig: grid([['A title', 'How to make a paper fan'], ['What you need', 'a list, one thing on each line'], ['Steps in order', 'with numbers: 1, 2, 3'], ['Action words', 'Fold, Pinch, Wrap, Open']]) },
          { type: 'widget', text: ['Ali wrote this as a step: “I brushed my teeth.”', 'That tells a story.'], ask: 'Make it into a step. Two tiles do not belong.',
            widget: { type: 'build', words: ['Brush', 'your', 'teeth', '.'], extra: ['I', 'brushed'],
              wrong: { I: 'A step does not say I. It talks to the person doing the job.', brushed: 'Brushed tells what already happened. A step tells someone what to do now.' },
              hint: 'Start with an action word.' },
            why: '“Brush your teeth.” starts with the action word Brush.' },
          { type: 'widget', text: 'Here are Ali’s fixed steps, mixed up.', ask: 'Tap them in the order that works. Watch the picture.',
            widget: follow('teeth', { mode: 'order' }),
            hint: 'What must be on the toothbrush before you can brush?',
            why: 'Squeeze on toothpaste, brush your teeth, rinse your mouth, then wash the toothbrush.' },
          { type: 'fill', fig: stage('hands', 0), text: 'Now write your own instructions: How to wash your hands. Start with what you need.', ask: 'Fill in the list.',
            template: 'You need:<br>{0}<br>{1}<br>a towel', bank: ['soap', 'water', 'a pencil', 'crayons'], answers: ['soap', 'water'], unordered: true,
            wrong: { 'a pencil': 'A pencil is for writing. Do you need it at the sink?', crayons: 'Crayons are for colouring. Do you need them at the sink?' },
            hint: 'Look at the sink in the picture. What do you use there?',
            why: 'You need soap, water and a towel.' },
          { type: 'write', story: true, fig: stage('hands', 0), text: 'Step 1. Look at the picture.', ask: 'What do you do first? Start with an action word.',
            starter: '1.', min: 3, caps: true, capsMsg: 'A step starts with a capital letter, like a sentence.', avoid: ['I', 'we'], avoidMsg: 'A step tells someone else what to do. Start with the action word, and leave out I and we.',
            need: [['wet', 'water', 'tap']], needMsg: 'Look at the picture. What do dry hands need first?',
            short: 'Add a few more words. What do you do first at the sink?',
            example: 'Wet your hands with water.',
            hint: 'Think about the very first thing you do at the sink.',
            why: 'Your first step starts with an action word and tells one thing to do.' },
          { type: 'write', story: true, fig: stage('hands', 1), text: 'Step 2. Your hands are wet.', ask: 'What do you do next? Start with an action word.',
            starter: '2.', min: 3, caps: true, capsMsg: 'A step starts with a capital letter, like a sentence.', avoid: ['I', 'we'], avoidMsg: 'A step tells someone else what to do. Start with the action word, and leave out I and we.',
            need: [['soap', 'soapy']], needMsg: 'Look at the picture. What is on the dish next to the sink?',
            short: 'Add a few more words. What goes on your hands now?',
            example: 'Rub soap all over your hands.',
            hint: 'What makes the bubbles?',
            why: 'Your second step needs the first one: the soap goes on wet hands.' },
          { type: 'write', story: true, fig: stage('hands', 2), text: 'Step 3. Your hands are soapy.', ask: 'What do you do next? Start with an action word.',
            starter: '3.', min: 3, caps: true, capsMsg: 'A step starts with a capital letter, like a sentence.', avoid: ['I', 'we'], avoidMsg: 'A step tells someone else what to do. Start with the action word, and leave out I and we.',
            need: [['rinse', 'wash', 'water', 'off']], needMsg: 'How do you get the soap off your hands?',
            short: 'Add a few more words. What happens to the soap?',
            example: 'Rinse off the soap with water.',
            hint: 'The soap has to come off before the last step.',
            why: 'Now the soap comes off, so your hands are clean.' },
          { type: 'write', story: true, fig: stage('hands', 3), text: 'Step 4. Your hands are clean but wet.', ask: 'What is the last step? Start with an action word.',
            starter: '4.', min: 3, caps: true, capsMsg: 'A step starts with a capital letter, like a sentence.', avoid: ['I', 'we'], avoidMsg: 'A step tells someone else what to do. Start with the action word, and leave out I and we.',
            need: [['dry', 'towel', 'wipe']], needMsg: 'Look at the picture. What hangs on the rail?',
            short: 'Add a few more words. What do you use at the end?',
            example: 'Dry your hands with a towel.',
            hint: 'Your hands are wet. What do you do last?',
            why: 'Now your instructions are whole. Read them again: could a friend follow them?' },
        ],
        takeaways: ['Good instructions have a title, a list of what you need, and steps in order.', 'Start each step with an action word, and keep it short.', 'Read your steps again. Could a friend follow them?'],
        say: { prompt: 'In your own words: how do you write good instructions?', ref: 'Give a title, list what you need, then write short steps in order. Start each step with an action word.' },
      },
    ],
    keyIdeas: [
      { id: 'what', text: '<b>Instructions</b> show you how to make or do something, one step at a time.', say: 'What are instructions for?' },
      { id: 'parts', text: 'Instructions have three parts: a <b>title</b>, a list of <b>what you need</b>, then the <b>steps</b>.', say: 'What are the three parts of instructions?',
        fig: cardFig(card('sandwich', { labels: true })) },
      { id: 'order', text: 'The steps go <b>in order</b>, because each step needs the one before it. Numbers show the order. So do First, Next, Then and Finally.', say: 'Why must the steps be in order?' },
      { id: 'action', text: 'Each step starts with a <b>action word</b>, a doing word that tells you what to do: Put, Mix, Pour, Fold.', say: 'What is an action word?' },
      { id: 'short', text: 'Keep each step <b>short</b>, with one thing to do. A step tells someone what to do: “Put the bread on the plate.” It does not say “I put the bread on the plate.”', say: 'How would you fix the step “I put the bread on the plate”?' },
      { id: 'check', text: '<b>Read</b> instructions carefully and follow them one step at a time. When you write them, check that no step is missing.', say: 'How can you check your own instructions?' },
    ],
    glossary: [
      { term: 'instructions', def: 'Steps that show you how to make or do something.' },
      { term: 'step', def: 'One thing to do. The steps have numbers and go in order.' },
      { term: 'action word', def: 'A doing word at the start of a step. It tells you what to do: Put, Mix, Fold.' },
      { term: 'title', def: 'The line at the top that says what you will make or do, like “How to make a paper fan”.' },
      { term: 'what you need', def: 'A list of the things you need, one thing on each line.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'order', ask: 'What are instructions for?',
        options: ['To show how to make or do something.', 'To tell what happened to someone one day.', 'To ask a friend to come to a party.'], answer: 0,
        why: 'Instructions show you how to make or do something, one step at a time.' },
      { type: 'order', lesson: 'order', ask: 'Tap the steps for planting a seed in a cup, in order.',
        items: stepsOf('seed'),
        why: 'The cup needs soil before the seed can go in. Then water the soil, and put the cup near a window.' },
      { type: 'widget', lesson: 'action', ask: 'Tap the action word in each step.',
        widget: { type: 'mark', text: 'Fold the towel. Put it on the shelf.', answers: [0, 3], what: 'action word', whats: 'action words' },
        why: 'Fold and Put are action words. They tell you what to do.' },
      { type: 'choice', lesson: 'action', ask: 'Which one is written as a step in instructions?',
        options: ['Mix the paint with water.', 'I mixed the paint with water.', 'Mei mixes the paint with water.'], answer: 0,
        why: '“Mix the paint with water.” starts with the action word Mix. It tells you what to do.' },
      { type: 'choice', lesson: 'action', ask: 'A step in some instructions says: “Fold the paper and then wrap tape round it.” How can you make it better?',
        options: ['Split it into two short steps.', 'Add more words to the step.', 'Take out the action words.'], answer: 0,
        why: 'It has two things to do, so it should be two steps: Fold the paper. Wrap tape round it.' },
      { type: 'choice', lesson: 'need', ask: 'Which is the best title for instructions?',
        options: ['How to make a paper boat', 'Fold the paper in half', 'I made a paper boat'], answer: 0,
        why: '“How to make a paper boat” says what the instructions help you make.' },
      { type: 'choice', lesson: 'need', fig: cardFig({ title: 'How to make a cheese sandwich', steps: ['Put a slice of bread on the plate.', 'Put the other slice of bread on top.'] }),
        ask: 'These instructions for a cheese sandwich have a step missing. Which step is missing?',
        options: ['Put a slice of cheese on the bread.', 'Eat the sandwich with a friend.', 'Wash the plate in the sink.'], answer: 0,
        why: 'Without the cheese, it is only bread. The cheese goes on the bread before the top slice.' },
      { type: 'widget', lesson: 'own', ask: 'Ravi wrote “I dried my hands with a towel.” as a step. Make it into a step. One tile does not belong.',
        widget: { type: 'build', words: ['Dry', 'your', 'hands', 'with', 'a', 'towel', '.'], extra: ['I'], hint: 'Start with the action word.' },
        why: '“Dry your hands with a towel.” starts with the action word Dry. It tells someone what to do.' },
    ],
    explain: [
      { q: 'Why must the steps in instructions be in the right order? Tell me why.',
        points: ['Each step needs the step before it.', 'If you do a step too soon, it does not work.', 'An example, like you cannot put cheese on the bread before the bread is on the plate.'],
        model: 'The steps must be in order because each step needs the one before it. You cannot put the cheese on before the bread is on the plate, so the sandwich would not work.' },
      { q: 'Ali wrote a step: “I put the bread on the plate.” Is it a good step for instructions? Tell me why.',
        points: ['No, it tells what Ali did, like a story.', 'A step starts with an action word that tells someone what to do.', 'It should say: Put the bread on the plate.'],
        model: 'It is not a good step, because it tells what Ali did, like a story. A step should start with an action word that tells someone what to do: Put the bread on the plate.' },
    ],
    simulate: [
      { title: 'Instruction follower', intro: 'Choose one. Tap the steps in the order that works, and watch the picture.',
        widget: { type: 'ins-follow', tasks: ['sandwich', 'fan', 'seed', 'teeth', 'hands'] },
        prompts: ['Tap a step too soon. What does the line under the picture say?', 'Make the paper fan. Which step comes first, and why?', 'Plant the seed. Why must the soil go in before the seed?'] },
      { title: 'Action words', intro: 'Every step starts with an action word. Find it, choose it, or make the step.',
        screens: [
          { type: 'widget', ask: 'Tap the action word in each step.',
            widget: { type: 'mark', text: 'Wash the brush. Dry it with a cloth.', answers: [0, 3], what: 'action word', whats: 'action words' },
            why: 'Wash and Dry are action words.' },
          { type: 'fill', ask: 'Which action word fits?', template: '{0} the paper in half.', bank: ['Fold', 'Pour', 'Folded'], answers: ['Fold'],
            hint: 'What do you do to paper to make it half the size?', why: 'Fold tells you what to do with the paper.' },
          { type: 'fill', ask: 'Which action word fits?', template: '{0} the flour and the water in a bowl.', bank: ['Mix', 'Fold', 'Mixed'], answers: ['Mix'],
            hint: 'What do you do to put two things together in a bowl?', why: 'Mix tells you what to do with the flour and the water.' },
          { type: 'choice', ask: 'Which one is a step for instructions?', options: ['Spread the glue on the card.', 'I spread the glue on the card.', 'Ben spreads the glue on the card.'], answer: 0,
            wrong: { 1: 'This tells what I did, like a story. Which one tells someone what to do?', 2: 'This tells what Ben does. Which one tells someone what to do?' },
            hint: 'Which one tells you what to do?', why: '“Spread the glue on the card.” starts with the action word Spread.' },
          { type: 'widget', ask: 'Make the step. One tile does not belong.',
            widget: { type: 'build', words: ['Put', 'the', 'cup', 'in', 'the', 'sink', '.'], extra: ['I'], hint: 'Start with the action word.' },
            why: '“Put the cup in the sink.” starts with the action word Put.' },
        ] },
      { title: 'What is wrong?', intro: 'Each card has one problem. Find it.',
        screens: [
          { type: 'choice', fig: cardFig({ need: TASKS.fan.need, steps: stepsOf('fan') }), ask: 'What is missing from this card?',
            options: ['the title', 'what you need', 'the steps'], answer: 0,
            wrong: { 1: 'The card has a list of what you need. Look at the top of the card.', 2: 'The card has its steps. Look at the top of the card.' },
            hint: 'Check the three parts, one at a time.', why: 'There is no title. It needs one, like How to make a paper fan.' },
          { type: 'choice', fig: cardFig({ title: 'How to make a cheese sandwich', steps: ['Put the other slice of bread on top.', 'Put a slice of bread on the plate.', 'Put a slice of cheese on the bread.', 'Put a lettuce leaf on the cheese.'] }),
            ask: 'Which step is in the wrong place?',
            options: ['Put the other slice of bread on top.', 'Put a slice of bread on the plate.', 'Put a slice of cheese on the bread.'], answer: 0,
            wrong: { 1: 'Bread on the plate is a good place to start. Which step comes too soon?', 2: 'Cheese goes on the bread before the lettuce. Which step comes too soon?' },
            hint: 'Do the steps in your head, one at a time.', why: 'The top slice goes on last, after the cheese and the lettuce.' },
          { type: 'choice', fig: cardFig({ title: 'How to plant a seed in a cup', steps: ['Fill the cup with soil.', 'Water the soil.', 'Put the cup near a window.'] }),
            ask: 'Which step is missing?',
            options: ['Push the seed into the soil.', 'Wash the cup in the sink.', 'Put the cup near a window.'], answer: 0,
            wrong: { 1: 'You do not need to wash the cup to plant a seed. What has to go into the soil?', 2: 'That step is already on the card. Read the steps again. What never goes in?' },
            hint: 'What is the card for? Is that thing in any step?', why: 'The seed never goes in. The missing step is: Push the seed into the soil.' },
          { type: 'choice', fig: cardFig({ title: 'How to brush your teeth', needText: 'You need a toothbrush and some toothpaste and a cup of water.', steps: stepsOf('teeth') }),
            ask: 'How can this card be better?',
            options: ['Write what you need as a list.', 'Take away the title.', 'Put all the steps in one sentence.'], answer: 0,
            wrong: { 1: 'The title tells you what the card is for. Which part is hard to check?', 2: 'One long sentence is harder to follow. Which part is hard to check?' },
            hint: 'Look at the part about what you need.', why: 'What you need is easier to check as a list, one thing on each line.' },
        ] },
    ],
  });
})();
