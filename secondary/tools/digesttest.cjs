// The digestive system widgets, with real taps: gutwall (waiting without the juice, the juice then
// the wait, start again, reveal, lock, the static figure), gutmap (the parts tapped in order with
// wrong taps explained, the keyboard, finding a part by its job with and without a set message, free
// taps that read each part's job, and every part's tap area hitting that part and no other) and
// enzymes (no enzyme chosen, the wrong enzyme, each class on its own food molecule, the goal, reveal,
// lock, the static figure).
// Each widget is mounted on its own over the studio page, as the lesson player would mount it.
// Every scene is checked for dashes in visible text, anything running past the widget, and labels
// in the drawing that overlap one another or leave it.
// usage: node digesttest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `dg-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => x.remove());
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-biology';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(350, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'biology', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const clean = (s) => s.replace(/[  ]/g, ' ');
  const note = () => p.$eval('#mt-host .nw-note', (e) => e.textContent).then(clean).catch(() => '');
  const bad = () => p.$eval('#mt-host .nw-note', (e) => e.classList.contains('bad')).catch(() => false);
  const readout = () => p.$eval('#mt-host .fc-read', (e) => e.innerText.replace(/\s*\n+\s*/g, ' | ')).then(clean).catch(() => '');
  const drawn = () => p.$eval('#mt-host svg', (e) => [...e.querySelectorAll('text')].map((t) => t.textContent.trim()).filter(Boolean).join(' ')).then(clean).catch(() => '');
  const btnOff = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled).catch(() => null);
  const click = (sel) => p.locator(`#mt-host ${sel}`).first().click().then(() => p.waitForTimeout(40));
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (x) => x.length);
  // a real tap on a part of the gut: a point along its tap path, in screen coordinates
  const partPoints = (id, n) => p.evaluate(([id, n]) => {
    const svg = document.querySelector('#mt-host svg'), hit = svg.querySelector(`[data-p="${id}"] .dghit`);
    const L = hit.getTotalLength(), m = svg.getScreenCTM();
    return Array.from({ length: n }, (_, i) => { const q = hit.getPointAtLength(L * (n === 1 ? 0.5 : (i + 0.5) / n)); const s = new DOMPoint(q.x, q.y).matrixTransform(m); return [s.x, s.y]; });
  }, [id, n]);
  const tap = async (id) => { const [[x, y]] = await partPoints(id, 1); await p.mouse.click(x, y); await p.waitForTimeout(40); };
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const wide = async (tag) => {
    const o = await p.evaluate(() => { const h = document.querySelector('#mt-host'), R = h.getBoundingClientRect(); return [...h.querySelectorAll('*')].filter((e) => !e.parentElement.closest('svg')).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > R.right + 1 || r.left < R.left - 1); }).map((e) => e.className || e.tagName).slice(0, 4); });
    if (o.length) issues.push(`${tag}: runs past the widget ${JSON.stringify(o)}`);
  };
  const overlap = async (tag) => {
    const o = await p.evaluate(() => {
      const res = [];
      document.querySelectorAll('#mt-host svg').forEach((svg) => {
        const S = svg.getBoundingClientRect();
        const t = [...svg.querySelectorAll('text')].filter((e) => e.textContent.trim()).map((e) => ({ s: e.textContent.trim(), r: e.getBoundingClientRect() }));
        t.forEach((a) => { if (a.r.left < S.left - 1 || a.r.right > S.right + 1 || a.r.top < S.top - 1 || a.r.bottom > S.bottom + 1) res.push(`${a.s} leaves the drawing`); });
        for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
          const a = t[i].r, c = t[j].r;
          const x = Math.min(a.right, c.right) - Math.max(a.left, c.left), y = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
          if (x > 1.5 && y > 3) res.push(`${t[i].s} / ${t[j].s}`);
        }
      });
      return res.slice(0, 4);
    });
    if (o.length) issues.push(`${tag}: labels overlap ${JSON.stringify(o)}`);
  };
  const all = async (tag) => { await dash(tag); await wide(tag); await overlap(tag); await shot(tag.replace(/[^a-z0-9]+/gi, '-')); };

  // 1. gutwall: the lesson task, get the food out of the tube
  await mount('gutwall', { goal: { out: true } });
  expect('gutwall: five large molecules inside', /Inside the tube \| 5 large molecules/.test(await readout()) && /In the water \| none/.test(await readout()), await readout());
  expect('gutwall: not ready before the wait', (await call('ready')) === false);
  expect('gutwall: 18 starch and 10 protein units drawn', (await count('.dgst')) === 18 && (await count('.dgpr')) === 10);
  expect('gutwall: start again is off at first', (await btnOff('[data-r]')) === true);
  await all('gutwall fresh');
  await click('[data-w]');
  expect('gutwall: without the juice nothing passes', /Nothing has passed through the wall/.test(await note()) && /In the water \| none/.test(await readout()) && /30 minutes/.test(await readout()), await note());
  expect('gutwall: ready once waited', (await call('ready')) === true);
  const g1 = await call('check');
  expect('gutwall: the large molecules are too big', !g1.ok && /too big for the holes/.test(g1.msg), JSON.stringify(g1));
  expect('gutwall: wait is spent', (await btnOff('[data-w]')) === true && (await btnOff('[data-j]')) === false);
  await all('gutwall waited whole');
  await click('[data-j]');
  expect('gutwall: the juice breaks them up and resets the clock', /28 small molecules/.test(await readout()) && /0 minutes/.test(await readout()) && /Now wait/.test(await note()), await readout());
  expect('gutwall: not ready again until a wait', (await call('ready')) === false);
  await all('gutwall digested');
  await click('[data-w]');
  const rw = await readout();
  expect('gutwall: half pass into the water', /Inside the tube \| 14 small molecules/.test(rw) && /In the water \| 14 small molecules/.test(rw), rw);
  expect('gutwall: the note says why', /spread out through the holes/.test(await note()), await note());
  const g2 = await call('check');
  expect('gutwall: the task passes', g2.ok, JSON.stringify(g2));
  const outside = await p.$$eval('#mt-host svg .dgst, #mt-host svg .dgpr', (xs) => xs.filter((e) => { const b = e.getBBox(); const cx = b.x + b.width / 2; return cx < 112 || cx > 228; }).length);
  expect('gutwall: 14 beads drawn outside the tube', outside === 14, outside);
  await all('gutwall passed');
  await click('[data-r]');
  expect('gutwall: start again', /5 large molecules/.test(await readout()) && (await call('ready')) === false, await readout());
  await p.evaluate(() => window.__w.lock(true));
  expect('gutwall: lock disables the buttons', (await btnOff('[data-w]')) && (await btnOff('[data-j]')));
  await p.evaluate(() => window.__w.lock(false));
  expect('gutwall: unlock gives them back', (await btnOff('[data-w]')) === false);
  await mount('gutwall', { goal: { out: true } });
  await call('reveal');
  expect('gutwall: reveal passes', (await call('check')).ok && /In the water \| 14/.test(await readout()), await readout());
  await mount('gutwall', { at: 'end', digested: true, static: true }, { figure: true });
  expect('gutwall: static has no buttons', (await count('button')) === 0 && /In the water \| 14/.test(await readout()), await readout());
  await all('gutwall static');

  // 2. gutmap: every part's tap area hits that part
  await mount('gutmap', {});
  const ids = ['mouth', 'gullet', 'stomach', 'small', 'large', 'rectum', 'anus'];
  for (const id of ids) {
    const pts = await partPoints(id, 6);
    const got = await p.evaluate((pts) => pts.map(([x, y]) => { const e = document.elementFromPoint(x, y); const g = e && e.closest('[data-p]'); return g ? g.dataset.p : (e ? e.tagName : 'none'); }), pts);
    const wrong = got.filter((g) => g !== id);
    expect(`gutmap: the ${id} tap area hits the ${id}`, !wrong.length, JSON.stringify(got));
  }
  await all('gutmap look');
  // free taps read each part's job
  await tap('stomach');
  expect('gutmap: a free tap reads the job', /Stomach/.test(await readout()) && /churn the food/.test(await readout()) && (await note()) === '', await readout());
  expect('gutmap: the chosen part is marked', (await p.$eval('#mt-host [data-p="stomach"]', (e) => e.getAttribute('aria-pressed'))) === 'true');
  await all('gutmap stomach');
  await tap('large');
  expect('gutmap: the large intestine absorbs water', /Large intestine/.test(await readout()) && /Water is absorbed/.test(await readout()), await readout());
  await all('gutmap large');
  // the order task
  await mount('gutmap', { goal: { order: true } });
  expect('gutmap: order starts empty', /Parts in order \| 0 of 7/.test(await readout()) && (await call('ready')) === false, await readout());
  await tap('stomach');
  expect('gutmap: a wrong first tap', /Where does food enter the body/.test(await note()) && (await bad()) && /0 of 7/.test(await readout()), await note());
  await tap('mouth');
  expect('gutmap: the mouth first', /1 of 7/.test(await readout()) && (await count('.dgbadge')) === 1 && !(await bad()), await readout());
  await tap('large');
  expect('gutmap: a wrong next tap says what came last', /Not the large intestine\. Where does food go straight after the mouth/.test(await note()) && (await bad()), await note());
  // the keyboard: focus the gullet and press Enter
  await p.focus('#mt-host [data-p="gullet"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(40);
  expect('gutmap: Enter on the gullet', /2 of 7/.test(await readout()) && /Last part \| gullet/.test(await readout()), await readout());
  for (const id of ['stomach', 'small', 'large', 'rectum']) await tap(id);
  await p.focus('#mt-host [data-p="anus"]'); await p.keyboard.press(' '); await p.waitForTimeout(40);
  expect('gutmap: all seven in order', /7 of 7/.test(await readout()) && (await count('.dgbadge')) === 7 && /about nine metres/.test(await note()), await readout());
  expect('gutmap: order passes', (await call('ready')) && (await call('check')).ok);
  await all('gutmap order done');
  await click('.fc-btns button');
  expect('gutmap: start again clears the order', /0 of 7/.test(await readout()) && (await count('.dgbadge')) === 0);
  await p.evaluate(() => window.__w.lock(true));
  await tap('mouth');
  expect('gutmap: locked taps do nothing', /0 of 7/.test(await readout()));
  await mount('gutmap', { goal: { order: true } });
  await call('reveal');
  expect('gutmap: reveal fills the order', /7 of 7/.test(await readout()) && (await call('check')).ok);
  // the find task, as in the lesson
  await mount('gutmap', { goal: { find: 'small', wrong: { stomach: 'The stomach churns food and starts on the proteins, but digestion is not finished there.' } } });
  expect('gutmap: find starts with no choice', /Your choice \| none yet/.test(await readout()) && (await call('ready')) === false, await readout());
  await tap('stomach');
  const f1 = await call('check');
  expect('gutmap: a set message for the stomach', !f1.ok && /digestion is not finished there/.test(f1.msg), JSON.stringify(f1));
  await call('retry');
  expect('gutmap: retry clears the choice', /none yet/.test(await readout()));
  await tap('rectum');
  const f2 = await call('check');
  expect('gutmap: the job for any other part', !f2.ok && /^Not the rectum: it stores the faeces/.test(f2.msg), JSON.stringify(f2));
  await call('retry');
  await tap('small');
  expect('gutmap: the small intestine is right', (await call('check')).ok && /Your choice \| small intestine/.test(await readout()), await readout());
  await all('gutmap find small');
  await mount('gutmap', { goal: { find: 'large' } });
  await call('reveal');
  expect('gutmap: reveal picks the part', (await call('check')).ok && /large intestine/.test(await readout()));
  await mount('gutmap', { on: 'small', static: true }, { figure: true });
  expect('gutmap: static figure marks a part', (await count('button')) === 0 && (await p.$eval('#mt-host [data-p="small"]', (e) => e.classList.contains('on'))));

  // 3. enzymes: each class on its own kind of food molecule
  await mount('enzymes', { goal: { all: true } });
  expect('enzymes: starch first, no enzyme', /Food molecule \| starch/.test(await readout()) && /Enzyme \| none chosen/.test(await readout()) && /0 of 3/.test(await readout()), await readout());
  expect('enzymes: starch drawn as a chain', /starch: a chain of sugar units/.test(await drawn()) && (await count('.dgst')) === 8, await drawn());
  expect('enzymes: not ready', (await call('ready')) === false);
  await all('enzymes fresh');
  await click('[data-go]');
  expect('enzymes: choose an enzyme first', /Choose an enzyme first/.test(await note()) && (await bad()), await note());
  await click('[data-e="protease"]');
  await click('[data-go]');
  expect('enzymes: the wrong enzyme leaves it whole', /No change\. A protease breaks down only proteins, so starch stays whole/.test(await note()) && (await bad()) && /0 of 3/.test(await readout()), await note());
  expect('enzymes: the enzyme is drawn', /protease/.test(await drawn()));
  await all('enzymes wrong');
  await click('[data-e="carbohydrase"]');
  await click('[data-go]');
  expect('enzymes: carbohydrase breaks starch into sugars', /breaks starch into sugars/.test(await note()) && /1 of 3/.test(await readout()) && /sugars: small, soluble molecules/.test(await drawn()), await note());
  expect('enzymes: add is spent on a broken molecule', (await btnOff('[data-go]')) === true);
  const e1 = await call('check');
  expect('enzymes: two still whole', !e1.ok && /a protein and a fat are still whole/.test(e1.msg), JSON.stringify(e1));
  await all('enzymes starch done');
  await click('[data-f="protein"]');
  expect('enzymes: a protein drawn', /a protein: a chain of amino acids/.test(await drawn()) && (await count('.dgpr')) === 8, await drawn());
  await click('[data-e="lipase"]'); await click('[data-go]');
  expect('enzymes: lipase leaves a protein whole', /A lipase breaks down only fats, so a protein stays whole/.test(await note()), await note());
  await click('[data-e="protease"]'); await click('[data-go]');
  expect('enzymes: protease breaks a protein into amino acids', /into amino acids/.test(await note()) && /2 of 3/.test(await readout()), await note());
  await all('enzymes protein done');
  await click('[data-f="fat"]');
  expect('enzymes: a fat drawn', /a fat: glycerol joined to three fatty acids/.test(await drawn()) && (await count('.dgtail')) === 3, await drawn());
  await all('enzymes fat whole');
  await click('[data-e="lipase"]'); await click('[data-go]');
  expect('enzymes: lipase breaks a fat', /fatty acids and glycerol/.test(await note()) && /3 of 3/.test(await readout()), await note());
  const e2 = await call('check');
  expect('enzymes: the task passes', e2.ok, JSON.stringify(e2));
  await all('enzymes fat done');
  await click('[data-f="starch"]');
  expect('enzymes: a broken molecule stays broken', /has been broken down/.test(await note()) && /sugars/.test(await drawn()), await note());
  await click('[data-r]');
  expect('enzymes: start again', /0 of 3/.test(await readout()) && /none chosen/.test(await readout()), await readout());
  await p.evaluate(() => window.__w.lock(true));
  expect('enzymes: lock', (await btnOff('[data-go]')) && (await btnOff('[data-f="fat"]')) && (await btnOff('[data-e="lipase"]')));
  await mount('enzymes', { goal: { all: true } });
  await call('reveal');
  expect('enzymes: reveal passes', (await call('check')).ok && /3 of 3/.test(await readout()), await readout());
  await mount('enzymes', { goal: { food: 'protein' } });
  expect('enzymes: a single food goal starts on it', /Food molecule \| a protein/.test(await readout()), await readout());
  await call('reveal');
  expect('enzymes: single reveal', (await call('check')).ok && /Enzyme \| protease/.test(await readout()), await readout());
  await mount('enzymes', { food: 'fat', enz: 'lipase', done: ['fat'], static: true }, { figure: true });
  expect('enzymes: static figure', (await count('button')) === 0 && /fatty acids and glycerol/.test(await drawn()), await drawn());
  await all('enzymes static');

  console.log(JSON.stringify({ widths: W, dark: DARK, ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
