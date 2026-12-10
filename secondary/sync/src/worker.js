/* =========================================================
   Secondary Studio: the sync locker
   One encrypted blob per sync code, with a revision number so
   two devices cannot overwrite each other unseen.

   GET    /health        { ok, v }
   GET    /v1/locker     { rev, at, data }, or { rev: 0 } when empty
   PUT    /v1/locker     body { base, data }: stored if base is the
                         current revision, else 409 with the current copy
   DELETE /v1/locker     removes the locker
   Each /v1 request carries two headers, both derived from the sync
   code on the device: X-Locker (which locker) and X-Locker-Key (proof
   of the code). Only a hash of the key is stored. The data is
   ciphertext; the key to it never reaches this Worker.
   ========================================================= */
import { DurableObject } from 'cloudflare:workers';

const ORIGINS = ['https://harmanjohll.github.io', 'http://localhost:8780', 'http://127.0.0.1:8780'];
const MAX = 1500000;     // characters of ciphertext; the progress itself is gzipped first, so far smaller
const CAP = 8;           // lockers in all: one per family member's code, with room to spare
const HEX64 = /^[0-9a-f]{64}$/;

function cors(origin) {
  const h = { 'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Locker, X-Locker-Key', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
  if (ORIGINS.includes(origin)) h['Access-Control-Allow-Origin'] = origin;
  return h;
}
const json = (body, status, h) => new Response(JSON.stringify(body), { status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, h) });
async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const h = cors(req.headers.get('Origin') || '');
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (url.pathname === '/health') return json({ ok: true, v: 1 }, 200, h);
    if (url.pathname !== '/v1/locker') return json({ error: 'not found' }, 404, h);
    const id = req.headers.get('X-Locker') || '', key = req.headers.get('X-Locker-Key') || '';
    if (!HEX64.test(id) || !HEX64.test(key)) return json({ error: 'bad locker' }, 400, h);
    const box = env.LOCKER.get(env.LOCKER.idFromName(id));
    const auth = await sha('locker:' + key);
    let r;
    if (req.method === 'GET') r = await box.read(auth);
    else if (req.method === 'DELETE') r = await box.wipe(auth);
    else if (req.method === 'PUT') {
      const text = await req.text();
      if (text.length > MAX + 200) return json({ error: 'too large' }, 413, h);
      let body;
      try { body = JSON.parse(text); } catch (_) { return json({ error: 'bad body' }, 400, h); }
      if (!body || !Number.isInteger(body.base) || body.base < 0 || typeof body.data !== 'string' || !body.data || body.data.length > MAX) return json({ error: 'bad body' }, 400, h);
      r = await box.write(auth, body.base, body.data);
    } else return json({ error: 'method' }, 405, h);
    const { status, ...rest } = r;
    return json(rest, status, h);
  },
};

/** One locker: a single row holding the latest ciphertext and its revision. */
export class Locker extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS box (one INTEGER PRIMARY KEY, rev INTEGER NOT NULL, at INTEGER NOT NULL, auth TEXT NOT NULL, data TEXT NOT NULL)');
  }
  row() { return this.ctx.storage.sql.exec('SELECT rev, at, auth, data FROM box WHERE one = 1').toArray()[0] || null; }
  registry() { return this.env.REGISTRY.get(this.env.REGISTRY.idFromName('all')); }
  async read(auth) {
    const r = this.row();
    if (!r) return { status: 200, rev: 0 };
    if (r.auth !== auth) return { status: 403, error: 'wrong key' };
    return { status: 200, rev: r.rev, at: r.at, data: r.data };
  }
  async write(auth, base, data) {
    let r = this.row();
    if (r && r.auth !== auth) return { status: 403, error: 'wrong key' };
    if (!r) {
      if (base !== 0) return { status: 409, rev: 0 };
      if (!(await this.registry().claim(this.ctx.id.toString()))) return { status: 507, error: 'full' };
      r = this.row();   // another request may have written while the registry answered
      if (r && r.auth !== auth) return { status: 403, error: 'wrong key' };
    }
    const rev = r ? r.rev : 0;
    if (base !== rev) return { status: 409, rev: r.rev, at: r.at, data: r.data };
    const at = Date.now();
    this.ctx.storage.sql.exec('INSERT OR REPLACE INTO box (one, rev, at, auth, data) VALUES (1, ?, ?, ?, ?)', rev + 1, at, auth, data);
    return { status: 200, rev: rev + 1, at };
  }
  async wipe(auth) {
    const r = this.row();
    if (!r) return { status: 200, gone: true };
    if (r.auth !== auth) return { status: 403, error: 'wrong key' };
    this.ctx.storage.sql.exec('DELETE FROM box');
    await this.registry().release(this.ctx.id.toString());
    return { status: 200, gone: true };
  }
}

/** Counts the lockers, so a stranger cannot fill the account with new ones. */
export class Registry extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS lockers (id TEXT PRIMARY KEY, at INTEGER NOT NULL)');
  }
  claim(id) {
    const sql = this.ctx.storage.sql;
    if (sql.exec('SELECT 1 FROM lockers WHERE id = ?', id).toArray().length) return true;
    if (sql.exec('SELECT COUNT(*) AS n FROM lockers').one().n >= CAP) return false;
    sql.exec('INSERT INTO lockers (id, at) VALUES (?, ?)', id, Date.now());
    return true;
  }
  release(id) { this.ctx.storage.sql.exec('DELETE FROM lockers WHERE id = ?', id); return true; }
}
