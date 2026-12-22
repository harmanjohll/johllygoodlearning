// The widgets of siege.js, with real clicks: the seven stops down the Malay Peninsula, the four reports and four choices in
// General Percival's place, and the last week on the island day by day. Each widget is mounted on its own over the studio page.
// usage: node siegetest.cjs [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const W = +(process.argv[2] || 390), DARK = process.argv.includes('--dark'), SHOTS = process.argv.includes('--shots');
const out = path.join(__dirname, 'shots', 'studio');
fs.mkdirSync(out, { recursive: true });
const URL = process.env.STUDIO_URL || 'http://localhost:8780/secondary/index.html';

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: W, height: 900 }, deviceScaleFactor: 1, colorScheme: DARK ? 'dark' : 'light', reducedMotion: 'reduce' });
  const p = await ctx.newPage(); p.setDefaultTimeout(5000);
  const errs = [], issues = [], ok = [];
  p.on('console', (m) => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  p.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await p.goto(URL + '#/'); await p.waitForSelector('.hm-hello');
  if (!(await p.evaluate(() => !!Studio.widgets.campaign))) await p.addScriptTag({ url: URL.replace(/index[^/]*\.html/, 'app/widgets/siege.js') });
  const expect = (tag, cond, info) => { if (cond) ok.push(tag); else issues.push(`${tag}: ${info || ''}`); };
  const sfx = `${W}${DARK ? '-dark' : ''}`;
  const shot = async (name) => { if (SHOTS) await (await p.$('#mt-host')).screenshot({ path: path.join(out, `siege-${name}-${sfx}.png`) }); };
  const mount = (name, cfg, extra = {}) => p.evaluate(([name, cfg, extra]) => {
    document.querySelectorAll('#mt-host').forEach((x) => { if (window.__w && window.__w.destroy) window.__w.destroy(); x.remove(); });
    const host = document.createElement('div'); host.id = 'mt-host'; host.className = 's-history';
    host.style.cssText = `position:absolute;left:10px;top:10px;width:${Math.min(560, window.innerWidth - 40)}px;z-index:9999;padding:8px;background:var(--paper)`;
    document.body.appendChild(host);
    window.__changed = 0;
    window.__w = Studio.widgets[name](host, cfg, Object.assign({ subject: 'history', changed() { window.__changed++; } }, extra));
    window.scrollTo(0, 0);
  }, [name, cfg, extra]);
  const call = (fn) => p.evaluate((fn) => { const r = window.__w[fn](); return r === undefined ? null : r; }, fn);
  const text = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.textContent.replace(/ /g, ' ').replace(/\s+/g, ' ').trim()).catch(() => '');
  const note = () => text('.si-card');
  const click = (sel) => p.click(`#mt-host ${sel}`);
  const count = (sel) => p.$$eval(`#mt-host ${sel}`, (es) => es.length);
  const changed = () => p.evaluate(() => window.__changed);
  const dash = async (tag) => { const d = await p.evaluate(() => [...document.querySelector('#mt-host').innerText.matchAll(/.{0,16}[‐-―-].{0,16}/g)].map((m) => m[0])); if (d.length) issues.push(`${tag}: dash in visible text ${JSON.stringify(d)}`); };
  const fits = async (tag) => {
    const r = await p.evaluate(() => {
      const host = document.querySelector('#mt-host'), hb = host.getBoundingClientRect();
      const wide = [...host.querySelectorAll('*')].filter((e) => !e.ownerSVGElement).filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > hb.right + 1 || b.left < hb.left - 1); }).map((e) => `${e.tagName}.${e.className}`).slice(0, 4);
      const svgs = [...host.querySelectorAll('svg')];
      const outside = [], clash = [];
      svgs.forEach((svg) => {
        const sb = svg.getBoundingClientRect();
        [...svg.querySelectorAll('text, circle')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > sb.right + 1 || b.left < sb.left - 1 || b.top < sb.top - 1 || b.bottom > sb.bottom + 1); }).forEach((e) => outside.push(e.textContent || e.getAttribute('class')));
        const labs = [...svg.querySelectorAll('text')].map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() })).filter((l) => l.b.width);
        for (let i = 0; i < labs.length; i++) for (let j = i + 1; j < labs.length; j++) {
          const a = labs[i].b, c = labs[j].b;
          if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) clash.push(`${labs[i].t}/${labs[j].t}`);
        }
      });
      const small = [...host.querySelectorAll('button')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.width < 43.5 || b.height < 43.5); }).map((e) => `${e.textContent.trim() || e.getAttribute('aria-label')} ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`).slice(0, 4);
      return { wide, outside: outside.slice(0, 4), small, clash: clash.slice(0, 4) };
    });
    if (r.wide.length) issues.push(`${tag}: runs past its box ${JSON.stringify(r.wide)}`);
    if (r.outside.length) issues.push(`${tag}: drawn past the picture ${JSON.stringify(r.outside)}`);
    if (r.small.length) issues.push(`${tag}: buttons under 44 px ${JSON.stringify(r.small)}`);
    if (r.clash.length) issues.push(`${tag}: labels overlap ${JSON.stringify(r.clash)}`);
    await dash(tag);
  };
  const aria = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.getAttribute('aria-label')).catch(() => '');
  const off = (sel) => p.$eval(`#mt-host ${sel}`, (e) => e.disabled).catch(() => null);
  let c;

  // nothing drawn on top of a place's name
  const clear = async (tag) => {
    const d = await p.evaluate(() => {
      const labs = [...document.querySelectorAll('#mt-host text')].filter((e) => !/\b(in|out)\b/.test(e.getAttribute('class'))).map((e) => ({ t: e.textContent, b: e.getBoundingClientRect() }));
      const marks = [...document.querySelectorAll('#mt-host .own, #mt-host .note, #mt-host circle.st')].map((e) => ({ k: e.getAttribute('class'), b: e.getBoundingClientRect() }));
      const hit = [];
      marks.forEach((m) => labs.forEach((l) => { if (m.b.left < l.b.right - 1 && l.b.left < m.b.right - 1 && m.b.top < l.b.bottom - 3 && l.b.top < m.b.bottom - 3) hit.push(`${m.k} on ${l.t}`); }));
      return hit.slice(0, 4);
    });
    if (d.length) issues.push(`${tag}: a mark covers a name ${JSON.stringify(d)}`);
  };
  const press = (s) => p.click(`#mt-host button:has-text("${s}")`);

  // campaign
  await mount('campaign', { mode: 'tour' });
  expect('campaign waits', !(await call('ready')), 'ready at once');
  expect('campaign starts at the landings', /The landings, 8 December/.test(await note()) && (await off('button[data-d="-1"]')) === true, await note());
  const seen = [];
  for (let i = 0; i < 7; i++) { if (i) await click('button[data-d="1"]'); seen.push(await text('.si-card h4')); await fits(`campaign ${i + 1}`); await clear(`campaign ${i + 1}`); await shot(`campaign-${i + 1}`); }
  expect('campaign tour done', (await call('ready')) && new Set(seen).size === 7, JSON.stringify(seen));
  expect('campaign ends at the Causeway', /21 metres/.test(await note()) && (await off('button[data-d="1"]')) === true, await note());
  expect('the end keeps the focus on a button that works', await p.evaluate(() => document.activeElement && document.activeElement.dataset.d === '-1'), 'focus lost');
  await click('button[data-d="-1"]'); expect('campaign goes back', /Gemas/.test(await note()), await note());
  await mount('campaign', { mode: 'find', answer: 3 }); expect('campaign find waits', !(await call('ready')), 'ready');
  await click('button[data-d="1"]'); c = await call('check'); expect('campaign find wrong', !c.ok && /Kuantan/.test(c.msg), JSON.stringify(c)); await call('retry');
  await click('button[data-d="1"]'); await click('button[data-d="1"]'); c = await call('check'); expect('campaign find right', c.ok, JSON.stringify(c));
  await mount('campaign', { mode: 'tour' }); await call('reveal'); expect('campaign revealed', await call('ready'), 'not ready');
  await mount('campaign', { static: true, at: 4 }); expect('campaign as a figure has no buttons', (await count('button')) === 0, 'buttons'); await fits('campaign figure');

  // guard: every report, every choice
  await mount('guard', { mode: 'tour' });
  expect('guard waits', !(await call('ready')), 'ready at once'); await fits('guard at the start'); await clear('guard at the start'); await shot('guard-start');
  await press('North west'); expect('guard still waits for the reports', !(await call('ready')), 'ready after a choice alone');
  for (let i = 1; i <= 4; i++) { await press(`Report ${i}`); expect(`guard report ${i}`, (await text('.si-card h4')).startsWith(`${i}.`), await note()); await fits(`guard report ${i}`); }
  expect('guard tour done', await call('ready'), 'not ready');
  for (const k of ['North east', 'North west', 'All along the coast', 'Back in the middle']) {
    await press(k); const t = await p.evaluate(() => document.querySelectorAll('#mt-host .si-card')[1].textContent);
    expect(`guard ${k} names a gain and a cost`, /Gain/.test(t) && /Cost/.test(t), t); await fits(`guard ${k}`); await clear(`guard ${k}`); await shot(`guard-${k.split(' ').pop()}`);
    expect(`guard ${k} is read out`, (await aria('svg')).includes(k.toLowerCase()), await aria('svg'));
  }
  c = await call('check'); expect('guard is never marked wrong', c.ok, JSON.stringify(c));
  await mount('guard', { mode: 'tour' }); await call('reveal'); expect('guard revealed', await call('ready'), 'not ready');

  // week
  await mount('week', { mode: 'tour' });
  expect('week waits', !(await call('ready')), 'ready at once');
  const days = [];
  for (let i = 0; i < 7; i++) { if (i) await click('button[data-d="1"]'); days.push(await text('.si-card h4')); await fits(`week ${i + 1}`); await clear(`week ${i + 1}`); await shot(`week-${i + 1}`); }
  expect('week tour done', (await call('ready')) && new Set(days).size === 7 && /15 February/.test(days[6]), JSON.stringify(days));
  await mount('week', { mode: 'find', answer: 3 }); await click('button[data-d="1"]'); c = await call('check'); expect('week find wrong', !c.ok && /Tengah/.test(c.msg), JSON.stringify(c)); await call('retry');
  await click('button[data-d="1"]'); await click('button[data-d="1"]'); c = await call('check'); expect('week find right', c.ok, JSON.stringify(c));
  await mount('week', { mode: 'find', answer: 3 }); await call('reveal'); expect('week revealed', /Bukit Timah/.test(await note()) && (await call('ready')), await note());

  console.log(JSON.stringify({ ok: ok.length, issues, errs }, null, 1));
  await b.close();
})();
