/* =========================================================
   NasLearn: Drill
   Quick sums for fluency, outside the topics: add, subtract,
   multiply and divide. She picks the kind of sum, what to
   practise (tables 2 to 10, alone or mixed, or numbers within
   10, 20, 100 or 1000) and 10 or 20 sums. Answers go in on the
   lesson keypad. A right answer moves on at once; a wrong one
   shows the right fact for a moment and comes back once more
   near the end. No hints, no Show me: this is fluency, not
   teaching. No stars, no badges, nothing lost.
   Timer: off by default (Harman). When she turns it on, a clock
   counts up in the top bar (no countdown, no limit), the end
   page shows the time taken, and best times are kept and shown
   on the picker. When it is off, no time is shown anywhere.
   Time spent counts as a day studied either way.
   Route: #/d (the picker; the drill runs on the same page).
   Storage: namespace 'drill': 'last' (the last choice), 'timer'
   (true or false), and one record per choice key ('mul:4',
   'mul:3,4', 'add:100'): { best: { 10: ms, 20: ms }, runs,
   lastRight, lastN }. A best time is kept per number of sums,
   only from runs with the timer on and every answer right first
   time.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc, P = S.progress;

  const OPS = [
    { id: 'add', name: 'Add', sym: '+', say: 'add' },
    { id: 'sub', name: 'Subtract', sym: '−', say: 'take away' },
    { id: 'mul', name: 'Multiply', sym: '×', say: 'times' },
    { id: 'div', name: 'Divide', sym: '÷', say: 'divided by' },
  ];
  const OP = Object.fromEntries(OPS.map((o) => [o.id, o]));
  const TABLES = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const RANGES = [10, 20, 100, 1000];
  const MULTI = { mul: true, div: true };
  const RIGHT_MS = 300, WRONG_MS = 1500;

  /* ---------- the sums ---------- */
  const rnd = (n) => Math.floor(Math.random() * n);
  const int = (lo, hi) => lo + rnd(hi - lo + 1);
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /** One sum. id names the fact: 4 × 7 and 7 × 4 are the same fact, so are 3 + 5 and 5 + 3. */
  function fact(op, a, b) {
    const ans = op === 'add' ? a + b : op === 'sub' ? a - b : op === 'mul' ? a * b : a / b;
    const id = op === 'add' || op === 'mul' ? `${op}:${Math.min(a, b)},${Math.max(a, b)}` : `${op}:${a},${b}`;
    return { op, a, b, ans, id };
  }
  const sumText = (f) => `${f.a} ${OP[f.op].sym} ${f.b}`;
  const sayText = (f) => `${f.a} ${OP[f.op].say} ${f.b}`;
  const noRepeats = (list) => list.every((f, i) => !i || f.id !== list[i - 1].id);

  /** Shuffle so the same fact never comes twice in a row. */
  function spread(list) {
    for (let t = 0; t < 400; t++) { shuffle(list); if (noRepeats(list)) return list; }
    // fallback: take, each time, the fact with the most copies left that differs from the last one
    const left = list.slice(), out = [];
    while (left.length) {
      const count = {}; left.forEach((f) => { count[f.id] = (count[f.id] || 0) + 1; });
      const prev = out.length ? out[out.length - 1].id : null;
      const ok = left.filter((f) => f.id !== prev);
      const pickFrom = ok.length ? ok : left;
      const top = Math.max(...pickFrom.map((f) => count[f.id]));
      const f = pickFrom.find((x) => count[x.id] === top);
      out.push(f); left.splice(left.indexOf(f), 1);
    }
    return out;
  }

  /** Times tables and dividing: the facts of the picked tables from 1 to 10, shared out evenly.
      With one table and 10 sums, each of the ten facts comes once. */
  function tablesSeq(op, picks, n) {
    const tabs = shuffle(picks.slice());
    const list = [];
    tabs.forEach((t, i) => {
      const quota = Math.floor(n / tabs.length) + (i < n % tabs.length ? 1 : 0);
      let bag = [];
      while (bag.length < quota) bag = bag.concat(shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
      bag.slice(0, quota).forEach((k) => list.push(op === 'mul'
        ? (Math.random() < 0.5 ? fact('mul', t, k) : fact('mul', k, t)) // the table on either side
        : fact('div', t * k, t)));
    });
    return spread(list);
  }

  /** Adding and subtracting: one sum inside the range. */
  function draw(op, r) {
    let a, b;
    if (op === 'add') {
      if (r === 10) { do { a = int(0, 10); b = int(0, 10); } while (a + b > 10 || a + b === 0); }
      else if (r === 20) { do { a = int(1, 19); b = int(1, 19); } while (a + b > 20 || a + b < 11); } // past ten, so not the same as Within 10
      else if (r === 100) { do { a = int(11, 99); b = int(11, 99); } while (a + b > 99); }
      else { do { a = int(100, 899); b = int(100, 899); } while (a + b > 999); }
    } else if (r === 10) { a = int(1, 10); b = int(0, a); }
    else if (r === 20) { a = int(11, 20); b = int(1, a); }
    else if (r === 100) { a = int(11, 99); b = int(11, a); }
    else { a = int(100, 999); b = int(100, a); }
    return fact(op, a, b);
  }
  const zeroish = (f) => f.a === 0 || f.b === 0 || f.ans === 0;
  /** n different sums, never the same fact twice; at most one sum with a 0 in every 10. */
  function rangeSeq(op, r, n) {
    const cap = Math.max(1, Math.floor(n / 10)), seen = new Set(), out = [];
    let zeros = 0;
    for (let tries = 0; out.length < n; tries++) {
      const f = draw(op, r);
      const loose = tries > n * 300; // a small range ran out of new sums: allow a repeat, never next to itself
      if (out.length && out[out.length - 1].id === f.id) continue;
      if (seen.has(f.id) && !loose) continue;
      if (zeroish(f) && zeros >= cap && !loose) continue;
      if (zeroish(f)) zeros++;
      seen.add(f.id); out.push(f);
    }
    return out;
  }

  /** The sums for a choice { op, picks, n }. */
  function make(choice, n) {
    const count = n || choice.n || 10;
    return MULTI[choice.op] ? tablesSeq(choice.op, choice.picks, count) : rangeSeq(choice.op, choice.picks[0], count);
  }

  /* ---------- names and storage ---------- */
  const pickName = (op, v) => (op === 'mul' ? `${v}×` : op === 'div' ? `÷${v}` : `Within ${v}`);
  /** What the numbers are, under each range button, so Within 20 and Within 100 say what they hold. */
  const rangeNote = (op, v) => (v === 10 ? (op === 'add' ? 'Answers up to 10' : 'Numbers up to 10')
    : v === 20 ? (op === 'add' ? 'Answers from 11 to 20' : 'First number 11 to 20')
    : v === 100 ? 'Numbers from 11 to 99' : 'Numbers in the hundreds');
  const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
  const sorted = (xs) => xs.slice().sort((a, b) => a - b);
  const keyOf = (c) => `${c.op}:${sorted(c.picks).join(',')}`;
  /** The choice in words, for a sentence: "4× and 7×", "adding within 100". */
  const nameOf = (c) => (MULTI[c.op] ? andList(sorted(c.picks).map((v) => pickName(c.op, v))) : `${c.op === 'add' ? 'adding' : 'taking away'} within ${c.picks[0]}`);
  /** "48 s", "1 min 12 s", "2 min". */
  const timeText = (ms) => { const s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60), r = s % 60; return m ? `${m} min${r ? ` ${r} s` : ''}` : `${r} s`; };
  const clockText = (ms) => { const s = Math.floor(Math.max(0, ms) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  const DEFAULT = { op: 'mul', n: 10, picks: { add: [10], sub: [10], mul: [2], div: [2] } };
  function loadLast() {
    const s = S.store.get('drill', 'last', null);
    if (!s || typeof s !== 'object') return JSON.parse(JSON.stringify(DEFAULT));
    const picks = {};
    OPS.forEach(({ id }) => {
      const allowed = MULTI[id] ? TABLES : RANGES;
      let p = (s.picks && Array.isArray(s.picks[id]) ? s.picks[id] : []).map(Number).filter((v) => allowed.includes(v));
      p = [...new Set(p)];
      if (!MULTI[id]) p = p.slice(0, 1);
      picks[id] = p.length ? p : DEFAULT.picks[id].slice();
    });
    return { op: OP[s.op] ? s.op : DEFAULT.op, n: s.n === 20 ? 20 : 10, picks };
  }
  const timerOn = () => S.store.get('drill', 'timer', false) === true;
  const bestFor = (key, n) => { const r = S.store.get('drill', key, null); return (r && r.best && r.best[n]) || 0; };

  /* ---------- the card on the Maths page ---------- */
  function card() {
    return `<section class="sj-sec"><div class="panel drl-card">
      <h2>Drill</h2>
      <p>Quick sums to practise: add, subtract, multiply and divide.</p>
      <div class="row"><a class="btn subj" href="#/d">Choose a drill</a></div>
    </div></section>`;
  }

  /* ---------- the page: #/d ---------- */
  const X_SVG = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';

  function page(view) {
    let state = loadLast();
    let stopRun = null;
    const save = () => S.store.set('drill', 'last', state);
    const choice = () => ({ op: state.op, picks: sorted(state.picks[state.op]), n: state.n });

    /* the picker */
    function picker() {
      if (stopRun) { stopRun(); stopRun = null; }
      document.body.classList.remove('in-lesson');
      view.innerHTML = `<div class="s-maths drl">
        <div class="band"><div class="wrap"><a class="back" href="#/s/maths"><span aria-hidden="true">←</span> Maths</a><h1>Drill</h1><p>Quick sums, one after another. Pick what to practise.</p></div></div>
        <div class="wrap page drl-pick">
          <section class="drl-sec"><h2 id="drl-h-op">Which kind of sum?</h2>
            <div class="drl-ops" role="group" aria-labelledby="drl-h-op">${OPS.map((o) => `<button type="button" class="drl-op" data-op="${o.id}" aria-pressed="false"><b aria-hidden="true">${o.sym}</b><span>${o.name}</span></button>`).join('')}</div></section>
          <section class="drl-sec"><div><h2 id="drl-h-ch"></h2><p class="small" data-hint></p></div>
            <div class="drl-chips" data-chips role="group" aria-labelledby="drl-h-ch"></div></section>
          <section class="drl-sec"><h2 id="drl-h-n">How many sums?</h2>
            <div class="drl-chips two" role="group" aria-labelledby="drl-h-n">${[10, 20].map((n) => `<button type="button" class="drl-chip" data-n="${n}" aria-pressed="false"><b class="w">${n} sums</b></button>`).join('')}</div></section>
          <section class="drl-sec">
            <button type="button" class="drl-switch" role="switch" aria-checked="false" data-timer><span class="drl-track" aria-hidden="true"><i></i></span><span><b>Timer</b><span data-timer-note></span></span></button></section>
          <div class="drl-go"><p class="drl-up" data-up aria-live="polite"></p><button type="button" class="btn subj big" data-start>Start</button></div>
        </div></div>`;
      window.scrollTo(0, 0);
      const root = view.querySelector('.drl');
      root.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.op) { if (state.op !== b.dataset.op) { state.op = b.dataset.op; save(); S.sfx('tap'); paint(true); } return; }
        if (b.dataset.v) {
          const v = +b.dataset.v, cur = state.picks[state.op];
          if (MULTI[state.op]) state.picks[state.op] = cur.includes(v) ? cur.filter((x) => x !== v) : sorted(cur.concat(v));
          else state.picks[state.op] = [v];
          save(); S.sfx('tap'); paint(false); return;
        }
        if (b.dataset.n) { state.n = +b.dataset.n; save(); S.sfx('tap'); paint(false); return; }
        if (b.hasAttribute('data-timer')) { S.store.set('drill', 'timer', !timerOn()); S.sfx('tap'); paint(false); return; }
        if (b.hasAttribute('data-start') && state.picks[state.op].length) { save(); run(choice()); }
      });
      paint(true);
    }

    /** Paint the picker from the state. Chips are rebuilt only when the kind of sum changes, so focus stays put. */
    function paint(rebuild) {
      const root = view.querySelector('.drl'); if (!root) return;
      const op = state.op, multi = !!MULTI[op], timed = timerOn();
      root.querySelectorAll('[data-op]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.op === op)));
      const chips = root.querySelector('[data-chips]');
      if (rebuild) {
        root.querySelector('#drl-h-ch').textContent = op === 'mul' ? 'Which times tables?' : op === 'div' ? 'Divide by' : 'How big are the numbers?';
        root.querySelector('[data-hint]').textContent = multi ? 'Pick one, or more to mix them.' : 'Pick one.';
        chips.classList.toggle('wide', !multi);
        chips.innerHTML = (multi ? TABLES : RANGES).map((v) => `<button type="button" class="drl-chip" data-v="${v}" aria-pressed="false"><b class="${multi ? '' : 'w'}">${pickName(op, v)}</b>${multi ? '' : `<span>${rangeNote(op, v)}</span>`}<span data-best></span></button>`).join('');
      }
      chips.querySelectorAll('[data-v]').forEach((b) => {
        const v = +b.dataset.v;
        b.setAttribute('aria-pressed', String(state.picks[op].includes(v)));
        const best = timed ? bestFor(keyOf({ op, picks: [v] }), state.n) : 0;
        const line = b.querySelector('[data-best]');
        line.textContent = best ? `Best ${timeText(best)}` : '';
        line.hidden = !best;
      });
      root.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === state.n)));
      const sw = root.querySelector('[data-timer]');
      sw.setAttribute('aria-checked', String(timed));
      root.querySelector('[data-timer-note]').textContent = timed ? 'On. A clock counts up, and your best times are kept.' : 'Off. Turn it on to see how long you take.';
      const picks = state.picks[op], up = root.querySelector('[data-up]'), go = root.querySelector('[data-start]');
      go.disabled = !picks.length;
      if (!picks.length) up.textContent = op === 'mul' ? 'Pick a times table first.' : 'Pick a number to divide by first.';
      else {
        const c = choice(), best = timed && picks.length > 1 ? bestFor(keyOf(c), c.n) : 0;
        up.textContent = `${multi ? andList(sorted(picks).map((v) => pickName(op, v))) : `${OP[op].name} within ${picks[0]}`}, ${c.n} sums.${best ? ` Best ${timeText(best)}.` : ''}`;
      }
    }

    /* the drill */
    function run(c) {
      if (stopRun) { stopRun(); stopRun = null; }
      const timed = timerOn();
      const queue = make(c).map((f) => Object.assign(f, { rep: false }));
      let i = -1, val = '', busy = false, shownAt = 0, startAt = 0, endAt = 0, hiddenAt = 0, effortFrom = Date.now(), pending = 0, ticker = 0, done = false;
      let main = 0; // main sums shown so far
      const res = { right: 0, missed: [] };
      const timers = new Set();
      const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

      document.body.classList.add('in-lesson');
      view.innerHTML = `<div class="ls s-maths drl-run" tabindex="-1">
        <div class="ls-top"><button class="ls-x" type="button" aria-label="Leave" data-leave>${X_SVG}</button>
          <div class="drl-prog" data-prog></div>
          ${timed ? '<span class="drl-clock" role="timer" aria-label="Time" data-clock>0:00</span>' : ''}
          <button class="ls-say" type="button" aria-label="Hear the sum" data-say ${S.canSpeak() ? '' : 'hidden'}>${S.SPEAK_SVG}</button></div>
        <div class="drl-stage" data-stage>
          <div class="drl-q" data-q aria-live="polite"></div>
          <div class="q-num"><div class="q-numshow"><output class="q-numval" aria-label="Your answer"></output></div>
            <div class="q-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button type="button" data-d="${d}">${d}</button>`).join('')}<button type="button" data-d="del" aria-label="Rub out">⌫</button><button type="button" data-d="0">0</button><button type="button" data-d="ok" class="go" aria-label="Check">✓</button></div></div>
        </div></div>`;
      const root = view.querySelector('.drl-run');
      const stage = root.querySelector('[data-stage]'), qEl = root.querySelector('[data-q]'), prog = root.querySelector('[data-prog]');
      const num = root.querySelector('.q-num'), out = root.querySelector('.q-numval'), clock = root.querySelector('[data-clock]'), sayBtn = root.querySelector('[data-say]');
      root.focus({ preventScroll: true });

      // Time spent counts as a day studied. It is passed on in whole tenths of a minute, because
      // progress.effort rounds to a tenth and very quick sums would otherwise add nothing.
      const addEffort = () => {
        const now = Date.now(); pending += Math.min(now - effortFrom, 60000); effortFrom = now;
        const whole = Math.floor(pending / 6000) * 6000;
        if (whole) { P.effort(whole); pending -= whole; }
      };
      const flushEffort = () => { addEffort(); if (pending > 0) { P.effort(pending); pending = 0; } };

      const elapsed = () => (endAt || (hiddenAt || Date.now())) - startAt;
      const tick = () => { if (clock && startAt) clock.textContent = clockText(elapsed()); };
      const onVis = () => {
        if (done) return;
        if (document.hidden) { hiddenAt = Date.now(); return; }
        if (!hiddenAt) return;
        const gap = Date.now() - hiddenAt; hiddenAt = 0;
        startAt += gap; shownAt += gap; effortFrom += gap; // time away from the page does not count
      };
      document.addEventListener('visibilitychange', onVis);

      const paintVal = () => { out.textContent = val || ' '; out.classList.toggle('empty', !val); };
      function press(d) {
        if (busy || done) return;
        if (d === 'ok') { submit(); return; }
        if (d === 'del') val = val.slice(0, -1); else if (val.length < 4) val = (val === '0' ? '' : val) + d;
        num.classList.remove('wrong'); S.sfx('tap'); paintVal();
      }
      root.querySelector('.q-pad').addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-d]'); if (!b) return;
        if (ev.detail > 0) b.blur(); // after a tap or click, Enter on the keyboard means Check, not this key again
        press(b.dataset.d);
      });
      const onKey = (ev) => {
        if (done || ev.ctrlKey || ev.metaKey || ev.altKey) return;
        if (/^\d$/.test(ev.key)) { ev.preventDefault(); press(ev.key); }
        else if (ev.key === 'Backspace') { ev.preventDefault(); press('del'); }
        else if (ev.key === 'Enter') { if (ev.target.closest && ev.target.closest('button,a')) return; ev.preventDefault(); press('ok'); }
      };
      document.addEventListener('keydown', onKey);
      sayBtn.addEventListener('click', () => {
        const f = queue[i]; if (!f || done) return;
        if (sayBtn.classList.contains('on')) { S.hush(); sayBtn.classList.remove('on'); return; }
        sayBtn.classList.add('on');
        S.speak(sayText(f), { onEnd: () => sayBtn.classList.remove('on') });
      });
      root.querySelector('[data-leave]').addEventListener('click', () => picker());

      const line = (f, shown) => {
        // size the line so the whole fact fits on one line: a mono figure is 0.6em wide, a space here 0.35em
        const full = `${sumText(f)} = ${f.ans}`, sp = full.split(' ').length - 1;
        qEl.style.setProperty('--w', (((full.length - sp) * 0.6 + sp * 0.35) * 1.06).toFixed(2));
        qEl.innerHTML = `${esc(sumText(f))} = <span class="ans">${shown == null ? '?' : esc(shown)}</span>`;
      };

      /** A missed fact comes back once, near the end, never right after itself. */
      function comeBack(f) {
        const tryPlace = (g) => {
          for (let j = queue.length; j > i + 1; j--) {
            if (queue[j - 1].id !== g.id && (j === queue.length || queue[j].id !== g.id)) { queue.splice(j, 0, g); return true; }
          }
          return false;
        };
        const g = Object.assign({}, f, { rep: true });
        if (tryPlace(g)) return;
        // the very last sum was missed: turn it round if it can be (7 × 4 becomes 4 × 7), else ask it again
        if ((f.op === 'mul' || f.op === 'add') && f.a !== f.b) { queue.push(Object.assign({}, g, { a: f.b, b: f.a })); return; }
        queue.push(g);
      }

      function show() {
        i++;
        if (i >= queue.length) { finish(); return; }
        const f = queue[i];
        val = ''; busy = false; paintVal();
        num.classList.remove('right', 'wrong', 'locked-in');
        qEl.classList.remove('fix');
        S.hush(); sayBtn.classList.remove('on');
        if (!f.rep) main++;
        prog.textContent = f.rep ? 'Once more' : `${main} of ${c.n}`;
        line(f);
        root.dataset.step = String(i);
        shownAt = Date.now();
        if (!startAt) { startAt = shownAt; if (clock) ticker = setInterval(tick, 250); }
      }

      function submit() {
        if (busy || done || !val) return;
        const f = queue[i];
        busy = true;
        addEffort();
        const ok = +val === f.ans;
        if (!f.rep) { if (ok) res.right++; else { res.missed.push(f); comeBack(f); } }
        const last = i === queue.length - 1;
        if (last) { endAt = Date.now(); tick(); }
        num.classList.add(ok ? 'right' : 'wrong');
        if (ok) { S.sfx('ok'); later(show, RIGHT_MS); return; }
        S.sfx('no');
        num.classList.add('locked-in');
        qEl.classList.add('fix'); line(f, f.ans);
        later(show, WRONG_MS);
      }

      function stop() {
        done = true;
        timers.forEach(clearTimeout); timers.clear();
        clearInterval(ticker);
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('visibilitychange', onVis);
        S.hush();
        flushEffort();
      }
      stopRun = stop;

      function finish() {
        const ms = (endAt || Date.now()) - startAt;
        stop(); stopRun = null;
        const key = keyOf(c), rec = S.store.get('drill', key, null) || {};
        const best = Object.assign({}, rec.best || {});
        const perfect = res.right === c.n, prev = best[c.n] || 0;
        const isBest = timed && perfect && (!prev || ms < prev);
        if (isBest) best[c.n] = ms;
        S.store.set('drill', key, { best, runs: (rec.runs || 0) + 1, lastRight: res.right, lastN: c.n });
        const seen = new Set(), missed = res.missed.filter((f) => !seen.has(f.id) && seen.add(f.id));
        const name = nameOf(c);
        let timeLines = '';
        if (timed) {
          timeLines = `<p class="drl-big">You took ${timeText(ms)}.</p>`;
          if (isBest) timeLines += `<p class="drl-big">Your best time for ${esc(name)}.</p>`;
          else if (prev) timeLines += `<p class="small">Your best for ${esc(name)} is ${timeText(prev)}.</p>`;
          else timeLines += '<p class="small">A best time counts when every answer is right first time.</p>';
        }
        prog.textContent = ''; sayBtn.hidden = true;
        if (clock) clock.hidden = true;
        stage.classList.add('end');
        stage.innerHTML = `<div class="drl-end">
          <div><div class="ls-title">Drill · ${esc(MULTI[c.op] ? name : `${OP[c.op].name} within ${c.picks[0]}`)}</div>
          <h1 tabindex="-1">${res.right} of ${c.n} right first time</h1></div>
          ${timeLines}
          ${missed.length ? `<div><div class="lab">Practise these</div><ul class="take drl-miss">${missed.map((f) => `<li>${esc(sumText(f))} = ${f.ans}</li>`).join('')}</ul></div>` : ''}
          <div class="drl-acts"><button type="button" class="btn subj big" data-again>Again</button><button type="button" class="btn big" data-change>Change drill</button><a class="btn big quiet" href="#/s/maths">Maths</a></div>
        </div>`;
        try { stage.scrollTo({ top: 0, behavior: 'instant' }); } catch (_) { stage.scrollTop = 0; }
        S.sfx('done');
        stage.querySelector('h1').focus({ preventScroll: true });
        stage.querySelector('[data-again]').addEventListener('click', () => run(c));
        stage.querySelector('[data-change]').addEventListener('click', () => picker());
      }

      show();
    }

    picker();
    return () => { if (stopRun) { stopRun(); stopRun = null; } document.body.classList.remove('in-lesson'); };
  }

  S.css('drill', `
.drl-card{border-left:6px solid var(--subj)}
.drl-card h2{font-size:21px}
.drl-card p{font-size:17px;color:var(--ink2)}

.drl-sec{display:grid;gap:12px;max-width:640px}
.drl-sec h2{font-size:21px}
.drl-sec .small{margin-top:4px}
.drl-ops{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media(max-width:340px){.drl-ops{grid-template-columns:repeat(2,minmax(0,1fr))}}
.drl-op{appearance:none;cursor:pointer;display:grid;justify-items:center;align-content:center;gap:6px;min-height:86px;padding:10px 4px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);font:700 15.5px/1.2 var(--text);transition:background .12s,border-color .12s,color .12s}
.drl-op b{font:500 34px/1 var(--mono)}
.drl-op:hover{border-color:var(--ink3)}
.drl-op[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.drl-chips{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.drl-chips.wide{grid-template-columns:repeat(2,minmax(0,1fr))}
.drl-chips.two{grid-template-columns:repeat(2,minmax(0,160px))}
@media(min-width:600px){.drl-chips{grid-template-columns:repeat(5,minmax(0,1fr))}.drl-chips.wide{grid-template-columns:repeat(2,minmax(0,250px))}}
.drl-chip{appearance:none;cursor:pointer;display:grid;justify-items:center;align-content:center;gap:3px;min-height:62px;padding:8px 6px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);font:inherit;text-align:center;transition:background .12s,border-color .12s}
.drl-chip b{font:500 25px/1.15 var(--mono)}
.drl-chip b.w{font:700 18px/1.2 var(--text)}
.drl-chip span{font-size:13.5px;line-height:1.25;color:var(--ink2)}
.drl-chip:hover{border-color:var(--ink3)}
.drl-chip[aria-pressed=true]{border-color:var(--subj);background:color-mix(in srgb,var(--subj) 13%,var(--paper));box-shadow:inset 0 0 0 1.5px var(--subj)}
.drl-chip[aria-pressed=true] b{color:var(--subj)}
.drl-switch{appearance:none;cursor:pointer;display:flex;align-items:center;gap:14px;min-height:56px;padding:8px 14px 8px 10px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);color:var(--ink);font:inherit;text-align:left;justify-self:start}
.drl-switch:hover{border-color:var(--ink3)}
.drl-switch>span:last-child{display:grid;gap:1px}
.drl-switch b{font:700 18px/1.2 var(--text)}
.drl-switch [data-timer-note]{font-size:14.5px;line-height:1.3;color:var(--ink2)}
.drl-track{flex:none;width:52px;height:30px;border-radius:15px;background:var(--line);border:1.5px solid var(--line2);position:relative;transition:background .15s,border-color .15s}
.drl-track i{position:absolute;top:3px;left:3px;width:21px;height:21px;border-radius:50%;background:var(--paper);border:1.5px solid var(--line2);transition:left .15s}
.drl-switch[aria-checked=true] .drl-track{background:var(--subj);border-color:var(--subj)}
.drl-switch[aria-checked=true] .drl-track i{left:24px;border-color:var(--subj)}
.drl-go{display:grid;gap:10px;justify-items:start;max-width:640px}
.drl-up{font-size:17px;color:var(--ink2)}
.drl-go .btn{min-width:200px}

.drl-run:focus{outline:none}
.drl-run .ls-x{width:46px;height:46px}
.drl-prog{flex:1;font:500 18px var(--mono);color:var(--ink2);white-space:nowrap}
.drl-clock{flex:none;font:500 18px var(--mono);font-variant-numeric:tabular-nums;color:var(--ink2);padding:0 4px}
.drl-stage{overflow-y:auto;overflow-x:clip;display:grid;align-content:center;justify-items:center;gap:clamp(16px,3vh,28px);padding:8px max(5vw,18px) max(24px,env(safe-area-inset-bottom))}
.drl-stage.end{align-content:start;justify-items:stretch}
.drl-q{font:500 clamp(26px,calc((100vw - 48px) / var(--w,6)),64px)/1.15 var(--mono);word-spacing:-.25em;white-space:nowrap;text-align:center;color:var(--ink);max-width:100%}
.drl-q .ans{color:var(--ink3)}
.drl-q.fix .ans{color:var(--ok);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}
.drl-end{width:100%;max-width:640px;margin:0 auto;display:grid;gap:18px;padding-top:8px}
.drl-end h1{font-size:clamp(28px,5vw,38px);margin-top:4px}
.drl-end h1:focus{outline:none}
.drl-big{font-size:20px}
.drl-miss li{font:500 20px var(--mono);word-spacing:-.2em}
.drl-acts{display:flex;flex-wrap:wrap;gap:10px}
.drl-acts .btn{flex:1 1 auto}
.drl-acts .btn.subj{flex-basis:100%}
@media(min-width:560px){.drl-acts .btn.subj{flex-basis:auto}}
`);

  S.drill = { page, card, make, keyOf, timeText };
})();
