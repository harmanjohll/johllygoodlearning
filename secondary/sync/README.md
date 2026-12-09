# The sync locker

One small Cloudflare Worker (`src/worker.js`) that lets the Secondary Studio carry Alexey's progress between devices. It holds one encrypted copy per sync code, and a revision number so that two devices cannot overwrite each other unseen. The app's side is `../app/sync.js`.

Its address is `https://studio-sync.harmanjohll-fb7.workers.dev`, on the same Cloudflare account as the family portal (the `johll` repo). The app has this address written in, so the Worker must keep the name `studio-sync`.

## What the Worker can and cannot see

The app gzips the progress, then encrypts it on the device with AES-GCM, using a key made from the sync code (PBKDF2 with SHA-256, 210 000 rounds). Only the ciphertext is sent. Two other hashes of the code travel in headers: `X-Locker` names the locker and `X-Locker-Key` proves the code. The Worker stores a hash of the second, never the code, and never the key. So the Worker, Cloudflare and anyone looking at the dashboard see a blob they cannot open. Anyone who has the code (Alexey, Harman) can open it in the studio on any device.

What travels: everything in the studio's `jgl.sec` key except the map's focus, "Open every lesson" and where he left off, which stay on each device. The Gemini key is in a different key and never travels.

## How it is deployed

Like the portal: Cloudflare builds from this repository on every change to `main`. Set it up once, in the Cloudflare dashboard, under Workers and Pages, then Create, then Import a repository:

| Setting | Value |
|---|---|
| Repository | `harmanjohll/johllygoodlearning` |
| Project (Worker) name | `studio-sync` |
| Branch | `main` |
| Root directory | `secondary/sync` |
| Build command | leave empty |
| Deploy command | `npx wrangler deploy` |
| Builds for other branches | off |
| Build watch paths (optional) | `secondary/sync/*`, so the Worker only rebuilds when it changes |

If the repository is not offered, give Cloudflare's GitHub app access to it (GitHub, Settings, Applications, Cloudflare Workers and Pages, Configure).

It needs no secret, no database id and no other setup: each locker is a Durable Object with SQLite storage, which the free plan includes, and `wrangler.toml` declares them.

## Checking what is live

`GET /health` answers `{ "ok": true, "v": 1 }`.

## Limits

* At most 8 lockers (one per sync code), so a stranger who finds the address cannot fill the account. Deleting the copy online, from the studio's settings, frees its place.
* A copy of up to 1.5 MB of ciphertext. Gzipped progress is a small fraction of that.
* Requests come out of the account's free daily allowance, which the portal shares. The studio makes a few requests each time it is opened and after each change, a few hundred a day at most.
* Only `https://harmanjohll.github.io` (and `localhost:8780`, for tests) may call it from a browser.

## Running it locally

From this folder, `npx wrangler dev --port 8787 --ip 127.0.0.1` runs the Worker and its Durable Objects on your machine. With the studio served on `localhost:8780`, set `localStorage['jgl.sync.url'] = '"http://127.0.0.1:8787"'` (only honoured on localhost), or run `node ../tools/synctest.cjs`, which drives two devices through making a code, joining, racing writes, a reset review, stopping and deleting.
