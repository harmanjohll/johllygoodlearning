/* NasLearn · Malay · Kata sendi nama (Primary 2 tatabahasa)
   Prepositions of place: di for where someone or something is (di rumah,
   di sekolah), with the positions di atas, di bawah, di dalam, di sebelah,
   di depan and di belakang; ke for going towards a place (ke sekolah);
   dari for the place we start from (dari kedai). Choosing di or ke (being
   at a place, or moving towards it). Spelling: di and ke before a place are
   written apart (di rumah, ke sekolah, di atas), unlike the di that joins a
   doing word (dimakan), because makan is not a place.
   Left out: kepada and daripada (for people), pada, and dari for time.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix sdn):
     sdn-jalan  a street of places (rumah, sekolah, kedai, taman, pasar). Tap a
                place to put a child there (di), send the child there (ke),
                or choose where the child started (dari). Free in Play: the
                first tap puts the child, each later tap walks the child from
                one place to the next. A line says what happened.
     sdn-letak  tap a ring to put the cat on, under or in (layout meja), or
                in front of, behind or next to a box (layout kotak).
     sdn-eja    tap a word such as didapur to split it into di dapur, or to
                join it again; dimasak stays joined.
   Topic scenes (sdn-*): walking to school, coming home from the shop, a
   bus trip, a kitchen, a room, children side by side, and two panels of
   positions. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const hl = (t) => `<span class="hl">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  /** Enter on one of our buttons acts on that button, not on the lesson's Check button. */
  const keepEnter = (w, sel) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest(sel)) ev.stopPropagation(); });

  S.css('b-sendi', `
.sdn{display:grid;gap:10px;justify-items:center;width:100%}
.sdn-stage{position:relative;width:100%;max-width:420px;margin:0 auto}
.sdn-stage .pic-svg{max-width:none;width:100%}
.sdn-spot{appearance:none;position:absolute;width:48px;height:48px;margin:0;padding:0;transform:translate(-50%,-50%);border-radius:50%;border:2.5px dashed var(--subj);background:color-mix(in srgb,var(--subj) 9%,transparent);cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s,opacity .2s}
.sdn-spot:hover{background:color-mix(in srgb,var(--subj) 18%,transparent)}
.sdn-spot:active{transform:translate(-50%,-50%) scale(.94)}
.sdn-spot[aria-pressed=true]{border-style:solid;background:transparent}
.sdn-spot.right{border-color:var(--ok);border-style:solid;box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 22%,transparent)}
.sdn-spot.wrong{border-color:var(--shu);border-style:solid}
.sdn-spot:disabled,.sdn-slot:disabled,.sdn-tok:disabled{cursor:default}
.sdn.done .sdn-spot:not([aria-pressed=true]):not(.wrong){opacity:.2}
.sdn-slot{appearance:none;position:absolute;top:16%;bottom:1%;margin:0;padding:0;border:2px dashed var(--line2);border-radius:12px;background:transparent;cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s}
.sdn-slot:hover:not(:disabled){background:color-mix(in srgb,var(--subj) 7%,transparent)}
.sdn-slot[aria-pressed=true]{border:2.5px solid var(--subj)}
.sdn-slot.right{border:2.5px solid var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 20%,transparent)}
.sdn-slot.wrong{border:2.5px solid var(--shu)}
.sdn-slot.home{border-color:transparent}
.sdn-line{font-size:19px;line-height:1.4;text-align:center;min-height:2.8em;max-width:34ch}
.sdn-line>span{display:block}
.sdn-w{color:var(--subj);font-weight:700}
.pic-svg .sdn-k *{vector-effect:non-scaling-stroke}
.pic-svg .sdn-lab{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sdn-big{font:700 16px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .sdn-name{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .sdn-hl{fill:var(--subj)}
.pic-svg .sdn-arrow{fill:none;stroke:var(--subj);stroke-width:3;stroke-dasharray:7 5;stroke-linecap:round}
.pic-svg .sdn-head{fill:var(--subj)}
.pic-svg .sdn-div{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:3 4}
.sdn-eja{font-size:25px;line-height:1.5;text-align:center;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 6px}
.sdn-tok{appearance:none;font:inherit;color:var(--ink);background:var(--paper);border:1.5px dashed var(--subj);border-bottom-width:3.5px;border-radius:10px;min-height:52px;padding:0 12px;cursor:pointer;touch-action:manipulation;display:inline-flex;align-items:center}
.sdn-tok .sdn-gap{display:inline-block;width:.6em}
.sdn-tok.split{border-style:solid;background:var(--soft)}
.sdn-tok.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.sdn-tok.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 9%,var(--paper))}
.sdn-plain{padding:0 2px}
@media (prefers-reduced-motion:reduce){.sdn-spot,.sdn-slot{transition:none}}
`);

  /* =========================================================
     The street: places drawn with the middle of their bottom at 0,0
     ========================================================= */
  const GY = 140;
  const PLACE = {
    rumah: '<rect class="fill" x="-28" y="-44" width="56" height="44"/><path class="dye" d="M-36 -42L0 -74L36 -42Z"/>'
      + '<rect class="paper" x="-7" y="-24" width="14" height="24"/><rect class="paper" x="-23" y="-36" width="10" height="10"/><rect class="paper" x="13" y="-36" width="10" height="10"/>',
    sekolah: '<path class="ink" d="M0 -64V-94"/><path class="shu" d="M0 -94h17v11h-17z"/><rect class="fill" x="-34" y="-58" width="68" height="58"/><rect class="dye" x="-38" y="-65" width="76" height="8" rx="2"/>'
      + [[-28, -50], [16, -50], [-28, -30], [16, -30]].map(([x, y]) => `<rect class="paper" x="${x}" y="${y}" width="12" height="10"/>`).join('')
      + '<rect class="paper" x="-7" y="-24" width="14" height="24"/>',
    kedai: '<rect class="fill" x="-30" y="-50" width="60" height="50"/>'
      + '<path class="dye" d="M-36 -60h72v10q-6 7-12 0q-6 7-12 0q-6 7-12 0q-6 7-12 0q-6 7-12 0q-6 7-12 0z"/>'
      + '<rect class="paper" x="-25" y="-36" width="22" height="18"/><circle class="kin" cx="-18" cy="-24" r="4"/><circle class="shu" cx="-9" cy="-25" r="4"/>'
      + '<rect class="paper" x="6" y="-30" width="16" height="30"/>',
    taman: '<rect class="fill" x="8" y="-46" width="10" height="46"/><circle class="dye" cx="13" cy="-64" r="22"/>'
      + '<rect class="paper" x="-34" y="-22" width="36" height="6" rx="2"/><path class="ink" d="M-30 -16V0M-2 -16V0"/>',
    pasar: '<path class="ink" d="M-32 0V-56M32 0V-56"/><path class="dye" d="M-40 -54L-28 -72H28L40 -54Z"/>'
      + '<rect class="fill" x="-32" y="-28" width="64" height="28"/><rect class="paper" x="-37" y="-33" width="74" height="6" rx="2"/>'
      + '<ellipse class="kin" cx="-16" cy="-38" rx="9" ry="4.5"/><path class="kin" d="M-8 -38l7-5v10z"/><ellipse class="kin" cx="12" cy="-38" rx="9" ry="4.5"/><path class="kin" d="M20 -38l7-5v10z"/>',
    pantai: '<circle class="kin" cx="26" cy="-72" r="10"/><rect class="soft" x="-46" y="-26" width="92" height="26" rx="4"/>'
      + '<path class="ink" opacity=".6" d="M-40 -16q6-4 12 0t12 0 12 0 12 0 12 0 12 0"/>'
      + '<path class="ink" d="M-14 0V-58"/><path class="dye" d="M-44 -54Q-14 -82 16 -54Z"/>',
  };
  /** Words for each place: Malay, then English for at, to and from. */
  const PW = {
    rumah: ['rumah', 'at home', 'home', 'from home'],
    sekolah: ['sekolah', 'at school', 'to school', 'from school'],
    kedai: ['kedai', 'at the shop', 'to the shop', 'from the shop'],
    taman: ['taman', 'at the park', 'to the park', 'from the park'],
    pasar: ['pasar', 'at the market', 'to the market', 'from the market'],
    pantai: ['pantai', 'at the beach', 'to the beach', 'from the beach'],
  };
  const placeAt = (name, x, k) => `<g${k && k !== 1 ? ' class="sdn-k"' : ''} transform="translate(${x} ${GY})${k && k !== 1 ? ` scale(${k})` : ''}">${PLACE[name]}</g>`;
  const lab = (x, t, y) => `<text class="sdn-lab" x="${x}" y="${y || 162}">${t}</text>`;
  const tag = (x, y, t) => { const w = Math.round(t.length * 7.6 + 16); return `<rect class="paper" x="${x - w / 2}" y="${y - 13}" width="${w}" height="18" rx="9"/><text class="sdn-name" x="${x}" y="${y + 1}">${esc(t)}</text>`; };
  const KID = 0.68;
  const kidAt = (x, who, long, k) => { const s = KID * (k || 1); return S.PERSON(x, GY, s, long ? { hair: 'long' } : {}) + tag(x, Math.round(GY - s * 82 - 10), who); };
  /** A dashed arc from xa to xb above the street, with a head at xb. */
  function arc(xa, xb, y0) {
    const y = y0 || 38, top = y - 28 - (y0 ? 0 : 8), xm = (xa + xb) / 2;
    const ang = Math.atan2(y - top, xb - xm) * 180 / Math.PI;
    return `<circle class="sdn-head" cx="${xa}" cy="${y}" r="4.5"/><path class="sdn-arrow" d="M${xa} ${y}Q${xm} ${top} ${xb} ${y}"/>`
      + `<path class="sdn-head" d="M3 0L-11 -7V7Z" transform="translate(${xb} ${y}) rotate(${ang.toFixed(1)})"/>`;
  }
  /** A straight dashed arrow at height y, from xa to xb. */
  function arrow(xa, xb, y) {
    const d = xb > xa ? 1 : -1;
    return `<circle class="sdn-head" cx="${xa}" cy="${y}" r="4.5"/><path class="sdn-arrow" d="M${xa} ${y}H${xb - d * 8}"/><path class="sdn-head" d="M${xb + d * 3} ${y}l${-d * 14} -7v14z"/>`;
  }
  /** The street picture: places in a row, people at some of them, maybe an arc. */
  function street(places, people, walk) {
    const slot = 320 / places.length;
    const X = (p) => 10 + slot * (places.indexOf(p) + 0.5);
    const k = places.length >= 4 ? 1 : 1.25;
    let s = `<line class="ground" x1="10" y1="${GY}" x2="330" y2="${GY}"/>`;
    places.forEach((p) => { s += placeAt(p, X(p), k) + lab(X(p), PW[p][0]); });
    if (walk && walk[0] && walk[1] && walk[0] !== walk[1] && places.includes(walk[0]) && places.includes(walk[1])) s += arc(X(walk[0]), X(walk[1]), k > 1 ? 18 : 0);
    (people || []).forEach(([who, at, long]) => { if (places.includes(at)) s += kidAt(X(at), who, long, k); });
    return s;
  }

  /* ---------- sdn-jalan: put, send or walk a child along the street ----------
     cfg: places (default rumah, sekolah, kedai, taman), who (default Ali), hair ('long'),
          mode: 'di' (tap where the child is), 'ke' (the child starts at from; tap where the child goes),
                'dari' (the child has arrived at to; tap where the child started), or 'free',
          from, to, target (the place to choose), wrong { place: 'message' }, hideWords,
          static with people [[who, place, 'long']] and walk [from, to], alt (a picture only).
     In ctx.figure or ctx.free, or with no target, nothing is marked. */
  S.widget('sdn-jalan', (host, cfg, ctx) => {
    const places = (cfg.places || ['rumah', 'sekolah', 'kedai', 'taman']).filter((p) => PLACE[p]);
    const slot = 320 / places.length;
    const X = (p) => 10 + slot * (places.indexOf(p) + 0.5);
    const box = el('div', 'sdn');
    if (cfg.static) {
      box.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar jalan')}">${street(places, cfg.people, cfg.walk)}</svg>`;
      host.appendChild(box);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const who = cfg.who || 'Ali', long = cfg.hair === 'long';
    const free = !!(ctx.figure || ctx.free || cfg.free || !cfg.target);
    const mode = free ? 'free' : (cfg.mode || 'di');
    const hide = !free && !!(ctx.quiz || cfg.hideWords);
    const w = (p) => PW[p][0];
    let at = null, from = null, locked = false, settled = false, msg = null;
    const start = () => {
      at = mode === 'ke' ? cfg.from : mode === 'dari' ? cfg.to : (free && cfg.from ? cfg.from : null);
      from = null; settled = false; msg = null;
    };
    start();
    box.innerHTML = `<div class="sdn-stage"><svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg>${places.map((p) => `<button type="button" class="sdn-slot" data-p="${p}" aria-pressed="false" aria-label="${w(p)}" style="left:${((X(p) - slot / 2 + 3) / 3.4).toFixed(2)}%;width:${((slot - 6) / 3.4).toFixed(2)}%"></button>`).join('')}</div><div class="sdn-line" aria-live="polite"></div>`;
    host.appendChild(box);
    const svg = box.querySelector('svg'), lineEl = box.querySelector('.sdn-line');
    const btns = [...box.querySelectorAll('.sdn-slot')];
    const fixed = mode === 'ke' ? cfg.from : mode === 'dari' ? cfg.to : null;
    const goes = (p) => (p === 'rumah' ? 'pulang' : 'pergi');
    const hw = (t) => `<span class="sdn-w">${t}</span>`;
    /** The line of words: [Malay html, English]. */
    function words() {
      if (msg) return msg;
      if (mode === 'free' || mode === 'di') {
        if (!at) return [`Tekan satu tempat untuk meletakkan ${who}.`, `Tap a place to put ${who} there.`];
        if (hide && !settled) return ['Kamu memilih satu tempat.', 'You chose a place.'];
        return [`${who} ${hw('di')} ${w(at)}.`, `${who} is ${PW[at][1]}.`];
      }
      if (mode === 'ke') {
        if (!from) return [`${who} di ${w(cfg.from)} sekarang. Tekan tempat lain.`, `${who} is ${PW[cfg.from][1]} now. Tap another place.`];
        if (hide && !settled) return ['Kamu memilih satu tempat.', 'You chose a place.'];
        return [`${who} ${goes(at)} ${hw('ke')} ${w(at)}.`, `${who} goes ${PW[at][2]}.`];
      }
      if (!from) return [`${who} sudah sampai di ${w(cfg.to)}. Tekan tempat ${who} bermula.`, `${who} has got ${PW[cfg.to][2]}. Tap the place where ${who} started.`];
      if (hide && !settled) return ['Kamu memilih satu tempat.', 'You chose a place.'];
      return cfg.to === 'rumah'
        ? [`${who} pulang ${hw('dari')} ${w(from)}.`, `${who} comes home ${PW[from][3]}.`]
        : [`${who} berjalan ${hw('dari')} ${w(from)} ke ${w(cfg.to)}.`, `${who} walks ${PW[from][3]} ${PW[cfg.to][2]}.`];
    }
    function paint() {
      const people = at ? [[who, at, long]] : [];
      svg.innerHTML = street(places, people, from ? [from, at] : null);
      const [ms, en] = words();
      lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`;
      svg.setAttribute('aria-label', plain(ms));
      const chosen = mode === 'dari' ? from : at;
      btns.forEach((b) => {
        const p = b.dataset.p;
        b.setAttribute('aria-pressed', String(p === chosen));
        b.classList.toggle('home', p === fixed);
        b.disabled = locked || p === fixed;
      });
    }
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('.sdn-slot');
      if (!b || locked || b.disabled) return;
      const p = b.dataset.p;
      msg = null; settled = false;
      if (mode === 'di') at = p;
      else if (mode === 'ke') { from = cfg.from; at = p; }
      else if (mode === 'dari') { from = p; at = cfg.to; }
      else if (!at) at = p;
      else if (p === at) { from = null; msg = [`${who} sudah ${hw('di')} ${w(p)}.`, `${who} is already ${PW[p][1]}.`]; }
      else {
        from = at; at = p;
        msg = [`${who} berjalan ${hw('dari')} ${w(from)} ${hw('ke')} ${w(at)}. Sekarang ${who} ${hw('di')} ${w(at)}.`, `${who} walks ${PW[from][3]} ${PW[at][2]}. Now ${who} is ${PW[at][1]}.`];
      }
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    keepEnter(box, '.sdn-slot');
    paint();
    const chosen = () => (mode === 'dari' ? from : at);
    return {
      speak: () => plain(words()[0]),
      ready: () => (free ? true : mode === 'di' ? at != null : from != null),
      check() {
        if (free) return { ok: true };
        const c = chosen();
        const ok = c === cfg.target;
        const b = btns.find((x) => x.dataset.p === c);
        if (ok) { settled = true; paint(); if (b) b.classList.add('right'); return { ok: true }; }
        if (b) b.classList.add('wrong');
        if (cfg.wrong && cfg.wrong[c]) return { ok: false, msg: cfg.wrong[c] };
        const said = mode === 'di' ? [`${who} di ${w(c)} sekarang.`, `${who} is ${PW[c][1]} now.`]
          : mode === 'ke' ? [`${who} ${goes(c)} ke ${w(c)}.`, `${who} goes ${PW[c][2]}.`]
            : [`${who} bermula di ${w(c)}.`, `${who} started ${PW[c][1]}.`];
        return { ok: false, msg: g(`${said[0]} Baca soalan sekali lagi.`, `${said[1]} Read the question again.`) };
      },
      retry() { start(); btns.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() {
        if (free) return;
        if (mode === 'di') at = cfg.target;
        else if (mode === 'ke') { from = cfg.from; at = cfg.target; }
        else { from = cfg.target; at = cfg.to; }
        settled = true; msg = null; paint();
        btns.forEach((x) => x.classList.toggle('right', x.dataset.p === chosen()));
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     The cat, the table and the box
     ========================================================= */
  const CAT = '<path class="ink" style="stroke-width:3.5" d="M12 -5c12 1 16-9 10-18"/>'
    + '<path class="fill" d="M-14 0c-4-18 2-28 14-28s18 10 14 28z"/>'
    + '<path class="ink" d="M-6 -14q6 3 12 0M-5 -8q5 2 10 0" opacity=".55"/>'
    + '<path class="fill" d="M-11 -40l-2-12 10 6zM11 -40l2-12-10 6z"/>'
    + '<circle class="fill" cx="0" cy="-34" r="12"/>'
    + '<circle class="dot" cx="-4.5" cy="-35" r="1.7"/><circle class="dot" cx="4.5" cy="-35" r="1.7"/>'
    + '<path class="ink" d="M-3 -29.5q3 2.5 6 0M-16 -32h7M9 -32h7"/>'
    + '<path class="shu" d="M-8 -23h16v4h-16z"/>';
  const BALL = '<circle class="kin" cx="0" cy="-13" r="13"/><path class="ink" d="M-13 -13q13 7 26 0M0 -26q-7 13 0 26"/><circle class="ink" cx="0" cy="-13" r="13"/>';
  const BOOK = '<rect class="dye" x="-22" y="-12" width="44" height="12" rx="2"/><path class="paper" d="M-18 -9h36v6h-36z"/>';
  const THINGS = {
    cat: { k: 1.25, h: 65, svg: CAT },
    ball: { k: 1.2, h: 31, svg: BALL },
    buku: { k: 1.2, h: 14, svg: BOOK },
  };
  const thing = (key, x, y, k) => `<g class="sdn-k" transform="translate(${x} ${y}) scale(${k || THINGS[key].k})">${THINGS[key].svg}</g>`;
  const catAt = (x, y, k) => thing('cat', x, y, k);
  const groundAt = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const TABLE = (x0, x1, top, floor) => {
    const leg = floor - top - 10;
    return `<rect class="dye" x="${x0 + 8}" y="${top + 10}" width="8" height="${leg}"/><rect class="dye" x="${x1 - 16}" y="${top + 10}" width="8" height="${leg}"/><rect class="dye" x="${x0}" y="${top}" width="${x1 - x0}" height="10" rx="2"/>`;
  };
  /** An open box: the inside and the side go behind what is in it; the front goes after. */
  const OPENBOX = (x, rim, w, h, d, dy) => ({
    back: `<path class="soft" d="M${x} ${rim}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="ink" d="M${x} ${rim}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="paper" d="M${x + w} ${rim}l${d} ${-dy}v${h}l${-d} ${dy}z"/>`,
    front: `<rect class="paper" x="${x}" y="${rim}" width="${w}" height="${h}"/>`,
  });
  /** A closed box, with a seam across the lid. */
  const BOX = (x, top, w, h, d, dy) => `<path class="paper" d="M${x} ${top}l${d} ${-dy}h${w}l${-d} ${dy}z"/><path class="ink" d="M${x + d / 2} ${top - dy / 2}h${w}"/>`
    + `<path class="paper" d="M${x + w} ${top}l${d} ${-dy}v${h}l${-d} ${dy}z"/><rect class="paper" x="${x}" y="${top}" width="${w}" height="${h}"/>`;

  /* layouts: a picture, and the places a thing can go in it.
     A place: x, y (where the thing's bottom rests), ms and en (the words), is (the kind, when two places
     are the same kind), layer ('mid': drawn before the front), inside (y is the rim of a box), cy (the ring). */
  const MEJA_BOX = OPENBOX(236, 104, 74, 56, 14, 12);
  const LAY = {
    meja: { base: groundAt(160) + TABLE(70, 200, 80, 160) + MEJA_BOX.back, front: MEJA_BOX.front,
      spots: [
        { id: 'atas', x: 135, y: 80, ms: 'di atas meja', en: 'on the table' },
        { id: 'bawah', x: 135, y: 160, ms: 'di bawah meja', en: 'under the table' },
        { id: 'dalam', x: 273, y: 104, inside: true, layer: 'mid', ms: 'di dalam kotak', en: 'in the box' },
        { id: 'sebelah', x: 36, y: 160, ms: 'di sebelah meja', en: 'next to the table' },
      ] },
    kotak: { base: '<rect class="soft" x="12" y="104" width="316" height="64" rx="12"/>', front: BOX(118, 96, 104, 56, 16, 14),
      spots: [
        { id: 'belakang', x: 178, y: 118, layer: 'mid', cy: 66, ms: 'di belakang kotak', en: 'behind the box' },
        { id: 'depan', x: 170, y: 168, ms: 'di depan kotak', en: 'in front of the box' },
        { id: 'kiri', is: 'sebelah', x: 60, y: 150, ms: 'di sebelah kotak', en: 'next to the box' },
        { id: 'kanan', is: 'sebelah', x: 286, y: 150, ms: 'di sebelah kotak', en: 'next to the box' },
      ] },
  };
  const baseY = (s, th) => (s.inside ? s.y + Math.round(th.h * 0.45) : s.y);
  const ringY = (s, th) => {
    if (s.cy != null) return s.cy;
    const b = baseY(s, th), top = b - th.h;
    return s.inside ? (top + s.y) / 2 : (top + b) / 2;
  };
  /** A layout with things in some of its places: [['cat', 'atas'], ...]. */
  function stage(L, list) {
    const put = (layer) => list
      .map(([t, id]) => [t, THINGS[t], L.spots.find((s) => s.id === id)])
      .filter(([, th, s]) => th && s && (s.layer || 'top') === layer)
      .map(([t, th, s]) => thing(t, s.x, baseY(s, th))).join('');
    return L.base + put('mid') + (L.front || '') + put('top');
  }
  const MEAN = {
    atas: ['Di atas bermaksud di bahagian atas sesuatu, dan menyentuhnya.', 'Di atas means on top of something, touching it.'],
    bawah: ['Di bawah bermaksud lebih rendah, dengan sesuatu di atasnya.', 'Di bawah means lower down, with something over it.'],
    dalam: ['Di dalam bermaksud masuk ke dalam sesuatu.', 'Di dalam means inside something.'],
    sebelah: ['Di sebelah bermaksud di tepi sesuatu, dekat dengannya.', 'Di sebelah means at the side of something, close to it.'],
    depan: ['Di depan bermaksud lebih dekat dengan kita. Kita nampak seluruh badan kucing.', 'Di depan means nearer to us. We can see all of the cat.'],
    belakang: ['Di belakang bermaksud di sebalik sesuatu. Badan kucing tersembunyi.', 'Di belakang means on the far side of something. The cat’s body is hidden.'],
  };

  /* ---------- sdn-letak: tap a ring to put the cat there ----------
     cfg: layout ('meja' | 'kotak'), target (atas, bawah, dalam, sebelah, depan, belakang),
          wrong { placeId: 'message' }, hideWords (the line does not say where until it is right;
          always so in the quiz), static with at (a place id) and alt (a picture only).
     Every tap moves the cat and the line says where it is now. In ctx.figure or ctx.free, or with no
     target, nothing is marked. */
  S.widget('sdn-letak', (host, cfg, ctx) => {
    const L = LAY[cfg.layout] || LAY.meja;
    const th = THINGS.cat;
    const kind = (s) => s.is || s.id;
    const box = el('div', 'sdn');
    if (cfg.static) {
      box.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar kucing')}">${stage(L, cfg.at ? [['cat', cfg.at]] : [])}</svg>`;
      host.appendChild(box);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const goal = L.spots.find((s) => kind(s) === cfg.target);
    const marked = !ctx.figure && !ctx.free && !cfg.free && !!goal;
    const hide = marked && !!(ctx.quiz || cfg.hideWords);
    let cur = null, locked = false, settled = false;
    box.innerHTML = `<div class="sdn-stage"><svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg>${L.spots.map((s, k) => `<button type="button" class="sdn-spot" data-s="${s.id}" aria-pressed="false" aria-label="Tempat ${k + 1} daripada ${L.spots.length}" style="left:${(s.x / 3.4).toFixed(2)}%;top:${(ringY(s, th) / 1.72).toFixed(2)}%"></button>`).join('')}</div><div class="sdn-line" aria-live="polite"></div>`;
    host.appendChild(box);
    const svg = box.querySelector('svg'), lineEl = box.querySelector('.sdn-line');
    const btns = [...box.querySelectorAll('.sdn-spot')];
    const spotOf = (id) => L.spots.find((s) => s.id === id);
    function words() {
      if (!cur) return ['Tekan satu bulatan untuk meletakkan kucing.', 'Tap a ring to put the cat there.'];
      if (hide && !settled) return ['Kamu meletakkan kucing di situ.', 'You put the cat there.'];
      const s = spotOf(cur);
      const [d, ...rest] = s.ms.split(' ');
      return [`Kucing itu <span class="sdn-w">${d} ${rest[0]}</span> ${rest.slice(1).join(' ')}.`, `The cat is ${s.en}.`];
    }
    function paint() {
      svg.innerHTML = stage(L, cur ? [['cat', cur]] : []);
      const [ms, en] = words();
      lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`;
      svg.setAttribute('aria-label', plain(ms));
      btns.forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.s === cur)); b.disabled = locked; });
    }
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('.sdn-spot');
      if (!b || locked) return;
      cur = b.dataset.s; settled = false;
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      box.classList.remove('done');
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    keepEnter(box, '.sdn-spot');
    paint();
    return {
      speak: () => plain(words()[0]),
      ready: () => (marked ? cur != null : true),
      check() {
        if (!marked) return { ok: true };
        const s = spotOf(cur);
        const ok = !!s && kind(s) === cfg.target;
        const b = btns.find((x) => x.dataset.s === cur);
        if (ok) { settled = true; paint(); if (b) b.classList.add('right'); box.classList.add('done'); return { ok: true }; }
        if (b) b.classList.add('wrong');
        if (cfg.wrong && cfg.wrong[cur]) return { ok: false, msg: cfg.wrong[cur] };
        const m = MEAN[cfg.target] || ['', ''];
        return { ok: false, msg: hide ? g(`Belum betul. ${m[0]}`, `Not there yet. ${m[1]}`) : g(`Kucing itu ${s.ms} sekarang. ${m[0]}`, `The cat is ${s.en} now. ${m[1]}`) };
      },
      retry() { cur = null; settled = false; box.classList.remove('done'); btns.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() {
        if (!goal) return;
        cur = goal.id; settled = true; paint();
        btns.forEach((x) => x.classList.toggle('right', x.dataset.s === cur));
        box.classList.add('done');
      },
      lock(on) { locked = !!on; btns.forEach((b) => { b.disabled = locked; }); },
      destroy() {},
    };
  });

  /* ---------- sdn-eja: split or join di and ke ----------
     cfg: text (as a child wrote it, with the words joined: 'Nasi itu dimasak didapur.'),
          split (words that must be split: ['didapur']), join (words that must stay joined: ['dimasak']),
          wrong { word: 'message' } (said when that word is left wrong).
     Only the words in split and join can be tapped. Each tap splits or joins one word, and the line says so. */
  S.widget('sdn-eja', (host, cfg, ctx) => {
    const toks = cfg.text.split(/\s+/).map((t) => { const m = t.match(/^(.*?)([.,?!]*)$/); return { w: m[1], p: m[2] }; });
    const want = {};
    (cfg.split || []).forEach((x) => { want[x.toLowerCase()] = true; });
    (cfg.join || []).forEach((x) => { want[x.toLowerCase()] = false; });
    const isTog = (t) => Object.prototype.hasOwnProperty.call(want, t.w.toLowerCase());
    const split = toks.map(() => false);
    let touched = false, locked = false, said = null;
    const box = el('div', 'sdn');
    box.innerHTML = '<div class="sdn-eja"></div><div class="sdn-line" aria-live="polite"></div>';
    host.appendChild(box);
    const row = box.querySelector('.sdn-eja'), lineEl = box.querySelector('.sdn-line');
    const show = (i, gap) => (split[i] ? `${esc(toks[i].w.slice(0, 2))}${gap ? '<span class="sdn-gap"></span>' : ' '}${esc(toks[i].w.slice(2))}` : esc(toks[i].w));
    function paint(marks) {
      row.innerHTML = toks.map((t, i) => {
        const p = t.p ? `<span class="sdn-plain">${esc(t.p)}</span>` : '';
        if (!isTog(t)) return `<span class="sdn-plain">${esc(t.w)}${t.p ? esc(t.p) : ''}</span>`;
        return `<span><button type="button" class="sdn-tok${split[i] ? ' split' : ''}${marks && marks[i] ? ' ' + marks[i] : ''}" data-i="${i}" aria-pressed="${split[i]}" aria-label="${show(i, false)}" ${locked ? 'disabled' : ''}>${show(i, true)}</button>${p}</span>`;
      }).join('');
      const [ms, en] = said || ['Tekan perkataan untuk memisahkannya. Tekan sekali lagi untuk menyambungnya.', 'Tap a word to split it. Tap it again to join it.'];
      lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`;
    }
    row.addEventListener('click', (ev) => {
      const b = ev.target.closest('.sdn-tok');
      if (!b || locked) return;
      const i = +b.dataset.i;
      split[i] = !split[i]; touched = true;
      said = split[i]
        ? [`Kamu memisahkan perkataan itu: <span class="sdn-w">${show(i, false)}</span>.`, 'You split the word.']
        : [`Kamu menyambung perkataan itu semula: <span class="sdn-w">${show(i, false)}</span>.`, 'You joined the word again.'];
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(show(i, false));
    });
    keepEnter(box, '.sdn-tok');
    paint();
    const fixedText = () => toks.map((t, i) => show(i, false) + t.p).join(' ');
    return {
      speak: () => cfg.text,
      ready: () => touched,
      check() {
        const marks = toks.map((t, i) => (isTog(t) ? (split[i] === want[t.w.toLowerCase()] ? '' : 'wrong') : ''));
        const bad = marks.findIndex((m) => m === 'wrong');
        if (bad === -1) {
          said = [`Betul: ${fixedText()}`, 'Every word is written the right way.'];
          paint(toks.map((t) => (isTog(t) ? 'right' : '')));
          return { ok: true };
        }
        paint(marks);
        const key = toks[bad].w.toLowerCase();
        if (cfg.wrong && cfg.wrong[key]) return { ok: false, msg: cfg.wrong[key] };
        return { ok: false, msg: want[key]
          ? g('Ada perkataan yang masih perlu dipisahkan. Lihat perkataan yang bertanda.', 'A word still needs to be split. Look at the marked word.')
          : g('Lihat perkataan yang bertanda. Adakah kata selepas di itu tempat?', 'Look at the marked word. Is the word after di a place?') };
      },
      retry() { said = null; paint(); },
      reveal() {
        touched = true;
        toks.forEach((t, i) => { if (isTog(t)) split[i] = want[t.w.toLowerCase()]; });
        said = [`Betul: ${fixedText()}`, 'Every word is written the right way.'];
        paint(toks.map((t) => (isTog(t) ? 'right' : '')));
      },
      lock(on) { locked = !!on; row.querySelectorAll('.sdn-tok').forEach((b) => { b.disabled = locked; }); },
      destroy() {},
    };
  });

  /* =========================================================
     Scenes for the pic widget
     ========================================================= */
  const GR = (y) => `<line class="ground" x1="10" y1="${y}" x2="330" y2="${y}"/>`;
  const big = (x, y, h) => `<text class="sdn-big" x="${x}" y="${y}">${h}</text>`;
  /* walking to school: home on the left, school on the right, Ali in the middle */
  S.scene('sdn-ke', GR(GY) + placeAt('rumah', 62, 1.15) + placeAt('sekolah', 278, 1.15)
    + S.PERSON(170, GY, 0.95, { run: true }) + arrow(118, 226, 40) + lab(62, 'rumah') + lab(278, 'sekolah'));
  /* coming home from the shop: home on the left, shop on the right, Siti walking left with a bag */
  S.scene('sdn-dari', GR(GY) + placeAt('rumah', 62, 1.15) + placeAt('kedai', 278, 1.15)
    + S.PERSON(170, GY, 0.95, { run: true, hair: 'long' })
    + '<path class="ink" d="M189 115q4-8 9 0"/><rect class="paper" x="184" y="116" width="19" height="17" rx="2"/><path class="kin" d="M188 116q5-7 11 0z"/>'
    + arrow(226, 118, 40) + lab(62, 'rumah') + lab(278, 'kedai'));
  /* from home to school, with the words under each place */
  S.scene('sdn-darike', GR(GY) + placeAt('rumah', 62, 1.15) + placeAt('sekolah', 278, 1.15)
    + S.PERSON(170, GY, 0.95, { run: true }) + arrow(118, 226, 40)
    + '<text class="sdn-lab" x="62" y="163"><tspan class="sdn-hl">dari</tspan> rumah</text><text class="sdn-lab" x="278" y="163"><tspan class="sdn-hl">ke</tspan> sekolah</text>');
  /* a bus going from the school to the beach */
  const BUS = (x) => `<rect class="dye" x="${x - 46}" y="${GY - 40}" width="92" height="32" rx="6"/>`
    + [-38, -20, -2, 16].map((d) => `<rect class="paper" x="${x + d}" y="${GY - 34}" width="14" height="11" rx="2"/>`).join('')
    + `<rect class="paper" x="${x + 34}" y="${GY - 34}" width="9" height="16" rx="2"/>`
    + `<circle class="fill" cx="${x - 26}" cy="${GY - 8}" r="8"/><circle class="fill" cx="${x + 26}" cy="${GY - 8}" r="8"/><circle class="dot" cx="${x - 26}" cy="${GY - 8}" r="2.5"/><circle class="dot" cx="${x + 26}" cy="${GY - 8}" r="2.5"/>`;
  S.scene('sdn-bas', GR(GY) + placeAt('sekolah', 54) + placeAt('pantai', 286) + BUS(170) + arrow(120, 224, 74)
    + lab(54, 'sekolah') + lab(286, 'pantai'));
  /* Mum cooking in the kitchen */
  S.scene('sdn-dapur', GR(150)
    + '<rect class="paper" x="26" y="24" width="56" height="42" rx="2"/><path class="ink" d="M54 24v42M26 45h56"/>'
    + '<rect class="paper" x="276" y="58" width="50" height="6" rx="2"/><path class="dye" d="M284 58a9 7 0 0 1 18 0zM306 58a9 7 0 0 1 18 0z"/>'
    + S.PERSON(118, 150, 1.15, { hair: 'long' })
    + '<path class="dye" d="M111 104h14v26q-7 3-14 0z"/><path class="ink" d="M111 104l-2-6M125 104l2-6"/>'
    + '<rect class="paper" x="172" y="110" width="98" height="40" rx="3"/><circle class="dot" cx="190" cy="132" r="3.5"/><circle class="dot" cx="204" cy="132" r="3.5"/><path class="ink" d="M226 122h34v18h-34z"/>'
    + '<path class="fill" d="M190 110v-24h50v24z"/><path class="ink" d="M184 92h6M240 92h6M188 86h54"/>'
    + '<path class="ink" opacity=".7" d="M203 76q-6-8 0-16M216 76q-6-8 0-16M229 76q-6-8 0-16"/>');
  /* a room: a book on the table, a ball under it, a cat in the box */
  S.scene('sdn-bilik', '<rect class="paper" x="236" y="18" width="58" height="44" rx="2"/><path class="ink" d="M265 18v44M236 40h58"/>'
    + stage(LAY.meja, [['buku', 'atas'], ['ball', 'bawah'], ['cat', 'dalam']]));
  /* Siti and Ali standing side by side */
  S.scene('sdn-sebelah', GR(146) + '<rect class="fill" x="54" y="86" width="14" height="60" rx="2"/><circle class="dye" cx="61" cy="66" r="30"/>'
    + S.PERSON(168, 146, 1.05, { hair: 'long' }) + S.PERSON(228, 146, 1.05)
    + '<text class="sdn-lab" x="168" y="166">Siti</text><text class="sdn-lab" x="228" y="166">Ali</text>');
  /* three panels: on, under, in */
  const T3BOX = OPENBOX(246, 100, 64, 40, 12, 10);
  const CK = 0.95, CH = Math.round(52 * CK);
  S.scene('sdn-tiga', GR(140)
    + TABLE(18, 98, 84, 140) + catAt(58, 84, CK)
    + TABLE(130, 210, 72, 140) + catAt(170, 140, CK)
    + T3BOX.back + catAt(278, 100 + Math.round(CH * 0.45), CK) + T3BOX.front
    + '<line class="sdn-div" x1="114" y1="20" x2="114" y2="146"/><line class="sdn-div" x1="226" y1="20" x2="226" y2="146"/>'
    + big(58, 164, 'di atas') + big(170, 164, 'di bawah') + big(278, 164, 'di dalam'));
  /* three panels: in front of, behind, next to */
  const floor3 = [6, 118, 230].map((x) => `<rect class="soft" x="${x}" y="70" width="104" height="80" rx="10"/>`).join('');
  S.scene('sdn-tiga2', floor3
    + BOX(22, 84, 60, 40, 12, 10) + catAt(54, 146, CK)
    + catAt(172, 110, CK) + BOX(134, 96, 60, 40, 12, 10)
    + BOX(232, 96, 46, 40, 12, 10) + catAt(306, 136, CK)
    + big(58, 166, 'di depan') + big(170, 166, 'di belakang') + big(282, 166, 'di sebelah'));

  /* ---------- pictures used more than once ---------- */
  const jalan = (people, alt, walk, places) => ({ type: 'sdn-jalan', static: true, people, walk, places, alt });
  const letakPic = (layout, at, alt) => ({ type: 'sdn-letak', static: true, layout, at, alt });
  const BILIK = pic('sdn-bilik', 'Sebuah bilik. Ada buku di atas meja, bola di bawah meja dan kucing di dalam kotak.');
  const STREET1 = jalan([['Ali', 'sekolah'], ['Siti', 'kedai', 'long']], 'Sebatang jalan dengan rumah, sekolah dan kedai. Ali di sekolah. Siti di kedai.', null, ['rumah', 'sekolah', 'kedai']);
  const jalanDi = (target, more) => Object.assign({ type: 'sdn-jalan', mode: 'di', target }, more || {});
  const jalanKe = (from, target, more) => Object.assign({ type: 'sdn-jalan', mode: 'ke', from, target }, more || {});
  const jalanDari = (to, target, more) => Object.assign({ type: 'sdn-jalan', mode: 'dari', to, target }, more || {});
  const letak = (layout, target, more) => Object.assign({ type: 'sdn-letak', layout, target }, more || {});

  window.Studio.topic({
    id: 'b-sendi', subject: 'malay', title: 'Kata sendi nama',
    unit: 'Tatabahasa',
    blurb: g('Kenali kata sendi nama di, ke dan dari. Pilih kata yang betul untuk tempat, arah dan kedudukan, dan tulis di dan ke dengan betul.',
      'Meet di, ke and dari, the little words that come before a place. Choose the right one for where, to and from, and write di and ke the right way.'),
    badge: { name: 'Penunjuk jalan', glyph: 'step' },
    lessons: [
      /* ---------------- 1. di ---------------- */
      {
        id: 'di', title: 'Di', mins: 5,
        goal: g('Gunakan di untuk memberitahu tempat seseorang atau sesuatu berada.', 'Use di to tell where someone or something is.'),
        screens: [
          { type: 'choice', fig: STREET1,
            ask: g('Lihat gambar. Di manakah Siti?', 'Look at the picture. Where is Siti?'),
            options: ['di kedai', 'di sekolah', 'di rumah'], answer: 0, cols: true,
            wrong: { 1: g('Ali di sekolah. Cari nama Siti dalam gambar.', 'Ali is at the school. Find Siti’s name in the picture.'),
              2: g('Tiada orang di rumah. Cari nama Siti dalam gambar.', 'Nobody is at the house. Find Siti’s name in the picture.') },
            hint: g('Cari Siti. Kemudian baca nama tempat di bawahnya.', 'Find Siti. Then read the name of the place under her.'),
            why: g('Siti di kedai. Kata di memberitahu tempat Siti berada.', 'Siti is at the shop. The word di tells us where Siti is.') },
          { type: 'say', title: 'Di', fig: line(`Siti ${hl('di')} kedai.`),
            text: [g(`${term('Di')} memberitahu tempat. Di manakah Siti? Siti di kedai.`, 'Di tells us the place where someone or something is. Where is Siti? Siti is at the shop.'),
              g(`Di ialah ${term('kata sendi nama')}. Ia datang sebelum tempat.`, 'Di is a preposition. It comes before a place.')] },
          { type: 'widget', ask: g('Letakkan Ali di taman.', 'Put Ali at the park.'),
            widget: jalanDi('taman'),
            hint: g('Baca nama tempat di bawah setiap bangunan.', 'Read the name of the place under each building.'),
            why: g('“Ali di taman.” Taman ialah tempat Ali berada.', 'The park is the place where Ali is.') },
          { type: 'widget', ask: g('Tekan kata sendi nama dalam ayat ini.', 'Tap the preposition in this sentence.'),
            widget: { type: 'mark', text: 'Ayah membaca buku di bilik.', answers: [3], what: 'kata sendi nama',
              notes: { Ayah: g('Ayah ialah orang. Cari kata yang datang sebelum tempat.', 'Ayah is a person. Find the word that comes before the place.'),
                membaca: g('Membaca ialah perbuatan. Cari kata yang datang sebelum tempat.', 'Membaca is an action. Find the word that comes before the place.'),
                buku: g('Buku ialah benda. Cari kata yang datang sebelum tempat.', 'Buku is a thing. Find the word that comes before the place.'),
                bilik: g('Bilik ialah tempat. Cari kata yang datang sebelum tempat itu.', 'Bilik is the place. Find the word that comes just before it.') } },
            hint: g('Di manakah ayah membaca? Lihat kata sebelum tempat itu.', 'Where does Dad read? Look at the word before that place.'),
            why: g('Di ialah kata sendi nama. Di bilik memberitahu tempat ayah membaca.', 'Di is the preposition. Di bilik tells us where Dad reads.') },
          { type: 'sort', ask: g('Tempat atau bukan tempat?', 'A place, or not a place?'), bins: ['Tempat', 'Bukan tempat'],
            items: [['rumah', 0], ['makan', 1], ['kantin', 0], ['tidur', 1], ['taman', 0], ['bermain', 1]],
            hint: g('Bolehkah kita berada di situ?', 'Can we be there?'),
            why: g('Rumah, kantin dan taman ialah tempat. Makan, tidur dan bermain ialah perbuatan.', 'Rumah, kantin and taman are places. Makan, tidur and bermain are actions (doing words).') },
          { type: 'widget', fig: jalan([['Mira', 'sekolah', 'long']], 'Mira di sekolah.', null, ['rumah', 'sekolah', 'taman']),
            ask: g('Bina ayat tentang Mira.', 'Build a sentence about Mira.'),
            widget: { type: 'build', words: ['Mira', 'belajar', 'di', 'sekolah', '.'], extra: ['rumah'],
              hint: g('Mulakan dengan Mira. Kemudian, apa yang Mira lakukan dan di mana.', 'Start with Mira. Then what Mira does, and where.'),
              wrong: { rumah: g('Lihat gambar. Adakah Mira di rumah?', 'Look at the picture. Is Mira at home?') } },
            why: g('“Mira belajar di sekolah.” Di datang sebelum tempat.', 'Di comes before the place.') },
          { type: 'choice', fig: pic('sdn-dapur', 'Emak memasak di dapur. Ada periuk di atas dapur gas.'),
            text: g('Soalan: “Di manakah emak memasak?”', 'Question: “Where does Mum cook?”'),
            ask: g('Pilih jawapan yang betul.', 'Choose the right answer.'),
            options: ['Emak memasak di dapur.', 'Emak memasak dapur.', 'Emak di memasak dapur.'], answer: 0,
            wrong: { 1: g('Ayat ini tiada kata sendi nama. Apakah kata yang datang sebelum tempat?', 'This sentence has no preposition. Which word comes before a place?'),
              2: g('Di berada di tempat yang salah. Memasak bukan tempat.', 'Di is in the wrong spot. Memasak (cooking) is not a place.') },
            hint: g('Lihat kata sebelum dapur dalam setiap ayat.', 'Look at the word before dapur in each sentence.'),
            why: g('“Emak memasak di dapur.” Dapur ialah tempat, dan di datang sebelumnya.', 'Dapur (the kitchen) is the place, and di comes before it.') },
          { type: 'write', text: g('Sekarang tulis tentang diri kamu.', 'Now write about yourself.'),
            ask: g('Di manakah kamu suka bermain? Lengkapkan ayat ini.', 'Where do you like to play? Finish this sentence.'),
            starter: 'Saya suka bermain', need: ['di'], min: 2,
            short: g('Tulis di, kemudian nama tempat.', 'Write di, then the name of a place.'),
            example: 'di taman bersama kawan saya.',
            hint: g('Fikirkan tempat kamu suka bermain.', 'Think of a place where you like to play.'),
            why: g('Di datang sebelum tempat: di taman, di rumah, di padang.', 'Di comes before the place.') },
        ],
        takeaways: [
          g('Di memberitahu tempat seseorang atau sesuatu berada.', 'Di tells where someone or something is.'),
          g('Di datang sebelum tempat: di rumah, di sekolah.', 'Di comes before the place.'),
          g('Di ialah kata sendi nama.', 'Di is a preposition.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah tugas kata di?', 'In your own words: what job does the word di do?'),
          ref: g('Di memberitahu tempat seseorang atau sesuatu berada. Di datang sebelum tempat, seperti di rumah.', 'Di tells where someone or something is. It comes before the place, like di rumah.') },
      },
      /* ---------------- 2. positions ---------------- */
      {
        id: 'kedudukan', title: 'Di atas, di bawah, di dalam', mins: 5,
        goal: g('Gunakan di atas, di bawah, di dalam, di sebelah, di depan dan di belakang.', 'Say exactly where something is: on, under, inside, next to, in front of and behind.'),
        screens: [
          { type: 'choice', fig: letakPic('meja', 'atas', 'Seekor kucing duduk di atas meja. Ada sebuah kotak di lantai.'),
            ask: g('Di manakah kucing itu?', 'Where is the cat?'),
            options: ['di atas meja', 'di bawah meja', 'di sebelah meja'], answer: 0,
            wrong: { 1: g('Di bawah meja bermaksud meja itu ada di atas kucing. Adakah begitu?', 'Under the table means the table is over the cat. Is it?'),
              2: g('Di sebelah meja bermaksud di tepi meja. Adakah kucing itu di tepi meja?', 'Next to the table means at its side. Is the cat at the side of the table?') },
            hint: g('Adakah kucing itu menyentuh bahagian atas meja?', 'Is the cat touching the top of the table?'),
            why: g('Kucing itu di atas meja. Ia duduk di bahagian atas meja.', 'The cat is on the table. It sits on the top of the table.') },
          { type: 'say', title: 'Atas, bawah, dalam', fig: pic('sdn-tiga', 'Tiga gambar: kucing di atas meja, kucing di bawah meja, dan kucing di dalam kotak.'),
            text: g(`Di atas, di bawah dan di dalam memberitahu ${term('kedudukan')} sesuatu.`, 'Di atas (on), di bawah (under) and di dalam (inside) tell us the position of something.') },
          { type: 'widget', ask: g('Letakkan kucing di bawah meja.', 'Put the cat under the table.'),
            widget: letak('meja', 'bawah'),
            hint: g('Selepas kamu tekan, baca ayat di bawah gambar.', 'After you tap, read the sentence under the picture.'),
            why: g('“Kucing itu di bawah meja.” Meja ada di atasnya.', 'The table is over it.') },
          { type: 'choice', fig: letakPic('meja', 'dalam', 'Seekor kucing di dalam kotak. Kita nampak kepalanya sahaja.'),
            ask: g('Di manakah kucing itu sekarang?', 'Where is the cat now?'),
            options: ['di dalam kotak', 'di atas kotak', 'di bawah kotak'], answer: 0,
            wrong: { 1: g('Di atas bermaksud di bahagian atas kotak. Lihat: badan kucing tersembunyi.', 'On the box means on its top. Look: the cat’s body is hidden.'),
              2: g('Di bawah bermaksud kotak itu ada di atas kucing. Adakah begitu?', 'Under the box means the box is over the cat. Is it?') },
            hint: g('Bahagian badan kucing yang manakah kamu nampak?', 'Which part of the cat can you see?'),
            why: g('Kucing itu di dalam kotak. Kita nampak kepalanya sahaja.', 'The cat is in the box. We can only see its head.') },
          { type: 'say', title: 'Depan, belakang, sebelah', fig: pic('sdn-tiga2', 'Tiga gambar: kucing di depan kotak, kucing di belakang kotak, dan kucing di sebelah kotak.'),
            text: g('Di depan, di belakang dan di sebelah juga memberitahu kedudukan.', 'Di depan (in front of), di belakang (behind) and di sebelah (next to) tell the position too.') },
          { type: 'widget', ask: g('Letakkan kucing di belakang kotak.', 'Put the cat behind the box.'),
            widget: letak('kotak', 'belakang'),
            hint: g('Di belakang kotak, kotak itu menutup badan kucing.', 'Behind the box, the box hides the cat’s body.'),
            why: g('“Kucing itu di belakang kotak.” Kotak menutup badannya.', 'The box hides its body.') },
          { type: 'choice', fig: letakPic('kotak', 'kanan', 'Seekor kucing duduk di tepi sebuah kotak.'),
            ask: g('Di manakah kucing itu?', 'Where is the cat?'),
            options: ['di sebelah kotak', 'di depan kotak', 'di belakang kotak'], answer: 0,
            wrong: { 1: g('Jika kucing di depan kotak, kucing itu menutup sebahagian kotak. Adakah begitu?', 'If the cat were in front of the box, it would cover part of the box. Does it?'),
              2: g('Jika kucing di belakang kotak, kotak menutup badan kucing. Adakah begitu?', 'If the cat were behind the box, the box would hide its body. Does it?') },
            hint: g('Adakah kotak menutup kucing, atau kucing menutup kotak?', 'Does the box hide the cat, or does the cat hide the box?'),
            why: g('Kucing itu di sebelah kotak. Ia duduk di tepi kotak.', 'The cat is next to the box. It sits at the side of the box.') },
          { type: 'fill', fig: BILIK, ask: g('Lihat gambar. Isi tempat kosong.', 'Look at the picture. Fill in the gaps.'),
            template: 'Buku {0} meja. Bola {1} meja. Kucing {2} kotak.',
            bank: ['di atas', 'di bawah', 'di dalam', 'di sebelah'], answers: ['di atas', 'di bawah', 'di dalam'],
            wrong: { 'di atas': g('Di atas bermaksud di bahagian atas sesuatu. Lihat setiap benda sekali lagi.', 'Di atas means on top of something. Look at each thing again.'),
              'di bawah': g('Di bawah bermaksud ada sesuatu di atasnya. Lihat setiap benda sekali lagi.', 'Di bawah means something is over it. Look at each thing again.'),
              'di dalam': g('Di dalam bermaksud masuk ke dalam sesuatu. Lihat setiap benda sekali lagi.', 'Di dalam means inside something. Look at each thing again.'),
              'di sebelah': g('Di sebelah bermaksud di tepi sesuatu. Adakah benda itu di tepi meja atau kotak?', 'Di sebelah means at the side of something. Is it at the side of the table or the box?') },
            hint: g('Lihat setiap benda dalam gambar: buku, bola dan kucing.', 'Look at each thing in the picture: the book, the ball and the cat.'),
            why: g('Buku di atas meja. Bola di bawah meja. Kucing di dalam kotak.', 'The book is on the table. The ball is under the table. The cat is in the box.') },
          { type: 'widget', fig: pic('sdn-sebelah', 'Siti dan Ali berdiri bersebelahan di taman.'),
            ask: g('Bina ayat tentang Siti.', 'Build a sentence about Siti.'),
            widget: { type: 'build', words: ['Siti', 'berdiri', 'di', 'sebelah', 'Ali', '.'], extra: ['belakang'],
              hint: g('Mulakan dengan Siti. Kemudian, apa yang Siti lakukan dan di mana.', 'Start with Siti. Then what Siti does, and where.'),
              wrong: { belakang: g('Jika Siti di belakang Ali, Ali akan menutup badan Siti. Lihat gambar.', 'If Siti were behind Ali, Ali would hide part of her. Look at the picture.') } },
            why: g('“Siti berdiri di sebelah Ali.” Siti berada di tepi Ali.', 'Siti is at Ali’s side.') },
        ],
        takeaways: [
          g('Di atas, di bawah dan di dalam memberitahu kedudukan.', 'Di atas, di bawah and di dalam tell the position: on, under, inside.'),
          g('Di depan, di belakang dan di sebelah juga memberitahu kedudukan.', 'Di depan, di belakang and di sebelah tell it too: in front of, behind, next to.'),
          g('Lihat gambar dengan teliti sebelum memilih.', 'Look closely at the picture before you choose.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara di atas meja dengan di bawah meja?', 'In your own words: what is the difference between di atas meja and di bawah meja?'),
          ref: g('Di atas meja bermaksud di bahagian atas meja. Di bawah meja bermaksud meja itu ada di atasnya.', 'On the table means on its top. Under the table means the table is over it.') },
      },
      /* ---------------- 3. ke and dari ---------------- */
      {
        id: 'kedari', title: 'Ke dan dari', mins: 5,
        goal: g('Gunakan ke untuk arah tempat kita pergi, dan dari untuk tempat kita bermula.', 'Use ke for the place we go to, and dari for the place we start from.'),
        screens: [
          { type: 'choice', fig: pic('sdn-ke', 'Ali berjalan. Anak panah menunjuk dari rumah ke sekolah.'),
            ask: g('Lihat anak panah. Ayat manakah yang betul?', 'Look at the arrow. Which sentence is right?'),
            options: ['Ali pergi ke sekolah.', 'Ali pulang ke rumah.'], answer: 0,
            wrong: { 1: g('Lihat hujung anak panah. Adakah ia menunjuk ke rumah?', 'Look at the tip of the arrow. Does it point to the house?') },
            hint: g('Ke arah manakah anak panah itu menunjuk?', 'Which way does the arrow point?'),
            why: g('Ali pergi ke sekolah. Anak panah menunjuk ke sekolah.', 'Ali is going to school. The arrow points to the school.') },
          { type: 'say', title: 'Ke', fig: line(`Ali pergi ${hl('ke')} sekolah.`),
            text: g(`${term('Ke')} menunjukkan arah. Kita bergerak ke tempat itu: pergi ke sekolah, pulang ke rumah.`, 'Ke shows direction. We move towards that place: go to school, go home.') },
          { type: 'widget', ask: g('Ali pergi ke kedai. Bawa Ali ke sana.', 'Ali is going to the shop. Take him there.'),
            widget: jalanKe('rumah', 'kedai'),
            hint: g('Baca nama tempat di bawah setiap bangunan.', 'Read the name of the place under each building.'),
            why: g('“Ali pergi ke kedai.” Ali bergerak ke arah kedai.', 'Ali moves towards the shop.') },
          { type: 'choice', fig: pic('sdn-dari', 'Siti membawa beg berisi roti. Anak panah menunjuk dari kedai ke rumah.'),
            text: g('Siti sudah membeli roti.', 'Siti has bought some bread.'),
            ask: g('Lihat anak panah. Ayat manakah yang betul?', 'Look at the arrow. Which sentence is right?'),
            options: ['Siti pulang dari kedai.', 'Siti pergi ke kedai.'], answer: 0,
            wrong: { 1: g('Siti sudah membeli roti. Adakah anak panah menunjuk ke kedai?', 'Siti has already bought the bread. Does the arrow point to the shop?') },
            hint: g('Di manakah anak panah itu bermula?', 'Where does the arrow start?'),
            why: g('Anak panah bermula di kedai. Jadi Siti pulang dari kedai.', 'The arrow starts at the shop. So Siti is coming home from the shop.') },
          { type: 'say', title: 'Dari', fig: pic('sdn-darike', 'Ali berjalan dari rumah ke sekolah.'),
            text: g(`${term('Dari')} menunjukkan tempat kita bermula. Ali pergi dari rumah ke sekolah.`, 'Dari shows the place where we start. Ali goes from home to school.') },
          { type: 'widget', ask: g('Siti pulang dari taman. Tekan tempat Siti bermula.', 'Siti comes home from the park. Tap the place where Siti started.'),
            widget: jalanDari('rumah', 'taman', { who: 'Siti', hair: 'long' }),
            hint: g('Dari menunjukkan tempat kita bermula. Baca kata selepas dari.', 'Dari shows the place where we start. Read the word after dari.'),
            why: g('“Siti pulang dari taman.” Siti bermula di taman.', 'Siti started at the park.') },
          { type: 'sort', ask: g('Di atau ke?', 'Di or ke?'), bins: ['di', 'ke'],
            items: [['tidur … bilik', 0], ['pergi … pasar', 1], ['makan … kantin', 0], ['pulang … rumah', 1], ['belajar … kelas', 0], ['naik bas … sekolah', 1]],
            hint: g('Berada di tempat itu, atau bergerak ke tempat itu?', 'Staying at the place, or moving towards it?'),
            why: g('Kita tidur, makan dan belajar di tempat itu. Kita pergi, pulang dan naik bas ke tempat itu.', 'Sleeping, eating and learning happen at a place: di. Going, coming home and taking a bus move towards a place: ke.') },
          { type: 'fill', ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Pada waktu pagi, ayah pergi {0} pejabat. Pada waktu petang, ayah pulang {1} pejabat.',
            bank: ['ke', 'dari', 'di'], answers: ['ke', 'dari'],
            wrong: { dari: g('Dari menunjukkan tempat kita bermula. Pada waktu pagi, adakah ayah bermula di pejabat?', 'Dari shows where we start. In the morning, does Dad start at the office?'),
              ke: g('Ke menunjukkan arah. Pada waktu petang, adakah ayah bergerak ke arah pejabat?', 'Ke shows direction. In the afternoon, is Dad moving towards the office?'),
              di: g('Di untuk tempat kita berada. Ayah sedang bergerak: pergi dan pulang.', 'Di is for where we are. Dad is moving: going and coming back.') },
            hint: g('Pada waktu petang, di manakah ayah bermula?', 'In the afternoon, where does Dad start from?'),
            why: g('Pagi: ayah pergi ke pejabat. Petang: ayah pulang dari pejabat.', 'In the morning Dad goes to the office. In the afternoon he comes home from the office.') },
          { type: 'widget', fig: pic('sdn-bas', 'Sebuah bas. Anak panah menunjuk dari sekolah ke pantai.'),
            text: g('Rombongan sekolah.', 'A school trip.'),
            ask: g('Bina ayat tentang gambar.', 'Build a sentence about the picture.'),
            widget: { type: 'build', words: ['Bas', 'itu', 'pergi', 'dari', 'sekolah', 'ke', 'pantai', '.'],
              alts: [['Bas', 'itu', 'pergi', 'ke', 'pantai', 'dari', 'sekolah', '.']], extra: ['di'],
              hint: g('Lihat anak panah. Di manakah bas itu bermula, dan ke manakah ia pergi?', 'Look at the arrow. Where does the bus start, and where does it go?'),
              wrong: { di: g('Di untuk tempat kita berada. Bas itu sedang bergerak.', 'Di is for where we are. The bus is moving.') } },
            why: g('“Bas itu pergi dari sekolah ke pantai.” Bas bermula di sekolah dan bergerak ke pantai.', 'The bus starts at the school and moves to the beach.') },
        ],
        takeaways: [
          g('Ke menunjukkan arah tempat kita pergi: ke sekolah.', 'Ke shows the place we go to: to school.'),
          g('Dari menunjukkan tempat kita bermula: dari kedai.', 'Dari shows the place we start from: from the shop.'),
          g('Berada di tempat itu: di. Bergerak ke tempat itu: ke.', 'Being at a place: di. Moving towards it: ke.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara ke dengan dari?', 'In your own words: what is the difference between ke and dari?'),
          ref: g('Ke menunjukkan tempat kita pergi. Dari menunjukkan tempat kita bermula.', 'Ke shows the place we go to. Dari shows the place we start from.') },
      },
      /* ---------------- 4. writing ---------------- */
      {
        id: 'tulis', title: 'Menulis dengan betul', mins: 5,
        goal: g('Tulis di dan ke terpisah sebelum tempat, dan bina ayat yang betul.', 'Write di and ke apart from the place, and build correct sentences.'),
        screens: [
          { type: 'choice', fig: jalan([['Adik', 'taman', 'long']], 'Adik di taman.', null, ['rumah', 'kedai', 'taman']),
            text: g('Amin menulis tentang gambar ini.', 'Amin writes about this picture.'),
            ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
            options: ['Adik bermain di taman.', 'Adik bermain ditaman.'], answer: 0,
            wrong: { 1: g('Di dan taman bersambung dalam ayat ini. Bandingkan dengan ayat yang satu lagi.', 'Di and taman are joined in this sentence. Compare it with the other one.') },
            hint: g('Lihat kata di dalam setiap ayat.', 'Look at the word di in each sentence.'),
            why: g('Di taman. Taman ialah tempat, jadi di ditulis terpisah.', 'Taman is a place, so di is written apart from it.') },
          { type: 'say', title: 'Tulis terpisah', fig: box(`<div class="sx-line">${hl('di')} taman</div><div class="sx-line">${hl('ke')} sekolah</div>`),
            text: g(`Di dan ke sebelum tempat ditulis ${term('terpisah')}: di taman, ke sekolah, di atas meja.`, 'Di and ke before a place are written apart, with a space: di taman, ke sekolah, di atas meja.') },
          { type: 'widget', ask: g('Betulkan ejaan. Tekan perkataan yang perlu dipisahkan.', 'Fix the spelling. Tap the words that need to be split.'),
            widget: { type: 'sdn-eja', text: 'Saya pergi kekedai. Adik menunggu dirumah.', split: ['kekedai', 'dirumah'],
              wrong: { kekedai: g('Kedai ialah tempat. Bagaimanakah kita menulis ke sebelum tempat?', 'Kedai is a place. How do we write ke before a place?'),
                dirumah: g('Rumah ialah tempat. Bagaimanakah kita menulis di sebelum tempat?', 'Rumah is a place. How do we write di before a place?') } },
            why: g('“Saya pergi ke kedai. Adik menunggu di rumah.” Kedai dan rumah ialah tempat.', 'Kedai and rumah are places, so ke and di are written apart.') },
          { type: 'choice', fig: line(`Kek itu ${hl('dimakan')} ${hl('di')} rumah.`),
            text: g('Lihat ayat ini. Ada dua di.', 'Look at this sentence. It has two di.'),
            ask: g('Mengapakah dimakan ditulis bersambung?', 'Why is dimakan written as one word?'),
            options: ['Makan bukan tempat.', 'Semua di ditulis bersambung.', 'Dimakan ialah perkataan yang pendek.'], answer: 0,
            wrong: { 1: g('Lihat di rumah dalam ayat yang sama. Adakah di itu bersambung?', 'Look at di rumah in the same sentence. Is that di joined?'),
              2: g('Panjang atau pendek tidak penting. Lihat kata selepas di.', 'Long or short does not matter. Look at the word after di.') },
            hint: g('Lihat kata selepas setiap di. Yang manakah tempat?', 'Look at the word after each di. Which one is a place?'),
            why: g('Makan bukan tempat. Jadi di bersambung dengan makan: dimakan.', 'Makan (eat) is not a place. So di joins onto it: dimakan.') },
          { type: 'say', title: 'Terpisah atau bersambung',
            fig: grid([['di rumah', 'Rumah ialah tempat. Tulis terpisah.'], ['dimakan', 'Makan bukan tempat. Tulis bersambung.']]),
            text: g(`Selepas di ada tempat: tulis terpisah. Selepas di ada perbuatan: tulis ${term('bersambung')}.`, 'A place after di: write it apart. An action after di: write it joined.') },
          { type: 'sort', ask: g('Di ditulis terpisah atau bersambung?', 'Is di written apart or joined?'), bins: ['Terpisah', 'Bersambung'],
            items: [['di + rumah', 0], ['di + makan', 1], ['di + atas', 0], ['di + baca', 1], ['di + kelas', 0], ['di + tulis', 1]],
            hint: g('Selepas di, adakah tempat atau perbuatan?', 'After di, is it a place or an action?'),
            why: g('Rumah, atas dan kelas memberitahu tempat, jadi terpisah. Makan, baca dan tulis ialah perbuatan, jadi bersambung.', 'Rumah, atas and kelas tell a place, so apart. Makan, baca and tulis are actions, so joined.') },
          { type: 'widget', ask: g('Betulkan ejaan. Ada satu perkataan yang sudah betul.', 'Fix the spelling. One word is already right.'),
            widget: { type: 'sdn-eja', text: 'Nasi itu dimasak didapur.', split: ['didapur'], join: ['dimasak'],
              wrong: { dimasak: g('Masak ialah perbuatan, bukan tempat. Adakah di perlu dipisahkan?', 'Masak (cook) is an action, not a place. Does di need to be split?'),
                didapur: g('Dapur ialah tempat. Bagaimanakah kita menulis di sebelum tempat?', 'Dapur (kitchen) is a place. How do we write di before a place?') } },
            why: g('“Nasi itu dimasak di dapur.” Dapur ialah tempat, tetapi masak ialah perbuatan.', 'Dapur is a place, but masak is an action.') },
          { type: 'widget', fig: BILIK, ask: g('Bina ayat tentang kucing dalam gambar.', 'Build a sentence about the cat in the picture.'),
            widget: { type: 'build', words: ['Kucing', 'itu', 'di', 'dalam', 'kotak', '.'], extra: ['didalam'],
              hint: g('Mulakan dengan kucing itu. Kemudian, di mana kucing itu.', 'Start with the cat. Then where it is.'),
              wrong: { didalam: g('Dalam memberitahu kedudukan. Bagaimanakah kita menulis di sebelum kedudukan?', 'Dalam tells a position. How do we write di before a position?') } },
            why: g('“Kucing itu di dalam kotak.” Di dan dalam ditulis terpisah.', 'Di and dalam are written apart.') },
          { type: 'write', fig: BILIK, ask: g('Tulis satu ayat tentang bola atau buku dalam gambar.', 'Write one sentence about the ball or the book in the picture.'),
            need: ['di', ['atas', 'bawah']], min: 3,
            short: g('Tambahkan perkataan lagi. Di manakah bola atau buku itu?', 'Add more words. Where is the ball or the book?'),
            example: 'Bola itu di bawah meja.',
            hint: g('Lihat bola dan buku. Di manakah setiap satu?', 'Look at the ball and the book. Where is each one?'),
            why: g('Di atas dan di bawah ditulis terpisah, kerana atas dan bawah memberitahu kedudukan.', 'Di atas and di bawah are written apart, because atas and bawah tell a position.') },
        ],
        takeaways: [
          g('Di dan ke sebelum tempat ditulis terpisah: di rumah, ke sekolah.', 'Di and ke before a place are written apart.'),
          g('Di atas, di bawah dan di dalam juga ditulis terpisah.', 'Di atas, di bawah and di dalam are written apart too.'),
          g('Di sebelum perbuatan ditulis bersambung: dimakan.', 'Di before an action is joined: dimakan.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: mengapa kita menulis di rumah terpisah, tetapi dimakan bersambung?', 'In your own words: why do we write di rumah apart, but dimakan joined?'),
          ref: g('Rumah ialah tempat, jadi di ditulis terpisah. Makan bukan tempat, jadi di ditulis bersambung.', 'Rumah is a place, so di is written apart. Makan is not a place, so di is joined.') },
      },
    ],
    keyIdeas: [
      { id: 'di', text: g('<b>Di</b> memberitahu tempat seseorang atau sesuatu berada: di rumah, di sekolah.', 'Di tells where someone or something is: at home, at school.'),
        say: g('Bilakah kita menggunakan di?', 'When do we use di?'), fig: STREET1 },
      { id: 'kedudukan', text: g('<b>Di atas, di bawah, di dalam, di sebelah, di depan</b> dan <b>di belakang</b> memberitahu kedudukan yang tepat.', 'On, under, inside, next to, in front of and behind tell the exact position.'),
        say: g('Apakah perbezaan antara di atas dengan di bawah?', 'What is the difference between di atas and di bawah?'), fig: pic('sdn-tiga', 'Tiga gambar: kucing di atas meja, kucing di bawah meja, dan kucing di dalam kotak.') },
      { id: 'ke', text: g('<b>Ke</b> menunjukkan arah tempat kita pergi: pergi ke sekolah, pulang ke rumah.', 'Ke shows the place we go to.'),
        say: g('Bilakah kita menggunakan ke?', 'When do we use ke?') },
      { id: 'dari', text: g('<b>Dari</b> menunjukkan tempat kita bermula: pulang dari kedai.', 'Dari shows the place we start from.'),
        say: g('Apakah perbezaan antara dari dengan ke?', 'What is the difference between dari and ke?'), fig: pic('sdn-darike', 'Ali berjalan dari rumah ke sekolah.') },
      { id: 'dike', text: g('Berada di tempat itu: <b>di</b>. Bergerak ke tempat itu: <b>ke</b>. Tidur di bilik, pergi ke pasar.', 'Being at a place: di. Moving towards it: ke.'),
        say: g('Mengapa kita berkata tidur di bilik, tetapi pergi ke pasar?', 'Why do we say tidur di bilik, but pergi ke pasar?') },
      { id: 'eja', text: g('Di dan ke sebelum tempat ditulis <b>terpisah</b>: di rumah, ke sekolah. Dimakan ditulis bersambung, kerana makan bukan tempat.', 'Di and ke before a place are written apart. Dimakan is joined, because makan is not a place.'),
        say: g('Mengapa kita menulis di rumah terpisah, tetapi dimakan bersambung?', 'Why do we write di rumah apart, but dimakan joined?') },
    ],
    glossary: [
      { term: 'kata sendi nama', def: g('Kata yang datang sebelum tempat, seperti di, ke dan dari.', 'A preposition: a little word that comes before a place, like di, ke and dari.') },
      { term: 'di', def: g('Untuk tempat seseorang atau sesuatu berada: di rumah.', 'At, in or on: where someone or something is.') },
      { term: 'ke', def: g('Untuk arah tempat kita pergi: ke sekolah.', 'To: the place we go to.') },
      { term: 'dari', def: g('Untuk tempat kita bermula: dari kedai.', 'From: the place we start from.') },
      { term: 'kedudukan', def: g('Tempat sesuatu benda: di atas, di bawah, di dalam, di sebelah, di depan, di belakang.', 'Position: where a thing is.') },
      { term: 'terpisah', def: g('Ditulis dengan ruang di antaranya: di rumah.', 'Written apart, with a space between.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'di', fig: jalan([['Amin', 'taman']], 'Amin di taman.', null, ['sekolah', 'kedai', 'taman']),
        ask: g('Di manakah Amin?', 'Where is Amin?'),
        options: ['di taman', 'di sekolah', 'di kedai'], answer: 0, cols: true,
        why: g('Amin di taman.', 'Amin is at the park.') },
      { type: 'choice', lesson: 'di', text: g('Soalan: “Di manakah adik tidur?”', 'Question: “Where does my little brother or sister sleep?”'),
        ask: g('Pilih jawapan yang betul.', 'Choose the right answer.'),
        options: ['Adik tidur di bilik.', 'Adik tidur bilik.', 'Adik di tidur bilik.'], answer: 0,
        why: g('Di datang sebelum tempat: di bilik.', 'Di comes before the place.') },
      { type: 'widget', lesson: 'kedudukan', ask: g('Letakkan kucing di atas meja.', 'Put the cat on the table.'),
        widget: letak('meja', 'atas'),
        why: g('Kucing itu di atas meja. Ia duduk di bahagian atas meja.', 'The cat sits on the top of the table.') },
      { type: 'choice', lesson: 'kedudukan', fig: letakPic('kotak', 'belakang', 'Seekor kucing. Kita nampak kepalanya sahaja di atas kotak.'),
        ask: g('Di manakah kucing itu?', 'Where is the cat?'),
        options: ['di belakang kotak', 'di depan kotak', 'di sebelah kotak'], answer: 0,
        why: g('Kucing itu di belakang kotak. Kotak menutup badannya.', 'The box hides its body.') },
      { type: 'fill', lesson: 'kedari', ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: 'Abang pergi {0} padang untuk bermain bola.', bank: ['ke', 'di', 'dari'], answers: ['ke'],
        why: g('Abang bergerak ke arah padang, jadi kita menggunakan ke.', 'Abang is moving towards the field, so we use ke.') },
      { type: 'choice', lesson: 'kedari', fig: jalan([['Mira', 'rumah', 'long']], 'Mira di rumah. Anak panah menunjuk dari sekolah ke rumah.', ['sekolah', 'rumah'], ['rumah', 'taman', 'sekolah']),
        ask: g('Lihat anak panah. “Mira pulang … sekolah.” Kata manakah yang betul?', 'Look at the arrow. “Mira comes home … school.” Which word is right?'),
        options: ['dari', 'ke', 'di'], answer: 0, cols: true,
        why: g('Anak panah bermula di sekolah. Mira pulang dari sekolah.', 'The arrow starts at the school. Mira comes home from school.') },
      { type: 'choice', lesson: 'tulis', ask: g('Ayat manakah yang ditulis dengan betul?', 'Which sentence is written correctly?'),
        options: ['Ayah pergi ke pasar.', 'Ayah pergi kepasar.', 'Ayah pergi di pasar.'], answer: 0,
        why: g('Ayah bergerak ke pasar, jadi ke. Pasar ialah tempat, jadi ke ditulis terpisah.', 'Dad is moving towards the market, so ke. Pasar is a place, so ke is written apart.') },
      { type: 'sort', lesson: 'tulis', ask: g('Di ditulis terpisah atau bersambung?', 'Is di written apart or joined?'), bins: ['Terpisah', 'Bersambung'],
        items: [['di + sekolah', 0], ['di + minum', 1], ['di + bawah', 0], ['di + beli', 1]],
        why: g('Sekolah dan bawah memberitahu tempat, jadi terpisah. Minum dan beli ialah perbuatan, jadi bersambung.', 'Sekolah and bawah tell a place, so apart. Minum and beli are actions, so joined.') },
    ],
    explain: [
      { q: g('Amin menulis: “Saya pergi di sekolah.” Apakah yang salah? Mengapa?', 'Amin wrote: “Saya pergi di sekolah.” What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Amin patut menulis ke, bukan di.', 'Amin should write ke, not di.'),
          g('Pergi bermaksud Amin bergerak ke arah sekolah.', 'Pergi means Amin is moving towards the school.'),
          g('Di untuk tempat kita berada. Ke untuk arah tempat kita pergi.', 'Di is for where we are. Ke is for the place we go to.')],
        model: g('Amin patut menulis, “Saya pergi ke sekolah.” Pergi bermaksud Amin bergerak ke arah sekolah. Kita menggunakan ke untuk arah tempat kita pergi, dan di untuk tempat kita berada.',
          'Amin should write, “Saya pergi ke sekolah.” Pergi means he is moving towards the school. We use ke for the place we go to, and di for where we are.') },
      { q: g('Siti menulis “dirumah” sebagai satu perkataan. “Dimakan” juga satu perkataan. Mengapakah “dirumah” salah?', 'Siti wrote “dirumah” as one word. “Dimakan” is one word too. Why is “dirumah” wrong? You may answer in Malay or English.'),
        points: [g('Rumah ialah tempat, jadi di ditulis terpisah: di rumah.', 'Rumah is a place, so di is written apart: di rumah.'),
          g('Makan bukan tempat. Makan ialah perbuatan, jadi di ditulis bersambung: dimakan.', 'Makan is not a place. It is an action, so di is joined: dimakan.')],
        model: g('Siti patut menulis “di rumah”. Rumah ialah tempat, jadi di ditulis terpisah. Dimakan ditulis bersambung kerana makan ialah perbuatan, bukan tempat.',
          'Siti should write “di rumah”. Rumah is a place, so di is written apart. Dimakan is joined because makan is an action, not a place.') },
    ],
    simulate: [
      { title: 'Ali berjalan',
        intro: g('Tekan satu tempat untuk meletakkan Ali. Kemudian tekan tempat lain. Baca ayat di bawah gambar.', 'Tap a place to put Ali there. Then tap another place. Read the sentence under the picture.'),
        widget: { type: 'sdn-jalan', places: ['rumah', 'sekolah', 'pasar', 'taman'] },
        prompts: [g('Letakkan Ali di sekolah.', 'Put Ali at the school.'),
          g('Bawa Ali dari sekolah ke pasar.', 'Take Ali from the school to the market.'),
          g('Bawa Ali pulang ke rumah. Baca kata selepas dari.', 'Take Ali home. Read the word after dari.')] },
      { title: 'Kucing yang suka bermain',
        intro: g('Tekan satu bulatan untuk memindahkan kucing. Baca di manakah kucing itu sekarang.', 'Tap a ring to move the cat. Read where the cat is now.'),
        widget: { type: 'sdn-letak', layout: 'meja' },
        prompts: [g('Letakkan kucing di bawah meja.', 'Put the cat under the table.'),
          g('Kemudian letakkan kucing di dalam kotak, dan di atas meja.', 'Then put it in the box, and on the table.'),
          g('Bulatan manakah yang di sebelah meja?', 'Which ring is next to the table?')] },
      { title: 'Di, ke atau dari?',
        intro: g('Lihat, baca dan pilih. Kemudian betulkan ejaan.', 'Look, read and choose. Then fix the spelling.'),
        screens: [
          { type: 'fill', ask: g('Isi tempat kosong.', 'Fill in the gap.'),
            template: 'Kami bermain pasir {0} pantai.', bank: ['di', 'ke', 'dari'], answers: ['di'],
            wrong: { ke: g('Ke untuk bergerak ke arah sesuatu tempat. Adakah kami sedang bergerak?', 'Ke is for moving towards a place. Are we moving?'),
              dari: g('Dari untuk tempat kita bermula. Adakah kami sedang bergerak?', 'Dari is for where we start. Are we moving?') },
            hint: g('Adakah kami sedang bergerak, atau sudah sampai?', 'Are we moving, or are we already there?'),
            why: g('“Kami bermain pasir di pantai.” Kami berada di pantai.', 'We are at the beach.') },
          { type: 'choice', fig: jalan([['Amin', 'rumah']], 'Amin di rumah. Anak panah menunjuk dari taman ke rumah.', ['taman', 'rumah'], ['rumah', 'sekolah', 'taman']),
            ask: g('Lihat anak panah. “Amin pulang … taman.” Kata manakah yang betul?', 'Look at the arrow. “Amin comes home … the park.” Which word is right?'),
            options: ['dari', 'ke', 'di'], answer: 0, cols: true,
            wrong: { 1: g('Ke menunjukkan tempat kita pergi. Adakah Amin pergi ke taman?', 'Ke shows where we go. Is Amin going to the park?'),
              2: g('Di untuk tempat kita berada. Amin sedang bergerak.', 'Di is for where we are. Amin is moving.') },
            hint: g('Di manakah anak panah itu bermula?', 'Where does the arrow start?'),
            why: g('Anak panah bermula di taman. Amin pulang dari taman.', 'The arrow starts at the park. Amin comes home from the park.') },
          { type: 'widget', ask: g('Letakkan kucing di depan kotak.', 'Put the cat in front of the box.'),
            widget: letak('kotak', 'depan'),
            hint: g('Di depan kotak, kita nampak seluruh badan kucing.', 'In front of the box, we can see all of the cat.'),
            why: g('“Kucing itu di depan kotak.” Kucing lebih dekat dengan kita.', 'The cat is nearer to us.') },
          { type: 'widget', ask: g('Betulkan ejaan.', 'Fix the spelling.'),
            widget: { type: 'sdn-eja', text: 'Adik bersembunyi dibawah meja.', split: ['dibawah'],
              wrong: { dibawah: g('Bawah memberitahu kedudukan. Bagaimanakah kita menulis di sebelum kedudukan?', 'Bawah tells a position. How do we write di before a position?') } },
            hint: g('Cari perkataan yang bermula dengan di.', 'Find the word that starts with di.'),
            why: g('“Adik bersembunyi di bawah meja.” Di dan bawah ditulis terpisah.', 'Di and bawah are written apart.') },
          { type: 'widget', text: g('Emak sudah membeli sayur. Sekarang emak pulang.', 'Mum has bought vegetables. Now she is going home.'),
            ask: g('Bina ayat tentang emak.', 'Build a sentence about Mum.'),
            widget: { type: 'build', words: ['Emak', 'pulang', 'dari', 'pasar', '.'], extra: ['ke'],
              hint: g('Mulakan dengan emak. Kemudian, tempat emak bermula.', 'Start with Mum. Then the place she started from.'),
              wrong: { ke: g('Emak sudah di pasar tadi. Sekarang emak meninggalkan pasar.', 'Mum was at the market. Now she is leaving it.') } },
            why: g('“Emak pulang dari pasar.” Emak bermula di pasar.', 'Mum started at the market.') },
        ] },
    ],
  });
})();
