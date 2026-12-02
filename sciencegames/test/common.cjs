// Shared helpers for the Science Games browser tests. See README.md in this folder.
const path = require('path');
const { chromium } = require('playwright');
const OUT = process.env.SG_OUT || path.join(__dirname, 'out');
const BASE = process.env.SG_BASE || 'http://127.0.0.1:8765/sciencegames/';
const PEER = process.env.SG_PEER || 'peerhost=127.0.0.1&peerport=9000&peerpath=/';
const TAILWIND_JS = process.env.SG_TAILWIND_JS || '';   // local stand in when cdn.tailwindcss.com is unreachable
require('fs').mkdirSync(OUT, { recursive: true });

async function newPage(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 860 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|ERR_/.test(m.text())) page.errors.push('console: ' + m.text()); });
  if (process.env.SG_OFFLINE_FONTS !== '0') await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  if (TAILWIND_JS) await page.route(/cdn\.tailwindcss\.com/, r => r.fulfill({ path: TAILWIND_JS, contentType: 'application/javascript' }));
  // fast: scale game delays (setTimeout of 300ms or more) so whole games finish quickly
  if (opts.fast) await page.addInitScript(f => { const st = window.setTimeout; window.setTimeout = (fn, ms, ...a) => st(fn, (ms || 0) >= 300 ? ms * f : ms, ...a); }, opts.fast);
  return page;
}
module.exports = { chromium, OUT, S: OUT, BASE, PEER, newPage };
