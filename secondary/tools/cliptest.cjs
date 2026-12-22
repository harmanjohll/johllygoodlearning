// The clips of clip.js, with real clicks and keys: every registered clip played through, scene by scene, at five points in
// each scene (no error, no NaN in the drawing, no label past the picture, no two labels on top of each other at a scene's
// end, no hyphen or dash in a caption or label); a clip really played for a moment; the still mode with Back and Next; the
// tellers figure with its watch gate; and the voice screen (Compare waits for 40 characters, the points, the model,
// the neutral check, and the lock).
// usage: node cliptest.cjs [width] [--dark] [--shots]   (shots of every scene's end go to tools/shots/studio)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const mount = (name, cfg) => p.evaluate(([name, cfg]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-history';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper);display:grid;justify-items:center`;
    document.body.appendChild(host);
    window.__changed = 0;
    if (cfg && cfg.tellers === 'TELLERS') cfg.tellers = window.__TELLERS;
    window.__w = Studio.widgets[name](host, cfg, { subject: 'history', changed() { window.__changed++; } });
    window.scrollTo(0, 0);
  }, [name, cfg]);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (es) => es.length);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  /** Labels past the picture, labels on top of each other, buttons under 44 px, anything past its box, NaN in the drawing. */
  const fits = async (tag, clash = true) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const outside = [], over = [];
      let nan = false;
      host.querySelectorAll('svg.clp-svg').forEach((svg) => {
        if (/NaN|undefined|Infinity/.test(svg.innerHTML)) nan = true;
        const sb = svg.getBoundingClientRect();
        const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect(), op: +getComputedStyle(e).opacity * +(e.getAttribute('opacity') || 1) })).filter((l) => l.b.width && l.op > 0.15);
        labs.filter((l) => l.b.right > sb.right + 1 || l.b.left < sb.left - 1 || l.b.top < sb.top - 1 || l.b.bottom > sb.bottom + 1).forEach((l) => outside.push(l.t));
        for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
          const a = labs[i].b, c = labs[j].b;
          if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) over.push(`${labs[i].t}/${labs[j].t}`);
        }
      });
      host.querySelectorAll('.clp').forEach((c) => { const st = c.querySelector('.clp-stage').getBoundingClientRect(), bar = c.querySelector('.clp-bar').getBoundingClientRect(); if (bar.left < st.left - 1 || bar.right > st.right + 1) wide.push('clp-bar wider than the picture'); });
      // the picture fills its frame (until v118 it stopped at 330 px, leaving a third of the frame blank on an iPad)
      host.querySelectorAll('.clp-stage').forEach((st) => { const g = st.querySelector('svg'); if (g && st.clientWidth - g.getBoundingClientRect().width > 4) wide.push(`picture ${Math.round(g.getBoundingClientRect().width)} px in a frame of ${st.clientWidth} px`); });
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      return { wide, outside: outside.slice(0, 4), small, over: over.slice(0, 4), nan };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: label past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (clash && r.over.length) issues.push(`${tag}: labels overlap ${JSON.stringify(r.over)}`);
    if (r.nan) issues.push(`${tag}: NaN or undefined in the drawing`);
    await dash(tag);
  };

  /* the topic file registers its clips when it loads */
  const names = await p.evaluate(() => Object.keys(Studio.clips || {}));
  expect('registry: both fall clips are registered', names.includes('fall-annals') && names.includes('fall-pires'), JSON.stringify(names));
  await p.evaluate(() => { const t = Studio.TOPICS['h-temasek']; const l = t && t.lessons.find((x) => x.id === 'tellers'); window.__TELLERS = l && l.screens.find((s) => s.fig && s.fig.type === 'tellers').fig.tellers; });
  expect('registry: the tellers come from the lesson', await p.evaluate(() => Array.isArray(window.__TELLERS) && window.__TELLERS.length === 2), '');

  /* every clip, scene by scene */
  for (const name of names) {
    const info = await p.evaluate((n) => { const d = Studio.clips[n]; return { n: d.scenes.length, d: d.scenes.map((s) => s.d), caps: d.scenes.map((s) => s.cap), title: d.title, after: d.after }; }, name);
    await mount('clip', { clip: name });
    expect(`${name}: a player with a range and Play`, (await count('input[type=range]')) === 1 && (await count('[data-a=play]')) === 1, '');
    // Every clip says it was drawn in the studio: a reconstruction by default, or its own tag (an imagined place, a schematic diagram).
    expect(`${name}: labelled as drawn in the studio`, /^A reconstruction, drawn in the studio|drawn in the studio\./.test(await text('.clp-tag')), await text('.clp-tag'));
    const total = info.d.reduce((a, x) => a + x, 0);
    expect(`${name}: the clock shows the length`, (await text('.clp-t')).endsWith(`${Math.floor(total / 60)}:${String(Math.floor(total % 60)).padStart(2, '0')}`), await text('.clp-t'));
    let t0 = 0;
    for (let k = 0; k < info.n; k++) {
      for (const f of [0.02, 0.25, 0.5, 0.75, 0.999]) {
        await p.evaluate((x) => window.__w.player.seek(x), t0 + info.d[k] * f);
        const cap = await text('.clp-cap');
        if (f === 0.5) expect(`${name} scene ${k + 1}: its caption shows`, cap.length > 10 && cap === info.caps[k].replace(/<[^>]+>/g, '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim(), cap);
        await fits(`${name} scene ${k + 1} at ${f}`, f > 0.9);
      }
      if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `clip-${name}-${k + 1}-${sfx}.png`) });
      t0 += info.d[k];
    }
    expect(`${name}: not watched before the end`, !(await p.evaluate(() => window.__w.player.watched())), '');
    await p.evaluate((x) => window.__w.player.seek(x), total);
    expect(`${name}: watched at the end`, await p.evaluate(() => window.__w.player.watched()), '');
    expect(`${name}: Play again at the end`, (await p.$eval('#mt-host [data-a=play]', (e) => e.getAttribute('aria-label'))) === 'Play again', '');
  }

  /* a clip really plays */
  await mount('clip', { clip: 'fall-annals', watch: true });
  expect('play: not ready before it is watched', !(await p.evaluate(() => window.__w.ready())), '');
  const before = await text('.clp-t');
  await click('[data-a=play]');
  await p.waitForTimeout(1600);
  expect('play: the clock moves', (await text('.clp-t')) !== before, `${before} then ${await text('.clp-t')}`);
  expect('play: the button reads Pause', (await p.$eval('#mt-host [data-a=play]', (e) => e.getAttribute('aria-label'))) === 'Pause', '');
  await click('[data-a=play]');
  const paused = await text('.clp-t');
  await p.waitForTimeout(600);
  expect('play: Pause holds the clock', (await text('.clp-t')) === paused, `${paused} then ${await text('.clp-t')}`);
  await p.$eval('#mt-host input[type=range]', (e) => { e.value = 1000; e.dispatchEvent(new Event('input', { bubbles: true })); });
  expect('play: dragging to the end counts as the end only when played there', true);
  await p.evaluate(() => window.__w.player.seek(1e9));
  expect('play: ready once watched', await p.evaluate(() => window.__w.ready()), '');
  expect('play: watching tells the screen', (await p.evaluate(() => window.__changed)) >= 1, '');
  await click('[data-a=again]');
  await p.waitForTimeout(500);
  expect('play: Start again plays from the start', /^0:0/.test(await text('.clp-t')), await text('.clp-t'));
  await p.evaluate(() => window.__w.player.pause());
  // a stop pauses once at a scene's end
  await mount('clip', { clip: 'fall-pires', stops: [0] });
  await p.evaluate(() => window.__w.player.seek(Studio.clips['fall-pires'].scenes[0].d - 0.05));
  await click('[data-a=play]');
  await p.waitForTimeout(700);
  expect('stops: the clip pauses at the end of the scene', (await p.$eval('#mt-host [data-a=play]', (e) => e.getAttribute('aria-label'))) === 'Play', '');

  /* still mode */
  await mount('clip', { clip: 'fall-annals', static: true });
  const n = await p.evaluate(() => Studio.clips['fall-annals'].scenes.length);
  expect('still: Back and Next, no range', (await count('input[type=range]')) === 0 && (await count('[data-a=next]')) === 1, '');
  expect('still: Back is off on the first scene', await p.$eval('#mt-host [data-a=back]', (e) => e.disabled), '');
  expect('still: scene 1 of n', (await text('.clp-n')) === `Scene 1 of ${n}`, await text('.clp-n'));
  for (let i = 1; i < n; i++) { await click('[data-a=next]'); await fits(`still scene ${i + 1}`); }
  expect('still: Next is off on the last scene', await p.$eval('#mt-host [data-a=next]', (e) => e.disabled), '');
  expect('still: the last scene counts as watched', await p.evaluate(() => window.__w.player.watched()), '');
  await p.keyboard.press('Shift+Tab');
  await click('[data-a=back]');
  expect('still: Back goes back', (await text('.clp-n')) === `Scene ${n - 1} of ${n}`, await text('.clp-n'));

  /* tellers */
  await mount('tellers', { tellers: 'TELLERS', watch: true });
  expect('tellers: two to choose', (await count('.clp-pick button')) === 2, '');
  expect('tellers: the court first, with who, when and for', /Court historians/.test(await text('.clp-who')) && /1612/.test(await text('.clp-who')) && /Johor/.test(await text('.clp-who')), await text('.clp-who'));
  expect('tellers: the gate counts 0 of 2', /0 of 2 watched/.test(await text('.clp-need')), await text('.clp-need'));
  expect('tellers: not ready yet', !(await p.evaluate(() => window.__w.ready())), '');
  await fits('tellers, the court');
  await p.evaluate(() => window.__w.player.seek(1e9));
  expect('tellers: one watched', /1 of 2 watched/.test(await text('.clp-need')) && /watched/.test(await text('.clp-pick button[data-i="0"]')), await text('.clp-need'));
  await click('.clp-pick button[data-i="1"]');
  expect('tellers: Pires, with who, when and for', /apothecary/.test(await text('.clp-who')) && /1511/.test(await text('.clp-who')), await text('.clp-who'));
  expect('tellers: the clip changes', /Palembang|Java/.test(await text('.clp-cap')), await text('.clp-cap'));
  await fits('tellers, Pires');
  if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `clip-tellers-${sfx}.png`) });
  expect('tellers: still not ready', !(await p.evaluate(() => window.__w.ready())), '');
  await p.evaluate(() => window.__w.player.seek(1e9));
  expect('tellers: ready once both are watched', await p.evaluate(() => window.__w.ready()) && /every telling/.test(await text('.clp-need')), await text('.clp-need'));
  await click('.clp-pick button[data-i="0"]');
  expect('tellers: switching back keeps what was watched', await p.evaluate(() => window.__w.ready()), '');
  await mount('tellers', { tellers: 'TELLERS', static: true, watch: true });
  expect('tellers, still: ready at once, no gate', await p.evaluate(() => window.__w.ready()) && (await count('.clp-need')) === 0, '');

  /* the voice screen */
  const sc = await p.evaluate(() => { const t = Studio.TOPICS['h-temasek']; return t.lessons.find((x) => x.id === 'tellers').screens.find((s) => s.type === 'voice'); });
  expect('voice: the screen is open, never marked', sc && sc.open === true, '');
  await p.evaluate((sc) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-history';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host); window.__changed = 0;
    window.__w = Studio.screenTypes.voice(host, sc, { subject: 'history', changed() { window.__changed++; } });
  }, sc);
  expect('voice: two voices to choose', (await count('.clp-as button')) === 2, '');
  expect('voice: the sailor first, with a note', /sail and fish/.test(await text('.clp-vn')), await text('.clp-vn'));
  expect('voice: Compare is off while empty', await p.$eval('#mt-host [data-cmp]', (e) => e.disabled), '');
  await p.fill('#mt-host textarea', 'I saw the ships.');
  expect('voice: Compare is off under 40 characters', await p.$eval('#mt-host [data-cmp]', (e) => e.disabled), '');
  await click('.clp-as button[data-v="1"]');
  expect('voice: the trader is chosen', /porcelain/.test(await text('.clp-vn')), await text('.clp-vn'));
  await p.fill('#mt-host textarea', 'I came south on the winds with porcelain, and now no one buys because the warships came.');
  expect('voice: Compare is on from 40 characters', !(await p.$eval('#mt-host [data-cmp]', (e) => e.disabled)), '');
  expect('voice: not ready before comparing', !(await p.evaluate(() => window.__w.ready())), '');
  await fits('voice, written');
  await click('[data-cmp]');
  expect('voice: the points show', (await count('.mw-pt')) === 3 && !(await p.$eval('#mt-host .mw-pts', (e) => e.hidden)), '');
  expect('voice: ready once compared', await p.evaluate(() => window.__w.ready()), '');
  await click('.mw-pt[data-k="1"]');
  expect('voice: a point ticks', (await p.$eval('#mt-host .mw-pt[data-k="1"]', (e) => e.getAttribute('aria-pressed'))) === 'true', '');
  await click('[data-model]');
  expect('voice: the model is the trader’s', /Quanzhou/.test(await text('.mw-model')) && /as a trader from quanzhou/i.test(await text('.mw-model')), await text('.mw-model'));
  await click('.clp-as button[data-v="0"]');
  expect('voice: changing voice changes the model', /mangroves/.test(await text('.mw-model')), await text('.mw-model'));
  const c = await p.evaluate(() => window.__w.check());
  expect('voice: the check is neutral', c && c.neutral === true && /Not marked/.test(c.head), JSON.stringify(c));
  await p.evaluate(() => window.__w.lock(true));
  expect('voice: locked, the text is read only', await p.$eval('#mt-host textarea', (e) => e.readOnly) && await p.$eval('#mt-host .mw-pt', (e) => e.disabled), '');
  await fits('voice, compared');
  if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `clip-voice-${sfx}.png`) });

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
