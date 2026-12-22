/* =========================================================
   Secondary Studio: sync across devices
   A sync code carries his progress (the jgl.sec key) between
   his iPad, his phone and Harman's phone, through one small
   Worker on Harman's Cloudflare account (secondary/sync/).

   Encrypted on the device: the code makes an AES-GCM key
   (PBKDF2, 210 000 rounds), the progress is gzipped and sealed
   with it, and only the ciphertext is sent. Two hashes of the
   code name the locker and prove the code; neither reveals it.
   The Gemini key, the map's focus, "Open every lesson", and
   where he left off stay on each device.

   Merging never loses finished work. Each device keeps a copy
   of the last state it agreed with the locker (jgl.sync.base),
   so a three way merge can tell what changed on which side:
   a change on one side wins; a change on both is settled by
   the rules below (finished lessons and investigations keep
   their first finish, schedules take the latest review, the
   lab book takes the union).
   ========================================================= */
(function (global) {
  'use strict';
  const S = global.Studio;
  const KEY = 'jgl.sec', CONF = 'jgl.sync', BASE = 'jgl.sync.base';
  const LIVE = 'https://studio-sync.harmanjohll-fb7.workers.dev';
  const ALPHA = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';   // Crockford's base 32: no I, L, O or U
  const CODE = /^[0-9A-HJKMNP-TV-Z]{12}$/;
  const isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const inPreview = () => !!(global.claude && typeof global.claude.use === 'function');

  const ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } },
    set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } },
  };
  // Tests on localhost may point at a locker run by wrangler dev; the live site never can.
  const endpoint = () => (isLocal && ls.get(CONF + '.url')) || LIVE;
  const conf = () => { const c = ls.get(CONF); return c && CODE.test(c.code || '') ? c : null; };

  /* ---------- the code ---------- */
  const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => ALPHA[x & 31]).join('');
  const norm = (s) => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  const show = (c) => c.replace(/(.{4})(?=.)/g, '$1 ');

  /* ---------- crypto ---------- */
  const te = new TextEncoder(), td = new TextDecoder();
  const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', te.encode(s)));
  const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const gz = async (u8, T) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new T('gzip'))).arrayBuffer());
  const fail = (code, extra) => Object.assign(new Error(code), { code }, extra || {});
  let keys = null;
  async function keysFor(code) {
    if (keys && keys.code === code) return keys;
    const raw = await crypto.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: te.encode('jgl.sec locker v1'), iterations: 210000, hash: 'SHA-256' },
      raw, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    keys = { code, key, id: await sha('jgl.sec locker id v1:' + code), auth: await sha('jgl.sec locker key v1:' + code) };
    return keys;
  }
  async function seal(obj, k) {
    let bytes = te.encode(JSON.stringify(obj)), z = 0;
    if (global.CompressionStream) { try { bytes = await gz(bytes, CompressionStream); z = 1; } catch (_) {} }
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(k.id) }, k.key, bytes);
    return JSON.stringify({ v: 1, z, iv: b64(iv), ct: b64(new Uint8Array(ct)) });
  }
  async function unseal(text, k) {
    let e;
    try { e = JSON.parse(text); } catch (_) { throw fail('format'); }
    if (!e || e.v !== 1) throw fail('format');
    let bytes;
    try { bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(e.iv), additionalData: te.encode(k.id) }, k.key, unb64(e.ct))); } catch (_) { throw fail('locked'); }
    if (e.z) { if (!global.DecompressionStream) throw fail('old'); bytes = await gz(bytes, DecompressionStream); }
    return JSON.parse(td.decode(bytes));
  }

  /* ---------- what travels ---------- */
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const STAY = { map: 1 };          // whole namespaces kept on each device
  const ME = ['name', 'class'];     // of `me`, only the name and what his class is doing travel
  function pick(all) {
    const out = {};
    Object.keys(all || {}).forEach((ns) => {
      if (STAY[ns] || !isObj(all[ns])) return;
      if (ns === 'me') { const m = {}; ME.forEach((k) => { if (k in all.me) m[k] = all.me[k]; }); if (Object.keys(m).length) out.me = m; return; }
      out[ns] = all[ns];
    });
    return out;
  }
  const readAll = () => ls.get(KEY) || {};
  function apply(merged) {
    const all = readAll();
    Object.keys(all).forEach((ns) => { if (!STAY[ns] && ns !== 'me') delete all[ns]; });
    Object.keys(merged).forEach((ns) => { if (ns === 'me') all.me = Object.assign({}, all.me, merged.me); else all[ns] = merged[ns]; });
    return ls.set(KEY, all);   // straight to storage, so it does not schedule another push
  }

  /* ---------- the merge ---------- */
  function stable(v) {
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    if (isObj(v)) return '{' + Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
    return v === undefined ? 'null' : JSON.stringify(v);
  }
  const eq = (a, b) => stable(a) === stable(b);
  const ISO = /^\d{4}-\d\d-\d\d/;
  /** Both sides changed a value with no rule of its own: keep the more, never the less. */
  function leaf(l, r) {
    if (l == null) return r;
    if (r == null) return l;
    if (typeof l === 'number' && typeof r === 'number') return Math.max(l, r);
    if (typeof l === 'boolean' && typeof r === 'boolean') return l || r;
    if (typeof l === 'string' && typeof r === 'string') return ISO.test(l) && ISO.test(r) ? (r > l ? r : l) : (r.length > l.length ? r : l);
    if (Array.isArray(l) && Array.isArray(r)) return r.length > l.length ? r : l;
    if (isObj(r) && !isObj(l)) return r;
    return l;
  }
  const newer = (f) => (l, r) => (!isObj(l) ? r : !isObj(r) ? l : f(r) > f(l) ? r : l);
  /** A finished lesson or investigation: keep its first finish, its latest repeat, and the newer answers. */
  function finished(l, r) {
    if (!isObj(l)) return r;
    if (!isObj(r)) return l;
    const stamp = (x) => x.again || x.done || '';
    const out = Object.assign({}, stamp(r) > stamp(l) ? r : l);
    const times = [l.done, l.again, r.done, r.again].filter(Boolean).sort();
    if (times.length) { out.done = times[0]; if (times.length > 1 && times[times.length - 1] !== times[0]) out.again = times[times.length - 1]; }
    if (!(l.known && r.known)) delete out.known;   // shown in a check on one device, gone through on the other: gone through
    return out;
  }
  /** A lesson's check: every miss counts, wherever it was made. */
  function checked(l, r) {
    if (!isObj(l)) return r;
    if (!isObj(r)) return l;
    const missed = [...new Set([].concat(l.missed || [], r.missed || []))].sort((a, b) => a - b);
    const out = { at: (r.at || '') > (l.at || '') ? r.at : l.at, missed };
    if (l.shut || r.shut || missed.length > 1) out.shut = true;
    return out;
  }
  /** A question in parts: the newer go, the best marks and the larger count. */
  function sat(l, r) {
    if (!isObj(l)) return r;
    if (!isObj(r)) return l;
    return Object.assign({}, (r.at || '') > (l.at || '') ? r : l, { best: Math.max(l.best || 0, r.best || 0), n: Math.max(l.n || 0, r.n || 0) });
  }
  /** An investigation half done: keep the one further on. */
  const draft = (l, r) => (!isObj(l) ? r : !isObj(r) ? l : (r.i || 0) > (l.i || 0) ? r : l);
  /** The lab book's questions: the union, newest first, minus any deleted on one side and untouched on the other. */
  function bookList(l, r, b) {
    const id = (e) => (e ? e.t + '/' + e.i : '');
    const map = (a) => new Map((Array.isArray(a) ? a : []).map((e) => [id(e), e]));
    const L = map(l), R = map(r), B = map(b), out = [];
    new Set([...L.keys(), ...R.keys()]).forEach((k) => {
      const x = L.get(k), y = R.get(k), o = B.get(k);
      const v = x && y ? ((y.at || '') > (x.at || '') ? y : x) : x ? (o && eq(x, o) ? null : x) : (o && eq(y, o) ? null : y);
      if (v) out.push(v);
    });
    return out.sort((p, q) => String(q.at || '').localeCompare(String(p.at || ''))).slice(0, 60);
  }
  function rule(path) {
    const [ns, k] = path;
    if (path.length !== 2) return null;
    if (ns === 'me') return k === 'class' ? newer((x) => x.at || '') : null;
    if (ns === 'lessons') return finished;
    if (ns === 'checks') return checked;
    if (ns === 'paper') return String(k).startsWith('draft:') ? draft : sat;
    if (ns === 'inquiry') return String(k).startsWith('draft:') ? draft : finished;
    if (ns === 'review') return k === 'wrote' ? null : k === 'last' ? newer((x) => x.day || '') : newer((x) => (x.last || '') + String(1e6 + (x.seen || 0)));
    if (ns === 'quiz') return newer((x) => x.at || '');
    if (ns === 'notebook') return k === 'list' ? bookList : newer((x) => x.at || '');
    if (ns === 'mindmap') return newer((x) => x.at || '');
    return null;
  }
  /** Three way merge of base (last agreed), l (this device) and r (the locker). */
  function merge3(b, l, r, path) {
    path = path || [];
    if (eq(l, r)) return l;
    if (b !== undefined && eq(l, b)) return r;
    if (b !== undefined && eq(r, b)) return l;
    const f = rule(path);
    if (f) return f(l, r, b);
    if (isObj(l) && isObj(r)) {
      const out = {};
      new Set([...Object.keys(l), ...Object.keys(r)]).forEach((k) => {
        const v = merge3(isObj(b) ? b[k] : undefined, l[k], r[k], path.concat(k));
        if (v !== undefined) out[k] = v;
      });
      return out;
    }
    return leaf(l, r);
  }

  /* ---------- talking to the locker ---------- */
  async function call(method, k, body, keepalive) {
    const res = await fetch(endpoint() + '/v1/locker', {
      method, cache: 'no-store', keepalive: !!keepalive,
      headers: Object.assign({ 'X-Locker': k.id, 'X-Locker-Key': k.auth }, body ? { 'Content-Type': 'application/json' } : {}),
      body: body ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try { data = (await res.json()) || {}; } catch (_) {}
    return { status: res.status, data };
  }
  const readBase = (code) => { const b = ls.get(BASE); return b && b.code === code && isObj(b.state) ? b : null; };
  const writeBase = (code, rev, state) => { if (!ls.set(BASE, { code, rev, state })) ls.set(BASE, null); };

  const st = { busy: null, again: false, timer: 0, dirty: false, status: 'idle', err: null, pulled: 0 };
  const subs = new Set();
  const tell = () => subs.forEach((f) => { try { f(); } catch (_) {} });

  /** Pull, merge, and push if the locker is behind. Resolves to true when this device's progress changed.
      With push, it does nothing unless something that travels has changed since the last sync. */
  async function sync(opts) {
    const c = conf();
    if (!c || inPreview()) return false;
    if (st.busy) { st.again = true; return st.busy; }
    clearTimeout(st.timer); st.dirty = false;
    if (opts && opts.push) { const b = readBase(c.code); if (b && eq(pick(readAll()), b.state)) return false; }
    st.status = 'syncing'; st.err = null; tell();
    st.busy = (async () => {
      let changed = false;
      try {
        const k = await keysFor(c.code);
        let g = await call('GET', k);
        for (let n = 0; n < 4; n++) {
          if (g.status === 403) throw fail('wrong');
          if (g.status !== 200) throw fail('server', { http: g.status });
          const rev = g.data.rev || 0;
          const remote = rev ? await unseal(g.data.data, k) : null;
          const mine = pick(readAll());
          const b = readBase(c.code);
          const merged = remote ? merge3(b ? b.state : undefined, mine, remote) : mine;
          if (!eq(merged, mine)) { apply(merged); changed = true; }
          if (remote && eq(merged, remote)) { writeBase(c.code, rev, merged); break; }
          const p = await call('PUT', k, { base: rev, data: await seal(merged, k) });
          if (p.status === 200) { writeBase(c.code, p.data.rev, merged); break; }
          if (p.status === 409) { g = { status: 200, data: p.data }; continue; }
          throw fail(p.status === 507 ? 'full' : p.status === 413 ? 'big' : p.status === 403 ? 'wrong' : 'server', { http: p.status });
        }
        const cc = conf();
        if (cc && cc.code === c.code) ls.set(CONF, Object.assign(cc, { at: new Date().toISOString() }));
        st.status = 'ok'; st.pulled = Date.now();
      } catch (e) {
        st.status = 'error';
        st.err = e && e.code ? e : fail(navigator.onLine === false ? 'offline' : 'unreachable');
      } finally {
        st.busy = null; tell();
        if (changed) arrived();
        if (st.again) { st.again = false; setTimeout(sync, 300); }
      }
      return changed;
    })();
    return st.busy;
  }
  function schedule(ms) {
    if (!conf() || inPreview()) return;
    st.dirty = true;
    clearTimeout(st.timer);
    st.timer = setTimeout(() => sync({ push: true }), ms == null ? 4000 : ms);
  }
  /** Leaving the page: send what is waiting at once, in one request that can outlive the page. */
  async function flush() {
    const c = conf();
    if (!c || !st.dirty || st.busy || inPreview()) return;
    const b = readBase(c.code);
    if (!b) { sync(); return; }
    clearTimeout(st.timer); st.dirty = false;
    try {
      const k = await keysFor(c.code), mine = pick(readAll());
      if (eq(mine, b.state)) return;
      const body = { base: b.rev, data: await seal(mine, k) };
      const p = await call('PUT', k, body, JSON.stringify(body).length < 60000);
      if (p.status === 200) writeBase(c.code, p.data.rev, mine);
    } catch (_) { /* the next visit merges whatever is left */ }
  }
  /** New progress came in from another device: redraw if he is only looking, otherwise say so. */
  function arrived() {
    const a = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
    const working = ['l', 'i', 'p', 'q', 'mix'].includes(a);
    const typing = document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !document.activeElement.closest('dialog');
    if (!working && !typing && global.scrollY < 40 && S.rerender) S.rerender();
    else S.toast('Progress from another device is in. Open any page to see it.');
  }

  if (S.store) S.store.onwrite = () => schedule();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
    else if (Date.now() - st.pulled > 20000) sync();
  });
  global.addEventListener('pagehide', flush);
  global.addEventListener('online', () => sync());
  global.addEventListener('load', () => { if (conf()) setTimeout(sync, 200); });

  /* ---------- the settings panel ---------- */
  const ago = (iso) => {
    if (!iso) return '';
    const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    return m < 1 ? 'just now' : m < 60 ? `${m} minute${m === 1 ? '' : 's'} ago` : m < 1440 ? `${Math.round(m / 60)} hour${Math.round(m / 60) === 1 ? '' : 's'} ago` : `on ${new Date(iso).toLocaleDateString('en-SG', { day: 'numeric', month: 'short' })}`;
  };
  const ERR = {
    offline: 'Offline. Your progress is safe on this device and syncs when you are back online.',
    unreachable: 'The locker did not answer. Your progress is safe on this device. If sync was only just set up, it may not be switched on yet.',
    server: 'The locker had a problem. Your progress is safe on this device; it tries again next time.',
    wrong: 'The locker refused this code. Stop syncing here, then enter the code again.',
    locked: 'The copy online could not be unlocked with this code.',
    format: 'The copy online is not in a form this studio can read.',
    old: 'This browser is too old to open the copy online. Update it, then try again.',
    full: 'The locker is full: it holds a few sync codes at most. Ask Dad to delete an old one.',
    big: 'Your progress is too large to sync. Tell Dad.',
  };
  const statusLine = () => {
    const c = conf();
    if (st.status === 'syncing') return 'Syncing.';
    if (st.status === 'error') return ERR[st.err && st.err.code] || ERR.server;
    return c && c.at ? `Synced ${ago(c.at)}.` : 'Not synced yet.';
  };
  const ABOUT = 'With a sync code, a locked copy of your progress is kept online, in Dad’s Cloudflare account. It is locked on this device with the code before it is sent, so nobody without the code can read it, not even Cloudflare. Dad keeps the code too, so he can open your progress on his phone. Your Gemini key never leaves this device.';

  function panel(host) {
    if (!host) return;
    let mode = 'view';
    const draw = () => {
      if (!host.isConnected) { subs.delete(draw); return; }
      const c = conf();
      if (inPreview()) { host.innerHTML = '<p class="small">Sync across devices works on the live site. In this preview, progress stays in the preview.</p>'; return; }
      if (c) {
        host.innerHTML = `<p class="small">This device syncs with the code below. Type the same code on each device you use. Write it down and keep it safe: anyone with it can see and change this progress.</p>
          <div class="sync-code" aria-label="Sync code">${show(c.code)}</div>
          <p class="sync-st small" role="status">${S.esc(statusLine())}</p>
          <div class="row sync-acts"><button class="btn" type="button" data-s="now">Sync now</button><button class="btn quiet" type="button" data-s="copy">Copy code</button><button class="btn quiet" type="button" data-s="stop">Stop syncing here</button><button class="btn quiet" type="button" data-s="del">Delete the copy online</button></div>
          <p class="small sync-about">${S.esc(ABOUT)}</p>`;
      } else if (mode === 'join') {
        host.innerHTML = `<div><label class="lab" for="synccode">Sync code</label><input class="field sync-in" id="synccode" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="XXXX XXXX XXXX"></div>
          <p class="sync-st small" role="status"></p>
          <div class="row sync-acts"><button class="btn primary" type="button" data-s="join">Join</button><button class="btn quiet" type="button" data-s="back">Back</button></div>`;
        const inp = host.querySelector('#synccode');
        inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); host.querySelector('[data-s="join"]').click(); } });
        setTimeout(() => inp.focus(), 0);
      } else {
        host.innerHTML = `<p class="small">Your progress is kept in this browser. A sync code carries it between devices, such as your iPad and your phone.</p>
          <div class="row sync-acts"><button class="btn" type="button" data-s="make">Make a sync code</button><button class="btn quiet" type="button" data-s="have">I have a code</button></div>
          <p class="sync-st small" role="status"></p>
          <p class="small sync-about">${S.esc(ABOUT)}</p>`;
      }
    };
    const say = (t) => { const p = host.querySelector('.sync-st'); if (p) p.textContent = t; };
    host.addEventListener('click', async (ev) => {
      const b = ev.target.closest('[data-s]');
      if (!b) return;
      const act = b.dataset.s;
      if (act === 'have') { mode = 'join'; draw(); return; }
      if (act === 'back') { mode = 'view'; draw(); return; }
      if (act === 'copy') { const c = conf(); try { await navigator.clipboard.writeText(show(c.code)); S.toast('Code copied'); } catch (_) { S.toast('Copy it by hand'); } return; }
      if (act === 'now') { sync(); return; }
      if (act === 'make') {
        const code = newCode();
        ls.set(BASE, null); ls.set(CONF, { code });
        draw(); await sync();
        if (st.status === 'error' && st.err && st.err.code === 'full') { ls.set(CONF, null); draw(); say(ERR.full); }
        return;
      }
      if (act === 'join') {
        const code = norm(host.querySelector('#synccode').value);
        if (!CODE.test(code)) { say('A sync code is 12 letters and numbers, as Dad wrote it down.'); return; }
        b.disabled = true; say('Looking for it.');
        try {
          const k = await keysFor(code);
          const g = await call('GET', k);
          if (g.status !== 200) throw fail(g.status === 403 ? 'wrong' : 'server');
          if (!g.data.rev) { say('Nothing is saved under that code. Check it, or go back and make a new one.'); return; }
          await unseal(g.data.data, k);
          ls.set(BASE, null); ls.set(CONF, { code });
          mode = 'view'; draw(); await sync();
          if (st.status === 'ok') S.toast('Joined. Your progress is merged.');
        } catch (e) { say(ERR[e && e.code] || (navigator.onLine === false ? ERR.offline : ERR.unreachable)); } finally { b.disabled = false; }
        return;
      }
      if (act === 'stop') {
        if (!global.confirm('Stop syncing on this device? Your progress stays here, and the copy online stays for your other devices.')) return;
        ls.set(CONF, null); ls.set(BASE, null); keys = null; st.status = 'idle'; draw(); return;
      }
      if (act === 'del') {
        if (!global.confirm('Delete the copy kept online for this code? Every device stops syncing with it. The progress on each device stays where it is.')) return;
        const c = conf();
        try {
          const g = await call('DELETE', await keysFor(c.code));
          if (g.status !== 200) throw fail(g.status === 403 ? 'wrong' : 'server');
          ls.set(CONF, null); ls.set(BASE, null); keys = null; st.status = 'idle'; draw(); S.toast('The copy online is deleted');
        } catch (e) { say(ERR[e && e.code] || ERR.unreachable); }
      }
    });
    subs.add(draw);
    draw();
  }

  S.sync = { now: sync, panel, schedule, conf, _merge3: merge3, _pick: pick, _apply: apply, _norm: norm };
})(typeof window !== 'undefined' ? window : globalThis);
