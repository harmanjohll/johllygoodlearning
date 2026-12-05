// Walk NasLearn lessons and quizzes: a wrong answer first on choice screens, then the right one.
// Needs a static server on port 8790 from the repo root. node naslearn/tools/walk.cjs [topic|all] [lesson|quiz|all] [width] [--dark] [--shots]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const BASE = 'http://localhost:8790/naslearn/index.html';
const args = process.argv.slice(2);
const topicArg = args[0] || 'all', lessonArg = args[1] || 'all', width = +(args[2] || 390);
const dark = args.includes('--dark'), shots = args.includes('--shots');
const OUT = process.env.SHOTS || path.join(require('os').tmpdir(), 'naslearn-shots');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 1, colorScheme: dark ? 'dark' : 'light' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(BASE);
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('jgl.naslearn', JSON.stringify({ me: { openAll: true, sound: false } })); });
  await page.reload();
  const topics = await page.evaluate(() => Object.values(Studio.TOPICS).map((t) => ({ id: t.id, lessons: t.lessons.map((l) => l.id), quiz: (t.quiz || []).length })));
  const problems = [];
  const checkScreen = async (label) => {
    const r = await page.evaluate(() => {
      const body = document.querySelector('.ls-body');
      const over = document.documentElement.scrollWidth > window.innerWidth + 1 || (body && body.scrollWidth > body.clientWidth + 1);
      const wide = [...document.querySelectorAll('.ls-body *')].filter((n) => { const r = n.getBoundingClientRect(); return r.right > window.innerWidth + 1 && r.width > 0; }).slice(0, 3).map((n) => n.className || n.tagName);
      const txt = document.body.innerText;
      const dash = (txt.match(/[^\s]*[-–—][^\s]*/g) || []).filter((w) => !/^\d|^−/.test(w));
      return { over, wide, dash };
    });
    if (r.over) problems.push(`${label}: horizontal overflow ${r.wide.join(',')}`);
    if (r.dash.length) problems.push(`${label}: dash in text: ${r.dash.slice(0, 4).join(' | ')}`);
  };
  for (const t of topics) {
    if (topicArg !== 'all' && t.id !== topicArg) continue;
    const runs = [...t.lessons.map((l) => ['l', l]), ...(t.quiz ? [['q', 'quiz']] : [])];
    for (const [kind, lid] of runs) {
      if (lessonArg !== 'all' && lid !== lessonArg) continue;
      await page.evaluate(([k, tid, l]) => { location.hash = k === 'l' ? `#/l/${tid}/${l}` : `#/q/${tid}`; }, [kind, t.id, lid]);
      await page.waitForSelector('.ls-screen');
      let n = 0;
      for (let guard = 0; guard < 30; guard++) {
        const info = await page.evaluate(() => { const s = Studio._now.sc; return { type: s.type, answer: s.answer, answers: s.answers, options: (s.options || []).length, example: s.example, wtype: s.widget && s.widget.type, end: !!document.querySelector('.ls-end') }; });
        if (info.end) break;
        n++;
        const label = `${t.id}/${lid}#${n} ${info.type}${info.wtype ? ':' + info.wtype : ''}`;
        await page.waitForTimeout(380);
        if (shots) await page.screenshot({ path: path.join(OUT, `${t.id}-${lid}-${String(n).padStart(2, '0')}${dark ? '-dark' : ''}.png`), fullPage: false });
        await checkScreen(label);
        if (info.type === 'say' || !info.type) { await page.click('.ls-acts .btn.main'); continue; }
        // a wrong attempt on choice screens (lessons only)
        if (info.type === 'choice' && kind === 'l') {
          const wrong = info.answer === 0 ? 1 : 0;
          await page.click(`.q-opt[data-i="${wrong}"]`);
          await page.click('.ls-acts .btn.main');
          const fb = await page.textContent('.ls-fbwrap');
          if (!/Not yet/.test(fb)) problems.push(`${label}: wrong answer not caught (${fb})`);
          await checkScreen(label + ' wrong');
          await page.click('.ls-acts .btn.main'); // Try again
        }
        if (info.type === 'choice') await page.click(`.q-opt[data-i="${info.answer}"]`);
        else if (info.type === 'multi') { for (const a of info.answers) await page.click(`.q-opt[data-i="${a}"]`); }
        else if (info.type === 'write') { await page.fill('.q-write textarea', info.example || 'The cat sits.'); }
        else { await page.evaluate(() => { Studio._now.ctl.reveal(); Studio._now.changed(); }); }
        const disabled = await page.$eval('.ls-acts .btn.main', (b) => b.disabled);
        if (disabled) { problems.push(`${label}: Check disabled after answering`); await page.evaluate(() => { const b = document.querySelector('.ls-acts .btn.main'); b.disabled = false; }); }
        await page.click('.ls-acts .btn.main');
        const fb = await page.textContent('.ls-fbwrap');
        if (!/Correct|You fixed/.test(fb)) problems.push(`${label}: right answer not accepted (${fb.trim().slice(0, 120)})`);
        await checkScreen(label + ' done');
        if (shots) await page.screenshot({ path: path.join(OUT, `${t.id}-${lid}-${String(n).padStart(2, '0')}b${dark ? '-dark' : ''}.png`), fullPage: false });
        await page.click('.ls-acts .btn.main'); // Continue or Finish
      }
      await page.waitForSelector('.ls-end');
      await page.waitForTimeout(400);
      if (kind === 'l') {
        const ta = await page.$('.sayback textarea');
        if (ta) { await ta.fill('It means the hundreds, tens and ones.'); await page.click('.sayback [data-go]'); await page.waitForTimeout(300); }
        const third = await page.$eval('[data-third]', (e) => e.className).catch(() => 'none');
        if (!/on/.test(third)) problems.push(`${t.id}/${lid}: third star not lit after say back (${third})`);
      }
      await page.waitForTimeout(1800);
      let celes = 0;
      while (await page.$('.cele')) { celes++; if (shots && celes === 1) await page.screenshot({ path: path.join(OUT, `${t.id}-${lid}-cele${dark ? '-dark' : ''}.png`) }); await checkScreen(`${t.id}/${lid} celebration`); await page.click('.cele .btn'); await page.waitForTimeout(80); }
      if (celes) console.log(`  ${celes} celebration card(s)`);
      await checkScreen(`${t.id}/${lid} end`);
      if (shots) await page.screenshot({ path: path.join(OUT, `${t.id}-${lid}-end${dark ? '-dark' : ''}.png`), fullPage: true });
      console.log(`walked ${t.id}/${lid}: ${n} screens`);
    }
  }
  const state = await page.evaluate(() => ({ stars: Studio.game.total(), level: Studio.game.level(), badges: Object.keys(Studio.game.earned()) }));
  console.log('state', JSON.stringify(state));
  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'No problems found.');
  console.log(errors.length ? 'CONSOLE ERRORS:\n' + [...new Set(errors)].join('\n') : 'No console errors.');
  await browser.close();
})();
