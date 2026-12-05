/* NasLearn · Malay · Hari, bulan dan waktu (Primary 2 kosa kata)
   The seven days of the week in order (Isnin to Ahad), written with a
   capital letter as kata nama khas; semalam, hari ini and esok (today is
   Rabu, so esok is Khamis), with sudah lalu and akan for the past and the
   coming day; the twelve months in order (Januari to Disember), with a
   capital letter; the times of the day (pagi, tengah hari, petang, malam)
   and what we do then; pada before a time (pada hari Sabtu, pada waktu
   malam), not di or ke.
   Real mistakes taught against: the order of days or months, semalam and
   esok swapped, a small letter for a day or a month, Selasa for Sabtu and
   Jun for Julai, a day name among the months, petang for the night, di for
   a time.
   Left out: which day starts the week (the strip simply starts at Isnin, as
   school timetables do), lusa and kelmarin, hujung minggu, siang, subuh and
   senja, dates and the number of days in a month, Tahun Baharu.
   Reduplicated words are avoided.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix msa):
     msa-kalendar  a week strip (seven day cards, today filled and tagged
                   "hari ini") or a year of twelve month cards. Tap the card
                   asked for (a day by name, esok or semalam from today, the
                   day or month after or before another); a wrong tap gets a
                   reason worked out from where it sits. Free in Play: tap a
                   day to make it today and see semalam and esok, or tap a
                   month to see its place in the year.
     msa-waktu     four pictures of the day. Modes: lihat (tap every picture
                   to see its name), pilih (sky only, names hidden: tap the
                   time asked), free in Play (choose a time, or Seterusnya,
                   and see the sky and what Siti and Ali do then).
   Topic scenes (msa-*): msa-pagi (sunrise, Siti at breakfast),
   msa-tghari (the sun high, Ali walking home from school), msa-petang (a
   low sun, Ali playing football, a long shadow), msa-malam (night through
   the window, Adik asleep). */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const hw = (t) => `<span class="msa-w">${t}</span>`;

  S.css('b-masa', `
.msa{display:grid;gap:12px;justify-items:center;width:100%;container-type:inline-size}
.msa-cal{display:grid;width:100%}
.msa-cal.d7{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 6px}
.msa-cal.m12{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.msa-slot{display:grid;gap:3px;align-content:start}
.msa-cell{appearance:none;margin:0;font:700 18px/1.15 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:10px;min-height:56px;width:100%;padding:4px 2px;display:grid;place-items:center;align-content:center;gap:2px;text-align:center;cursor:pointer;touch-action:manipulation;overflow:hidden;transition:transform .1s}
div.msa-cell{cursor:default}
.d7 .msa-cell{font-size:clamp(12px,5.2cqw,18px)}
.m12 .msa-cell{padding:4px 3px;font-size:clamp(12px,5cqw,18px)}
@container (min-width:440px){.msa-cal.m12{grid-template-columns:repeat(4,minmax(0,1fr))}}
@container (min-width:520px){.msa-cal.d7{grid-template-columns:repeat(7,minmax(0,1fr));gap:6px 4px}.d7 .msa-cell{font-size:clamp(15px,3cqw,19px)}}
.msa-cell small{font:600 12.5px/1 var(--mono);color:var(--ink3)}
.msa-cell:active:not(:disabled):not(div){transform:translateY(2px)}
.msa-cell.from{border:2px dashed var(--subj)}
.msa-cell.today{background:var(--subj);color:var(--on);border-color:var(--subj)}
.msa-cell[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 2px var(--subj)}
.msa-cell.today[aria-pressed=true]{background:var(--subj);box-shadow:inset 0 0 0 3px var(--on)}
.msa-cell.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 16%,var(--paper));color:var(--ink);box-shadow:none}
.msa-cell.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 10%,var(--paper));color:var(--ink);box-shadow:none}
.msa-tag{font:700 clamp(12px,4.8cqw,15px)/1.2 var(--text);color:var(--subj);text-align:center;min-height:1.2em}
.msa-line{font-size:19px;line-height:1.4;text-align:center;min-height:2.8em;max-width:36ch}
.msa-line>span{display:block}
.msa-w{color:var(--subj);font-weight:700}
.msa-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
.msa-tile{appearance:none;margin:0;padding:6px 6px 8px;border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;background:var(--paper);display:grid;gap:4px;justify-items:center;cursor:pointer;touch-action:manipulation;color:var(--ink);font:700 18px/1.2 var(--text);transition:transform .1s}
div.msa-tile{cursor:default}
.msa-tile .pic-svg{max-width:none;width:100%}
.msa-tile b{min-height:1.3em}
.msa-tile b.q{color:var(--ink3)}
.msa-tile:active:not(:disabled):not(div){transform:translateY(2px)}
.msa-tile[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 2px var(--subj)}
.msa-tile.seen b{color:var(--subj)}
.msa-tile.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper));box-shadow:none}
.msa-tile.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper));box-shadow:none}
.msa-big{width:100%}
.msa-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.msa-chip{appearance:none;font:700 18px/1.1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:999px;min-height:48px;padding:0 16px;cursor:pointer;touch-action:manipulation}
.msa-chip:active{transform:translateY(2px)}
.msa-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj)}
.msa-chip.quiet{font-weight:400;color:var(--ink2)}
.msa-row3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:100%}
.msa-row3>span{display:grid;gap:4px;justify-items:center;align-content:center;padding:12px 3px;border-radius:12px;border:1.5px solid var(--line2);background:var(--paper);font:700 clamp(14px,6.4cqw,20px)/1.2 var(--text);text-align:center}
.msa-row3>span small{font:400 clamp(12px,5cqw,15px)/1.25 var(--text);color:var(--ink2)}
.msa-row3>span.on{background:var(--subj);border-color:var(--subj);color:var(--on)}
.msa-row3>span.on small{color:var(--on)}
.pic-svg .msa-dawn{fill:color-mix(in srgb,var(--kin) 16%,var(--paper))}
.pic-svg .msa-day{fill:color-mix(in srgb,var(--subj) 22%,var(--paper))}
.pic-svg .msa-dusk{fill:color-mix(in srgb,var(--shu) 20%,var(--paper))}
.pic-svg .msa-night{fill:var(--fill,var(--subj))}
.pic-svg .msa-ray{fill:none;stroke:var(--kin);stroke-width:2.6;stroke-linecap:round}
.pic-svg .msa-ray2{fill:none;stroke:var(--shu);stroke-width:2.6;stroke-linecap:round}
.pic-svg .msa-leaf{fill:color-mix(in srgb,var(--ok) 45%,var(--paper));stroke:var(--ink2);stroke-width:2.2}
.pic-svg .msa-roof{fill:color-mix(in srgb,var(--shu) 65%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .msa-lit{fill:var(--kin);stroke:var(--ink2);stroke-width:2}
.pic-svg .msa-shade{fill:var(--ink3);opacity:.35}
.pic-svg .msa-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .msa-z{font:700 18px var(--text);fill:var(--ink3)}
@media (prefers-reduced-motion:reduce){.msa-cell,.msa-tile{transition:none}}
`);

  /* =========================================================
     Days and months
     ========================================================= */
  const DAYS = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'];
  const DAY_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const MONTHS = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
  const MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ORD = ['pertama', 'kedua', 'ketiga', 'keempat', 'kelima', 'keenam', 'ketujuh', 'kelapan', 'kesembilan', 'kesepuluh', 'kesebelas', 'kedua belas'];
  const ORD_EN = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  const NUM = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam'];
  const NUM_EN = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

  /* ---------- msa-kalendar: a week strip or a year of months ----------
     cfg: kind ('hari', the default, or 'bulan'), today (a day name: its card is filled and
          tagged hari ini), from (a name: the card the question counts from, drawn dashed;
          default today), target (the name to tap), tags (static only: also tag semalam and
          esok), wrong { name: 'message' }, static (a picture only), alt.
          Free in Play, or with no target: tap a day to make it today, or tap a month. */
  S.widget('msa-kalendar', (host, cfg, ctx) => {
    const isB = cfg.kind === 'bulan';
    const N = isB ? MONTHS : DAYS, EN = isB ? MONTH_EN : DAY_EN, n = N.length, H = isB ? 5 : 3;
    const U = isB ? ['bulan', 'month'] : ['hari', 'day'];
    const ix = (v) => N.indexOf(v);
    /** The Malay name with its English name after it, unless they are the same. */
    const both = (i) => (N[i] === EN[i] ? N[i] : `${N[i]} (${EN[i]})`);
    const stat = !!cfg.static;
    const free = !stat && !!(ctx.free || cfg.free || !cfg.target);
    let today = isB ? -1 : ix(cfg.today);
    const anchor = cfg.from ? ix(cfg.from) : today;
    const target = ix(cfg.target);
    /** Steps from the anchor, counting round the week or the year: -3 to 3 for days, -5 to 6 for months. */
    const rel = (x) => ((x - anchor + n + H) % n) - H;
    let sel = null, locked = false, settled = false;
    const wrap = el('div', 'msa');
    const tag = stat ? 'div' : 'button';
    const withTags = !isB && (today >= 0 || free);
    const alt = cfg.alt || (isB ? 'Kalendar dua belas bulan, dari Januari hingga Disember.' : `Kalendar seminggu, dari Isnin hingga Ahad.${today >= 0 ? ` Hari ini hari ${N[today]}.` : ''}`);
    wrap.innerHTML = `<div class="msa-cal ${isB ? 'm12' : 'd7'}" ${stat ? `role="img" aria-label="${esc(alt)}"` : `role="group" aria-label="${isB ? 'Bulan dalam setahun' : 'Hari dalam seminggu'}"`}>`
      + N.map((v, i) => `<div class="msa-slot"><${tag} class="msa-cell" data-i="${i}"${stat ? '' : ' type="button" aria-pressed="false"'}>${isB ? `<small>${i + 1}</small>` : ''}<span>${v}</span></${tag}>${withTags ? '<span class="msa-tag" aria-hidden="true"></span>' : ''}</div>`).join('')
      + `</div>${stat ? '' : '<div class="msa-line" aria-live="polite"></div>'}`;
    host.appendChild(wrap);
    const cells = [...wrap.querySelectorAll('.msa-cell')];
    const tagEls = [...wrap.querySelectorAll('.msa-tag')], lineEl = wrap.querySelector('.msa-line');

    function tagsArr() {
      const a = new Array(n).fill('');
      if (isB || today < 0) return a;
      a[today] = 'hari ini';
      if ((stat && cfg.tags) || free || (settled && anchor === today)) { a[(today + n - 1) % n] = 'semalam'; a[(today + 1) % n] = 'esok'; }
      return a;
    }
    /** What the line says once the right card is tapped: [Malay html, English]. */
    function done() {
      const T = N[target], Te = both(target);
      if (anchor < 0) return [`Ini ${U[0]} ${hw(T)}.`, `This is ${Te}.`];
      const r = rel(target), A = N[anchor];
      if (!isB && anchor === today && r === 1) return [`Hari ini hari ${A}. Esok hari ${hw(T)}.`, `Today is ${A}. Tomorrow is ${Te}.`];
      if (!isB && anchor === today && r === -1) return [`Hari ini hari ${A}. Semalam hari ${hw(T)}.`, `Today is ${A}. Yesterday was ${Te}.`];
      if (r === 1) return [`${cap(U[0])} selepas ${A} ialah ${hw(T)}.`, `The ${U[1]} after ${A} is ${Te}.`];
      if (r === -1) return [`${cap(U[0])} sebelum ${A} ialah ${hw(T)}.`, `The ${U[1]} before ${A} is ${Te}.`];
      return [`${hw(T)} datang ${r > 0 ? 'selepas' : 'sebelum'} ${A}.`, `${Te} comes ${r > 0 ? 'after' : 'before'} ${A}.`];
    }
    /** The line of words: [Malay html, English]. */
    function words() {
      if (free && isB) {
        if (sel == null) return ['Tekan satu bulan.', 'Tap a month.'];
        const p = (sel + n - 1) % n, q = (sel + 1) % n, M = N[sel];
        return [`${hw(M)} ialah bulan ${ORD[sel]}. Sebelum ${M} ialah ${N[p]}${sel === 0 ? ' tahun lalu' : ''}. Selepas ${M} ialah ${N[q]}${sel === n - 1 ? ' tahun depan' : ''}.`,
          `${both(sel)} is the ${ORD_EN[sel]} month. Before it comes ${N[p]}${sel === 0 ? ' of last year' : ''}. After it comes ${N[q]}${sel === n - 1 ? ' of next year' : ''}.`];
      }
      if (free) {
        if (today < 0) return ['Tekan satu hari. Hari itu menjadi hari ini.', 'Tap a day. That day becomes today.'];
        const y = (today + n - 1) % n, t = (today + 1) % n;
        return [`Hari ini hari ${hw(N[today])}. Semalam hari ${N[y]}. Esok hari ${N[t]}.`,
          `Today is ${both(today)}. Yesterday was ${both(y)}. Tomorrow is ${both(t)}.`];
      }
      if (settled) return done();
      if (sel == null) return [`Tekan satu ${U[0]}.`, `Tap a ${U[1]}.`];
      return [`Kamu memilih ${N[sel]}.`, `You chose ${both(sel)}.`];
    }
    /** A kind reason why card i is not the one asked for. Never names the answer. */
    function explain(i) {
      const X = N[i];
      if (anchor < 0) return g(`Itu ${X}. Baca nama ${U[0]} itu sekali lagi.`, `That is ${X}. Read the name of the ${U[1]} again.`);
      const isToday = !isB && anchor === today;
      const A = isToday ? 'hari ini' : N[anchor], Ae = isToday ? 'today' : N[anchor];
      const rt = rel(target), ri = rel(i), k = Math.abs(ri);
      let want = rt > 0 ? [`Cari ${U[0]} selepas ${A}.`, `Look for the ${U[1]} after ${Ae}.`] : [`Cari ${U[0]} sebelum ${A}.`, `Look for the ${U[1]} before ${Ae}.`];
      if (isToday && rt === 1) want = ['Esok datang selepas hari ini.', 'Tomorrow comes after today.'];
      if (isToday && rt === -1) want = ['Semalam datang sebelum hari ini.', 'Yesterday comes before today.'];
      let first;
      if (ri === 0) first = isToday ? ['Itu hari ini.', 'That is today.'] : [`Itu ${X}.`, `That is ${X}.`];
      else if (Math.sign(ri) !== Math.sign(rt)) {
        if (isToday && ri === -1) first = [`Semalam hari ${X}.`, `Yesterday was ${X}.`];
        else if (isToday && ri === 1) first = [`Esok hari ${X}.`, `Tomorrow is ${X}.`];
        else first = [`${X} datang ${ri < 0 ? 'sebelum' : 'selepas'} ${A}.`, `${X} comes ${ri < 0 ? 'before' : 'after'} ${Ae}.`];
      } else {
        first = [`${X} ialah ${NUM[k]} ${U[0]} ${ri > 0 ? 'selepas' : 'sebelum'} ${A}.`, `${X} is ${NUM_EN[k]} ${U[1]}s ${ri > 0 ? 'after' : 'before'} ${Ae}.`];
        want = k > Math.abs(rt) ? [`Cari ${U[0]} yang lebih dekat dengan ${A}.`, `Look for the ${U[1]} closer to ${Ae}.`] : [`Cari ${U[0]} yang lebih jauh.`, `Look for a ${U[1]} further away.`];
      }
      return g(`${first[0]} ${want[0]}`, `${first[1]} ${want[1]}`);
    }
    function paint() {
      cells.forEach((c, i) => {
        c.classList.toggle('today', i === today);
        c.classList.toggle('from', !!cfg.from && i === anchor && i !== today);
        if (stat) return;
        const on = free ? (isB ? i === sel : i === today) : i === sel;
        c.setAttribute('aria-pressed', String(on));
        c.setAttribute('aria-label', N[i] + (i === today ? ', hari ini' : ''));
        c.disabled = locked;
      });
      if (tagEls.length) tagsArr().forEach((t, i) => { tagEls[i].textContent = t; });
      if (lineEl) { const [ms, en] = words(); lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`; }
    }
    paint();
    if (stat) return { ready: () => true, check: () => ({ ok: true }) };
    wrap.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('.msa-cell'); if (!c) return;
      const i = +c.dataset.i;
      if (free) { if (isB) sel = i; else today = i; }
      else { sel = i; settled = false; cells.forEach((x) => x.classList.remove('right', 'wrong')); }
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    const mark = (i, cls) => { if (cells[i]) cells[i].classList.add(cls); };
    return {
      speak: () => plain(words()[0]),
      ready: () => free || sel != null,
      check() {
        if (free) return { ok: true };
        if (sel === target) { settled = true; paint(); mark(sel, 'right'); return { ok: true }; }
        mark(sel, 'wrong');
        return { ok: false, msg: (cfg.wrong && cfg.wrong[N[sel]]) || explain(sel) };
      },
      retry() { sel = null; settled = false; cells.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() { if (free) return; sel = target; settled = true; cells.forEach((x) => x.classList.remove('wrong')); paint(); mark(sel, 'right'); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     The times of the day: skies and scenes (viewBox 0 0 340 172)
     ========================================================= */
  const P = S.PERSON;
  const FL = 150;
  const GR = `<line class="ground" x1="10" y1="${FL}" x2="330" y2="${FL}"/>`;
  const nm = (x, t) => `<text class="msa-name" x="${x}" y="167">${t}</text>`;
  const pt = (x, y, a, r) => { const t = a * Math.PI / 180; return `${(x + Math.cos(t) * r).toFixed(1)} ${(y + Math.sin(t) * r).toFixed(1)}`; };
  /** The sun high in the sky. */
  const sun = (x, y) => `<circle class="kin" cx="${x}" cy="${y}" r="15"/><path class="msa-ray" d="${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `M${pt(x, y, a, 20)}L${pt(x, y, a, 27)}`).join('')}"/>`;
  /** Half a sun on the ground line: rising (kin) or low in the afternoon (shu). */
  const low = (x, cls, ray) => `<path class="${cls}" d="M${x - 20} ${FL}A20 20 0 0 1 ${x + 20} ${FL}Z"/><path class="${ray}" d="${[200, 235, 270, 305, 340].map((a) => `M${pt(x, FL, a, 26)}L${pt(x, FL, a, 34)}`).join('')}"/>`;
  const moon = (x, y) => `<path class="kin" d="M${x} ${y - 17}a17 17 0 1 0 15 25a13 13 0 1 1 -15 -25z"/>`;
  const star = ([x, y]) => `<circle class="kin" cx="${x}" cy="${y}" r="2.4"/>`;
  const SKY = { pagi: 'msa-dawn', 'tengah hari': 'msa-day', petang: 'msa-dusk', malam: 'msa-night' };
  function sky(t) {
    let s = `<rect class="${SKY[t]}" x="0" y="0" width="340" height="${FL}" rx="10"/>`;
    if (t === 'pagi') s += low(50, 'kin', 'msa-ray');
    else if (t === 'tengah hari') s += sun(170, 32);
    else if (t === 'petang') s += low(292, 'shu', 'msa-ray2');
    else s += moon(276, 40) + [[40, 30], [92, 56], [132, 22], [190, 46], [236, 18], [318, 78], [24, 82]].map(star).join('');
    return s;
  }
  const tree = (x) => `<rect class="fill" x="${x - 6}" y="${FL - 38}" width="12" height="38" rx="2"/><circle class="msa-leaf" cx="${x}" cy="${FL - 52}" r="22"/>`;
  const house = (lit) => {
    const w = lit ? 'msa-lit' : 'paper';
    return `<rect class="fill" x="112" y="104" width="76" height="46"/><path class="msa-roof" d="M102 106L150 70L198 106Z"/><rect class="paper" x="140" y="122" width="20" height="28"/><rect class="${w}" x="120" y="114" width="14" height="14"/><rect class="${w}" x="166" y="114" width="14" height="14"/>`;
  };
  /** Sky only, with the same house and tree every time: the sky is the clue. */
  const skyTile = (t) => sky(t) + GR + house(t === 'malam') + tree(228);
  const school = '<g transform="translate(282 150) scale(.72)"><path class="ink" d="M0 -76v-30"/><path class="shu" d="M0 -106h20v12h-20z"/><rect class="fill" x="-58" y="-62" width="116" height="62"/><path class="msa-roof" d="M-66 -62h132l-12-14h-108z"/><rect class="paper" x="-48" y="-50" width="14" height="14"/><rect class="paper" x="-26" y="-50" width="14" height="14"/><rect class="paper" x="12" y="-50" width="14" height="14"/><rect class="paper" x="34" y="-50" width="14" height="14"/><rect class="paper" x="-10" y="-32" width="20" height="32"/></g>';
  const ball = (x, y) => `<circle class="paper" cx="${x}" cy="${y}" r="9"/><path class="ink" d="M${x - 9} ${y}q9 5 18 0M${x} ${y - 9}v18" opacity=".6"/>`;
  /** A child asleep in bed, the bed centred on x. */
  const lie = (x) => `<g transform="translate(${x} ${FL})"><rect class="fill" x="-96" y="-58" width="12" height="58" rx="3"/><rect class="fill" x="-90" y="-30" width="180" height="16" rx="3"/><path class="ink" d="M84 -14v14M-78 -14v14"/>`
    + '<rect class="paper" x="-82" y="-44" width="40" height="14" rx="7"/><circle class="paper" cx="-60" cy="-45" r="13"/><path class="dye" d="M-73 -47c1-9 7-14 13-14s12 5 13 14c-4-4-8-5-13-5s-9 1-13 5z"/>'
    + '<path class="ink" d="M-66 -44q2.5 2.5 5 0M-58 -44q2.5 2.5 5 0"/><path class="dye" d="M-46 -30c0-12 8-18 20-18h100q16 0 16 18z"/></g>';
  /** The whole picture for a time of day, with what Siti, Ali or Adik is doing. */
  function scene(t, names) {
    if (t === 'pagi') {
      return sky('pagi') + GR + P(190, FL, 1, { hair: 'long' })
        + '<rect class="fill" x="138" y="116" width="114" height="8" rx="2"/><path class="ink" d="M148 124v26M242 124v26"/>'
        + '<path class="paper" d="M156 104h32q-2 12 -16 12t-16 -12z"/><path class="ink" d="M166 98q-3-5 0-10M177 98q-3-5 0-10" opacity=".6"/>'
        + '<rect class="dye" x="212" y="100" width="14" height="16" rx="2"/><path class="ink" d="M226 104q7 0 7 5t-7 5"/>'
        + (names ? nm(190, 'Siti') : '');
    }
    if (t === 'tengah hari') {
      return sky('tengah hari') + GR + school + '<ellipse class="msa-shade" cx="170" cy="151" rx="15" ry="3"/>' + P(170, FL, 1)
        + '<path class="ink" d="M186 116q8-10 16 0"/><rect class="dye" x="180" y="116" width="28" height="22" rx="4"/><path class="ink" d="M185 124h18"/>'
        + (names ? nm(170, 'Ali') : '');
    }
    if (t === 'petang') {
      return sky('petang') + GR + tree(62) + '<ellipse class="msa-shade" cx="122" cy="151" rx="38" ry="3"/>' + P(160, FL, 1, { run: true })
        + ball(200, 141) + '<path class="ink" d="M222 136h14M218 146h10" opacity=".6"/>'
        + (names ? nm(160, 'Ali') : '');
    }
    return '<rect class="msa-night" x="204" y="14" width="114" height="76" rx="3"/>' + moon(290, 36) + [[222, 30], [244, 70], [306, 74], [226, 52]].map(star).join('')
      + '<rect class="ink" x="204" y="14" width="114" height="76" rx="3"/><path class="ink" d="M261 14v76M204 52h114"/>'
      + GR + lie(120) + '<text class="msa-z" x="74" y="78">Z z</text>' + (names ? nm(120, 'Adik') : '');
  }
  S.scene('msa-pagi', scene('pagi', true));
  S.scene('msa-tghari', scene('tengah hari', true));
  S.scene('msa-petang', scene('petang', true));
  S.scene('msa-malam', scene('malam', true));

  const TIMES = ['pagi', 'tengah hari', 'petang', 'malam'];
  const TW = {
    pagi: { en: 'the morning', sky: ['Matahari terbit.', 'The sun rises.'], act: ['Siti bersarapan pada waktu pagi.', 'Siti has breakfast in the morning.'] },
    'tengah hari': { en: 'midday', sky: ['Matahari tinggi di langit.', 'The sun is high in the sky.'], act: ['Ali pulang dari sekolah pada waktu tengah hari.', 'Ali comes home from school at midday.'] },
    petang: { en: 'the afternoon', sky: ['Matahari sudah rendah, tetapi langit masih terang.', 'The sun is low, but the sky is still bright.'], act: ['Ali bermain bola pada waktu petang.', 'Ali plays football in the afternoon.'] },
    malam: { en: 'night', sky: ['Langit gelap. Ada bulan dan bintang.', 'The sky is dark. There is a moon and stars.'], act: ['Adik tidur pada waktu malam.', 'Adik sleeps at night.'] },
  };
  const svgBox = (inner, label) => `<svg class="pic-svg" viewBox="0 0 340 172" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${inner}</svg>`;

  /* ---------- msa-waktu: the times of the day ----------
     cfg: mode 'lihat' (tap every picture to see its name; ready when all four are seen),
               'pilih' (sky only, names hidden, a fixed shuffled order: tap the time in target),
          target ('pagi', 'tengah hari', 'petang' or 'malam'), wrong { time: 'message' },
          start (free: the first time shown), static (four named pictures), alt.
          Free in Play, or with no target outside lihat: choose a time and see the day. */
  S.widget('msa-waktu', (host, cfg, ctx) => {
    const wrap = el('div', 'msa');
    host.appendChild(wrap);
    if (cfg.static) {
      wrap.innerHTML = `<div class="msa-tiles" role="img" aria-label="${esc(cfg.alt || 'Empat gambar: pagi, tengah hari, petang dan malam.')}">${TIMES.map((t) => `<div class="msa-tile">${svgBox(scene(t, false))}<b>${t}</b></div>`).join('')}</div>`;
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const free = !!(ctx.free || cfg.free || (!cfg.target && cfg.mode !== 'lihat'));
    const mode = free ? 'free' : (cfg.mode || 'pilih');
    let locked = false;
    const lineHTML = ([ms, en]) => `<span>${ms}</span><span class="gloss">${en}</span>`;
    const say = (ms) => { if (S.pref('readAloud', false)) S.speak(plain(ms)); };

    if (mode === 'free') {
      let cur = TIMES.includes(cfg.start) ? cfg.start : 'pagi';
      wrap.innerHTML = `<div class="msa-big"></div><div class="msa-chips" role="group" aria-label="Waktu">${TIMES.map((t) => `<button type="button" class="msa-chip" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}<button type="button" class="msa-chip quiet" data-next>Seterusnya</button></div><div class="msa-line" aria-live="polite"></div>`;
      const big = wrap.querySelector('.msa-big'), lineEl = wrap.querySelector('.msa-line'), chips = [...wrap.querySelectorAll('[data-t]')];
      const words = () => { const w = TW[cur]; return [`Ini waktu ${hw(cur)}. ${w.sky[0]} ${w.act[0]}`, `This is ${w.en}. ${w.sky[1]} ${w.act[1]}`]; };
      const paint = () => {
        big.innerHTML = svgBox(scene(cur, true), plain(words()[0]));
        chips.forEach((c) => { c.setAttribute('aria-pressed', String(c.dataset.t === cur)); c.disabled = locked; });
        lineEl.innerHTML = lineHTML(words());
      };
      wrap.addEventListener('click', (ev) => {
        if (locked) return;
        const c = ev.target.closest('[data-t]'), nx = ev.target.closest('[data-next]');
        if (!c && !nx) return;
        cur = c ? c.dataset.t : TIMES[(TIMES.indexOf(cur) + 1) % TIMES.length];
        S.sfx('tap'); paint(); say(words()[0]);
      });
      paint();
      return { speak: () => plain(words()[0]), ready: () => true, check: () => ({ ok: true }), lock(on) { locked = !!on; paint(); }, destroy() {} };
    }

    const target = cfg.target;
    const order = mode === 'pilih' ? S.shuffled(TIMES, 'msa' + target).map(([t]) => t) : TIMES.slice();
    const seen = new Set();
    let sel = null, settled = false;
    wrap.innerHTML = `<div class="msa-tiles" role="group" aria-label="Gambar waktu">${order.map((t) => `<button type="button" class="msa-tile" data-t="${t}" aria-pressed="false">${svgBox(mode === 'pilih' ? skyTile(t) : scene(t, false))}<b></b></button>`).join('')}</div><div class="msa-line" aria-live="polite"></div>`;
    const tiles = [...wrap.querySelectorAll('.msa-tile')], lineEl = wrap.querySelector('.msa-line');
    const shownName = (t) => (mode === 'lihat' ? seen.has(t) : settled && t === target);
    function words() {
      if (mode === 'lihat') {
        if (!sel) return ['Tekan setiap gambar.', 'Tap each picture.'];
        const w = TW[sel], all = seen.size === TIMES.length;
        return [`Ini waktu ${hw(sel)}. ${w.sky[0]} ${all ? 'Kamu sudah melihat semua gambar.' : 'Tekan gambar lain.'}`, `This is ${w.en}. ${w.sky[1]} ${all ? 'You have seen every picture.' : 'Tap another picture.'}`];
      }
      if (settled) return [`Ini waktu ${hw(target)}. ${TW[target].sky[0]}`, `This is ${TW[target].en}. ${TW[target].sky[1]}`];
      if (!sel) return ['Tekan satu gambar.', 'Tap a picture.'];
      return [`Kamu memilih gambar ini. ${TW[sel].sky[0]}`, `You chose this picture. ${TW[sel].sky[1]}`];
    }
    function paint() {
      tiles.forEach((b) => {
        const t = b.dataset.t, name = shownName(t);
        const lab = b.querySelector('b');
        lab.textContent = name ? t : '?';
        lab.classList.toggle('q', !name);
        b.classList.toggle('seen', mode === 'lihat' && seen.has(t));
        b.setAttribute('aria-pressed', String(t === sel));
        b.setAttribute('aria-label', name ? `${t}. ${TW[t].sky[0]}` : `Gambar. ${TW[t].sky[0]}`);
        b.disabled = locked;
      });
      lineEl.innerHTML = lineHTML(words());
    }
    wrap.addEventListener('click', (ev) => {
      if (locked) return;
      const b = ev.target.closest('.msa-tile'); if (!b) return;
      sel = b.dataset.t; settled = false; seen.add(sel);
      tiles.forEach((x) => x.classList.remove('right', 'wrong'));
      S.sfx('tap'); paint(); ctx.changed(); say(words()[0]);
    });
    paint();
    const mark = (t, cls) => { const b = tiles.find((x) => x.dataset.t === t); if (b) b.classList.add(cls); };
    return {
      speak: () => plain(words()[0]),
      ready: () => (mode === 'lihat' ? seen.size === TIMES.length : sel != null),
      check() {
        if (mode === 'lihat') return { ok: seen.size === TIMES.length, msg: g('Masih ada gambar yang belum ditekan.', 'Some pictures have not been tapped yet.') };
        if (sel === target) { settled = true; paint(); mark(sel, 'right'); return { ok: true }; }
        mark(sel, 'wrong');
        return { ok: false, msg: (cfg.wrong && cfg.wrong[sel]) || g(`Gambar ini menunjukkan waktu ${sel}. ${TW[sel].sky[0]}`, `This picture shows ${TW[sel].en}. ${TW[sel].sky[1]}`) };
      },
      retry() { sel = null; settled = false; tiles.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() {
        if (mode === 'lihat') { TIMES.forEach((t) => seen.add(t)); sel = TIMES[TIMES.length - 1]; paint(); return; }
        sel = target; settled = true; tiles.forEach((x) => x.classList.remove('wrong')); paint(); mark(sel, 'right');
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- figures used more than once ---------- */
  const WEEK = (o) => Object.assign({ type: 'msa-kalendar', static: true }, o || {});
  const YEAR = { type: 'msa-kalendar', kind: 'bulan', static: true };
  const ROW3 = box(`<div class="msa"><div class="msa-row3"><span>semalam<small>sudah berlalu</small></span><span class="on">hari ini</span><span>esok<small>belum tiba</small></span></div></div>`);
  const ROW3D = box(`<div class="msa"><div class="msa-row3" role="img" aria-label="Semalam hari Selasa. Hari ini hari Rabu. Esok hari Khamis."><span><small>semalam</small>Selasa</span><span class="on"><small>hari ini</small>Rabu</span><span><small>esok</small>Khamis</span></div></div>`);
  const PAGI = pic('msa-pagi', 'Matahari terbit. Siti bersarapan di meja.');
  const TGHARI = pic('msa-tghari', 'Matahari tinggi di langit. Ali berjalan pulang dari sekolah dengan begnya.');
  const PETANG = pic('msa-petang', 'Matahari sudah rendah, tetapi langit masih terang. Ali bermain bola.');
  const MALAM = pic('msa-malam', 'Langit gelap di luar tingkap. Ada bulan dan bintang. Adik tidur di atas katil.');

  const PICK = g('Ayat manakah yang betul?', 'Which sentence is right?');
  const RIGHT = g('Pilih kata yang betul.', 'Choose the right word.');
  const DI = g('Di untuk tempat, seperti di rumah. Hari Sabtu bukan tempat.', 'Di is for a place, like di rumah. Sabtu is not a place.');
  const KE = g('Ke untuk arah, seperti ke sekolah. Hari Sabtu ialah masa.', 'Ke shows direction, like ke sekolah. Sabtu is a time.');

  window.Studio.topic({
    id: 'b-masa', subject: 'malay', title: 'Hari, bulan dan waktu',
    unit: 'Kosa kata',
    blurb: g('Kenali tujuh hari dalam seminggu, dua belas bulan dalam setahun, dan waktu dalam sehari. Gunakan semalam, hari ini, esok dan pada dalam ayat.',
      'Meet the seven days of the week, the twelve months of the year and the times of the day. Use yesterday, today, tomorrow and pada in sentences.'),
    badge: { name: 'Pembaca kalendar', glyph: 'week' },
    lessons: [
      {
        id: 'hari', title: 'Hari dalam seminggu', mins: 5,
        goal: g('Sebut tujuh hari mengikut urutan, dan tulis nama hari dengan huruf besar.', 'Say the seven days in order, and write each day with a capital letter.'),
        screens: [
          { type: 'choice', fig: WEEK(), text: g('Ini kalendar Siti untuk satu minggu.', 'This is Siti’s calendar for one week.'),
            ask: g('Berapakah hari dalam seminggu?', 'How many days are there in a week?'),
            options: ['7', '5', '12'], answer: 0, cols: true,
            wrong: { 1: g('Lima ialah hari sekolah sahaja. Kira semua hari pada kalendar.', 'Five is only the school days. Count every day on the calendar.'),
              2: g('Dua belas ialah bilangan bulan dalam setahun. Kira hari pada kalendar.', 'Twelve is the number of months in a year. Count the days on the calendar.') },
            hint: g('Kira kad pada kalendar, satu demi satu.', 'Count the cards on the calendar, one by one.'),
            why: g('Seminggu ada tujuh hari. Kalendar ini ada tujuh kad.', 'A week has seven days. This calendar has seven cards.') },
          { type: 'say', title: 'Tujuh hari', fig: WEEK(),
            text: [g(`Seminggu ada tujuh ${term('hari')}: Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu dan Ahad.`, 'A week has seven days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.'),
              g('Hari datang mengikut urutan yang sama setiap minggu.', 'The days come in the same order every week.')] },
          { type: 'widget', text: g('Siti pergi berenang pada hari Sabtu.', 'Siti goes swimming on Sabtu.'),
            ask: g('Tekan hari Sabtu.', 'Tap Sabtu.'),
            widget: { type: 'msa-kalendar', target: 'Sabtu',
              wrong: { Selasa: g('Itu Selasa. Selasa dan Sabtu bermula dengan huruf S. Baca huruf yang seterusnya.', 'That is Selasa. Selasa and Sabtu both start with S. Read the next letter.') } },
            hint: g('Baca nama setiap hari dengan perlahan.', 'Read the name of each day slowly.'),
            why: g('Sabtu datang selepas Jumaat. Selasa juga bermula dengan S, jadi baca dengan teliti.', 'Sabtu comes after Jumaat. Selasa also starts with S, so read carefully.') },
          { type: 'widget', ask: g('Hari apakah selepas Rabu? Tekan hari itu.', 'Which day comes after Rabu? Tap it.'),
            widget: { type: 'msa-kalendar', from: 'Rabu', target: 'Khamis' },
            hint: g('Cari Rabu dahulu. Kemudian lihat hari di sebelah kanannya.', 'Find Rabu first. Then look at the day to its right.'),
            why: g('Hari selepas Rabu ialah Khamis.', 'The day after Rabu is Khamis.') },
          { type: 'order', row: true, ask: g('Susun hari mengikut urutan. Mulakan dengan Isnin.', 'Put the days in order. Start with Isnin.'),
            items: DAYS.slice(),
            hint: g('Hari apakah selepas Isnin? Teruskan satu demi satu.', 'Which day comes after Isnin? Carry on, one at a time.'),
            why: g('Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu, Ahad.', 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.') },
          { type: 'say', title: 'Huruf besar', fig: line(`Saya ke sekolah pada hari ${hl('Isnin')}.`),
            text: g(`Nama hari ialah ${term('kata nama khas')}. Kata nama khas bermula dengan huruf besar, walaupun di tengah ayat.`, 'The name of a day is a proper noun. A proper noun starts with a capital letter, even in the middle of a sentence.') },
          { type: 'choice', ask: PICK,
            options: ['Kami belajar muzik pada hari Khamis.', 'Kami belajar muzik pada hari khamis.', 'Kami belajar muzik pada Hari khamis.'], answer: 0,
            wrong: { 1: g('Lihat huruf pertama nama hari itu.', 'Look at the first letter of the name of the day.'),
              2: g('Perkataan hari tidak memerlukan huruf besar di sini. Lihat nama hari itu pula.', 'The word hari does not need a capital letter here. Look at the name of the day instead.') },
            hint: g('Nama hari ialah kata nama khas.', 'The name of a day is a proper noun.'),
            why: g('Khamis ialah nama hari, jadi K ialah huruf besar. Perkataan hari bermula dengan huruf kecil.', 'Khamis is the name of a day, so K is a capital. The word hari starts with a small letter.') },
          { type: 'fill', ask: g('Isi hari yang hilang.', 'Fill in the missing days.'),
            template: 'Isnin, Selasa, {0}, Khamis, {1}, Sabtu, Ahad', bank: ['Rabu', 'Jumaat', 'rabu', 'Isnin'], answers: ['Rabu', 'Jumaat'],
            wrong: { rabu: g('Nama hari bermula dengan huruf besar.', 'The name of a day starts with a capital letter.'),
              Isnin: g('Isnin sudah ada di depan. Lihat hari sebelum dan selepas tempat kosong itu.', 'Isnin is already at the front. Look at the days before and after the gap.'),
              Jumaat: g('Jumaat datang selepas Khamis. Lihat hari di sebelah tempat kosong itu.', 'Jumaat comes after Khamis. Look at the days beside the gap.'),
              Rabu: g('Rabu datang sebelum Khamis. Lihat hari di sebelah tempat kosong itu.', 'Rabu comes before Khamis. Look at the days beside the gap.') },
            hint: g('Baca hari dari awal. Hari apakah selepas Selasa?', 'Read the days from the start. Which day comes after Selasa?'),
            why: g('Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu, Ahad. Setiap nama hari bermula dengan huruf besar.', 'Every day name starts with a capital letter.') },
          { type: 'choice', fig: WEEK({ from: 'Ahad' }), text: g('Siti sampai ke hujung kalendar.', 'Siti has reached the end of the calendar.'),
            ask: g('Hari apakah selepas Ahad?', 'Which day comes after Ahad?'),
            options: ['Isnin', 'Sabtu', 'Selasa'], answer: 0, cols: true,
            wrong: { 1: g('Sabtu datang sebelum Ahad.', 'Sabtu comes before Ahad.'),
              2: g('Selasa ialah dua hari selepas Ahad. Cari hari yang datang terus selepas Ahad.', 'Selasa is two days after Ahad. Look for the day straight after Ahad.') },
            hint: g('Selepas Ahad, minggu yang baru bermula. Apakah hari pertama pada kalendar?', 'After Ahad, a new week begins. What is the first day on the calendar?'),
            why: g('Selepas Ahad, minggu baru bermula dengan Isnin. Hari berulang setiap minggu.', 'After Ahad, a new week starts with Isnin. The days repeat every week.') },
        ],
        takeaways: [
          g('Seminggu ada tujuh hari.', 'A week has seven days.'),
          g('Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu, Ahad. Selepas Ahad, Isnin datang semula.', 'After Sunday, Monday comes again.'),
          g('Nama hari ialah kata nama khas. Ia bermula dengan huruf besar.', 'The name of a day is a proper noun. It starts with a capital letter.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: sebutkan tujuh hari mengikut urutan.', 'In your own words: say the seven days in order.'),
          ref: g('Seminggu ada tujuh hari: Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu dan Ahad.', 'A week has seven days, from Monday to Sunday.') },
      },
      {
        id: 'esok', title: 'Semalam, hari ini dan esok', mins: 5,
        goal: g('Cari semalam dan esok apabila kamu tahu hari ini.', 'Work out yesterday and tomorrow when you know today.'),
        screens: [
          { type: 'choice', fig: WEEK({ today: 'Rabu' }), text: g('Siti melihat kalendar. Hari ini hari Rabu.', 'Siti looks at the calendar. Today is Rabu.'),
            ask: g('Hari apakah selepas hari ini?', 'Which day comes after today?'),
            options: ['Khamis', 'Selasa', 'Jumaat'], answer: 0, cols: true,
            wrong: { 1: g('Selasa datang sebelum Rabu. Lihat hari di sebelah kanan.', 'Selasa comes before Rabu. Look at the day on the right.'),
              2: g('Jumaat ialah dua hari selepas Rabu. Cari hari yang datang terus selepas Rabu.', 'Jumaat is two days after Rabu. Look for the day straight after Rabu.') },
            hint: g('Cari kad hari ini. Lihat kad selepasnya.', 'Find today’s card. Look at the card after it.'),
            why: g('Hari ini hari Rabu. Hari selepas Rabu ialah Khamis.', 'Today is Rabu. The day after Rabu is Khamis.') },
          { type: 'say', title: 'Semalam dan esok', fig: WEEK({ today: 'Rabu', tags: true }),
            text: [g(`Hari selepas hari ini ialah ${term('esok')}. Hari sebelum hari ini ialah ${term('semalam')}.`, 'The day after today is esok, tomorrow. The day before today is semalam, yesterday.'),
              g('Hari ini hari Rabu. Semalam hari Selasa. Esok hari Khamis.', 'Today is Rabu. Yesterday was Selasa. Tomorrow is Khamis.')] },
          { type: 'widget', text: g('Hari ini hari Jumaat.', 'Today is Jumaat.'), ask: g('Tekan esok.', 'Tap tomorrow.'),
            widget: { type: 'msa-kalendar', today: 'Jumaat', target: 'Sabtu' },
            hint: g('Cari kad hari ini dahulu.', 'Find today’s card first.'),
            why: g('Hari ini hari Jumaat. Esok hari Sabtu.', 'Today is Jumaat. Tomorrow is Sabtu.') },
          { type: 'widget', text: g('Hari ini hari Khamis.', 'Today is Khamis.'), ask: g('Tekan semalam.', 'Tap yesterday.'),
            widget: { type: 'msa-kalendar', today: 'Khamis', target: 'Rabu' },
            hint: g('Cari kad hari ini. Semalam ada di sebelah yang mana?', 'Find today’s card. Which side is yesterday on?'),
            why: g('Hari ini hari Khamis. Semalam hari Rabu.', 'Today is Khamis. Yesterday was Rabu.') },
          { type: 'fill', fig: WEEK({ today: 'Selasa' }), text: g('Hari ini hari Selasa.', 'Today is Selasa.'), ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Semalam hari {0}.<br>Esok hari {1}.', bank: ['Isnin', 'Rabu', 'Khamis', 'Ahad'], answers: ['Isnin', 'Rabu'],
            wrong: { Rabu: g('Rabu datang selepas Selasa. Semalam datang sebelum hari ini.', 'Rabu comes after Selasa. Yesterday comes before today.'),
              Isnin: g('Isnin datang sebelum Selasa. Esok datang selepas hari ini.', 'Isnin comes before Selasa. Tomorrow comes after today.'),
              Khamis: g('Khamis ialah dua hari selepas Selasa. Esok hanya satu hari selepas hari ini.', 'Khamis is two days after Selasa. Tomorrow is only one day after today.'),
              Ahad: g('Ahad ialah dua hari sebelum Selasa. Semalam hanya satu hari sebelum hari ini.', 'Ahad is two days before Selasa. Yesterday is only one day before today.') },
            hint: g('Lihat kad di kiri dan di kanan hari ini.', 'Look at the cards to the left and right of today.'),
            why: g('Hari ini hari Selasa. Semalam hari Isnin. Esok hari Rabu.', 'Today is Selasa. Yesterday was Isnin. Tomorrow is Rabu.') },
          { type: 'say', title: 'Sudah berlalu, belum tiba', fig: ROW3,
            text: [g('Semalam sudah berlalu. Esok belum tiba.', 'Yesterday has passed. Tomorrow has not come yet.'),
              g('“Semalam saya pergi ke pantai.” “Esok saya akan pergi ke zoo.”', 'Yesterday I went to the beach. Tomorrow I will go to the zoo.')] },
          { type: 'choice', text: g('Hari ini hari Jumaat. Siti akan pergi ke zoo pada hari Sabtu.', 'Today is Jumaat. Siti will go to the zoo on Sabtu.'),
            ask: g('Siti berkata, “… saya akan pergi ke zoo.” Kata manakah yang betul?', 'Siti says, “… I will go to the zoo.” Which word is right?'),
            options: ['Esok', 'Semalam', 'Hari ini'], answer: 0, cols: true,
            wrong: { 1: g('Semalam sudah berlalu. Siti belum pergi ke zoo.', 'Yesterday has passed. Siti has not gone to the zoo yet.'),
              2: g('Hari ini hari Jumaat. Siti pergi ke zoo pada hari Sabtu.', 'Today is Jumaat. Siti goes to the zoo on Sabtu.') },
            hint: g('Sabtu datang sebelum atau selepas Jumaat?', 'Does Sabtu come before or after Jumaat?'),
            why: g('Sabtu datang selepas hari ini, Jumaat. Jadi Siti berkata, “Esok saya akan pergi ke zoo.”', 'Sabtu comes after today, Jumaat. So Siti says esok.') },
          { type: 'widget', text: g('Hari ini hari Isnin. Minggu baru sudah bermula.', 'Today is Isnin. A new week has started.'), ask: g('Tekan semalam.', 'Tap yesterday.'),
            widget: { type: 'msa-kalendar', today: 'Isnin', target: 'Ahad' },
            hint: g('Sebelum Isnin, kita kembali ke minggu lalu. Lihat hujung kalendar.', 'Before Isnin, we go back to last week. Look at the end of the calendar.'),
            why: g('Hari ini hari Isnin. Semalam hari Ahad. Ahad datang sebelum Isnin.', 'Today is Isnin. Yesterday was Ahad. Ahad comes before Isnin.') },
          { type: 'write', text: g('Sekarang tulis tentang esok.', 'Now write about tomorrow.'),
            starter: 'Esok saya akan', ask: g('Lengkapkan ayat ini.', 'Finish this sentence.'), min: 2,
            short: g('Tambahkan apa yang kamu akan buat.', 'Add what you will do.'),
            example: 'Esok saya akan pergi ke sekolah.',
            hint: g('Apakah yang kamu akan buat esok?', 'What will you do tomorrow?'),
            why: g('Esok belum tiba, jadi kita berkata akan.', 'Tomorrow has not come yet, so we say akan, will.') },
        ],
        takeaways: [
          g('Esok ialah hari selepas hari ini.', 'Tomorrow is the day after today.'),
          g('Semalam ialah hari sebelum hari ini.', 'Yesterday is the day before today.'),
          g('Hari ini hari Rabu, jadi semalam hari Selasa dan esok hari Khamis.', 'Today is Rabu, so yesterday was Selasa and tomorrow is Khamis.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara semalam dengan esok?', 'In your own words: what is the difference between semalam and esok?'),
          ref: g('Semalam ialah hari sebelum hari ini. Esok ialah hari selepas hari ini.', 'Yesterday is the day before today. Tomorrow is the day after today.') },
      },
      {
        id: 'bulan', title: 'Bulan dalam setahun', mins: 5,
        goal: g('Sebut dua belas bulan mengikut urutan, dan tulis nama bulan dengan huruf besar.', 'Say the twelve months in order, and write each month with a capital letter.'),
        screens: [
          { type: 'choice', fig: YEAR, text: g('Ini kalendar untuk satu tahun.', 'This is a calendar for one year.'),
            ask: g('Berapakah bulan dalam setahun?', 'How many months are there in a year?'),
            options: ['12', '7'], answer: 0, cols: true,
            wrong: { 1: g('Tujuh ialah bilangan hari dalam seminggu. Kira bulan pada kalendar ini.', 'Seven is the number of days in a week. Count the months on this calendar.') },
            hint: g('Kira kad bulan, satu demi satu.', 'Count the month cards, one by one.'),
            why: g('Setahun ada dua belas bulan. Kalendar ini ada dua belas kad.', 'A year has twelve months. This calendar has twelve cards.') },
          { type: 'say', title: 'Dua belas bulan', fig: YEAR,
            text: [g(`Setahun ada dua belas ${term('bulan')}. Bulan pertama ialah Januari. Bulan terakhir ialah Disember.`, 'A year has twelve months. The first month is January. The last month is December.'),
              g('Selepas Disember, Januari datang semula.', 'After December, January comes again.')] },
          { type: 'order', row: true, ask: g('Susun enam bulan pertama mengikut urutan.', 'Put the first six months in order.'),
            items: MONTHS.slice(0, 6),
            hint: g('Mulakan dengan bulan pertama. Bulan apakah selepasnya?', 'Start with the first month. Which month comes after it?'),
            why: g('Januari, Februari, Mac, April, Mei, Jun.', 'January, February, March, April, May, June.') },
          { type: 'widget', ask: g('Bulan apakah selepas Jun? Tekan bulan itu.', 'Which month comes after Jun? Tap it.'),
            widget: { type: 'msa-kalendar', kind: 'bulan', from: 'Jun', target: 'Julai' },
            hint: g('Cari Jun dahulu. Kemudian lihat bulan yang seterusnya.', 'Find Jun first. Then look at the next month.'),
            why: g('Bulan selepas Jun ialah Julai. Jun dan Julai bermula dengan Ju, jadi baca dengan teliti.', 'The month after Jun is Julai. Both start with Ju, so read carefully.') },
          { type: 'order', row: true, ask: g('Susun enam bulan terakhir mengikut urutan.', 'Put the last six months in order.'),
            items: MONTHS.slice(6),
            hint: g('Mulakan dengan bulan selepas Jun.', 'Start with the month after Jun.'),
            why: g('Julai, Ogos, September, Oktober, November, Disember.', 'July, August, September, October, November, December.') },
          { type: 'say', title: 'Huruf besar lagi', fig: line(`Hari jadi saya pada bulan ${hl('Mei')}.`),
            text: g('Nama bulan juga kata nama khas. Kita menulisnya dengan huruf besar: Januari, Mei, Ogos.', 'The name of a month is a proper noun too. We write it with a capital letter.') },
          { type: 'choice', ask: PICK,
            options: ['Hari jadi Ali pada bulan Oktober.', 'Hari jadi Ali pada bulan oktober.', 'Hari jadi ali pada bulan Oktober.'], answer: 0,
            wrong: { 1: g('Lihat huruf pertama nama bulan itu.', 'Look at the first letter of the name of the month.'),
              2: g('Nama bulan itu betul. Lihat nama orang dalam ayat ini.', 'The month is right. Look at the person’s name in this sentence.') },
            hint: g('Cari semua kata nama khas dalam ayat.', 'Find every proper noun in the sentence.'),
            why: g('Ali ialah nama orang dan Oktober ialah nama bulan. Kata nama khas bermula dengan huruf besar.', 'Ali is a person’s name and Oktober is a month. Proper nouns start with a capital letter.') },
          { type: 'sort', ask: g('Nama hari atau nama bulan?', 'The name of a day, or of a month?'), bins: ['Hari', 'Bulan'],
            items: [['Isnin', 0], ['Mac', 1], ['Sabtu', 0], ['Jun', 1], ['Rabu', 0], ['Oktober', 1]],
            hint: g('Ingat tujuh hari dalam seminggu.', 'Remember the seven days of the week.'),
            why: g('Isnin, Sabtu dan Rabu ialah nama hari. Mac, Jun dan Oktober ialah nama bulan.', 'Isnin, Sabtu and Rabu are days. Mac, Jun and Oktober are months.') },
          { type: 'widget', text: g('Hari Kebangsaan Singapura disambut pada bulan Ogos. Hari Guru disambut pada bulan selepas Ogos.', 'Singapore’s National Day is in Ogos. Teachers’ Day is in the month after Ogos.'),
            ask: g('Tekan bulan Hari Guru.', 'Tap the month of Teachers’ Day.'),
            widget: { type: 'msa-kalendar', kind: 'bulan', from: 'Ogos', target: 'September' },
            hint: g('Cari Ogos dahulu.', 'Find Ogos first.'),
            why: g('Bulan selepas Ogos ialah September. Hari Guru disambut pada bulan September.', 'The month after August is September. Teachers’ Day is in September.') },
        ],
        takeaways: [
          g('Setahun ada dua belas bulan.', 'A year has twelve months.'),
          g('Bulan pertama ialah Januari. Bulan terakhir ialah Disember.', 'The first month is January. The last is December.'),
          g('Nama bulan ialah kata nama khas. Ia bermula dengan huruf besar.', 'The name of a month is a proper noun. It starts with a capital letter.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: berapakah bulan dalam setahun, dan apakah bulan pertama?', 'In your own words: how many months are in a year, and which is the first?'),
          ref: g('Setahun ada dua belas bulan. Bulan pertama ialah Januari dan bulan terakhir ialah Disember.', 'A year has twelve months, from January to December.') },
      },
      {
        id: 'waktu', title: 'Pagi, tengah hari, petang dan malam', mins: 5,
        goal: g('Namakan waktu dalam sehari, dan gunakan pada dalam ayat.', 'Name the times of the day, and use pada in a sentence.'),
        screens: [
          { type: 'choice', fig: PAGI, text: g('Matahari terbit. Siti bersarapan.', 'The sun rises. Siti has breakfast.'),
            ask: g('Bilakah Siti bersarapan?', 'When does Siti have breakfast?'),
            options: ['pada waktu pagi', 'pada waktu malam', 'pada waktu petang'], answer: 0,
            wrong: { 1: g('Pada waktu malam, langit gelap. Lihat langit dalam gambar.', 'At night the sky is dark. Look at the sky in the picture.'),
              2: g('Kita bersarapan selepas bangun tidur. Adakah itu pada waktu petang?', 'We have breakfast after we wake up. Is that in the afternoon?') },
            hint: g('Bilakah kita bersarapan setiap hari?', 'When do we have breakfast every day?'),
            why: g('Matahari terbit pada waktu pagi. Siti bersarapan pada waktu pagi.', 'The sun rises in the morning. Siti has breakfast in the morning.') },
          { type: 'widget', ask: g('Tekan setiap gambar untuk melihat nama waktu itu.', 'Tap each picture to see the name of that time of day.'),
            widget: { type: 'msa-waktu', mode: 'lihat' },
            why: g('Pagi, tengah hari, petang dan malam ialah waktu dalam sehari.', 'Morning, midday, afternoon and night are the times of the day.') },
          { type: 'say', title: 'Waktu dalam sehari', fig: { type: 'msa-waktu', static: true },
            text: [g(`Pagi, tengah hari, petang dan malam ialah ${term('waktu')} dalam sehari.`, 'Morning, midday, afternoon and night are times of the day.'),
              g('Pada waktu petang, langit masih terang. Pada waktu malam, langit gelap.', 'In the afternoon, the sky is still bright. At night, the sky is dark.')] },
          { type: 'order', row: true, ask: g('Susun waktu mengikut urutan. Mulakan dengan waktu kamu bangun tidur.', 'Put the times in order. Start with the time you wake up.'),
            items: TIMES.slice(),
            hint: g('Apakah waktu selepas pagi?', 'Which time comes after the morning?'),
            why: g('Pagi, tengah hari, petang, malam. Selepas malam, pagi datang semula.', 'Morning, midday, afternoon, night. After night, morning comes again.') },
          { type: 'widget', text: g('Adik tidur pada waktu malam.', 'Adik sleeps at night.'), ask: g('Tekan gambar waktu malam.', 'Tap the picture of the night.'),
            widget: { type: 'msa-waktu', mode: 'pilih', target: 'malam',
              wrong: { petang: g('Gambar ini menunjukkan waktu petang. Langit masih terang. Bagaimanakah langit pada waktu malam?', 'This picture shows the afternoon. The sky is still bright. What is the sky like at night?') } },
            hint: g('Lihat langit dalam setiap gambar.', 'Look at the sky in each picture.'),
            why: g('Pada waktu malam, langit gelap. Ada bulan dan bintang.', 'At night, the sky is dark. There is a moon and stars.') },
          { type: 'fill', fig: TGHARI, ask: g('Lihat matahari. Pilih waktu yang betul.', 'Look at the sun. Choose the right time.'),
            template: 'Ali pulang dari sekolah pada waktu {0}.', bank: ['tengah hari', 'malam', 'pagi'], answers: ['tengah hari'],
            wrong: { malam: g('Pada waktu malam, langit gelap. Lihat langit dalam gambar.', 'At night, the sky is dark. Look at the sky in the picture.'),
              pagi: g('Pada waktu pagi, matahari baru terbit dan masih rendah. Di manakah matahari dalam gambar?', 'In the morning, the sun has just risen and is still low. Where is the sun in the picture?') },
            hint: g('Matahari rendah atau tinggi di langit?', 'Is the sun low or high in the sky?'),
            why: g('Matahari tinggi di langit pada waktu tengah hari. Ali pulang dari sekolah pada waktu tengah hari.', 'The sun is high in the sky at midday. Ali comes home from school at midday.') },
          { type: 'say', title: 'Pada', fig: line(`Adik tidur ${hl('pada')} waktu malam.`),
            text: g(`Kita menggunakan ${term('pada')} sebelum masa: pada waktu pagi, pada hari Sabtu, pada bulan Mei.`, 'We use pada before a time: in the morning, on Saturday, in May.') },
          { type: 'fill', text: g('Kami pergi ke pasar setiap minggu.', 'We go to the market every week.'), ask: RIGHT,
            template: 'Kami pergi ke pasar {0} hari Sabtu.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
            wrong: { di: DI, ke: KE },
            hint: g('Hari Sabtu ialah tempat atau masa?', 'Is Sabtu a place or a time?'),
            why: g('Hari Sabtu ialah masa. Kita berkata pada hari Sabtu.', 'Sabtu is a time. We say pada hari Sabtu.') },
          { type: 'widget', fig: PETANG, text: g('Lihat langit dalam gambar.', 'Look at the sky in the picture.'),
            ask: g('Bina ayat tentang gambar ini.', 'Build a sentence about this picture.'),
            widget: { type: 'build', words: ['Ali', 'bermain', 'bola', 'pada', 'waktu', 'petang', '.'], extra: ['malam', 'di'],
              wrong: { malam: g('Lihat langit dalam gambar. Adakah langit gelap?', 'Look at the sky in the picture. Is it dark?'),
                di: g('Di untuk tempat. Untuk masa, kita menggunakan kata yang lain.', 'Di is for a place. For a time, we use another word.') },
              hint: g('Siapa? Buat apa? Bila?', 'Who? Doing what? When?') },
            why: g('“Ali bermain bola pada waktu petang.” Langit masih terang, jadi waktu itu petang.', 'The sky is still bright, so it is the afternoon.') },
        ],
        takeaways: [
          g('Pagi, tengah hari, petang dan malam ialah waktu dalam sehari.', 'Morning, midday, afternoon and night are times of the day.'),
          g('Pada waktu petang, langit masih terang. Pada waktu malam, langit gelap.', 'In the afternoon the sky is still bright. At night it is dark.'),
          g('Kita menggunakan pada untuk masa: pada waktu malam, pada hari Sabtu.', 'We use pada for a time.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah yang kamu buat pada waktu pagi, dan pada waktu malam?', 'In your own words: what do you do in the morning, and at night?'),
          ref: g('Saya bersarapan pada waktu pagi. Saya tidur pada waktu malam.', 'I have breakfast in the morning. I sleep at night.') },
      },
    ],
    keyIdeas: [
      { id: 'hari', text: g('Seminggu ada tujuh hari: Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu dan Ahad. Selepas Ahad, Isnin datang semula.', 'A week has seven days, from Monday to Sunday. After Sunday, Monday comes again.'),
        say: g('Sebutkan hari dalam seminggu mengikut urutan.', 'Say the days of the week in order.') },
      { id: 'esok', text: g('Esok ialah hari selepas hari ini. Semalam ialah hari sebelum hari ini. Hari ini hari Rabu, jadi esok hari Khamis.', 'Tomorrow is the day after today. Yesterday is the day before today. Today is Rabu, so tomorrow is Khamis.'),
        say: g('Apakah perbezaan antara semalam dengan esok?', 'What is the difference between semalam and esok?'), fig: ROW3D },
      { id: 'bulan', text: g('Setahun ada dua belas bulan, dari Januari hingga Disember.', 'A year has twelve months, from January to December.'),
        say: g('Berapakah bulan dalam setahun? Apakah bulan pertama?', 'How many months are in a year? Which is the first?') },
      { id: 'huruf', text: g('Nama hari dan nama bulan ialah kata nama khas. Kita menulisnya dengan huruf besar: pada hari Isnin, pada bulan Mei.', 'Days and months are proper nouns. We write them with a capital letter.'),
        say: g('Mengapakah Isnin dan Mei bermula dengan huruf besar?', 'Why do Isnin and Mei start with a capital letter?') },
      { id: 'waktu', text: g('Pagi, tengah hari, petang dan malam ialah waktu dalam sehari. Pada waktu malam, langit gelap.', 'Morning, midday, afternoon and night are times of the day. At night, the sky is dark.'),
        say: g('Apakah yang kamu buat pada waktu pagi, dan pada waktu malam?', 'What do you do in the morning, and at night?'), fig: { type: 'msa-waktu' } },
      { id: 'pada', text: g('Kita menggunakan pada untuk masa: pada waktu petang, pada hari Sabtu, pada bulan Jun.', 'We use pada before a time: in the afternoon, on Saturday, in June.'),
        say: g('Bilakah kita menggunakan pada?', 'When do we use pada?') },
    ],
    glossary: [
      { term: 'hari', def: g('Seminggu ada tujuh hari, dari Isnin hingga Ahad.', 'Day. A week has seven days, from Monday to Sunday.') },
      { term: 'semalam', def: g('Hari sebelum hari ini.', 'Yesterday: the day before today.') },
      { term: 'esok', def: g('Hari selepas hari ini.', 'Tomorrow: the day after today.') },
      { term: 'bulan', def: g('Setahun ada dua belas bulan, dari Januari hingga Disember.', 'Month. A year has twelve months, from January to December.') },
      { term: 'kata nama khas', def: g('Nama untuk orang, tempat, hari atau bulan. Kata nama khas bermula dengan huruf besar.', 'A proper noun: the name of a person, place, day or month. It starts with a capital letter.') },
      { term: 'waktu', def: g('Masa dalam sehari: pagi, tengah hari, petang dan malam.', 'A time of the day: morning, midday, afternoon and night.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'hari', ask: g('Hari apakah selepas Selasa?', 'Which day comes after Selasa?'),
        options: ['Rabu', 'Isnin', 'Khamis'], answer: 0, cols: true,
        why: g('Isnin, Selasa, Rabu. Hari selepas Selasa ialah Rabu.', 'The day after Tuesday is Wednesday.') },
      { type: 'choice', lesson: 'hari', ask: PICK,
        options: ['Kami ada kelas renang pada hari Jumaat.', 'Kami ada kelas renang pada hari jumaat.', 'Kami ada kelas renang pada Hari jumaat.'], answer: 0,
        why: g('Jumaat ialah nama hari, jadi ia bermula dengan huruf besar. Perkataan hari bermula dengan huruf kecil.', 'Jumaat is the name of a day, so it starts with a capital letter. The word hari starts with a small letter.') },
      { type: 'choice', lesson: 'esok', text: g('Hari ini hari Khamis.', 'Today is Khamis.'),
        ask: g('Esok hari apa?', 'What day is tomorrow?'),
        options: ['Jumaat', 'Rabu', 'Sabtu'], answer: 0, cols: true,
        why: g('Esok ialah hari selepas hari ini. Hari selepas Khamis ialah Jumaat.', 'Tomorrow is the day after today. The day after Thursday is Friday.') },
      { type: 'widget', lesson: 'esok', text: g('Hari ini hari Sabtu.', 'Today is Sabtu.'), ask: g('Tekan semalam.', 'Tap yesterday.'),
        widget: { type: 'msa-kalendar', today: 'Sabtu', target: 'Jumaat' },
        why: g('Semalam ialah hari sebelum hari ini. Hari sebelum Sabtu ialah Jumaat.', 'Yesterday is the day before today. The day before Saturday is Friday.') },
      { type: 'fill', lesson: 'bulan', ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
        template: '{0} ialah bulan pertama. {1} ialah bulan terakhir.', bank: ['Januari', 'Disember', 'Ahad', 'januari'], answers: ['Januari', 'Disember'],
        why: g('Setahun bermula dengan Januari dan berakhir dengan Disember. Ahad ialah nama hari, bukan nama bulan.', 'A year starts with January and ends with December. Ahad is a day, not a month.') },
      { type: 'widget', lesson: 'bulan', ask: g('Bulan apakah sebelum Mac? Tekan bulan itu.', 'Which month comes before Mac? Tap it.'),
        widget: { type: 'msa-kalendar', kind: 'bulan', from: 'Mac', target: 'Februari' },
        why: g('Januari, Februari, Mac. Bulan sebelum Mac ialah Februari.', 'The month before March is February.') },
      { type: 'choice', lesson: 'waktu', fig: MALAM, text: g('Langit gelap. Ada bulan dan bintang.', 'The sky is dark. There is a moon and stars.'),
        ask: g('Bilakah Adik tidur?', 'When does Adik sleep?'),
        options: ['pada waktu malam', 'pada waktu petang', 'pada waktu tengah hari'], answer: 0,
        why: g('Langit gelap pada waktu malam. Adik tidur pada waktu malam.', 'The sky is dark at night. Adik sleeps at night.') },
      { type: 'fill', lesson: 'waktu', ask: RIGHT,
        template: 'Kami bermain di taman {0} waktu petang.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
        why: g('Waktu petang ialah masa. Kita menggunakan pada untuk masa, dan di untuk tempat.', 'The afternoon is a time. We use pada for a time, and di for a place.') },
    ],
    explain: [
      { q: g('Hari ini hari Isnin. Ali berkata, “Esok hari Ahad.” Adakah Ali betul? Mengapa?', 'Today is Isnin. Ali says, “Esok hari Ahad.” Is Ali right? Why?'),
        points: [g('Ali tidak betul.', 'Ali is not right.'),
          g('Ahad datang sebelum Isnin, jadi Ahad ialah semalam.', 'Ahad comes before Isnin, so Ahad was yesterday.'),
          g('Esok ialah hari selepas hari ini, iaitu Selasa.', 'Tomorrow is the day after today, which is Selasa.')],
        model: g('Ali tidak betul. Ahad datang sebelum Isnin, jadi semalam hari Ahad. Esok ialah hari selepas hari ini, jadi esok hari Selasa.',
          'Ali is not right. Ahad comes before Isnin, so yesterday was Ahad. Tomorrow is the day after today, so tomorrow is Selasa.') },
      { q: g('Siti menulis, “Saya pergi ke taman pada hari sabtu.” Apakah yang salah? Mengapa?', 'Siti wrote, “Saya pergi ke taman pada hari sabtu.” What is wrong? Why?'),
        points: [g('Sabtu patut bermula dengan huruf besar.', 'Sabtu should start with a capital letter.'),
          g('Sabtu ialah nama hari.', 'Sabtu is the name of a day.'),
          g('Nama hari ialah kata nama khas, dan kata nama khas bermula dengan huruf besar.', 'A day is a proper noun, and a proper noun starts with a capital letter.')],
        model: g('Siti patut menulis Sabtu dengan huruf besar. Sabtu ialah nama hari. Nama hari ialah kata nama khas, jadi ia bermula dengan huruf besar.',
          'Siti should write Sabtu with a capital letter. Sabtu is the name of a day. Days are proper nouns, so they start with a capital letter.') },
    ],
    simulate: [
      { title: 'Kalendar seminggu',
        intro: g('Tekan satu hari. Hari itu menjadi hari ini. Lihat semalam dan esok berubah.', 'Tap a day. It becomes today. Watch yesterday and tomorrow change.'),
        widget: { type: 'msa-kalendar', today: 'Rabu' },
        prompts: [g('Jadikan Jumaat hari ini. Apakah esok?', 'Make Jumaat today. What is tomorrow?'),
          g('Jadikan Ahad hari ini. Apakah esok?', 'Make Ahad today. What is tomorrow?'),
          g('Jadikan Isnin hari ini. Apakah semalam?', 'Make Isnin today. What was yesterday?')] },
      { title: 'Sehari bersama Siti dan Ali',
        intro: g('Tekan satu waktu, atau tekan Seterusnya. Lihat langit dan apa yang mereka buat.', 'Tap a time of day, or tap Seterusnya (next). Look at the sky and what they do.'),
        widget: { type: 'msa-waktu' },
        prompts: [g('Bilakah langit gelap?', 'When is the sky dark?'),
          g('Bilakah matahari tinggi di langit?', 'When is the sun high in the sky?'),
          g('Apakah waktu selepas petang?', 'Which time comes after the afternoon?')] },
      { title: 'Latihan pantas',
        intro: g('Jawab satu soalan pada satu masa. Tiada markah di sini.', 'Answer one question at a time. Nothing here is marked.'),
        screens: [
          { type: 'widget', ask: g('Bulan apakah selepas Disember? Tekan bulan itu.', 'Which month comes after Disember? Tap it.'),
            widget: { type: 'msa-kalendar', kind: 'bulan', from: 'Disember', target: 'Januari' },
            hint: g('Disember ialah bulan terakhir. Apakah yang berlaku selepas itu?', 'Disember is the last month. What happens after that?'),
            why: g('Selepas Disember, Januari datang semula.', 'After December, January comes again.') },
          { type: 'fill', text: g('Hari jadi Mira pada bulan ketujuh.', 'Mira’s birthday is in the seventh month.'), ask: g('Pilih bulan yang betul.', 'Choose the right month.'),
            template: 'Hari jadi Mira pada bulan {0}.', bank: ['Julai', 'julai', 'Jun'], answers: ['Julai'],
            wrong: { julai: g('Nama bulan bermula dengan huruf besar.', 'The name of a month starts with a capital letter.'),
              Jun: g('Jun ialah bulan keenam. Kira bulan dari Januari.', 'Jun is the sixth month. Count the months from Januari.') },
            hint: g('Kira bulan dari Januari hingga bulan ketujuh.', 'Count the months from Januari to the seventh.'),
            why: g('Julai ialah bulan ketujuh, dan ia bermula dengan huruf besar.', 'Julai is the seventh month, and it starts with a capital letter.') },
          { type: 'choice', text: g('Hari ini hari Rabu.', 'Today is Rabu.'), ask: g('Semalam hari apa?', 'What day was yesterday?'),
            options: ['Selasa', 'Khamis', 'Isnin'], answer: 0, cols: true,
            wrong: { 1: g('Khamis datang selepas Rabu. Khamis ialah esok.', 'Khamis comes after Rabu. Khamis is tomorrow.'),
              2: g('Isnin ialah dua hari sebelum Rabu. Semalam hanya satu hari sebelum hari ini.', 'Isnin is two days before Rabu. Yesterday is only one day before today.') },
            hint: g('Semalam datang sebelum hari ini.', 'Yesterday comes before today.'),
            why: g('Hari sebelum Rabu ialah Selasa. Jadi semalam hari Selasa.', 'The day before Rabu is Selasa. So yesterday was Selasa.') },
          { type: 'fill', ask: RIGHT,
            template: 'Ayah pulang dari pejabat {0} waktu petang.', bank: ['pada', 'di', 'ke'], answers: ['pada'],
            wrong: { di: g('Di untuk tempat, seperti di rumah. Waktu petang bukan tempat.', 'Di is for a place, like di rumah. The afternoon is not a place.'),
              ke: g('Ke untuk arah, seperti ke sekolah. Waktu petang ialah masa.', 'Ke shows direction, like ke sekolah. The afternoon is a time.') },
            hint: g('Waktu petang ialah tempat atau masa?', 'Is the afternoon a place or a time?'),
            why: g('Waktu petang ialah masa, jadi kita berkata pada waktu petang.', 'The afternoon is a time, so we say pada waktu petang.') },
          { type: 'widget', ask: g('Tekan gambar waktu tengah hari.', 'Tap the picture of midday.'),
            widget: { type: 'msa-waktu', mode: 'pilih', target: 'tengah hari' },
            hint: g('Lihat matahari dalam setiap gambar.', 'Look at the sun in each picture.'),
            why: g('Pada waktu tengah hari, matahari tinggi di langit.', 'At midday, the sun is high in the sky.') },
        ] },
    ],
  });
})();
