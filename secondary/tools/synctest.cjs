// Two devices and one locker: sync across devices, end to end.
// Needs the app on :8780 and the locker on :8787, run from secondary/sync with
//   npx wrangler dev --port 8787 --ip 127.0.0.1
// usage: node synctest.cjs [--shots=DIR]
const { chromium } = require('playwright');
const { webcrypto: C } = require('crypto');
const APP = 'http://localhost:8780/secondary/index.html', LOCK = 'http://127.0.0.1:8787';
const shots = (process.argv.find((a) => a.startsWith('--shots=')) || '').slice(8);
let bad = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };

const te = new TextEncoder();
const hex = (b) => Buffer.from(b).toString('hex');
async function open(code) {
  const sha = async (s) => hex(await C.subtle.digest('SHA-256', te.encode(s)));
  const id = await sha('jgl.sec locker id v1:' + code), auth = await sha('jgl.sec locker key v1:' + code);
  const res = await fetch(LOCK + '/v1/locker', { headers: { 'X-Locker': id, 'X-Locker-Key': auth } });
  if (res.status !== 200) return { status: res.status };
  const { rev, data } = await res.json();
  if (!rev) return { status: 404 };
  const e = JSON.parse(data);
  const raw = await C.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveKey']);
  const key = await C.subtle.deriveKey({ name: 'PBKDF2', salt: te.encode('jgl.sec locker v1'), iterations: 210000, hash: 'SHA-256' }, raw, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  let bytes = Buffer.from(await C.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(e.iv, 'base64'), additionalData: te.encode(id) }, key, Buffer.from(e.ct, 'base64')));
  if (e.z) bytes = require('zlib').gunzipSync(bytes);
  return { status: 200, rev, z: e.z, cipher: data, state: JSON.parse(bytes.toString('utf8')) };
}

(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function device(name, seed, opts) {
    const ctx = await b.newContext(Object.assign({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }, opts || {}));
    await ctx.addInitScript(([s, url]) => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('jgl.sec', JSON.stringify(s));
      localStorage.setItem('jgl.geminiKey', 'SECRET-GEMINI-KEY');
      localStorage.setItem('jgl.sync.url', JSON.stringify(url));
    }, [seed, LOCK]);
    const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error' && !/status of 409/.test(m.text())) errs.push(name + ': ' + m.text().slice(0, 160)); });   // a 409 is a race the merge settles
    p.on('pageerror', (e) => errs.push(name + ' PAGEERROR ' + e.message));
    p.on('dialog', (d) => d.accept());
    await p.goto(APP);
    await p.waitForTimeout(500);
    return p;
  }
  const settings = async (p) => { await p.evaluate(() => Studio.openSettings()); await p.waitForSelector('.sync-panel button'); };
  const status = (p) => p.$eval('.sync-st', (e) => e.textContent).catch(() => '');
  const waitSynced = (p) => p.waitForFunction(() => /^Synced/.test((document.querySelector('.sync-st') || {}).textContent || ''), null, { timeout: 15000 });
  const sec = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('jgl.sec')));

  // Device A: Alexey's iPad, two lessons done and a lab book question.
  const A = await device('A', {
    me: { name: 'Alexey', last: 'm-num' },
    lessons: { 'm-num/primes': { done: '2026-12-01T10:00:00.000Z', first: 7, questions: 9 }, 'm-num/hcf': { done: '2026-12-02T10:00:00.000Z', first: 8, questions: 9 } },
    effort: { days: { '2026-12-01': 12, '2026-12-02': 9 } },
    notebook: { list: [{ t: 'p-light', i: 'shadow', text: 'Does a bigger lamp make a sharper shadow?', at: '2026-12-02T11:00:00.000Z' }] },
    map: { focus: 'm-num' },
  });
  await settings(A);
  if (shots) await A.screenshot({ path: `${shots}/sync-off.png` });
  await A.click('[data-s="make"]');
  await waitSynced(A);
  const code = (await A.$eval('.sync-code', (e) => e.textContent)).replace(/\s/g, '');
  ok(/^[0-9A-HJKMNP-TV-Z]{12}$/.test(code), 'A makes a 12 character code: ' + code.replace(/(.{4})(?=.)/g, '$1 '));
  if (shots) await A.screenshot({ path: `${shots}/sync-on.png` });
  let srv = await open(code);
  ok(srv.status === 200 && srv.rev === 1, 'the locker holds revision 1');
  ok(srv.z === 1, 'the copy online is gzipped before it is sealed');
  ok(!/Alexey|primes|shadow|lamp/.test(srv.cipher), 'the copy online is ciphertext: no name, lesson or question readable');
  ok(srv.state.lessons && srv.state.lessons['m-num/hcf'], 'with the code, the copy opens to his progress');
  ok(!JSON.stringify(srv.state).includes('SECRET'), 'the Gemini key never leaves the device');
  ok(!srv.state.map && !('last' in (srv.state.me || {})), 'the map focus and where he left off stay on the device');

  // Device B: his phone, with one other lesson done and Open every lesson on.
  const B = await device('B', {
    me: { name: 'Alexey', openAll: true },
    lessons: { 'p-light/rays': { done: '2026-12-03T08:00:00.000Z', first: 9, questions: 9 } },
    effort: { days: { '2026-12-03': 15 } },
  });
  await settings(B);
  await B.click('[data-s="have"]');
  await B.fill('#synccode', 'zzzz zzzz zzzz');
  await B.click('[data-s="join"]');
  await B.waitForFunction(() => /Nothing is saved/.test(document.querySelector('.sync-st').textContent), null, { timeout: 10000 });
  ok(true, 'a code with nothing behind it is refused, and nothing is created');
  ok((await open('ZZZZZZZZZZZZ')).status === 404, 'the locker still has no copy for the wrong code');
  await B.fill('#synccode', code.toLowerCase().replace(/(.{4})(?=.)/g, '$1 ').replace(/0/g, 'o'));
  await B.click('[data-s="join"]');
  await waitSynced(B);
  let sb = await sec(B);
  ok(sb.lessons['m-num/primes'] && sb.lessons['p-light/rays'], 'B joins: it now has A\'s lessons and keeps its own (typed in lower case, O for 0)');
  ok(sb.me.openAll === true, 'B keeps its own Open every lesson');
  ok(sb.notebook.list.length === 1, 'B has A\'s lab book question');
  srv = await open(code);
  ok(srv.rev === 2 && srv.state.lessons['p-light/rays'], 'B pushed the merge: revision 2 holds all three lessons');

  // A comes back to the app: it pulls B's lesson.
  await A.evaluate(() => Studio.sync.now());
  let sa = await sec(A);
  ok(sa.lessons['p-light/rays'] && sa.map.focus === 'm-num', 'A pulls B\'s lesson and keeps its own map focus');
  ok(!sa.me.openAll, 'A does not inherit B\'s Open every lesson');
  await A.keyboard.press('Escape');
  await A.evaluate(() => { location.hash = '#/'; Studio.rerender(); });
  const phys = await A.$eval('.hm-subj.s-physics span', (e) => e.textContent);
  ok(/^1 of/.test(phys), 'A\'s home page counts the lesson finished on B: ' + phys.trim());

  // Both work at once: two writes race, one is refused (409) and merged.
  await A.evaluate(() => Studio.store.set('lessons', 'c-part/states', { done: '2026-12-04T09:00:00.000Z', first: 6, questions: 8 }));
  await B.evaluate(() => Studio.store.set('lessons', 'b-cell/parts', { done: '2026-12-04T09:01:00.000Z', first: 8, questions: 8 }));
  await Promise.all([A.evaluate(() => Studio.sync.now()), B.evaluate(() => Studio.sync.now())]);
  await A.evaluate(() => Studio.sync.now()); await B.evaluate(() => Studio.sync.now());
  sa = await sec(A); sb = await sec(B); srv = await open(code);
  const four = (s) => ['m-num/primes', 'p-light/rays', 'c-part/states', 'b-cell/parts'].every((k) => s.lessons[k]);
  ok(four(sa) && four(sb) && four(srv.state), 'after a race, both devices and the locker hold every lesson');

  // A review reset on one device carries over (the merge knows what changed where).
  await A.evaluate(() => Studio.store.set('review', 'm-num:primes:abc', { s: 3, gap: 8, due: '2026-12-12', seen: 3, ok: true, last: '2026-12-04' }));
  await A.evaluate(() => Studio.sync.now()); await B.evaluate(() => Studio.sync.now());
  await B.evaluate(() => Studio.store.set('review', 'm-num:primes:abc', { s: 0, gap: 1, due: '2026-12-06', seen: 4, ok: false, last: '2026-12-05', miss: 1 }));
  await B.evaluate(() => Studio.sync.now()); await A.evaluate(() => Studio.sync.now());
  sa = await sec(A);
  ok(sa.review['m-num:primes:abc'].s === 0, 'a miss on B resets the card on A too');

  // What his class is doing travels, and the later choice wins.
  await A.evaluate(() => Studio.store.set('me', 'class', { science: 'b-cell', at: '2026-12-22T08:00:00.000Z' }));
  await A.evaluate(() => Studio.sync.now()); await B.evaluate(() => Studio.sync.now());
  ok((await sec(B)).me.class.science === 'b-cell', 'his class topic set on A reaches B');
  await A.evaluate(() => Studio.store.set('me', 'class', { science: 'c-exp', maths: 'm-num', at: '2026-12-23T08:00:00.000Z' }));
  await B.evaluate(() => Studio.store.set('me', 'class', { science: 'p-light', at: '2026-12-24T08:00:00.000Z' }));
  await A.evaluate(() => Studio.sync.now()); await B.evaluate(() => Studio.sync.now()); await A.evaluate(() => Studio.sync.now());
  sa = await sec(A); sb = await sec(B);
  ok(sa.me.class.science === 'p-light' && sb.me.class.science === 'p-light' && !sa.me.class.maths, 'both changed it: the later choice wins on both');

  // Shown in a check on one device, gone through on the other: it counts as gone through. Misses in a check add up.
  await A.evaluate(() => { const S = Studio.store; S.set('lessons', 'm-rat/ratio', { done: '2026-12-24T09:00:00.000Z', known: true, first: 5, questions: 5 }); S.set('checks', 'm-rat/share', { at: '2026-12-24T09:05:00.000Z', missed: [1] }); S.set('paper', 'p-tp:cups', { at: '2026-12-24T09:07:00.000Z', got: 5, best: 7, of: 8, parts: [1, 1, 1, 1, 1], n: 2 }); });
  await B.evaluate(() => { const S = Studio.store; S.set('lessons', 'm-rat/ratio', { done: '2026-12-24T08:00:00.000Z', first: 7, questions: 8 }); S.set('checks', 'm-rat/share', { at: '2026-12-24T09:06:00.000Z', missed: [4] }); S.set('paper', 'p-tp:cups', { at: '2026-12-24T09:08:00.000Z', got: 6, best: 6, of: 8, parts: [1, 1, 1, 2, 1], n: 1 }); });
  await A.evaluate(() => Studio.sync.now()); await B.evaluate(() => Studio.sync.now()); await A.evaluate(() => Studio.sync.now());
  sa = await sec(A); sb = await sec(B);
  ok([sa, sb].every((s) => s.lessons['m-rat/ratio'].done === '2026-12-24T08:00:00.000Z' && !s.lessons['m-rat/ratio'].known), 'known on A, gone through on B: gone through on both');
  ok([sa, sb].every((s) => s.checks['m-rat/share'].shut && s.checks['m-rat/share'].missed.join() === '1,4'), 'one miss in a check on each device: two misses, so it closes on both');
  ok([sa, sb].every((x) => { const r = x.paper['p-tp:cups']; return r.got === 6 && r.best === 7 && r.n === 2; }), 'a question in parts sat on each device: the newer go, the best marks');

  // A write schedules a push by itself, a few seconds later.
  const before = (await open(code)).rev;
  await B.evaluate(() => Studio.store.set('explain', 'p-light:0', 'Light travels in straight lines, so the card blocks it.'));
  await B.waitForTimeout(5500);
  srv = await open(code);
  ok(srv.rev > before && srv.state.explain && srv.state.explain['p-light:0'], 'a change is pushed on its own after a pause');

  // Saving where he left off stays on the device, so it costs no request.
  const calls = await B.evaluate(async () => {
    let n = 0; const f = window.fetch; window.fetch = (...a) => { n++; return f(...a); };
    Studio.store.set('me', 'resume', { t: 'p-light', l: 'rays', i: 3 });
    await new Promise((r) => setTimeout(r, 5000)); window.fetch = f; return n;
  });
  ok(calls === 0, 'saving where he left off, which stays on the device, sends nothing (' + calls + ' requests)');

  // Stop on B, then delete the copy online from A.
  await settings(B);
  await B.click('[data-s="stop"]');
  ok(!(await B.evaluate(() => localStorage.getItem('jgl.sync'))) && (await sec(B)).lessons['m-num/primes'], 'Stop syncing here forgets the code and keeps the progress');
  await settings(A);
  await A.click('[data-s="del"]');
  await A.waitForSelector('[data-s="make"]');
  ok((await open(code)).status === 404, 'Delete the copy online removes it from the locker');

  // The preview: sync is not offered.
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { window.claude = { use: async () => null }; });
  const Pv = await ctx.newPage();
  await Pv.goto(APP); await Pv.waitForTimeout(400);
  await Pv.evaluate(() => Studio.openSettings()); await Pv.waitForSelector('.sync-panel p');
  ok(/live site/.test(await Pv.$eval('.sync-panel', (e) => e.textContent)), 'in the claude.ai preview the panel says sync works on the live site');

  // House rules on what he reads.
  const texts = [];
  for (const p of [A, B]) {
    await settings(p);
    texts.push(await p.$eval('.sync-panel', (e) => e.innerText));
    if (!(await p.$('[data-s="have"]'))) continue;
    await p.click('[data-s="have"]'); texts.push(await p.$eval('.sync-panel', (e) => e.innerText));
  }
  const src = require('fs').readFileSync(__dirname + '/../app/sync.js', 'utf8');
  const copy = (src.match(/'[^'\n]{24,}'|`[^`\n]{24,}`/g) || []).filter((s) => / [a-z]+ [a-z]+ /.test(s) && !/^'(jgl|https?:)/.test(s));
  const dash = [...texts, ...copy].filter((t) => /[A-Za-z]-[A-Za-z]|[–—]/.test(t.replace(/\$\{[^}]*\}/g, '').replace(/data-s|aria-|sync-[a-z]+|class="[^"]*"|btn [a-z]+|setting-check/g, '')));
  ok(!dash.length, 'no hyphen or dash in the sync copy' + (dash.length ? ': ' + dash.join(' | ').slice(0, 200) : ''));
  const wide = await A.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  ok(!wide, 'no horizontal scroll at 390px with the settings open');
  ok(!errs.length, 'no console errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  await b.close();
  console.log(bad ? `${bad} FAILED` : 'all passed');
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('FAILED', e); process.exit(1); });
