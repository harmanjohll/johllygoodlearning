/* =========================================================
   Secondary Studio test bench: LINK
   Chemistry, reacting amounts. One reaction in three linked
   views: particles, the equation, and amounts (mol and g).
   Stage 1 balances the equation; stage 2 reacts chosen
   amounts and finds the limiting reactant.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;

  /* ---------- chemistry data ---------- */
  const AR = { H: 1, C: 12, O: 16, Mg: 24, Cl: 35.5, Fe: 56 };
  const EL_NAME = { H: 'hydrogen', C: 'carbon', O: 'oxygen', Mg: 'magnesium', Cl: 'chlorine', Fe: 'iron' };
  /* atom radii and molecule geometry, in px at unit scale */
  const RAD = { H: 5.5, C: 7.8, O: 8, Cl: 9.5, Mg: 10.5, Fe: 10.5 };
  const GEOM = {
    H2: [['H', -5, 0], ['H', 5, 0]],
    O2: [['O', -7, 0], ['O', 7, 0]],
    H2O: [['H', -8.5, 6], ['H', 8.5, 6], ['O', 0, 0]],
    HCl: [['H', -7.5, 0], ['Cl', 5.5, 0]],
    Mg: [['Mg', 0, 0]],
    MgCl2: [['Cl', -21.5, 0], ['Mg', 0, 0], ['Cl', 21.5, 0]],
    CH4: [['H', -7.5, -6], ['H', 7.5, -6], ['H', -7.5, 6], ['H', 7.5, 6], ['C', 0, 0]],
    CO2: [['O', -12.5, 0], ['O', 12.5, 0], ['C', 0, 0]],
    CO: [['C', -6, 0], ['O', 6.5, 0]],
    Fe: [['Fe', 0, 0]],
    Fe2O3: [['Fe', -11, -9], ['Fe', 11, -9], ['O', -22, 9], ['O', 0, 9], ['O', 22, 9]],
  };
  const RX = [
    {
      id: 'water', label: 'Hydrogen and oxygen', title: 'Hydrogen burns in oxygen to form water.',
      r: [{ f: 'H2', st: 'g', g: true }, { f: 'O2', st: 'g', g: true }],
      p: [{ f: 'H2O', st: 'l' }], c: [2, 1, 2], amt: [3, 2],
    },
    {
      id: 'mg', label: 'Magnesium and acid', title: 'Magnesium reacts with dilute hydrochloric acid.',
      r: [{ f: 'Mg', st: 's', g: true }, { f: 'HCl', st: 'aq', g: false }],
      p: [{ f: 'MgCl2', st: 'aq' }, { f: 'H2', st: 'g' }], c: [1, 2, 1, 1], amt: [1.5, 2],
      note: 'Magnesium is a metal and magnesium chloride is ionic, so both are drawn as formula units; the real substances are giant lattices, and in solution HCl and MgCl₂ exist as ions.',
    },
    {
      id: 'methane', label: 'Methane burning', title: 'Methane burns completely in oxygen.',
      r: [{ f: 'CH4', st: 'g', g: true }, { f: 'O2', st: 'g', g: true }],
      p: [{ f: 'CO2', st: 'g' }, { f: 'H2O', st: 'l' }], c: [1, 2, 1, 2], amt: [1.5, 2],
    },
    {
      id: 'iron', label: 'Iron from its ore', title: 'Carbon monoxide reduces iron(III) oxide in the blast furnace.',
      r: [{ f: 'Fe2O3', st: 's', g: true }, { f: 'CO', st: 'g', g: true }],
      p: [{ f: 'Fe', st: 'l' }, { f: 'CO2', st: 'g' }], c: [1, 3, 2, 3], amt: [1.5, 3],
      note: 'Iron(III) oxide is ionic and iron is a metal, so both are drawn as formula units rather than molecules; the real substances are giant lattices.',
    },
  ];
  const byId = (id) => RX.find((x) => x.id === id) || RX[0];
  const CAP = 12;
  const MAXC = 6;

  /* ---------- formula helpers ---------- */
  const SUBS = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  function parse(f) { const out = []; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, el, n) => { out.push([el, n ? +n : 1]); return ''; }); return out; }
  function atomsOf(f) { const a = {}; parse(f).forEach(([el, n]) => { a[el] = (a[el] || 0) + n; }); return a; }
  function mr(f) { return parse(f).reduce((s, [el, n]) => s + AR[el] * n, 0); }
  function mrWork(f) { const p = parse(f); const terms = p.map(([el, n]) => (n > 1 ? `${n}(${fmt(AR[el])})` : fmt(AR[el]))); return p.length === 1 && p[0][1] === 1 ? `${fmt(mr(f))}` : `${terms.join(' + ')} = ${fmt(mr(f))}`; }
  const fh = (f) => parse(f).map(([el, n]) => el + (n > 1 ? `<sub>${n}</sub>` : '')).join('');
  const fu = (f) => parse(f).map(([el, n]) => el + (n > 1 ? String(n).split('').map((d) => SUBS[d]).join('') : '')).join('');
  const fs = (s) => `<span class="lk-fm">${fh(s.f)}</span>`;
  let roundedFlag = false;
  function fmt(x) {
    if (!isFinite(x)) return '0';
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    if (Math.abs(x * 10 - Math.round(x * 10)) < 1e-9) return x.toFixed(1);
    if (Math.abs(x * 100 - Math.round(x * 100)) < 1e-9) return x.toFixed(2);
    roundedFlag = true;
    return String(Number(x.toPrecision(3)));
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const species = (rx) => rx.r.concat(rx.p);
  function elementsOf(rx) { const seen = []; species(rx).forEach((s) => parse(s.f).forEach(([el]) => { if (!seen.includes(el)) seen.push(el); })); return seen; }
  function tally(rx, coef) {
    return elementsOf(rx).map((el) => {
      let L = 0, R = 0;
      rx.r.forEach((s, i) => { L += (atomsOf(s.f)[el] || 0) * coef[i]; });
      rx.p.forEach((s, j) => { R += (atomsOf(s.f)[el] || 0) * coef[rx.r.length + j]; });
      return { el, L, R };
    });
  }
  function eqText(rx, coef, uni) {
    const t = (s, c) => `${c > 1 ? c : ''}${uni ? fu(s.f) : s.f}(${s.st})`;
    return rx.r.map((s, i) => t(s, coef[i])).join(' + ') + ' → ' + rx.p.map((s, j) => t(s, coef[rx.r.length + j])).join(' + ');
  }

  /* ---------- the exact chemistry of stage 2 ---------- */
  function react(rx, amt) {
    const n = amt.slice();
    const E0 = n[0] / rx.c[0], E1 = n[1] / rx.c[1];
    const E = Math.min(E0, E1);
    const lim = Math.abs(E0 - E1) < 1e-9 ? -1 : E0 < E1 ? 0 : 1;
    const used = [rx.c[0] * E, rx.c[1] * E];
    const excess = n.map((v, i) => { const x = v - used[i]; return Math.abs(x) < 1e-9 ? 0 : x; });
    const prod = rx.p.map((_, j) => rx.c[2 + j] * E);
    const mIn = n.map((v, i) => v * mr(rx.r[i].f));
    const mProd = prod.map((v, j) => v * mr(rx.p[j].f));
    const mEx = excess.map((v, i) => v * mr(rx.r[i].f));
    return { n, E, lim, used, excess, prod, mIn, mProd, mEx };
  }
  /* How many moles each drawn particle stands for, chosen so the picture is exact where it can be. */
  function drawPlan(rx, ch) {
    const isInt = (v) => Math.abs(v - Math.round(v)) < 1e-6;
    const K = [1, 0.5, 0.25, 1 / 6, 1 / 12];
    for (const k of K) {
      const rc = ch.n.map((v) => v / k);
      const ev = ch.E / k;
      if (rc.every(isInt) && isInt(ev)) {
        const e = Math.round(ev);
        const pc = rx.p.map((_, j) => rx.c[2 + j] * e);
        const r = rc.map(Math.round);
        if (Math.max(...r, ...pc) <= CAP) return { k, rc: r, ev: e, pc, approx: false };
        break;
      }
    }
    for (const k of [0.5, 1, 2]) {
      const e = Math.max(1, Math.round(ch.E / k));
      const rc = rx.r.map((_, i) => {
        const need = rx.c[i] * e;
        if (ch.lim === i || ch.lim === -1) return need;
        return Math.max(need + (ch.excess[i] > 1e-9 ? 1 : 0), Math.round(ch.n[i] / k));
      });
      const pc = rx.p.map((_, j) => rx.c[2 + j] * e);
      if (Math.max(...rc, ...pc) <= CAP) return { k, rc, ev: e, pc, approx: true };
    }
    return { k: 2, rc: rx.r.map((_, i) => rx.c[i]), ev: 1, pc: rx.p.map((_, j) => rx.c[2 + j]), approx: true };
  }
  const K_WORD = (k) => (k === 1 ? '1 mol' : k === 0.5 ? '0.5 mol' : k === 0.25 ? '0.25 mol' : k === 2 ? '2 mol' : Math.abs(k - 1 / 6) < 1e-9 ? 'one sixth of a mole' : 'one twelfth of a mole');

  /* ---------- particle drawing ---------- */
  const EXT = {};
  Object.keys(GEOM).forEach((f) => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    GEOM[f].forEach(([el, x, y]) => { const r = RAD[el]; x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); });
    EXT[f] = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  });
  function molMarkup(f, s) {
    const e = EXT[f];
    return GEOM[f].map(([el, x, y]) => {
      const r = RAD[el];
      const tx = r * s >= 6.5 ? `<text x="${x - e.cx}" y="${y - e.cy}" font-size="${Math.max(7, r * 1.05)}">${el}</text>` : '';
      return `<g class="at at-${el}"><circle cx="${x - e.cx}" cy="${y - e.cy}" r="${r}"/>${tx}</g>`;
    }).join('');
  }
  const GX = 6, GY = 8, LH = 18, BG = 8;
  function blockLayout(items, x0, x1, s) {
    const out = [], labels = [], width = x1 - x0;
    let y = 0;
    items.forEach((it, si) => {
      const e = EXT[it.f];
      const cw = e.w * s + GX, ch = e.h * s + GY;
      const cols = Math.max(1, Math.floor((width + GX) / cw));
      labels.push({ x: x0 + width / 2, y: y + LH - 5, si });
      y += LH;
      const rows = Math.ceil(it.n / cols);
      for (let i = 0; i < it.n; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        const inRow = Math.min(cols, it.n - r * cols);
        const rowW = inRow * cw - GX;
        out.push({ si, i, f: it.f, x: x0 + (width - rowW) / 2 + c * cw + (e.w * s) / 2, y: y + r * ch + (e.h * s) / 2 });
      }
      y += Math.max(rows, it.n ? 1 : 0) * ch + BG;
    });
    return { out, labels, h: Math.max(0, y - BG) };
  }
  function fitScale(groups, avail) {
    for (let s = 2.6; s >= 0.3; s -= 0.05) {
      const ok = groups.every((g) => g.items.every((it) => EXT[it.f].w * s <= g.x1 - g.x0) && blockLayout(g.items, g.x0, g.x1, s).h <= avail);
      if (ok) return s;
    }
    return 0.3;
  }

  /* ---------- offline Coach ---------- */
  function offlineProbe(rx, st, ch) {
    const coef = st.coef[rx.id];
    if (st.stage === 1) {
      const t = tally(rx, coef);
      const bad = t.find((x) => x.L !== x.R);
      if (bad) return `You have ${bad.L} ${EL_NAME[bad.el]} atoms on the left and ${bad.R} on the right. Atoms are neither created nor destroyed in a reaction, so which coefficient could you change to make these two numbers match?`;
      const g = coef.reduce(gcd);
      if (g > 1) return `Your equation balances, but every number in it can be divided by ${g}. Both versions describe the same ratio of particles, so why do chemists write the smallest whole numbers?`;
      const m = rx.r.reduce((s, x, i) => s + coef[i] * mr(x.f), 0);
      return `Your two totals now match: ${fmt(m)} g of reactants and ${fmt(m)} g of products. In terms of what happens to the atoms themselves, why must the total mass stay the same?`;
    }
    const [A, Bs] = rx.r;
    const ratio = `${rx.c[0]} : ${rx.c[1]}`;
    if (!st.reacted) return `Before you react it: the equation says ${fu(A.f)} and ${fu(Bs.f)} react in the ratio ${ratio}. Which reactant do you expect to run out first, and which numbers tell you?`;
    if (st.pred !== null && st.pred !== ch.lim) {
      if (ch.lim === -1) return `You expected one reactant to be left over, but both ran out together. Compare ${fmt(ch.n[0])} : ${fmt(ch.n[1])} with the ratio in the equation, ${ratio}: what do you notice?`;
      const x = st.pred === -1 ? 1 - ch.lim : st.pred;
      const y = 1 - x;
      const need = ch.n[x] * rx.c[y] / rx.c[x];
      return `You expected ${st.pred === -1 ? 'both to run out together' : fu(rx.r[x].f) + ' to run out first'}, but ${fu(rx.r[ch.lim].f)} ran out first. To use all ${fmt(ch.n[x])} mol of ${fu(rx.r[x].f)}, how many moles of ${fu(rx.r[y].f)} would the equation need, given that you had only ${fmt(ch.n[y])} mol?`;
    }
    const P = {
      water: 'Two hydrogen molecules react with one oxygen molecule, yet 4 g of hydrogen reacts with 32 g of oxygen. The particle ratio is 2 : 1, but the mass ratio is 1 : 8; what is different about one hydrogen molecule and one oxygen molecule that explains this?',
      mg: 'One magnesium atom reacts with two HCl particles, yet 24 g of magnesium reacts with 73 g of hydrogen chloride. Why is that mass not simply double the 24 g of magnesium?',
      methane: 'Each methane molecule needs two oxygen molecules, yet 16 g of methane needs 64 g of oxygen, four times its own mass. Where does the extra factor of two come from?',
      iron: 'Each Fe₂O₃ unit needs three CO molecules, yet 160 g of iron(III) oxide needs only 84 g of carbon monoxide. What does that tell you about the mass of one Fe₂O₃ unit compared with one CO molecule?',
    };
    return P[rx.id];
  }
  function offlineReply(rx, st) {
    if (st.stage === 1) return 'Look at the tally under the equation. Find an element that is still unequal, change the coefficient in front of a substance that contains it, then recount every element: which one moved?';
    const [A, Bs] = rx.r;
    return `Check it with the particles. One ${fu(A.f)} has a relative mass of ${fmt(mr(A.f))} and one ${fu(Bs.f)} has ${fmt(mr(Bs.f))}; multiply each by its number in the equation, ${rx.c[0]} and ${rx.c[1]}. What two masses do you get, and what is their ratio?`;
  }

  /* ---------- mount ---------- */
  B.register({
    id: 'link',
    mount(root) {
      const store = B.store.mode('link');
      const st = {
        rx: store.get('rx', 'water'),
        stage: 1,
        coef: store.get('coef', {}),
        bal: store.get('bal', {}),
        amt: store.get('amt', {}),
        unit: store.get('unit', 'mol'),
        pred: null,
        reacted: false,
        turns: [],
      };
      RX.forEach((r) => {
        if (!Array.isArray(st.coef[r.id]) || st.coef[r.id].length !== r.c.length) st.coef[r.id] = r.c.map(() => 1);
        if (!Array.isArray(st.amt[r.id]) || st.amt[r.id].length !== 2) st.amt[r.id] = r.amt.slice();
      });
      if (st.bal[st.rx]) st.stage = store.get('stage', 1) === 2 ? 2 : 1;

      root.innerHTML = `${B.modeHead({ kicker: B.META.link.topic, title: 'One reaction, three views', lede: 'Change the numbers in front of each formula, never the small numbers inside it, and watch all three views move together.' })}
        <div class="lk-bar">
          <div class="seg lk-rx" role="group" aria-label="Reaction">${RX.map((r) => `<button type="button" data-rx="${r.id}">${B.esc(r.label)}</button>`).join('')}</div>
          <div class="seg lk-stage" role="group" aria-label="Stage">
            <button type="button" data-stage="1">Balance</button>
            <button type="button" data-stage="2">React</button>
          </div>
        </div>
        <p class="lk-title small" aria-live="polite"></p>
        <div class="lk-grid">
          <section class="sheet lk-pane lk-part" aria-label="Particles">
            <header><h3>Particles</h3><span class="small">what the atoms do</span></header>
            <div class="lk-fig"><svg role="img" aria-label=""></svg></div>
            <div class="lk-legend small"></div>
            <p class="lk-note small"></p>
          </section>
          <section class="sheet lk-pane lk-eq" aria-label="Equation">
            <header><h3>Equation</h3><span class="small">the symbols</span></header>
            <div class="lk-eqbody"></div>
          </section>
          <section class="sheet lk-pane lk-amt" aria-label="Amounts">
            <header><h3>Amounts</h3><span class="small">moles and masses</span></header>
            <div class="lk-amtbody"></div>
          </section>
        </div>
        <div class="lk-coachrow">
          <button type="button" class="btn lk-ask">Ask the Coach</button>
          <span class="small">One question at a time, on how the particles explain the masses.</span>
        </div>
        <div class="lk-dialogue">
          <div class="lk-log"></div>
          <div class="lk-coach" hidden></div>
          <form class="lk-reply" hidden>
            <label class="lab" for="lk-reply-in">Your answer</label>
            <div class="row"><input class="field" id="lk-reply-in" maxlength="200" autocomplete="off" placeholder="Answer in a sentence"><button class="btn subj" type="submit">Reply</button></div>
          </form>
        </div>`;

      const $ = (s) => root.querySelector(s);
      const svg = $('.lk-fig svg');
      const fig = $('.lk-fig');
      const eqBody = $('.lk-eqbody');
      const amtBody = $('.lk-amtbody');
      const coachEl = $('.lk-coach');
      const logEl = $('.lk-log');
      const replyForm = $('.lk-reply');
      const replyIn = $('#lk-reply-in');
      let raf = 0, alive = true, busy = false;
      const cur = () => byId(st.rx);
      const save = () => { store.set('rx', st.rx); store.set('coef', st.coef); store.set('bal', st.bal); store.set('amt', st.amt); store.set('unit', st.unit); store.set('stage', st.stage); };

      /* ----- selectors ----- */
      root.querySelectorAll('[data-rx]').forEach((b) => b.addEventListener('click', () => {
        if (st.rx === b.dataset.rx) return;
        st.rx = b.dataset.rx;
        st.stage = st.bal[st.rx] && st.stage === 2 ? 2 : 1;
        resetReaction(); resetCoach(); save(); renderAll();
      }));
      root.querySelectorAll('[data-stage]').forEach((b) => b.addEventListener('click', () => {
        const s = +b.dataset.stage;
        if (s === 2 && !st.bal[st.rx]) return;
        if (s === st.stage) return;
        st.stage = s; resetReaction(); resetCoach(); save(); renderAll();
      }));
      function syncBar() {
        root.querySelectorAll('[data-rx]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rx === st.rx)));
        root.querySelectorAll('[data-stage]').forEach((b) => {
          const s = +b.dataset.stage;
          b.setAttribute('aria-pressed', String(s === st.stage));
          if (s === 2) { b.disabled = !st.bal[st.rx]; b.title = st.bal[st.rx] ? '' : 'Balance the equation first'; }
        });
        $('.lk-title').textContent = cur().title;
      }

      /* ----- stage 1: the equation with steppers ----- */
      function renderEq1() {
        const rx = cur(), coef = st.coef[rx.id];
        const term = (s, i) => `<div class="lk-term">
            <div class="lk-tf"><span class="lk-coef mono ${coef[i] === 1 ? 'one' : ''}">${coef[i]}</span>${fs(s)}<span class="lk-st">(${s.st})</span></div>
            <div class="lk-step"><button type="button" class="btn small" data-d="-1" data-i="${i}" aria-label="Fewer ${s.f}">−</button><button type="button" class="btn small" data-d="1" data-i="${i}" aria-label="More ${s.f}">+</button></div>
          </div>`;
        const parts = [];
        rx.r.forEach((s, i) => { if (i) parts.push('<span class="lk-op">+</span>'); parts.push(term(s, i)); });
        parts.push('<span class="lk-op lk-arrow" aria-label="gives">→</span>');
        rx.p.forEach((s, j) => { if (j) parts.push('<span class="lk-op">+</span>'); parts.push(term(s, rx.r.length + j)); });
        eqBody.innerHTML = `<div class="lk-eqn">${parts.join('')}</div>
          <div class="lk-tally" role="table" aria-label="Atom tally"></div>
          <div class="lk-status" aria-live="polite"></div>`;
        eqBody.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => {
          const i = +b.dataset.i;
          coef[i] = B.clamp(coef[i] + +b.dataset.d, 1, MAXC);
          updateStage1(i);
        }));
        updateStage1();
      }
      function updateStage1(focusIdx) {
        const rx = cur(), coef = st.coef[rx.id];
        eqBody.querySelectorAll('.lk-coef').forEach((el, i) => { el.textContent = coef[i]; el.classList.toggle('one', coef[i] === 1); });
        eqBody.querySelectorAll('[data-d]').forEach((b) => { const i = +b.dataset.i; b.disabled = (+b.dataset.d < 0 && coef[i] <= 1) || (+b.dataset.d > 0 && coef[i] >= MAXC); });
        const t = tally(rx, coef);
        const allEq = t.every((x) => x.L === x.R);
        const g = coef.reduce(gcd);
        const done = allEq && g === 1;
        eqBody.querySelector('.lk-tally').innerHTML = `<div class="lk-trow head" role="row"><span role="columnheader">Atoms</span><span role="columnheader">Left</span><span></span><span role="columnheader">Right</span></div>` +
          t.map((x) => `<div class="lk-trow ${x.L === x.R ? 'eq' : ''}" role="row"><span role="cell" class="lk-chip"><i class="lk-dot at-${x.el}"></i>${EL_NAME[x.el]}</span><span role="cell" class="mono">${x.L}</span><span class="lk-rel" aria-label="${x.L === x.R ? 'equal' : 'not equal'}">${x.L === x.R ? '=' : '≠'}</span><span role="cell" class="mono">${x.R}</span></div>`).join('');
        const status = eqBody.querySelector('.lk-status');
        if (done) {
          const first = !st.bal[rx.id];
          st.bal[rx.id] = true;
          status.innerHTML = `<span class="stamp bal">Balanced</span><span class="small">Every atom is accounted for.</span><button type="button" class="btn subj lk-go">Next: react it</button>`;
          status.querySelector('.lk-go').addEventListener('click', () => { st.stage = 2; resetReaction(); resetCoach(); save(); renderAll(); });
          if (first) syncBar();
        } else if (allEq) {
          status.innerHTML = `<span class="small">It balances, but every number divides by ${g}. Write the smallest whole numbers.</span>`;
        } else {
          const bad = t.filter((x) => x.L !== x.R).map((x) => EL_NAME[x.el]);
          status.innerHTML = `<span class="small">Still unequal: ${bad.join(', ')}.</span>`;
        }
        save();
        drawStatic();
        renderAmt1();
        if (focusIdx != null) { const btns = eqBody.querySelectorAll(`[data-i="${focusIdx}"]`); const active = document.activeElement; if (active && active.disabled) (btns[0].disabled ? btns[1] : btns[0]).focus(); }
      }
      function renderAmt1() {
        const rx = cur(), coef = st.coef[rx.id];
        const row = (s, c) => `<tr><td>${fs(s)}</td><td class="n mono">${c}</td><td class="n mono">${fmt(mr(s.f))}</td><td class="n mono">${fmt(c * mr(s.f))}</td></tr>`;
        const mL = rx.r.reduce((a, s, i) => a + coef[i] * mr(s.f), 0);
        const mR = rx.p.reduce((a, s, j) => a + coef[rx.r.length + j] * mr(s.f), 0);
        const eq = Math.abs(mL - mR) < 1e-9;
        amtBody.innerHTML = `<p class="small">Read each number in front as moles.</p>
          <div class="lk-scroll"><table class="lk-tab">
            <thead><tr><th>Substance</th><th class="n">mol</th><th class="n">M<sub>r</sub></th><th class="n">mass / g</th></tr></thead>
            <tbody>${rx.r.map((s, i) => row(s, coef[i])).join('')}
              <tr class="tot"><td colspan="3">Reactants</td><td class="n mono">${fmt(mL)}</td></tr>
              ${rx.p.map((s, j) => row(s, coef[rx.r.length + j])).join('')}
              <tr class="tot"><td colspan="3">Products</td><td class="n mono">${fmt(mR)}</td></tr>
            </tbody></table></div>
          <p class="lk-verdict ${eq ? 'ok' : ''}">${eq ? `${fmt(mL)} g before, ${fmt(mR)} g after: equal, so mass is conserved.` : `${fmt(mL)} g before, ${fmt(mR)} g after: not equal, so atoms have appeared or vanished.`}</p>
          ${mrList(rx)}`;
      }
      function mrList(rx) {
        const seen = [];
        const items = species(rx).filter((s) => { if (seen.includes(s.f)) return false; seen.push(s.f); return true; })
          .map((s) => `<li>${fs(s)} <span class="q">${mrWork(s.f)}</span></li>`).join('');
        const ar = elementsOf(rx).map((el) => `${el} ${fmt(AR[el])}`).join(', ');
        return `<div class="lk-mr"><p class="small">Relative atomic masses: <span class="q">${ar}</span></p><ul>${items}</ul></div>`;
      }

      /* ----- stage 2: amounts, prediction, reaction ----- */
      function renderEq2() {
        const rx = cur();
        const anyG = rx.r.some((s) => s.g);
        eqBody.innerHTML = `<div class="lk-eqn static">${eqHtml(rx)}</div>
          <p class="small lk-ratio">Mole ratio ${species(rx).map((s) => fs(s)).join(' : ')} is <span class="q nw">${rx.c.join(' : ')}</span></p>
          ${anyG ? `<div class="lk-unitrow"><span class="small">Set amounts in</span><div class="seg lk-unit" role="group" aria-label="Units"><button type="button" data-u="mol">mol</button><button type="button" data-u="g">g</button></div></div>` : ''}
          <div class="lk-sliders">${rx.r.map((s, i) => `<div class="lk-sl">
              <label for="lk-sl-${i}">${fs(s)}</label>
              <input type="range" id="lk-sl-${i}" min="0.5" max="4" step="0.5" value="${st.amt[rx.id][i]}">
              <output for="lk-sl-${i}" class="mono"></output></div>`).join('')}</div>
          <div class="lk-pred">
            <p class="lk-q">Which runs out first?</p>
            <div class="row">${rx.r.map((s, i) => `<button type="button" class="btn" data-p="${i}">${fs(s)}</button>`).join('')}<button type="button" class="btn" data-p="-1">Neither, both at once</button></div>
          </div>
          <div class="lk-result" aria-live="polite"></div>`;
        eqBody.querySelectorAll('[data-u]').forEach((b) => b.addEventListener('click', () => { st.unit = b.dataset.u; save(); updateStage2(); }));
        eqBody.querySelectorAll('input[type=range]').forEach((inp, i) => inp.addEventListener('input', () => {
          st.amt[rx.id][i] = +inp.value;
          resetReaction(); save(); updateStage2();
        }));
        eqBody.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => {
          if (busy) return;
          st.pred = +b.dataset.p;
          runReaction();
        }));
        updateStage2();
      }
      function eqHtml(rx) {
        const t = (s, c) => `<span class="lk-tf">${c > 1 ? `<span class="lk-coef mono">${c}</span>` : ''}${fs(s)}<span class="lk-st">(${s.st})</span></span>`;
        const plus = (s, c) => `<span class="lk-nw"><span class="lk-op">+</span>${t(s, c)}</span>`;
        const n = rx.r.length;
        return rx.r.map((s, i) => (i ? plus(s, rx.c[i]) : t(s, rx.c[i]))).join('') +
          `<span class="lk-nw"><span class="lk-op lk-arrow">→</span>${t(rx.p[0], rx.c[n])}</span>` +
          rx.p.slice(1).map((s, j) => plus(s, rx.c[n + 1 + j])).join('');
      }
      const showG = (s) => st.unit === 'g' && s.g;
      function updateStage2() {
        const rx = cur(), amt = st.amt[rx.id];
        eqBody.querySelectorAll('[data-u]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.u === st.unit)));
        eqBody.querySelectorAll('.lk-sl output').forEach((o, i) => {
          const s = rx.r[i];
          o.textContent = showG(s) ? `${fmt(amt[i] * mr(s.f))} g` : `${fmt(amt[i])} mol`;
        });
        eqBody.querySelectorAll('.lk-sl input').forEach((inp, i) => inp.setAttribute('aria-valuetext', showG(rx.r[i]) ? `${fmt(amt[i] * mr(rx.r[i].f))} grams` : `${fmt(amt[i])} moles`));
        const ch = react(rx, amt);
        const pred = eqBody.querySelector('.lk-pred');
        const res = eqBody.querySelector('.lk-result');
        eqBody.querySelectorAll('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', String(st.reacted && +b.dataset.p === st.pred)); b.disabled = busy; });
        pred.classList.toggle('done', st.reacted);
        if (st.reacted) {
          const right = st.pred === ch.lim;
          const outcome = ch.lim === -1 ? 'Both ran out together.' : `${fh(rx.r[ch.lim].f)} ran out first.`;
          res.innerHTML = `<p class="lk-out ${right ? 'ok' : 'miss'}">${outcome} ${right ? 'As you predicted.' : 'Not what you predicted.'}</p><button type="button" class="btn small quiet lk-replay">Replay</button>`;
          res.querySelector('.lk-replay').addEventListener('click', () => { if (!busy) runReaction(); });
        } else res.innerHTML = '';
        renderAmt2(ch);
        if (!busy) drawStatic();
      }
      function renderAmt2(ch) {
        const rx = cur();
        roundedFlag = false;
        const [A, Bs] = rx.r;
        const L = [];
        rx.r.forEach((s, i) => {
          L.push(showG(s)
            ? `${fs(s)}: <span class="q">${fmt(ch.mIn[i])} g ÷ ${fmt(mr(s.f))} = ${fmt(ch.n[i])} mol</span>`
            : `${fs(s)}: <span class="q">${fmt(ch.n[i])} mol</span>, which is <span class="q">${fmt(ch.n[i])} × ${fmt(mr(s.f))} = ${fmt(ch.mIn[i])} g</span>`);
        });
        L.push(`Equation ratio ${fs(A)} : ${fs(Bs)} is <span class="q">${rx.c[0]} : ${rx.c[1]}</span>`);
        if (!st.reacted) {
          const mIn = ch.mIn[0] + ch.mIn[1];
          L.push(`Total mass before: <span class="q">${fmt(ch.mIn[0])} + ${fmt(ch.mIn[1])} = ${fmt(mIn)} g</span>`);
          amtBody.innerHTML = `<ul class="lk-work">${L.map((x) => `<li>${x}</li>`).join('')}</ul><p class="small lk-wait">Predict which runs out first to see the rest.</p>${mrList(rx)}`;
          return;
        }
        if (ch.lim === -1) {
          L.push(`<span class="q">${fmt(ch.n[0])} : ${fmt(ch.n[1])}</span> is exactly ${rx.c[0]} : ${rx.c[1]}, so both are used up and nothing is left over.`);
        } else {
          const l = ch.lim, x = 1 - l;
          const need = ch.n[l] * rx.c[x] / rx.c[l];
          L.push(`<span class="q">${fmt(ch.n[l])}</span> mol ${fs(rx.r[l])} needs <span class="q">${fmt(ch.n[l])} × ${rx.c[x]} ÷ ${rx.c[l]} = ${fmt(need)}</span> mol ${fs(rx.r[x])}. There is <span class="q">${fmt(ch.n[x])}</span> mol, so <b class="lk-lim">${fh(rx.r[l].f)} is limiting</b> and ${fs(rx.r[x])} is in excess.`);
        }
        const lref = ch.lim === -1 ? 0 : ch.lim;
        rx.p.forEach((s, j) => {
          L.push(`${fs(s)} formed: <span class="q">${fmt(ch.n[lref])} × ${rx.c[2 + j]} ÷ ${rx.c[lref]} = ${fmt(ch.prod[j])}</span> mol, so <span class="q">${fmt(ch.prod[j])} × ${fmt(mr(s.f))} = ${fmt(ch.mProd[j])} g</span>`);
        });
        if (ch.lim !== -1) {
          const x = 1 - ch.lim;
          L.push(`${fs(rx.r[x])} left over: <span class="q">${fmt(ch.n[x])} − ${fmt(ch.used[x])} = ${fmt(ch.excess[x])}</span> mol, which is <span class="q">${fmt(ch.mEx[x])} g</span>`);
        }
        const mIn = ch.mIn[0] + ch.mIn[1];
        const outParts = ch.mProd.concat(ch.mEx.filter((v) => v > 1e-9));
        const mOut = outParts.reduce((a, b) => a + b, 0);
        L.push(`Mass before <span class="q">${fmt(ch.mIn[0])} + ${fmt(ch.mIn[1])} = ${fmt(mIn)} g</span>; mass after <span class="q">${outParts.map(fmt).join(' + ')} = ${fmt(mOut)} g</span>. <b class="lk-cons">Equal: mass is conserved.</b>`);
        const sf = roundedFlag ? '<p class="small lk-wait">Values that do not come out exactly are given to 3 significant figures; the sums use the unrounded values.</p>' : '';
        amtBody.innerHTML = `<ul class="lk-work">${L.map((x) => `<li>${x}</li>`).join('')}</ul>${sf}${mrList(rx)}`;
      }

      /* ----- drawing ----- */
      let geo = null;
      function frame() {
        const W = Math.max(240, fig.clientWidth), H = Math.max(200, fig.clientHeight);
        const pad = 10, gap = W < 420 ? 16 : 26;
        return { W, H, top: pad, avail: H - pad * 2, L: [pad, W / 2 - gap], R: [W / 2 + gap, W - pad] };
      }
      function itemsFor(state) {
        const rx = cur();
        if (st.stage === 1) {
          const coef = st.coef[rx.id];
          return {
            left: rx.r.map((s, i) => ({ f: s.f, n: coef[i], label: `${coef[i] > 1 ? coef[i] + ' ' : ''}${fu(s.f)}` })),
            right: rx.p.map((s, j) => ({ f: s.f, n: coef[rx.r.length + j], label: `${coef[rx.r.length + j] > 1 ? coef[rx.r.length + j] + ' ' : ''}${fu(s.f)}` })),
          };
        }
        const ch = react(rx, st.amt[rx.id]);
        const dp = drawPlan(rx, ch);
        return {
          ch, dp,
          left: rx.r.map((s, i) => ({ f: s.f, n: dp.rc[i], label: state === 'after' ? (ch.excess[i] > 1e-9 ? `${fu(s.f)} left over, ${fmt(ch.excess[i])} mol` : `${fu(s.f)} used up`) : `${fu(s.f)}, ${fmt(ch.n[i])} mol` })),
          right: rx.p.map((s, j) => ({ f: s.f, n: dp.pc[j], label: `${fu(s.f)}, ${fmt(ch.prod[j])} mol` })),
        };
      }
      function computeGeo(state) {
        const fr = frame();
        const it = itemsFor(state);
        const s = fitScale([{ items: it.left, x0: fr.L[0], x1: fr.L[1] }, { items: it.right, x0: fr.R[0], x1: fr.R[1] }], fr.avail);
        const lb = blockLayout(it.left, fr.L[0], fr.L[1], s);
        const rb = blockLayout(it.right, fr.R[0], fr.R[1], s);
        const offL = fr.top + (fr.avail - lb.h) / 2, offR = fr.top + (fr.avail - rb.h) / 2;
        lb.out.forEach((p) => { p.y += offL; }); lb.labels.forEach((p) => { p.y += offL; });
        rb.out.forEach((p) => { p.y += offR; }); rb.labels.forEach((p) => { p.y += offR; });
        return { fr, it, s, lb, rb };
      }
      function arrowMarkup(fr) {
        const y = fr.top + fr.avail / 2, x = fr.W / 2;
        return `<g class="lk-arr"><path d="M${x - 9} ${y}h18M${x + 4} ${y - 5}l5 5-5 5"/></g>`;
      }
      function mol(p, s, cls, extra) {
        return `<g class="mol ${cls || ''}" data-si="${p.si}" data-i="${p.i}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${s.toFixed(3)})"${extra || ''}>${molMarkup(p.f, s)}</g>`;
      }
      function drawStatic() {
        cancelAnimationFrame(raf); raf = 0;
        const state = st.stage === 2 ? (st.reacted ? 'after' : 'before') : 'stage1';
        geo = computeGeo(state);
        const { fr, it, s, lb, rb } = geo;
        svg.setAttribute('viewBox', `0 0 ${fr.W} ${fr.H}`);
        let html = arrowMarkup(fr);
        const lab = (l, items, cls) => `<text class="lk-lab ${cls || ''}" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}">${B.esc(items[l.si].label)}</text>`;
        if (state === 'after') {
          const { ch, dp } = it;
          const rx = cur();
          lb.labels.forEach((l) => { html += lab(l, it.left, ch.excess[l.si] > 1e-9 ? 'ex' : 'gone'); });
          const boxes = {};
          lb.out.forEach((p) => {
            const used = rx.c[p.si] * dp.ev;
            if (p.i < used) return;
            const e = EXT[p.f];
            const b = boxes[p.si] || (boxes[p.si] = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity });
            b.x0 = Math.min(b.x0, p.x - e.w * s / 2); b.x1 = Math.max(b.x1, p.x + e.w * s / 2);
            b.y0 = Math.min(b.y0, p.y - e.h * s / 2); b.y1 = Math.max(b.y1, p.y + e.h * s / 2);
            html += mol(p, s);
          });
          Object.values(boxes).forEach((b) => { const pd = 7; html = `<rect class="lk-ring" x="${(b.x0 - pd).toFixed(1)}" y="${(b.y0 - pd).toFixed(1)}" width="${(b.x1 - b.x0 + pd * 2).toFixed(1)}" height="${(b.y1 - b.y0 + pd * 2).toFixed(1)}" rx="10"/>` + html; });
          rb.labels.forEach((l) => { html += lab(l, it.right); });
          rb.out.forEach((p) => { html += mol(p, s); });
        } else {
          lb.labels.forEach((l) => { html += lab(l, it.left); });
          lb.out.forEach((p) => { html += mol(p, s); });
          if (state === 'before') html += `<text class="lk-lab ghost" x="${((fr.R[0] + fr.R[1]) / 2).toFixed(1)}" y="${(fr.top + fr.avail / 2 + 4).toFixed(1)}">Products form here</text>`;
          else { rb.labels.forEach((l) => { html += lab(l, it.right); }); rb.out.forEach((p) => { html += mol(p, s); }); }
        }
        svg.innerHTML = html;
        describeSvg(state, it);
        renderLegend(it);
      }
      function describeSvg(state, it) {
        const side = (items) => items.map((x) => `${x.n} ${x.f}`).join(', ');
        let t = state === 'stage1' ? `Reactants: ${side(it.left)}. Products: ${side(it.right)}.` : state === 'before' ? `Before reacting: ${side(it.left)}.` : `After reacting: ${it.left.map((x) => x.label).join('; ')}; products ${side(it.right)}.`;
        t = t.replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080));
        svg.setAttribute('aria-label', t);
      }
      function renderLegend(it) {
        const rx = cur();
        $('.lk-legend').innerHTML = elementsOf(rx).map((el) => `<span class="lk-chip"><i class="lk-dot at-${el}"></i>${el} ${EL_NAME[el]}</span>`).join('');
        let note = '';
        if (st.stage === 2 && it.dp) {
          note = `Each particle stands for ${K_WORD(it.dp.k)}.`;
          if (it.dp.approx) note += ' The drawing is rounded to whole particles; the working is exact.';
        } else note = 'Each particle stands for 1 mol, matching the number in front.';
        if (rx.note) note += ' ' + rx.note;
        $('.lk-note').textContent = note;
      }

      /* ----- the reaction animation ----- */
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      function runReaction() {
        const rx = cur();
        st.reacted = false;
        busy = true;
        updateStage2Busy();
        // draw the 'before' state, then animate it into the 'after' state
        geo = computeGeo('before');
        const { fr, s, lb } = geo;
        const after = computeGeo('after');
        const { dp } = after.it;
        if (B.reducedMotion()) { finish(); return; }
        svg.setAttribute('viewBox', `0 0 ${fr.W} ${fr.H}`);
        let html = arrowMarkup(fr);
        lb.labels.forEach((l) => { html += `<text class="lk-lab" x="${l.x.toFixed(1)}" y="${l.y.toFixed(1)}">${B.esc(geo.it.left[l.si].label)}</text>`; });
        lb.out.forEach((p) => { html += mol(p, s, 'r'); });
        after.rb.out.forEach((p) => { html += mol(p, s, 'p', ' style="opacity:0"'); });
        svg.innerHTML = html;
        const sprites = [];
        const ev = dp.ev;
        const stagger = Math.min(420, 3000 / Math.max(1, ev));
        const dur = 1000;
        const meet = (e) => ({ x: fr.W / 2, y: fr.top + fr.avail * (ev === 1 ? 0.5 : 0.15 + 0.7 * (e / (ev - 1))) });
        const spread = Math.max(10, 16 * s);
        svg.querySelectorAll('.mol.r').forEach((g) => {
          const si = +g.dataset.si, i = +g.dataset.i, c = rx.c[si];
          if (i >= c * ev) return;
          const e = Math.floor(i / c);
          const p = lb.out.find((q) => q.si === si && q.i === i);
          const m = meet(e);
          const ang = ((i % c) / Math.max(1, c)) * Math.PI * 2 + si;
          sprites.push({ g, kind: 'r', e, x0: p.x, y0: p.y, mx: m.x + (si === 0 ? -1 : 1) * spread * 0.55 + Math.cos(ang) * spread * 0.35, my: m.y + Math.sin(ang) * spread * 0.45 });
        });
        svg.querySelectorAll('.mol.p').forEach((g) => {
          const si = +g.dataset.si, i = +g.dataset.i, c = rx.c[rx.r.length + si];
          const e = Math.floor(i / c);
          const p = after.rb.out.find((q) => q.si === si && q.i === i);
          const m = meet(e);
          const ang = ((si * 2 + (i % c)) / 5) * Math.PI * 2;
          sprites.push({ g, kind: 'p', e, x1: p.x, y1: p.y, mx: m.x + Math.cos(ang) * spread * 0.5, my: m.y + Math.sin(ang) * spread * 0.5 });
        });
        const t0 = performance.now();
        const total = (ev - 1) * stagger + dur;
        const step = (now) => {
          if (!alive) return;
          const T = now - t0;
          sprites.forEach((sp) => {
            const t = B.clamp((T - sp.e * stagger) / dur, 0, 1);
            let x, y, o;
            if (sp.kind === 'r') {
              const a = ease(B.clamp(t / 0.45, 0, 1));
              x = sp.x0 + (sp.mx - sp.x0) * a; y = sp.y0 + (sp.my - sp.y0) * a;
              o = t < 0.45 ? 1 : 1 - B.clamp((t - 0.45) / 0.12, 0, 1);
            } else {
              const a = ease(B.clamp((t - 0.5) / 0.5, 0, 1));
              x = sp.mx + (sp.x1 - sp.mx) * a; y = sp.my + (sp.y1 - sp.my) * a;
              o = t < 0.45 ? 0 : B.clamp((t - 0.45) / 0.12, 0, 1);
            }
            sp.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`);
            sp.g.style.opacity = o.toFixed(2);
          });
          if (T < total + 60) raf = requestAnimationFrame(step);
          else finish();
        };
        raf = requestAnimationFrame(step);
      }
      function updateStage2Busy() { eqBody.querySelectorAll('[data-p], .lk-replay').forEach((b) => { b.disabled = busy; }); eqBody.querySelectorAll('input[type=range]').forEach((i) => { i.disabled = busy; }); }
      function finish() {
        raf = 0; busy = false; st.reacted = true;
        eqBody.querySelectorAll('input[type=range]').forEach((i) => { i.disabled = false; });
        updateStage2();
      }
      function resetReaction() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; busy = false; st.reacted = false; st.pred = null;
      }

      /* ----- Coach ----- */
      function describe() {
        const rx = cur();
        const ars = elementsOf(rx).map((el) => `${el} ${fmt(AR[el])}`).join(', ');
        const mrs = species(rx).map((s) => `${s.f} ${fmt(mr(s.f))}`).join(', ');
        let t = `Activity: one chemical reaction shown three ways at once, as particles, as an equation and as amounts in moles and grams.\nReaction: ${rx.title} Correct balanced equation: ${eqText(rx, rx.c)}.\nRelative atomic masses: ${ars}. Relative molecular or formula masses: ${mrs}.\n`;
        if (st.stage === 1) {
          const coef = st.coef[rx.id];
          const tl = tally(rx, coef);
          const ok = tl.every((x) => x.L === x.R);
          t += `Stage: balancing the equation. The student's current equation: ${eqText(rx, coef)}. Atom tally left/right: ${tl.map((x) => `${x.el} ${x.L}/${x.R}`).join(', ')}. ${ok ? (coef.reduce(gcd) > 1 ? 'It balances but is not in the smallest whole numbers.' : 'It is balanced, and the total mass of reactants equals the total mass of products.') : 'It is not balanced yet.'}\n`;
          t += 'Ask one probing question that helps the student connect the particle counts to the total masses. Do not give the coefficients.';
        } else {
          const ch = react(rx, st.amt[rx.id]);
          t += `Stage: reacting chosen amounts. Amounts: ${rx.r.map((s, i) => `${s.f} ${fmt(ch.n[i])} mol (${fmt(ch.mIn[i])} g)`).join(', ')}.\n`;
          if (st.reacted) {
            const pr = st.pred === -1 ? 'both would run out together' : `${rx.r[st.pred].f} would run out first`;
            t += `The student predicted ${pr}. Outcome: ${ch.lim === -1 ? 'both ran out together' : `${rx.r[ch.lim].f} was limiting and ${rx.r[1 - ch.lim].f} was in excess by ${fmt(ch.excess[1 - ch.lim])} mol`}. Products: ${rx.p.map((s, j) => `${s.f} ${fmt(ch.prod[j])} mol (${fmt(ch.mProd[j])} g)`).join(', ')}. The prediction was ${st.pred === ch.lim ? 'right' : 'wrong'}.\n`;
            t += 'Ask one probing question that connects what the particles do to the masses, for example why the mass ratio is not the same as the mole ratio, or why the limiting reactant alone decides how much product forms. If the prediction was wrong, probe the reasoning behind it first. Do not do the calculation for them.';
          } else {
            t += 'They have set the amounts but not yet reacted them. Ask one probing question that helps them predict which reactant runs out first, using the ratio in the equation. Do not tell them the answer.';
          }
        }
        return t;
      }
      const SYS = () => `${B.VOICE} You are working inside a chemistry activity on reacting amounts at G3 (O Level) standard. Write formulae plainly, for example H2O or Fe2O3.`;
      function resetCoach() {
        st.turns = [];
        coachEl.hidden = true; replyForm.hidden = true; logEl.innerHTML = '';
      }
      async function askCoach() {
        const rx = cur();
        const ch = react(rx, st.amt[rx.id]);
        st.turns = [{ role: 'user', content: describe() }];
        logEl.innerHTML = '';
        coachEl.hidden = false;
        if (!coachEl.querySelector('.coach-text')) B.coachBlock(coachEl, 'Coach');
        const text = await B.probe(coachEl, { system: SYS(), turns: st.turns, fallback: offlineProbe(rx, st, ch), maxTokens: 300 });
        if (!alive) return;
        if (text) { st.turns.push({ role: 'assistant', content: text }); replyForm.hidden = false; }
      }
      $('.lk-ask').addEventListener('click', () => { askCoach(); });
      replyForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const v = replyIn.value.trim();
        if (!v || !st.turns.length) return;
        const rx = cur();
        const prev = coachEl.querySelector('.coach-text').textContent;
        logEl.insertAdjacentHTML('beforeend', `<div class="lk-turn coach-past"><span>Coach</span><p>${B.esc(prev)}</p></div><div class="lk-turn you"><span>You</span><p>${B.esc(v)}</p></div>`);
        replyIn.value = '';
        st.turns.push({ role: 'user', content: v });
        const text = await B.probe(coachEl, { system: SYS(), turns: st.turns, fallback: offlineReply(rx, st), maxTokens: 300 });
        if (!alive) return;
        if (text) st.turns.push({ role: 'assistant', content: text });
      });

      /* ----- render ----- */
      function renderAll() {
        syncBar();
        if (st.stage === 1) renderEq1(); else renderEq2();
      }
      renderAll();

      const ro = new ResizeObserver(() => {
        if (busy) { resetReactionKeepPred(); finish(); return; }
        drawStatic();
      });
      function resetReactionKeepPred() { if (raf) cancelAnimationFrame(raf); raf = 0; busy = false; }
      ro.observe(fig);

      return () => {
        alive = false;
        if (raf) cancelAnimationFrame(raf);
        ro.disconnect();
      };
    },
  });
})();
