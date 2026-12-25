/* The Christmas games: six games on one phone, for any number of people.
   Which game is open comes from the address (play.html#point). Words and stories are in content.js.
   A team game in progress is kept on the phone, so a locked screen or a reload loses nothing. */
(function () {
  'use strict';
  const C = window.XMAS;
  const app = document.getElementById('app');

  /* ── small helpers ─────────────────────────────────────────────────────── */
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem('jgl.xmas.' + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('jgl.xmas.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem('jgl.xmas.' + k); } catch (e) { /* private mode */ } },
  };
  function el(tag, props, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === 'onclick') n.addEventListener('click', v);
      else if (k in n && k !== 'role') n[k] = v;
      else n.setAttribute(k, v);
    }
    n.append(...kids.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false));
    return n;
  }
  const btn = (text, onclick, cls) => el('button', { type: 'button', className: 'btn ' + (cls || ''), onclick }, text);
  const p = (text, cls) => el('p', { className: cls || '' }, text);
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /* Draw through a whole list before anything repeats, even across reloads. */
  function deck(key, list) {
    return () => {
      let left = (store.get('deck.' + key) || []).filter(x => x < list.length);
      if (!left.length) left = shuffle(list.map((_, i) => i));
      const i = left.pop();
      store.set('deck.' + key, left);
      return list[i];
    };
  }
  /* For the team games: words not used in earlier games come first. */
  const used = {
    fresh(key, list) {
      let u = new Set(store.get('used.' + key) || []);
      if (list.every(w => u.has(w))) { u = new Set(); store.del('used.' + key); }
      return [...shuffle(list.filter(w => !u.has(w))), ...shuffle(list.filter(w => u.has(w)))];
    },
    mark(key, words) { store.set('used.' + key, [...new Set([...(store.get('used.' + key) || []), ...words])]); },
  };
  /* Draw a screen, then move focus to its card so that screen readers read it out. */
  function show(title, rule, ...kids) {
    app.replaceChildren(el('h1', {}, title), rule ? p(rule, 'rule') : '', el('div', { className: 'stack' }, kids));
    const card = app.querySelector('.card');
    if (card) { card.tabIndex = -1; card.focus({ preventScroll: true }); }
  }
  /* "Start again" asks once more before it throws a game away. */
  function restart(fn) {
    let armed = false;
    const b = btn('Start again', () => { if (armed) return fn(); armed = true; b.textContent = 'Tap once more to clear the scores'; }, 'plain');
    return b;
  }

  let audio = null;
  function wakeAudio() { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) { audio = null; } }
  function beep(freq, secs) {
    if (!audio) return;
    try {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
      o.frequency.value = freq; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + secs);
      o.start(t); o.stop(t + secs);
    } catch (e) { /* silent phones are fine */ }
  }
  let lock = null;
  async function keepAwake(on) {
    try {
      if (on) lock = await navigator.wakeLock.request('screen');
      else if (lock) { const l = lock; lock = null; await l.release(); }
    } catch (e) { /* not supported */ }
  }

  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function stopTimers() { timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; keepAwake(false); }

  /* ── Point! ────────────────────────────────────────────────────────────── */
  function point() {
    const draw = deck('point', C.point);
    const RULE = 'Read it out and count down together. Everyone points at one person, and whoever gets the most fingers tells us why.';
    function ask() {
      const text = draw();
      show('Point!', RULE,
        el('div', { className: 'card' }, p('Who is most likely to', 'lead'), p(text + '?', 'big')),
        btn('Count us down', () => { wakeAudio(); count(text, 3); }, 'tall'),
        btn('Try another', ask, 'alt'));
    }
    function count(text, n) {
      beep(n ? 440 : 880, n ? .15 : .6);
      show('Point!', RULE,
        el('div', { className: 'card' }, p(text + '?', 'lead'), p(n ? String(n) : 'Point!', 'huge')),
        n ? null : btn('Next one', ask, 'tall'));
      if (n) later(() => count(text, n - 1), 900);
      else if (navigator.vibrate) navigator.vibrate(200);
    }
    ask();
  }

  /* ── Tell Us the Story ─────────────────────────────────────────────────── */
  function stories() {
    const draw = deck('stories', C.stories);
    (function ask() {
      const [who, q] = draw();
      show('Tell Us the Story', 'Read one out while we eat. There is no score and no hurry.',
        el('div', { className: 'card' }, p(who, 'lead'), p(q, 'big')),
        btn('Next question', ask, 'tall'));
    })();
  }

  /* ── Swap Generations ──────────────────────────────────────────────────── */
  function swap() {
    const draws = { then: deck('then', C.then), now: deck('now', C.now) };
    const SIDE = { then: 'Young ones', now: 'Grown ups' };
    let s = store.get('swap') || { side: 'then', then: 0, now: 0 };
    const RULE = 'The young ones answer about then. The grown ups answer about now. No helping, until the answer is out.';
    const scores = () => el('ul', { className: 'scores' }, ['then', 'now'].map(k => el('li', { className: k === s.side ? 'on' : '' }, el('span', {}, SIDE[k]), el('span', {}, String(s[k])))));
    const reset = () => restart(() => { s = { side: 'then', then: 0, now: 0 }; store.set('swap', s); ask(); });
    function ask() {
      const [q, a] = draws[s.side]();
      const head = () => [p(SIDE[s.side] + ' answer', 'lead'), p(q, 'big')];
      show('Swap Generations', RULE,
        el('div', { className: 'card' }, head()),
        btn('Show the answer', () => {
          const mark = got => () => { if (got) s[s.side]++; s.side = s.side === 'then' ? 'now' : 'then'; store.set('swap', s); ask(); };
          show('Swap Generations', RULE,
            el('div', { className: 'card' }, head(), p(a, 'answer tale')),
            el('div', { className: 'row' }, btn('They got it', mark(true)), btn('Not this time', mark(false), 'alt')),
            scores());
        }, 'tall'),
        scores(), reset());
    }
    ask();
  }

  /* ── Pass the Present ──────────────────────────────────────────────────── */
  function present() {
    const RULE = 'Sit in a circle. Everyone holds one small present, or the whole circle shares one. Read slowly, and each time you hear left or right, pass it that way.';
    function marked(text) {
      return text.split(/\b(left|right)\b/i).map((bit, i) => i % 2 === 0 ? bit : el('strong', { className: 'lr' }, bit));
    }
    function pick() {
      show('Pass the Present', RULE,
        el('div', { className: 'card' }, p('Which story shall we read?', 'big')),
        C.tales.map(t => btn(t.title, () => read(t, 0), 'tall')));
    }
    function read(t, i) {
      if (i >= t.lines.length) {
        return show('Pass the Present', null,
          el('div', { className: 'card' }, p('Stop passing!', 'big'), p('What you are holding is yours. Merry Christmas!', 'tale')),
          btn('Read another story', pick, 'tall'));
      }
      show(t.title, null,
        el('div', { className: 'card is-left' }, el('p', { className: 'tale' }, marked(t.lines[i])), p((i + 1) + ' of ' + t.lines.length, 'hint')),
        btn(i + 1 < t.lines.length ? 'Next' : 'The end', () => read(t, i + 1), 'tall'),
        i ? btn('Back one', () => read(t, i - 1), 'plain') : null);
    }
    pick();
  }

  /* ── the two team games ────────────────────────────────────────────────── */
  const TEAMS = ['Holly', 'Ivy', 'Bell', 'Star'];
  const TURN_MS = 60000;

  /* cfg: title, rule, options [{ id, label, value, choices }], own (ask for the family's own words),
     words(opts, own) -> the pile, stage(s) -> { lead, how }, after(s) -> true when the game is over,
     refill (true: when the pile runs out mid turn, start it again). */
  function teamGame(id, cfg) {
    let s = store.get('game.' + id);
    const save = () => store.set('game.' + id, s);
    const team = () => s.turn % s.scores.length;
    const name = i => 'Team ' + TEAMS[i];
    const scores = hi => el('ul', { className: 'scores' }, s.scores.map((n, i) => el('li', { className: hi.includes(i) ? 'on' : '' }, el('span', {}, name(i)), el('span', {}, String(n)))));

    function setup() {
      stopTimers();
      s = null; store.del('game.' + id);
      const opts = { teams: 2 };
      const groups = [{ id: 'teams', label: 'How many teams?', value: 2, choices: [[2, '2'], [3, '3'], [4, '4']] }, ...cfg.options];
      cfg.options.forEach(o => { opts[o.id] = o.value; });
      const own = cfg.own ? el('textarea', { id: 'own', placeholder: 'One on each line' }) : null;
      show(cfg.title, cfg.rule,
        el('div', { className: 'card is-left setup' },
          p('Mix the ages, so that every team has someone young and someone older.'),
          groups.map(g => el('fieldset', {}, el('legend', {}, g.label), el('div', { className: 'chips' },
            g.choices.map(([v, label]) => {
              const c = el('button', { type: 'button', className: 'chip', 'aria-pressed': String(v === g.value), onclick: () => {
                opts[g.id] = v;
                c.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', String(x === c)));
              } }, label);
              return c;
            })))),
          own ? el('div', {}, el('label', { className: 'label', htmlFor: 'own' }, 'Add your own, if you like: names, places and family jokes'), own) : null),
        btn('Start', () => {
          const mine = own ? [...new Set(own.value.split('\n').map(x => x.trim().slice(0, 60)).filter(Boolean))] : [];
          const all = cfg.words(opts, mine);
          s = { opts, all, pile: cfg.refill ? used.fresh(id, all) : shuffle(all), scores: Array(opts.teams).fill(0), turn: 0, round: 0, phase: 'ready' };
          save(); ready();
        }, 'tall'));
    }

    function ready() {
      s.phase = 'ready'; save();
      const st = cfg.stage(s);
      show(cfg.title, null,
        el('div', { className: 'card' }, p(st.lead, 'lead'), p(name(team()) + ', your turn', 'big'), p(st.how), p('Hand the phone to one player. Only that player looks at it.', 'hint')),
        btn('Start the minute', () => { wakeAudio(); s.phase = 'turn'; s.got = []; s.ends = Date.now() + TURN_MS; save(); keepAwake(true); turn(); }, 'tall'),
        scores([team()]), restart(setup));
    }

    function turn() {
      const clock = el('div', { className: 'clock', role: 'timer' });
      const box = el('div', { className: 'card' });
      const skip = btn('Skip', () => { s.pile.push(s.pile.shift()); save(); word(); }, 'alt tall');
      const got = btn('Got it!', () => {
        s.got.push(s.pile.shift());
        if (!s.pile.length && cfg.refill) s.pile = shuffle(s.all);
        beep(660, .12); save();
        if (s.pile.length) word(); else finish();
      }, 'tall');
      function word() {
        const [w, hint] = s.pile[0].split('|');
        box.replaceChildren(p(w, 'word'), hint ? p(hint, 'hint') : '');
        skip.disabled = s.pile.length < 2;
      }
      let lastSec = null;
      function tick() {
        const sec = Math.max(0, Math.ceil((s.ends - Date.now()) / 1000));
        if (sec === lastSec) return;
        lastSec = sec;
        clock.replaceChildren(el('b', {}, String(sec)), el('small', {}, s.got.length + ' so far'));
        clock.classList.toggle('low', sec <= 10);
        if (sec > 0 && sec <= 5) beep(440, .08);
        if (sec === 0) finish();
      }
      show(cfg.title, null, clock, box, el('div', { className: 'row' }, skip, got), p(cfg.stage(s).how));
      word(); tick();
      timers.push(setInterval(tick, 200));
    }

    /* Time is up (or the bowl is empty): list the words, so that a wrong tap can be put right. */
    function finish() {
      stopTimers();
      beep(220, .9); if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      s.marks = s.got.map(w => ({ w, on: true }));
      if (s.pile.length) s.marks.push({ w: s.pile[0], on: false, last: true });
      s.phase = 'sum'; save(); sum();
    }

    function sum() {
      const total = p('', 'big');
      const count = () => { total.textContent = name(team()) + ': ' + s.marks.filter(m => m.on).length; };
      count();
      show(cfg.title, null,
        el('div', { className: 'card is-left' }, p(s.pile.length ? 'Time is up' : 'That is all of them', 'lead'), total,
          p('Tap a line if it needs correcting.', 'hint'),
          el('div', { className: 'ticks' }, s.marks.map(m => {
            const b = el('button', { type: 'button', className: 'tick', 'aria-pressed': String(m.on), onclick: () => { m.on = !m.on; b.setAttribute('aria-pressed', String(m.on)); save(); count(); } }, m.w.split('|')[0]);
            return b;
          }))),
        btn('Done', next, 'tall'));
    }

    function next() {
      s.scores[team()] += s.marks.filter(m => m.on).length;
      for (const m of s.marks) {
        if (m.last && m.on) s.pile = s.pile.filter(w => w !== m.w);
        if (!m.last && !m.on) s.pile.push(m.w);
      }
      used.mark(id, s.marks.map(m => m.w));
      s.turn++; s.marks = []; s.got = [];
      if (cfg.after(s)) { s.phase = 'end'; save(); return end(); }
      ready();
    }

    function end() {
      const top = Math.max(...s.scores);
      const won = s.scores.map((n, i) => n === top ? i : -1).filter(i => i >= 0);
      show(cfg.title, null,
        el('div', { className: 'card' }, p(won.length > 1 ? 'It is a tie' : 'The winner is', 'lead'), p(won.map(name).join(' and ') + '!', 'big')),
        scores(won), btn('Play again', setup, 'tall'));
    }

    if (s && s.phase === 'turn') return finish();      // the phone reloaded in the middle of a turn
    ({ ready, sum, end }[s && s.phase] || setup)();
  }

  const TURNS_EACH = 3;
  const tune = () => teamGame('tune', {
    title: 'Hum That Tune',
    rule: 'One player hums or whistles, with no words at all. The rest of the team guesses as many songs as they can in a minute.',
    options: [{ id: 'pack', label: 'Which songs?', value: 'both', choices: [['both', 'A mix'], ['carols', 'Christmas only']] }],
    refill: true,
    words: o => o.pack === 'carols' ? C.carols : [...C.carols, ...C.songs],
    stage: s => ({ lead: 'Round ' + (Math.floor(s.turn / s.scores.length) + 1) + ' of ' + TURNS_EACH, how: 'Hum or whistle. No words!' }),
    after(s) { if (!s.pile.length) s.pile = shuffle(s.all); return s.turn >= s.scores.length * TURNS_EACH; },
  });

  const ROUNDS = [
    { lead: 'Round 1 of 3: describe it', how: 'Say anything you like, except the words on the card.' },
    { lead: 'Round 2 of 3: one word only', how: 'The same cards again. Give just one word for each, so choose well.' },
    { lead: 'Round 3 of 3: act it out', how: 'The same cards one last time. No words and no sounds.' },
  ];
  const bowl = () => teamGame('bowl', {
    title: 'Salad Bowl',
    rule: 'Everything goes into one bowl, and we go through the same bowl three times: describe it, then one word only, then act it out. Listen well in round one!',
    options: [{ id: 'size', label: 'How many in the bowl?', value: 30, choices: [[20, '20, quick'], [30, '30'], [40, '40, longer']] }],
    own: true,
    words: (o, mine) => {
      const known = new Set(mine.map(x => x.toLowerCase()));
      return [...mine, ...used.fresh('bowl', C.bowl.filter(w => !known.has(w.toLowerCase()))).slice(0, Math.max(0, o.size - mine.length))];
    },
    stage: s => ROUNDS[s.round],
    after(s) {
      if (s.pile.length) return false;
      s.round++; s.pile = shuffle(s.all);
      return s.round >= ROUNDS.length;
    },
  });

  /* ── which game ────────────────────────────────────────────────────────── */
  const GAMES = { point, stories, swap, present, tune, bowl };
  function open() {
    stopTimers();
    const g = GAMES[location.hash.slice(1)];
    if (!g) { location.replace('index.html#games'); return; }
    window.scrollTo(0, 0);
    g();
  }
  window.addEventListener('hashchange', open);
  open();
})();
