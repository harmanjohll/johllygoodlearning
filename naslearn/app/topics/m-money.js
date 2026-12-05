/* NasLearn · Maths · Money (Primary 2, Singapore currency)
   Coins (5¢, 10¢, 20¢, 50¢, $1) and notes ($2, $5, $10, $50); counting in cents
   up to $1 and in dollars up to $100; writing $3.45 and 85¢; changing between
   dollars and cents; comparing; adding and taking away in dollars only or in
   cents only; one step story sums, including change.

   Two topic widgets live here:
   mny-purse  tap coins and notes from a tray into a purse to make an amount, with
              the total said in words ("$1, 50¢ and 20¢ make $1.70"). With static
              (or as a fig) it draws a set of coins and notes.
   mny-shop   a figure: things on a shelf with price tags. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- money helpers (amounts are always held in cents) ---------- */
  const pad2 = (n) => String(n).padStart(2, '0');
  const fmt = (c) => (c < 100 ? `${c}¢` : c % 100 ? `$${Math.floor(c / 100)}.${pad2(c % 100)}` : `$${c / 100}`);
  const isNote = (d) => d >= 200;
  const kindOf = (d) => (isNote(d) ? 'note' : 'coin');
  const one = (d) => `a ${fmt(d)} ${kindOf(d)}`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const andList = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
  const sum = (a) => a.reduce((s, d) => s + d, 0);
  const desc = (a) => a.slice().sort((x, y) => y - x);
  const WORD = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen'];
  const ALL = [5, 10, 20, 50, 100, 200, 500, 1000, 5000];
  const COIN_R = { 5: 19, 10: 20.5, 20: 22.5, 50: 25, 100: 27 };
  const GOLD = { 5: true, 100: true };
  const NW = 68, NH = 38;
  const noun = (a) => { const n = a.filter(isNote).length; return n === 0 ? 'coins' : n === a.length ? 'notes' : 'coins and notes'; };
  const pieces = (a) => { const w = noun(a); return a.length === 1 ? `1 ${w.replace(/s$/, '')}` : `${a.length} ${w}`; };

  /** One coin or note, drawn to scale: coins as circles, notes as rectangles. */
  function itemSVG(d) {
    if (isNote(d)) {
      return `<svg class="mny-n n${d}" width="${NW}" height="${NH}" viewBox="0 0 ${NW} ${NH}" aria-hidden="true" focusable="false"><rect class="bg" x="1" y="1" width="${NW - 2}" height="${NH - 2}" rx="4"/><rect class="in" x="5" y="5" width="${NW - 10}" height="${NH - 10}" rx="2"/><circle class="por" cx="${NW - 15}" cy="${NH / 2}" r="7.5"/><text x="25" y="${NH / 2 + 1}">${fmt(d)}</text></svg>`;
    }
    const r = COIN_R[d], s = Math.ceil(r * 2 + 3), c = s / 2;
    return `<svg class="mny-c ${GOLD[d] ? 'gold' : 'silver'}" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true" focusable="false"><circle class="rim" cx="${c}" cy="${c}" r="${r}"/><circle class="face" cx="${c}" cy="${c}" r="${r - 3.5}"/><text x="${c}" y="${c + 1}" style="font-size:${d === 10 ? 15 : 16}px">${fmt(d)}</text></svg>`;
  }

  /** "$1, 50¢ and 20¢ make $1.70." Lists each piece, or groups them when there are many. */
  function sentence(items) {
    const a = desc(items);
    if (!a.length) return '';
    if (a.length === 1) return `${cap(one(a[0]))}.`;
    let names;
    if (a.length <= 6) names = a.map(fmt);
    else {
      const groups = [];
      a.forEach((d) => { const g = groups.find((q) => q[0] === d); if (g) g[1]++; else groups.push([d, 1]); });
      names = groups.map(([d, n]) => (n === 1 ? fmt(d) : `${WORD[n] || n} ${fmt(d)} ${kindOf(d)}s`));
    }
    const t = sum(a), cents = a.every((d) => d < 100);
    return cap(`${andList(names)} make ${cents && t >= 100 ? `${t}¢, which is ${fmt(t)}` : fmt(t)}.`);
  }

  /** The fewest pieces that make the target from the tray, or exactly `count` pieces. */
  function solve(target, tray, count) {
    const ds = desc(tray);
    if (count) {
      const out = [];
      const dfs = (rem, k, from) => {
        if (k === 0) return rem === 0;
        for (let i = from; i < ds.length; i++) if (ds[i] <= rem) { out.push(ds[i]); if (dfs(rem - ds[i], k - 1, i)) return true; out.pop(); }
        return false;
      };
      if (dfs(target, count, 0)) return out;
    }
    const best = new Array(target + 1).fill(Infinity), via = new Array(target + 1).fill(0);
    best[0] = 0;
    for (let v = 1; v <= target; v++) for (const d of ds) if (d <= v && best[v - d] + 1 < best[v]) { best[v] = best[v - d] + 1; via[v] = d; }
    if (best[target] === Infinity) return null;
    const out = [];
    for (let v = target; v > 0; v -= via[v]) out.push(via[v]);
    return desc(out);
  }

  S.css('mny', `
.mny{display:grid;gap:10px;justify-items:center;width:100%}
.mny-set{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:center;max-width:440px}
.mny-it{display:grid;place-items:center}
.mny-c .rim{stroke-width:1.6}
.mny-c.gold .rim{fill:color-mix(in srgb,var(--kin) 34%,var(--paper));stroke:var(--kin)}
.mny-c.silver .rim{fill:color-mix(in srgb,var(--ink3) 18%,var(--paper));stroke:var(--ink3)}
.mny-c .face{fill:none;stroke-width:1;opacity:.55}
.mny-c.gold .face{stroke:var(--kin)}
.mny-c.silver .face{stroke:var(--ink3)}
.mny-c text,.mny-n text{font-family:var(--text);font-weight:700;fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.mny-n text{font-size:17px}
.mny-n.n200{--nt:var(--maths)}
.mny-n.n500{--nt:var(--science)}
.mny-n.n1000{--nt:var(--shu)}
.mny-n.n5000{--nt:var(--malay)}
.mny-n .bg{fill:color-mix(in srgb,var(--nt) 24%,var(--paper));stroke:var(--nt);stroke-width:1.5}
.mny-n .in{fill:none;stroke:var(--nt);stroke-width:.9;opacity:.55}
.mny-n .por{fill:color-mix(in srgb,var(--nt) 12%,var(--paper));stroke:var(--nt);stroke-width:1}
.mny-pbox{width:100%;display:grid;gap:5px}
.mny-lab{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:700 15px var(--text);color:var(--ink2)}
.mny-lab span{font-weight:400;color:var(--ink3);font-size:14.5px;text-align:right}
.mny-purse{min-height:84px;display:flex;flex-wrap:wrap;gap:2px 4px;align-items:center;justify-content:center;padding:8px;border:2px dashed var(--line2);border-radius:16px;background:var(--bg2);transition:border-color .15s,background .15s}
.mny-purse.has{border-style:solid;border-color:var(--subj);background:var(--soft)}
.mny-purse.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.mny-purse.wrong{border-color:var(--shu)}
.mny-empty{color:var(--ink3);font-size:16px}
.mny-b{appearance:none;background:transparent;border:0;border-radius:12px;min-width:48px;min-height:48px;padding:2px;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;color:inherit}
.mny-b:hover{background:var(--bg2)}
.mny-purse .mny-b:hover{background:color-mix(in srgb,var(--subj) 9%,transparent)}
.mny-b:active{transform:scale(.93)}
.mny-b:focus-visible{outline:3px solid var(--subj);outline-offset:1px}
.mny-b:disabled{opacity:.35;pointer-events:none}
.mny-b.new svg{animation:mnyIn .28s ease-out both}
@keyframes mnyIn{from{opacity:0;transform:translateY(-10px) scale(.85)}}
.mny-total{display:grid;justify-items:center;text-align:center;gap:2px;font:700 19px/1.35 var(--text);min-height:26px;max-width:40ch}
.mny-total b{font-size:32px;line-height:1.1}
.mny-note{font-size:16px;color:var(--ink2);min-height:22px;text-align:center}
.mny-tray{width:100%;display:grid;gap:6px;padding-top:10px;border-top:1.5px solid var(--line)}
.mny-tray .mny-lab{justify-content:center}
.mny-row{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-items:center}
.mny.lock .mny-tray{opacity:.45}
.mny-clear{margin-top:2px}
.mny-shop{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));width:100%;max-width:400px;margin:0 auto;row-gap:14px}
.mny-item{display:grid;justify-items:center;gap:7px;min-width:0}
.mny-shelf{width:100%;display:grid;justify-items:center;border-bottom:3px solid var(--line2);padding:0 4px 3px}
.mny-ic{width:64px;height:56px;overflow:visible}
.mny-ic .i{fill:none;stroke:var(--ink2);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mny-ic .f{fill:var(--soft);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.mny-ic .d{fill:var(--subj);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.mny-ic .k{fill:color-mix(in srgb,var(--kin) 40%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.mny-ic .p{fill:var(--paper);stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.mny-ic .dot{fill:var(--ink2)}
.mny-tag{position:relative;font:700 18px/1.2 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--ink3);border-radius:4px 10px 10px 4px;padding:3px 9px 3px 19px;white-space:nowrap}
.mny-tag::before{content:"";position:absolute;left:6px;top:50%;width:6px;height:6px;margin-top:-4px;border-radius:50%;border:1.5px solid var(--ink3)}
.mny-nm{font-size:15.5px;color:var(--ink2);text-align:center}
`);

  /* ---------- mny-purse: make an amount with coins and notes ----------
     cfg: target (cents), tray [cents, ...] (default every coin and note), start [cents],
          count (use exactly this many pieces), fewest (use the fewest pieces),
          secret (do not say the target in a hint: for change, where finding it is the task),
          answer [cents] (what Show me puts in), max (pieces the purse holds, default 15).
     Figure: static: true (or as a fig), show [cents], hideTotal. */
  S.widget('mny-purse', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    if (!live) {
      const a = (cfg.show || cfg.start || []).slice();
      const w = el('div', 'mny mny-fig');
      w.innerHTML = `<div class="mny-set" role="img" aria-label="${esc(cap(andList(a.map(one))))}">${a.map((d) => `<span class="mny-it">${itemSVG(d)}</span>`).join('')}</div>${cfg.hideTotal || !a.length ? '' : `<div class="mny-total"><span>${sentence(a)}</span><b>${fmt(sum(a))}</b></div>`}`;
      host.appendChild(w);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const marked = !free && cfg.target != null;
    const tray = (cfg.tray || ALL).slice().sort((x, y) => x - y);
    const MAX = cfg.max || 15;
    const T = cfg.target;
    const best = marked && cfg.fewest ? (solve(T, tray) || []).length : 0;
    let items = (cfg.start || []).slice(), fresh = null;
    const coins = tray.filter((d) => !isNote(d)), notes = tray.filter(isNote);
    const what = notes.length && coins.length ? 'a coin or a note' : notes.length ? 'a note' : 'a coin';
    const w = el('div', 'mny');
    w.innerHTML = `<div class="mny-pbox"><div class="mny-lab">Purse<span class="mny-tip"></span></div><div class="mny-purse"></div></div>
      <div class="mny-total" aria-live="polite"></div>
      <div class="mny-note" aria-live="polite"></div>
      <div class="mny-tray" role="group" aria-label="Coins and notes to use"><div class="mny-lab">Tap ${what} to put it in the purse.</div>${[coins, notes].filter((r) => r.length).map((r) => `<div class="mny-row">${r.map((d) => `<button type="button" class="mny-b" data-add="${d}" aria-label="Put in ${one(d)}">${itemSVG(d)}</button>`).join('')}</div>`).join('')}</div>
      <button type="button" class="btn mny-clear" data-clear hidden>Empty the purse</button>`;
    host.appendChild(w);
    const purse = w.querySelector('.mny-purse'), tot = w.querySelector('.mny-total'), note = w.querySelector('.mny-note'), tip = w.querySelector('.mny-tip'), clear = w.querySelector('[data-clear]');

    function paint() {
      const a = desc(items);
      let marked1 = false;
      purse.innerHTML = a.length
        ? a.map((d, i) => { const isNew = !marked1 && d === fresh && a[i + 1] !== d && !S.reducedMotion(); if (isNew) marked1 = true; return `<button type="button" class="mny-b${isNew ? ' new' : ''}" data-take="${d}" aria-label="Take out ${one(d)}">${itemSVG(d)}</button>`; }).join('')
        : '<span class="mny-empty">The purse is empty.</span>';
      purse.classList.toggle('has', a.length > 0);
      tip.textContent = a.length ? 'Tap one to take it out.' : '';
      tot.innerHTML = a.length ? `<span>${sentence(a)}</span><b>${fmt(sum(a))}</b>` : '';
      clear.hidden = a.length < 2;
      w.querySelectorAll('[data-add]').forEach((b) => { b.disabled = items.length >= MAX; });
    }
    w.addEventListener('click', (ev) => {
      const add = ev.target.closest('[data-add]'), take = ev.target.closest('[data-take]'), clr = ev.target.closest('[data-clear]');
      if (add) {
        const d = +add.dataset.add;
        items.push(d); fresh = d;
        note.textContent = items.length >= MAX ? `You put in ${one(d)}. The purse is full now.` : `You put in ${one(d)}.`;
      } else if (take) {
        const d = +take.dataset.take;
        items.splice(items.indexOf(d), 1); fresh = null;
        note.textContent = `You took out ${one(d)}.`;
      } else if (clr) {
        items = []; fresh = null;
        note.textContent = 'You took everything out.';
      } else return;
      S.sfx('tap');
      purse.classList.remove('right', 'wrong');
      paint(); ctx.changed();
      if (take || clr) { const f = purse.querySelector('[data-take]') || w.querySelector('[data-add]'); if (f) f.focus({ preventScroll: true }); }
    });
    // Enter on a coin or note acts on that button, not on the lesson's Check button.
    w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('.mny-b,[data-clear]')) ev.stopPropagation(); });
    paint();

    return {
      speak: () => sentence(items),
      ready: () => items.length > 0,
      check() {
        if (!marked) return { ok: true };
        const t = sum(items);
        let msg = '';
        if (t < T) msg = cfg.secret ? `You have ${fmt(t)} in the purse. That is not enough.` : `You have ${fmt(t)}. You need ${fmt(T)}, so put in ${fmt(T - t)} more.`;
        else if (t > T) msg = cfg.secret ? `You have ${fmt(t)} in the purse. That is too much.` : `You have ${fmt(t)}. That is ${fmt(t - T)} too much. Take something out.`;
        else if (cfg.count && items.length !== cfg.count) msg = `That makes ${fmt(T)}, but with ${pieces(items)}. Can you do it with exactly ${cfg.count}?`;
        else if (cfg.fewest && items.length > best) msg = `That makes ${fmt(T)} with ${pieces(items)}. Can you use fewer?`;
        purse.classList.toggle('right', !msg); purse.classList.toggle('wrong', !!msg);
        return msg ? { ok: false, msg } : { ok: true };
      },
      retry() { purse.classList.remove('wrong'); },
      reveal() {
        if (marked) { items = (cfg.answer || solve(T, tray, cfg.count) || []).slice(); fresh = null; paint(); purse.classList.add('right'); }
        note.textContent = '';
      },
      lock(on) { w.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- mny-shop: things on a shelf with price tags (figure) ----------
     cfg: items [{ kind, price (cents, or a label such as '?'), name? }]
     kinds: pencil, eraser, ruler, book, ball, kite, drink, car */
  const ICON = {
    pencil: '<path class="d" d="M14 40L44 10l8 8-30 30z"/><path class="p" d="M14 40l8 8-13 5z"/><path class="dot" d="M9 53l1.6-4.2 2.6 2.6z"/><path class="k" d="M44 10l4-4 8 8-4 4z"/>',
    eraser: '<path class="p" d="M8 26l30-9 18 8-30 9z"/><path class="p" d="M8 26l18 8v12L8 38z"/><path class="d" d="M26 34l30-9v12l-30 9z"/>',
    ruler: `<rect class="k" x="3" y="19" width="58" height="18" rx="2"/><path class="i" d="${[8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56].map((x, i) => `M${x} 19v${i % 2 ? 5 : 9}`).join('')}"/>`,
    book: '<path class="d" d="M14 6h32a4 4 0 0 1 4 4v32H18a4 4 0 0 0-4 4z"/><path class="p" d="M14 46a4 4 0 0 1 4-4h32v8H18a4 4 0 0 1-4-4z"/><rect class="p" x="24" y="14" width="18" height="9" rx="1.5"/>',
    ball: '<circle class="p" cx="32" cy="28" r="21"/><path class="d" d="M32 7C23 13 20 21 20 28s3 15 12 21C20 48 11 39 11 28S20 8 32 7z"/><path class="k" d="M32 7c9 6 12 14 12 21s-3 15-12 21c12-1 21-10 21-21S44 8 32 7z"/><circle class="i" cx="32" cy="28" r="21"/>',
    kite: '<path class="d" d="M32 3l18 18-18 25-18-25z"/><path class="i" d="M32 3v43M14 21h36M32 46c-7 3 5 5-1 9"/>',
    drink: '<path class="f" d="M20 20l4-7h16l4 7z"/><rect class="f" x="20" y="20" width="24" height="32" rx="2"/><rect class="d" x="20" y="29" width="24" height="11"/><path class="i" d="M36 13l3-10h6"/>',
    car: '<path class="d" d="M5 40v-9l9-3 8-10h19l10 10 8 3v9z"/><path class="p" d="M24 21h7v7H18zM35 21h5l7 7H35z"/><circle class="p" cx="18" cy="41" r="6.5"/><circle class="p" cx="46" cy="41" r="6.5"/><circle class="dot" cx="18" cy="41" r="2"/><circle class="dot" cx="46" cy="41" r="2"/>',
  };
  const NAME = { pencil: 'pencil', eraser: 'eraser', ruler: 'ruler', book: 'book', ball: 'ball', kite: 'kite', drink: 'drink', car: 'toy car' };
  S.widget('mny-shop', (host, cfg) => {
    const items = cfg.items || [];
    const price = (p) => (typeof p === 'number' ? fmt(p) : String(p));
    const box = el('div', 'mny-shop');
    box.style.setProperty('--n', Math.min(4, Math.max(1, items.length)));
    box.setAttribute('role', 'img');
    box.setAttribute('aria-label', items.map((it) => `${it.name || NAME[it.kind] || it.kind}, ${price(it.price)}`).join('; '));
    box.innerHTML = items.map((it) => `<div class="mny-item"><div class="mny-shelf"><svg class="mny-ic" viewBox="0 0 64 56" aria-hidden="true" focusable="false">${ICON[it.kind] || ''}</svg></div><span class="mny-tag">${esc(price(it.price))}</span><span class="mny-nm">${esc(it.name || NAME[it.kind] || it.kind)}</span></div>`).join('');
    const w = el('div', 'mny'); w.appendChild(box); host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- figures used below ---------- */
  const set = (show, hideTotal) => ({ type: 'mny-purse', static: true, show, hideTotal: hideTotal !== false });
  const shop = (...items) => ({ type: 'mny-shop', items: items.map(([kind, price]) => ({ kind, price })) });
  const COINS = [5, 10, 20, 50];

  window.Studio.topic({
    id: 'm-money', subject: 'maths', title: 'Money',
    unit: 'Measurement',
    blurb: 'Know our coins and notes, count and write amounts in dollars and cents, and work out what things cost and the change you get.',
    badge: { name: 'Money counter', glyph: 'star' },
    lessons: [
      {
        id: 'coins', title: 'Coins and notes', mins: 5,
        goal: 'Know our coins and notes, and count how much money there is.',
        screens: [
          { type: 'choice', text: 'These are the coins we use in Singapore.', fig: set([5, 10, 20, 50, 100]),
            ask: 'Which coin is worth the most?', options: ['50¢', '$1', '5¢'], answer: 1, cols: true, big: true,
            wrong: { 0: '50 is a bigger number than 1. But look at the signs: one coin shows cents and one shows dollars.', 2: '5¢ is the coin worth the least. Look for the one worth the most.' },
            hint: 'Look at the signs on the coins, not only the numbers.',
            why: 'The $1 coin is worth 1 dollar. A dollar is worth more than any coin in cents.' },
          { type: 'say', title: 'Cents and dollars',
            text: `The sign ¢ means ${term('cents')}. The sign $ means ${term('dollars')}. 100 cents make 1 dollar, so 100¢ is the same as $1.`,
            fig: set([50, 50], false) },
          { type: 'number', text: 'Start with the coin worth the most, then count on.', fig: set([20, 20, 10, 5]),
            ask: 'How much money is there?', answer: 55, unit: '¢',
            wrong: { 4: 'That is how many coins there are. Count how many cents they are worth.', 50: 'Count the 5¢ coin too.', 35: 'There are two 20¢ coins. Count both.' },
            hint: 'Start with the 20¢ coins: 20, 40, and keep counting on.',
            why: '20, 40, 50, 55. There is 55¢.' },
          { type: 'widget', ask: 'Make 35¢. Tap coins to put them in the purse.',
            widget: { type: 'mny-purse', tray: COINS, target: 35 },
            hint: 'Start with the biggest coin that is not too much.',
            why: '20¢, 10¢ and 5¢ make 35¢. Other ways work too, like 10¢, 10¢, 10¢ and 5¢.' },
          { type: 'choice', text: 'Here is a 50¢ coin.', fig: set([50]),
            ask: 'Which coins make the same amount?', options: ['Two 20¢ coins and a 10¢ coin', 'Five 5¢ coins', 'Two 20¢ coins'], answer: 0,
            wrong: { 1: 'Count them: 5, 10, 15, and on. Do five 5¢ coins reach 50¢?', 2: 'Count them: 20, 40. Is that 50¢?' },
            hint: 'Count on for each set. Which one reaches 50¢?',
            why: '20, 40, 50. Two 20¢ coins and a 10¢ coin make 50¢.' },
          { type: 'widget', ask: 'Make 70¢ with exactly 3 coins.',
            widget: { type: 'mny-purse', tray: COINS, target: 70, count: 3 },
            hint: 'Try the 50¢ coin first. How much more do you need?',
            why: '50¢, 10¢ and 10¢ make 70¢, with 3 coins.' },
          { type: 'number', text: 'We also pay with notes. Each note shows how many dollars it is worth.', fig: set([1000, 500, 200, 200]),
            ask: 'How many dollars are there?', answer: 19, unit: 'dollars',
            wrong: { 4: 'That is how many notes there are. Count how many dollars they are worth.', 17: 'There are two $2 notes. Count both.' },
            hint: 'Start with the $10 note, then count on.',
            why: '$10, then $15, $17, $19. There is $19.' },
          { type: 'widget', ask: 'Make $17 with notes.',
            widget: { type: 'mny-purse', tray: [200, 500, 1000, 5000], target: 1700 },
            hint: 'Start with the biggest note that is not too much.',
            why: '$10, $5 and $2 make $17.' },
          { type: 'number', text: 'Ali has a 50¢ coin, a 20¢ coin and three 5¢ coins.', fig: set([50, 20, 5, 5, 5]),
            ask: 'How much money does Ali have?', answer: 85, unit: '¢',
            wrong: { 5: 'That is how many coins there are. Count how many cents they are worth.', 75: 'Ali has three 5¢ coins. Count all three.', 80: 'Ali has three 5¢ coins. Count all three.' },
            hint: 'Start with the 50¢ coin, then count on.',
            why: '50, 70, 75, 80, 85. Ali has 85¢.' },
        ],
        takeaways: ['¢ means cents and $ means dollars.', '100¢ make $1.', 'To count money, start with the coin or note worth the most, then count on.'],
        say: { prompt: 'In your own words: how do you count a set of coins?', ref: 'Start with the coin worth the most. Then count on with each coin until all of them are counted.' },
      },
      {
        id: 'write', title: 'Dollars and cents', mins: 5,
        goal: 'Read and write amounts like $3.45, with dollars and cents.',
        screens: [
          { type: 'number', text: 'Here are a $2 note, a $1 coin and some coins in cents.', fig: set([200, 100, 20, 20, 5]),
            ask: 'The dollars make $3. How many cents are there?', answer: 45, unit: '¢',
            wrong: { 3: 'That is how many coins in cents there are. Count what they are worth.', 40: 'Count the 5¢ coin too.', 345: 'That is all the money. The question asks only for the cents.' },
            hint: 'Count only the coins in cents. Start with 20¢.',
            why: '20, 40, 45. There are 3 dollars and 45 cents.' },
          { type: 'say', title: 'Writing dollars and cents',
            text: '3 dollars and 45 cents is written $3.45. The dot splits the dollars from the cents. There are always 2 digits for the cents.',
            fig: set([200, 100, 20, 20, 5], false) },
          { type: 'choice', ask: 'Which is 6 dollars and 5 cents?', options: ['$6.05', '$6.50', '$65'], answer: 0, cols: true, big: true,
            wrong: { 1: '$6.50 is 6 dollars and 50 cents. The cents need 2 digits. How do you write 5 with 2 digits?', 2: '$65 is 65 dollars. Where does the dot go?' },
            hint: 'After the dot there are always 2 digits for the cents.',
            why: '5 cents is written with 2 digits: 05. So 6 dollars and 5 cents is $6.05.' },
          { type: 'widget', ask: 'Make $2.70.',
            widget: { type: 'mny-purse', tray: [5, 10, 20, 50, 100, 200], target: 270 },
            hint: 'Make the dollars first. Then make the cents.',
            why: '$2, 50¢ and 20¢ make $2.70: 2 dollars and 70 cents.' },
          { type: 'fill', text: 'Fill in the cents.', template: '2 dollars and 9 cents is $2.{0}', bank: ['09', '90', '9'], answers: ['09'],
            wrong: { 90: '$2.90 is 2 dollars and 90 cents. That is too many cents.', 9: 'After the dot there must be 2 digits.' },
            hint: 'The cents always have 2 digits after the dot.',
            why: '9 cents is written 09 after the dot. So 2 dollars and 9 cents is $2.09.' },
          { type: 'choice', ask: 'What does $1.05 mean?', options: ['1 dollar and 5 cents', '1 dollar and 50 cents', '105 dollars'], answer: 0,
            wrong: { 1: 'That would be written $1.50. Look at the 2 digits after the dot.', 2: 'The dot splits the dollars from the cents. How many dollars come before the dot?' },
            hint: 'Read the dollars before the dot, then the cents after it.',
            why: 'Before the dot is 1 dollar. After the dot, 05 is 5 cents. $1.05 is 1 dollar and 5 cents.' },
          { type: 'choice', fig: set([1000, 200, 50, 20, 5]),
            ask: 'How much money is this?', options: ['$12.75', '$12.57', '$1275'], answer: 0, cols: true,
            wrong: { 1: 'The dollars are right. Count the coins in cents again, starting with 50¢.', 2: 'That says 1275 dollars. Where does the dot go?' },
            hint: 'Count the dollars first. Then count the cents.',
            why: '$10 and $2 make $12. 50¢, 20¢ and 5¢ make 75¢. That is $12.75.' },
          { type: 'choice', text: 'Amy has three $1 coins and six 10¢ coins.', fig: set([100, 100, 100, 10, 10, 10, 10, 10, 10]),
            ask: 'How much money does Amy have?', options: ['$3.60', '$3.06', '$9'], answer: 0, cols: true,
            wrong: { 1: 'Each 10¢ coin is worth 10 cents, not 1 cent. Count them in tens.', 2: 'The 10¢ coins are cents, not dollars. Count the dollars and the cents on their own.' },
            hint: 'Count the dollars. Then count the 10¢ coins in tens.',
            why: 'Three $1 coins make $3. Six 10¢ coins make 60¢. Amy has $3.60.' },
          { type: 'widget', text: 'A ruler costs $1.25.', ask: 'Put $1.25 in the purse to pay for it.',
            widget: { type: 'mny-purse', tray: [5, 10, 20, 50, 100], target: 125 },
            hint: 'Make the 1 dollar first. Then make 25 cents.',
            why: '$1, 20¢ and 5¢ make $1.25.' },
        ],
        takeaways: ['$3.45 means 3 dollars and 45 cents.', 'The dot splits the dollars from the cents.', 'The cents always have 2 digits: $1.05 is 1 dollar and 5 cents.'],
        say: { prompt: 'In your own words: what does $1.05 mean?', ref: '$1.05 means 1 dollar and 5 cents. The 0 is there because the cents always have 2 digits.' },
      },
      {
        id: 'convert', title: 'Comparing and changing amounts', mins: 5,
        goal: 'Change dollars to cents and cents to dollars, and compare amounts of money.',
        screens: [
          { type: 'widget', text: 'Use only 50¢ coins.', ask: 'Make $2.',
            widget: { type: 'mny-purse', tray: [50], target: 200 },
            hint: 'Two 50¢ coins make $1. How many make $2?',
            why: 'Four 50¢ coins make 200¢. 100¢ make $1, so 200¢ is $2.' },
          { type: 'say', title: 'Dollars to cents',
            text: 'Each dollar is 100¢, so $2 is 200¢. For $2.50, add the cents too: 200¢ and 50¢ make 250¢.',
            fig: set([100, 100, 50], false) },
          { type: 'number', text: 'Here is $3.40.', fig: set([100, 100, 100, 20, 20]),
            ask: 'How many cents is $3.40?', answer: 340, unit: '¢',
            wrong: { 34: 'That is too few. $1 alone is 100¢.', 3040: 'Each dollar is 100 cents. How many cents are 3 dollars?', 3400: 'Each dollar is 100 cents, not 1000.' },
            hint: 'Count each $1 coin as 100¢. Then add the cents.',
            why: '$3 is 300¢. 300¢ and 40¢ make 340¢.' },
          { type: 'number', ask: 'How many cents is $5.05?', answer: 505, unit: '¢',
            wrong: { 550: 'That is $5.50. Look again at the 2 digits after the dot.', 55: 'That is too few. $5 alone is 500¢.' },
            hint: '$5 is 500¢. How many cents come after the dot?',
            why: '$5 is 500¢, and 05 after the dot is 5 cents. 500¢ and 5¢ make 505¢.' },
          { type: 'choice', text: 'Now go the other way.', ask: 'Which is the same as 160¢?', options: ['$1.60', '$16', '$1.06'], answer: 0, cols: true,
            wrong: { 1: '$16 is 16 dollars. That is far too much: 100¢ make only $1.', 2: '$1.06 is 106¢. Split 160¢ into 100¢ and the cents left over.' },
            hint: 'Take out 100¢ to make $1. How many cents are left?',
            why: '160¢ is 100¢ and 60¢. 100¢ make $1, so 160¢ is $1.60.' },
          { type: 'choice', fig: shop(['ball', 350], ['kite', 305]),
            ask: 'Which costs more?', options: ['The ball', 'The kite'], answer: 0, cols: true,
            wrong: { 1: 'Both cost 3 dollars, so look at the cents after the dot. How many cents does each have?' },
            hint: 'Both have 3 dollars. Compare the cents after the dot.',
            why: 'Look at the dollars first: both are 3 dollars. Then compare the cents: 50¢ is more than 5¢. The ball costs more.' },
          { type: 'choice', ask: 'Which is more, 250¢ or $2.05?', options: ['250¢', '$2.05'], answer: 0, cols: true, big: true,
            wrong: { 1: 'An amount in dollars is not always more. Change $2.05 into cents, then compare.' },
            hint: 'Change both amounts into cents first.',
            why: '$2.05 is 205¢. 250¢ is more than 205¢, so 250¢ is more.' },
          { type: 'order', row: true, ask: 'Put these in order, smallest first.', items: ['85¢', '$1.08', '$1.80'],
            hint: 'Is any amount less than $1? Then compare the cents of the others.',
            why: '85¢ is less than $1. $1.08 has 8 cents and $1.80 has 80 cents. So 85¢, $1.08, $1.80.' },
          { type: 'choice', text: 'A pen costs $1.20. Nas has these coins.', fig: set([20, 20, 20, 20, 20, 20]),
            ask: 'Does Nas have enough money to buy the pen?', options: ['Yes, just enough', 'No, she needs more', 'Yes, with money left over'], answer: 0,
            wrong: { 1: 'Count her coins in twenties. Then change the cents to dollars and cents.', 2: 'Count her coins in twenties. Will any be left after she pays?' },
            hint: 'Count the coins: 20, 40, and on. Then compare with $1.20.',
            why: '20, 40, 60, 80, 100, 120. She has 120¢, which is $1.20: just enough.' },
        ],
        takeaways: ['Each dollar is 100¢, so $3.40 is 340¢.', '100¢ make $1, so 160¢ is $1.60.', 'To compare, look at the dollars first, then the cents.'],
        say: { prompt: 'In your own words: how do you change $2.50 into cents?', ref: '$1 is 100 cents, so $2 is 200 cents. Add the 50 cents to make 250 cents.' },
      },
      {
        id: 'spend', title: 'Spending and change', mins: 5,
        goal: 'Add and take away money in dollars or in cents, and work out change.',
        screens: [
          { type: 'number', text: 'At the school bookshop.', fig: shop(['pencil', 45], ['eraser', 30], ['ruler', 60]),
            ask: 'Nas buys a pencil and an eraser. How much does she pay?', answer: 75, unit: '¢',
            wrong: { 15: 'That is how much more the pencil costs. She buys both, so put the two prices together.', 135: 'That is all three things. Nas buys only the pencil and the eraser.' },
            hint: 'Find the price of the pencil and of the eraser. Put them together.',
            why: '45¢ + 30¢ = 75¢. Nas pays 75¢.' },
          { type: 'say', title: 'Adding money',
            text: 'Add money like numbers. Cents add to cents: 45¢ + 30¢ = 75¢. Dollars add to dollars: $5 + $3 = $8.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: '45¢', w: 45, label: 'pencil' }, { v: '30¢', w: 30, label: 'eraser' }], total: '75¢' } },
          { type: 'number', text: 'A bag costs $35. A pair of shoes costs $48.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: '$35', w: 35, label: 'bag' }, { v: '$48', w: 48, label: 'shoes' }], total: '?' },
            ask: 'How much do they cost altogether?', answer: 83, unit: 'dollars',
            wrong: { 73: 'Check the ones: 5 + 8 is more than 10, so regroup.', 13: 'That is the difference. The question asks for both together.' },
            hint: 'Add the dollars: ones first, then tens. Regroup if you need to.',
            why: '$35 + $48 = $83. 5 + 8 = 13: write 3 and carry 1 ten.' },
          { type: 'number', text: 'Ben has 90¢. He spends 35¢ on a sticker.', fig: set([50, 20, 20]),
            ask: 'How much money does he have left?', answer: 55, unit: '¢',
            wrong: { 125: 'That adds. Ben spent money, so he has less left.', 65: 'Check the ones: 0 take away 5 cannot be done, so regroup.' },
            hint: 'Take what he spent away from what he had.',
            why: '90¢ − 35¢ = 55¢. Ben has 55¢ left.' },
          { type: 'say', title: 'Change',
            text: `When you pay more than the price, you get money back. This is your ${term('change')}. Change = money paid&nbsp;−&nbsp;price.`,
            fig: { type: 'bar', kind: 'part', parts: [{ v: '$6', w: 6, label: 'price' }, { v: '$4', w: 4, label: 'change' }], total: '$10 paid' } },
          { type: 'number', text: 'Mei buys this book. She pays with a $10 note.', fig: shop(['book', 700]),
            ask: 'How much change does she get?', answer: 3, unit: 'dollars',
            wrong: { 17: 'That adds. Change is what is left of the $10 after paying.', 7: '$7 is the price of the book. The change is the money she gets back.' },
            hint: 'Take the price away from the money she paid.',
            why: '$10 − $7 = $3. Mei gets $3 change.' },
          { type: 'widget', text: 'Siti buys a pen for 65¢. She pays with a $1 coin.', ask: 'Give Siti her change. Put it in the purse.',
            widget: { type: 'mny-purse', tray: COINS, target: 35, secret: true },
            hint: '$1 is 100¢. Count on from 65¢ until you reach 100¢.',
            why: '$1 is 100¢, and 100¢ − 65¢ = 35¢. Her change is 35¢, such as 20¢, 10¢ and 5¢.' },
          { type: 'number', fig: shop(['car', 1500], ['ball', 900]),
            ask: 'How much more does the toy car cost than the ball?', answer: 6, unit: 'dollars',
            wrong: { 24: 'That adds the two prices. “How much more” means find the difference.', 14: 'Look at the ones: 5 take away 9 cannot be done, so regroup.' },
            hint: 'Take the smaller price away from the bigger one.',
            why: '$15 − $9 = $6. The toy car costs $6 more.' },
          { type: 'choice', text: 'Ali pays $10 for a toy. He gets $4 change.',
            fig: { type: 'bar', kind: 'part', parts: [{ v: '?', w: 6, label: 'toy' }, { v: '$4', w: 4, label: 'change' }], total: '$10 paid' },
            ask: 'How much does the toy cost?', options: ['$6', '$14', '$4'], answer: 0, cols: true,
            wrong: { 1: '$14 is more than Ali paid. Can the toy cost more than the money he gave?', 2: '$4 is the change he got back. The toy cost the rest of the $10.' },
            hint: 'The $10 he paid is the whole bar. The change is one part.',
            why: '$10 − $4 = $6. The toy costs $6. Check: $6 + $4 = $10.' },
        ],
        takeaways: ['Add and take away money like numbers: cents with cents, dollars with dollars.', 'Change = money paid&nbsp;−&nbsp;price.', '“How much more” means find the difference.'],
        say: { prompt: 'In your own words: how do you work out your change?', ref: 'Take the price away from the money I paid. If I pay $10 for a $7 book, my change is $10 − $7 = $3.' },
      },
    ],
    keyIdeas: [
      { id: 'coins', text: 'Our <b>coins</b> are 5¢, 10¢, 20¢, 50¢ and $1. Some of our <b>notes</b> are $2, $5, $10 and $50.', say: 'Name the coins we use.',
        fig: { type: 'mny-purse', show: [5, 10, 20, 50, 100], hideTotal: true } },
      { id: 'hundred', text: '<b>100 cents</b> make 1 dollar: 100¢ is the same as $1.', say: 'How many cents make $1?' },
      { id: 'count', text: 'To <b>count</b> money, start with the coin or note worth the most, then count on.', say: 'How do you count a set of coins?' },
      { id: 'write', text: '<b>$3.45</b> means 3 dollars and 45 cents. The dot splits the dollars from the cents, and the cents always have 2 digits.', say: 'What does $3.45 mean?' },
      { id: 'convert', text: 'To change dollars to <b>cents</b>, count each dollar as 100 cents: $2.50 is 250¢.', say: 'How many cents is $2.50?' },
      { id: 'compare', text: 'To <b>compare</b> amounts, look at the dollars first, then the cents.', say: 'Which is more, $3.50 or $3.05?' },
      { id: 'change', text: '<b>Change</b> is the money you get back. Take the price away from the money you paid: pay $10 for a $7 book, and your change is $3.', say: 'You pay $10 for a $7 book. How much change do you get?' },
    ],
    glossary: [
      { term: 'cent, ¢', def: 'Small amounts of money are counted in cents. We write 50 cents as 50¢.' },
      { term: 'dollar, $', def: '1 dollar is 100 cents. We write 3 dollars as $3, and 3 dollars and 45 cents as $3.45.' },
      { term: 'coin', def: 'Money made of metal. Our coins are 5¢, 10¢, 20¢, 50¢ and $1.' },
      { term: 'note', def: 'Money made of paper or plastic. Some of our notes are $2, $5, $10 and $50.' },
      { term: 'price', def: 'How much something costs. The price of the pencil is 45¢.' },
      { term: 'change', def: 'The money you get back when you pay more than the price.' },
    ],
    quiz: [
      { type: 'number', lesson: 'coins', fig: set([50, 20, 10, 10, 5]), ask: 'How much money is there?', answer: 95, unit: '¢',
        why: '50, 70, 80, 90, 95. There is 95¢.' },
      { type: 'choice', lesson: 'coins', ask: 'Which is worth the same as a $1 coin?', options: ['Two 50¢ coins', 'Five 10¢ coins', 'A 50¢ coin and two 20¢ coins'], answer: 0,
        why: '50¢ and 50¢ make 100¢, and 100¢ is $1.' },
      { type: 'choice', lesson: 'write', ask: 'Which is 7 dollars and 5 cents?', options: ['$7.05', '$7.50', '$75'], answer: 0, cols: true, big: true,
        why: 'The cents always have 2 digits, so 5 cents is 05. 7 dollars and 5 cents is $7.05.' },
      { type: 'choice', lesson: 'write', fig: set([1000, 500, 50, 20]), ask: 'How much money is this?', options: ['$15.70', '$15.07', '$1570'], answer: 0, cols: true,
        why: '$10 and $5 make $15. 50¢ and 20¢ make 70¢. That is $15.70.' },
      { type: 'number', lesson: 'convert', ask: 'How many cents is $4.30?', answer: 430, unit: '¢',
        why: '$4 is 400¢. 400¢ and 30¢ make 430¢.' },
      { type: 'choice', lesson: 'convert', ask: 'Which amount is the greatest?', options: ['$2.09', '$2.90', '250¢'], answer: 1, cols: true,
        why: '250¢ is $2.50. All three have 2 dollars, so compare the cents: 90 cents is the most. $2.90 is the greatest.' },
      { type: 'number', lesson: 'spend', text: 'A book costs $8. Lina pays with a $10 note.', ask: 'How much change does she get?', answer: 2, unit: 'dollars',
        why: '$10 − $8 = $2. Lina gets $2 change.' },
      { type: 'number', lesson: 'spend', text: 'A pencil costs 40¢. A ruler costs 55¢.', ask: 'How much do they cost altogether?', answer: 95, unit: '¢',
        why: '40¢ + 55¢ = 95¢.' },
    ],
    explain: [
      { q: 'Ken says $1.05 and $1.50 are the same, because both have a 1, a 0 and a 5. Is he right? Tell me why.',
        points: ['No, they are different amounts.', '$1.05 is 1 dollar and 5 cents.', '$1.50 is 1 dollar and 50 cents.', 'The place of the 5 after the dot tells you what it is worth.'],
        model: 'Ken is not right. $1.05 is 1 dollar and 5 cents, but $1.50 is 1 dollar and 50 cents. In $1.50 the 5 is worth 50 cents, so $1.50 is more.' },
      { q: 'Ali has 8 coins. Nas has 3 coins. Ali says he must have more money. Is he right? Tell me why.',
        points: ['Not always.', 'Coins are worth different amounts.', 'Count what the coins are worth, not how many coins there are.', 'For example, three 50¢ coins make $1.50, but eight 5¢ coins make only 40¢.'],
        model: 'Ali may not be right. Coins are worth different amounts, so we count what they are worth, not how many there are. Three 50¢ coins make $1.50, but eight 5¢ coins make only 40¢.' },
    ],
    simulate: [
      { title: 'Fill the purse', intro: 'Tap coins and notes to put them in the purse. Tap one in the purse to take it out.',
        widget: { type: 'mny-purse', tray: ALL },
        prompts: ['Make $1 in three different ways.', 'Make 85¢ with as few coins as you can.', 'Make $17 with just 3 notes.'] },
      { title: 'Dollars and cents', intro: 'Change, compare and write amounts.',
        screens: [
          { type: 'number', ask: 'How many cents is $6.40?', answer: 640, unit: '¢', hint: 'Each dollar is 100 cents.', why: '$6 is 600¢. 600¢ and 40¢ make 640¢.' },
          { type: 'choice', ask: 'Which is 2 dollars and 8 cents?', options: ['$2.08', '$2.80', '$28'], answer: 0, cols: true, hint: 'The cents always have 2 digits.', why: '8 cents is written 08 after the dot, so $2.08.' },
          { type: 'choice', ask: 'Which is the same as 350¢?', options: ['$3.50', '$35', '$3.05'], answer: 0, cols: true, hint: 'Each 100¢ makes $1.', why: '300¢ is $3, and 50¢ more makes $3.50.' },
          { type: 'choice', ask: 'Which is less, $4.60 or $4.06?', options: ['$4.60', '$4.06'], answer: 1, cols: true, big: true, hint: 'Both have 4 dollars. Compare the cents.', why: 'Both have 4 dollars. 6 cents is less than 60 cents, so $4.06 is less.' },
          { type: 'widget', ask: 'Make $5.85 with as few coins and notes as you can.', widget: { type: 'mny-purse', tray: [5, 10, 20, 50, 100, 200, 500], target: 585, fewest: true },
            hint: 'Use the biggest note or coin that is not too much, again and again.', why: '$5, 50¢, 20¢, 10¢ and 5¢ make $5.85 with 5 coins and notes.' },
        ] },
      { title: 'At the shop', intro: 'Work out what things cost and the change you get.',
        screens: [
          { type: 'number', fig: shop(['drink', 70], ['eraser', 25]), ask: 'How much do the drink and the eraser cost altogether?', answer: 95, unit: '¢', hint: 'Add the two prices.', why: '70¢ + 25¢ = 95¢.' },
          { type: 'number', text: 'Raj pays for the kite with a $50 note.', fig: shop(['kite', 1200]), ask: 'How much change does he get?', answer: 38, unit: 'dollars', hint: 'Take the price away from $50.', why: '$50 − $12 = $38.' },
          { type: 'number', fig: shop(['book', 2400], ['car', 1800]), ask: 'How much more does the book cost than the toy car?', answer: 6, unit: 'dollars', hint: 'Find the difference: take the smaller price from the bigger one.', why: '$24 − $18 = $6.' },
          { type: 'widget', text: 'A drink costs 80¢. Tom pays with a $1 coin.', ask: 'Give Tom his change.', widget: { type: 'mny-purse', tray: COINS, target: 20, secret: true }, hint: 'Count on from 80¢ to 100¢.', why: '$1 is 100¢. 100¢ − 80¢ = 20¢.' },
          { type: 'number', text: 'Mum had $65. She spent $27 at the market.', ask: 'How much does she have left?', answer: 38, unit: 'dollars', hint: 'Take what she spent away from what she had.', why: '$65 − $27 = $38.' },
        ] },
    ],
  });
})();
