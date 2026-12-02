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
 *
 * Transport is PeerJS (WebRTC). The public PeerJS server only introduces the
 * browsers to each other; game data then goes browser to browser. Nothing is
 * stored anywhere. PeerJS is loaded only when someone hosts or joins.
 */
(function () {
  'use strict';

  const SCRIPT_URL = document.currentScript && document.currentScript.src;
  const PEER_SRC = new URL('vendor/peerjs.min.js', SCRIPT_URL || location.href).href;
  const HUB_URL = new URL('../index.html', SCRIPT_URL || location.href).href;
  const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const HEARTBEAT_MS = 4000;
  const TIMEOUT_MS = 16000;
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
  let seats = [];           // host: index -> null (computer) | { name, token, connId, connected, isHost }
  const conns = new Map();  // host: connId -> { conn, lastSeen }
  let hostConn = null;      // client
  let lastHostSeen = 0;
  let heartbeat = null;
  let clientLobby = null;   // client: last lobby message
  let gotFirstView = false;

  /* ---------- small helpers ---------- */

  const $ = (sel, root) => (root || document).querySelector(sel);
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
  function sstore(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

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
      const fail = e => { p.off('open', ok); rej(e); };
      const ok = () => { p.off('error', fail); res(p); };
      p.once('open', ok);
      p.once('error', fail);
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
      el('a', { class: 'sg-back', href: HUB_URL, text: '← Science Games' }),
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

  function optionControls(editable) {
    const box = el('div', { class: 'sg-options' });
    for (const o of cfg.options || []) {
      const id = 'sg-opt-' + o.id;
      const sel = el('select', { id, disabled: !editable });
      for (const [v, label] of o.choices) sel.append(el('option', { value: v, text: label, selected: String(options[o.id]) === String(v) }));
      sel.addEventListener('change', () => onOptionChange(o.id, sel.value, sel));
      box.append(el('label', { for: id }, o.label), sel);
    }
    return box;
  }
  function onOptionChange(id, value, sel) {
    const prev = options[id];
    options[id] = value;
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
    }
    store('jgl.sg.' + cfg.gameId + '.' + id, value);
  }

  /* ---------- start screen ---------- */

  function renderStart(errorText) {
    card.textContent = '';
    const nameIn = el('input', { id: 'sg-name', type: 'text', maxlength: '16', placeholder: 'Your name', autocomplete: 'nickname', value: myName });
    const codeIn = el('input', { id: 'sg-code', type: 'text', maxlength: '4', placeholder: 'CODE', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', class: 'sg-code-in', value: qs.get('join') ? qs.get('join').toUpperCase() : '' });
    codeIn.addEventListener('input', () => { codeIn.value = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
    const takeName = () => {
      myName = cleanName(nameIn.value);
      if (!myName) { nameIn.focus(); toast('Type your name first.'); return false; }
      store('jgl.sg.name', myName);
      return true;
    };
    const soloBtn = el('button', { class: 'sg-btn', type: 'button', onclick: () => { if (takeName()) startSolo(); } }, 'Play solo');
    const hostBtn = el('button', { class: 'sg-btn sg-btn-alt', type: 'button', onclick: () => { if (takeName()) startHost(); } }, 'Host a room');
    const joinBtn = el('button', { class: 'sg-btn sg-btn-alt', type: 'button', onclick: () => {
      if (!takeName()) return;
      const c = codeIn.value.trim().toUpperCase();
      if (c.length !== 4) { codeIn.focus(); toast('Room codes are 4 characters.'); return; }
      startClient(c);
    } }, 'Join');
    nameIn.addEventListener('keydown', e => { if (e.key === 'Enter') (codeIn.value.length === 4 ? joinBtn : soloBtn).click(); });
    codeIn.addEventListener('keydown', e => { if (e.key === 'Enter') joinBtn.click(); });

    put(
      ...cardHeader(cfg.tagline),
      errorText ? el('p', { class: 'sg-error', role: 'alert', text: errorText }) : null,
      el('label', { for: 'sg-name', class: 'sg-label' }, 'Your name'),
      nameIn,
      optionControls(true),
      el('div', { class: 'sg-row' }, soloBtn),
      el('div', { class: 'sg-divider' }, el('span', { text: 'play with others' })),
      el('div', { class: 'sg-row' }, hostBtn),
      el('div', { class: 'sg-row sg-join' }, codeIn, joinBtn),
      el('p', { class: 'sg-hint', text: 'Host on one device, then everyone else opens this same game and joins with the code. Empty seats are played by the computer.' })
    );
    showOverlay(true);
    (qs.get('join') && myName ? joinBtn : nameIn).focus();
  }

  function renderBusy(text, onCancel) {
    card.textContent = '';
    put(...cardHeader(), el('p', { class: 'sg-busy', text }),
      onCancel ? el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost', type: 'button', onclick: onCancel }, 'Cancel')) : null);
    showOverlay(true);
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
      for (let attempt = 0; attempt < 5 && !peer; attempt++) {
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
    peer.on('connection', onIncoming);
    peer.on('disconnected', () => { if (peer && !peer.destroyed) peer.reconnect(); });
    peer.on('error', e => { if (e.type === 'network' || e.type === 'server-error') toast('Matchmaking server unreachable. Players already in the room can keep playing.'); });
    mySeat = 0;
    seats = Array(seatCount()).fill(null);
    seats[0] = { name: myName, isHost: true, connected: true };
    startHeartbeat();
    renderHostLobby();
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
    if (msg.t === 'ping') { conn.send({ t: 'pong' }); return; }
    if (msg.t === 'hello') {
      const name = cleanName(msg.name) || 'Player';
      const token = String(msg.token || '').slice(0, 64);
      let idx = token ? seats.findIndex(s => s && !s.isHost && s.token === token) : -1;
      if (idx >= 0) {
        const s = seats[idx];
        if (s.connId && s.connId !== conn.connectionId) { const old = conns.get(s.connId); if (old) old.conn.close(); conns.delete(s.connId); }
        s.connId = conn.connectionId;
        s.connected = true;
        s.name = name;
        conn.send({ t: 'welcome', seat: idx, code });
        if (started) {
          toast(esc(name) + ' is back.');
          cfg.onSeatStatus && cfg.onSeatStatus(idx, true);
          if (over) conn.send({ t: 'over' });
          publish();
        }
        broadcastLobby();
        if (!started) renderHostLobby();
        return;
      }
      if (started) { conn.send({ t: 'reject', reason: 'This game has already started. Ask the host to go back to the lobby, then join again.' }); setTimeout(() => conn.close(), 500); return; }
      idx = fillOrder().find(i => !seats[i]);
      if (idx == null) { conn.send({ t: 'reject', reason: 'This room is full.' }); setTimeout(() => conn.close(), 500); return; }
      seats[idx] = { name, token, connId: conn.connectionId, connected: true };
      conn.send({ t: 'welcome', seat: idx, code });
      toast(esc(name) + ' joined.');
      broadcastLobby();
      renderHostLobby();
      return;
    }
    if (msg.t === 'act') {
      const idx = seatOfConn(conn.connectionId);
      if (idx >= 0 && started && msg.a && typeof msg.a === 'object') cfg.onAction(idx, msg.a);
      return;
    }
    if (msg.t === 'bye') { conn.close(); dropConn(conn.connectionId); }
  }

  function dropConn(connId) {
    if (!conns.has(connId)) return;
    conns.delete(connId);
    const idx = seatOfConn(connId);
    if (idx < 0) return;
    const s = seats[idx];
    if (started) {
      s.connected = false;
      s.connId = null;
      toast(esc(s.name) + ' disconnected. The computer is playing for them until they rejoin.', 5000);
      cfg.onSeatStatus && cfg.onSeatStatus(idx, false);
      publish();
    } else {
      seats[idx] = null;
      toast(esc(s.name) + ' left.');
      broadcastLobby();
      renderHostLobby();
    }
  }

  function lobbyState() {
    return {
      t: 'lobby', code, started,
      options: { ...options },
      seats: seats.map((s, i) => ({ label: seatLabel(i), name: s ? s.name : null, connected: !!(s && s.connected), host: !!(s && s.isHost) })),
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
    if (seats[to] && seats[to].isHost) mySeat = to;
    if (seats[from] && seats[from].isHost) mySeat = from;
    seats.forEach((s, i) => { if (s && !s.isHost) sendTo(i, { t: 'welcome', seat: i, code }); });
    broadcastLobby();
    renderHostLobby();
  }

  function seatList(list, editable) {
    const ul = el('ul', { class: 'sg-seats' });
    list.forEach((s, i) => {
      const li = el('li', { class: s.name ? 'sg-seat sg-taken' : 'sg-seat' });
      li.append(el('span', { class: 'sg-seat-label', text: s.label }));
      li.append(el('span', { class: 'sg-seat-name', text: s.name ? s.name + (s.you ? ' (you)' : '') : 'Computer' }));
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

  function renderHostLobby() {
    if (mode !== 'host' || started) return;
    card.textContent = '';
    const link = shareLink();
    const copyBtn = el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: async () => {
      try { await navigator.clipboard.writeText(link); toast('Link copied.'); }
      catch (e) { toast('Copy failed. Share the code instead.'); }
    } }, 'Copy invite link');
    const list = seats.map((s, i) => ({ label: seatLabel(i), name: s ? s.name : null, you: i === mySeat }));
    const humans = seats.filter(Boolean).length;
    put(
      ...cardHeader(),
      el('p', { class: 'sg-label', text: 'Room code' }),
      el('div', { class: 'sg-code', 'aria-label': 'Room code ' + code.split('').join(' '), text: code }),
      el('div', { class: 'sg-row' }, copyBtn),
      el('p', { class: 'sg-hint', text: 'Others open ' + cfg.title + ' on their own device, choose Join and type this code.' }),
      optionControls(true),
      seatList(list, true),
      el('div', { class: 'sg-row' },
        el('button', { class: 'sg-btn', type: 'button', onclick: () => beginGame() }, humans > 1 ? 'Start game' : 'Start (others can still join later rounds)'),
      ),
      el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => teardown(true) }, 'Close room'))
    );
    showOverlay(true);
  }

  /* ---------- client ---------- */

  async function startClient(c) {
    mode = 'client';
    code = c;
    renderBusy('Joining room ' + c + '…', () => teardown(true));
    const tokenKey = 'jgl.sg.token.' + cfg.gameId + '.' + c;
    let token = sstore(tokenKey);
    if (!token) { token = randomToken(); sstore(tokenKey, token); }
    try {
      await loadPeer();
      peer = await openPeer();
    } catch (e) { teardown(false); renderStart(friendlyError(e)); return; }
    let opened = false;
    const failTimer = setTimeout(() => { if (!opened) { teardown(false); renderStart('Could not connect to room ' + c + '. Check the code and try again.'); } }, 15000);
    peer.on('error', e => {
      if (!opened) { clearTimeout(failTimer); teardown(false); renderStart(friendlyError(e)); }
    });
    peer.on('disconnected', () => { if (peer && !peer.destroyed) peer.reconnect(); });
    hostConn = peer.connect(peerIdFor(c), { reliable: true });
    hostConn.on('open', () => {
      opened = true;
      clearTimeout(failTimer);
      lastHostSeen = Date.now();
      hostConn.send({ t: 'hello', name: myName, token });
      startHeartbeat();
    });
    hostConn.on('data', onHostMessage);
    hostConn.on('close', () => { if (mode === 'client') hostGone(); });
  }

  function onHostMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    lastHostSeen = Date.now();
    switch (msg.t) {
      case 'welcome': mySeat = Number(msg.seat) || 0; renderClientLobby(); break;
      case 'lobby': clientLobby = msg; options = { ...msg.options }; started = !!msg.started; if (!started) { over = false; gotFirstView = false; renderClientLobby(); } break;
      case 'view':
        started = true;
        if (!gotFirstView) { gotFirstView = true; over = false; showOverlay(false); updateBar(); }
        cfg.onView(msg.v);
        break;
      case 'note': if (cfg.onNote) cfg.onNote(msg.text); else toast(msg.text); break;
      case 'over': over = true; updateBar(); break;
      case 'again': over = false; gotFirstView = false; updateBar(); break;
      case 'reject': teardown(false); renderStart(msg.reason || 'The host could not seat you.'); break;
      case 'closed': teardown(false); renderStart('The host closed the room.'); break;
    }
  }

  function renderClientLobby() {
    if (mode !== 'client' || started) return;
    card.textContent = '';
    const lob = clientLobby;
    put(...cardHeader(), el('p', { class: 'sg-label', text: 'Room' }), el('div', { class: 'sg-code', text: code }));
    if (lob) {
      put(optionControls(false));
      put(seatList(lob.seats.map((s, i) => ({ ...s, you: i === mySeat })), false));
    }
    put(el('p', { class: 'sg-busy', text: 'You are in. Waiting for the host to start…' }),
      el('div', { class: 'sg-row' }, el('button', { class: 'sg-btn sg-btn-ghost sg-small', type: 'button', onclick: () => teardown(true) }, 'Leave room')));
    showOverlay(true);
  }

  function hostGone() {
    teardown(false);
    renderStart('Lost the connection to the host. If the host still has the game open, join again with the same code to take your seat back.');
  }

  /* ---------- heartbeat ---------- */

  function startHeartbeat() {
    clearInterval(heartbeat);
    heartbeat = setInterval(() => {
      const now = Date.now();
      if (mode === 'client' && hostConn) {
        if (hostConn.open) hostConn.send({ t: 'ping' });
        if (now - lastHostSeen > TIMEOUT_MS) hostGone();
      } else if (mode === 'host') {
        for (const [id, rec] of conns) if (now - rec.lastSeen > TIMEOUT_MS) { try { rec.conn.close(); } catch (e) { /* ignore */ } dropConn(id); }
      }
    }, HEARTBEAT_MS);
  }

  /* ---------- game lifecycle ---------- */

  function beginGame() {
    started = true;
    over = false;
    showOverlay(false);
    broadcastLobby();
    broadcast({ t: 'again' });
    updateBar();
    cfg.onStart({
      options: { ...options },
      mySeat,
      seats: seats.map(s => ({ name: s ? s.name : null, human: !!s, connected: !!(s && s.connected) })),
    });
  }

  function backToLobby() {
    started = false;
    over = false;
    if (cfg.onStop) cfg.onStop();
    if (mode === 'host') {
      seats.forEach((s, i) => { if (s && !s.isHost && !s.connected) seats[i] = null; });
      broadcastLobby();
      renderHostLobby();
    } else {
      seats = [];
      mode = null;
      renderStart();
    }
    updateBar();
  }

  function teardown(toStart) {
    if (mode === 'host') broadcast({ t: 'closed' });
    if (mode === 'client' && hostConn && hostConn.open) { try { hostConn.send({ t: 'bye' }); } catch (e) { /* ignore */ } }
    clearInterval(heartbeat);
    const p = peer;
    peer = null;
    hostConn = null;
    conns.clear();
    if (p) setTimeout(() => { try { p.destroy(); } catch (e) { /* ignore */ } }, 200);
    if (started && cfg.onStop) cfg.onStop();
    mode = null; code = null; started = false; over = false; seats = []; clientLobby = null; gotFirstView = false; mySeat = 0;
    updateBar();
    if (toStart) renderStart();
  }

  function updateBar() {
    bar.textContent = '';
    if (!started) { bar.hidden = true; document.body.classList.remove('sg-has-bar'); return; }
    bar.hidden = false;
    document.body.classList.add('sg-has-bar');
    bar.append(el('a', { class: 'sg-bar-home', href: HUB_URL, title: 'Back to Science Games', 'aria-label': 'Back to Science Games', text: '←' }));
    if (mode === 'host' || mode === 'client') {
      const online = mode === 'host' ? seats.filter(s => s && s.connected).length : null;
      bar.append(el('span', { class: 'sg-bar-room', text: 'Room ' + code + (online ? ' · ' + online + ' online' : '') }));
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
        if (confirm('Leave this room? The computer will play your seat.')) teardown(true);
      } }, 'Leave'));
    }
  }

  /* ---------- public API ---------- */

  function publish() {
    if (!started || mode === 'client' || !mode) return;
    seats.forEach((s, i) => {
      if (s && !s.isHost && s.connected) sendTo(i, { t: 'view', v: cfg.viewFor(i) });
    });
    cfg.onView(cfg.viewFor(mySeat));
    if (mode === 'host') updateBar();
  }

  function act(action) {
    if (mode === 'client') { if (hostConn && hostConn.open) hostConn.send({ t: 'act', a: action }); }
    else if (started) cfg.onAction(mySeat, action);
  }

  function notify(seat, html) {
    if (seat === mySeat && mode !== 'client') { if (cfg.onNote) cfg.onNote(html); else toast(html); }
    else if (mode === 'host') sendTo(seat, { t: 'note', text: html });
  }

  function markOver() {
    if (mode === 'client') return;
    over = true;
    broadcast({ t: 'over' });
    updateBar();
  }

  function init(c) {
    cfg = c;
    myName = store('jgl.sg.name') || '';
    for (const o of cfg.options || []) {
      const saved = store('jgl.sg.' + cfg.gameId + '.' + o.id);
      options[o.id] = saved != null && o.choices.some(ch => String(ch[0]) === saved) ? saved : String(o.value);
    }
    buildShell();
    window.addEventListener('beforeunload', () => {
      if (mode === 'host') broadcast({ t: 'closed' });
      if (mode === 'client' && hostConn && hostConn.open) { try { hostConn.send({ t: 'bye' }); } catch (e) { /* ignore */ } }
    });
    renderStart();
  }

  window.SGRoom = {
    init, publish, act, notify, markOver, toast, safeHTML, esc,
    get isHost() { return mode === 'host' || mode === 'solo'; },
    get mode() { return mode; },
    get mySeat() { return mySeat; },
  };
})();
