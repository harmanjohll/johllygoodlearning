/* Offline play for the games: registers /sw.js for the three game areas only, and powers the
   "Take it with you" panel on the Game Night hub (save everything for offline, add to home screen).
   Include with <script src=".../shared/offline/offline.js" defer></script> on game hub pages. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator)) return;
  const SCRIPT = document.currentScript ? document.currentScript.src : location.href;
  const SITE = new URL('../../', SCRIPT);              // the site root (where sw.js lives)
  const SW = new URL('sw.js', SITE).href;
  const CACHE = 'jgl-play-v1';
  const SCOPES = ['gamenight/', 'sciencegames/', 'geogames/'];

  function register() {
    for (const s of SCOPES) navigator.serviceWorker.register(SW, { scope: new URL(s, SITE).href }).catch(err => console.warn('Offline support unavailable', err));
  }
  if (document.readyState === 'complete') register(); else window.addEventListener('load', register);

  /* ── the hub panel ──────────────────────────────────────────────────────── */
  const panel = () => document.getElementById('take-it');
  let installEvent = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; render(); });

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  async function saveAll(btn, status) {
    btn.disabled = true;
    try {
      const list = await (await fetch(new URL('gamenight/offline-files.json', SITE), { cache: 'no-store' })).json();
      const cache = await caches.open(CACHE);
      const files = list.files.map(f => new URL(f, SITE).href);
      let done = 0, failed = 0, bytes = 0;
      const total = files.length + list.fonts.length + list.scripts.length;
      const tick = () => { status.textContent = `Saving ${done} of ${total}…`; };
      const put = async (url, opts, key) => {
        try {
          const res = await fetch(url, { cache: 'no-cache', ...opts });
          if (res.status === 200 || res.type === 'opaque') {
            const blob = res.type === 'opaque' ? null : await res.clone().blob();
            if (blob) bytes += blob.size;
            await cache.put(key || url, res);
          } else failed++;
        } catch (e) { failed++; }
        done++; tick();
      };
      tick();
      // a few at a time, so a phone on hotel wifi is not swamped
      const queue = files.slice();
      await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await put(queue.shift()); }));
      for (const s of list.scripts) await put(s, { mode: 'no-cors' });
      for (const css of list.fonts) {
        try {
          const res = await fetch(css);
          const text = await res.clone().text();
          await cache.put(css, res);
          const woff = [...text.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
          const q2 = woff.slice();
          await Promise.all(Array.from({ length: 6 }, async () => { while (q2.length) { const u = q2.shift(); try { const r = await fetch(u); if (r.ok) { bytes += (await r.clone().blob()).size; await cache.put(u, r); } } catch (e) { /* skip */ } } }));
        } catch (e) { failed++; }
        done++; tick();
      }
      store('jgl.offline.savedAt', String(Date.now()));
      store('jgl.offline.version', String(list.version));
      status.textContent = failed
        ? `Saved, but ${failed} file${failed === 1 ? '' : 's'} could not be fetched. Try again on a steadier connection.`
        : `Saved ${(bytes / 1048576).toFixed(1)} MB. Everything here now works without internet.`;
    } catch (e) {
      status.textContent = 'Could not save right now. Check the connection and try again.';
    }
    btn.disabled = false;
    render(true);
  }

  function render(keepStatus) {
    const host = panel();
    if (!host) return;
    const savedAt = Number(store('jgl.offline.savedAt') || 0);
    const status = host.querySelector('[data-status]');
    const btn = host.querySelector('[data-save]');
    const install = host.querySelector('[data-install]');
    const ios = host.querySelector('[data-ios]');
    if (btn) {
      btn.textContent = savedAt ? 'Update saved games' : 'Save for offline';
      btn.onclick = () => saveAll(btn, status);
    }
    if (status && !keepStatus) status.textContent = savedAt
      ? `Saved for offline on ${new Date(savedAt).toLocaleDateString()}. Update before a trip to get the newest games.`
      : 'Not saved yet. Best done on wifi before you go (a few MB).';
    const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    if (install) {
      install.hidden = !installEvent || standalone;
      install.onclick = async () => { if (!installEvent) return; installEvent.prompt(); try { await installEvent.userChoice; } catch (e) { /* ignore */ } installEvent = null; render(true); };
    }
    if (ios) ios.hidden = standalone || !/iphone|ipad|ipod/i.test(navigator.userAgent);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => render()); else render();
})();
