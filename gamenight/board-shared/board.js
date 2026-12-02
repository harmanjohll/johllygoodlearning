/*
 * Game Night: helpers shared by the two player board games
 * (Four in a Row, Dots and Boxes, Sea Battle).
 *
 * Host side: standard options, computer thinking timers, players and a
 * series score that carries across "Play again" rounds.
 * Screen side: the two player strip (name, token, series wins, whose turn)
 * and a polite aria-live status line.
 */
(function () {
  'use strict';

  /* ---------- options ---------- */

  const DIFFICULTY = { id: 'difficulty', label: 'Computer', value: 'medium', choices: [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']],
    hint: 'How strong the computer plays when a seat is empty.' };
  const FIRST = { id: 'first', label: 'Who starts', value: 'swap', choices: [['swap', 'Swap each round'], ['0', 'Seat 1'], ['1', 'Seat 2'], ['random', 'Random']] };
  function options(extra) { return [DIFFICULTY, FIRST, ...(extra || [])]; }

  /* ---------- host timers (computer thinking) ---------- */

  const timers = new Set();
  function later(fn, ms) {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
    timers.add(id);
    return id;
  }
  function cancel(id) { if (id != null) { clearTimeout(id); timers.delete(id); } }
  function clearTimers() { timers.forEach(clearTimeout); timers.clear(); }

  /* ---------- players and series ---------- */

  function difficultyName(d) { return d === 'easy' ? 'Easy' : d === 'hard' ? 'Hard' : 'Medium'; }

  // prev: the previous game state, if any. The series carries on when the same people sit in the same seats.
  function startPlayers(setup, prev, gameKey) {
    const diff = setup.options.difficulty || 'medium';
    const players = setup.seats.slice(0, 2).map((s, i) => ({
      name: s.human ? s.name : 'Computer',
      human: !!s.human,
      connected: s.human ? !!s.connected : false,
    }));
    const sameTable = prev && prev.series && prev.players && prev.gameKey === gameKey &&
      prev.players.every((p, i) => p.name === players[i].name && p.human === players[i].human);
    const series = sameTable
      ? { wins: prev.series.wins.slice(), draws: prev.series.draws, round: prev.series.round + 1, lastFirst: prev.series.lastFirst }
      : { wins: [0, 0], draws: 0, round: 1, lastFirst: null };
    let first;
    const opt = String(setup.options.first || 'swap');
    if (opt === '0' || opt === '1') first = Number(opt);
    else if (opt === 'random') first = Math.random() < 0.5 ? 0 : 1;
    else first = series.lastFirst == null ? 0 : 1 - series.lastFirst;
    series.lastFirst = first;
    return { players, series, first, difficulty: diff, gameKey };
  }

  const isBot = (G, seat) => !G.players[seat].human || !G.players[seat].connected;

  function playersView(G) {
    return G.players.map((p, i) => ({
      name: p.name,
      human: p.human,
      bot: isBot(G, i),
      wins: G.series.wins[i],
    }));
  }

  // Short letters for boxes and tokens. Different for the two players even when the names start alike.
  function initials(names) {
    const clean = names.map(n => String(n || '?').trim() || '?');
    let a = clean[0][0].toUpperCase(), b = clean[1][0].toUpperCase();
    if (a === b) {
      a = (clean[0].slice(0, 2)); b = (clean[1].slice(0, 2));
      a = a[0].toUpperCase() + (a[1] || '').toLowerCase();
      b = b[0].toUpperCase() + (b[1] || '').toLowerCase();
      if (a === b) { a = '1'; b = '2'; }
    }
    return [a, b];
  }

  /* ---------- screen helpers ---------- */

  function h(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // Draw the two player strip. view: { me, turn, players, series: { draws, round }, over }
  // token(seat) returns trusted static markup for the seat's piece.
  // sub(seat), optional: a short line under the name for this round (boxes taken, ships left).
  function renderPlayers(box, view, token, pill, sub) {
    box.textContent = '';
    const order = view.me === 1 ? [1, 0] : [0, 1];
    order.forEach((seat, k) => {
      const p = view.players[seat];
      const card = h('div', 'bd-pl bd-p' + seat);
      card.setAttribute('role', 'group');
      if (seat === view.me) card.classList.add('is-me');
      const myTurn = !view.over && view.turn === seat;
      if (myTurn) card.classList.add('is-turn');
      const tok = h('span', 'bd-token');
      tok.innerHTML = token(seat);
      tok.setAttribute('aria-hidden', 'true');
      const who = h('span', 'bd-who');
      who.append(h('span', 'bd-name', p.name));
      const tag = seat === view.me ? 'You' : (!p.human ? difficultyName(view.difficulty) : p.bot ? 'Computer playing' : '');
      if (tag) who.append(h('span', 'bd-tag', tag));
      const extra = sub && sub(seat);
      if (extra) who.append(h('span', 'bd-sub', extra));
      if (myTurn) who.append(h('span', 'bd-turn', 'Turn'));
      const wins = h('span', 'bd-wins');
      wins.append(h('b', null, String(p.wins)), h('small', null, p.wins === 1 ? 'win' : 'wins'));
      card.append(tok, who, wins);
      card.setAttribute('aria-label', p.name + (seat === view.me ? ' (you)' : '') + (extra ? ', ' + extra : '') + ', ' + p.wins + (p.wins === 1 ? ' win' : ' wins') + (myTurn ? ', their turn' : ''));
      box.append(card);
    });
    if (pill) {
      const mode = SGRoom.mode === 'solo' ? 'Solo' : 'Online';
      const d = view.series.draws;
      pill.textContent = mode + ' · Round ' + view.series.round + (d ? ' · ' + d + (d === 1 ? ' draw' : ' draws') : '');
    }
  }

  function turnText(view, verb) {
    const t = view.turn;
    if (t === view.me) return 'Your turn' + (verb ? ': ' + verb : '');
    const p = view.players[t];
    return p.bot ? (p.human ? p.name + ' (computer) is thinking' : 'The computer is thinking') : 'Waiting for ' + p.name;
  }

  // Polite live region: only speak when the words change.
  function setStatus(el, text, tone) {
    if (el.dataset.text !== text) { el.dataset.text = text; el.textContent = text; }
    el.dataset.tone = tone || '';
  }

  function resultText(view) {
    if (view.winner == null) return 'A draw!';
    return view.winner === view.me ? 'You win this round!' : view.players[view.winner].name + ' wins this round!';
  }
  function seriesText(view) {
    const [a, b] = [view.players[0], view.players[1]];
    return 'Series: ' + a.name + ' ' + a.wins + ', ' + b.name + ' ' + b.wins + (view.series.draws ? ', draws ' + view.series.draws : '') + '.';
  }
  function nextText() {
    return SGRoom.mode === 'client' ? 'Waiting for the host to start the next round.' : 'Press Play again at the top for another round.';
  }

  window.GNBoard = {
    options, later, cancel, clearTimers, startPlayers, isBot, playersView, initials, difficultyName,
    renderPlayers, turnText, setStatus, resultText, seriesText, nextText, h,
  };
})();
