/*
 * Happy Family engine, shared by the Periodic Table and Organic Chemistry
 * editions. Rules are carried over unchanged from the original single player
 * games; what changed is that any seat can now be a person on another device.
 *
 * Edition settings (passed to HappyFamily.start):
 *   gameId, title, tagline, accent
 *   cards            [{ group, element, img }]
 *   repImages        { group: img } shown for a completed family
 *   cardBack         img
 *   sortHand(a, b)   order of your own hand
 *   totalFamilies    game ends when this many families are complete
 *   advanced         { groupOf(card) } enables Advanced: type element + group number
 *   playerCounts     e.g. [4] or [4, 6]
 *   botNames         names for computer players
 *   completedFirst   draw completed families above the hand (Periodic) or below (Organic)
 */
(function () {
  'use strict';

  function start(ed) {
    const esc = SGRoom.esc;
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const FAMILY_SIZE = 4;

    /* ---------- host state ---------- */
    let S = null;
    let botTimer = null, stepTimer = null;

    function clearTimers() { clearTimeout(botTimer); clearTimeout(stepTimer); botTimer = stepTimer = null; }
    function log(html) { S.log.push(html); if (S.log.length > 160) S.log.splice(0, S.log.length - 160); }
    function name(i) { return esc(S.players[i].name); }
    function isBot(i) { const p = S.players[i]; return !p.human || !p.connected; }

    function newGame(setup) {
      clearTimers();
      const n = Number(setup.options.players) || ed.playerCounts[0];
      const humanNames = setup.seats.slice(0, n).filter(s => s.human).map(s => s.name.toLowerCase());
      const bots = shuffle(ed.botNames.filter(b => !humanNames.includes(b.toLowerCase())));
      S = {
        n, difficulty: setup.options.difficulty, current: 0, inProgress: true, awaiting: false, turnSeq: 0, log: [],
        players: setup.seats.slice(0, n).map((s, i) => ({
          id: i, human: s.human, connected: s.human ? s.connected : false,
          name: s.human ? s.name : (bots.shift() || 'Computer ' + i), hand: [], completedFamilies: [],
        })),
      };
      const deck = shuffle([...ed.cards]);
      while (deck.length > 0) for (let i = 0; i < n && deck.length > 0; i++) S.players[i].hand.push(deck.pop());
      const people = S.players.filter(p => p.human).map(p => esc(p.name));
      log(n === 4 && ed.cards.length === 32
        ? `Game started. All 32 cards dealt. Welcome, ${people.join(' and ')}!`
        : `Game started with ${n} players. Welcome, ${people.join(' and ')}!`);
      S.players.forEach(p => checkForFamily(p));
      advanceToNextTurn(0);
    }

    function advanceToNextTurn(next) {
      if (!S.inProgress) return;
      S.pendingNext = null;
      S.current = next;
      let attempts = 0;
      while (S.players[S.current].hand.length === 0 && attempts < S.n) {
        log(`${name(S.current)} has no cards. Skipping turn.`);
        S.current = (S.current + 1) % S.n;
        attempts++;
      }
      if (attempts >= S.n) { checkGameEnd(); SGRoom.publish(); return; }
      startTurn();
    }

    function startTurn() {
      S.awaiting = false;
      S.turnSeq++;
      log(`It's <b>${name(S.current)}'s</b> turn.`);
      SGRoom.publish();
      if (isBot(S.current)) scheduleBot();
    }
    function scheduleBot() {
      clearTimeout(botTimer);
      const seq = S.turnSeq;
      botTimer = setTimeout(() => { if (S && S.inProgress && S.turnSeq === seq && !S.awaiting && isBot(S.current)) processComputerTurn(); }, 2000);
    }

    function canonical(el) { const c = ed.cards.find(x => x.element.toLowerCase() === String(el).trim().toLowerCase()); return c ? c.element : null; }

    function onAction(seat, a) {
      if (!S || !S.inProgress || a.type !== 'ask') return;
      if (seat !== S.current || S.awaiting || isBot(seat)) return;
      const target = Number(a.target);
      if (!Number.isInteger(target) || target === seat || !S.players[target]) return;
      if (S.players[target].hand.length === 0) { SGRoom.notify(seat, 'There is nobody left to ask!'); return; }
      let element;
      if (S.difficulty === 'advanced' && ed.advanced) {
        element = canonical(a.element);
        const card = element && ed.cards.find(c => c.element === element);
        if (!card || ed.advanced.groupOf(card) !== String(a.group || '').trim()) {
          SGRoom.notify(seat, 'Invalid request. Check element name and group number.');
          return;
        }
      } else {
        element = canonical(a.element);
        if (!element) return;
      }
      processAsk(seat, target, element);
    }

    function processAsk(req, tgt, element) {
      S.awaiting = true;
      const requester = S.players[req], target = S.players[tgt];
      log(`${name(req)} asks ${name(tgt)} for ${esc(element)}.`);
      const pos = target.hand.findIndex(c => c.element === element);
      if (pos !== -1) {
        requester.hand.push(target.hand.splice(pos, 1)[0]);
        log(`Success! ${name(tgt)} gives ${esc(element)}.`);
        log(`<b>${name(req)} gets to go again.</b>`);
        checkForFamily(requester);
        S.pendingNext = req;
        SGRoom.publish();
        if (checkGameEnd()) return;
        stepTimer = setTimeout(() => advanceToNextTurn(req), 1000);
      } else {
        log(`${name(tgt)} says, 'Not at home!'`);
        S.pendingNext = (req + 1) % S.n;
        SGRoom.publish();
        if (checkGameEnd()) return;
        stepTimer = setTimeout(() => advanceToNextTurn((req + 1) % S.n), 1000);
      }
    }

    function processComputerTurn() {
      const me = S.current, computer = S.players[me];
      const groups = computer.hand.reduce((acc, c) => { (acc[c.group] = acc[c.group] || []).push(c.element); return acc; }, {});
      let targetGroup = '', maxCards = 0;
      for (const g in groups) if (groups[g].length < FAMILY_SIZE && groups[g].length > maxCards) { maxCards = groups[g].length; targetGroup = g; }
      if (targetGroup === '') {
        const avail = Object.keys(groups).filter(g => groups[g].length < FAMILY_SIZE);
        if (avail.length === 0) { advanceToNextTurn((me + 1) % S.n); return; }
        targetGroup = avail[Math.floor(Math.random() * avail.length)];
      }
      const owned = new Set(groups[targetGroup]);
      const missing = ed.cards.filter(c => c.group === targetGroup).map(c => c.element).filter(e => !owned.has(e));
      const ask = missing[Math.floor(Math.random() * missing.length)];
      const targets = S.players.filter(p => p.id !== me && p.hand.length > 0);
      if (targets.length === 0) { checkGameEnd(); SGRoom.publish(); return; }
      processAsk(me, targets[Math.floor(Math.random() * targets.length)].id, ask);
    }

    function checkForFamily(player) {
      const count = player.hand.reduce((acc, c) => { acc[c.group] = (acc[c.group] || 0) + 1; return acc; }, {});
      for (const g in count) {
        if (count[g] >= FAMILY_SIZE && !player.completedFamilies.includes(g)) {
          player.completedFamilies.push(g);
          let removed = 0;
          player.hand = player.hand.filter(c => (c.group === g && removed < FAMILY_SIZE) ? (removed++, false) : true);
          log(ed.familyLog(esc(player.name), esc(g)));
        }
      }
    }

    function checkGameEnd() {
      const total = S.players.reduce((sum, p) => sum + p.completedFamilies.length, 0);
      if (total >= ed.totalFamilies) {
        S.inProgress = false;
        clearTimers();
        const max = Math.max(...S.players.map(p => p.completedFamilies.length));
        const winners = S.players.filter(p => p.completedFamilies.length === max);
        log('--- GAME OVER! ---');
        log(`🏆 <b>${winners.map(w => esc(w.name)).join(' and ')} win${winners.length > 1 ? '' : 's'} with ${max} families!</b>`);
        SGRoom.publish();
        SGRoom.markOver();
        return true;
      }
      return false;
    }

    function onSeatStatus(seat, connected) {
      if (!S || !S.players[seat]) return;
      S.players[seat].connected = connected;
      if (S.inProgress && S.current === seat && !S.awaiting) {
        if (!connected) scheduleBot(); else clearTimeout(botTimer);
      }
    }

    function viewFor(v) {
      return {
        me: v, n: S.n, difficulty: S.difficulty, current: S.current, inProgress: S.inProgress,
        awaiting: S.awaiting, turnSeq: S.turnSeq, log: S.log.slice(-120),
        players: S.players.map((p, i) => ({
          name: p.name, count: p.hand.length, completed: [...p.completedFamilies], bot: isBot(i),
          hand: i === v ? [...p.hand].sort(ed.sortHand) : null,
        })),
      };
    }

    /* ---------- screen (host and clients) ---------- */
    const tableDiv = document.getElementById('table');
    const controlsDiv = document.getElementById('controls');
    const humanControlsDiv = document.getElementById('human-controls');
    const logDiv = document.getElementById('log');
    const othersDiv = document.getElementById('computer-players-container');
    let builtFor = '';
    let controlsTurn = -1;

    function seatHTML(i, cls) {
      const seat = document.createElement('div');
      seat.className = 'player-seat';
      seat.id = 'player-' + i;
      const nm = document.createElement('div'); nm.className = 'player-name'; nm.id = 'name-' + i;
      const hand = document.createElement('div'); hand.className = 'hand' + (cls ? ' ' + cls : ''); hand.id = 'hand-' + i;
      const comp = document.createElement('div'); comp.className = 'completed-families'; comp.id = 'completed-' + i;
      seat.append(nm, ...(ed.completedFirst ? [comp, hand] : [hand, comp]));
      if (cls === 'computer') { const cnt = document.createElement('div'); cnt.className = 'seat-count'; cnt.id = 'count-' + i; seat.append(cnt); }
      return seat;
    }

    function buildTable(view) {
      const key = view.me + '/' + view.n;
      if (builtFor === key) return;
      builtFor = key;
      othersDiv.textContent = '';
      document.querySelectorAll('#table > .player-seat').forEach(n => n.remove());
      for (let k = 1; k < view.n; k++) othersDiv.append(seatHTML((view.me + k) % view.n, 'computer'));
      tableDiv.append(seatHTML(view.me, ''));
      document.getElementById('player-' + view.me).classList.add('my-seat');
    }

    function cardImg(src, alt, title) {
      const d = document.createElement('div');
      d.className = 'card';
      const img = document.createElement('img');
      img.src = src; img.alt = alt; if (title) img.title = title;
      d.append(img);
      return d;
    }

    function render(view) {
      tableDiv.style.display = 'flex';
      controlsDiv.style.display = 'block';
      buildTable(view);
      view.players.forEach((p, i) => {
        const nameEl = document.getElementById('name-' + i);
        nameEl.textContent = p.name;
        if (i !== view.me && p.bot && !SGRoomIsSolo()) { const t = document.createElement('span'); t.className = 'bot-tag'; t.textContent = ' (computer)'; nameEl.append(t); }
        const cnt = document.getElementById('count-' + i);
        if (cnt) cnt.textContent = p.count === 1 ? '1 card' : p.count + ' cards';
        const hand = document.getElementById('hand-' + i);
        hand.textContent = '';
        if (i === view.me) p.hand.forEach(c => hand.append(cardImg(c.img, c.element, c.element)));
        else for (let k = 0; k < p.count; k++) hand.append(cardImg(ed.cardBack, 'card back'));
        const comp = document.getElementById('completed-' + i);
        comp.textContent = '';
        p.completed.forEach(g => { if (ed.repImages[g]) { const img = document.createElement('img'); img.src = ed.repImages[g]; img.alt = g; img.title = g; comp.append(img); } });
        document.getElementById('player-' + i).classList.toggle('active', view.inProgress && view.current === i);
      });
      renderControls(view);
      logDiv.textContent = '';
      view.log.forEach(line => logDiv.append(SGRoom.safeHTML(document.createElement('p'), line)));
      logDiv.scrollTop = logDiv.scrollHeight;
    }
    function SGRoomIsSolo() { return SGRoom.mode === 'solo'; }

    function renderControls(view) {
      const myTurn = view.inProgress && view.current === view.me;
      humanControlsDiv.style.display = myTurn ? 'flex' : 'none';
      if (!myTurn) { controlsTurn = -1; return; }
      const targets = view.players.map((p, i) => ({ i, p })).filter(x => x.i !== view.me && x.p.count > 0);
      if (controlsTurn !== view.turnSeq) {
        controlsTurn = view.turnSeq;
        humanControlsDiv.textContent = '';
        const hint = document.createElement('div'); hint.className = 'turn-hint'; hint.textContent = 'Your turn: ask someone for a card';
        humanControlsDiv.append(hint);
        const lab = (f, t) => { const l = document.createElement('label'); l.htmlFor = f; l.textContent = t; return l; };
        const sel = id => { const s = document.createElement('select'); s.id = id; return s; };
        humanControlsDiv.append(lab('target-player', 'Ask:'), sel('target-player'));
        if (view.difficulty === 'advanced' && ed.advanced) {
          const inp = (id, ph) => { const x = document.createElement('input'); x.type = 'text'; x.id = id; x.placeholder = ph; return x; };
          humanControlsDiv.append(lab('element-input', 'for element:'), inp('element-input', 'Enter element'),
            lab('group-input', 'from Group:'), inp('group-input', 'Enter group number'));
        } else {
          humanControlsDiv.append(lab('card-choice', 'for:'), sel('card-choice'));
          const names = ed.cards.map(c => c.element);
          if (view.difficulty !== 'beginner') names.sort();
          const cc = document.getElementById('card-choice');
          names.forEach(n => { const o = document.createElement('option'); o.value = n; o.text = n; cc.append(o); });
        }
        const btn = document.createElement('button');
        btn.id = 'ask-button'; btn.type = 'button'; btn.textContent = 'Ask';
        btn.addEventListener('click', onAsk);
        humanControlsDiv.append(btn);
      }
      const tp = document.getElementById('target-player');
      const keep = tp.value;
      tp.textContent = '';
      targets.forEach(({ i, p }) => { const o = document.createElement('option'); o.value = i; o.text = p.name; tp.append(o); });
      if (targets.some(t => String(t.i) === keep)) tp.value = keep;
      document.getElementById('ask-button').disabled = view.awaiting;
    }

    function onAsk() {
      const tp = document.getElementById('target-player');
      if (tp.options.length === 0) { SGRoom.toast('There is nobody left to ask!'); return; }
      const a = { type: 'ask', target: Number(tp.value) };
      const cc = document.getElementById('card-choice');
      if (cc) a.element = cc.value;
      else {
        a.element = document.getElementById('element-input').value.trim();
        a.group = document.getElementById('group-input').value.trim();
      }
      SGRoom.act(a);
    }

    SGRoom.init({
      gameId: ed.gameId, title: ed.title, tagline: ed.tagline, accent: ed.accent, backLabel: 'Science Games',
      options: [
        ...(ed.playerCounts.length > 1 ? [{ id: 'players', label: 'Players', value: String(ed.playerCounts[0]), choices: ed.playerCounts.map(n => [String(n), n === 4 ? '4 Players (Standard)' : n + ' Players (Party)']) }] : []),
        { id: 'difficulty', label: 'Difficulty', value: 'beginner', choices: [['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ...(ed.advanced ? [['advanced', 'Advanced']] : [])] },
      ],
      seatCount: o => Number(o.players) || ed.playerCounts[0],
      seatLabel: i => 'Seat ' + (i + 1),
      onStart: newGame,
      onAction,
      onSeatStatus,
      onStop: () => { clearTimers(); },
      snapshot: () => S,
      onRestore: (snap) => {
        clearTimers();
        S = snap;
        if (S.inProgress) {
          if (S.awaiting && S.pendingNext != null) stepTimer = setTimeout(() => advanceToNextTurn(S.pendingNext), 1000);
          else { S.awaiting = false; if (isBot(S.current)) scheduleBot(); }
        }
        SGRoom.publish();
      },
      viewFor,
      onView: render,
    });
  }

  window.HappyFamily = { start };
})();
