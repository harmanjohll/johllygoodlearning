/* =========================================================
   Secondary Studio · widgets/repro.js
   The human sexual reproductive system (Lower Secondary Science
   topic 16).
   repsys:  the female or the male reproductive system, drawn as a
            plan from the front: tap a part to read what it does,
            find a part by its job, tap the parts along a path in
            order, or, as a figure, show the parts lettered.
   journey: an egg and a sperm followed to fertilisation, then the
            fertilised egg to the lining of the uterus, step by step.
   cycle:   a menstrual cycle of 28 days: a dial of the days, the
            ovary and the lining of the uterus on the day chosen,
            and the lining's thickness across the whole cycle.
   deal:    heredity as a model: each parent has four pairs of
            cards; an egg or a sperm takes one card from each pair,
            and fertilisation puts them together, so each child is a
            new combination. Pairs of cards are a model only; how
            genetic information is passed on is Sec 3 and 4.
   Loads after forces.js (Studio.fc). The drawings are plans, not
   anatomy: shapes, sizes and the lining's thickness are not to
   scale. A cycle of 28 days with the egg released on day 14 is
   the usual textbook figure; real cycles vary.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { rows, cap, stageOf, stepper } = S.fc;
  const r1 = (v) => Math.round(v * 10) / 10;

  S.css('repro', `
.fc-svg .rporg{fill:color-mix(in srgb,#c98a6b 28%,var(--paper));stroke:#9a5b45;stroke-width:1.6}
.fc-svg .rporg2{fill:color-mix(in srgb,#d9a87e 44%,var(--paper));stroke:#9a5b45;stroke-width:1.6}
.fc-svg .rpin{fill:color-mix(in srgb,#c2604f 30%,var(--paper));stroke:#a8564a;stroke-width:1}
.fc-svg .rpcav{fill:var(--paper);stroke:none}
.fc-svg .rptube{fill:none;stroke:#b06f58;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .rpfun{fill:none;stroke:#b06f58;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.fc-svg .rpthin{fill:none;stroke:#8a4f3c;stroke-width:2.4;stroke-linecap:round}
.fc-svg .rpctx{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--line2);stroke-width:1.4;stroke-dasharray:4 3}
.fc-svg .rptap{cursor:pointer}
.fc-svg .rptap:focus{outline:none}
.fc-svg .rphit{fill:none;stroke:transparent;stroke-width:22;stroke-linecap:round}
.fc-svg .rphitf{fill:transparent;stroke:none}
.fc-svg .rpu{pointer-events:none}
.fc-svg .rptap.on .rporg,.fc-svg .rptap.on .rporg2,.fc-svg .rptap.on .rpctx{stroke:var(--subj);stroke-width:3;stroke-dasharray:none}
.fc-svg .rptap.on .rptube,.fc-svg .rptap.on .rpfun,.fc-svg .rptap.on .rpthin{stroke:var(--subj)}
.fc-svg .rptap.on text.rpname{fill:var(--subj);font-weight:700}
.fc-svg .rptap:focus-visible text.rpname{text-decoration:underline}
.fc-svg text.rpname{font:600 12.5px var(--text);fill:var(--ink)}
.fc-svg .rplead{stroke:var(--ink3);stroke-width:1}
.fc-svg .rpleadu{stroke:var(--paper);stroke-width:4}
.fc-svg .rpbadge{fill:var(--subj);stroke:var(--paper);stroke-width:1.5}
.fc-svg text.rpbadget{font:700 11px var(--text);fill:var(--paper)}
.fc-svg .rpegg{fill:#f4e7c6;stroke:#9a7426;stroke-width:1.3}
.fc-svg .rpnuc{fill:#b48a3a;stroke:none}
.fc-svg .rpnuc2{fill:#6d5a8a;stroke:none}
.fc-svg .rpsph{fill:#6d5a8a;stroke:none}
.fc-svg .rpspt{fill:none;stroke:#6d5a8a;stroke-width:1.2;stroke-linecap:round}
.fc-svg .rpblood{fill:#a8323a;stroke:none}
.fc-svg .rpinset{fill:var(--paper);stroke:var(--line2);stroke-width:1.2}
.fc-svg text.rpsmall{font:500 10.5px var(--text);fill:var(--ink3)}
.fc-svg .rpdial{fill:none;stroke:var(--line2);stroke-width:10}
.fc-svg .rpdialm{fill:none;stroke:#a8323a;stroke-width:10;opacity:.75}
.fc-svg .rpdialf{fill:none;stroke:var(--subj);stroke-width:10;opacity:.35}
.fc-svg .rptick{stroke:var(--paper);stroke-width:1.5}
.fc-svg text.rpday{font:600 22px var(--mono);fill:var(--ink)}
.fc-svg .rpaxis{stroke:var(--ink3);stroke-width:1.2}
.fc-svg .rpcurve{fill:none;stroke:#a8564a;stroke-width:2.4;stroke-linejoin:round}
.fc-svg .rpband{fill:color-mix(in srgb,#a8323a 14%,transparent);stroke:none}
.fc-svg .rpbandf{fill:color-mix(in srgb,var(--subj) 16%,transparent);stroke:none}
.fc-svg .rpnow{stroke:var(--subj);stroke-width:2}
.fc-svg .rpnowd{fill:var(--subj);stroke:var(--paper);stroke-width:1.5}
.fc-svg .rpfol{fill:color-mix(in srgb,#f4e7c6 70%,var(--paper));stroke:#9a7426;stroke-width:1}
.fc-svg .rpcard{cursor:pointer}
.fc-svg .rpcard:focus{outline:none}
.fc-svg .rpcardr{fill:var(--paper);stroke:var(--line2);stroke-width:1.4}
.fc-svg .rpcard.on .rpcardr{stroke:var(--subj);stroke-width:3}
.fc-svg .rpcard.off{opacity:.36}
.fc-svg .rpcard:focus-visible .rpcardr{stroke:var(--ink);stroke-dasharray:3 2}
.fc-svg .rppair{fill:color-mix(in srgb,var(--ink) 4%,var(--paper));stroke:var(--line);stroke-width:1}
.fc-svg .rpsph2{fill:color-mix(in srgb,#6d5a8a 16%,var(--paper));stroke:#6d5a8a;stroke-width:1.3}
.fc-svg .rprule{stroke:var(--line);stroke-width:1}
`);

  /* ---------- the two systems: parts, jobs and drawings ---------- */
  const F_PARTS = {
    ovary: { name: 'ovary', job: 'Each of the two ovaries holds many eggs. From puberty, about once a month, one of them releases an egg.' },
    oviduct: { name: 'oviduct', job: 'Each oviduct carries an egg from an ovary towards the uterus. If an egg meets a sperm, fertilisation happens here.' },
    uterus: { name: 'uterus', job: 'The womb. A fertilised egg sinks into its thick lining and develops there into a baby; its muscular wall pushes the baby out at birth.' },
    cervix: { name: 'cervix', job: 'The narrow ring of muscle at the neck of the uterus, opening into the vagina. It widens at birth to let the baby out.' },
    vagina: { name: 'vagina', job: 'The muscular tube from the cervix to the outside of the body. Sperm are released into it during sexual intercourse, and the baby passes out through it at birth.' },
  };
  const F_ORDER = ['oviduct', 'ovary', 'uterus', 'cervix', 'vagina'];
  const M_PARTS = {
    testis: { name: 'testis', job: 'Each of the two testes makes sperm, millions every day from puberty. The testes also make a hormone that brings about the changes of puberty in a boy.' },
    scrotum: { name: 'scrotum', job: 'The sac of skin that holds the testes outside the body, where it is a little cooler: sperm develop best slightly below body temperature.' },
    spermduct: { name: 'sperm duct', job: 'Each sperm duct carries sperm from a testis to the urethra.' },
    gland: { name: 'prostate gland', job: 'It and other glands add a fluid in which the sperm can swim. Sperm and this fluid together are called semen.' },
    urethra: { name: 'urethra', job: 'The tube through the penis that carries semen out of the body, and at other times urine from the bladder, never both at once.' },
    penis: { name: 'penis', job: 'During sexual intercourse it places semen in the vagina, near the cervix. The urethra runs through it.' },
    bladder: { name: 'bladder', job: 'Not part of the reproductive system: it stores urine, which leaves the body through the urethra.' },
  };
  const M_ORDER = ['bladder', 'gland', 'spermduct', 'urethra', 'testis', 'penis', 'scrotum'];
  S.REPRO = { F_PARTS, M_PARTS };

  // Female, from the front. lab: [x, y, anchor]; lead: the leader line.
  const FD = {
    ovary: { draw: '<ellipse class="rporg2" cx="96" cy="140" rx="15" ry="10"/><ellipse class="rporg2" cx="244" cy="140" rx="15" ry="10"/>', hit: '<ellipse class="rphitf" cx="96" cy="140" rx="22" ry="16"/><ellipse class="rphitf" cx="244" cy="140" rx="22" ry="16"/>', lab: [14, 172, 'start'], lead: 'M50 168L86 148', badge: [96, 162] },
    oviduct: { draw: '<path class="rptube" d="M134 102Q104 82 86 98Q76 108 78 122"/><path class="rptube" d="M206 102Q236 82 254 98Q264 108 262 122"/><path class="rpfun" d="M70 132Q78 116 88 130"/><path class="rpfun" d="M270 132Q262 116 252 130"/>', hit: '<path class="rphit" d="M134 102Q104 82 86 98Q76 108 78 124M206 102Q236 82 254 98Q264 108 262 124"/>', lab: [326, 70, 'end'], lead: 'M282 66L234 90', badge: [226, 70] },
    uterus: { draw: '<path class="rporg" d="M132 98Q132 88 142 88H198Q208 88 208 98Q208 146 182 180H158Q132 146 132 98Z"/><path class="rpin" d="M146 100H194Q190 138 173 168H167Q150 138 146 100Z"/>', hit: '', lab: [326, 180, 'end'], lead: 'M282 176L199 150', badge: [220, 112] },
    cervix: { draw: '<path class="rporg" d="M158 180H182L180 200H160Z"/><path class="rpthin" d="M170 182V198"/>', hit: '<path class="rphit" d="M170 182V198"/>', lab: [326, 206, 'end'], lead: 'M286 202L182 192', badge: [196, 196] },
    vagina: { draw: '<path class="rporg" d="M160 200L157 262H183L180 200Z"/><path class="rpthin" d="M170 203V259"/>', hit: '<path class="rphit" d="M170 206V258"/>', lab: [14, 236, 'start'], lead: 'M66 232H157', badge: [196, 248] },
  };
  // Male, from the front: the bladder (dashed) is drawn for where the urethra starts.
  const MD = {
    bladder: { draw: '<ellipse class="rpctx" cx="170" cy="74" rx="32" ry="24"/>', hit: '', lab: [326, 58, 'end'], lead: 'M278 54L198 62', badge: [138, 52] },
    gland: { draw: '<ellipse class="rporg2" cx="170" cy="110" rx="17" ry="10"/>', hit: '<ellipse class="rphitf" cx="170" cy="110" rx="20" ry="13"/>', lab: [326, 134, 'end'], lead: 'M232 130L187 116', badge: [196, 96] },
    spermduct: { draw: '<path class="rptube" d="M147 214C112 194 104 140 124 112C134 98 150 100 158 110"/><path class="rptube" d="M193 214C228 194 236 140 216 112C206 98 190 100 182 110"/>', hit: '<path class="rphit" d="M147 214C112 194 104 140 124 112M193 214C228 194 236 140 216 112"/>', lab: [14, 152, 'start'], lead: 'M84 148H112', badge: [98, 128] },
    urethra: { draw: '', hit: '<path class="rphit" d="M170 124V174"/>', lab: [326, 172, 'end'], lead: 'M278 168H172', badge: [154, 150] },
    testis: { draw: '<ellipse class="rporg2" cx="143" cy="230" rx="13" ry="17"/><ellipse class="rporg2" cx="197" cy="230" rx="13" ry="17"/>', hit: '', lab: [14, 234, 'start'], lead: 'M54 230H129', badge: [120, 210] },
    penis: { draw: '<path class="rporg" d="M160 176V248Q160 262 170 262Q180 262 180 248V176Z"/>', hit: '', lab: [326, 290, 'end'], lead: 'M286 286L181 254', badge: [194, 182] },
    scrotum: { draw: '<path class="rporg" d="M128 200Q130 186 150 186H190Q210 186 212 200Q218 236 210 258Q202 274 182 270Q170 268 158 270Q138 274 130 258Q122 236 128 200Z"/>', hit: '', lab: [14, 284, 'start'], lead: 'M70 280L140 268', badge: [134, 290] },
  };
  // The order in which the male parts are painted, back to front; the urethra line is drawn over the penis.
  const M_PAINT = ['bladder', 'scrotum', 'spermduct', 'gland', 'testis', 'penis', 'urethra'];
  const URETHRA_LINE = '<path class="rpthin rpu" d="M170 98V258"/>'; // drawn through the gland and the penis, but tapped only between them
  const LET = 'ABCDEFG';

  /** One system as SVG. o: { sys, on(id), letters, tabbable, badges: [ids] } */
  function systemSVG(o) {
    const male = o.sys === 'male', D = male ? MD : FD, P = male ? M_PARTS : F_PARTS;
    const order = male ? M_PAINT : ['ovary', 'oviduct', 'uterus', 'cervix', 'vagina'];
    const letterOf = (id) => LET[(male ? M_ORDER : F_ORDER).indexOf(id)];
    let shapes = '', labels = '';
    order.forEach((id) => {
      const g = D[id], on = o.on && o.on(id);
      const nm = o.letters ? letterOf(id) : P[id].name;
      const aria = o.letters ? `Part ${nm}` : cap(P[id].name);
      shapes += `<g class="rptap${on ? ' on' : ''}" data-p="${id}">${g.draw}${id === 'urethra' ? URETHRA_LINE : ''}${g.hit}</g>`;
      let [lx, ly, la] = g.lab;
      if (o.letters) { // a letter sits at the start of its leader, not where the longer name began
        const [x0, y0] = g.lead.slice(1).split(/[A-Z]/)[0].split(' ').map(Number);
        if (la === 'start') { lx = x0 - 5; la = 'end'; } else { lx = x0 + 5; la = 'start'; }
        ly = y0 + 4.5;
      }
      labels += `<g class="rptap${on ? ' on' : ''}" data-p="${id}"${o.tabbable ? ` tabindex="0" role="button" aria-label="${aria}" aria-pressed="${on ? 'true' : 'false'}"` : ''}>`
        + `<path class="rpleadu" d="${g.lead}"/><path class="rplead" d="${g.lead}"/><text class="rpname" x="${lx}" y="${ly}" text-anchor="${la}">${nm}</text></g>`;
    });
    let badges = '';
    (o.badges || []).forEach((id, i) => { const [bx, by] = D[id].badge; badges += `<circle class="rpbadge" cx="${bx}" cy="${by}" r="9"/><text class="rpbadget" x="${bx}" y="${by + 4}" text-anchor="middle">${i + 1}</text>`; });
    return shapes + labels + badges;
  }

  /* ---------- repsys: tap, find, or follow a path ---------- */
  S.widget('repsys', (host, cfg, ctx) => {
    const W = 340, H = 300, fixed = !!cfg.static, sys = cfg.sys === 'male' ? 'male' : 'female';
    const P = sys === 'male' ? M_PARTS : F_PARTS;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const mode = goal ? (goal.order ? 'order' : 'find') : 'look';
    const want = mode === 'order' ? goal.order : [];
    let path = cfg.at === 'end' && mode === 'order' ? want.slice() : [], pick = cfg.on || null, frozen = fixed, msg = '', bad = false;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, sys === 'male' ? 'The male reproductive system' : 'The female reproductive system');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed && mode === 'order') { btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button">Start again</button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (btns) btns.querySelector('button').addEventListener('click', () => { if (frozen) return; path = []; msg = ''; bad = false; paint(); ctx.changed(); });
    function tap(id) {
      if (frozen || !P[id] || cfg.letters) return;
      bad = false; msg = '';
      if (mode === 'order') {
        if (path.length >= want.length || path.includes(id)) return;
        const next = want[path.length];
        if (id === next) path.push(id);
        else { bad = true; msg = path.length ? `Not the ${P[id].name}. Where does ${goal.who || 'it'} go straight after the ${P[path[path.length - 1]].name}?` : (goal.start || 'Where does the path begin?'); }
      } else pick = id;
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (e) => { const g = e.target.closest('[data-p]'); if (g) tap(g.dataset.p); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('[data-p]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g.dataset.p); } });
    function paint() {
      const on = (id) => (mode === 'order' ? path.includes(id) : pick === id);
      svg.innerHTML = systemSVG({ sys, on, letters: !!cfg.letters, tabbable: !frozen && !cfg.letters, badges: mode === 'order' ? path : [] });
      // A wider tap area behind each name, measured once it is drawn, so a finger need not land on the letters.
      if (!frozen && !cfg.letters) svg.querySelectorAll('g[tabindex] text.rpname').forEach((t) => {
        let bb; try { bb = t.getBBox(); } catch (e) { return; }
        if (!bb.width) return;
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        r.setAttribute('class', 'rphitf'); r.setAttribute('x', r1(bb.x - 5)); r.setAttribute('y', r1(bb.y - 5)); r.setAttribute('width', r1(bb.width + 10)); r.setAttribute('height', r1(bb.height + 10));
        t.parentNode.insertBefore(r, t);
      });
      const base = sys === 'male' ? 'The male reproductive system, from the front: the testes in the scrotum, the sperm ducts, the prostate gland, the urethra and the penis, with the bladder.' : 'The female reproductive system, from the front: the two ovaries, the oviducts, the uterus, the cervix and the vagina.';
      svg.setAttribute('aria-label', cfg.letters ? `${base} The parts are lettered.` : mode === 'order' ? `${base} Parts tapped in order: ${path.length ? path.map((p) => P[p].name).join(', ') : 'none yet'}.` : `${base}${pick ? ` The ${P[pick].name} is chosen.` : ''}`);
      if (cfg.letters) read.innerHTML = rows([['Parts', 'lettered', true]]);
      else if (mode === 'order') read.innerHTML = rows([['Parts in order', `${path.length} of ${want.length}`], ['Last part', path.length ? P[path[path.length - 1]].name : 'none yet', true]]);
      else if (mode === 'find') read.innerHTML = rows([['Your choice', pick ? P[pick].name : 'none yet', true]]);
      else read.innerHTML = pick ? `<span>${cap(P[pick].name)}</span><b class="w" style="text-align:left;white-space:normal;font-weight:500">${P[pick].job}</b>` : rows([['Part', 'tap one', true]]);
      if (btns) btns.querySelector('button').disabled = frozen || !path.length;
      note.classList.toggle('bad', bad);
      note.textContent = cfg.letters ? '' : msg || (mode === 'order' ? (path.length === want.length ? (goal.done || 'Every part, in order.') : path.length ? 'Tap the next part.' : (goal.prompt || 'Tap the first part, then each part in turn.')) : mode === 'find' ? (pick ? `You chose the ${P[pick].name}.` : 'Tap a part.') : pick ? '' : 'Tap any part to read what it does.');
    }
    paint();
    return {
      ready: () => (mode === 'order' ? path.length === want.length : mode === 'find' ? !!pick : true),
      check() {
        if (mode === 'order') return path.length === want.length ? { ok: true } : { ok: false, msg: 'Tap every part, in order.' };
        if (mode === 'find') {
          if (!pick) return { ok: false, msg: 'Tap a part first.' };
          if (pick === goal.find) return { ok: true };
          return { ok: false, msg: (goal.wrong && goal.wrong[pick]) || `Not the ${P[pick].name}: ${P[pick].job.replace(/^./, (c) => c.toLowerCase())}` };
        }
        return { ok: true };
      },
      retry() { frozen = false; if (mode === 'find') pick = null; paint(); },
      reveal() { if (mode === 'order') path = want.slice(); else if (goal) pick = goal.find; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- journey: from egg and sperm to the lining of the uterus ---------- */
  const STEPS = [
    { key: 'ripen', name: 'An egg ripens', text: 'From puberty, about once a month, an egg ripens in one of the ovaries.' },
    { key: 'release', name: 'The egg is released', text: 'The ovary releases the egg into the funnel of the oviduct. The egg cannot swim: the oviduct moves it slowly along.' },
    { key: 'sperm', name: 'Sperm swim', text: 'During sexual intercourse, millions of sperm are released in the vagina. They swim through the cervix and the uterus into the oviducts; only a few hundred get that far.' },
    { key: 'fuse', name: 'Fertilisation', text: 'In the oviduct, one sperm enters the egg, and the nucleus of the sperm fuses with the nucleus of the egg. This is fertilisation: the fertilised egg is the first cell of a new individual.' },
    { key: 'divide', name: 'The fertilised egg divides', text: 'The fertilised egg divides into 2 cells, then 4, then 8 and more, as the oviduct moves it towards the uterus over a few days.' },
    { key: 'implant', name: 'Into the lining', text: 'The ball of cells sinks into the thick lining of the uterus. There it grows and develops into a baby, which is born about nine months later.' },
  ];
  S.JOURNEY = STEPS;
  const sperm = (x, y, deg) => `<g transform="translate(${x} ${y}) rotate(${deg})"><path class="rpspt" d="M0 3Q2 7 0 10Q-2 13 0 16"/><ellipse class="rpsph" cx="0" cy="0" rx="2" ry="3.2"/></g>`;
  const egg = (x, y, r) => `<circle class="rpegg" cx="${x}" cy="${y}" r="${r}"/><circle class="rpnuc" cx="${x}" cy="${y}" r="${r1(r * 0.36)}"/>`;
  const ball = (x, y, n) => {
    const pts = n === 2 ? [[-2.6, 0], [2.6, 0]] : n === 4 ? [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]] : [[-3.4, -3], [0, -3.6], [3.4, -3], [-3.6, 0.6], [0, 0.4], [3.6, 0.6], [-1.8, 3.6], [1.8, 3.6]];
    const r = n === 2 ? 3 : n === 4 ? 2.8 : 2.2;
    return pts.map(([a, b]) => `<circle class="rpegg" cx="${r1(x + a)}" cy="${r1(y + b)}" r="${r}"/>`).join('');
  };

  S.widget('journey', (host, cfg, ctx) => {
    const W = 340, H = 300, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let k = cfg.at === 'end' ? STEPS.length - 1 : Math.max(0, STEPS.findIndex((s) => s.key === cfg.step)), frozen = fixed;
    if (k < 0) k = 0;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'An egg and a sperm, followed to fertilisation');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button" data-go="-1">Back</button><button class="btn small" type="button" data-go="1">Next step</button>');
      w.appendChild(btns);
      btns.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (!b || frozen) return; k = Math.max(0, Math.min(STEPS.length - 1, k + +b.dataset.go)); paint(); ctx.changed(); });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    function paint() {
      const st = STEPS[k].key;
      let h = systemSVG({ sys: 'female', on: () => false, tabbable: false });
      if (st === 'ripen') h += `<circle class="rpfol" cx="96" cy="140" r="7"/>` + egg(96, 140, 4);
      if (st === 'release') h += egg(80, 120, 4.4);
      if (st === 'sperm' || st === 'fuse') {
        if (st === 'sperm') h += egg(88, 102, 4.4);
        const sp = st === 'sperm' ? [[170, 246, 0], [166, 228, 8], [172, 214, -6], [170, 190, 0], [164, 158, 14], [176, 140, -10], [150, 118, 40], [190, 116, -38], [124, 98, 62], [218, 98, -62]] : [[90, 101, -135], [93, 109, -100], [88, 95, -160]];
        h += sp.map(([x, y, d]) => sperm(x, y, d)).join('');
      }
      if (st === 'fuse') {
        h += egg(82, 108, 4.6);
        h += '<rect class="rpinset" x="6" y="6" width="102" height="66" rx="6"/>'
          + '<circle class="rpegg" cx="44" cy="38" r="22"/><circle class="rpnuc" cx="36" cy="38" r="6.5"/><circle class="rpnuc2" cx="48" cy="36" r="4"/>'
          + '<path class="rpspt" d="M66 37Q72 33 78 38Q84 43 90 38"/>'
          + '<text class="rpsmall" x="57" y="68" text-anchor="middle">close up, not to scale</text>';
      }
      if (st === 'divide') h += ball(108, 90, 2) + ball(120, 92, 4) + ball(130, 98, 8);
      if (st === 'implant') h += ball(160, 108, 8);
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `The female reproductive system. Step ${k + 1} of ${STEPS.length}: ${STEPS[k].text}`);
      read.innerHTML = rows([['Step', `${k + 1} of ${STEPS.length}`], ['What happens', STEPS[k].name, true]]);
      if (btns) { btns.querySelector('[data-go="-1"]').disabled = frozen || k === 0; btns.querySelector('[data-go="1"]').disabled = frozen || k === STEPS.length - 1; }
      note.textContent = STEPS[k].text;
    }
    paint();
    return {
      ready: () => !goal || k === STEPS.length - 1,
      check() { return !goal || k === STEPS.length - 1 ? { ok: true } : { ok: false, msg: 'Follow every step to the end.' }; },
      retry() { frozen = false; paint(); },
      reveal() { k = STEPS.length - 1; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- cycle: 28 days of the menstrual cycle ---------- */
  // The lining's thickness, 1 to 6, not to scale: it breaks down over days 1 to 5, builds up again to day 14 and goes on
  // thickening to day 28. The egg ripens over days 1 to 13, is released on day 14 and lives about a day.
  const LEN = 28, MENS = 5, OVUL = 14, FERT = [11, 17];
  const thick = (d) => (d <= MENS ? 6 - (d - 1) * 1.2 : d <= OVUL ? 1.2 + (d - MENS) * (2.8 / 9) : 4 + (d - OVUL) * (2 / 14));
  const egg_ = (d) => (d < OVUL ? 'ripening in an ovary' : d === OVUL ? 'released into the oviduct' : d === OVUL + 1 ? 'in the oviduct' : 'none');
  const lining = (d) => (d <= MENS ? 'breaking down: menstruation' : d < OVUL ? 'building up again' : 'thick and ready');
  S.CYCLE = { LEN, MENS, OVUL, FERT, thick, egg: egg_, lining };

  S.widget('cycle', (host, cfg, ctx) => {
    const W = 340, H = 262, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let d = cfg.day || 1, frozen = fixed, seen = d, moved = false;
    const showF = !!cfg.fertile;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A menstrual cycle of 28 days');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let sd = null;
    if (!fixed) sd = stepper(w, { label: 'Day of the cycle', fmt: (v) => `day ${v}`, min: 1, max: LEN, step: 1, value: d, minus: 'One day earlier', plus: 'One day later', onChange: (v) => { d = v; seen = Math.max(seen, v); moved = true; paint(); ctx.changed(); } });
    const note = el('div', 'nw-note'); w.appendChild(note);
    const cx = 74, cy = 100, R = 54;
    const ang = (day) => -Math.PI / 2 + ((day - 1) / LEN) * 2 * Math.PI; // day 1 at the top, going clockwise
    const pt = (day, r) => [r1(cx + r * Math.cos(ang(day))), r1(cy + r * Math.sin(ang(day)))];
    const arc = (a, b, r) => { const [x1, y1] = pt(a - 0.5, r), [x2, y2] = pt(b + 0.5, r); const big = (b - a + 1) / LEN > 0.5 ? 1 : 0; return `M${x1} ${y1}A${r} ${r} 0 ${big} 1 ${x2} ${y2}`; };
    const gx = (day) => r1(30 + ((day - 1) / (LEN - 1)) * 290), gy = (t) => r1(232 - t * 6.4);
    function paint() {
      let h = `<circle class="rpdial" cx="${cx}" cy="${cy}" r="${R}"/><path class="rpdialm" d="${arc(1, MENS, R)}"/>`;
      if (showF) h += `<path class="rpdialf" d="${arc(FERT[0], FERT[1], R)}"/>`;
      for (let i = 1; i <= LEN; i++) { const [a, b] = pt(i - 0.5, R - 5), [c, e] = pt(i - 0.5, R + 5); h += `<line class="rptick" x1="${a}" y1="${b}" x2="${c}" y2="${e}"/>`; }
      [1, 7, 14, 21].forEach((i) => { const [x, y] = pt(i, R + 15); h += `<text x="${x}" y="${r1(y + 4)}" text-anchor="middle">${i}</text>`; });
      const [ex, ey] = pt(OVUL, R); h += egg(ex, ey, 3.6);
      const [hx, hy] = pt(d, R); h += `<circle class="rpnowd" cx="${hx}" cy="${hy}" r="7.5"/>`;
      if (d === OVUL) h += egg(ex, ey, 3.6);
      h += `<text class="rpsmall" x="${cx}" y="${cy - 12}" text-anchor="middle">day</text><text class="rpday" x="${cx}" y="${cy + 14}" text-anchor="middle">${d}</text>`;
      // the uterus and one ovary, on day d
      const t = thick(d), s = 1 - 0.085 * t;
      const cav = (x, y) => `${r1(222 + (x - 222) * s)} ${r1(84 + (y - 84) * s)}`;
      h += '<path class="rporg" d="M180 52Q180 42 190 42H254Q264 42 264 52Q264 104 236 140H208Q180 104 180 52Z"/><path class="rporg" d="M208 140H236L234 158H210Z"/>';
      h += '<path class="rpin" d="M188 54H256Q252 98 226 130H218Q192 98 188 54Z"/>';
      h += `<path class="rpcav" d="M${cav(188, 54)}L${cav(256, 54)}Q${cav(252, 98)} ${cav(226, 130)}L${cav(218, 130)}Q${cav(192, 98)} ${cav(188, 54)}Z"/>`;
      h += '<path class="rptube" d="M262 56Q288 38 302 52Q308 60 306 70"/><path class="rpfun" d="M298 78Q306 64 316 76"/><ellipse class="rporg2" cx="312" cy="96" rx="14" ry="10"/>';
      if (d < OVUL) h += `<circle class="rpfol" cx="312" cy="96" r="${r1(2.5 + d * 0.45)}"/>` + egg(312, 96, 2.6);
      if (d === OVUL) h += egg(304, 72, 3.4);
      if (d === OVUL + 1) h += egg(292, 46, 3.4);
      if (d <= MENS) h += [[219, 166], [226, 174], [221, 184]].slice(0, 4 - Math.ceil(d / 2)).map(([x, y]) => `<circle class="rpblood" cx="${x}" cy="${y}" r="2.6"/>`).join('');
      h += '<text class="rpsmall" x="222" y="34" text-anchor="middle">uterus</text><text class="rpsmall" x="312" y="122" text-anchor="middle">ovary</text>';
      // the lining across the cycle
      h += `<rect class="rpband" x="${gx(1) - 5}" y="${gy(6.4)}" width="${r1(gx(MENS) - gx(1) + 10)}" height="${r1(gy(0) - gy(6.4))}"/>`;
      if (showF) h += `<rect class="rpbandf" x="${gx(FERT[0]) - 5}" y="${gy(6.4)}" width="${r1(gx(FERT[1]) - gx(FERT[0]) + 10)}" height="${r1(gy(0) - gy(6.4))}"/>`;
      h += `<line class="rpaxis" x1="24" y1="${gy(0)}" x2="326" y2="${gy(0)}"/>`;
      [1, 7, 14, 21, 28].forEach((i) => { h += `<line class="rpaxis" x1="${gx(i)}" y1="${gy(0)}" x2="${gx(i)}" y2="${gy(0) + 4}"/><text x="${gx(i)}" y="${gy(0) + 17}" text-anchor="middle">${i === 1 ? 'day 1' : i}</text>`; });
      let pts = ''; for (let i = 1; i <= LEN; i += 0.5) pts += `${i === 1 ? 'M' : 'L'}${gx(i)} ${gy(thick(i))}`;
      h += `<path class="rpcurve" d="${pts}"/>`;
      h += `<line class="rpnow" x1="${gx(d)}" y1="${gy(6.4)}" x2="${gx(d)}" y2="${gy(0)}"/><circle class="rpnowd" cx="${gx(d)}" cy="${gy(t)}" r="4"/>`;
      h += `<text class="rpsmall" x="${gx(1) - 6}" y="${r1(gy(6.4) - 4)}">lining of the uterus</text><text class="rpsmall" x="326" y="${r1(gy(6.4) - 4)}" text-anchor="end">not to scale</text>`;
      if (showF) h += `<text class="rpsmall" x="${gx(14)}" y="${r1(gy(6.4) - 4)}" text-anchor="middle">fertile</text>`;
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `A menstrual cycle of 28 days. Day ${d}. Egg: ${egg_(d)}. Lining of the uterus: ${lining(d)}.${showF ? ' Days 11 to 17 are marked as the fertile period.' : ''}`);
      read.innerHTML = rows([['Day', `${d} of ${LEN}`], ['Egg', egg_(d), true], ['Lining of the uterus', lining(d), true]]);
      let m = '';
      if (goal && goal.reach && seen < goal.reach) m = `Step on through the days, to day ${goal.reach}.`;
      else if (d <= MENS) m = 'The thick lining breaks down and leaves the body through the vagina, with a little blood.';
      else if (d < OVUL) m = 'The lining builds up again while an egg ripens.';
      else if (d === OVUL) m = 'An ovary releases an egg. It lives for about a day.';
      else if (d === OVUL + 1) m = 'The egg moves along the oviduct. If no sperm meets it, it dies.';
      else m = 'No egg now. If none was fertilised, the lining will break down on day 1 of the next cycle.';
      note.textContent = m;
    }
    paint();
    return {
      ready: () => (!goal ? true : goal.reach ? seen >= goal.reach : moved || cfg.day !== undefined),
      check() {
        if (!goal) return { ok: true };
        if (goal.reach) return seen >= goal.reach ? { ok: true } : { ok: false, msg: `Step on to day ${goal.reach}.` };
        const [a, b] = goal.days;
        if (d >= a && d <= b) return { ok: true };
        return { ok: false, msg: (goal.wrong && goal.wrong(d)) || `On day ${d}, the egg is ${egg_(d)} and the lining is ${lining(d)}.` };
      },
      retry() { frozen = false; if (sd) sd.lock(false); paint(); },
      reveal() { if (goal && goal.days) d = goal.days[0] === goal.days[1] ? goal.days[0] : Math.round((goal.days[0] + goal.days[1]) / 2); if (goal && goal.reach) { d = goal.reach; seen = goal.reach; } if (sd) sd.set(d); paint(); },
      lock(on) { frozen = on || fixed; if (sd) sd.lock(frozen); paint(); },
      destroy() {},
    };
  });

  /* ---------- deal: one card from each pair, a new combination each time ---------- */
  // A model of heredity: each parent has four pairs of cards (a shape for each pair; solid or hollow), in the
  // mother's colour or the father's. An egg takes one card from each of the mother's pairs, a sperm one from each
  // of the father's, and the child has four pairs again, half from each parent.
  const SHAPE = ['circle', 'square', 'triangle', 'diamond'];
  const MUM = '#b0506a', DAD = '#3d6f8e';
  const shapeSVG = (k, x, y, s, col, solid) => {
    const st = `fill="${solid ? col : 'none'}" stroke="${col}" stroke-width="${s > 6 ? 2.2 : 1.6}" stroke-linejoin="round"`;
    if (k === 0) return `<circle cx="${x}" cy="${y}" r="${s}" ${st}/>`;
    if (k === 1) return `<rect x="${r1(x - s * 0.88)}" y="${r1(y - s * 0.88)}" width="${r1(s * 1.76)}" height="${r1(s * 1.76)}" rx="1.5" ${st}/>`;
    if (k === 2) return `<path d="M${x} ${r1(y - s)}L${r1(x + s * 1.05)} ${r1(y + s * 0.8)}H${r1(x - s * 1.05)}Z" ${st}/>`;
    return `<path d="M${x} ${r1(y - s * 1.1)}L${r1(x + s)} ${y}L${x} ${r1(y + s * 1.1)}L${r1(x - s)} ${y}Z" ${st}/>`;
  };
  const cardName = (k, i) => `${SHAPE[k]}, ${i ? 'hollow' : 'solid'}`;
  const sameKid = (a, b) => a.e.every((v, k) => v === b.e[k]) && a.s.every((v, k) => v === b.s[k]);
  const PRESET = [{ e: [0, 1, 1, 0], s: [1, 0, 0, 1] }, { e: [1, 1, 0, 0], s: [0, 1, 1, 0] }];
  S.widget('deal', (host, cfg, ctx) => {
    const W = 340, H = 300, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let egg = [null, null, null, null], sperm = [null, null, null, null], kids = cfg.at === 'end' ? PRESET.map((x) => ({ e: x.e.slice(), s: x.s.slice() })) : [], frozen = fixed, msg = '', bad = false;
    let seed = (cfg.seed || 7) >>> 0;
    const rnd = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A mother and a father each give one card from each pair');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let btns = null;
    if (!fixed) {
      btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button" data-a="deal">Choose for me</button><button class="btn small" type="button" data-a="fert">Fertilise</button><button class="btn quiet small" type="button" data-a="clear">Start again</button>');
      w.appendChild(btns);
      btns.addEventListener('click', (e) => {
        const b = e.target.closest('[data-a]'); if (!b || frozen) return;
        msg = ''; bad = false;
        if (b.dataset.a === 'deal') { for (let k = 0; k < 4; k++) { if (egg[k] === null) egg[k] = rnd() < 0.5 ? 0 : 1; if (sperm[k] === null) sperm[k] = rnd() < 0.5 ? 0 : 1; } }
        else if (b.dataset.a === 'fert') { if (!full()) return; kids.push({ e: egg.slice(), s: sperm.slice() }); egg = [null, null, null, null]; sperm = [null, null, null, null]; }
        else { kids = []; egg = [null, null, null, null]; sperm = [null, null, null, null]; }
        paint(); ctx.changed();
      });
    }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const full = () => egg.every((v) => v !== null) && sperm.every((v) => v !== null);
    const chosen = () => egg.filter((v) => v !== null).length + sperm.filter((v) => v !== null).length;
    const differ = () => kids.some((a, i) => kids.some((b, j) => j > i && !sameKid(a, b)));
    function pick(who, k, i) {
      if (frozen) return;
      msg = ''; bad = false;
      (who === 'm' ? egg : sperm)[k] = i;
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (e) => { const g = e.target.closest('[data-who]'); if (g) pick(g.dataset.who, +g.dataset.k, +g.dataset.i); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('[data-who]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g.dataset.who, +g.dataset.k, +g.dataset.i); } });
    function card(who, k, i, x, y) {
      const ch = (who === 'm' ? egg : sperm)[k];
      const on = ch === i, off = ch !== null && ch !== i;
      const tab = !frozen ? ` tabindex="0" role="button" aria-label="The ${who === 'm' ? 'mother' : 'father'}’s ${cardName(k, i)} card" aria-pressed="${on ? 'true' : 'false'}"` : '';
      return `<g class="rpcard${on ? ' on' : ''}${off ? ' off' : ''}" data-who="${who}" data-k="${k}" data-i="${i}"${tab}><rect class="rpcardr" x="${x}" y="${y}" width="38" height="30" rx="5"/>${shapeSVG(k, x + 19, y + 15, 8, who === 'm' ? MUM : DAD, i === 0)}</g>`;
    }
    function paint() {
      let h = `<text class="rpname" x="64" y="20" text-anchor="middle">mother</text><text class="rpname" x="276" y="20" text-anchor="middle">father</text>`;
      for (let k = 0; k < 4; k++) {
        const y = 30 + k * 38;
        h += card('m', k, 0, 24, y) + card('m', k, 1, 66, y) + card('d', k, 0, 236, y) + card('d', k, 1, 278, y);
      }
      // the egg and the sperm in the middle, holding the cards chosen so far
      h += '<circle class="rpegg" cx="170" cy="66" r="34"/>';
      const mini = [[-12, -11], [12, -11], [-12, 11], [12, 11]];
      egg.forEach((v, k) => { if (v !== null) h += shapeSVG(k, 170 + mini[k][0], 66 + mini[k][1], 6, MUM, v === 0); });
      h += '<text class="rpsmall" x="170" y="114" text-anchor="middle">egg</text>';
      h += '<path class="rpspt" d="M190 146Q196 140 202 146Q208 152 214 146Q220 140 226 146"/><ellipse class="rpsph2" cx="160" cy="146" rx="30" ry="22"/>';
      sperm.forEach((v, k) => { if (v !== null) h += shapeSVG(k, 160 + mini[k][0], 146 + mini[k][1] * 0.8, 5.5, DAD, v === 0); });
      h += '<text class="rpsmall" x="160" y="182" text-anchor="middle">sperm</text>';
      h += '<line class="rprule" x1="10" y1="192" x2="330" y2="192"/>';
      const show = kids.slice(-2), base = kids.length - show.length;
      if (!show.length) h += '<text class="rpsmall" x="170" y="232" text-anchor="middle">No child yet: fertilise an egg with a sperm.</text>';
      show.forEach((kid, r) => {
        const cy = 220 + r * 46;
        h += `<text class="rpname" x="14" y="${cy + 4}">child ${base + r + 1}</text>`;
        for (let k = 0; k < 4; k++) {
          const cx = 104 + k * 62;
          h += `<rect class="rppair" x="${cx - 26}" y="${cy - 17}" width="52" height="34" rx="6"/>` + shapeSVG(k, cx - 12, cy, 7.5, MUM, kid.e[k] === 0) + shapeSVG(k, cx + 12, cy, 7.5, DAD, kid.s[k] === 0);
        }
      });
      svg.innerHTML = h;
      const desc = (arr) => arr.map((v, k) => (v === null ? null : cardName(k, v))).filter(Boolean).join('; ') || 'nothing yet';
      svg.setAttribute('aria-label', `A model of heredity. The mother and the father each have four pairs of cards: a circle, a square, a triangle and a diamond, each solid or hollow. The egg holds ${desc(egg)}. The sperm holds ${desc(sperm)}. ${kids.length ? kids.map((x, i) => `Child ${i + 1} has from the mother ${desc(x.e)}, and from the father ${desc(x.s)}.`).join(' ') : 'No child yet.'}`);
      const cnt = (a) => a.filter((v) => v !== null).length;
      read.innerHTML = rows([...(fixed ? [] : [['Egg', `${cnt(egg)} of 4 cards`], ['Sperm', `${cnt(sperm)} of 4 cards`]]), ['Children', kids.length ? `${kids.length}${kids.length > 1 ? (differ() ? (kids.every((a, i) => kids.every((b, j) => j <= i || !sameKid(a, b))) ? ', every one different' : ', some alike') : ', all alike') : ''}` : 'none yet', true]]);
      if (btns) {
        btns.querySelector('[data-a="deal"]').disabled = frozen || full();
        btns.querySelector('[data-a="fert"]').disabled = frozen || !full();
        btns.querySelector('[data-a="clear"]').disabled = frozen || (!kids.length && !chosen());
      }
      note.classList.toggle('bad', bad);
      const last = kids[kids.length - 1];
      note.textContent = msg || (fixed ? '' : full() ? 'An egg and a sperm, each with one card from every pair. Fertilise them.'
        : chosen() ? `Choose one card from every pair: ${8 - chosen()} still to choose.`
          : !kids.length ? 'Tap one card from each of the mother’s pairs to make an egg, and one from each of the father’s pairs to make a sperm.'
            : kids.length > 1 && sameKid(last, kids[kids.length - 2]) ? `Child ${kids.length} has exactly the cards of child ${kids.length - 1}. Choose differently for the next.`
              : `Child ${kids.length} has four pairs again: one card of each pair from the mother, one from the father. Make another.`);
    }
    paint();
    return {
      ready: () => (!goal ? true : kids.length >= 2),
      check() {
        if (!goal) return { ok: true };
        if (kids.length < 2) return { ok: false, msg: 'Make at least two children.' };
        return differ() ? { ok: true } : { ok: false, msg: 'Every child so far has exactly the same cards. Choose a different card from at least one pair, and make another.' };
      },
      retry() { frozen = false; paint(); },
      reveal() { kids = PRESET.map((x) => ({ e: x.e.slice(), s: x.s.slice() })); egg = [null, null, null, null]; sperm = [null, null, null, null]; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });
})();
