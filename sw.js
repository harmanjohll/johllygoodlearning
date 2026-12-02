/* Jolly Good Learning: offline support for the games.

   Registered (by shared/offline/offline.js) only for /gamenight/, /sciencegames/ and
   /geogames/, so the study apps elsewhere on the site are untouched.

   Strategy for every GET the games make (their own files, the shared room layer, flags,
   Google Fonts, the Tailwind script):
   - with a saved copy: try the network, but if it fails or takes longer than 3 seconds,
     answer from the saved copy (travellers on a weak signal should not wait);
   - fresh responses refresh the saved copy, so online play always stays current;
   - with no saved copy and no network, pages get a short offline note.
   The "Save for offline" button on the Game Night hub fills the cache ahead of a trip. */

const CACHE = 'jgl-play-v1';
const SLOW_MS = 3000;
const EXTERNAL = /^https:\/\/(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.tailwindcss\.com)\//;
const SITE = new URL('./', self.location).href;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('jgl-play-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* One key per file: query strings and the trailing folder slash do not matter for static pages. */
function keyFor(url) {
  const u = new URL(url);
  u.hash = '';
  if (u.href.startsWith(SITE)) {
    u.search = '';
    if (u.pathname.endsWith('/')) u.pathname += 'index.html';
  }
  return u.href;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = req.url;
  if (!url.startsWith(SITE) && !EXTERNAL.test(url)) return;   // PeerJS and everything else go straight through
  event.respondWith(respond(req, event));
});

async function respond(req, event) {
  const key = keyFor(req.url);
  let saving = Promise.resolve();
  const fresh = fetch(req).then(res => {
    if (res && (res.status === 200 || res.type === 'opaque')) {
      const copy = res.clone();
      saving = caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {});
    }
    return res;
  });
  // keep the worker alive until the refreshed copy is stored, even if the saved copy answered first
  event.waitUntil(fresh.then(() => saving, () => {}));
  const saved = await caches.match(key, { ignoreVary: true });
  if (!saved) return fresh.catch(() => offline(req));
  return Promise.race([
    fresh.then(res => (res && (res.ok || res.type === 'opaque') ? res : saved)).catch(() => saved),
    new Promise(resolve => setTimeout(() => resolve(saved), SLOW_MS)),
  ]);
}

function offline(req) {
  if (req.mode !== 'navigate') return Response.error();
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Offline</title><body style="font-family:system-ui,sans-serif;background:#120c2b;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:16px">
<div><p style="font-size:3rem;margin:0">📴</p><h1>No signal right now</h1>
<p>This page was not saved for offline play. On the Game Night page, press <b>Save for offline</b> next time you have wifi.</p>
<p><a style="color:#f9a8d4" href="${SITE}gamenight/index.html">Open Game Night</a></p></div></body>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
