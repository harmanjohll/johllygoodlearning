/* NasLearn · Malay · Di kantin sekolah (Primary 2 kosa kata)
   Food, drink and buying at the school canteen. Names of common foods and
   drinks (nasi lemak, mi goreng, roti, kuih, buah, air kosong, air teh,
   susu); makanan and minuman; food on a pinggan, a drink in a cawan;
   asking and saying the price (Berapa harga roti? Harganya satu dolar.);
   $ is read dolar and ¢ is read sen; puluh and belas; buying politely
   (Selamat pagi, Mak Cik. Saya hendak membeli… Terima kasih, Mak Cik.);
   beratur and membuang sampah; healthy choices (buah, sayur, air kosong,
   kurang gula), said kindly: sweet things are enjoyed, not every day.
   The mistakes it targets: the wrong number word in a price (lima belas
   for 50¢), dolar and sen mixed up, asking without calling the seller
   first or with a bare order, pinggan and cawan mixed up, makan with a
   drink. Sums stay inside P2 Maths (whole dollars, or cents under a
   dollar); m-money teaches the money itself, and b-tanya and b-perintah
   teach berapa, tolong and sila, which are used here, not retaught.
   Left out: reduplicated words (sayur and kuih are used alone), baki
   (change), counting words other than in passing, and the reduplicated reply to thank you.
   "Mak Cik" is written with capitals for the stall aunty, as in Kata hubung.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widget (prefix kan):
     kan-gerai  Mak Cik's stall: tap a food or a drink to put it on the
                tray, tap it on the tray to take it off. The total is shown
                in figures and in Malay words, and a line of words says what
                happened. In a lesson it marks itself (want: { items } for
                an order, or { total } in cents); in Play it is free.
   Topic scenes (kan-*): the stall with Mak Cik, eating at a table, a plate
   and a cup, a queue, the rubbish bin, a thirsty boy, two trays. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- the stall: foods, drinks and prices (in cents) ---------- */
  const FOOD = {
    'nasi lemak': { c: 300, en: 'nasi lemak' },
    'mi goreng': { c: 200, en: 'fried noodles' },
    roti: { c: 100, en: 'bread' },
    kuih: { c: 40, en: 'a kuih' },
    buah: { c: 50, en: 'fruit' },
    'air kosong': { c: 30, en: 'plain water' },
    'air teh': { c: 60, en: 'tea' },
    susu: { c: 80, en: 'milk' },
  };
  const ALL = Object.keys(FOOD);
  const NUM = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
  /** A number from 1 to 99 in Malay words (no hyphens are ever needed). */
  const kata = (n) => (n < 10 ? NUM[n] : n === 10 ? 'sepuluh' : n === 11 ? 'sebelas' : n < 20 ? `${NUM[n - 10]} belas` : `${NUM[Math.floor(n / 10)]} puluh${n % 10 ? ' ' + NUM[n % 10] : ''}`);
  /** An amount in cents, said in Malay: 230 is "dua dolar tiga puluh sen". */
  const sebut = (c) => { const d = Math.floor(c / 100), s = c % 100; return [d ? `${kata(d)} dolar` : '', s ? `${kata(s)} sen` : ''].filter(Boolean).join(' '); };
  /** An amount in cents, in figures, as P2 Maths writes it: $2, $2.30, 70¢. */
  const fmt = (c) => (c < 100 ? `${c}¢` : c % 100 ? `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}` : `$${c / 100}`);

  /* ---------- drawings of each food (viewBox 0 0 60 44, bottom at 44) ---------- */
  const PLATE = '<ellipse class="paper" cx="30" cy="35" rx="27" ry="7.5"/>';
  const CUP = (liq) => '<path class="ink" d="M42 15c9 0 9 13-1.6 13"/><path class="paper" d="M16 7h28l-3.6 33H19.6z"/>'
    + `<path class="${liq}" d="M17.4 16h25.2l-2.5 23H19.9z"/><path class="ink" d="M16 7h28l-3.6 33H19.6z"/>`;
  const slice = (x, cls) => `<path class="kan-bread" d="M${x} 41V22c-5 0-6-12 9-12s14 12 9 12v19z"/><path class="${cls}" d="M${x + 3} 39V20.5c-3 0-3.5-8 6-8s9 8 6 8V39z"/>`;
  const ICON = {
    'nasi lemak': PLATE + '<circle class="kan-cuc" cx="12" cy="35" r="3.6"/><circle class="kan-cuc" cx="18" cy="37.5" r="3.6"/>'
      + '<path class="kan-rice" d="M12 35c0-13 7-19 15-19s15 6 15 19z"/><path class="ink" d="M19 28l2-1M25 23h2M31 27l2-1M23 32h2M33 32h2" style="stroke-width:1.4" opacity=".6"/>'
      + '<path class="shu" d="M24 18c3-5 10-4 10 0s-7 4-10 0z"/><ellipse class="kan-rice" cx="45" cy="33" rx="9" ry="5.5"/><circle class="kin" cx="45" cy="32.6" r="3.2"/>',
    'mi goreng': PLATE + '<path class="kan-mee" d="M9 35c1-12 10-18 21-18s20 6 21 18z"/>'
      + '<path class="ink" d="M15 31q3-3 6 0t6 0 6 0 6 0 6 0M18 25q3-3 6 0t6 0 6 0 6 0" style="stroke-width:1.5"/><circle class="shu" cx="24" cy="21" r="2.2"/><path class="kan-cuc" d="M35 20l6-3 2 3-6 2z"/>',
    roti: slice(10, 'kan-crumb') + slice(30, 'kan-crumb'),
    kuih: '<ellipse class="paper" cx="30" cy="38" rx="23" ry="5"/><rect class="kan-pink" x="17" y="13" width="26" height="6"/><rect class="paper" x="17" y="19" width="26" height="6"/>'
      + '<rect class="kan-pink" x="17" y="25" width="26" height="6"/><rect class="paper" x="17" y="31" width="26" height="6"/><rect class="ink" x="17" y="13" width="26" height="24" rx="2"/>',
    buah: '<path class="shu" d="M30 15c-6-6-18-3-18 7 0 11 8 18 18 18s18-7 18-18c0-10-12-13-18-7z"/><path class="ink" d="M30 15c-6-6-18-3-18 7 0 11 8 18 18 18s18-7 18-18c0-10-12-13-18-7zM30 15q1-6 5-9"/>'
      + '<path class="kan-cuc" d="M33 9c4-5 10-4 11-2-3 4-8 5-11 2z"/>',
    'air kosong': CUP('kan-water') + '<path class="ink" d="M22 20l1.6 15" style="stroke-width:1.6" opacity=".5"/>',
    'air teh': CUP('kan-teh'),
    susu: '<path class="paper" d="M19 17l5-10h12l5 10v26H19z"/><path class="ink" d="M19 17h22M24 7l-1 10M36 7l1 10"/><rect class="dye" x="19" y="25" width="22" height="10"/>'
      + '<path class="paper" d="M30 26.5q-3.5 4.5 0 7q3.5-2.5 0-7z" style="stroke:none"/>',
    sayur: '<path class="kan-cuc" d="M30 41C16 37 12 23 18 12c6 4 10 12 12 29zM30 41c14-4 18-18 12-29-6 4-10 12-12 29zM30 41c-4-12-2-27 0-33 2 6 4 21 0 33z"/>'
      + '<path class="ink" d="M30 41l-9-24M30 41l9-24M30 41V14" style="stroke-width:1.3" opacity=".6"/>',
  };
  const icon = (n, cls) => `<svg class="pic-svg kan-ic${cls ? ' ' + cls : ''}" viewBox="0 0 60 44" aria-hidden="true" focusable="false">${ICON[n]}</svg>`;

  S.css('b-kantin', `
.pic-svg .kan-mee{fill:color-mix(in srgb,var(--kin) 50%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .kan-bread{fill:color-mix(in srgb,var(--kin) 58%,var(--paper));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .kan-crumb{fill:color-mix(in srgb,var(--kin) 16%,var(--paper))}
.pic-svg .kan-cuc{fill:color-mix(in srgb,var(--ok) 55%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.pic-svg .kan-pink{fill:color-mix(in srgb,var(--shu) 42%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.pic-svg .kan-rice{fill:light-dark(var(--paper),color-mix(in srgb,var(--ink) 88%,var(--paper)));stroke:var(--ink2);stroke-width:2;stroke-linejoin:round}
.pic-svg .kan-water{fill:light-dark(color-mix(in srgb,var(--malay) 26%,var(--paper)),color-mix(in srgb,var(--malay) 60%,var(--ink)))}
.pic-svg .kan-teh{fill:light-dark(color-mix(in srgb,var(--kin) 62%,var(--ink2)),color-mix(in srgb,var(--kin) 62%,var(--paper)))}
.pic-svg .kan-sweat{fill:color-mix(in srgb,var(--malay) 55%,var(--paper))}
.pic-svg .kan-gap{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:5 5}
.pic-svg .kan-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .kan-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .kan-lab{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .kan-tag{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.kan{display:grid;gap:12px;width:100%}
.kan-stall{display:grid;gap:8px;padding:0 6px 6px;border-radius:12px;background:var(--bg2);overflow:hidden}
.kan-awn{height:12px;margin:0 -6px;background:repeating-linear-gradient(90deg,var(--subj) 0 22px,var(--paper) 22px 44px);border-bottom:1.5px solid var(--line2)}
.kan-menu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.kan-item{appearance:none;display:grid;justify-items:center;align-content:start;gap:1px;min-height:82px;padding:4px 2px;border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;background:var(--paper);color:var(--ink);font:inherit;cursor:pointer;touch-action:manipulation;transition:transform .1s}
.kan-item:active{transform:translateY(2px)}
.kan-item:focus-visible,.kan-got:focus-visible,.kan-clear:focus-visible{outline:3px solid var(--subj);outline-offset:1px}
.kan svg.kan-ic{width:46px;height:34px;max-width:none;margin:0}
.kan-nm{font:400 14.5px/1.12 var(--text);text-align:center}
.kan-pr{font:700 15.5px var(--text);color:var(--subj)}
.kan-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.kan-lab{font:700 16px var(--text);color:var(--ink2)}
.kan-tray{min-height:84px;display:flex;flex-wrap:wrap;gap:2px 4px;align-items:center;justify-content:center;padding:8px;border:2px dashed var(--line2);border-radius:16px;background:var(--paper);transition:border-color .15s,background .15s}
.kan-tray.has{border-style:solid;border-color:var(--subj);background:var(--soft)}
.kan-tray.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 12%,var(--paper))}
.kan-tray.wrong{border-color:var(--shu)}
.kan-got{appearance:none;display:grid;justify-items:center;min-width:56px;min-height:58px;padding:2px 4px;border:0;border-radius:10px;background:transparent;color:var(--ink);font:400 13.5px/1.1 var(--text);cursor:pointer;touch-action:manipulation}
.kan-got:hover{background:color-mix(in srgb,var(--subj) 9%,transparent)}
.kan-got svg.kan-ic{width:44px;height:32px}
.kan-got.wrong{background:color-mix(in srgb,var(--shu) 13%,transparent);box-shadow:inset 0 0 0 1.5px var(--shu)}
.kan-empty{color:var(--ink3);font-size:16px;text-align:center}
.kan-total{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:2px 12px;text-align:center;min-height:40px}
.kan-total small{font:700 15px var(--text);color:var(--ink3)}
.kan-total b{font:700 30px/1.15 var(--text)}
.kan-total span{font-size:19px;color:var(--ink2)}
.kan-clear{appearance:none;min-height:46px;padding:0 16px;border:1.5px solid var(--line2);border-radius:999px;background:var(--paper);color:var(--ink2);font:700 16px var(--text);cursor:pointer;touch-action:manipulation}
.kan-clear:disabled{opacity:.45;cursor:default}
.kan-note{min-height:1.5em;font-size:17px;line-height:1.4;color:var(--ink2);text-align:center}
.kan.lock .kan-menu,.kan.lock .kan-clear{opacity:.6}
.kan.lock button{pointer-events:none}
.kan-shelf{display:grid;gap:12px;width:100%}
.kan-gt{font:700 17px var(--text);color:var(--subj);text-align:center;margin-bottom:4px}
.kan-gi{display:flex;flex-wrap:wrap;gap:6px 2px;justify-content:center}
.kan-sh{display:grid;justify-items:center;width:56px;font-size:15px;line-height:1.2;text-align:center}
.kan-shelf svg.kan-ic{width:52px;height:38px;max-width:none;margin:0}
.kan-pl{display:grid;gap:8px;width:100%}
.kan-plh{font:700 17px var(--text);text-align:center;color:var(--subj)}
.kan-plg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 12px}
.kan-plr{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:6px;font-size:16.5px;padding:3px 0;border-bottom:1px dotted var(--line2)}
.kan-plr svg.kan-ic{width:34px;height:25px;max-width:none;margin:0}
.kan-plr b{font-weight:700}
.kan-tg{display:flex;align-items:center;justify-content:center;gap:18px;width:100%}
.kan-tg svg.kan-ic{width:104px;height:76px;max-width:none;margin:0}
.kan-tg span{display:block;font-size:18px;color:var(--ink2)}
.kan-tg b{display:block;font:700 42px/1.1 var(--text)}
.kan-qa{display:grid;gap:10px;width:100%;font-size:21px;line-height:1.4}
.kan-who{display:block;font:700 14px var(--text);color:var(--ink3)}
.kan-steps{list-style:none;margin:0;padding:0;display:grid;gap:10px;width:100%;counter-reset:kan}
.kan-steps li{display:grid;grid-template-columns:32px minmax(0,1fr);gap:2px 10px;align-items:center;counter-increment:kan}
.kan-steps li::before{content:counter(kan);grid-row:span 2;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--soft);color:var(--subj);font:700 16px var(--text)}
.kan-steps small{font:700 14px var(--text);color:var(--ink3)}
.kan-steps span{font-size:20px;line-height:1.3}
@media (max-width:360px){.kan-menu{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (prefers-reduced-motion: reduce){.kan-item,.kan-tray{transition:none}}
`);

  /* ---------- kan-gerai: Mak Cik's stall and a tray ----------
     cfg: items (names to sell, default all eight), start (names already on the tray),
          want: { items: ['roti', 'susu'] } (exactly these, in any order) or { total: 200 } (cents),
          show: the tray to reveal when want is a total, wrong { name: msg }, max (default 6).
          Without want it is free (Play). */
  S.widget('kan-gerai', (host, cfg, ctx) => {
    const free = !cfg.want;
    const list = (cfg.items || ALL).filter((n) => FOOD[n]);
    const MAX = cfg.max || 6;
    const tray = (cfg.start || []).slice();
    let marks = [];
    const root = el('div', 'kan');
    root.innerHTML = `<div class="kan-stall" aria-label="Gerai Mak Cik"><div class="kan-awn" aria-hidden="true"></div>
      <div class="kan-menu" role="group" aria-label="Makanan dan minuman di gerai">${list.map((n) => `<button type="button" class="kan-item" data-n="${esc(n)}" aria-label="${esc(n)}, ${sebut(FOOD[n].c)}">${icon(n)}<span class="kan-nm">${esc(n)}</span><span class="kan-pr">${fmt(FOOD[n].c)}</span></button>`).join('')}</div></div>
      <div><div class="kan-head"><span class="kan-lab">Dulang</span><button type="button" class="kan-clear" data-clear>Kosongkan dulang</button></div><div class="kan-tray"></div></div>
      <div class="kan-total"></div>
      <div class="kan-note" aria-live="polite"></div>`;
    host.appendChild(root);
    const trayEl = root.querySelector('.kan-tray'), totEl = root.querySelector('.kan-total'), note = root.querySelector('.kan-note'), clr = root.querySelector('[data-clear]');
    const total = () => tray.reduce((s, n) => s + FOOD[n].c, 0);
    let said = '';
    const tell = (ms, en) => { said = ms; note.innerHTML = g(ms, en); };
    function paint() {
      trayEl.innerHTML = tray.length
        ? tray.map((n, i) => `<button type="button" class="kan-got${marks.includes(i) ? ' wrong' : ''}" data-i="${i}" aria-label="${esc(n)} di atas dulang. Tekan untuk mengeluarkannya.">${icon(n)}<span>${esc(n)}</span></button>`).join('')
        : '<span class="kan-empty">Dulang masih kosong.</span>';
      trayEl.classList.toggle('has', tray.length > 0);
      const t = total();
      totEl.innerHTML = tray.length ? `<small>Jumlah</small><b>${fmt(t)}</b><span>${sebut(t)}</span>` : '<small>Jumlah</small><span>belum ada</span>';
      clr.disabled = !tray.length;
    }
    root.addEventListener('click', (ev) => {
      const it = ev.target.closest('.kan-item'), got = ev.target.closest('.kan-got'), empty = ev.target.closest('[data-clear]');
      if (it) {
        const n = it.dataset.n;
        if (tray.length >= MAX) tell('Dulang sudah penuh. Tekan makanan di atas dulang untuk mengeluarkannya.', 'The tray is full. Tap something on the tray to take it off.');
        else { tray.push(n); tell(`Kamu meletakkan ${n} di atas dulang. Harganya ${sebut(FOOD[n].c)}.`, `You put ${FOOD[n].en} on the tray. It costs ${fmt(FOOD[n].c)}.`); }
      } else if (got) {
        const n = tray.splice(+got.dataset.i, 1)[0];
        tell(`Kamu mengeluarkan ${n} dari dulang.`, `You took ${FOOD[n].en} off the tray.`);
      } else if (empty) {
        tray.length = 0; tell('Dulang sudah kosong.', 'The tray is empty now.');
      } else return;
      marks = []; trayEl.classList.remove('right', 'wrong');
      S.sfx('tap'); paint(); if (ctx && ctx.changed) ctx.changed();
      // On a phone the tray and the total sit below the stall: bring the line of words into view.
      if (!empty && note.scrollIntoView) note.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' });
      if (S.pref('readAloud', false)) S.speak(said);
    });
    // Enter on a button acts on that button, not on the lesson's Check button.
    root.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest('button')) ev.stopPropagation(); });
    paint();
    tell('Tekan makanan atau minuman untuk meletakkannya di atas dulang.', 'Tap a food or a drink to put it on the tray.');
    const count = (a) => a.reduce((m, n) => { m[n] = (m[n] || 0) + 1; return m; }, {});
    return {
      speak: () => `Di gerai: ${list.map((n) => `${n}, ${sebut(FOOD[n].c)}`).join('; ')}. ${tray.length ? `Di atas dulang: ${tray.join(', ')}. Jumlahnya ${sebut(total())}.` : 'Dulang masih kosong.'}`,
      ready: () => free || tray.length > 0,
      check() {
        if (free) return { ok: true };
        const w = cfg.want;
        if (w.total != null) {
          const t = total();
          if (t === w.total) { trayEl.classList.add('right'); return { ok: true }; }
          trayEl.classList.add('wrong');
          return { ok: false, msg: t < w.total
            ? g(`Jumlahnya ${sebut(t)}. Itu kurang daripada ${sebut(w.total)}.`, `The total is ${fmt(t)}. That is less than ${fmt(w.total)}.`)
            : g(`Jumlahnya ${sebut(t)}. Itu lebih daripada ${sebut(w.total)}.`, `The total is ${fmt(t)}. That is more than ${fmt(w.total)}.`) };
        }
        const want = count(w.items), got = count(tray);
        const extra = Object.keys(got).find((k) => got[k] > (want[k] || 0));
        if (extra) {
          marks = tray.map((n, i) => (n === extra ? i : -1)).filter((i) => i >= 0).slice(want[extra] || 0);
          paint(); trayEl.classList.add('wrong');
          const msg = want[extra]
            ? g(`Lihat ${extra} di atas dulang. Berapa yang diminta?`, `Look at the ${FOOD[extra].en} on the tray. How many were asked for?`)
            : (cfg.wrong && cfg.wrong[extra]) || g(`${cap(extra)} tidak diminta. Baca soalan sekali lagi.`, `${cap(FOOD[extra].en)} was not asked for. Read the question again.`);
          return { ok: false, msg };
        }
        if (Object.keys(want).some((k) => (got[k] || 0) < want[k])) {
          trayEl.classList.add('wrong');
          return { ok: false, msg: g('Semua di atas dulang betul, tetapi ada lagi yang belum diletakkan.', 'Everything on the tray is right, but something is still missing.') };
        }
        trayEl.classList.add('right');
        return { ok: true };
      },
      retry() {
        for (let k = marks.length - 1; k >= 0; k--) tray.splice(marks[k], 1);
        marks = []; trayEl.classList.remove('wrong'); paint();
        tell('Cuba lagi. Tambah atau keluarkan makanan dan minuman.', 'Try again. Add or take off food and drinks.');
      },
      reveal() {
        if (free) return;
        tray.length = 0; (cfg.want.items || cfg.show || []).forEach((n) => tray.push(n));
        marks = []; paint(); trayEl.classList.remove('wrong'); trayEl.classList.add('right');
        tell('Inilah dulang yang betul.', 'Here is the right tray.');
      },
      lock(on) { root.classList.toggle('lock', !!on); },
      destroy() {},
    };
  });

  /* ---------- figures in HTML ---------- */
  /** Foods and drinks in groups, each drawn with its name. */
  const shelf = (groups) => box(`<div class="kan-shelf">${groups.map(([t, names]) => `<div><div class="kan-gt">${t}</div><div class="kan-gi">${names.map((n) => `<span class="kan-sh">${icon(n)}<span>${n}</span></span>`).join('')}</div></div>`).join('')}</div>`);
  /** Mak Cik's price list. */
  const menu = (names) => box(`<div class="kan-pl"><div class="kan-plh">Senarai harga</div><div class="kan-plg">${names.map((n) => `<div class="kan-plr">${icon(n)}<span>${n}</span><b>${fmt(FOOD[n].c)}</b></div>`).join('')}</div></div>`);
  /** One food with its price in figures. */
  const tag = (n, c) => box(`<div class="kan-tg">${icon(n)}<div><span>${n}</span><b>${fmt(c == null ? FOOD[n].c : c)}</b></div></div>`);
  const talk = (lines) => box(`<div class="kan-qa">${lines.map(([who, t]) => `<p><span class="kan-who">${who}</span>${t}</p>`).join('')}</div>`);
  const steps = (list) => box(`<ol class="kan-steps">${list.map(([lab, t]) => `<li><small>${lab}</small><span>${t}</span></li>`).join('')}</ol>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);

  /* ---------- scenes (viewBox 0 0 340 172) ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const kid = (x, o) => P(x, FLOOR, (o && o.k) || 0.92, o || {});
  const nm = (x, t, y) => `<text class="kan-name" x="${x}" y="${y || 168}">${t}</text>`;
  const lab = (x, y, t) => `<text class="kan-lab" x="${x}" y="${y}">${t}</text>`;
  /** A food drawing centred on x, standing on y, at scale s. */
  const food = (n, x, y, s) => `<g transform="translate(${(x - 30 * s).toFixed(1)} ${(y - 44 * s).toFixed(1)}) scale(${s})">${ICON[n]}</g>`;
  const priceTag = (x, y, t) => `<rect class="paper" x="${x - 18}" y="${y}" width="36" height="18" rx="4"/><text class="kan-tag" x="${x}" y="${y + 13}">${t}</text>`;
  const table = (x1, x2, y) => `<rect class="fill" x="${x1}" y="${y}" width="${x2 - x1}" height="9" rx="2"/><path class="ink" d="M${x1 + 12} ${y + 9}V${FLOOR}M${x2 - 12} ${y + 9}V${FLOOR}"/>`;
  const tray = (x1, x2, y) => `<path class="fill" d="M${x1} ${y - 6}H${x2}l-5 8H${x1 + 5}z"/>`;
  const TUDUNG = (c) => `<path class="${c}" fill-rule="evenodd" d="M-17 -44C-19 -62 -15 -84 0 -84S19 -62 17 -44L19 -38H-19ZM-10 -61a10 11.5 0 1 0 20 0a10 11.5 0 1 0 -20 0Z"/>`;
  const makcik = (x, k) => P(x, FLOOR, k, { hair: 'long' }) + `<g transform="translate(${x} ${FLOOR}) scale(${k})">${TUDUNG('fill')}</g>`;
  /** A speech bubble along the top, its tail on the head of the person at x (scale k). */
  function bub(x, k, txt) {
    const w = Math.max(60, Math.round(txt.length * 8.4 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 6, h = 32, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FLOOR - 86 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="kan-say" x="${cx}" y="${y + 21}">${esc(txt)}</text>`;
  }
  /** The stall: a counter from L to 332 under an awning, Mak Cik behind it, a child in front.
      o: { L, name, hair, x, arm, foods: [[name, x, priceText?]], say, sayMc, mcx } */
  function stall(o) {
    const L = o.L || 156, top = 106, mx = o.mcx || 290, kx = o.x || 84, k = 0.92;
    let aw = `M${L - 4} 42H334V52`;
    const n = 8, step = (338 - L) / n;
    for (let i = 0; i < n; i++) { const x0 = 334 - i * step; aw += `Q${(x0 - step / 2).toFixed(1)} 62 ${(x0 - step).toFixed(1)} 52`; }
    return GR + `<path class="ink" d="M${L + 8} ${FLOOR}V52M326 ${FLOOR}V52"/>` + makcik(mx, 1)
      + `<rect class="fill" x="${L}" y="${top}" width="${332 - L}" height="${FLOOR - top}"/><path class="ink" d="M${L} ${top + 6}H332" opacity=".5"/>`
      + `<path class="dye" d="${aw}Z"/>`
      + (o.foods || []).map(([f, x, t]) => food(f, x, top + 2, 0.72) + (t ? priceTag(x, top + 14, t) : '')).join('')
      + (o.name ? kid(kx, { hair: o.hair, armUp2: o.arm }) + nm(kx, o.name) : '') + nm(mx, 'Mak Cik')
      + (o.say ? bub(kx, k, o.say) : '') + (o.sayMc ? bub(mx, 1, o.sayMc) : '');
  }
  const eat = (name, f, hair) => GR + kid(70, { hair }) + table(118, 326, 112) + food(f, 224, 112, 2.1) + nm(70, name);
  const sweat = (x, y) => `<path class="kan-sweat" d="M${x} ${y}q-3.5 6 0 8.5q3.5-2.5 0-8.5z"/>`;

  S.scene('kan-makan', eat('Ali', 'nasi lemak'));
  S.scene('kan-makan-mi', eat('Amin', 'mi goreng'));
  S.scene('kan-harga', stall({ name: 'Ali', foods: [['roti', 190, '$1'], ['kuih', 240, '40¢']], say: 'Berapa harga roti?' }));
  S.scene('kan-amin', stall({ name: 'Amin', foods: [['nasi lemak', 190], ['roti', 240]], say: '…' }));
  S.scene('kan-beri', stall({ name: 'Siti', hair: 'long', x: 118, arm: true, foods: [['mi goreng', 186]] }));
  S.scene('kan-teh', stall({ name: 'Ali', foods: [['air teh', 190, '60¢'], ['air kosong', 240, '30¢']], say: 'Saya mahu air teh…' }));
  S.scene('kan-pinggan', GR + table(20, 320, 116) + food('mi goreng', 100, 116, 1.95) + food('air teh', 240, 116, 1.95)
    + lab(100, 142, 'pinggan') + lab(240, 142, 'cawan'));
  S.scene('kan-beratur', stall({ L: 230, mcx: 292, foods: [['nasi lemak', 254]] })
    + kid(64, { hair: 'long' }) + kid(124) + kid(184, { hair: 'long' }) + '<path class="ink" d="M82 120h20M142 120h20" opacity=".35" style="stroke-dasharray:3 4"/>');
  S.scene('kan-sampah', GR + table(14, 116, 112) + '<ellipse class="paper" cx="62" cy="108" rx="26" ry="6"/>'
    + kid(160, { armUp2: true }) + '<rect class="paper" x="190" y="94" width="14" height="10" rx="2" transform="rotate(18 197 99)"/><path class="ink" d="M184 88q4-4 8-2M210 92l6 4M206 100l7 2" opacity=".6"/>'
    + '<path class="fill" d="M228 106h44l-4 44h-36z"/><path class="ink" d="M240 114v30M250 114v30M260 114v30" opacity=".5"/><rect class="dye" x="224" y="98" width="52" height="8" rx="3"/>' + nm(160, 'Ali'));
  S.scene('kan-dahaga', '<circle class="kin" cx="286" cy="40" r="17"/><path class="ink" d="M286 11v6M286 63v6M257 40h6M309 40h6M266 20l4 4M302 56l4 4M306 20l-4 4M270 56l-4 4"/>' + GR + P(150, FLOOR, 1.15, { armUp: true })
    + sweat(126, 66) + sweat(174, 62) + sweat(180, 84) + sweat(122, 90) + '<circle class="kin" cx="226" cy="140" r="10"/><circle class="ink" cx="226" cy="140" r="10"/>' + nm(150, 'Amin'));
  S.scene('kan-dulang2', GR + table(6, 334, 124) + tray(10, 166, 124) + tray(174, 330, 124)
    + food('mi goreng', 38, 118, 0.88) + food('buah', 89, 118, 0.84) + food('air kosong', 139, 118, 0.86)
    + food('mi goreng', 202, 118, 0.88) + food('kuih', 253, 118, 0.84) + food('air teh', 303, 118, 0.86)
    + nm(88, 'Dulang Ali', 146) + nm(252, 'Dulang Amin', 146));
  S.scene('kan-mira', GR + kid(54, { hair: 'long' }) + table(100, 332, 120) + tray(110, 324, 120)
    + food('nasi lemak', 156, 114, 1.12) + '<circle class="kan-gap" cx="222" cy="88" r="24"/>' + food('air kosong', 286, 114, 1.12) + nm(54, 'Mira'));

  /* ---------- the topic ---------- */
  const FILL = g('Isi tempat kosong.', 'Fill in the gap.');
  const BUILD = g('Lihat gambar. Bina ayat tentang gambar ini.', 'Look at the picture. Build a sentence about it.');
  const SAY = g('Bagaimanakah kita menyebut harga ini?', 'How do we say this price?');
  const MENU = menu(ALL);

  window.Studio.topic({
    id: 'b-kantin', subject: 'malay', title: 'Di kantin sekolah',
    unit: 'Kosa kata',
    blurb: g('Namakan makanan dan minuman di kantin, tanya harga dalam dolar dan sen, beli dengan sopan, dan pilih makanan yang berkhasiat.', 'Name foods and drinks at the canteen, ask a price in dollars and cents, buy politely, and choose healthy food.'),
    badge: { name: 'Pembeli bijak', glyph: 'star' },
    lessons: [
      {
        id: 'makanan', title: 'Makanan dan minuman', mins: 5,
        goal: g('Namakan makanan dan minuman di kantin, dan pilih pinggan atau cawan.', 'Name foods and drinks at the canteen, and choose a plate or a cup.'),
        screens: [
          { type: 'choice', fig: pic('kan-makan', 'Ali berdiri di meja makan. Di atas pinggannya ada nasi putih, sebiji telur, timun dan sambal.'),
            text: g('Waktu rehat. Ali makan di kantin.', 'It is recess. Ali is eating at the canteen.'),
            ask: g('Lihat pinggan Ali. Apakah yang Ali makan?', 'Look at Ali’s plate. What is Ali eating?'),
            options: ['nasi lemak', 'mi goreng', 'roti'], answer: 0,
            wrong: { 1: g('Mi panjang dan nipis. Adakah ada mi di atas pinggan Ali?', 'Noodles are long and thin. Are there noodles on Ali’s plate?'),
              2: g('Roti berbentuk segi empat. Adakah ada roti di atas pinggan Ali?', 'Bread is square. Is there bread on Ali’s plate?') },
            hint: g('Lihat makanan putih, telur dan sambal di atas pinggan.', 'Look at the white food, the egg and the sambal on the plate.'),
            why: g('Ali makan nasi lemak. Nasi lemak ada nasi, telur, timun dan sambal.', 'Ali is eating nasi lemak: rice, egg, cucumber and sambal.') },
          { type: 'say', title: 'Makanan dan minuman',
            fig: shelf([['makanan', ['nasi lemak', 'mi goreng', 'roti', 'kuih', 'buah']], ['minuman', ['air kosong', 'air teh', 'susu']]]),
            text: g(`Nasi lemak ialah ${term('makanan')}. Kita makan makanan. Susu ialah ${term('minuman')}. Kita minum minuman.`, 'Nasi lemak is a food: we eat food. Milk is a drink: we drink drinks.') },
          { type: 'sort', ask: g('Makanan atau minuman? Pilih untuk setiap satu.', 'Food or drink? Choose for each one.'), bins: ['makanan', 'minuman'],
            items: [['nasi lemak', 0], ['air teh', 1], ['roti', 0], ['susu', 1], ['kuih', 0], ['air kosong', 1]],
            hint: g('Tanya diri kamu: adakah kita makan benda ini, atau minum benda ini?', 'Ask yourself: do we eat it, or drink it?'),
            why: g('Nasi lemak, roti dan kuih ialah makanan. Air teh, susu dan air kosong ialah minuman.', 'Nasi lemak, bread and kuih are foods. Tea, milk and water are drinks.') },
          { type: 'widget', text: g(`Ini gerai Mak Cik. Siti membawa ${term('dulang')}. Siti mahu makan roti dan minum susu.`, 'This is Mak Cik’s stall. Siti carries a tray. She wants to eat bread and drink milk.'),
            ask: g('Letakkan makanan dan minuman Siti di atas dulang.', 'Put Siti’s food and drink on the tray.'),
            widget: { type: 'kan-gerai', want: { items: ['roti', 'susu'] },
              wrong: { 'air kosong': g('Air kosong ialah minuman, tetapi Siti tidak meminta air kosong. Baca soalan sekali lagi.', 'Water is a drink, but Siti did not ask for water. Read the question again.'),
                'air teh': g('Air teh ialah minuman, tetapi Siti tidak meminta air teh. Baca soalan sekali lagi.', 'Tea is a drink, but Siti did not ask for tea. Read the question again.') } },
            hint: g('Apakah yang Siti mahu makan? Apakah yang Siti mahu minum?', 'What does Siti want to eat? What does she want to drink?'),
            why: g('Di atas dulang Siti ada roti dan susu. Roti ialah makanan. Susu ialah minuman.', 'Bread is a food. Milk is a drink.') },
          { type: 'say', title: 'Pinggan dan cawan', fig: pic('kan-pinggan', 'Sepinggan mi goreng dan secawan air teh di atas meja.'),
            text: g(`Makanan diletakkan di atas ${term('pinggan')}. Minuman dituang ke dalam ${term('cawan')}.`, 'Food is put on a plate. A drink is poured into a cup.') },
          { type: 'fill', text: g('Mak Cik menjual air teh.', 'Mak Cik sells tea.'), ask: FILL,
            template: 'Mak Cik menuang air teh ke dalam {0}.', bank: ['cawan', 'pinggan'], answers: ['cawan'],
            wrong: { pinggan: g('Pinggan itu leper. Air teh akan tumpah. Apakah yang boleh diisi dengan air teh?', 'A plate is flat. The tea would spill. What can hold the tea?') },
            hint: g('Air teh ialah minuman. Minuman dituang ke dalam apa?', 'Tea is a drink. What is a drink poured into?'),
            why: g('Mak Cik menuang air teh ke dalam cawan. Pinggan untuk makanan.', 'A plate is for food.') },
          { type: 'choice', fig: pic('kan-dahaga', 'Hari panas. Amin berpeluh selepas bermain bola.'),
            text: g('Amin dahaga selepas bermain bola.', 'Amin is thirsty after playing football.'),
            ask: g('Apakah yang Amin patut beli?', 'What should Amin buy?'),
            options: ['air kosong', 'kuih', 'mi goreng'], answer: 0,
            wrong: { 1: g('Kuih ialah makanan. Orang yang dahaga perlu minum.', 'Kuih is a food. Someone who is thirsty needs a drink.'),
              2: g('Mi goreng ialah makanan. Orang yang dahaga perlu minum.', 'Fried noodles are a food. Someone who is thirsty needs a drink.') },
            hint: g('Dahaga bermaksud kita mahu minum. Yang manakah minuman?', 'Thirsty means we want to drink. Which one is a drink?'),
            why: g('Amin patut membeli air kosong. Air kosong ialah minuman.', 'Plain water is a drink.') },
          { type: 'widget', fig: pic('kan-makan-mi', 'Amin berdiri di meja makan. Di atas pinggannya ada mi goreng.'), ask: BUILD,
            widget: { type: 'build', words: ['Amin', 'makan', 'mi', 'goreng', 'di', 'kantin', '.'], extra: ['minum'],
              hint: g('Mulakan dengan Amin. Apakah yang Amin buat?', 'Start with Amin. What is Amin doing?'),
              wrong: { minum: g('Mi goreng ialah makanan. Kita tidak minum mi goreng.', 'Fried noodles are a food. We do not drink fried noodles.') } },
            why: g('“Amin makan mi goreng di kantin.” Kita makan makanan dan minum minuman.', 'We eat food and drink drinks.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            starter: 'Di kantin, saya suka makan', ask: g('Apakah makanan yang kamu suka di kantin?', 'What food do you like at the canteen?'),
            min: 1, short: g('Tulis nama satu makanan.', 'Write the name of one food.'),
            example: 'Di kantin, saya suka makan nasi lemak.',
            hint: g('Fikirkan makanan yang kamu beli semasa rehat.', 'Think of a food you buy at recess.'),
            why: g('Kamu menamakan makanan yang kamu suka.', 'You named a food you like.') },
        ],
        takeaways: [
          g('Kita makan makanan: nasi lemak, mi goreng, roti, kuih dan buah.', 'We eat foods: nasi lemak, fried noodles, bread, kuih and fruit.'),
          g('Kita minum minuman: air kosong, air teh dan susu.', 'We drink drinks: plain water, tea and milk.'),
          g('Makanan di atas pinggan. Minuman di dalam cawan.', 'Food goes on a plate. A drink goes in a cup.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah perbezaan antara makanan dengan minuman?', 'In your own words: what is the difference between food and drink?'),
          ref: g('Kita makan makanan, seperti nasi lemak dan roti. Kita minum minuman, seperti air kosong dan susu.', 'We eat food, like nasi lemak and bread. We drink drinks, like water and milk.') },
      },
      {
        id: 'harga', title: 'Berapa harganya?', mins: 5,
        goal: g('Tanya harga, dan sebut harga dalam dolar dan sen.', 'Ask a price, and say a price in dollars and cents.'),
        screens: [
          { type: 'choice', fig: pic('kan-harga', 'Ali di gerai Mak Cik. Harga roti $1. Harga kuih 40¢. Ali bertanya: Berapa harga roti?'),
            text: g('Ali mahu membeli roti. Dia bertanya kepada Mak Cik.', 'Ali wants to buy bread. He asks Mak Cik.'),
            ask: g('Lihat harga roti. Apakah jawapan Mak Cik?', 'Look at the price of the bread. What does Mak Cik answer?'),
            options: ['Harganya satu dolar.', 'Harganya satu sen.', 'Harganya dua dolar.'], answer: 0,
            wrong: { 1: g('Sen untuk tanda ¢. Lihat tanda pada harga roti.', 'Sen is for the ¢ sign. Look at the sign in the price of the bread.'),
              2: g('Lihat nombor pada harga roti sekali lagi.', 'Look at the number in the price of the bread again.') },
            hint: g('Lihat tanda dan nombor pada harga roti.', 'Look at the sign and the number in the price of the bread.'),
            why: g('$1 dibaca satu dolar. Mak Cik berkata, “Harganya satu dolar.”', '$1 is read satu dolar.') },
          { type: 'say', title: 'Berapa harga…?', fig: talk([['Ali', 'Berapa harga roti?'], ['Mak Cik', 'Harganya satu dolar.']]),
            text: g(`Untuk tahu ${term('harga')}, kita bertanya, “Berapa harga roti?” Mak Cik menjawab, “Harganya satu dolar.”`, 'To find out the price, we ask, “Berapa harga roti?” Mak Cik answers, “Harganya satu dolar.”') },
          { type: 'choice', fig: tag('buah'), text: g('Ini harga sebiji buah.', 'This is the price of one piece of fruit.'), ask: SAY,
            options: ['lima puluh sen', 'lima puluh dolar', 'lima belas sen'], answer: 0,
            wrong: { 1: g('Dolar untuk tanda $. Lihat tanda selepas nombor 50.', 'Dolar is for the $ sign. Look at the sign after the number 50.'),
              2: g('Lima belas ialah 15. Lihat nombor itu sekali lagi.', 'Lima belas is 15. Look at the number again.') },
            hint: g('Lihat nombor itu. Kemudian lihat tanda selepasnya.', 'Look at the number. Then look at the sign after it.'),
            why: g('50¢ dibaca lima puluh sen. Tanda ¢ bermaksud sen.', '50¢ is read lima puluh sen. The ¢ sign means cents.') },
          { type: 'say', title: 'Dolar dan sen',
            fig: grid([['$1', 'satu dolar'], ['$3', 'tiga dolar'], ['50¢', 'lima puluh sen'], ['$2.50', 'dua dolar lima puluh sen']]),
            text: g(`Tanda $ dibaca ${term('dolar')}. Tanda ¢ dibaca ${term('sen')}. Seratus sen sama dengan satu dolar.`, 'The $ sign is read dolar. The ¢ sign is read sen. One hundred cents make one dollar.') },
          { type: 'fill', fig: tag('air teh'), text: g('Ini harga secawan air teh.', 'This is the price of a cup of tea.'), ask: FILL,
            template: 'Harganya enam {0} sen.', bank: ['puluh', 'belas'], answers: ['puluh'],
            wrong: { belas: g('Enam belas ialah 16. Lihat harga air teh sekali lagi.', 'Enam belas is 16. Look at the price of the tea again.') },
            hint: g('Belas untuk 11 hingga 19. Puluh untuk 20, 30, 40 dan seterusnya.', 'Belas is for 11 to 19. Puluh is for 20, 30, 40 and so on.'),
            why: g('60¢ dibaca enam puluh sen.', '60¢ is read enam puluh sen.') },
          { type: 'widget', text: g('Amin ada dua dolar. Dia mahu membelanjakan semuanya.', 'Amin has two dollars. He wants to spend all of it.'),
            ask: g('Pilih makanan untuk Amin. Jumlah harganya mesti dua dolar.', 'Choose food for Amin. The total must be two dollars.'),
            widget: { type: 'kan-gerai', items: ['nasi lemak', 'mi goreng', 'roti', 'kuih', 'buah'], want: { total: 200 }, show: ['mi goreng'] },
            hint: g('Lihat harga setiap makanan. Tekan dan lihat jumlahnya.', 'Look at each price. Tap and watch the total.'),
            why: g('Jumlah harganya dua dolar. Ada beberapa cara: mi goreng sahaja, atau roti dan dua biji buah.', 'The total is two dollars. There is more than one way: fried noodles alone, or bread and two pieces of fruit.') },
          { type: 'widget', text: g('Ali mahu tahu harga nasi lemak.', 'Ali wants to know the price of nasi lemak.'),
            ask: g('Bina soalan Ali.', 'Build Ali’s question.'),
            widget: { type: 'build', words: ['Berapa', 'harga', 'nasi', 'lemak', '?'], extra: ['.'],
              hint: g('Mulakan dengan kata tanya.', 'Start with the question word.'),
              wrong: { '.': g('Ini soalan. Tanda manakah di hujung soalan?', 'This is a question. Which mark goes at the end of a question?') } },
            why: g('“Berapa harga nasi lemak?” Kita menggunakan berapa untuk bertanya harga.', 'We use berapa to ask a price.') },
          { type: 'choice', fig: MENU, text: g('Mira membeli kuih dan air kosong.', 'Mira buys a kuih and plain water.'),
            ask: g('Lihat senarai harga. Berapakah jumlah harganya?', 'Look at the price list. What is the total price?'),
            options: ['tujuh puluh sen', 'tujuh puluh dolar', 'tujuh belas sen'], answer: 0,
            wrong: { 1: g('Lihat tanda pada harga kuih dan harga air kosong. Tanda itu $ atau ¢?', 'Look at the signs in the prices of the kuih and the water. Are they $ or ¢?'),
              2: g('Tujuh belas ialah 17. Cuba tambah dua harga itu sekali lagi.', 'Tujuh belas is 17. Try adding the two prices again.') },
            hint: g('Cari harga kuih dan harga air kosong. Kemudian tambahkan.', 'Find the price of the kuih and of the water. Then add them.'),
            why: g('40¢ dan 30¢ menjadi 70¢, iaitu tujuh puluh sen.', '40¢ and 30¢ make 70¢: tujuh puluh sen.') },
          { type: 'write', text: g('Kamu mahu membeli mi goreng. Kamu tidak tahu harganya.', 'You want to buy fried noodles. You do not know the price.'),
            ask: g('Tulis soalan kamu kepada Mak Cik.', 'Write your question to Mak Cik.'),
            need: [['berapa', 'berapakah'], ['harga', 'harganya']], end: '?', min: 3, short: g('Tulis soalan yang lengkap.', 'Write a whole question.'),
            example: 'Berapa harga mi goreng?',
            hint: g('Mulakan dengan kata tanya yang bertanya tentang nombor.', 'Start with the question word that asks about a number.'),
            why: g('Soalan kamu bertanya harga dan berakhir dengan tanda soal.', 'Your question asks the price and ends with a question mark.') },
        ],
        takeaways: [
          g('Untuk tahu harga, kita bertanya: Berapa harga roti?', 'To find out a price, we ask: Berapa harga roti?'),
          g('Kita menjawab: Harganya satu dolar.', 'We answer: Harganya satu dolar.'),
          g('Tanda $ dibaca dolar dan tanda ¢ dibaca sen.', 'The $ sign is read dolar and the ¢ sign is read sen.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita bertanya harga, dan bagaimanakah kita menjawab?', 'In your own words: how do we ask a price, and how do we answer?'),
          ref: g('Kita bertanya, “Berapa harga roti?” Jawapannya, “Harganya satu dolar.” Tanda $ dibaca dolar dan tanda ¢ dibaca sen.', 'We ask, “Berapa harga roti?” The answer: “Harganya satu dolar.” $ is read dolar and ¢ is read sen.') },
      },
      {
        id: 'sopan', title: 'Membeli dengan sopan', mins: 5,
        goal: g('Panggil Mak Cik, minta dengan sopan, ucapkan terima kasih, beratur dan buang sampah.', 'Call Mak Cik, ask politely, say thank you, queue and throw away rubbish.'),
        screens: [
          { type: 'choice', fig: pic('kan-amin', 'Amin berdiri di hadapan gerai Mak Cik. Dia mahu bercakap.'),
            text: g('Amin mahu membeli nasi lemak.', 'Amin wants to buy nasi lemak.'),
            ask: g('Apakah cara yang paling sopan untuk meminta?', 'Which is the most polite way to ask?'),
            options: ['Mak Cik, saya hendak membeli nasi lemak.', 'Hei, saya hendak membeli nasi lemak.', 'Bagi nasi lemak itu kepada saya cepat.'], answer: 0,
            wrong: { 1: g('Hei bukan cara memanggil orang dewasa. Siapakah yang Amin panggil?', 'Hei is not how we call a grown up. Who is Amin speaking to?'),
              2: g('Ayat ini menyuruh Mak Cik dengan kasar. Bagaimanakah kita bercakap dengan orang dewasa?', 'This orders Mak Cik about rudely. How do we speak to a grown up?') },
            hint: g('Dengan orang dewasa, kita memanggil mereka dahulu dengan sopan.', 'With a grown up, we call them first, politely.'),
            why: g('Amin memanggil Mak Cik dahulu. Kemudian dia menyebut apa yang dia hendak beli.', 'Amin calls Mak Cik first. Then he says what he wants to buy.') },
          { type: 'say', title: 'Membeli dengan sopan',
            fig: steps([['Ucapkan selamat', 'Selamat pagi, Mak Cik.'], ['Minta dengan sopan', 'Saya hendak membeli roti.'], ['Ucapkan terima kasih', 'Terima kasih, Mak Cik.']]),
            text: g(`Kita mengucapkan selamat dahulu. Kemudian kita berkata, “Saya ${term('hendak membeli')} roti.” Akhir sekali, kita mengucapkan terima kasih.`, 'First we greet. Then we say, “I would like to buy bread.” Last, we say thank you.') },
          { type: 'order', ask: g('Susun perbualan di kantin mengikut urutan.', 'Put the canteen conversation in order.'),
            items: ['Ali: Selamat pagi, Mak Cik.', 'Ali: Saya hendak membeli mi goreng.', 'Ali: Berapa harganya?', 'Mak Cik: Harganya dua dolar.', 'Ali: Terima kasih, Mak Cik.'],
            hint: g('Apakah yang kita sebut dahulu apabila kita bertemu orang? Apakah yang kita sebut di akhir?', 'What do we say first when we meet someone? What do we say at the end?'),
            why: g('Ali mengucapkan selamat, meminta mi goreng, bertanya harga, kemudian mengucapkan terima kasih.', 'Ali greets, asks for the noodles, asks the price, then says thank you.') },
          { type: 'widget', text: g('Siti berkata, “Mak Cik, saya hendak membeli mi goreng dan air kosong.”', 'Siti says, “Mak Cik, I would like to buy fried noodles and plain water.”'),
            ask: g('Letakkan pesanan Siti di atas dulang.', 'Put Siti’s order on the tray.'),
            widget: { type: 'kan-gerai', want: { items: ['mi goreng', 'air kosong'] },
              wrong: { 'air teh': g('Siti tidak meminta air teh. Baca kata Siti sekali lagi.', 'Siti did not ask for tea. Read Siti’s words again.'),
                'nasi lemak': g('Siti tidak meminta nasi lemak. Baca kata Siti sekali lagi.', 'Siti did not ask for nasi lemak. Read Siti’s words again.') } },
            hint: g('Baca kata Siti sekali lagi. Apakah dua benda yang dia minta?', 'Read Siti’s words again. Which two things does she ask for?'),
            why: g('Siti hendak membeli mi goreng dan air kosong. Jumlah harganya dua dolar tiga puluh sen.', 'Fried noodles and plain water. The total is $2.30.') },
          { type: 'choice', text: g('Ali tiada sudu. Sudu ada di belakang Mak Cik.', 'Ali has no spoon. The spoons are behind Mak Cik.'),
            ask: g('Apakah yang Ali patut katakan?', 'What should Ali say?'),
            options: ['Mak Cik, tolong ambilkan saya sudu.', 'Mak Cik, sila ambilkan saya sudu.', 'Mak Cik, ambilkan saya sudu cepat.'], answer: 0,
            wrong: { 1: g('Sila untuk menjemput orang membuat sesuatu. Di sini Ali meminta Mak Cik membantunya.', 'Sila is for inviting someone to do something. Here Ali is asking Mak Cik to help him.'),
              2: g('Ayat ini menyuruh Mak Cik dengan kasar. Apakah kata untuk meminta bantuan?', 'This orders Mak Cik about rudely. Which word asks for help?') },
            hint: g('Ali meminta Mak Cik membantunya. Kata manakah yang kita gunakan apabila kita meminta bantuan?', 'Ali is asking Mak Cik to help him. Which word do we use when we ask for help?'),
            why: g('“Mak Cik, tolong ambilkan saya sudu.” Kita menggunakan tolong apabila kita meminta pertolongan.', 'We use tolong when we ask for help.') },
          { type: 'fill', fig: pic('kan-beri', 'Siti di gerai Mak Cik. Ada sepinggan mi goreng di hadapan Siti.'),
            text: g('Mak Cik memberi Siti mi goreng.', 'Mak Cik gives Siti the fried noodles.'),
            ask: g('Apakah yang Siti katakan?', 'What does Siti say?'),
            template: '“{0}, Mak Cik.”', bank: ['Terima kasih', 'Selamat pagi', 'Maaf'], answers: ['Terima kasih'],
            wrong: { 'Selamat pagi': g('Siti sudah mengucapkan selamat pagi tadi. Sekarang Mak Cik sudah menolongnya.', 'Siti said good morning before. Now Mak Cik has helped her.'),
              Maaf: g('Kita berkata maaf apabila kita membuat salah. Adakah Siti membuat salah?', 'We say sorry when we have done something wrong. Has Siti done something wrong?') },
            hint: g('Mak Cik sudah menolong Siti. Apakah yang kita katakan apabila orang menolong kita?', 'Mak Cik has helped Siti. What do we say when someone helps us?'),
            why: g('“Terima kasih, Mak Cik.” Kita mengucapkan terima kasih apabila orang menolong kita.', 'We say thank you when someone helps us.') },
          { type: 'choice', fig: pic('kan-beratur', 'Tiga orang murid berdiri satu di belakang yang lain di hadapan gerai Mak Cik.'),
            ask: g('Lihat gambar. Apakah yang tiga orang murid itu buat?', 'Look at the picture. What are the three pupils doing?'),
            options: ['Mereka beratur.', 'Mereka berebut.', 'Mereka bermain.'], answer: 0,
            wrong: { 1: g('Berebut bermaksud semua orang mahu dahulu dan menolak. Adakah murid dalam gambar menolak?', 'Berebut means everyone pushes to be first. Are the pupils in the picture pushing?'),
              2: g('Lihat gambar. Adakah mereka bermain, atau menunggu di gerai?', 'Look at the picture. Are they playing, or waiting at the stall?') },
            hint: g('Lihat bagaimana mereka berdiri di hadapan gerai.', 'Look at how they are standing in front of the stall.'),
            why: g(`Mereka ${term('beratur')}. Beratur bermaksud berdiri satu di belakang yang lain dan menunggu giliran.`, 'They are queueing: standing one behind another and waiting for their turn.') },
          { type: 'widget', fig: pic('kan-sampah', 'Ali sudah habis makan. Dia membuang bungkusan ke dalam tong sampah.'),
            text: g('Ali sudah habis makan.', 'Ali has finished eating.'), ask: BUILD,
            widget: { type: 'build', words: ['Ali', 'membuang', 'sampah', 'ke', 'dalam', 'tong', 'sampah', '.'],
              hint: g('Mulakan dengan Ali. Apakah yang Ali buat?', 'Start with Ali. What is Ali doing?') },
            why: g('“Ali membuang sampah ke dalam tong sampah.” Kantin kita bersih.', 'Our canteen stays clean.') },
          { type: 'write', text: g('Kamu di gerai minuman. Kamu sudah memanggil Mak Cik.', 'You are at the drinks stall. You have called Mak Cik.'),
            starter: 'Mak Cik, saya hendak membeli', ask: g('Tulis apa yang kamu mahu beli.', 'Write what you want to buy.'),
            min: 1, short: g('Tulis nama minuman yang kamu mahu.', 'Write the name of the drink you want.'),
            example: 'Mak Cik, saya hendak membeli air kosong.',
            hint: g('Apakah minuman yang kamu mahu?', 'Which drink do you want?'),
            why: g('Kamu memanggil Mak Cik dahulu dan meminta dengan sopan.', 'You called Mak Cik first and asked politely.') },
        ],
        takeaways: [
          g('Panggil Mak Cik dan ucapkan selamat: Selamat pagi, Mak Cik.', 'Call Mak Cik and greet her: Selamat pagi, Mak Cik.'),
          g('Minta dengan sopan: Saya hendak membeli roti.', 'Ask politely: Saya hendak membeli roti.'),
          g('Ucapkan terima kasih, beratur dan buang sampah ke dalam tong sampah.', 'Say thank you, queue, and put rubbish in the bin.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: bagaimanakah kita membeli makanan dengan sopan?', 'In your own words: how do we buy food politely?'),
          ref: g('Kita beratur. Kita memanggil Mak Cik dan mengucapkan selamat. Kita berkata, “Saya hendak membeli roti.” Kemudian kita mengucapkan terima kasih.', 'We queue. We call Mak Cik and greet her. We say, “I would like to buy bread.” Then we say thank you.') },
      },
      {
        id: 'khasiat', title: 'Pilihan yang berkhasiat', mins: 5,
        goal: g('Pilih makanan dan minuman yang berkhasiat, dengan kurang gula.', 'Choose healthy food and drinks, with less sugar.'),
        screens: [
          { type: 'choice', fig: pic('kan-dulang2', 'Dua dulang di atas meja. Dulang Ali ada mi goreng, buah dan air kosong. Dulang Amin ada mi goreng, kuih dan air teh.'),
            ask: g('Lihat dua dulang ini. Dulang siapakah yang ada buah dan air kosong?', 'Look at the two trays. Whose tray has fruit and plain water?'),
            options: ['dulang Ali', 'dulang Amin'], answer: 0, cols: true,
            wrong: { 1: g('Lihat dulang Amin sekali lagi. Adakah ada buah?', 'Look at Amin’s tray again. Is there any fruit?') },
            hint: g('Cari buah dan cawan air kosong.', 'Find the fruit and the cup of plain water.'),
            why: g('Dulang Ali ada mi goreng, buah dan air kosong.', 'Ali’s tray has fried noodles, fruit and plain water.') },
          { type: 'say', title: 'Makanan yang berkhasiat', fig: shelf([['berkhasiat', ['buah', 'sayur', 'air kosong']]]),
            text: g(`Makanan yang ${term('berkhasiat')} baik untuk badan. Buah, sayur dan air kosong berkhasiat. Badan kita membesar dan kuat.`, 'Healthy food is good for the body. Fruit, vegetables and water are healthy. Our body grows and is strong.') },
          { type: 'multi', ask: g('Pilih semua yang baik untuk dimakan atau diminum setiap hari.', 'Choose all the ones that are good to eat or drink every day.'),
            options: ['buah', 'sayur', 'air kosong', 'kuih', 'air sirap'], answers: [0, 1, 2], cols: true,
            hint: g('Ingat tiga benda yang berkhasiat tadi.', 'Remember the three healthy things from before.'),
            why: g('Buah, sayur dan air kosong baik untuk setiap hari. Kuih manis dan air sirap sedap, tetapi ada banyak gula, jadi kita tidak makan kuih manis atau minum air sirap setiap hari.', 'Fruit, vegetables and water are good every day. Kuih and rose syrup drink are tasty, but have lots of sugar, so we do not have them every day.') },
          { type: 'widget', text: g('Siti mahu makan nasi lemak. Dia mahu minuman yang tiada gula.', 'Siti wants nasi lemak. She wants a drink with no sugar.'),
            ask: g('Letakkan nasi lemak dan minuman itu di atas dulang.', 'Put the nasi lemak and that drink on the tray.'),
            widget: { type: 'kan-gerai', want: { items: ['nasi lemak', 'air kosong'] },
              wrong: { 'air teh': g('Air teh di kantin biasanya ada gula. Minuman manakah yang tiada gula?', 'Tea at the canteen usually has sugar. Which drink has no sugar?'),
                susu: g('Susu berkhasiat, tetapi susu ada sedikit gula. Minuman manakah yang tiada gula langsung?', 'Milk is healthy, but it has a little sugar. Which drink has no sugar at all?') } },
            hint: g('Minuman manakah yang tiada gula langsung?', 'Which drink has no sugar at all?'),
            why: g('Air kosong tiada gula. Nasi lemak dan air kosong berharga tiga dolar tiga puluh sen.', 'Plain water has no sugar. Nasi lemak and water cost $3.30.') },
          { type: 'fill', fig: pic('kan-teh', 'Ali di gerai minuman. Harga air teh 60¢. Harga air kosong 30¢. Ali berkata: Saya mahu air teh.'),
            text: g('Ali suka air teh. Dia mahu air teh yang tidak terlalu manis.', 'Ali likes tea. He wants tea that is not too sweet.'),
            ask: g('Apakah yang Ali katakan kepada Mak Cik?', 'What does Ali say to Mak Cik?'),
            template: 'Mak Cik, saya hendak membeli air teh {0} gula.', bank: ['kurang', 'lebih'], answers: ['kurang'],
            wrong: { lebih: g('Lebih gula membuat air teh lebih manis. Ali mahu air teh yang tidak terlalu manis.', 'More sugar makes the tea sweeter. Ali wants it not too sweet.') },
            hint: g('Baca sekali lagi apa yang Ali mahu. Apakah yang membuat air teh manis?', 'Read again what Ali wants. What makes tea sweet?'),
            why: g(`Air teh ${term('kurang gula')} ada sedikit gula sahaja. Gula yang sedikit lebih baik untuk gigi kita.`, 'Tea with less sugar has only a little sugar. Less sugar is better for our teeth.') },
          { type: 'sort', ask: g('Setiap hari, atau jarang?', 'Every day, or only now and then?'), bins: ['setiap hari', 'jarang'],
            items: [['air kosong', 0], ['buah', 0], ['kek', 1], ['sayur', 0], ['air sirap', 1], ['kuih', 1]],
            hint: g('Benda manakah yang ada banyak gula?', 'Which ones have lots of sugar?'),
            why: g('Air kosong, buah dan sayur baik untuk setiap hari. Kek, air sirap dan kuih manis ada banyak gula. Kita boleh menikmatinya, tetapi jarang.', 'Water, fruit and vegetables are good every day. Cake, rose syrup drink and kuih have lots of sugar: we can enjoy them now and then.') },
          { type: 'choice', fig: pic('kan-mira', 'Dulang Mira ada sepinggan nasi lemak dan secawan air kosong. Ada tempat kosong di tengah dulang.'),
            text: g('Mira mahu makanan di atas dulangnya lebih berkhasiat.', 'Mira wants the food on her tray to be healthier.'),
            ask: g('Apakah yang Mira boleh tambah?', 'What can Mira add?'),
            options: ['buah', 'kuih', 'air teh'], answer: 0,
            wrong: { 1: g('Kuih sedap, tetapi ada banyak gula. Apakah yang baik untuk setiap hari?', 'Kuih is tasty, but has lots of sugar. What is good for every day?'),
              2: g('Mira sudah ada air kosong. Dia mahu menambah makanan yang berkhasiat.', 'Mira already has plain water. She wants to add a healthy food.') },
            hint: g('Fikirkan tiga benda yang berkhasiat.', 'Think of the three healthy things.'),
            why: g('Buah berkhasiat. Mira menambah buah di atas dulangnya.', 'Fruit is healthy. Mira adds fruit to her tray.') },
          { type: 'widget', text: g('Pada hari Sabtu, Siti pergi ke taman. Dia membawa minuman yang tiada gula dan sebiji buah.', 'On Saturday, Siti goes to the park. She takes a drink with no sugar and a piece of fruit.'),
            ask: g('Bina ayat tentang Siti.', 'Build a sentence about Siti.'),
            widget: { type: 'build', words: ['Siti', 'membawa', 'air', 'kosong', 'dan', 'buah', '.'], alts: [['Siti', 'membawa', 'buah', 'dan', 'air', 'kosong', '.']], extra: ['teh'],
              hint: g('Mulakan dengan Siti membawa.', 'Start with Siti membawa.'),
              wrong: { teh: g('Air teh biasanya ada gula. Siti membawa minuman yang tiada gula.', 'Tea usually has sugar. Siti takes a drink with no sugar.') } },
            why: g('“Siti membawa air kosong dan buah.” Air kosong dan buah berkhasiat.', 'Plain water and fruit are healthy.') },
          { type: 'write', text: g('Sekarang fikirkan tentang diri kamu.', 'Now think about yourself.'),
            starter: 'Makanan berkhasiat yang saya suka ialah', ask: g('Tulis satu buah atau sayur yang kamu suka.', 'Write one fruit or vegetable you like.'),
            min: 1, short: g('Tulis nama satu buah atau sayur.', 'Write the name of one fruit or vegetable.'),
            example: 'Makanan berkhasiat yang saya suka ialah pisang.',
            hint: g('Fikirkan buah atau sayur yang kamu makan di rumah atau di sekolah.', 'Think of a fruit or vegetable you eat at home or at school.'),
            why: g('Kamu menamakan makanan berkhasiat yang kamu suka.', 'You named a healthy food you like.') },
        ],
        takeaways: [
          g('Buah, sayur dan air kosong berkhasiat.', 'Fruit, vegetables and plain water are healthy.'),
          g('Air kosong tiada gula. Kita boleh meminta air teh kurang gula.', 'Plain water has no sugar. We can ask for tea with less sugar.'),
          g('Kuih dan air sirap sedap, tetapi bukan untuk setiap hari.', 'Kuih and rose syrup drink are tasty, but not for every day.'),
        ],
        say: { prompt: g('Dengan perkataan kamu sendiri: apakah pilihan yang berkhasiat di kantin, dan mengapa?', 'In your own words: what are healthy choices at the canteen, and why?'),
          ref: g('Buah, sayur dan air kosong berkhasiat. Air kosong tiada gula. Makanan yang berkhasiat membantu badan kita membesar dan kuat.', 'Fruit, vegetables and plain water are healthy. Water has no sugar. Healthy food helps our body grow and be strong.') },
      },
    ],
    keyIdeas: [
      { id: 'makanan', text: g('Kita makan <b>makanan</b>: nasi lemak, mi goreng, roti, kuih dan buah. Kita minum <b>minuman</b>: air kosong, air teh dan susu.', 'We eat foods and drink drinks.'),
        say: g('Apakah perbezaan antara makanan dengan minuman?', 'What is the difference between food and drink?') },
      { id: 'pinggan', text: g('Makanan diletakkan di atas <b>pinggan</b>. Minuman dituang ke dalam <b>cawan</b>.', 'Food goes on a plate. A drink is poured into a cup.'),
        say: g('Apakah yang kita letakkan di atas pinggan, dan di dalam cawan?', 'What goes on a plate, and what goes in a cup?'), fig: pic('kan-pinggan', 'Sepinggan mi goreng dan secawan air teh di atas meja.') },
      { id: 'harga', text: g('Untuk tahu harga, kita bertanya, “Berapa harga roti?” Jawapannya, “Harganya satu dolar.”', 'To find out a price, we ask, “Berapa harga roti?” The answer: “Harganya satu dolar.”'),
        say: g('Bagaimanakah kita bertanya harga?', 'How do we ask a price?') },
      { id: 'dolar-sen', text: g('Tanda $ dibaca <b>dolar</b>. Tanda ¢ dibaca <b>sen</b>. 50¢ ialah lima puluh sen, bukan lima belas sen.', 'The $ sign is read dolar and the ¢ sign is read sen. 50¢ is lima puluh sen, not lima belas sen.'),
        say: g('Bagaimanakah kita menyebut $2 dan 50¢?', 'How do we say $2 and 50¢?') },
      { id: 'sopan', text: g('Kita membeli dengan <b>sopan</b>: Selamat pagi, Mak Cik. Saya hendak membeli roti. Terima kasih, Mak Cik.', 'We buy politely: greet, ask, and say thank you.'),
        say: g('Apakah yang kita katakan semasa membeli makanan?', 'What do we say when we buy food?') },
      { id: 'beratur', text: g('Di kantin, kita <b>beratur</b> di gerai. Selepas makan, kita membuang sampah ke dalam tong sampah.', 'At the canteen we queue at the stall. After eating, we put our rubbish in the bin.'),
        say: g('Apakah yang kita buat di gerai, dan selepas makan?', 'What do we do at the stall, and after eating?'), fig: pic('kan-beratur', 'Tiga orang murid berdiri satu di belakang yang lain di hadapan gerai Mak Cik.') },
      { id: 'khasiat', text: g('Buah, sayur dan air kosong <b>berkhasiat</b>. Makanan yang manis sedap, tetapi bukan untuk setiap hari.', 'Fruit, vegetables and water are healthy. Sweet food is tasty, but not for every day.'),
        say: g('Apakah makanan dan minuman yang berkhasiat?', 'Which foods and drinks are healthy?') },
    ],
    glossary: [
      { term: 'makanan', def: g('Benda yang kita makan, seperti nasi lemak dan roti.', 'Food: things we eat, like nasi lemak and bread.') },
      { term: 'minuman', def: g('Benda yang kita minum, seperti air kosong dan susu.', 'A drink: something we drink, like water and milk.') },
      { term: 'dulang', def: g('Bekas leper untuk membawa pinggan dan cawan.', 'A tray: a flat thing for carrying plates and cups.') },
      { term: 'harga', def: g('Berapa banyak wang yang perlu kita bayar.', 'The price: how much money we need to pay.') },
      { term: 'beratur', def: g('Berdiri satu di belakang yang lain dan menunggu giliran.', 'To queue: stand one behind another and wait for your turn.') },
      { term: 'berkhasiat', def: g('Baik untuk badan kita, seperti buah, sayur dan air kosong.', 'Healthy: good for our body, like fruit, vegetables and water.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'makanan', ask: g('Di kantin, yang manakah minuman?', 'At the canteen, which one is a drink?'),
        options: ['susu', 'roti', 'kuih'], answer: 0,
        why: g('Susu ialah minuman. Roti dan kuih ialah makanan.', 'Milk is a drink. Bread and kuih are foods.') },
      { type: 'fill', lesson: 'makanan', text: g('Mak Cik menjual mi goreng di kantin.', 'Mak Cik sells fried noodles at the canteen.'), ask: FILL,
        template: 'Mak Cik meletakkan mi goreng di atas {0}.', bank: ['pinggan', 'cawan'], answers: ['pinggan'],
        why: g('Makanan di atas pinggan. Cawan untuk minuman.', 'Food goes on a plate. A cup is for drinks.') },
      { type: 'choice', lesson: 'harga', text: g('Ali bertanya, “Berapa harga roti?” Harga roti ialah $1.', 'Ali asks the price of the bread. The bread costs $1.'),
        ask: g('Apakah jawapan Mak Cik?', 'What does Mak Cik answer?'),
        options: ['Harganya satu dolar.', 'Harganya satu sen.', 'Harganya sepuluh dolar.'], answer: 0,
        why: g('$1 dibaca satu dolar. Mak Cik berkata, “Harganya satu dolar.”', '$1 is read satu dolar.') },
      { type: 'choice', lesson: 'harga', fig: tag('kuih'), text: g('Ini harga kuih di kantin.', 'This is the price of a kuih at the canteen.'), ask: SAY,
        options: ['empat puluh sen', 'empat belas sen', 'empat puluh dolar'], answer: 0,
        why: g('40¢ dibaca empat puluh sen. Tanda ¢ bermaksud sen, dan 40 ialah empat puluh.', '40¢ is read empat puluh sen. ¢ means cents, and 40 is empat puluh.') },
      { type: 'choice', lesson: 'sopan', text: g('Amin mahu membeli roti di kantin.', 'Amin wants to buy bread at the canteen.'),
        ask: g('Apakah cara yang paling sopan untuk meminta?', 'Which is the most polite way to ask?'),
        options: ['Mak Cik, saya hendak membeli roti.', 'Hei, saya hendak membeli roti.', 'Bagi roti itu kepada saya cepat.'], answer: 0,
        why: g('Amin memanggil Mak Cik dahulu, kemudian berkata, “Saya hendak membeli roti.”', 'Amin calls Mak Cik first, then says what he would like to buy.') },
      { type: 'choice', lesson: 'sopan', ask: g('Selepas makan di kantin, apakah yang kita buat dengan sampah?', 'After eating at the canteen, what do we do with our rubbish?'),
        options: ['Kita membuang sampah ke dalam tong sampah.', 'Kita meninggalkan sampah di atas meja.', 'Kita membuang sampah di bawah meja.'], answer: 0,
        why: g('Kita membuang sampah ke dalam tong sampah supaya kantin bersih.', 'We put rubbish in the bin so that the canteen stays clean.') },
      { type: 'choice', lesson: 'khasiat', ask: g('Di kantin, minuman manakah yang tiada gula?', 'At the canteen, which drink has no sugar?'),
        options: ['air kosong', 'air teh', 'air sirap'], answer: 0,
        why: g('Air kosong tiada gula. Air teh dan air sirap biasanya ada gula.', 'Plain water has no sugar. Tea and rose syrup drink usually have sugar.') },
      { type: 'choice', lesson: 'khasiat', text: g('Mira makan nasi lemak dan minum air kosong di kantin. Dia mahu menambah makanan yang berkhasiat.', 'Mira has nasi lemak and plain water at the canteen. She wants to add a healthy food.'),
        ask: g('Apakah yang Mira boleh tambah?', 'What can Mira add?'),
        options: ['buah', 'kuih', 'kek'], answer: 0,
        why: g('Buah berkhasiat. Kuih dan kek sedap, tetapi ada banyak gula.', 'Fruit is healthy. Kuih and cake are tasty, but have lots of sugar.') },
    ],
    explain: [
      { q: g('Harga kuih itu ialah 40¢. Siti berkata, “Harganya empat puluh dolar.” Apakah yang salah? Mengapa?', 'A kuih costs 40¢. Siti says, “Harganya empat puluh dolar.” What is wrong? Why?'),
        points: [g('Siti menyebut dolar, tetapi harga kuih dalam sen.', 'Siti says dollars, but the kuih’s price is in cents.'),
          g('Tanda ¢ dibaca sen. Tanda $ dibaca dolar.', 'The ¢ sign is read sen. The $ sign is read dolar.'),
          g('Siti patut berkata, “Harganya empat puluh sen.”', 'Siti should say, “Harganya empat puluh sen.”')],
        model: g('Siti patut berkata, “Harganya empat puluh sen.” Tanda ¢ dibaca sen, bukan dolar. Empat puluh dolar terlalu mahal untuk kuih.', 'Siti should say, “Harganya empat puluh sen.” The ¢ sign is read sen, not dolar. Forty dollars is far too much for one kuih.') },
      { q: g('Mak Cik berkata, “Air kosong ialah pilihan yang baik.” Mengapa?', 'Mak Cik says, “Plain water is a good choice.” Why?'),
        points: [g('Air kosong tiada gula.', 'Plain water has no sugar.'),
          g('Gula yang banyak tidak baik untuk gigi dan badan.', 'Lots of sugar is not good for our teeth and body.'),
          g('Air kosong menghilangkan dahaga.', 'Plain water takes away thirst.')],
        model: g('Air kosong ialah pilihan yang baik kerana air kosong tiada gula. Gula yang banyak tidak baik untuk gigi dan badan kita. Air kosong juga menghilangkan dahaga.', 'Plain water is a good choice because it has no sugar. Lots of sugar is not good for our teeth and body. Water also takes away thirst.') },
    ],
    simulate: [
      { title: 'Gerai Mak Cik',
        intro: g('Tekan makanan dan minuman untuk meletakkannya di atas dulang. Lihat jumlah harganya dalam angka dan dalam perkataan.', 'Tap foods and drinks to put them on the tray. Watch the total in figures and in words.'),
        widget: { type: 'kan-gerai' },
        prompts: [
          g('Letakkan nasi lemak dan air kosong. Berapakah jumlahnya?', 'Put nasi lemak and plain water on the tray. What is the total?'),
          g('Kamu ada dua dolar. Apakah yang kamu boleh beli?', 'You have two dollars. What can you buy?'),
          g('Buat dulang yang berkhasiat. Apakah yang kamu pilih?', 'Make a healthy tray. What do you choose?'),
        ] },
      { title: 'Berapa harganya?',
        intro: g('Baca harga. Pilih cara yang betul untuk menyebutnya.', 'Read the price. Choose the right way to say it.'),
        screens: [
          { type: 'choice', fig: tag('mi goreng'), ask: SAY,
            options: ['dua dolar', 'dua sen', 'dua puluh dolar'], answer: 0,
            wrong: { 1: g('Sen untuk tanda ¢. Lihat tanda pada harga ini.', 'Sen is for the ¢ sign. Look at the sign in this price.'),
              2: g('Dua puluh ialah 20. Lihat nombor itu sekali lagi.', 'Dua puluh is 20. Look at the number again.') },
            why: g('$2 dibaca dua dolar.', '$2 is read dua dolar.') },
          { type: 'choice', fig: tag('susu'), ask: SAY,
            options: ['lapan puluh sen', 'lapan belas sen', 'lapan puluh dolar'], answer: 0,
            wrong: { 1: g('Lapan belas ialah 18. Lihat nombor itu sekali lagi.', 'Lapan belas is 18. Look at the number again.'),
              2: g('Dolar untuk tanda $. Lihat tanda pada harga ini.', 'Dolar is for the $ sign. Look at the sign in this price.') },
            why: g('80¢ dibaca lapan puluh sen.', '80¢ is read lapan puluh sen.') },
          { type: 'choice', fig: tag('air kosong'), ask: SAY,
            options: ['tiga puluh sen', 'tiga belas sen', 'tiga dolar'], answer: 0,
            wrong: { 1: g('Tiga belas ialah 13. Lihat nombor itu sekali lagi.', 'Tiga belas is 13. Look at the number again.'),
              2: g('Dolar untuk tanda $. Lihat tanda pada harga ini.', 'Dolar is for the $ sign. Look at the sign in this price.') },
            why: g('30¢ dibaca tiga puluh sen.', '30¢ is read tiga puluh sen.') },
          { type: 'choice', text: g('Ali membeli roti dan sebiji buah. Jumlahnya $1.50.', 'Ali buys bread and a piece of fruit. The total is $1.50.'),
            ask: g('Bagaimanakah kita menyebut $1.50?', 'How do we say $1.50?'),
            options: ['satu dolar lima puluh sen', 'satu dolar lima belas sen', 'lima puluh dolar satu sen'], answer: 0,
            wrong: { 1: g('Lima belas ialah 15. Lihat nombor selepas titik.', 'Lima belas is 15. Look at the number after the dot.'),
              2: g('Nombor sebelum titik ialah dolar. Nombor selepas titik ialah sen.', 'The number before the dot is dollars. The number after the dot is cents.') },
            why: g('$1.50 dibaca satu dolar lima puluh sen. Dolar dahulu, kemudian sen.', 'Dollars first, then cents.') },
          { type: 'fill', fig: tag('nasi lemak'), ask: FILL, template: 'Harganya {0} dolar.', bank: ['tiga', 'tiga puluh', 'tiga belas'], answers: ['tiga'],
            wrong: { 'tiga puluh': g('Tiga puluh ialah 30. Lihat nombor itu sekali lagi.', 'Tiga puluh is 30. Look at the number again.'),
              'tiga belas': g('Tiga belas ialah 13. Lihat nombor itu sekali lagi.', 'Tiga belas is 13. Look at the number again.') },
            why: g('$3 dibaca tiga dolar.', '$3 is read tiga dolar.') },
        ] },
      { title: 'Di kantin',
        intro: g('Apakah yang kita katakan dan buat di kantin?', 'What do we say and do at the canteen?'),
        screens: [
          { type: 'fill', ask: FILL, template: 'Mak Cik meletakkan nasi lemak di atas {0}.', bank: ['pinggan', 'cawan'], answers: ['pinggan'],
            wrong: { cawan: g('Cawan untuk minuman. Nasi lemak ialah makanan.', 'A cup is for drinks. Nasi lemak is a food.') },
            why: g('Makanan di atas pinggan.', 'Food goes on a plate.') },
          { type: 'choice', text: g('Mira mahu membeli kuih.', 'Mira wants to buy a kuih.'), ask: g('Apakah cara yang paling sopan untuk meminta?', 'Which is the most polite way to ask?'),
            options: ['Mak Cik, saya hendak membeli kuih.', 'Hei, saya hendak membeli kuih.', 'Bagi kuih itu kepada saya cepat.'], answer: 0,
            wrong: { 1: g('Hei bukan cara memanggil orang dewasa.', 'Hei is not how we call a grown up.'),
              2: g('Ayat ini menyuruh Mak Cik dengan kasar.', 'This orders Mak Cik about rudely.') },
            why: g('Mira memanggil Mak Cik dahulu dan meminta dengan sopan.', 'Mira calls Mak Cik first and asks politely.') },
          { type: 'fill', text: g('Mak Cik memberi Amin susu.', 'Mak Cik gives Amin his milk.'), ask: g('Apakah yang Amin katakan?', 'What does Amin say?'),
            template: '“{0}, Mak Cik.”', bank: ['Terima kasih', 'Maaf'], answers: ['Terima kasih'],
            wrong: { Maaf: g('Kita berkata maaf apabila kita membuat salah. Mak Cik menolong Amin.', 'We say sorry when we have done something wrong. Mak Cik has helped Amin.') },
            why: g('Kita mengucapkan terima kasih apabila orang menolong kita.', 'We say thank you when someone helps us.') },
          { type: 'choice', text: g('Ramai murid mahu membeli makanan di gerai.', 'Many pupils want to buy food at the stall.'), ask: g('Apakah yang mereka patut buat?', 'What should they do?'),
            options: ['Mereka beratur.', 'Mereka berebut.', 'Mereka memotong barisan.'], answer: 0,
            wrong: { 1: g('Berebut bermaksud menolak supaya dapat dahulu. Itu tidak selamat.', 'Berebut means pushing to be first. That is not safe.'),
              2: g('Memotong barisan bermaksud masuk di hadapan orang lain. Itu tidak adil.', 'Cutting the queue means going in front of others. That is not fair.') },
            why: g('Mereka beratur dan menunggu giliran.', 'They queue and wait for their turn.') },
          { type: 'widget', text: g('Kamu mahu membeli susu.', 'You want to buy milk.'), ask: g('Bina ayat kamu kepada Mak Cik.', 'Build what you say to Mak Cik.'),
            widget: { type: 'build', words: ['Saya', 'hendak', 'membeli', 'susu', '.'], extra: ['?'],
              wrong: { '?': g('Ayat ini memberitahu, bukan bertanya. Tanda manakah di hujungnya?', 'This sentence tells, it does not ask. Which mark goes at the end?') } },
            why: g('“Saya hendak membeli susu.” Ayat ini berakhir dengan noktah.', 'This sentence ends with a full stop.') },
        ] },
    ],
  });
})();
