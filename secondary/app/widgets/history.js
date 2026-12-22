/* =========================================================
   Secondary Studio: interactives for History (Lower Secondary)
   timeline  a line of years: events shown as numbered marks with
             a list below; or a task: put cards in order by their
             clues (the years appear once the order is right), or
             place one event's year on the line by reading its scale
   source    a source as a historian meets it: what kind it is, who
             made it and when, its words or a drawing of the object,
             and where it is published; in free play, a lens asks of
             it its origin, nature, purpose and content
   monsoon   a simplified map of the seas from India to China, with
             the winds of each month around the Strait of Melaka;
             or a task: choose the months for a voyage to Temasek
             and home again, from China or from south India
   ports     a closer map of the Strait of Melaka, era by era from
             about 1350 to about 1750, with the ports the sources
             name and how busy each was (main, busy, small: a summary,
             not a count), and late 1818, with who held each port
             (British, Dutch or no European post); tap a port to read
             what the sources say, or, as a task, find the port asked for
   Each follows the contract in AUTHORING.md. Class prefix: hs-
   Sources and the facts behind every label are cited in the topic
   file that uses them (topics/h-temasek.js).
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const MINUS = '−';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const ORD = (n) => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

  S.css('history', `
.hs-svg{width:100%;max-width:560px;height:auto;display:block;overflow:visible;touch-action:none}
.hs-svg:focus-visible{outline:2px solid var(--subj);outline-offset:4px;border-radius:6px}
.hs-svg .ax{stroke:var(--ink2);stroke-width:1.6}
.hs-svg .tk{stroke:var(--ink3);stroke-width:1.1}
.hs-svg .yr{font:500 12px var(--mono);fill:var(--ink2);text-anchor:middle}
.hs-svg .cb{fill:var(--subj);opacity:.10}
.hs-svg .cl{font:500 12px var(--text);fill:var(--ink2);text-anchor:middle}
.hs-svg .mk{fill:var(--subj)}
.hs-svg .mn{font:700 11px var(--text);fill:var(--on);text-anchor:middle;dominant-baseline:central}
.hs-svg .ptr{fill:var(--shu)}
.hs-svg .ptrl{stroke:var(--shu);stroke-width:2}
.hs-svg .hit{fill:transparent;cursor:pointer}
.hs-svg .sea{fill:color-mix(in srgb,var(--geography,#2E6763) 9%,var(--paper))}
.hs-svg .land{fill:var(--bg2);stroke:var(--line2);stroke-width:1;stroke-linejoin:round}
.hs-svg .ln{font:600 12px var(--text);fill:var(--ink3);text-anchor:middle;letter-spacing:.02em}
.hs-svg .sn{font:italic 500 12px var(--display);fill:var(--ink3);text-anchor:middle}
.hs-svg .pt{fill:var(--ink)}
.hs-svg .pt.key{fill:var(--subj)}
.hs-svg .pl{font:600 12px var(--text);fill:var(--ink)}
.hs-svg .pl.key{fill:var(--subj)}
.hs-svg .halo{stroke:var(--paper);stroke-width:3.2;paint-order:stroke;stroke-linejoin:round}
.hs-svg .wind{stroke:var(--subj);stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.hs-svg .route{fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-dasharray:5 4}
.hs-svg .route.on{stroke:var(--subj);stroke-width:2.4;stroke-dasharray:none}
.hs-svg .ship{fill:var(--shu)}
.hs-svg .frame{fill:none;stroke:var(--line2);stroke-width:1}
.hs-list{list-style:none;margin:0;padding:0;display:grid;gap:6px;width:100%;max-width:560px}
.hs-list li{display:grid;grid-template-columns:28px 92px 1fr;gap:8px;align-items:baseline;font-size:15px;line-height:1.4}
.hs-list .n{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--subj);color:var(--on);font:700 12px var(--text)}
.hs-list .y{font:500 14px var(--mono);color:var(--ink2)}
.hs-cards{display:grid;gap:8px;width:100%;max-width:560px}
.hs-card{appearance:none;display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:center;text-align:left;min-height:52px;padding:8px 12px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:500 15px/1.4 var(--text);color:var(--ink);cursor:pointer}
.hs-card .n{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;border:1.5px dashed var(--line2);font:700 13px var(--text);color:var(--ink3)}
.hs-card[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.hs-card[aria-pressed=true] .n{border:none;background:var(--subj);color:var(--on)}
.hs-card .y{display:block;font:500 13px var(--mono);color:var(--ink2);margin-top:2px}
.hs-task{font:500 15px var(--text);text-align:center;color:var(--ink2)}
.hs-task b{color:var(--ink)}
.hs-note{font:500 15px var(--text);color:var(--ink2);text-align:center;line-height:1.5;min-height:22px;max-width:560px}
.hs-ctl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center}
.hs-ctl .lab2{font-size:14.5px;color:var(--ink2)}
.hs-val{font:600 16px var(--text);min-width:104px;text-align:center}
.hs-src{width:100%;max-width:560px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper);overflow:hidden}
.hs-src .hd{display:flex;gap:10px;align-items:baseline;justify-content:space-between;flex-wrap:wrap;padding:10px 14px;border-bottom:1px solid var(--line);background:var(--soft)}
.hs-src .kd{font:600 13px var(--text);color:var(--subj)}
.hs-src .wh{font:500 13px var(--mono);color:var(--ink2)}
.hs-src .bd{padding:12px 14px;display:grid;gap:10px}
.hs-src h4{margin:0;font:600 17px/1.3 var(--display)}
.hs-src .og{font-size:14.5px;color:var(--ink2);line-height:1.45}
.hs-src blockquote{margin:0;padding:2px 0 2px 12px;border-left:3px solid var(--subj);font:400 16.5px/1.55 var(--display);color:var(--ink)}
.hs-src .ct{font-size:13px;color:var(--ink3);line-height:1.4}
.hs-src blockquote p{margin:0 0 10px}
.hs-src blockquote p:last-child{margin:0}
.hs-src .qa{display:block;font:600 12px var(--text);letter-spacing:.03em;color:var(--ink3);margin-bottom:1px}
.hs-src .dr{display:grid;justify-items:center;gap:4px}
.hs-src .dr svg{width:100%;max-width:300px;height:auto}
.hs-src .dr .dn{font-size:12.5px;color:var(--ink3)}
.hs-lens{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.hs-lens button,.hs-pick button{appearance:none;min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line2);background:var(--paper);font:500 14.5px var(--text);color:var(--ink);cursor:pointer}
.hs-lens button[aria-pressed=true],.hs-pick button[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.hs-pick{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.hs-lnote{font-size:15px;line-height:1.5;color:var(--ink);max-width:560px;min-height:22px;text-align:left;width:100%}
`);

  /** A stepper: − value +, as the other widget files draw it. */
  function stepper(label, onStep) {
    const w = el('div', 'hs-ctl');
    w.innerHTML = `<span class="lab2">${label}</span><span class="hs-ctl"><button class="nw-step" type="button" data-d="-1" aria-label="Earlier">${MINUS}</button><span class="hs-val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Later">+</button></span>`;
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (b && !b.disabled) onStep(+b.dataset.d); });
    w.set = (text) => { w.querySelector('.hs-val').textContent = text; };
    return w;
  }

  /* ---------- timeline ---------- */
  // cfg: from (1250), to (1850), major (50, a tick), label (100, a year written), events: [{ y, t, about }],
  // centuries (true: shade and name each century), mode: 'show' | 'order' | 'place', place (index of the event to place), tol (12),
  // shuffle (for 'order': the written order is the true order; cards are shown in this order of indices, e.g. [2, 0, 4, 1, 3]).
  S.widget('timeline', (host, cfg, ctx) => {
    const from = cfg.from || 1250, to = cfg.to || 1850, major = cfg.major || 50, lab = cfg.label || 100;
    const evs = (cfg.events || []).map((e, i) => Object.assign({ i }, e)).sort((a, b) => a.y - b.y);
    const mode = cfg.static ? 'show' : (cfg.mode || 'show');
    const X0 = 22, X1 = 318, X = (y) => X0 + ((y - from) / (to - from)) * (X1 - X0), Yof = (x) => from + ((x - X0) / (X1 - X0)) * (to - from);
    // marker rows are fixed once, so close events stack upwards instead of overlapping
    const rows = [];
    evs.forEach((e) => { const x = X(e.y); let r = 0; while (rows.some(([px, q]) => q === r && Math.abs(px - x) < 22)) r++; rows.push([x, r]); e.row = r; });
    const maxRow = mode === 'place' ? 0 : Math.max(0, ...rows.map(([, r]) => r));
    const AX = (mode === 'place' ? 48 : 36) + maxRow * 22, H = AX + (cfg.centuries ? 54 : 32);
    const yr = (e) => `${e.about ? 'about ' : ''}${e.y}`;
    const w = el('div', 'nw');
    host.appendChild(w);
    let order = [], shown = mode === 'show', mark = null, solvedPlace = false;
    const target = mode === 'place' ? evs.find((e) => e.i === (cfg.place || 0)) : null;
    const tol = cfg.tol || 12;
    if (mode === 'place') w.appendChild(el('div', 'hs-task', `Place it on the line: <b>${esc(target.t)}</b>, ${yr(target)}.`));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hs-svg'); svg.setAttribute('viewBox', `0 0 340 ${H}`); svg.setAttribute('role', mode === 'place' ? 'slider' : 'img');
    w.appendChild(svg);
    const list = el('ol', 'hs-list'), cards = el('div', 'hs-cards'), note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite');
    if (mode === 'order') w.appendChild(cards);
    w.appendChild(list); w.appendChild(note);

    if (mode === 'place') {
      svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', `A line of years from ${from} to ${to}. Use the arrow keys to move the mark, ten years a press.`);
      const at = (ev) => { const r = svg.getBoundingClientRect(); const x = ((ev.clientX - r.left) / r.width) * 340; mark = S.clamp(Math.round(Yof(x)), from, to); paint(); ctx.changed(); };
      let drag = false;
      svg.addEventListener('pointerdown', (ev) => { if (solvedPlace) return; drag = true; try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* not captured */ } at(ev); });
      svg.addEventListener('pointermove', (ev) => { if (drag) at(ev); });
      svg.addEventListener('pointerup', () => { drag = false; });
      svg.addEventListener('keydown', (ev) => {
        if (solvedPlace) return;
        const d = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowDown' ? -1 : 0;
        if (!d) return; ev.preventDefault();
        mark = S.clamp((mark == null ? from + (to - from) / 2 : mark) + d * (ev.shiftKey ? major : 10), from, to); paint(); ctx.changed();
      });
    }
    if (mode === 'order') {
      const seq = cfg.shuffle || evs.map((e) => e.i);
      seq.forEach((i) => {
        const e = evs.find((v) => v.i === i);
        const b = el('button', 'hs-card'); b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-pressed', 'false');
        b.innerHTML = `<span class="n" aria-hidden="true"></span><span>${esc(e.t)}<span class="y" hidden></span></span>`;
        b.addEventListener('click', () => {
          if (shown) return;
          const k = order.indexOf(i);
          if (k === -1) order.push(i); else order.splice(k, 1);
          paint(); ctx.changed();
        });
        cards.appendChild(b);
      });
    }

    function paint() {
      let g = '';
      if (cfg.centuries) {
        for (let c = Math.ceil(from / 100) * 100; c < to; c += 100) {
          const a = Math.max(c, from), b = Math.min(c + 100, to), n = c / 100 + 1;
          if (n % 2) g += `<rect class="cb" x="${X(a).toFixed(1)}" y="${AX + 30}" width="${(X(b) - X(a)).toFixed(1)}" height="20"/>`;
          if (b - a >= 60) g += `<text class="cl" x="${((X(a) + X(b)) / 2).toFixed(1)}" y="${AX + 44}">${ORD(n)}</text>`;
        }
      }
      g += `<line class="ax" x1="${X0}" y1="${AX}" x2="${X1}" y2="${AX}"/>`;
      for (let y = Math.ceil(from / major) * major; y <= to; y += major) {
        const big = y % lab === 0;
        g += `<line class="tk" x1="${X(y).toFixed(1)}" y1="${AX - (big ? 6 : 4)}" x2="${X(y).toFixed(1)}" y2="${AX + (big ? 6 : 4)}"/>`;
        if (big) g += `<text class="yr" x="${X(y).toFixed(1)}" y="${AX + 22}">${y}</text>`;
      }
      if (shown) {
        evs.forEach((e, k) => {
          const x = X(e.y), cy = AX - 12 - e.row * 22;
          g += `<line class="tk" x1="${x.toFixed(1)}" y1="${cy + 8}" x2="${x.toFixed(1)}" y2="${AX}"/><circle class="mk" cx="${x.toFixed(1)}" cy="${cy}" r="9"/><text class="mn" x="${x.toFixed(1)}" y="${cy}">${k + 1}</text>`;
        });
      }
      if (mode === 'place' && mark != null) {
        g += `<line class="ptrl" x1="${X(mark).toFixed(1)}" y1="${AX - 22}" x2="${X(mark).toFixed(1)}" y2="${AX}"/><path class="ptr" d="M${X(mark).toFixed(1)} ${AX - 2}l-7 -12h14z"/>`;
        if (solvedPlace) g += `<text class="yr" x="${X(mark).toFixed(1)}" y="${AX - 30}" style="fill:var(--shu)">${target.y}</text>`;
      }
      if (mode === 'place') g += `<rect class="hit" x="0" y="0" width="340" height="${H}"/>`;
      svg.innerHTML = g;
      if (mode !== 'place') svg.setAttribute('aria-label', (shown ? `A line of years from ${from} to ${to}: ${evs.map((e, k) => `${k + 1}, ${yr(e)}`).join('; ')}.` : `A line of years from ${from} to ${to}.`) + (cfg.centuries ? ' The centuries are shaded below the years.' : ''));
      list.innerHTML = shown && mode !== 'place' ? evs.map((e, k) => `<li><span class="n">${k + 1}</span><span class="y">${yr(e)}</span><span>${esc(e.t)}</span></li>`).join('') : '';
      list.hidden = !(shown && mode !== 'place');
      if (mode === 'order') {
        cards.querySelectorAll('.hs-card').forEach((b) => {
          const i = +b.dataset.i, k = order.indexOf(i), e = evs.find((v) => v.i === i);
          b.setAttribute('aria-pressed', String(k !== -1));
          b.querySelector('.n').textContent = k === -1 ? '' : String(k + 1);
          const yy = b.querySelector('.y'); yy.hidden = !shown; yy.textContent = yr(e);
        });
        cards.hidden = shown && !cfg.keepCards;
        if (!shown) note.textContent = order.length < evs.length ? `Tap the earliest event first. ${order.length} of ${evs.length} placed.` : 'All placed. Check your order.';
      }
      if (mode === 'place' && !solvedPlace) note.textContent = mark == null ? 'Tap the line, or drag along it, to place the mark.' : '';
    }
    paint();
    const correct = () => order.length === evs.length && order.every((i, k) => i === evs[k].i);
    return {
      ready: () => (mode === 'order' ? order.length === evs.length : mode === 'place' ? mark != null : true),
      check() {
        if (mode === 'order') {
          if (correct()) { shown = true; paint(); note.textContent = 'In order. The years are on the line.'; return { ok: true }; }
          const k = order.findIndex((i, j) => i !== evs[j].i);
          const a = evs.find((v) => v.i === order[k]);
          const before = evs.filter((v) => v.y < a.y && order.indexOf(v.i) > k);
          return { ok: false, msg: before.length ? `“${a.t}” cannot come before “${before[0].t}”. Read the clue in each: what had to happen first?` : `Look again at “${a.t}”. What had to happen before it?` };
        }
        if (mode === 'place') {
          const ok = Math.abs(mark - target.y) <= tol;
          if (ok) { solvedPlace = true; paint(); note.textContent = `${target.y} is just here.`; return { ok }; }
          const lo = Math.floor(mark / lab) * lab;
          return { ok, msg: `Your mark is between ${lo} and ${lo + lab}, ${mark < target.y ? 'too early' : 'too late'}. Each tick is ${major} years.` };
        }
        return { ok: true };
      },
      retry() { if (mode === 'order') { order = []; paint(); } },
      reveal() {
        if (mode === 'order') { order = evs.map((e) => e.i); shown = true; paint(); note.textContent = 'This is the order. The years are on the line.'; }
        if (mode === 'place') { mark = target.y; solvedPlace = true; paint(); note.textContent = `${target.y} is just here.`; }
      },
    };
  });

  /* ---------- source ---------- */
  // cfg: kind ('Written account'), when ('1349'), title, origin (who made it, when and where), quote (words, or an array of
  // passages joined by an ellipsis), draw ('gold' | 'stone' | 'coins'), dnote (under a drawing), text (a plain description),
  // cite (where it is published), lens: { origin, nature, purpose, content } (shown in free play), sources: [cfg, ...] (free play: a chooser).
  const DRAW = {
    gold: () => {
      const beads = Array.from({ length: 12 }, (_, k) => { const a = (k / 12) * 2 * Math.PI; return `<circle cx="${(150 + 24 * Math.cos(a)).toFixed(1)}" cy="${(110 + 16 * Math.sin(a)).toFixed(1)}" r="2.4" style="fill:var(--paper);stroke:var(--ink2)" stroke-width=".8"/>`; }).join('');
      return `<svg viewBox="0 0 300 150" role="img" aria-label="A drawing of a gold armlet with a raised oval plate set with a stone"><ellipse cx="150" cy="80" rx="118" ry="44" fill="none" style="stroke:var(--subj)" stroke-width="12"/><ellipse cx="150" cy="80" rx="124" ry="50" fill="none" style="stroke:var(--ink2)" stroke-width="1"/><ellipse cx="150" cy="80" rx="112" ry="38" fill="none" style="stroke:var(--ink2)" stroke-width="1"/><ellipse cx="150" cy="110" rx="34" ry="24" style="fill:var(--subj);stroke:var(--ink2)" stroke-width="1.2"/>${beads}<ellipse cx="150" cy="110" rx="11" ry="8" style="fill:var(--paper);stroke:var(--ink2)" stroke-width="1.2"/></svg>`;
    },
    stone: () => {
      let marks = '', seed = 7;
      const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      for (let r = 0; r < 7; r++) for (let c = 0; c < 11; c++) {
        const x = 60 + c * 17 + rnd() * 4, y = 42 + r * 13 + rnd() * 2;
        if (x > 236 - r * 6 || (r > 4 && c > 7)) continue;
        marks += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(3 + rnd() * 3).toFixed(1)} ${(-4 - rnd() * 3).toFixed(1)} ${(7 + rnd() * 3).toFixed(1)} 0${rnd() > 0.5 ? 'v5' : ''}" fill="none" style="stroke:var(--ink2)" stroke-width="1.3" stroke-linecap="round"/>`;
      }
      return `<svg viewBox="0 0 300 150" role="img" aria-label="A drawing of a broken sandstone slab covered in rows of worn, unreadable writing"><path d="M44 30l62-10 70 6 64 -4 20 30 -8 40 12 30 -34 20 -70 -6 -52 8 -52 -12 -14 -36 8 -38z" style="fill:var(--bg2);stroke:var(--ink2)" stroke-width="1.4" stroke-linejoin="round"/>${marks}<path d="M210 122l18-26 12 10" fill="none" style="stroke:var(--ink3)" stroke-width="1.2"/></svg>`;
    },
    coins: () => `<svg viewBox="0 0 300 120" role="img" aria-label="A drawing of three round coins, each with a square hole in the middle"><g style="fill:var(--bg2);stroke:var(--ink2)" stroke-width="1.4">${[70, 150, 230].map((x, k) => `<circle cx="${x}" cy="${60 + (k % 2 ? -6 : 6)}" r="32"/><rect x="${x - 8}" y="${52 + (k % 2 ? -6 : 6)}" width="16" height="16" style="fill:var(--paper)"/><circle cx="${x}" cy="${60 + (k % 2 ? -6 : 6)}" r="25" fill="none" stroke-width="0.8"/>`).join('')}</g></svg>`,
  };
  const LENS = [['origin', 'Origin'], ['nature', 'Nature'], ['purpose', 'Purpose'], ['content', 'Content']];
  function sourceHTML(c) {
    // A quotation in parts: joined by ellipses, or, when the parts are labelled (qparts, such as the articles of a treaty), set apart.
    const q = !c.quote ? '' : !Array.isArray(c.quote) ? esc(c.quote)
      : c.qparts ? c.quote.map((t, i) => `<p><span class="qa">${esc(c.qparts[i] || '')}</span>${esc(t)}</p>`).join('') : c.quote.map(esc).join(' ... ');
    return `<div class="hs-src"><div class="hd"><span class="kd">${esc(c.kind || 'Source')}</span>${c.when ? `<span class="wh">${esc(c.when)}</span>` : ''}</div>
      <div class="bd">${c.title ? `<h4>${esc(c.title)}</h4>` : ''}${c.origin ? `<div class="og">${c.origin}</div>` : ''}
      ${q ? `<blockquote>${q}</blockquote>` : ''}${c.draw && DRAW[c.draw] ? `<div class="dr">${DRAW[c.draw]()}<span class="dn">${esc(c.dnote || 'A drawing, not a photograph, and not to scale.')}</span></div>` : ''}
      ${c.text ? `<div class="og">${c.text}</div>` : ''}${c.cite ? `<div class="ct">${c.cite}</div>` : ''}</div></div>`;
  }
  S.widget('source', (host, cfg, ctx) => {
    const list = cfg.sources || [cfg];
    let cur = 0, lens = null;
    const w = el('div', 'nw'); host.appendChild(w);
    const pick = el('div', 'hs-pick'), card = el('div'), lb = el('div', 'hs-lens'), ln = el('div', 'hs-lnote');
    card.style.width = '100%'; card.style.display = 'grid'; card.style.justifyItems = 'center';
    ln.setAttribute('aria-live', 'polite');
    if (list.length > 1) w.appendChild(pick);
    w.appendChild(card);
    const free = !cfg.static && (ctx.free || cfg.lens);
    if (free) { w.appendChild(lb); w.appendChild(ln); }
    function paint() {
      const c = list[cur];
      pick.innerHTML = list.map((s, k) => `<button type="button" data-k="${k}" aria-pressed="${k === cur}">${esc(s.short || s.kind)}</button>`).join('');
      card.innerHTML = sourceHTML(c);
      if (free && c.lens) {
        lb.hidden = false;
        lb.innerHTML = LENS.map(([k, l]) => `<button type="button" data-l="${k}" aria-pressed="${k === lens}">${l}</button>`).join('');
        ln.innerHTML = lens ? c.lens[lens] : 'Ask four questions of any source. Tap one.';
      } else if (free) { lb.hidden = true; ln.textContent = ''; }
    }
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-k]'); if (!b) return; cur = +b.dataset.k; lens = null; paint(); });
    lb.addEventListener('click', (ev) => { const b = ev.target.closest('[data-l]'); if (!b) return; lens = b.dataset.l; paint(); });
    paint();
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- the map of the seas from India to China ---------- */
  // An equirectangular sketch, 75° to 125° east and 30° north to 10° south, 6.8 units to a degree. Coastlines are simplified
  // from memory of an atlas, smoothed, and only the larger islands are drawn; the map says so.
  const PX = (lon) => (lon - 75) * 6.8, PY = (lat) => (30 - lat) * 6.8;
  const LAND = {
    asia: [[75, 30], [122, 30], [121.8, 29.5], [121, 28.4], [120.2, 27.4], [119.6, 26.2], [119.2, 25.3], [118.4, 24.6], [117.4, 23.8], [116.4, 23], [114.6, 22.5], [113.6, 22.2], [112.4, 21.8], [111, 21.4], [110.3, 21], [110, 20.4], [109.6, 21.4], [108.4, 21.6], [107.3, 21], [106.6, 20.4], [106, 19.4], [105.6, 18.6], [106.5, 17.6], [107.4, 16.6], [108.4, 15.6], [109, 14.4], [109.2, 12.6], [109, 11.4], [108, 10.8], [106.8, 10.2], [106, 9.4], [105.2, 8.7], [104.8, 9.6], [104.6, 10.4], [103.4, 10.8], [102.6, 12], [101.4, 12.6], [100.6, 13.4], [99.9, 12.6], [99.4, 11], [99.6, 9.6], [100.2, 8.4], [100.4, 7.2], [101.2, 6.8], [102.2, 6.2], [103, 5.4], [103.4, 4.2], [103.5, 3], [103.9, 2.2], [104.2, 1.5], [103.6, 1.3], [103.2, 1.4], [102.6, 1.9], [101.6, 2.6], [101.2, 3.2], [100.6, 4.2], [100.3, 5.4], [100.2, 6.4], [99.6, 7], [98.4, 7.8], [98.3, 9], [98.6, 10.4], [98.6, 12], [98.1, 13.6], [97.7, 15.8], [97.2, 16.8], [96.2, 16.6], [95.2, 15.8], [94.4, 16.2], [94.4, 17.6], [93.6, 19], [92.4, 20.8], [91.8, 22.2], [90.6, 22.4], [89.6, 21.9], [88.4, 21.6], [87, 21.2], [86.6, 20.2], [85.2, 19.4], [84, 18.2], [82.4, 16.9], [81.2, 15.8], [80.2, 15], [80.2, 13.2], [79.9, 11.6], [79.8, 10.2], [79.2, 9.3], [78.2, 8.9], [77.5, 8.1], [76.8, 8.8], [76.2, 10.2], [75.6, 11.6], [75, 12.4]],
    lanka: [[80, 9.8], [81.2, 8.6], [81.9, 7.4], [81.7, 6.4], [80.6, 5.9], [80, 6.6], [79.8, 7.8], [79.9, 8.9]],
    sumatra: [[95.3, 5.6], [97.5, 5.2], [98.7, 3.8], [100.3, 2.4], [101.5, 1.7], [102.5, 1], [103.6, -0.6], [104.5, -1.6], [105.8, -2.8], [105.9, -4.5], [105.8, -5.8], [104.6, -5.9], [103.4, -4.8], [102.2, -3.6], [101, -2.2], [100.3, -0.9], [99.3, 0.4], [98.6, 1.8], [97.6, 2.8], [96.4, 4], [95.4, 4.9]],
    java: [[105.2, -6.8], [106.8, -6], [108.4, -6.4], [110.4, -6.9], [112.6, -6.8], [114.4, -7.7], [114.5, -8.6], [112.4, -8.4], [110.2, -8.1], [108.2, -7.8], [106.4, -7.4]],
    borneo: [[109, 1.8], [110.2, 1.7], [111.4, 2.6], [113, 3.2], [114.2, 4.6], [115.4, 5.2], [116.1, 6], [117, 6.9], [118, 5.8], [119.2, 5.1], [118.2, 4.2], [117.8, 2.8], [118.8, 1], [117.6, 0], [117.4, -0.8], [116.5, -2], [116.2, -3.6], [114.6, -3.5], [113, -3.2], [111.6, -3], [110.2, -2.9], [110, -1.4], [109.2, -0.2], [108.9, 0.9]],
    hainan: [[108.7, 19.2], [109.6, 20], [110.6, 20.1], [111, 19.6], [110.4, 18.5], [109.5, 18.2], [108.7, 18.6]],
    taiwan: [[120.2, 23.2], [120.7, 22], [121.4, 22.8], [121.9, 24.6], [121.5, 25.3], [120.8, 24.8]],
    luzon: [[120.6, 18.5], [122.2, 18.4], [122.1, 16.6], [121.6, 15.2], [122, 14.2], [123.8, 13.4], [124, 12.6], [122.4, 13.4], [121.4, 13.8], [120.6, 14.4], [120.6, 15.8], [120.4, 16.8]],
    mindoro: [[120.4, 13.5], [121.4, 13], [121.2, 12.2], [120.4, 12.6]],
    palawan: [[117.2, 8.4], [118.6, 9.6], [119.6, 10.8], [119.4, 11.2], [118, 9.8], [117, 8.7]],
  };
  // a closed Catmull-Rom curve through the points, as cubic Béziers, so the coasts are smooth
  function smooth(pts, closed = true, px = PX, py = PY) {
    const P = pts.map(([lo, la]) => [px(lo), py(la)]), n = P.length;
    const at = (i) => P[closed ? (i + n) % n : S.clamp(i, 0, n - 1)];
    let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), k = 1 / 6;
      d += `C${(p1[0] + (p2[0] - p0[0]) * k).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * k).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * k).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * k).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const PORTS = {
    temasek: { lon: 103.85, lat: 1.29, name: 'Temasek', key: true, dx: 9, dy: 5, a: 'start' },
    quanzhou: { lon: 118.6, lat: 24.9, name: 'Quanzhou', dx: -8, dy: -4, a: 'end' },
    india: { lon: 79.84, lat: 10.77, name: 'south India', dx: 8, dy: 4, a: 'start' },
    melaka: { lon: 102.25, lat: 2.2, name: 'Melaka', dx: -8, dy: -3, a: 'end' },
    palembang: { lon: 104.75, lat: -2.98, name: 'Palembang', dx: 8, dy: 10, a: 'start' },
  };
  const ROUTES = {
    china: [[118.6, 24.9], [117.6, 22.6], [114, 19], [110.6, 14.5], [108.6, 9.5], [106, 5.4], [104.4, 1.7], [103.85, 1.29]],
    india: [[80.2, 10.7], [84.5, 8.6], [90, 7.2], [95.6, 6.2], [98.6, 4.6], [100.6, 3], [102.4, 1.8], [103.85, 1.29]],
  };
  const NE = [11, 0, 1, 2], SW = [5, 6, 7, 8]; // December to March; June to September (month 0 is January)
  const windOf = (m) => (NE.includes(m) ? 'ne' : SW.includes(m) ? 'sw' : 'calm');
  const WIND = [[89, 18], [91.5, 10.5], [86, 5.5], [92, 1.5], [115.5, 18.5], [110.5, 12.5], [116.5, 13], [106.5, 4.5]];
  let clipN = 0;
  function mapSVG(opts) {
    const cid = `hs-clip-${++clipN}`;
    let g = `<defs><clipPath id="${cid}"><rect x="0" y="0" width="340" height="272" rx="4"/></clipPath></defs><rect class="sea" x="0" y="0" width="340" height="272" rx="4"/><g clip-path="url(#${cid})">`;
    Object.values(LAND).forEach((p) => { g += `<path class="land" d="${smooth(p)}"/>`; });
    g += '</g>';
    const T = (x, y, cls, s, a) => `<text class="${cls} halo" x="${x}" y="${y}"${a ? ` style="text-anchor:${a}"` : ''}>${s}</text>`;
    // opts.hide: names of lands to leave out, where a caller's own label would sit on top of one.
    [[205, 34, 'China'], [34, 40, 'India'], [178, 214, 'Sumatra'], [238, 256, 'Java'], [282, 190, 'Borneo']].forEach(([x, y, n]) => { if (!(opts.hide || []).includes(n)) g += T(x, y, 'ln', n); });
    g += T(76, 112, 'sn', 'Bay of Bengal') + T(262, 150, 'sn', 'South China Sea') + T(84, 236, 'sn', 'Indian Ocean');
    if (opts.routes) Object.entries(ROUTES).forEach(([k, r]) => { if (opts.routes.includes(k)) g += `<path class="route${opts.on === k ? ' on' : ''}" d="${smooth(r, false)}"/>`; });
    const wind = opts.month == null ? null : windOf(opts.month);
    if (wind && wind !== 'calm') {
      const [dx, dy] = wind === 'ne' ? [-1, 1] : [1, -1], L = 11;
      WIND.forEach(([lo, la]) => {
        const x = PX(lo), y = PY(la), x1 = x - dx * L, y1 = y - dy * L, x2 = x + dx * L, y2 = y + dy * L;
        const hx = x2 - dx * 7, hy = y2 - dy * 7;
        g += `<path class="wind" d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}M${(hx - dy * 5).toFixed(1)} ${(hy + dx * 5).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${(hx + dy * 5).toFixed(1)} ${(hy - dx * 5).toFixed(1)}"/>`;
      });
    }
    (opts.ports || []).forEach((k) => {
      const p = PORTS[k], x = PX(p.lon), y = PY(p.lat);
      g += `<circle class="pt${p.key ? ' key' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${p.key ? 4.6 : 3.4}"/>`;
      g += `<text class="pl halo${p.key ? ' key' : ''}" x="${(x + p.dx).toFixed(1)}" y="${(y + p.dy).toFixed(1)}" style="text-anchor:${p.a}">${p.name}</text>`;
    });
    if (opts.ship) { const [lo, la] = opts.ship; g += `<circle class="ship" cx="${PX(lo).toFixed(1)}" cy="${PY(la).toFixed(1)}" r="5"/>`; }
    g += '<rect class="frame" x="0.5" y="0.5" width="339" height="271" rx="4"/>';
    return g;
  }
  S.histMap = mapSVG;

  /* ---------- monsoon ---------- */
  // cfg: mode: 'explore' (a month to choose) | 'voyage' (from: 'china' | 'india': choose the month to set out and the month to
  // sail home), month (0 to 11: the month shown at the start, or the only one, when static), ports, routes (['china', 'india']).
  S.widget('monsoon', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || (ctx.free ? 'explore' : 'show');
    const from = cfg.from || 'china';
    const home = from === 'china' ? 'Quanzhou' : 'south India';
    const ports = cfg.ports || ['temasek', 'quanzhou', 'india', 'melaka', 'palembang'];
    let month = cfg.month == null ? 0 : cfg.month, out = cfg.out == null ? 3 : cfg.out, back = cfg.back == null ? 3 : cfg.back, view = 'out', done = false;
    const w = el('div', 'nw'); host.appendChild(w);
    if (mode === 'voyage') w.appendChild(el('div', 'hs-task', `Sail from <b>${home}</b> to Temasek, then home again. Choose the two months.`));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hs-svg'); svg.setAttribute('viewBox', '0 0 340 272'); svg.setAttribute('role', 'img');
    w.appendChild(svg);
    const head = el('div', 'hs-note'); head.setAttribute('aria-live', 'polite');
    let s1 = null, s2 = null;
    if (mode === 'explore') { s1 = stepper('Month', (d) => { month = (month + d + 12) % 12; paint(); ctx.changed(); }); w.appendChild(s1); }
    if (mode === 'voyage') {
      s1 = stepper(`Set out from ${home} in`, (d) => { if (done) return; out = (out + d + 12) % 12; view = 'out'; paint(); ctx.changed(); });
      s2 = stepper('Sail home from Temasek in', (d) => { if (done) return; back = (back + d + 12) % 12; view = 'back'; paint(); ctx.changed(); });
      w.appendChild(s1); w.appendChild(s2);
    }
    w.appendChild(head);
    const say = (m) => (windOf(m) === 'ne' ? `In ${MONTHS[m]} the northeast monsoon blows, from the northeast towards the southwest.` : windOf(m) === 'sw' ? `In ${MONTHS[m]} the southwest monsoon blows, from the southwest towards the northeast.` : `In ${MONTHS[m]} the winds are light and change direction, between the two monsoons.`);
    const outWind = from === 'china' ? 'ne' : 'sw', backWind = from === 'china' ? 'sw' : 'ne';
    const gap = () => (back - out + 12) % 12 || 12;
    function paint() {
      const shown = mode === 'voyage' ? (view === 'out' ? out : back) : month;
      svg.innerHTML = mapSVG({ month: shown, ports, routes: mode === 'voyage' ? (done ? [from] : []) : cfg.routes, on: done ? from : cfg.on });
      svg.setAttribute('aria-label', `A simplified map of the seas from India to China, with Temasek at the tip of the Malay Peninsula. ${say(shown)}`);
      if (s1) s1.set(MONTHS[mode === 'voyage' ? out : month]);
      if (s2) s2.set(MONTHS[back]);
      if (mode === 'voyage') head.textContent = done ? `Out in ${MONTHS[out]}, home in ${MONTHS[back]}: ${gap()} months from setting out to sailing home, much of it in port at Temasek, waiting for the wind to change.` : `Showing the winds for ${MONTHS[view === 'out' ? out : back]}. ${say(view === 'out' ? out : back).replace(/^In \w+ /, 'Then ')}`;
      else head.textContent = say(shown);
    }
    paint();
    const legOk = (m, want) => windOf(m) === want;
    return {
      ready: () => true,
      check() {
        if (mode !== 'voyage') return { ok: true };
        if (!legOk(out, outWind)) {
          const wd = windOf(out);
          view = 'out'; paint();
          return { ok: false, msg: wd === 'calm' ? `In ${MONTHS[out]} the winds are light and changeable. A sailing ship would make little headway.` : `In ${MONTHS[out]} the wind blows from the ${wd === 'ne' ? 'northeast' : 'southwest'}, against a ship sailing ${from === 'china' ? 'south from China' : 'east from India'}.` };
        }
        if (!legOk(back, backWind)) {
          const wd = windOf(back);
          view = 'back'; paint();
          return { ok: false, msg: wd === 'calm' ? `In ${MONTHS[back]} the winds are light and changeable. The voyage home would make little headway.` : `In ${MONTHS[back]} the wind blows from the ${wd === 'ne' ? 'northeast' : 'southwest'}, against a ship sailing home ${from === 'china' ? 'north to China' : 'west to India'}.` };
        }
        done = true; paint(); return { ok: true };
      },
      retry() { done = false; paint(); },
      reveal() { out = from === 'china' ? 0 : 5; back = from === 'china' ? 5 : 11; done = true; paint(); },
    };
  });
  /* ---------- ports: where the ships called, era by era ---------- */
  // A closer sketch of the Strait of Melaka, 94.7° to 108.9° east and 6.4° north to 6.8° south, 24 units to a degree, drawn
  // from memory of an atlas and simplified; Singapore and the Riau islands are drawn only roughly. Each era names the ports
  // the sources speak of, and how busy each was in words (main, busy, small): a summary of what the sources say, never a count.
  const SPX = (lon) => (lon - 94.7) * 24, SPY = (lat) => (6.4 - lat) * 24, SH = 316;
  const SLAND = {
    peninsula: [[99.6, 7.6], [100.1, 6.6], [100.3, 6], [100.35, 5.4], [100.6, 4.6], [100.8, 4], [101.3, 3], [101.85, 2.5], [102.25, 2.2], [102.6, 1.95], [103, 1.72], [103.35, 1.5], [103.5, 1.3], [103.64, 1.48], [103.9, 1.5], [104.1, 1.5], [104.3, 1.42], [104.28, 1.75], [103.95, 2.25], [103.75, 2.6], [103.45, 3.3], [103.35, 3.85], [103.45, 4.3], [103.4, 4.8], [103.1, 5.35], [102.6, 5.85], [102.2, 6.2], [101.6, 6.7], [101, 7.6]],
    singapore: [[103.66, 1.33], [103.74, 1.42], [103.92, 1.42], [104.04, 1.37], [103.97, 1.3], [103.84, 1.26], [103.72, 1.28]],
    batam: [[103.95, 1.16], [104.15, 1.16], [104.16, 0.98], [103.95, 0.99]],
    bintan: [[104.22, 1.16], [104.6, 1.2], [104.66, 0.96], [104.46, 0.86], [104.22, 0.96]],
    lingga: [[104.4, -0.1], [104.7, -0.15], [104.65, -0.4], [104.45, -0.35]],
    sumatra: [[95.25, 5.6], [95.6, 5.62], [96.1, 5.3], [97.2, 5.2], [97.9, 4.6], [98.3, 4.1], [98.7, 3.75], [99.4, 3.3], [100, 2.6], [100.8, 2.15], [101.45, 1.7], [102, 1.45], [102.5, 1.05], [103, 0.6], [103.4, 0.2], [103.75, -0.4], [103.9, -1], [104.4, -1.6], [104.9, -2.3], [105.4, -2.5], [105.85, -3], [105.85, -4], [105.9, -5], [105.7, -5.85], [105.2, -5.8], [104.6, -5.9], [103.4, -4.8], [102.3, -3.9], [101.1, -2.6], [100.35, -1], [99.6, 0], [99, 1.3], [98.7, 1.9], [97.7, 2.8], [96.6, 3.8], [95.9, 4.5], [95.3, 5.2]],
    bangka: [[105.2, -1.95], [105.75, -1.5], [106.2, -1.85], [106.65, -2.45], [106.85, -3], [106.4, -3.1], [105.9, -2.75], [105.4, -2.3]],
    belitung: [[107.6, -2.6], [108.2, -2.55], [108.3, -3], [107.9, -3.25], [107.6, -3.05]],
    java: [[105.2, -6.8], [105.85, -6.05], [106.4, -5.98], [106.85, -6.08], [107.6, -6.2], [108.3, -6.35], [109.3, -6.85], [109.3, -7.6], [105.3, -7.4]],
  };
  const SPORT = {
    aceh: { lon: 95.32, lat: 5.55, name: 'Aceh', dx: 11, dy: 5, a: 'start' },
    melaka: { lon: 102.25, lat: 2.2, name: 'Melaka', dx: -11, dy: 4, a: 'end' },
    singapura: { lon: 103.85, lat: 1.33, name: 'Singapura', dx: -9, dy: 17, a: 'end' },
    johor: { lon: 104.0, lat: 1.62, name: 'Johor', dx: 8, dy: -9, a: 'start' },
    riau: { lon: 104.45, lat: 0.9, name: 'Riau', dx: 11, dy: 8, a: 'start' },
    palembang: { lon: 104.75, lat: -2.98, name: 'Palembang', dx: 10, dy: 4, a: 'start' },
    batavia: { lon: 106.85, lat: -6.1, name: 'Batavia', dx: -8, dy: -10, a: 'end' },
    penang: { lon: 100.3, lat: 5.4, name: 'Penang', dx: -9, dy: -2, a: 'end' },
    bencoolen: { lon: 102.27, lat: -3.8, name: 'Bencoolen', dx: 10, dy: 4, a: 'start' },
  };
  const SIZE = ['', 'small', 'busy', 'main'], RAD = [0, 3.8, 6.5, 9.5];
  // An era marked held shows who held each port instead of how busy it was: b British, d Dutch, n no European post.
  const HOLD = { b: 'British post', d: 'Dutch post', n: 'no European post' };
  // Each era: [port, 1 small | 2 busy | 3 main, what the sources say]. The facts are cited in topics/h-temasek.js.
  const ERAS = {
    1350: { y: 'about 1350', sum: 'About 1350, Temasek is the port of call in the strait, trading with China.', ports: [
      ['singapura', 3, 'Temasek, or Singapura: a busy port of call where traders from China lived beside the local people, as Wang Dayuan saw it about 1330.'],
      ['palembang', 1, 'Palembang: the old capital of Srivijaya, no longer the great port it had been.']] },
    1450: { y: 'about 1450', sum: 'About 1450, Melaka draws the trade of the strait. Singapura has lost it.', ports: [
      ['melaka', 3, 'Melaka: founded about 1400 by Singapura’s last king. Its sultans keep the strait safe, with the Orang Laut and with China’s protection against Siam.'],
      ['singapura', 1, 'Singapura: now under Melaka’s influence. The trade has moved to Melaka.'],
      ['aceh', 1, 'Aceh: a small Muslim kingdom in the north of Sumatra.'],
      ['palembang', 1, 'Palembang: no longer a great port.']] },
    1550: { y: 'about 1550', sum: 'About 1550, the trade is split. The Portuguese hold Melaka, and many Asian traders take their goods to rival ports, such as Johor, instead.', ports: [
      ['melaka', 2, 'Melaka: held by the Portuguese since 1511, behind their stone fort, A Famosa, which guards the strait. Many Asian traders now go elsewhere.'],
      ['aceh', 2, 'Aceh: a Muslim sultanate in the north of Sumatra, growing into a sea power and an enemy of Portuguese Melaka, which it attacked in 1568.'],
      ['johor', 2, 'Johor: founded in 1528 by a son of Melaka’s last sultan. Its capital on the Johor River draws traders too, and fights the Portuguese.'],
      ['singapura', 1, 'Singapura: an island in the lands of Johor.']] },
    1650: { y: 'about 1650', sum: 'About 1650, the Dutch hold Melaka, taken with Johor’s help in 1641, but run their trade from Batavia, in Java.', ports: [
      ['batavia', 3, 'Batavia: the centre of the Dutch East India Company in Asia. The Dutch steer trade here.'],
      ['melaka', 2, 'Melaka: Dutch since 1641. Its tin trade makes the Dutch good profits, but they run their trade from Batavia.'],
      ['johor', 2, 'Johor: allied with the Dutch, and growing stronger along the strait.'],
      ['aceh', 1, 'Aceh: weakened after its fleet was destroyed attacking Melaka in 1629.'],
      ['singapura', 1, 'Singapura: in Johor’s lands. Portuguese raiders burnt its settlement in 1613, and it has little trade.']] },
    1750: { y: 'about 1750', sum: 'About 1750, Johor’s port of Riau booms, while Dutch Melaka has little trade.', ports: [
      ['riau', 3, 'Riau: Johor’s port in the islands south of Singapura, with low duties and protection from Johor’s nobles. Bugis ships bring spices, and its trade far outstrips Melaka’s.'],
      ['batavia', 3, 'Batavia: still the Dutch centre in Asia.'],
      ['melaka', 1, 'Melaka: Dutch, a healthy town but with little trade, an English visitor wrote in 1711.'],
      ['singapura', 1, 'Singapura: in Johor’s lands, with a few small settlements by the sea.']] },
    1818: { y: 'late 1818', chip: '1818', held: true, sum: 'Late in 1818, the Dutch are back in their ports, Melaka among them, and keep a garrison at Riau. The British hold Penang, far to the north, and Bencoolen, on the far side of Sumatra.', ports: [
      ['penang', 'b', 'Penang: British since 1786, by treaties with the Sultan of Kedah. It lies at the northern end of the strait.'],
      ['bencoolen', 'b', 'Bencoolen: British, on the west coast of Sumatra, governed by Stamford Raffles from March 1818. Its only real export is pepper, and it lies off the route between India and China.'],
      ['melaka', 'd', 'Melaka: handed to the British for safekeeping in 1795, during the wars in Europe, and given back to the Dutch in 1818.'],
      ['riau', 'd', 'Riau: in November 1818 the Dutch agree with Sultan Abdul Rahman of Johor to keep a garrison here, which gives them control of the main passage through the strait.'],
      ['batavia', 'd', 'Batavia: the centre of Dutch rule. Dutch ports tax British ships heavily.'],
      ['singapura', 'n', 'Singapura: the Temenggong, who keeps order here for the Sultan of Johor, lives by the river with his followers, beside Chinese planters growing gambier. There is no Dutch post.']] },
  };
  const ERA_IDS = Object.keys(ERAS);
  S.css('history-ports', `
.hs-svg .pd{fill:var(--subj)}
.hs-svg .pd.s2{fill:color-mix(in srgb,var(--subj) 60%,var(--paper))}
.hs-svg .pd.s1{fill:var(--ink2)}
.hs-svg .pd.u{fill:var(--ink)}
.hs-svg .pd.hb{fill:var(--subj)}
.hs-svg .pd.hd{fill:var(--ink)}
.hs-svg .pd.hn{fill:var(--paper);stroke:var(--subj);stroke-width:2.2}
.hs-svg .pr{fill:none;stroke:var(--shu);stroke-width:2.4}
.hs-svg .pl.sel{fill:var(--shu)}
.hs-svg .pl{cursor:pointer}
.hs-svg .lg{font:500 12px var(--text);fill:var(--ink2)}
.hs-cap{font-size:12.5px;color:var(--ink3);text-align:center;max-width:560px;line-height:1.4}
`);
  function strait(o) {
    const cid = `hs-clip-${++clipN}`;
    let g = `<defs><clipPath id="${cid}"><rect x="0" y="0" width="340" height="${SH}" rx="4"/></clipPath></defs><rect class="sea" x="0" y="0" width="340" height="${SH}" rx="4"/><g clip-path="url(#${cid})">`;
    Object.values(SLAND).forEach((pp) => { g += `<path class="land" d="${smooth(pp, true, SPX, SPY)}"/>`; });
    g += '</g>';
    const T = (x, y, cls, t, a, extra = '') => `<text class="${cls} halo" x="${x}" y="${y}"${a ? ` style="text-anchor:${a}"` : ''}${extra}>${t}</text>`;
    g += T(198, 22, 'ln', 'Malay Peninsula') + T(150, 196, 'ln', 'Sumatra') + T(316, 312, 'ln', 'Java');
    g += T(120, 64, 'sn', 'Strait of Melaka', null, ' transform="rotate(35 120 60)"') + T(280, 60, 'sn', 'South China Sea');
    const era = ERAS[o.era], show = o.sizes || era.held;
    era.ports.forEach(([k, sz]) => {
      const p = SPORT[k], x = SPX(p.lon), y = SPY(p.lat), r = era.held ? 6 : show ? RAD[sz] : 5;
      if (o.sel === k) g += `<circle class="pr" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 4).toFixed(1)}"/>`;
      g += `<circle class="pd ${era.held ? 'h' + sz : show ? 's' + sz : 'u'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" data-p="${k}"/>`;
      g += T((x + p.dx).toFixed(1), (y + p.dy).toFixed(1), `pl${o.sel === k ? ' sel' : ''}`, p.name, p.a, ` data-p="${k}"`);
    });
    if (era.held) {
      Object.entries(HOLD).forEach(([h, t], i) => {
        const y = 256 + i * 20;
        g += `<circle class="pd h${h}" cx="20" cy="${y}" r="6"/>` + T(36, y + 4, 'lg', t, 'start');
      });
    } else if (show) {
      [[3, 'main port'], [2, 'busy port'], [1, 'small port']].forEach(([sz, t], i) => {
        const y = 256 + i * 20;
        g += `<circle class="pd s${sz}" cx="20" cy="${y}" r="${RAD[sz]}"/>` + T(36, y + 4, 'lg', t, 'start');
      });
    }
    return g + `<rect class="frame" x="0.5" y="0.5" width="339" height="${SH - 1}" rx="4"/>`;
  }
  // cfg: era ('1350' | '1450' | '1550' | '1650' | '1750' | '1818'), eras (the chips offered; default all, or none when static),
  // mode: 'explore' | 'find' (tap the port asked for; answer: a port id; wrong: { port: message }), static.
  S.widget('ports', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || (ctx.free ? 'explore' : 'show');
    const eras = mode === 'find' || cfg.static ? [] : (cfg.eras || ERA_IDS).map(String);
    let era = String(cfg.era || eras[0] || '1350'), sel = cfg.sel || null, done = false, bad = false;
    const w = el('div', 'nw'); host.appendChild(w);
    const chips = el('div', 'hs-pick');
    if (eras.length > 1) w.appendChild(chips);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hs-svg'); svg.setAttribute('viewBox', `0 0 340 ${SH}`); svg.setAttribute('role', 'img');
    w.appendChild(svg);
    const pick = el('div', 'hs-pick');
    if (mode !== 'show') w.appendChild(pick);
    const note = el('div', 'hs-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const cap = el('div', 'hs-cap'); w.appendChild(cap);
    const sizes = () => mode !== 'find' || done || !!ERAS[era].held;
    const said = (k) => (ERAS[era].ports.find((q) => q[0] === k) || [])[2] || '';
    function paint() {
      const E = ERAS[era];
      chips.innerHTML = eras.map((id) => `<button type="button" data-era="${id}" aria-pressed="${id === era}">${ERAS[id].chip || 'c. ' + id}</button>`).join('');
      svg.innerHTML = strait({ era, sel, sizes: sizes() });
      svg.setAttribute('aria-label', `A simplified map of the Strait of Melaka ${E.y}. ${sizes() ? E.ports.map(([k, sz]) => `${SPORT[k].name}: ${E.held ? HOLD[sz] : SIZE[sz]}`).join('; ') + '.' : 'Ports: ' + E.ports.map(([k]) => SPORT[k].name).join(', ') + '.'}`);
      cap.textContent = E.held ? 'A simplified map. The colours show who held each port in late 1818.' : 'A simplified map. Dot sizes summarise what the sources say; they are not counts of ships.';
      pick.innerHTML = E.ports.map(([k]) => `<button type="button" data-p="${k}" aria-pressed="${k === sel}">${SPORT[k].name}</button>`).join('');
      if (mode === 'find' && !done) note.textContent = sel ? (bad ? '' : `${SPORT[sel].name}: chosen. Check when you are sure.`) : 'Tap a port on the map, or its name.';
      else note.textContent = sel ? said(sel) : E.sum;
    }
    function choose(k) {
      if (done && mode === 'find') return;
      if (!ERAS[era].ports.some((q) => q[0] === k)) return;
      sel = sel === k && mode !== 'find' ? null : k; bad = false; paint(); ctx.changed();
    }
    function point(ev) {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const m = svg.getScreenCTM(); if (!m) return null;
      const q = pt.matrixTransform(m.inverse()); return [q.x, q.y];
    }
    svg.addEventListener('click', (ev) => {
      const t = ev.target.closest('[data-p]');
      if (t) { choose(t.dataset.p); return; }
      const q = point(ev); if (!q) return;
      let best = null, bd = 22;
      ERAS[era].ports.forEach(([k]) => { const d = Math.hypot(SPX(SPORT[k].lon) - q[0], SPY(SPORT[k].lat) - q[1]); if (d < bd) { bd = d; best = k; } });
      if (best) choose(best);
    });
    pick.addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (b) choose(b.dataset.p); });
    chips.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-era]'); if (!b) return;
      era = b.dataset.era; if (sel && !ERAS[era].ports.some((q) => q[0] === sel)) sel = null; paint(); ctx.changed();
    });
    paint();
    return {
      ready: () => mode !== 'find' || !!sel,
      check() {
        if (mode !== 'find') return { ok: true };
        if (sel === cfg.answer) { done = true; paint(); return { ok: true }; }
        bad = true; paint();
        return { ok: false, msg: (cfg.wrong && cfg.wrong[sel]) || (ERAS[era].held ? `Not ${SPORT[sel].name}. Who held it ${ERAS[era].y}, and does it lie on the route between India and China?` : `Not ${SPORT[sel].name}. Who ruled the strait’s busiest port ${ERAS[era].y}, and where was it?`) };
      },
      retry() { bad = false; paint(); },
      reveal() { sel = cfg.answer; done = true; paint(); },
      lock() { done = true; },
    };
  });
  S.histPorts = { ERAS, SPORT, SPX, SPY, HOLD };
})();
