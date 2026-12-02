/*
 * Science Games: shared room layer.
 *
 * One lobby for every game, with three ways in:
 *   Solo : you against computer players. No network at all.
 *   Host : your browser runs the game. Others join with a 4 letter code.
 *   Join : you send moves to the host and see only your own view.
 *
 * The host is the single source of truth. Each game supplies:
 *   viewFor(seat)          what one seat is allowed to see (hidden cards stay hidden)
 *   onView(view)           draw a view on this screen
 *   onStart(setup)         host only: deal and begin
 *   onAction(seat, action) host only: a move from a seat; validate it there
 *   onSeatStatus(seat, on) host only: a player dropped (a computer covers) or came back
 *   snapshot()             host only: the game state as plain JSON, for recovery
 *   onRestore(snap, setup) host only: carry on from a snapshot after a reload
 *   onPlayerJoined(seat, name)  host only, with lateJoin: someone joined mid game
 *
 * Optional settings: backUrl, backLabel, options (an array, or a function of the
 * current options so one choice can change another), seatCount, seatLabel,
 * fillOrder, bots (false: empty seats stay empty), minPlayers, lateJoin,
 * solo (false hides it), soloLabel, soloHint and roomHint.
 *
 * Staying connected on phones:
 *   - A joiner who loses the connection (screen lock, app switch, wifi to
 *     mobile data) reconnects on their own and gets their seat back.
 *   - A dropped seat is held for a grace period before the computer covers it.
 *   - If the browser reloads a tab, joiners rejoin and the host's room and game
 *     are restored from sessionStorage (this tab only; nothing leaves the device).
 *   - While in a room the screen is kept awake where the browser allows it.
 *
 * Transport is PeerJS (WebRTC). The public PeerJS server only introduces the
 * browsers to each other; game data then goes browser to browser. PeerJS is
 * loaded only when someone hosts or joins.
 */
(function () {
  'use strict';

  const SCRIPT_URL = document.currentScript && document.currentScript.src;
  const PEER_SRC = new URL('vendor/peerjs.min.js', SCRIPT_URL || location.href).href;
  const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const HEARTBEAT_MS = 3000;
  const TIMEOUT_MS = 15000;          // no message for this long: the link is treated as lost
  const GRACE_MS = 25000;            // a lost player keeps their seat this long before the computer covers
  const RECONNECT_FOR_MS = 5 * 60000; // a joiner keeps trying to get back this long
  const REOPEN_FOR_MS = 90000;       // a reloaded host keeps trying to reclaim its room code this long
  const SESSION_MAX_AGE = 6 * 3600000;
  const qs = new URLSearchParams(location.search);

  let cfg = null;
  let mode = null;          // 'solo' | 'host' | 'client'
  let peer = null;
  let code = null;
  let myName = '';
  let mySeat = 0;
  let options = {};
  let started = false;
  let over = false;
  let seats = [];           // host: index -> null (computer) | { name, token, connId, connected, away, isHost }
  const graceTimers = new Map();
  const conns = new Map();  // host: connId -> { conn, lastSeen }
  let heartbeat = null;
  let lastTick = 0;
  let signalTimer = null;

  // client
  let hostConn = null;
  let lastHostSeen = 0;
  let clientLobby = null;
  let gotFirstView = false;
  let token = null;
  let everJoined = false;   // seated in this room at least once (so failures mean "retry", not "wrong code")
  let reconnecting = false;
  let reconnectSince = 0;
  let reconnectTimer = null;
  let attempt = 0;
  let attemptId = 0;
  let failAttempt = () => {};   // the current join attempt's failure handler

  /* ---------- small helpers ---------- */

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    for (const k of kids) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function cleanName(s) { return String(s || '').replace(/\s+/g, ' ').trim().slice(0, 16); }
  function randomToken() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  function genCode() { let s = ''; for (let i = 0; i < 4; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]; return s; }
  function peerIdFor(c) { return 'jglsg-' + cfg.gameId + '-' + c.toLowerCase(); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function sessGet(k) { try { const v = JSON.parse(sessionStorage.getItem(k) || 'null'); return v && Date.now() - v.ts < SESSION_MAX_AGE ? v : null; } catch (e) { return null; } }
  function sessSet(k, v) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify({ ...v, ts: Date.now() })); } catch (e) { /* storage full or blocked */ } }
  const hostKey = () => 'jgl.sg.host.' + cfg.gameId;
  const clientKey = () => 'jgl.sg.client.' + cfg.gameId;

  /* Log lines and notes arrive as HTML from the host. Keep only simple
     formatting tags so a modified host cannot inject anything into a client. */
  const SAFE_TAGS = new Set(['B', 'STRONG', 'EM', 'I', 'SUP', 'SUB', 'SPAN', 'BR', 'SMALL']);
  function safeHTML(target, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = String(html == null ? '' : html);
    const copy = (src, dst) => {
      for (const node of src.childNodes) {
        if (node.nodeType === 3) dst.append(node.textContent);
        else if (node.nodeType === 1) {
          if (SAFE_TAGS.has(node.tagName)) {
            const n = document.createElement(node.tagName);
            const cls = node.getAttribute('class');
            if (cls) n.setAttribute('class', cls);
            copy(node, n);
            dst.append(n);
          } else copy(node, dst);
        }
      }
    };
    target.textContent = '';
    copy(tpl.content, target);
    return target;
  }

  function peerOptions() {
    const o = { debug: 0 };
    if (qs.get('peerhost')) {
      o.host = qs.get('peerhost');
      o.port = Number(qs.get('peerport')) || 9000;
      o.path = qs.get('peerpath') || '/';
      o.secure = qs.get('peersecure') === '1';
    }
    return o;
  }
  function shareLink() {
    const u = new URL(location.href);
    u.search = '';
    u.hash = '';
    for (const k of ['peerhost', 'peerport', 'peerpath', 'peersecure']) if (qs.get(k)) u.searchParams.set(k, qs.get(k));
    u.searchParams.set('join', code);
    return u.href;
  }

  let peerLoad = null;
  function loadPeer() {
    if (window.Peer) return Promise.resolve();
    if (!peerLoad) peerLoad = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = PEER_SRC;
      s.onload = () => res();
      s.onerror = () => { peerLoad = null; rej(new Error('Could not load the multiplayer library.')); };
      document.head.append(s);
    });
    return peerLoad;
  }
  function openPeer(id) {
    return new Promise((res, rej) => {
      const p = id ? new window.Peer(id, peerOptions()) : new window.Peer(peerOptions());
      const fail = e => { p.off('open', ok); try { p.destroy(); } catch (x) { /* ignore */ } rej(e); };
      const ok = () => { p.off('error', fail); res(p); };
      p.once('open', ok);
      p.once('error', fail);
    });
  }
  function destroyPeer() {
    const p = peer;
    peer = null;
    clearInterval(signalTimer);
    if (p) setTimeout(() => { try { p.destroy(); } catch (e) { /* ignore */ } }, 100);
  }
  /* If the link to the matchmaking server drops, keep trying to restore it.
     Players already connected keep playing meanwhile; this only matters for new or returning joiners. */
  function watchSignal(p) {
    p.on('disconnected', () => {
      clearInterval(signalTimer);
      const tryIt = () => { if (peer !== p || p.destroyed) { clearInterval(signalTimer); return; } if (p.disconnected) { try { p.reconnect(); } catch (e) { /* retry next tick */ } } else clearInterval(signalTimer); };
      tryIt();
      signalTimer = setInterval(tryIt, 5000);
    });
  }
  function friendlyError(e) {
    const t = e && e.type;
    if (t === 'peer-unavailable') return 'No room found with that code. Check the code, and that the host still has the game open.';
    if (t === 'network' || t === 'server-error' || t === 'socket-error' || t === 'socket-closed')
      return 'Could not reach the matchmaking server. Check the internet connection and try again.';
    if (t === 'browser-incompatible') return 'This browser cannot play online. Try a recent Chrome, Edge, Safari or Firefox.';
    return (e && e.message) || 'Something went wrong with the connection.';
  }

  /* ---------- keep the screen awake while in a room ---------- */

  let wakeLock = null;
  async function keepAwake(on) {
    try {
      if (on && !wakeLock && 'wakeLock' in navigator && document.visibilityState === 'visible') {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      } else if (!on && wakeLock) {
        const w = wakeLock; wakeLock = null; await w.release();
      }
    } catch (e) { wakeLock = null; /* not supported, or refused (battery saver) */ }
  }
  const inRoom = () => mode === 'host' || mode === 'client';

  /* ---------- UI shell ---------- */

  let overlay, card, bar, toastBox;

  function buildShell() {
    overlay = el('div', { class: 'sg-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': cfg.title + ' lobby' });
    card = el('div', { class: 'sg-card' });
    overlay.append(card);
    bar = el('div', { class: 'sg-bar', hidden: true });
    toastBox = el('div', { class: 'sg-toasts', 'aria-live': 'polite' });
    document.body.append(overlay, bar, toastBox);
    if (cfg.accent) document.documentElement.style.setProperty('--sg-accent', cfg.accent);
  }
  function showOverlay(show) { overlay.hidden = !show; }
  function put(...nodes) { card.append(...nodes.flat().filter(n => n != null && n !== false)); }
  function cardHeader(sub) {
    return [
      el('a', { class: 'sg-back', href: backUrl(), text: '\u2190 ' + backLabel() }),
      el('h1', { class: 'sg-title', text: cfg.title }),
      sub ? el('p', { class: 'sg-sub', text: sub }) : null,
    ];
  }

  function toast(html, ms) {
    const t = el('div', { class: 'sg-toast' });
    safeHTML(t, html);
    toastBox.append(t);
    setTimeout(() => { t.classList.add('sg-out'); setTimeout(() => t.remove(), 400); }, ms || 3800);
  }

  function seatCount() { return cfg.seatCount ? cfg.seatCount(options) : 4; }
  function seatLabel(i) { return cfg.seatLabel ? cfg.seatLabel(i, options) : 'Seat ' + (i + 1); }
  function fillOrder() {
    const n = seatCount();
    const base = cfg.fillOrder ? cfg.fillOrder(options) : [...Array(n).keys()];
    return base.filter(i => i < n);
  }

  function backUrl() { return new URL(cfg.backUrl || '../index.html', location.href).href; }
  function backLabel() { return cfg.backLabel || 'Back'; }
  const humanCount = () => seats.filter(Boolean).length;

  /* Options can depend on each other (a game's modes depend on which game is picked),
     so the list is re-read and any value no longer offered falls back to a default. */
  function optionList() { return (typeof cfg.options === 'function' ? cfg.options({ ...options }) : cfg.options) || []; }
  function normalizeOptions() {
    for (let pass = 0; pass < 3; pass++) {
      let changed = false;
      for (const o of optionList()) {
        const offered = v => v != null && o.choices.some(ch => String(ch[0]) === String(v));
        if (!offered(options[o.id])) {
          const saved = store('jgl.sg.' + cfg.gameId + '.' + o.id);
          options[o.id] = String(offered(saved) ? saved : offered(o.value) ? o.value : o.choices[0][0]);
          changed = true;
        }
      }
      if (!changed) break;
    }
  }
  function optionControls(editable) {
    const box = el('div', { class: 'sg-options' });
    const fill = () => {
      box.textContent = '';
      for (const o of optionList()) {
        const id = 'sg-opt-' + o.id;
        const sel = el('select', { id, disabled: !editable });
        for (const [v, label] of o.choices) sel.append(el('option', { value: v, text: label, selected: String(options[o.id]) === String(v) }));
        sel.addEventListener('change', () => { onOptionChange(o.id, sel.value, sel); if (mode !== 'host') fill(); });
        box.append(el('label', { for: id }, o.label), sel);
        const hint = typeof o.hint === 'function' ? o.hint({ ...options }) : o.hint;
        if (hint) box.append(el('p', { class: 'sg-opt-hint', text: hint }));
      }
    };
    fill();
    return box;
  }
  function onOptionChange(id, value, sel) {
    const prev = options[id];
    options[id] = value;
    normalizeOptions();
    if (mode === 'host') {
      const humans = seats.filter(Boolean).length;
      if (humans > seatCount()) {
        options[id] = prev;
        sel.value = prev;
        toast('There are more players in the room than seats in that setting.');
        return;
      }
      const n = seatCount();
      while (seats.length < n) seats.push(null);
      seats.length = n;
      broadcastLobby();
      renderHostLobby();
      saveHost();
    }
    store('jgl.sg.' + cfg.gameId + '.' + id, value);
  }

  /* ---------- start screen ---------- */

  function renderStart(errorText, prefillCode) {
    card.textContent = '';
    const nameIn = el('input', { id: 'sg-name', type: 'text', maxlength: '16', placeholder: 'Your name', autocomplete: 'nickname', value: myName });
    const startCode = prefillCode || (qs.get('join') ? qs.get('join').toUpperCase() : '');
    const codeIn = el('input', { id: 'sg-code', type: 'text', maxlength: '4', placeholder: 'CODE', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', class: 'sg-code-in', value: startCode });
    codeIn.addEventListener('input', () => { codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
    const takeName = () => {
      myName = cleanName(nameIn.value);
      if (!myName) { nameIn.focus(); toast('Type your name first.'); return false; }
      store('jgl.sg.name', myName);
      return true;
    };
    const soloBtn = cfg.solo === false ? null : el('button', { class: 'sg-btn', type: 'button', onclick: () => { if (takeName()) startSolo(); } }, cfg.soloLabel || 'Play solo');
    const hostBtn = el('button', { class: 'sg-btn sg-btn-alt', type: 'button', onclick: () => { if (takeName()) startHost(); } }, 'Host a room');
    const joinBtn = el('button', { class: 'sg-btn sg-btn-alt', type: 'button', onclick: () => {
      if (!takeName()) return;
      const c = codeIn.value.trim().toUpperCase();
      if (c.length !== 4) { codeIn.focus(); toast('Room codes are 4 characters.'); return; }
      startClient(c, false);
    } }, 'Join');
    nameIn.addEventListener('keydown', e => { if (e.key === 'Enter') (codeIn.value.length === 4 || !soloBtn ? joinBtn : soloBtn).click(); });
    codeIn.addEventListener('keydown', e => { if (e.key === 'Enter') joinBtn.click(); });

    put(
      ...cardHeader(cfg.tagline),
      errorText ? el('p', { class: 'sg-error', role: 'alert', text: errorText }) : null,
      el('label', { for: 'sg-name', class: 'sg-label' }, 'Your name'),
      nameIn,
      optionControls(true),
      soloBtn ? el('div', { class: 'sg-row' }, soloBtn) : null,
      soloBtn && cfg.soloHint ? el('p', { class: 'sg-hint', text: cfg.soloHint }) : null,
      soloBtn ? el('div', { class: 'sg-divider' }, el('span', { text: 'play with others' })) : null,
      el('div', { class: 'sg-row' }, hostBtn),
      el('div', { class: 'sg-row sg-join' }, codeIn, joinBtn),
      el('p', { class: 'sg-hint', text: cfg.roomHint || ('Host on one device, then everyone else opens this same game and joins with the code.' + (cfg.bots === false ? '' : ' Empty seats are played by the computer.')) })
    );
    showOverlay(true);
    (startCode && myName ? joinBtn : nameIn).focus();
  }

  function renderBusy(text, onCancel) {
    card.textContent = '';
    put(...cardHeader(), el('p', { class: 'sg-busy', text }),
      onCancel ? el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost', type: 'button', onclick: onCancel }, 'Cancel')) : null);
    showOverlay(true);
  }

  /* ---------- host session (also used for solo) ---------- */

  function saveHost() {
    if (mode !== 'host' && mode !== 'solo') return;
    let snapshot = null;
    if (started && cfg.snapshot) { try { snapshot = cfg.snapshot(); } catch (e) { snapshot = null; } }
    sessSet(hostKey(), {
      mode, code, name: myName, options, mySeat, started, over, snapshot,
      seats: seats.map(s => s && { name: s.name, token: s.token || null, isHost: !!s.isHost, connected: !!s.connected }),
    });
  }

  async function restoreHost(saved) {
    mode = saved.mode;
    myName = saved.name || myName;
    options = { ...options, ...saved.options };
    mySeat = saved.mySeat || 0;
    seats = (saved.seats || []).map(s => s && { name: s.name, token: s.token, isHost: s.isHost, connected: s.isHost ? true : s.connected, connId: null, away: false });
    const resumeGame = !!(saved.started && saved.snapshot && cfg.onRestore);
    started = resumeGame;
    over = resumeGame && !!saved.over;
    if (mode === 'host') {
      code = saved.code;
      renderBusy('Reopening room ' + code + '…', () => teardown(true));
      const until = Date.now() + REOPEN_FOR_MS;
      try {
        await loadPeer();
        while (!peer) {
          try { peer = await openPeer(peerIdFor(code)); }
          catch (e) {
            if (e.type !== 'unavailable-id' || Date.now() > until || mode !== 'host') throw e;
            await new Promise(r => setTimeout(r, 3000));   // the old tab's registration has not expired yet
          }
        }
      } catch (e) {
        teardown(false);
        renderStart('Could not reopen room ' + saved.code + '. ' + friendlyError(e) + ' You can host a new room.');
        return;
      }
      if (mode !== 'host') { destroyPeer(); return; }
      wirePeerAsHost();
      // everyone who was in the room gets the grace period to find their way back
      seats.forEach((s, i) => { if (s && !s.isHost) markAway(i, true); });
      startHeartbeat();
      keepAwake(true);
    }
    if (resumeGame) {
      showOverlay(false);
      updateBar();
      try {
        cfg.onRestore(saved.snapshot, setupInfo());
      } catch (e) {
        started = false;
        over = false;
      }
      if (started) {
        if (over) markOver();
        toast(mode === 'host' ? 'Room ' + code + ' is back. Players are reconnecting.' : 'Game restored.');
        return;
      }
    }
    started = false;
    over = false;
    if (mode === 'host') renderHostLobby();
    else { mode = null; renderStart(); }
  }

  /* ---------- solo ---------- */

  function startSolo() {
    mode = 'solo';
    mySeat = 0;
    seats = Array(seatCount()).fill(null);
    seats[0] = { name: myName, isHost: true, connected: true };
    beginGame();
  }

  /* ---------- host ---------- */

  async function startHost() {
    mode = 'host';
    renderBusy('Opening a room…', () => teardown(true));
    try {
      await loadPeer();
      let lastErr = null;
      for (let tries = 0; tries < 5 && !peer; tries++) {
        const c = genCode();
        try { peer = await openPeer(peerIdFor(c)); code = c; }
        catch (e) { lastErr = e; if (e.type !== 'unavailable-id') break; }
      }
      if (!peer) throw lastErr || new Error('Could not open a room.');
    } catch (e) {
      teardown(false);
      renderStart(friendlyError(e));
      return;
    }
    if (mode !== 'host') { destroyPeer(); return; }
    wirePeerAsHost();
    mySeat = 0;
    seats = Array(seatCount()).fill(null);
    seats[0] = { name: myName, isHost: true, connected: true };
    startHeartbeat();
    keepAwake(true);
    renderHostLobby();
    saveHost();
  }

  function wirePeerAsHost() {
    peer.on('connection', onIncoming);
    watchSignal(peer);
    peer.on('error', e => { if (e.type === 'network' || e.type === 'server-error' || e.type === 'socket-error') console.warn('Matchmaking server unreachable; retrying.', e.type); });
  }

  function onIncoming(conn) {
    conn.on('open', () => conns.set(conn.connectionId, { conn, lastSeen: Date.now() }));
    conn.on('data', msg => onClientMessage(conn, msg));
    conn.on('close', () => dropConn(conn.connectionId));
    conn.on('error', () => dropConn(conn.connectionId));
  }

  function seatOfConn(connId) { return seats.findIndex(s => s && s.connId === connId); }

  function onClientMessage(conn, msg) {
    if (!msg || typeof msg !== 'object') return;
    const rec = conns.get(conn.connectionId);
    if (rec) rec.lastSeen = Date.now();
    else conns.set(conn.connectionId, { conn, lastSeen: Date.now() });
    if (msg.t === 'ping') { try { conn.send({ t: 'pong' }); } catch (e) { /* closing */ } return; }
    if (msg.t === 'hello') {
      const name = cleanName(msg.name) || 'Player';
      const tok = String(msg.token || '').slice(0, 64);
      let idx = tok ? seats.findIndex(s => s && !s.isHost && s.token === tok) : -1;
      if (idx >= 0) {
        // a returning player: same seat, same cards
        const s = seats[idx];
        if (s.connId && s.connId !== conn.connectionId) { const old = conns.get(s.connId); conns.delete(s.connId); if (old) try { old.conn.close(); } catch (e) { /* ignore */ } }
        clearGrace(idx);
        s.connId = conn.connectionId;
        s.away = false;
        s.name = name;
        conn.send({ t: 'welcome', seat: idx, code });
        if (started) {
          if (!s.connected) {
            s.connected = true;
            toast(esc(name) + ' is back.');
            cfg.onSeatStatus && cfg.onSeatStatus(idx, true);
          }
          conn.send(lobbyState());
          if (over) conn.send({ t: 'over' });
          publish();
        } else {
          s.connected = true;
          broadcastLobby();
          renderHostLobby();
        }
        saveHost();
        return;
      }
      if (started && !cfg.lateJoin) { conn.send({ t: 'reject', reason: 'This game has already started. Ask the host to go back to the lobby, then join again.' }); setTimeout(() => conn.close(), 500); return; }
      if (started) {
        // a party game that welcomes late arrivals: seat them and tell the game
        const free = fillOrder().find(i => !seats[i]);
        if (free == null) { conn.send({ t: 'reject', reason: 'This room is full.' }); setTimeout(() => conn.close(), 500); return; }
        seats[free] = { name, token: tok, connId: conn.connectionId, connected: true, away: false };
        conn.send({ t: 'welcome', seat: free, code });
        conn.send(lobbyState());
        toast(esc(name) + ' joined.');
        if (cfg.onPlayerJoined) cfg.onPlayerJoined(free, name);
        if (over) conn.send({ t: 'over' });
        publish();
        saveHost();
        return;
      }
      idx = fillOrder().find(i => !seats[i]);
      if (idx == null) { conn.send({ t: 'reject', reason: 'This room is full.' }); setTimeout(() => conn.close(), 500); return; }
      seats[idx] = { name, token: tok, connId: conn.connectionId, connected: true, away: false };
      conn.send({ t: 'welcome', seat: idx, code });
      toast(esc(name) + ' joined.');
      broadcastLobby();
      renderHostLobby();
      saveHost();
      return;
    }
    if (msg.t === 'act') {
      const idx = seatOfConn(conn.connectionId);
      if (idx >= 0 && started && msg.a && typeof msg.a === 'object') cfg.onAction(idx, msg.a);
      return;
    }
    if (msg.t === 'bye') {
      const idx = seatOfConn(conn.connectionId);
      conns.delete(conn.connectionId);
      try { conn.close(); } catch (e) { /* ignore */ }
      if (idx < 0) return;
      if (msg.leaving) { seats[idx].connId = null; expireSeat(idx, true); }
      else markAway(idx);   // a reload: keep the seat warm
    }
  }

  function dropConn(connId) {
    if (!conns.has(connId)) return;
    conns.delete(connId);
    const idx = seatOfConn(connId);
    if (idx >= 0) markAway(idx);
  }

  function clearGrace(idx) { clearTimeout(graceTimers.get(idx)); graceTimers.delete(idx); }

  /* Lost link: hold the seat for GRACE_MS. The game keeps treating the player as present
     (a short wait on their turn) so a brief drop never hands their cards to the computer. */
  function markAway(idx, quiet) {
    const s = seats[idx];
    if (!s || s.isHost) return;
    s.connId = null;
    s.away = true;
    clearGrace(idx);
    graceTimers.set(idx, setTimeout(() => expireSeat(idx, false), GRACE_MS));
    if (!quiet && started) toast(esc(s.name) + ' lost connection. Holding their seat…');
    if (started) updateBar(); else { broadcastLobby(); renderHostLobby(); }
    saveHost();
  }
  function expireSeat(idx, leftOnPurpose) {
    clearGrace(idx);
    const s = seats[idx];
    if (!s || s.isHost || s.connId) return;
    s.away = false;
    if (started) {
      if (s.connected) {
        s.connected = false;
        toast(esc(s.name) + (leftOnPurpose ? ' left.' : ' is still away.') + (cfg.bots === false ? ' They can rejoin with the same code.' : ' The computer is playing for them until they rejoin.'), 5000);
        cfg.onSeatStatus && cfg.onSeatStatus(idx, false);
        publish();
      }
    } else {
      seats[idx] = null;
      if (leftOnPurpose) toast(esc(s.name) + ' left.');
      broadcastLobby();
      renderHostLobby();
    }
    saveHost();
  }

  function lobbyState() {
    return {
      t: 'lobby', code, started,
      options: { ...options },
      seats: seats.map((s, i) => ({ label: seatLabel(i), name: s ? s.name : null, connected: !!(s && s.connected), away: !!(s && s.away), host: !!(s && s.isHost) })),
    };
  }
  function sendTo(idx, msg) {
    const s = seats[idx];
    if (!s || !s.connId) return;
    const rec = conns.get(s.connId);
    if (rec && rec.conn.open) { try { rec.conn.send(msg); } catch (e) { /* closed mid send */ } }
  }
  function broadcast(msg) { seats.forEach((s, i) => { if (s && !s.isHost) sendTo(i, msg); }); }
  function broadcastLobby() { if (mode === 'host') broadcast(lobbyState()); }

  function moveSeat(from, to) {
    if (from === to || to < 0 || to >= seatCount()) return;
    [seats[from], seats[to]] = [seats[to], seats[from]];
    [from, to].forEach(i => { if (graceTimers.has(i)) { clearGrace(i); if (seats[i] && seats[i].away) markAway(i, true); } });
    if (seats[to] && seats[to].isHost) mySeat = to;
    if (seats[from] && seats[from].isHost) mySeat = from;
    seats.forEach((s, i) => { if (s && !s.isHost) sendTo(i, { t: 'welcome', seat: i, code }); });
    broadcastLobby();
    renderHostLobby();
    saveHost();
  }

  function seatList(list, editable) {
    const ul = el('ul', { class: 'sg-seats' });
    list.forEach((s, i) => {
      const li = el('li', { class: s.name ? 'sg-seat sg-taken' : 'sg-seat' });
      li.append(el('span', { class: 'sg-seat-label', text: s.label }));
      li.append(el('span', { class: 'sg-seat-name', text: s.name ? s.name + (s.you ? ' (you)' : '') + (s.away ? ' (reconnecting)' : '') : (cfg.bots === false ? 'Open' : 'Computer') }));
      if (editable && s.name) {
        const sel = el('select', { 'aria-label': 'Move ' + s.name + ' to another seat' });
        list.forEach((t, j) => sel.append(el('option', { value: j, text: 'Move to ' + t.label, selected: i === j })));
        sel.addEventListener('change', () => moveSeat(i, Number(sel.value)));
        li.append(sel);
      }
      ul.append(li);
    });
    return ul;
  }

  /* Party games: just the people in the room, not a grid of empty seats. */
  function playerList(list, open) {
    const ul = el('ul', { class: 'sg-seats sg-players' });
    list.forEach(s => { if (s.name) ul.append(el('li', { class: 'sg-seat sg-taken' }, el('span', { class: 'sg-seat-name', text: s.name + (s.you ? ' (you)' : '') + (s.away ? ' (reconnecting)' : '') }))); });
    if (open > 0) ul.append(el('li', { class: 'sg-seat' }, el('span', { class: 'sg-seat-name', text: open + ' more can join' })));
    return ul;
  }

  function renderHostLobby() {
    if (mode !== 'host' || started) return;
    card.textContent = '';
    const link = shareLink();
    const copyBtn = el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: async () => {
      try { await navigator.clipboard.writeText(link); toast('Link copied.'); }
      catch (e) { toast('Copy failed. Share the code instead.'); }
    } }, 'Copy invite link');
    const list = seats.map((s, i) => ({ label: seatLabel(i), name: s ? s.name : null, away: !!(s && s.away), you: i === mySeat }));
    const humans = humanCount();
    const need = (typeof cfg.minPlayers === 'function' ? cfg.minPlayers({ ...options }) : cfg.minPlayers) || 1;
    const startLabel = humans < need ? `Waiting for players (${humans} of ${need})` : cfg.bots === false ? `Start with ${humans} player${humans === 1 ? '' : 's'}` : humans > 1 ? 'Start game' : 'Start (others can still join later rounds)';
    put(
      ...cardHeader(),
      el('p', { class: 'sg-label', text: 'Room code' }),
      el('div', { class: 'sg-code', 'aria-label': 'Room code ' + code.split('').join(' '), text: code }),
      el('div', { class: 'sg-row' }, copyBtn),
      el('p', { class: 'sg-hint', text: 'Others open ' + cfg.title + ' on their own device, choose Join and type this code.' }),
      optionControls(true),
      cfg.bots === false ? playerList(list, seats.length - humans) : seatList(list, true),
      el('div', { class: 'sg-row' },
        el('button', { class: 'sg-btn', type: 'button', disabled: humans < need, onclick: () => beginGame() }, startLabel),
      ),
      el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => teardown(true) }, 'Close room'))
    );
    showOverlay(true);
  }

  /* ---------- client ---------- */

  function startClient(c, resuming) {
    mode = 'client';
    code = c;
    const saved = sessGet(clientKey());
    token = saved && saved.code === c && saved.token ? saved.token : randomToken();
    everJoined = !!resuming;
    reconnecting = !!resuming;
    reconnectSince = resuming ? Date.now() : 0;
    attempt = 0;
    sessSet(clientKey(), { code: c, name: myName, token });
    renderBusy((resuming ? 'Rejoining room ' : 'Joining room ') + c + '…', () => teardown(true));
    connectOnce();
  }

  async function connectOnce() {
    if (mode !== 'client') return;
    clearTimeout(reconnectTimer);
    const my = ++attemptId;
    const failed = (e) => {
      if (my !== attemptId || mode !== 'client') return;
      attemptId++;
      if (hostConn) { try { hostConn.close(); } catch (x) { /* ignore */ } hostConn = null; }
      if (!everJoined) {
        // first join: a wrong code or no internet is the player's to fix, so say so
        const c = code;
        teardown(false);
        renderStart(e && e.type ? friendlyError(e) : 'Could not connect to room ' + c + '. Check the code and try again.', c);
        return;
      }
      scheduleRetry();
    };
    failAttempt = failed;
    try {
      await loadPeer();
      if (!peer || peer.destroyed || peer.disconnected) {
        destroyPeer();
        peer = await openPeer();
        const p = peer;
        watchSignal(p);
        p.on('error', e => { if (peer === p && e.type === 'peer-unavailable') failAttempt(e); });
      }
    } catch (e) { failed(e); return; }
    if (my !== attemptId || mode !== 'client') return;
    const conn = peer.connect(peerIdFor(code), { reliable: true });
    hostConn = conn;
    const openTimer = setTimeout(() => { if (!conn.open) failed(null); }, 12000);
    conn.on('open', () => {
      clearTimeout(openTimer);
      if (my !== attemptId || hostConn !== conn) { try { conn.close(); } catch (e) { /* stale */ } return; }
      lastHostSeen = Date.now();
      conn.send({ t: 'hello', name: myName, token });
      startHeartbeat();
    });
    conn.on('data', msg => { if (hostConn === conn) onHostMessage(msg); });
    conn.on('close', () => { clearTimeout(openTimer); if (hostConn === conn) lost(); });
    conn.on('error', () => { clearTimeout(openTimer); if (hostConn === conn) lost(); });
  }

  function lost() {
    if (mode !== 'client') return;
    if (hostConn) { const c = hostConn; hostConn = null; try { c.close(); } catch (e) { /* ignore */ } }
    if (!everJoined) return;   // handled by connectOnce's failure path
    if (!reconnecting) { reconnecting = true; reconnectSince = Date.now(); attempt = 0; }
    updateBar();
    if (!started) renderClientLobby();
    scheduleRetry();
  }

  function scheduleRetry() {
    clearTimeout(reconnectTimer);
    if (mode !== 'client') return;
    if (Date.now() - reconnectSince > RECONNECT_FOR_MS) {
      const c = code;
      teardown(false);
      renderStart('Could not get back into room ' + c + '. If the host still has the game open, press Join to try again.', c);
      return;
    }
    attempt++;
    const delay = Math.min(1000 * Math.pow(2, attempt - 1), 8000);
    reconnectTimer = setTimeout(connectOnce, delay);
    updateBar();
  }

  function onHostMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    lastHostSeen = Date.now();
    switch (msg.t) {
      case 'welcome':
        mySeat = Number(msg.seat) || 0;
        everJoined = true;
        if (reconnecting) { reconnecting = false; attempt = 0; if (gotFirstView) toast('Reconnected.'); }
        sessSet(clientKey(), { code, name: myName, token });
        keepAwake(true);
        updateBar();
        renderClientLobby();
        break;
      case 'lobby':
        clientLobby = msg; options = { ...msg.options }; started = !!msg.started;
        if (!started) { over = false; gotFirstView = false; renderClientLobby(); updateBar(); }
        break;
      case 'view':
        started = true;
        if (!gotFirstView) { gotFirstView = true; over = false; showOverlay(false); updateBar(); }
        cfg.onView(msg.v);
        break;
      case 'note': if (cfg.onNote) cfg.onNote(msg.text); else toast(msg.text); break;
      case 'ev': if (started && cfg.onEvent) cfg.onEvent(msg.e); break;
      case 'over': over = true; updateBar(); break;
      case 'again': over = false; gotFirstView = false; updateBar(); break;
      case 'reject': { teardown(false); renderStart(msg.reason || 'The host could not seat you.'); break; }
      case 'closed': { teardown(false); renderStart('The host closed the room.'); break; }
    }
  }

  function renderClientLobby() {
    if (mode !== 'client' || started) return;
    card.textContent = '';
    const lob = clientLobby;
    put(...cardHeader(), el('p', { class: 'sg-label', text: 'Room' }), el('div', { class: 'sg-code', text: code }));
    if (lob) {
      put(optionControls(false));
      const l = lob.seats.map((s, i) => ({ ...s, you: i === mySeat }));
      put(cfg.bots === false ? playerList(l, l.filter(s => !s.name).length) : seatList(l, false));
    }
    put(el('p', { class: 'sg-busy', text: reconnecting ? 'Connection lost. Reconnecting…' : 'You are in. Waiting for the host to start…' }),
      el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => teardown(true, true) }, 'Leave room')));
    showOverlay(true);
  }

  /* ---------- heartbeat ---------- */

  function startHeartbeat() {
    clearInterval(heartbeat);
    lastTick = Date.now();
    heartbeat = setInterval(beat, HEARTBEAT_MS);
  }
  function beat() {
    const now = Date.now();
    const frozen = now - lastTick > TIMEOUT_MS;   // this tab was asleep: give everyone a fresh window
    lastTick = now;
    if (mode === 'client') {
      if (frozen) lastHostSeen = now;
      if (hostConn && hostConn.open) {
        try { hostConn.send({ t: 'ping' }); } catch (e) { /* closing */ }
        if (now - lastHostSeen > TIMEOUT_MS) lost();
      }
    } else if (mode === 'host') {
      for (const [id, rec] of conns) {
        if (frozen) { rec.lastSeen = now; continue; }
        if (now - rec.lastSeen > TIMEOUT_MS) { try { rec.conn.close(); } catch (e) { /* ignore */ } dropConn(id); }
      }
    }
  }

  function onVisible() {
    if (document.visibilityState !== 'visible') return;
    if (inRoom()) keepAwake(true);
    if (mode === 'client') {
      if (reconnecting) { attempt = 0; connectOnce(); }
      else if (hostConn && hostConn.open) { try { hostConn.send({ t: 'ping' }); } catch (e) { lost(); } }
      else if (everJoined) lost();
    } else if (mode === 'host' && peer && peer.disconnected && !peer.destroyed) {
      try { peer.reconnect(); } catch (e) { /* the signal watcher keeps trying */ }
    }
  }

  /* ---------- game lifecycle ---------- */

  function setupInfo() {
    return {
      options: { ...options },
      mySeat,
      seats: seats.map(s => ({ name: s ? s.name : null, human: !!s, connected: !!(s && s.connected) })),
    };
  }

  function beginGame() {
    started = true;
    over = false;
    showOverlay(false);
    broadcastLobby();
    broadcast({ t: 'again' });
    updateBar();
    cfg.onStart(setupInfo());
    saveHost();
  }

  function backToLobby() {
    started = false;
    over = false;
    if (cfg.onStop) cfg.onStop();
    if (mode === 'host') {
      seats.forEach((s, i) => { if (s && !s.isHost && !s.connected && !s.away) seats[i] = null; });
      broadcastLobby();
      renderHostLobby();
      saveHost();
    } else {
      seats = [];
      mode = null;
      sessSet(hostKey(), null);
      renderStart();
    }
    updateBar();
  }

  /* toStart: show the start screen afterwards. leaving: the player chose to leave (no grace period). */
  function teardown(toStart, leaving) {
    if (mode === 'host') broadcast({ t: 'closed' });
    if (mode === 'client' && hostConn && hostConn.open) { try { hostConn.send({ t: 'bye', leaving: true }); } catch (e) { /* ignore */ } }
    clearInterval(heartbeat);
    clearTimeout(reconnectTimer);
    graceTimers.forEach(t => clearTimeout(t));
    graceTimers.clear();
    attemptId++;
    const hc = hostConn;
    hostConn = null;
    if (hc) setTimeout(() => { try { hc.close(); } catch (e) { /* ignore */ } }, 50);
    destroyPeer();
    conns.clear();
    if (started && cfg.onStop) cfg.onStop();
    if (cfg) { sessSet(hostKey(), null); sessSet(clientKey(), null); }
    keepAwake(false);
    mode = null; code = null; started = false; over = false; seats = []; clientLobby = null; gotFirstView = false; mySeat = 0;
    reconnecting = false; everJoined = false; token = null;
    updateBar();
    if (toStart) renderStart();
  }

  function updateBar() {
    if (!bar) return;
    bar.textContent = '';
    if (!started) { bar.hidden = true; document.body.classList.remove('sg-has-bar'); return; }
    bar.hidden = false;
    document.body.classList.add('sg-has-bar');
    bar.append(el('a', { class: 'sg-bar-home', href: backUrl(), title: 'Back to ' + backLabel(), 'aria-label': 'Back to ' + backLabel(), text: '\u2190' }));
    if (mode === 'client' && reconnecting) {
      bar.append(el('span', { class: 'sg-bar-room sg-bar-warn', role: 'status', text: 'Reconnecting to ' + code + '…' }));
      bar.append(el('button', { class: 'sg-btn sg-small', type: 'button', onclick: () => { attempt = 0; connectOnce(); } }, 'Retry'));
      bar.append(el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => teardown(true, true) }, 'Stop'));
      return;
    }
    if (mode === 'host' || mode === 'client') {
      const online = mode === 'host' ? seats.filter(s => s && s.connected && !s.away).length : null;
      const waiting = mode === 'host' ? seats.filter(s => s && s.away).length : 0;
      bar.append(el('span', { class: 'sg-bar-room', text: 'Room ' + code + (online ? ' · ' + online + ' online' : '') + (waiting ? ' · ' + waiting + ' reconnecting' : '') }));
    } else bar.append(el('span', { class: 'sg-bar-room', text: 'Solo' }));
    if (over) {
      if (mode === 'client') bar.append(el('span', { class: 'sg-bar-wait', text: 'Waiting for the host…' }));
      else {
        bar.append(el('button', { class: 'sg-btn sg-small', type: 'button', onclick: () => beginGame() }, 'Play again'));
        bar.append(el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: backToLobby }, mode === 'solo' ? 'Change options' : 'Lobby'));
      }
    } else if (mode !== 'client') {
      bar.append(el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => {
        if (confirm('End this game and go back to the lobby?')) backToLobby();
      } }, 'End game'));
    } else {
      bar.append(el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => {
        if (confirm(cfg.bots === false ? 'Leave this room? You can rejoin with the same code.' : 'Leave this room? The computer will play your seat.')) teardown(true, true);
      } }, 'Leave'));
    }
  }

  /* ---------- public API ---------- */

  function publish() {
    if (!started || mode === 'client' || !mode) return;
    seats.forEach((s, i) => {
      if (s && !s.isHost && s.connId) sendTo(i, { t: 'view', v: cfg.viewFor(i) });
    });
    cfg.onView(cfg.viewFor(mySeat));
    if (mode === 'host') updateBar();
    saveHost();
  }

  function act(action, quiet) {
    if (mode === 'client') {
      if (hostConn && hostConn.open) hostConn.send({ t: 'act', a: action });
      else if (!quiet) toast('Reconnecting. Try that again in a moment.');
    } else if (started) cfg.onAction(mySeat, action);
  }

  function notify(seat, html) {
    if (seat === mySeat && mode !== 'client') { if (cfg.onNote) cfg.onNote(html); else toast(html); }
    else if (mode === 'host') sendTo(seat, { t: 'note', text: html });
  }

  /* Host only: a light, fire and forget message to every screen, for things that change many
     times a second (pen strokes, a live cursor) and should not resend the whole view.
     opts.except: a seat to skip (the one that sent it). opts.local: false to skip the host's own screen.
     Anything a player must not miss belongs in the game state and the next publish() as well. */
  function emit(e, opts = {}) {
    if (!started || mode === 'client' || !mode) return;
    seats.forEach((s, i) => { if (s && !s.isHost && s.connId && i !== opts.except) sendTo(i, { t: 'ev', e }); });
    if (opts.local !== false && opts.except !== mySeat && cfg.onEvent) cfg.onEvent(e);
  }

  function markOver() {
    if (mode === 'client') return;
    over = true;
    broadcast({ t: 'over' });
    updateBar();
    saveHost();
  }

  function init(c) {
    cfg = c;
    myName = store('jgl.sg.name') || '';
    normalizeOptions();
    buildShell();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onVisible);
    window.addEventListener('pagehide', () => {
      // A reload or a closed tab. The host does not close the room (it may be back in a moment);
      // a joiner says goodbye without leaving, so its seat is held.
      if (mode === 'client' && hostConn && hostConn.open) { try { hostConn.send({ t: 'bye' }); } catch (e) { /* ignore */ } }
      if (mode === 'host' || mode === 'solo') saveHost();
    });
    // Pick up where this tab left off, if the browser reloaded it mid game.
    const host = sessGet(hostKey());
    const client = !host && sessGet(clientKey());
    if (host && (host.mode === 'host' || (host.mode === 'solo' && host.started))) { restoreHost(host); return; }
    if (client && client.code) { myName = client.name || myName; startClient(client.code, true); return; }
    renderStart();
  }

  window.SGRoom = {
    init, publish, act, notify, emit, markOver, toast, safeHTML, esc,
    get isHost() { return mode === 'host' || mode === 'solo'; },
    get mode() { return mode; },
    get mySeat() { return mySeat; },
    // For the automated tests: cut this device's links without saying goodbye, as a dead network would.
    _testDrop() {
      if (mode === 'client' && hostConn) { const c = hostConn; try { c.peerConnection && c.peerConnection.close(); } catch (e) { /* ignore */ } try { c.close(); } catch (e) { /* ignore */ } }
      if (mode === 'host') for (const [, rec] of conns) { try { rec.conn.peerConnection && rec.conn.peerConnection.close(); } catch (e) { /* ignore */ } }
    },
  };
})();
