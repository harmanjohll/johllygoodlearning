/* NasLearn · Maths · Picture graphs (Primary 2, statistics)
   Reading a picture graph where 1 picture stands for 1 thing, then for 2, 5
   or 10 (a scale); the key, and the mistake of counting pictures and forgetting
   it; making a picture graph from a list or a tally; one step questions: how
   many, the most, the fewest, how many more or fewer, how many altogether.
   Half pictures are left out at P2.

   Two topic widgets live here:
   pgr-graph  a picture graph: a title, rows of small drawn pictures and a key.
              Static (or as a fig) it is a picture for questions, across or up
              (dir: 'v'). Live, she taps + and − on each row to build the graph,
              or taps a number in the key, and a line of words says what the
              row now shows ("Apples: 4 pictures. 2, 4, 6, 8: that is 8 apples.").
   pgr-list   a figure: a list of groups and numbers, or a tally. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const term = (t) => `<span class="term">${t}</span>`;

  /* ---------- the pictures (viewBox 0 0 24 24, colours only through tokens) ---------- */
  const DURIAN = (() => {
    const pts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 7.3 : 9.1;
      pts.push(`${(12 + Math.cos(a) * r * 0.9).toFixed(1)} ${(13.4 + Math.sin(a) * r).toFixed(1)}`);
    }
    return `<path class="du" d="M${pts.join('L')}z"/><path class="s" d="M12 4.4V2"/><path class="s" d="M9 12.5q3 2.4 6 0" opacity=".55"/>`;
  })();
  const ICON = {
    face: '<circle class="f" cx="12" cy="12" r="9.6"/><circle class="n" cx="8.6" cy="10.2" r="1.35"/><circle class="n" cx="15.4" cy="10.2" r="1.35"/><path class="s" d="M8.2 14.4q3.8 3.3 7.6 0"/>',
    apple: '<path class="ap" d="M12 7.4c-2-1.5-6.6-1.1-7.6 2.7-1.1 4 1.6 10.6 4.9 10.9 1.1.1 1.8-.6 2.7-.6s1.6.7 2.7.6c3.3-.3 6-6.9 4.9-10.9-1-3.8-5.6-4.2-7.6-2.7z"/><path class="s" d="M12 7.4c0-2 .6-3.5 1.8-4.5"/><path class="lf" d="M13.2 4.8c1.6-1.7 3.8-1.8 5.1-1-1 1.7-3.1 2.4-5.1 1z"/>',
    orange: '<circle class="or" cx="12" cy="13.2" r="8.4"/><path class="lf" d="M12 4.9c1.4-1.9 3.7-2.2 5-1.4-1 1.8-3 2.5-5 1.4z"/><circle class="n" cx="12" cy="5.3" r=".9"/><path class="s" d="M8 10.5q1.2-1.6 3-2" opacity=".5"/>',
    banana: '<path class="ba" d="M4.6 8.2c1.2 7 7.4 11.3 15.3 9.4 1.1-.3 1.2-1.6.2-2-6.1-.7-10.4-4.2-12.3-8.6-.6-1.3-3.5-.6-3.2 1.2z"/><path class="s" d="M4.7 8L4 5.6"/><path class="s" d="M7.6 10.4q3 4.6 8.6 6" opacity=".45"/>',
    durian: DURIAN,
    book: '<rect class="d" x="4.6" y="3" width="14.8" height="18" rx="1.6"/><path class="w" d="M8.2 3.6v16.8"/><rect class="p" x="10.6" y="6.8" width="6.2" height="3.6" rx=".6"/>',
    cup: '<path class="p" d="M5.8 7h12.4l-1.5 12.8a1.6 1.6 0 0 1-1.6 1.4H8.9a1.6 1.6 0 0 1-1.6-1.4z"/><path class="d" d="M6.5 12.4h11l-.8 7.4a1.6 1.6 0 0 1-1.6 1.4H8.9a1.6 1.6 0 0 1-1.6-1.4z"/><path class="s" d="M13 7l1.6-5h3.2"/>',
    star: '<path class="st" d="M12 2.6l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 16.9l-5.6 2.9 1.1-6.2L3 9.2l6.2-.9z"/>',
  };
  const icon = (k, cls, style) => `<svg class="pgr-ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"${style ? ` style="${style}"` : ''}>${ICON[k] || ICON.star}</svg>`;
  const plural = (n, w) => (n === 1 ? w[0] : w[1]);
  const pw = (p) => (p === 0 ? 'no pictures' : p === 1 ? '1 picture' : `${p} pictures`);

  S.css('pgr', `
.pgr{display:grid;gap:10px;justify-items:center;width:100%}
.pgr-title{font:700 18px/1.3 var(--text);text-align:center;color:var(--ink);max-width:30ch}
.pgr-tag{display:block;width:max-content;margin:0 auto 2px;font:700 12.5px/1.3 var(--text);color:var(--subj);background:var(--soft);border-radius:999px;padding:1px 9px}
.pgr-key .pgr-tag{display:inline-block;margin:0 4px 0 0}
.pgr-g{width:100%;display:grid}
.pgr-row{display:grid;grid-template-columns:var(--nw) minmax(0,1fr) auto;align-items:center;column-gap:6px;min-height:40px;padding:2px 4px 2px 0;border-bottom:1px solid var(--line);border-radius:8px 8px 0 0;transition:background .15s}
.pgr-row:last-child{border-bottom-color:transparent}
.pgr.live .pgr-row{min-height:52px}
.pgr-name{align-self:stretch;display:flex;align-items:center;justify-content:flex-end;text-align:right;font:700 16px/1.15 var(--text);color:var(--ink);padding-right:8px;border-right:2px solid var(--ink3)}
.pgr-pics{display:grid;grid-template-columns:repeat(var(--cap),minmax(0,1fr));gap:3px;width:100%;max-width:calc(var(--cap) * 31px);align-items:center}
.pgr-ic{display:block;width:100%;height:auto;aspect-ratio:1;max-width:28px;overflow:visible}
.pgr-ic .s{fill:none;stroke:var(--ink2);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.pgr-ic .w{fill:none;stroke:var(--paper);stroke-width:1.3;opacity:.8}
.pgr-ic .n{fill:var(--ink2)}
.pgr-ic .f{fill:color-mix(in srgb,var(--kin) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.3}
.pgr-ic .d{fill:var(--subj);stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.pgr-ic .p{fill:var(--paper);stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.pgr-ic .ap{fill:color-mix(in srgb,var(--shu) 75%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.pgr-ic .or{fill:color-mix(in srgb,var(--kin) 62%,var(--shu));stroke:var(--ink2);stroke-width:1.2}
.pgr-ic .ba{fill:color-mix(in srgb,var(--kin) 60%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.pgr-ic .du{fill:color-mix(in srgb,var(--ok) 45%,var(--kin));stroke:var(--ink2);stroke-width:1.1;stroke-linejoin:round}
.pgr-ic .lf{fill:color-mix(in srgb,var(--ok) 70%,var(--paper));stroke:var(--ink2);stroke-width:1}
.pgr-ic .st{fill:color-mix(in srgb,var(--kin) 70%,var(--paper));stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round}
.pgr-ic.new{animation:pgrIn .26s ease-out both;transform-origin:center}
@keyframes pgrIn{from{opacity:0;transform:scale(.4)}}
.pgr-row.hl,.pgr-col.hl{background:var(--soft)}
.pgr-row.hl .pgr-name,.pgr-col.hl .pgr-cname{color:var(--subj)}
.pgr-row.right{background:color-mix(in srgb,var(--ok) 13%,transparent)}
.pgr-row.wrong{background:color-mix(in srgb,var(--shu) 10%,transparent);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--shu) 70%,transparent)}
.pgr.live{container-type:inline-size}
@container (max-width:310px){
  .pgr-row{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"n s" "p s";row-gap:2px;padding:4px 0 4px 2px}
  .pgr-name{grid-area:n;justify-content:flex-start;text-align:left;border-right:0;padding:0 0 0 2px;font-size:15px}
  .pgr-pics{grid-area:p;border-left:2px solid var(--ink3);padding:2px 0 2px 5px;min-height:30px}
  .pgr-step{grid-area:s}
}
.pgr-val{font:700 18px var(--text);color:var(--subj);min-width:28px;text-align:right}
.pgr-step{display:flex;gap:4px}
.pgr-b{appearance:none;width:46px;height:46px;border-radius:50%;border:1.5px solid var(--line2);background:var(--paper);font:700 24px/1 var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;display:grid;place-items:center;padding:0}
.pgr-b.add{border-color:var(--subj)}
.pgr-b:active{transform:scale(.93)}
.pgr-b:disabled{opacity:.3;pointer-events:none}
.pgr-v{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:6px;width:100%;max-width:calc(var(--n) * 76px)}
.pgr-col{display:grid;justify-items:center;border-radius:8px 8px 0 0;padding-top:4px}
.pgr-stack{display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:3px;width:100%;height:calc(var(--cap) * 31px + 6px);padding-bottom:4px;border-bottom:2px solid var(--ink3)}
.pgr-stack .pgr-ic{width:28px;max-width:80%}
.pgr-cname{font:700 15.5px/1.2 var(--text);margin-top:5px;text-align:center}
.pgr-cval{font:700 17px var(--text);color:var(--subj)}
.pgr-key{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 6px;font:400 17.5px/1.35 var(--text);color:var(--ink);padding:6px 14px;border:1.5px solid var(--line2);border-radius:10px;background:var(--paper);max-width:100%}
.pgr-key>.pgr-ic{width:26px;max-width:26px;flex:none}
.pgr-key.q b{color:var(--shu)}
.pgr-seg{display:inline-flex;gap:4px;flex-wrap:wrap;justify-content:center}
.pgr-kb{appearance:none;min-width:48px;min-height:46px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:700 20px var(--text);color:var(--ink);cursor:pointer;touch-action:manipulation;padding:0 8px}
.pgr-kb[aria-pressed=true]{background:var(--subj);border-color:var(--subj);color:var(--on)}
.pgr-kb:active{transform:scale(.95)}
.pgr-kb:disabled{opacity:.45;pointer-events:none}
.pgr-line{font:700 18px/1.4 var(--text);text-align:center;min-height:26px;max-width:40ch}
.pgr-line.hint{font-weight:400;color:var(--ink2);font-size:16.5px}
.pgr-list{display:grid;gap:6px;justify-items:center;width:100%}
.pgr-list table{border-collapse:collapse;font:400 18px/1.3 var(--text);color:var(--ink);min-width:220px;max-width:100%}
.pgr-list th{font:700 14.5px var(--text);color:var(--ink2);text-align:left;padding:4px 14px;border-bottom:1.5px solid var(--line2)}
.pgr-list th+th{text-align:right}
.pgr-list td{padding:6px 14px;border-bottom:1px solid var(--line)}
.pgr-list td+td{text-align:right;font-weight:700}
.pgr-list tr:last-child td{border-bottom:0}
.pgr-tally{display:inline-block;height:26px;width:auto;vertical-align:middle}
.pgr-tally path{fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round}
`);

  /* ---------- pgr-graph: a picture graph ----------
     cfg: title, icon ('face', 'apple', 'orange', 'banana', 'durian', 'book', 'cup', 'star'),
          noun ['child', 'children'] (what the key counts, and each row unless the row has its own),
          rows [[name, pictures, { icon, noun, spread }], ...] (spread: 2 draws the pictures far apart),
          key (1, 2, 5, 10, or '?'), noKey, dir 'v' (columns going up; static only),
          hl [row indices], values (write the number at the end of each row), tags (label the title and key),
          max (pictures a row can hold).
     Live: data [what each row should show] (marks itself), keys [1, 2, 5, 10] (tap the key to change it),
           wantKey (with keys), fixed (no + and −), hideValue (the line says only the pictures),
           secret (the message does not say the number wanted).
     static: true (or as a fig) draws a picture; free: true (or ctx.free) is live and unmarked. */
  S.widget('pgr-graph', (host, cfg, ctx) => {
    const free = !!(ctx.free || cfg.free);
    const live = !cfg.static && (free || !ctx.figure);
    const marked = live && !free && Array.isArray(cfg.data);
    const rows = (cfg.rows || []).map((r) => (Array.isArray(r) ? Object.assign({ name: r[0], pics: r[1] }, r[2] || {}) : Object.assign({}, r)));
    rows.forEach((r) => { r.icon = r.icon || cfg.icon || 'face'; r.noun = r.noun || cfg.noun || ['thing', 'things']; r.spread = r.spread || 1; });
    const keyNoun = cfg.noun || ['thing', 'things'];
    const keys = live && Array.isArray(cfg.keys) ? cfg.keys : null;
    const steppers = live && !cfg.fixed;
    const vert = cfg.dir === 'v' && !live;
    let key = cfg.key == null ? 1 : cfg.key;
    const pics = rows.map((r) => r.pics || 0);
    const want = marked ? cfg.data.map((v) => v / (cfg.wantKey || key)) : [];
    const reach = rows.map((r, i) => (pics[i] ? (pics[i] - 1) * r.spread + 1 : 0));
    const cap = cfg.max || (live ? Math.min(8, Math.max(5, ...pics.map((p) => p + 1), ...want.map((p) => p + 1))) : Math.max(5, ...reach));
    const same = rows.every((r) => r.icon === rows[0].icon);
    const hl = new Set(cfg.hl || []);
    const longest = Math.max(...rows.map((r) => r.name.length));
    const nw = Math.round(Math.min(98, Math.max(44, longest * 8.6 + 14)));
    const tag = (t) => (cfg.tags ? `<span class="pgr-tag">${t}</span>` : '');
    let touched = false, locked = false;

    const w = el('div', `pgr${live ? ' live' : ''}`);
    const rowsHTML = vert
      ? `<div class="pgr-g pgr-v" style="--n:${rows.length};--cap:${cap}">${rows.map((r, i) => `<div class="pgr-col${hl.has(i) ? ' hl' : ''}"><div class="pgr-stack" data-p="${i}"></div><span class="pgr-cname">${esc(r.name)}</span>${cfg.values ? `<b class="pgr-cval" data-v="${i}"></b>` : ''}</div>`).join('')}</div>`
      : `<div class="pgr-g" style="--nw:${nw}px;--cap:${cap}">${rows.map((r, i) => `<div class="pgr-row${hl.has(i) ? ' hl' : ''}" data-row="${i}"><span class="pgr-name">${esc(r.name)}</span><span class="pgr-pics" data-p="${i}"></span>${cfg.values && !live ? `<b class="pgr-val" data-v="${i}"></b>` : ''}${steppers ? `<span class="pgr-step"><button class="pgr-b" type="button" data-r="${i}" data-d="-1" aria-label="Take a picture away from ${esc(r.name)}">−</button><button class="pgr-b add" type="button" data-r="${i}" data-d="1" aria-label="Add a picture to ${esc(r.name)}">+</button></span>` : ''}</div>`).join('')}</div>`;
    const each = same ? `<span>Each</span>${icon(rows[0].icon)}<span>stands for</span>` : '<span>Each picture stands for</span>';
    let keyHTML = '';
    if (!cfg.noKey) {
      if (keys) keyHTML = `<div class="pgr-key">${tag('key')}${each}<span class="pgr-seg" role="group" aria-label="What 1 picture stands for">${keys.map((k) => `<button type="button" class="pgr-kb" data-k="${k}" aria-pressed="${k === key}">${k}</button>`).join('')}</span><span class="pgr-kn"></span></div>`;
      else if (key === '?') keyHTML = `<div class="pgr-key q">${tag('key')}${each}<span><b>?</b> ${esc(keyNoun[1])}.</span></div>`;
      else keyHTML = `<div class="pgr-key">${tag('key')}${each}<span>${key} ${esc(plural(key, keyNoun))}.</span></div>`;
    }
    w.innerHTML = `${cfg.title ? `<div class="pgr-title">${tag('title')}${esc(cfg.title)}</div>` : ''}${rowsHTML}${keyHTML}${live ? '<div class="pgr-line hint" aria-live="polite"></div>' : ''}`;
    host.appendChild(w);
    const g = w.querySelector('.pgr-g'), line = w.querySelector('.pgr-line');
    const rowEls = [...w.querySelectorAll('[data-row]')];

    function paintRow(i, fresh) {
      const r = rows[i], p = pics[i];
      let h = '';
      for (let k = 0; k < p; k++) h += icon(r.icon, fresh && k === p - 1 && !S.reducedMotion() ? 'new' : '', vert ? '' : `grid-column:${k * r.spread + 1}`);
      w.querySelector(`[data-p="${i}"]`).innerHTML = h;
      const v = w.querySelector(`[data-v="${i}"]`);
      if (v) v.textContent = key === '?' ? '' : p * key;
    }
    function paintCtl() {
      w.querySelectorAll('.pgr-b').forEach((b) => { const i = +b.dataset.r; b.disabled = locked || (+b.dataset.d < 0 ? pics[i] <= 0 : pics[i] >= cap); });
      w.querySelectorAll('.pgr-kb').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.k === key)); b.disabled = locked; });
      const kn = w.querySelector('.pgr-kn'); if (kn) kn.textContent = `${plural(key, keyNoun)}.`;
    }
    function paint() {
      rows.forEach((_, i) => paintRow(i));
      paintCtl();
      if (!live) {
        g.setAttribute('role', 'img');
        g.setAttribute('aria-label', rows.map((r, i) => `${r.name}: ${pw(pics[i])}`).join('. ') + (cfg.noKey ? '. There is no key.' : ''));
      }
    }
    const clearMarks = () => rowEls.forEach((e) => e.classList.remove('right', 'wrong'));
    const count = (p) => Array.from({ length: p }, (_, k) => (k + 1) * key).join(', ');
    function rowLine(i) {
      const r = rows[i], p = pics[i], v = p * key, nn = plural(v, r.noun);
      if (cfg.hideValue) return `${r.name}: ${pw(p)}.`;
      if (key > 1 && p > 1) return `${r.name}: ${pw(p)}. ${count(p)}: that is ${v} ${nn}.`;
      return `${r.name}: ${pw(p)}, ${v} ${nn}.`;
    }
    const say = (t) => { if (!line) return; line.textContent = t; line.classList.toggle('hint', !touched); };

    if (live) {
      say(steppers ? 'Tap + to add a picture. Tap − to take one away.' : 'Tap a number in the key.');
      w.addEventListener('click', (ev) => {
        if (locked) return;
        const b = ev.target.closest('.pgr-b');
        if (b) {
          const i = +b.dataset.r, d = +b.dataset.d, n = S.clamp(pics[i] + d, 0, cap);
          if (n === pics[i]) return;
          pics[i] = n; touched = true; S.sfx('tap'); clearMarks();
          paintRow(i, d > 0); paintCtl(); say(rowLine(i)); ctx.changed();
          return;
        }
        const kb = ev.target.closest('.pgr-kb');
        if (kb) {
          key = +kb.dataset.k; touched = true; S.sfx('tap'); clearMarks();
          rows.forEach((_, i) => paintRow(i)); paintCtl();
          say(`Each picture stands for ${key} now. ${rows.length <= 2 ? rows.map((_, i) => rowLine(i)).join(' ') : 'The pictures are the same, but the numbers change.'}`);
          ctx.changed();
        }
      });
    }
    paint();

    return {
      speak: () => (line ? line.textContent : ''),
      ready: () => (marked ? touched : true),
      check() {
        if (!marked) return { ok: true };
        clearMarks();
        const bad = rows.findIndex((_, i) => pics[i] * key !== cfg.data[i]);
        if (bad === -1) { rowEls.forEach((e) => e.classList.add('right')); return { ok: true }; }
        if (rowEls[bad]) rowEls[bad].classList.add('wrong');
        const r = rows[bad], shown = pics[bad] * key, need = cfg.data[bad], nn = plural(shown, r.noun);
        const dir = shown < need ? 'It needs more pictures.' : 'It has too many pictures.';
        let msg;
        if (keys && !steppers) msg = `With this key, the ${r.name} row shows ${shown} ${nn}. It should show ${need}.`;
        else if (cfg.secret) msg = `Look at the ${r.name} row again. ${dir}`;
        else msg = `The ${r.name} row shows ${shown} ${nn}, but it should show ${need}. ${dir}`;
        return { ok: false, msg };
      },
      retry() { clearMarks(); },
      reveal() {
        if (!marked) return;
        touched = true;
        if (keys && cfg.wantKey) key = cfg.wantKey;
        rows.forEach((_, i) => { pics[i] = cfg.data[i] / key; });
        paint(); clearMarks(); rowEls.forEach((e) => e.classList.add('right'));
        say('');
      },
      lock(on) { locked = !!on; w.classList.toggle('lock', locked); paintCtl(); },
      destroy() {},
    };
  });

  /* ---------- pgr-list: a list or a tally (figure) ----------
     cfg: title, head ['Fruit', 'Children'], rows [[name, number], ...], tally (draw tally marks) */
  function tallySVG(n) {
    const groups = Math.floor(n / 5), rest = n % 5, gw = 30;
    const W = groups * gw + rest * 6 + 4;
    let d = '';
    for (let q = 0; q < groups; q++) { const x = q * gw + 3; for (let k = 0; k < 4; k++) d += `M${x + k * 5.5} 3V23`; d += `M${x - 2} 19L${x + 19.5} 7`; }
    for (let k = 0; k < rest; k++) { const x = groups * gw + 3 + k * 6; d += `M${x} 3V23`; }
    return `<svg class="pgr-tally" viewBox="0 0 ${W} 26" width="${W}" height="26" role="img" aria-label="${n} in a tally"><path d="${d}"/></svg>`;
  }
  S.widget('pgr-list', (host, cfg) => {
    const w = el('div', 'pgr-list');
    const head = cfg.head ? `<tr>${cfg.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr>` : '';
    w.innerHTML = `${cfg.title ? `<div class="pgr-title">${esc(cfg.title)}</div>` : ''}<table>${head}${(cfg.rows || []).map(([a, n]) => `<tr><td>${esc(a)}</td><td>${cfg.tally ? tallySVG(n) : n}</td></tr>`).join('')}</table>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- the graphs used below ---------- */
  const KID = ['child', 'children'];
  const BOOK = ['book', 'books'];
  const FR = { Apples: ['apple', ['apple', 'apples']], Oranges: ['orange', ['orange', 'oranges']], Bananas: ['banana', ['banana', 'bananas']], Durians: ['durian', ['durian', 'durians']] };
  const fr = (name, pics) => [name, pics, { icon: FR[name][0], noun: FR[name][1] }];
  const fig = (o) => Object.assign({ type: 'pgr-graph', static: true }, o);
  const live = (o) => Object.assign({ type: 'pgr-graph' }, o);
  const list = (title, head, rows, tally) => ({ type: 'pgr-list', title, head, rows, tally: !!tally });

  // Lesson 1: 1 picture stands for 1
  const SCHOOL = { title: 'How we come to school', icon: 'face', noun: KID, key: 1, rows: [['Bus', 5], ['Car', 3], ['MRT', 4], ['Walk', 2]] };
  const SNACKS = { title: 'Snacks we like', icon: 'face', noun: KID, key: 1, rows: [['Curry puff', 4], ['Kaya toast', 3], ['Popcorn', 5], ['Fruit', 3]] };
  const NASBOOKS = { title: 'Books Nas read this week', icon: 'book', noun: BOOK, key: 1, dir: 'v', rows: [['Mon', 2], ['Tue', 4], ['Wed', 1], ['Thu', 3], ['Fri', 2]] };
  // Lesson 2: the key
  const CLUBS = { title: 'Children in our clubs', icon: 'face', noun: KID, key: 2, values: true, rows: [['Art', 3], ['Chess', 2]] };
  const STALL = { title: 'Fruits Mr Lim sold', noun: ['fruit', 'fruits'], key: 2, rows: [fr('Apples', 3), fr('Oranges', 5), fr('Bananas', 4), fr('Durians', 2)] };
  const SCHOOL2 = { title: 'How we come to school', icon: 'face', noun: KID, key: 2, rows: [['Bus', 4], ['Car', 2], ['MRT', 3], ['Walk', 5]] };
  const LIBRARY = { title: 'Books borrowed from our class library', icon: 'book', noun: BOOK, key: 5, rows: [['Mon', 3], ['Tue', 5], ['Wed', 2], ['Thu', 4]] };
  const STICKERS = { title: 'Stickers we collected', icon: 'star', noun: ['sticker', 'stickers'], key: 10, rows: [['Nas', 4], ['Ali', 2], ['Mei', 3]] };
  const SPORTS = { title: 'Our favourite sports', icon: 'face', noun: KID, rows: [['Football', 4], ['Swimming', 3], ['Badminton', 2]] };
  // Lesson 3: making
  const FAVFRUIT = [['Apples', 4], ['Bananas', 2], ['Mangoes', 5], ['Durians', 3]];
  const DRINKS = [['Soya milk', 6], ['Juice', 4], ['Water', 8]];
  const OUTING = [['Zoo', 15], ['Beach', 10], ['Museum', 5]];
  // Lesson 4: questions
  const READ = { title: 'Books we read this week', icon: 'book', noun: BOOK, key: 2, rows: [['Nas', 4], ['Ali', 5], ['Mei', 2], ['Raj', 3]] };
  const SATURDAY = { title: 'Fruits sold on Saturday', noun: ['fruit', 'fruits'], key: 5, dir: 'v', rows: [fr('Apples', 4), fr('Oranges', 6), fr('Bananas', 3), fr('Durians', 5)] };
  // Quiz and Play
  const COLOURS = { title: 'Our favourite colours', icon: 'face', noun: KID, key: 1, rows: [['Red', 4], ['Blue', 6], ['Green', 3], ['Yellow', 5]] };
  const STARS = { title: 'Stars we earned', icon: 'star', noun: ['star', 'stars'], key: 2, rows: [['Lily', 5], ['Sam', 3], ['Ava', 4]] };
  const SCHOOL5 = { title: 'How we come to school', icon: 'face', noun: KID, key: 5, rows: [['Bus', 6], ['Car', 2], ['MRT', 4], ['Walk', 3]] };
  const CANTEEN = { title: 'Drinks sold at recess', icon: 'cup', noun: ['drink', 'drinks'], key: 10, dir: 'v', rows: [['Soya milk', 3], ['Juice', 5], ['Water', 2]] };

  window.Studio.topic({
    id: 'm-graph', subject: 'maths', title: 'Picture graphs',
    unit: 'Statistics',
    blurb: 'Read picture graphs where each picture stands for 1, 2, 5 or 10. Use the key, make a graph from a list, and answer questions about it.',
    badge: { name: 'Graph reader', glyph: 'blocks' },
    lessons: [
      {
        id: 'read', title: 'Reading a picture graph', mins: 5,
        goal: 'Read a picture graph where each picture stands for 1 thing.',
        screens: [
          { type: 'number', text: 'Class 2B made a picture graph of how they come to school.', fig: fig(SCHOOL),
            ask: 'How many children come by car?', answer: 3,
            wrong: { 5: 'That is the Bus row. Find the row that says Car.', 14: 'That is every child in the class. Count only the faces in the Car row.' },
            hint: 'Find the word Car. Count the faces in that row.',
            why: 'There are 3 faces in the Car row. Each face stands for 1 child, so 3 children come by car.' },
          { type: 'say', title: 'A picture graph',
            text: `A ${term('picture graph')} uses pictures to show how many. The ${term('title')} says what it is about. The ${term('key')} says what 1 picture stands for.`,
            fig: fig(Object.assign({ tags: true }, SCHOOL)) },
          { type: 'choice', fig: fig(SCHOOL),
            ask: 'Which way do the most children come to school?', options: ['Bus', 'Car', 'MRT', 'Walk'], answer: 0, cols: true,
            wrong: { 1: 'The Car row has 3 faces. Is there a row with more?', 2: 'The MRT row has 4 faces. Is there a longer row?', 3: 'Walk is the shortest row. The most is the row with the most faces.' },
            hint: 'Look for the longest row.',
            why: 'The Bus row is the longest, with 5 faces. The most children come by bus.' },
          { type: 'choice', text: `${term('Fewest')} means the smallest number.`, fig: fig(SCHOOL),
            ask: 'Which way do the fewest children come to school?', options: ['Bus', 'Car', 'MRT', 'Walk'], answer: 3, cols: true,
            wrong: { 0: 'Bus is the longest row, so it has the most. Fewest means the smallest number.', 1: 'The Car row has 3 faces. Is there a row with fewer?', 2: 'The MRT row has 4 faces. Is there a shorter row?' },
            hint: 'Look for the shortest row.',
            why: 'The Walk row is the shortest, with 2 faces. The fewest children walk.' },
          { type: 'widget', text: 'Today 2 more children walk to school.', ask: 'Add them to the graph.',
            widget: live(Object.assign({}, SCHOOL, { data: [5, 3, 4, 4], secret: true })),
            hint: 'Find the Walk row. Tap + once for each child who joins.',
            why: 'Walk had 2 faces. 2 more makes 4 faces, so 4 children walk now.' },
          { type: 'choice', text: 'Class 2A made a picture graph of the snacks they like.', fig: fig(SNACKS),
            ask: 'Which two snacks did the same number of children choose?', options: ['Kaya toast and fruit', 'Curry puff and popcorn', 'Curry puff and kaya toast'], answer: 0,
            wrong: { 1: 'Count each row. Does curry puff have as many faces as popcorn?', 2: 'Count each row. Does curry puff have as many faces as kaya toast?' },
            hint: 'Look for two rows that end in the same place.',
            why: 'Kaya toast and fruit both have 3 faces. Their rows end in the same place, because the faces line up.' },
          { type: 'choice', text: 'This picture graph goes up instead of across. Each column is one day.', fig: fig(NASBOOKS),
            ask: 'On which day did Nas read the most books?', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], answer: 1, cols: true,
            wrong: { 0: 'Monday has 2 books. Is there a taller column?', 2: 'Wednesday is the shortest column. Look for the tallest one.', 3: 'Thursday has 3 books. Is there a taller column?', 4: 'Friday has 2 books. Is there a taller column?' },
            hint: 'The columns go up. Look for the tallest one.',
            why: 'Tuesday has the tallest column, with 4 books. Nas read the most books on Tuesday.' },
          { type: 'number', fig: fig(NASBOOKS),
            ask: 'How many books did Nas read on Monday and Tuesday altogether?', answer: 6,
            wrong: { 4: 'That is Tuesday on its own. Add Monday’s books too.', 2: 'That is Monday on its own. Add Tuesday’s books too.', 12: 'That is the whole week. Count only Monday and Tuesday.' },
            hint: 'Count the books above Mon. Then count on with the books above Tue.',
            why: 'Monday has 2 books and Tuesday has 4. 2 + 4 = 6.' },
        ],
        takeaways: ['A picture graph uses pictures to show how many.', 'The title says what the graph is about. The key says what 1 picture stands for.', 'The longest row shows the most. The shortest row shows the fewest.'],
        say: { prompt: 'In your own words: how do you find which group has the most in a picture graph?', ref: 'Look for the longest row, the one with the most pictures. That group has the most.' },
      },
      {
        id: 'key', title: 'The key', mins: 5,
        goal: 'Use the key when each picture stands for 2, 5 or 10.',
        screens: [
          { type: 'widget', text: 'Mr Lim sold apples at his fruit stall. The row has 4 pictures.', ask: 'Tap the numbers in the key. Which one makes the row show 20 apples?',
            widget: live({ title: 'Apples sold', noun: ['apple', 'apples'], rows: [fr('Apples', 4)], key: 1, keys: [1, 2, 5, 10], fixed: true, data: [20], wantKey: 5 }),
            hint: 'Try each number. Count in that number, once for each picture.',
            why: 'Each picture stands for 5 apples. Count in 5s: 5, 10, 15, 20. The same 4 pictures can stand for 4, 8, 20 or 40.' },
          { type: 'say', title: 'The key',
            text: `The ${term('key')} tells you what 1 picture stands for. Read it first. Here each face stands for 2 children. So 3 faces stand for 6: 2, 4, 6.`,
            fig: fig(CLUBS) },
          { type: 'number', fig: fig(STALL),
            ask: 'How many oranges did Mr Lim sell?', answer: 10,
            wrong: { 5: 'That is the number of pictures. What does the key say 1 picture stands for?', 7: 'You added the key to the pictures. The key tells you what to count in, once for each picture.' },
            hint: 'Read the key under the graph. Count in that number, once for each picture.',
            why: 'Each picture stands for 2 fruits. Count in 2s: 2, 4, 6, 8, 10. He sold 10 oranges.' },
          { type: 'choice', text: 'Ali looked at this graph. He says 5 children walk to school, because there are 5 faces.', fig: fig(SCHOOL2),
            ask: 'Is Ali right?', keep: true,
            options: ['Yes. There are 5 faces, so 5 children walk.', 'No. Each face stands for 2 children, so 10 children walk.', 'No. 5 faces and the 2 in the key make 7 children.'], answer: 1,
            wrong: { 0: 'Ali counted the faces. Look under the graph: what does 1 face stand for?', 2: 'The 2 in the key is not added on. It tells you what each face stands for.' },
            hint: 'Read the key before you count.',
            why: 'Ali forgot the key. Each face stands for 2 children. Count in 2s: 2, 4, 6, 8, 10. So 10 children walk.' },
          { type: 'number', text: 'Look at the key on this graph.', fig: fig(LIBRARY),
            ask: 'How many books were borrowed on Monday?', answer: 15,
            wrong: { 3: 'That is the number of pictures. What does 1 picture stand for here?', 8: 'You added the key to the pictures. Count in the key’s number, once for each picture.', 6: 'This key is not the same as the last one. Read it again.' },
            hint: 'Read the key first. It is different this time.',
            why: 'Each book picture stands for 5 books. Count in 5s: 5, 10, 15. 15 books were borrowed on Monday.' },
          { type: 'number', fig: fig(STICKERS),
            ask: 'How many stickers did Nas collect?', answer: 40,
            wrong: { 4: 'That is the number of stars. What does 1 star stand for?', 14: 'You added the key to the stars. Count in the key’s number, once for each star.' },
            hint: 'Read the key. Count in that number, once for each star.',
            why: 'Each star stands for 10 stickers. Count in 10s: 10, 20, 30, 40.' },
          { type: 'widget', text: 'On Monday, Mr Lim sold 15 durians and 10 apples.', ask: 'Draw them on the graph.',
            widget: live({ title: 'Fruits sold on Monday', noun: ['fruit', 'fruits'], key: 5, rows: [fr('Durians', 0), fr('Apples', 0)], data: [15, 10], hideValue: true }),
            hint: 'Read the key. Count in that number as you tap +, and stop when you reach the number sold.',
            why: 'Each picture stands for 5 fruits. 15 durians: 5, 10, 15, so 3 pictures. 10 apples: 5, 10, so 2 pictures.' },
          { type: 'choice', text: 'Siti made this picture graph. She forgot to draw the key.', fig: fig(Object.assign({ noKey: true }, SPORTS)),
            ask: 'Can you tell how many children like football?', keep: true,
            options: ['Yes. 4 children like football.', 'Yes. 8 children like football.', 'No. Without a key, we do not know what 1 picture stands for.'], answer: 2,
            wrong: { 0: 'That is true only if each face stands for 1 child. Is there a key that says so?', 1: 'That is true only if each face stands for 2 children. Where does the graph say that?' },
            hint: 'Look under the graph. What is missing?',
            why: 'Each face could stand for 1, 2, 5 or 10 children. Without the key, we cannot tell.' },
          { type: 'choice', text: 'Part of this key is missing. The 3 faces for football stand for 15 children.',
            fig: fig(Object.assign({}, SPORTS, { key: '?', rows: [['Football', 3], ['Swimming', 4]] })),
            ask: 'What does each face stand for?', options: ['3', '5', '15'], answer: 1, cols: true, big: true,
            wrong: { 0: '3 is the number of faces. What do you count in, 3 times, to reach 15?', 2: '15 is what all 3 faces stand for together. What does 1 face stand for?' },
            hint: 'Try counting in 2s, then in 5s, then in 10s. Which one reaches 15 in 3 counts?',
            why: 'Count in 5s: 5, 10, 15. That is 3 faces, so each face stands for 5 children.' },
        ],
        takeaways: ['The key tells you what 1 picture stands for.', 'Read the key before you count the pictures.', 'If each picture stands for 5, count in 5s: 3 pictures stand for 15.'],
        say: { prompt: 'In your own words: why must you read the key?', ref: 'The key tells me what 1 picture stands for. If each picture stands for 2, then 4 pictures stand for 8, not 4.' },
      },
      {
        id: 'make', title: 'Making a picture graph', mins: 5,
        goal: 'Make a picture graph from a list or a tally, with the right number of pictures.',
        screens: [
          { type: 'widget', text: 'Class 2A chose their favourite fruits. Here is the list.', fig: list('Our favourite fruits', ['Fruit', 'Children'], FAVFRUIT),
            ask: 'Make the picture graph. Each face stands for 1 child.',
            widget: live({ title: 'Our favourite fruits', icon: 'face', noun: KID, key: 1, rows: FAVFRUIT.map(([n]) => [n, 0]), data: FAVFRUIT.map(([, v]) => v) }),
            hint: 'Do one row at a time. Tap + once for each child in the list.',
            why: 'Apples 4, bananas 2, mangoes 5 and durians 3. Each face stands for 1 child, so each row has that many faces.' },
          { type: 'say', title: 'Making a picture graph',
            text: 'Give the graph a title. Draw one row for each group. Use the same picture and the same size, and line them up. Add a key.',
            fig: fig({ title: 'Our favourite fruits', icon: 'face', noun: KID, key: 1, tags: true, rows: FAVFRUIT }) },
          { type: 'choice', text: 'Ben drew this graph of the pets his friends have.',
            fig: fig({ title: 'Our pets', icon: 'face', noun: KID, key: 1, rows: [['Cats', 3, { spread: 2 }], ['Dogs', 4]] }),
            ask: 'Which pet do more children have?', options: ['Cats', 'Dogs'], answer: 1, cols: true, big: true,
            wrong: { 0: 'The cats row looks longer, because the faces are far apart. Count the faces in each row.' },
            hint: 'Count the faces. In this graph, the length can trick you.',
            why: 'Dogs has 4 faces and cats has 3. Ben did not line the faces up, so his graph is hard to read. Pictures in a graph should line up.' },
          { type: 'widget', text: 'The canteen sold these drinks at recess.', fig: list('Drinks sold at recess', ['Drink', 'Number sold'], DRINKS),
            ask: 'Make the graph. Each cup stands for 2 drinks.',
            widget: live({ title: 'Drinks sold at recess', icon: 'cup', noun: ['drink', 'drinks'], key: 2, rows: DRINKS.map(([n]) => [n, 0]), data: DRINKS.map(([, v]) => v) }),
            hint: 'Count in 2s as you tap +. Stop when you reach the number in the list.',
            why: '6 drinks is 3 cups, 4 drinks is 2 cups and 8 drinks is 4 cups, because each cup stands for 2.' },
          { type: 'choice', text: 'Nas is making this graph. 10 children chose swimming.',
            fig: fig(Object.assign({}, SPORTS, { key: 2, rows: [['Football', 3], ['Swimming', 0]] })),
            ask: 'How many faces should she draw in the Swimming row?', options: ['5', '10', '12', '8'], answer: 0, cols: true, big: true,
            wrong: { 1: '10 faces would be right if each face stood for 1 child. Read the key.', 2: 'The 2 in the key is not added on. It tells you what each face stands for.', 3: 'Count in 2s, once for each face: 2, 4, 6, 8. Is that 10 yet?' },
            hint: 'Count in 2s up to 10. How many counts is that?',
            why: '2, 4, 6, 8, 10: that is 5 counts. So Nas draws 5 faces.' },
          { type: 'number', text: `In a ${term('tally')}, each line stands for 1. A line across 4 lines makes a group of 5.`,
            fig: list('Children who chose football', null, [['Football', 7]], true),
            ask: 'How many children chose football?', answer: 7,
            wrong: { 2: 'That counts only the lines after the group. The group with a line across is 5.', 6: 'The group has 4 lines and a line across: that is 5. Count on from 5.', 5: 'That is the group. Count on with the lines after it.' },
            hint: 'The group with a line across is 5. Count on from there.',
            why: 'The group is 5. Then 6, 7. So 7 children chose football.' },
          { type: 'widget', text: 'Class 2C voted for a class outing. Here is their tally.', fig: list('Where shall we go?', ['Place', 'Votes'], OUTING, true),
            ask: 'Make the graph. Each face stands for 5 children.',
            widget: live({ title: 'Where shall we go?', icon: 'face', noun: KID, key: 5, rows: OUTING.map(([n]) => [n, 0]), data: OUTING.map(([, v]) => v), hideValue: true }),
            hint: 'Look at the groups of 5 in the tally.',
            why: 'Each group of 5 in the tally becomes 1 face. Zoo 15 is 3 faces, beach 10 is 2 faces and museum 5 is 1 face.' },
          { type: 'choice', text: 'Ravi made a graph from this list: Bus 8, Car 4, MRT 6.',
            fig: fig({ title: 'How we come to school', icon: 'face', noun: KID, key: 2, rows: [['Bus', 4], ['Car', 4], ['MRT', 3]] }),
            ask: 'Which row did Ravi get wrong?', options: ['Bus', 'Car', 'MRT'], answer: 1, cols: true,
            wrong: { 0: 'Bus has 4 faces. Count in 2s: 2, 4, 6, 8. Does that match the list?', 2: 'MRT has 3 faces. Count in 2s: 2, 4, 6. Does that match the list?' },
            hint: 'Count each row in 2s. Compare it with the list.',
            why: 'The Car row has 4 faces, which stand for 8 children. The list says 4, so it needs only 2 faces.' },
          { type: 'widget', text: 'The list: Bus 8, Car 4, MRT 6.', ask: 'Fix Ravi’s graph so it matches the list.',
            widget: live({ title: 'How we come to school', icon: 'face', noun: KID, key: 2, rows: [['Bus', 4], ['Car', 4], ['MRT', 3]], data: [8, 4, 6] }),
            hint: 'Only one row is wrong. Count it in 2s and take faces away.',
            why: 'Car needs to show 4 children. Each face stands for 2, so 2 faces: 2, 4.' },
        ],
        takeaways: ['Draw one row for each group, with the same picture and the same size.', 'Line the pictures up, so the rows are easy to compare.', 'If each picture stands for 2, count in 2s to find how many pictures to draw.'],
        say: { prompt: 'In your own words: each face stands for 5 children. How do you show 15 children?', ref: 'Count in 5s: 5, 10, 15. That is 3 counts, so I draw 3 faces.' },
      },
      {
        id: 'answer', title: 'Answering questions', mins: 5,
        goal: 'Use a picture graph to find how many more, how many fewer and how many altogether.',
        screens: [
          { type: 'number', text: 'Four friends drew the books they read this week.', fig: fig(Object.assign({ hl: [1, 2] }, READ)),
            ask: 'How many more books did Ali read than Mei?', answer: 6,
            wrong: { 3: 'Ali has 3 more pictures than Mei. What does each picture stand for?', 14: 'That adds them. How many more means find the difference.', 7: 'That adds the pictures. How many more means find the difference.' },
            hint: 'Use the key to find how many books each one read. Then compare.',
            why: 'Ali read 10 books and Mei read 4. 10 − 4 = 6. Or: Ali has 3 extra pictures, and 3 pictures stand for 6 books.' },
          { type: 'say', title: 'How many more',
            text: 'To find how many more, use the key to find each number. Then take the smaller number from the bigger one.',
            fig: fig(Object.assign({ hl: [1, 2], values: true }, READ)) },
          { type: 'number', fig: fig(Object.assign({ hl: [0, 3] }, READ)),
            ask: 'How many fewer books did Raj read than Nas?', answer: 2,
            wrong: { 1: 'Raj has 1 picture fewer than Nas. What does 1 picture stand for?', 14: 'That adds them. How many fewer also means find the difference.' },
            hint: 'How many fewer also means find the difference. Use the key first.',
            why: 'Nas read 8 books and Raj read 6. 8 − 6 = 2, so Raj read 2 fewer.' },
          { type: 'number', fig: fig(Object.assign({ hl: [0, 2] }, READ)),
            ask: 'How many books did Nas and Mei read altogether?', answer: 12,
            wrong: { 6: 'That is the number of pictures. Use the key.', 4: 'That is the difference. Altogether means put them together.', 8: 'That is Nas on her own. Add Mei’s books too.' },
            hint: 'Use the key to find each number, then add.',
            why: 'Nas read 8 and Mei read 4. 8 + 4 = 12. Or count all 6 pictures in 2s.' },
          { type: 'choice', ask: 'Which of these questions needs a take away?',
            options: ['How many more books did Raj read than Mei?', 'How many books did Raj and Mei read altogether?', 'How many books did Raj read?'], answer: 0,
            wrong: { 1: 'Altogether means put together. That needs adding.', 2: 'That is read from one row, with the key. Nothing is taken away.' },
            hint: 'Look for the question that compares two rows.',
            why: '“How many more” compares two rows. We take the smaller number from the bigger one.' },
          { type: 'widget', text: 'Mei reads 4 more books this week.', ask: 'Show it on the graph.',
            widget: live(Object.assign({}, READ, { data: [8, 10, 8, 6], secret: true })),
            hint: 'Read the key. How many pictures stand for 4 books?',
            why: 'Each picture stands for 2 books, so 4 books is 2 more pictures. Mei now has 4 pictures, which stand for 8 books.' },
          { type: 'number', text: 'This graph goes up. Read the key.', fig: fig(SATURDAY),
            ask: 'How many more oranges than bananas were sold?', answer: 15,
            wrong: { 3: 'That is the difference in pictures. What does each picture stand for?', 45: 'That adds them. How many more means find the difference.', 30: 'That is all the oranges. Take away the bananas.' },
            hint: 'Use the key to find each number. Then take the smaller from the bigger.',
            why: 'Oranges: 5, 10, 15, 20, 25, 30. Bananas: 5, 10, 15. 30 − 15 = 15.' },
          { type: 'number', fig: fig(SATURDAY),
            ask: 'How many apples and durians were sold altogether?', answer: 45,
            wrong: { 9: 'That is the number of pictures. Use the key.', 5: 'That is the difference. Altogether means put them together.' },
            hint: 'Find each number with the key, then add.',
            why: 'Apples: 20. Durians: 25. 20 + 25 = 45. Or count all 9 pictures in 5s.' },
          { type: 'choice', fig: fig(SATURDAY),
            ask: 'Which sentence is true?',
            options: ['More durians than apples were sold.', 'Fewer oranges than bananas were sold.', 'The same number of apples and bananas were sold.'], answer: 0,
            wrong: { 1: 'Look at the two columns. Which one is taller?', 2: 'Count the pictures in each column. Are they the same?' },
            hint: 'Check each sentence against the graph.',
            why: 'Durians have 5 pictures and apples have 4, so more durians were sold: 25 and 20.' },
        ],
        takeaways: ['How many more, or how many fewer: find the difference.', 'Altogether: add the numbers.', 'Use the key to find each number first.'],
        say: { prompt: 'In your own words: how do you find how many more from a picture graph?', ref: 'Use the key to find the two numbers. Then take the smaller number from the bigger one.' },
      },
    ],
    keyIdeas: [
      { id: 'graph', text: 'A <b>picture graph</b> uses pictures to show how many there are in each group. The title says what it is about.', say: 'What does a picture graph show?',
        fig: fig(SCHOOL) },
      { id: 'key', text: 'The <b>key</b> tells you what 1 picture stands for. Read the key before you count.', say: 'What does the key tell you?',
        fig: fig(CLUBS) },
      { id: 'count', text: 'If each picture stands for 2, <b>count in 2s</b>: 3 pictures stand for 6. If each stands for 5, count in 5s. If each stands for 10, count in 10s.', say: 'Each picture stands for 5. What do 3 pictures stand for?' },
      { id: 'most', text: 'The <b>longest row</b> shows the most. The shortest row shows the fewest.', say: 'How do you find the group with the most?' },
      { id: 'make', text: 'To <b>make</b> a picture graph, draw one row for each group. Use the same picture and the same size, and line them up.', say: 'How should the pictures in a graph be drawn?' },
      { id: 'more', text: '<b>How many more</b>: find each number, then take the smaller from the bigger. <b>Altogether</b>: add.', say: 'How do you find how many more?' },
    ],
    glossary: [
      { term: 'picture graph', def: 'A graph that uses pictures to show how many there are in each group.' },
      { term: 'title', def: 'The words at the top of a graph. They say what the graph is about.' },
      { term: 'key', def: 'The line that tells you what 1 picture stands for, such as “Each face stands for 2 children.”' },
      { term: 'tally', def: 'A way to count with lines. Each line is 1, and a line across 4 lines makes a group of 5.' },
      { term: 'most', def: 'The biggest number. In a picture graph, it is the longest row.' },
      { term: 'fewest', def: 'The smallest number. In a picture graph, it is the shortest row.' },
    ],
    quiz: [
      { type: 'choice', lesson: 'read', fig: fig(COLOURS), ask: 'Which colour did the most children choose?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1, cols: true,
        why: 'Blue has the longest row, with 6 faces.' },
      { type: 'number', lesson: 'read', fig: fig(COLOURS), ask: 'How many children chose yellow?', answer: 5,
        why: 'There are 5 faces in the Yellow row, and each face stands for 1 child.' },
      { type: 'number', lesson: 'key', fig: fig(STARS), ask: 'How many stars did Lily earn?', answer: 10,
        why: 'Each star stands for 2 stars. Count in 2s: 2, 4, 6, 8, 10.' },
      { type: 'number', lesson: 'key', fig: fig(SCHOOL5), ask: 'How many children come by MRT?', answer: 20,
        why: 'Each face stands for 5 children. Count in 5s: 5, 10, 15, 20.' },
      { type: 'choice', lesson: 'make', text: 'Each picture stands for 5 books. Mei read 20 books.', ask: 'How many pictures should she draw?', options: ['4', '20', '5', '25'], answer: 0, cols: true, big: true,
        why: 'Count in 5s: 5, 10, 15, 20. That is 4 counts, so she draws 4 pictures.' },
      { type: 'number', lesson: 'make', fig: list('Children who chose swimming', null, [['Swimming', 12]], true), ask: 'How many children does this tally show?', answer: 12,
        why: 'Two groups of 5 make 10. Then 11, 12.' },
      { type: 'number', lesson: 'answer', fig: fig(READ), ask: 'How many more books did Ali read than Raj?', answer: 4,
        why: 'Ali read 10 books and Raj read 6. 10 − 6 = 4.' },
      { type: 'number', lesson: 'answer', fig: fig(CANTEEN), ask: 'How many drinks of juice and water were sold altogether?', answer: 70,
        why: 'Juice: 50. Water: 20. 50 + 20 = 70.' },
    ],
    explain: [
      { q: 'A picture graph has 4 faces in the Bus row. Ken says 4 children come by bus. Mei says it depends on the key. Who is right? Tell me why.',
        points: ['Mei is right.', 'The key tells you what 1 picture stands for.', 'If each face stands for 2 children, 4 faces stand for 8 children.', 'Ken counted the faces and forgot the key.'],
        model: 'Mei is right. The key tells us what 1 face stands for. If each face stands for 2 children, the 4 faces stand for 8 children, not 4. Ken counted the faces but forgot the key.' },
      { q: 'In Ben’s picture graph, the faces in one row are far apart. In another row they are close together. Why is his graph hard to read? Tell me why.',
        points: ['The pictures do not line up.', 'A row can look longer without having more pictures.', 'The pictures should be the same size and lined up.', 'Then the longest row really shows the most.'],
        model: 'His graph is hard to read because the faces do not line up. A row with faces far apart looks longer, even if it has fewer faces. If the pictures are the same size and lined up, the longest row shows the most.' },
    ],
    simulate: [
      { title: 'Build a picture graph', intro: 'Tap + and − to add or take away pictures. Tap a number in the key to change what 1 picture stands for.',
        widget: { type: 'pgr-graph', title: 'Fruits sold today', noun: ['fruit', 'fruits'], key: 2, keys: [1, 2, 5, 10], max: 6, rows: [fr('Apples', 2), fr('Oranges', 3), fr('Bananas', 1), fr('Durians', 4)] },
        prompts: ['Make the apples row show 10 apples when each picture stands for 2. Then do it when each picture stands for 5.', 'Change the key from 2 to 10. Do the pictures change? Do the numbers change?', 'Make bananas the most and durians the fewest.'] },
      { title: 'Read the graph', intro: 'Read the key first, then answer.',
        screens: [
          { type: 'number', fig: fig(SCHOOL2), ask: 'How many children come by bus?', answer: 8, hint: 'Read the key. Count in that number for each face.', why: 'Each face stands for 2 children. 2, 4, 6, 8.' },
          { type: 'choice', fig: fig(SCHOOL2), ask: 'Which way do the fewest children come?', options: ['Bus', 'Car', 'MRT', 'Walk'], answer: 1, cols: true, hint: 'Look for the shortest row.', why: 'Car is the shortest row, with 2 faces: 4 children.' },
          { type: 'number', fig: fig(SATURDAY), ask: 'How many bananas were sold?', answer: 15, hint: 'Each picture stands for 5. Count in 5s.', why: '5, 10, 15. 15 bananas were sold.' },
          { type: 'number', fig: fig(SATURDAY), ask: 'How many more durians than apples were sold?', answer: 5, hint: 'Find each number with the key, then take away.', why: 'Durians: 25. Apples: 20. 25 − 20 = 5.' },
          { type: 'number', fig: fig(STICKERS), ask: 'How many stickers did the three children collect altogether?', answer: 90, hint: 'Count all the stars in 10s.', why: 'There are 9 stars. 10, 20, 30, and on to 90.' },
        ] },
      { title: 'Make the graph', intro: 'Make each graph from the list. Read the key first.',
        screens: [
          { type: 'widget', fig: list('Pets we have', ['Pet', 'Children'], [['Cats', 3], ['Dogs', 5], ['Fish', 2]]), ask: 'Make the graph. Each face stands for 1 child.',
            widget: live({ title: 'Pets we have', icon: 'face', noun: KID, key: 1, rows: [['Cats', 0], ['Dogs', 0], ['Fish', 0]], data: [3, 5, 2] }),
            hint: 'Tap + once for each child.', why: 'Cats 3 faces, dogs 5 faces, fish 2 faces.' },
          { type: 'widget', fig: list('Stars we earned', ['Child', 'Stars'], [['Lily', 8], ['Sam', 4], ['Ava', 6]]), ask: 'Make the graph. Each star stands for 2 stars.',
            widget: live({ title: 'Stars we earned', icon: 'star', noun: ['star', 'stars'], key: 2, rows: [['Lily', 0], ['Sam', 0], ['Ava', 0]], data: [8, 4, 6] }),
            hint: 'Count in 2s as you tap +.', why: '8 is 4 pictures, 4 is 2 pictures and 6 is 3 pictures.' },
          { type: 'widget', fig: list('Stickers we collected', ['Child', 'Stickers'], [['Nas', 30], ['Ali', 50]]), ask: 'Make the graph. Each star stands for 10 stickers.',
            widget: live({ title: 'Stickers we collected', icon: 'star', noun: ['sticker', 'stickers'], key: 10, rows: [['Nas', 0], ['Ali', 0]], data: [30, 50], hideValue: true }),
            hint: 'Count in 10s as you tap +.', why: '30 is 3 stars and 50 is 5 stars, because each star stands for 10.' },
          { type: 'choice', text: 'Each picture stands for 2.', ask: 'How many pictures show 12?', options: ['6', '12', '14', '10'], answer: 0, cols: true, big: true,
            hint: 'Count in 2s up to 12. How many counts is that?', why: '2, 4, 6, 8, 10, 12: that is 6 counts, so 6 pictures.' },
        ] },
    ],
  });
})();
