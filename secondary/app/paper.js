/* =========================================================
   Secondary Studio: questions in parts
   The way a paper asks: one situation, a table or a graph, and then
   parts (a), (b), (c) that build on it, each with its marks. Some
   parts are read off the data, some are worked out, and at least one
   is written in sentences.

   A topic file lists them in `paper`:
     { id, title, uses: [lesson ids], stem: ['...'], fig: {...},
       parts: [
         { kind: 'read', marks: 1, type: 'number', ask, answer, unit, why, lesson },
         { kind: 'work', marks: 2, type: 'number', ask, answer, why, lesson,
           slips: [{ v: 6, marks: 1, say: 'what went wrong' }] },
         { kind: 'explain', marks: 2, type: 'write', ask, points: ['', ''], model, lesson },
       ] }

   - One go at each part, as in an exam. A `slip` is a wrong number with
     a known cause: it names the mistake, and may still earn a mark for
     the method.
   - A written part shows its marking points after he has written, and
     he ticks the ones his answer makes: one point, one mark.
   - The table or graph stays on the screen for every part. The opening
     text folds away after the first screen, one tap away.
   - `sources: true` marks a question built on historical sources; a part
     may carry its own `fig`, with only the sources it needs.
   Route: #/paper/<topic>/<id>. Storage: paper/<topic>:<id> (the last
   go, the best, how many) and paper/draft:<topic>:<id> (half done).

   Figures: { type: 'datatable' }, { type: 'datagraph' } and
   { type: 'sheet', of: [...] } for more than one.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, P = S.progress, el = S.el, esc = S.esc;
  const KIND = { read: 'Read the data', work: 'Work it out', explain: 'Explain', judge: 'Judge a claim' };
  const label = (q, p) => (q.sources && p.kind === 'read' ? 'Read the source' : KIND[p.kind]);
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const letter = (k) => `(${'abcdefgh'[k]})`;
  const strip = (h) => String(h).replace(/<[^>]+>/g, '');

  /* ---------- the questions ---------- */
  const list = (tid) => ((S.TOPICS[tid] || {}).paper || []);
  const find = (tid, id) => list(tid).find((q) => q.id === id) || null;
  const total = (q) => q.parts.reduce((a, p) => a + p.marks, 0);
  const mins = (q) => Math.max(5, total(q) + 2);
  const key = (tid, id) => `${tid}:${id}`;
  const rec = (tid, id) => S.store.get('paper', key(tid, id), null);
  const draftOf = (tid, id) => S.store.get('paper', 'draft:' + key(tid, id), null);
  /** Every lesson it leans on is done. */
  const ready = (tid, q) => (q.uses || []).every((l) => P.done(tid, l));
  /** The questions he could sit now and has not: the topic he worked on last comes first. */
  function waiting() {
    const last = S.store.get('me', 'last', ''), out = [];
    Object.keys(S.TOPICS).forEach((tid) => list(tid).forEach((q) => { if (ready(tid, q) && !rec(tid, q.id)) out.push({ tid, q, draft: !!draftOf(tid, q.id) }); }));
    return out.sort((a, b) => (b.draft - a.draft) || ((b.tid === last) - (a.tid === last)));
  }

  /* ---------- where it is offered ---------- */
  function panel(tid) {
    const qs = list(tid); if (!qs.length) return '';
    const T = S.TOPICS[tid];
    return `<div class="panel pp-panel"><h3>${qs.length === 1 ? 'A question in parts' : 'Questions in parts'}</h3><p class="meta">The way a paper asks: ${qs.length === 1 ? 'one situation' : 'each on one situation'}, ${qs[0].sources ? 'with sources to read' : 'with a table, a graph or a figure'}, and parts that build on it. One go at each part.</p>
      ${qs.map((q) => {
    const r = rec(tid, q.id), d = draftOf(tid, q.id), need = (q.uses || []).filter((l) => !P.done(tid, l)).map((l) => (T.lessons.find((L) => L.id === l) || {}).title).filter(Boolean);
    return `<div class="pp-row"><div><b>${esc(q.title)}</b><span class="small">${plural(q.parts.length, 'part')}, ${plural(total(q), 'mark')}, about ${mins(q)} minutes.${r ? ` Last time: ${r.got} of ${total(q)}.${r.best > r.got ? ` Best: ${r.best}.` : ''}` : ''}${need.length && !r ? ` It uses ${need.length === 1 ? 'a lesson' : 'lessons'} you have not done yet: ${need.map(esc).join(', ')}.` : ''}</span></div><a class="btn ${need.length && !r ? '' : 'subj'}" href="#/paper/${tid}/${q.id}">${d ? 'Continue' : r ? 'Take it again' : 'Start'}</a></div>`;
  }).join('')}</div>`;
  }
  /** The home page's card, when one is waiting. */
  function card() {
    const w = waiting()[0]; if (!w) return '';
    const t = S.cat.topic(w.tid), q = w.q;
    return `<a class="sheet hm-q s-${t.subject}" href="#/paper/${w.tid}/${q.id}"><span class="k">${w.draft ? 'Your question in parts, half done' : 'A question in parts'} · ${esc(S.cat.subject(t.subject).name)}, ${esc(t.name)}</span><q>${esc(q.title)}</q><span class="meta">${plural(q.parts.length, 'part')}, ${plural(total(q), 'mark')}, about ${mins(q)} minutes. You have done every lesson it needs.</span></a>`;
  }
  /** After a lesson: the question that this lesson has just opened, if any. */
  function opened(tid, lid) {
    const q = list(tid).find((x) => (x.uses || []).includes(lid) && ready(tid, x) && !rec(tid, x.id));
    return q ? `<p class="small"><a href="#/paper/${tid}/${q.id}">Try a question in parts: ${esc(q.title)}</a>. You now have every lesson it needs.</p>` : '';
  }

  /* ---------- sitting it ---------- */
  function view(host, tid, id) {
    const t = S.cat.topic(tid), T = S.TOPICS[tid], q = find(tid, id);
    if (!t || !q) { location.hash = t ? `#/t/${tid}/quiz` : '#/'; return null; }
    const of = q.parts.map((p) => p.marks), d = draftOf(tid, id);
    const got = q.parts.map((_, k) => (d && d.got ? d.got[k] : null)), n0 = got.findIndex((g) => g == null);
    const stem = [].concat(q.stem);
    const intro = { type: 'say', title: `${esc(t.name)} · ${plural(total(q), 'mark')}`, text: stem, fig: q.fig,
      below: `<div class="pp-parts"><div class="lab">Read every part before you start</div><ol>${q.parts.map((p, k) => `<li><span class="l">${letter(k)}</span><span>${p.ask}</span><span class="m1">${plural(p.marks, 'mark')}</span></li>`).join('')}</ol></div>` };
    const screens = [intro].concat(q.parts.map((p, k) => Object.assign({}, p, {
      type: p.type === 'write' ? 'mixwrite' : p.type, open: p.type === 'write' || undefined,
      title: `Part ${letter(k)} · ${plural(p.marks, 'mark')}`,
      text: null, above: `<details class="pp-stem"><summary>Read the opening again</summary>${stem.map((x) => `<p>${x}</p>`).join('')}</details>`,
      fig: p.fig || q.fig, noMarks: true, topic: t.name, subjectName: S.cat.subject(t.subject).name,
      below: undefined,
      said: (ticks) => { const m = Math.min(ticks, p.marks); return { head: `${m} of ${plural(p.marks, 'mark')}.`, msg: m === p.marks ? 'Every marking point is there.' : `Compare with a full answer: ${p.model}` }; },
    })));
    const save = (i) => S.store.set('paper', 'draft:' + key(tid, id), { i, got: got.slice() });
    const all = total(q), was = rec(tid, id), sumOf = () => got.reduce((a, g) => a + (g || 0), 0);
    let done = false;
    const mark = (k, m) => {
      if (k < 0 || got[k] != null) return;
      got[k] = m;
      if (got.some((g) => g == null)) return save(k + 1);
      done = true; // the last part is marked: keep the result now, even if he closes the page on the reason
      S.store.set('paper', key(tid, id), { at: new Date().toISOString(), got: sumOf(), of: all, parts: got.slice(), best: Math.max(sumOf(), was ? was.best : 0), n: (was ? was.n : 0) + 1 });
      S.store.set('paper', 'draft:' + key(tid, id), null);
    };
    S.store.set('me', 'last', tid);
    return S.play(host, {
      subject: t.subject, title: q.title, mode: 'quiz', screens, start: d && n0 > 0 ? n0 + 1 : 0,
      onMark: (ok, i, r) => mark(i - 1, ok ? of[i - 1] : Math.min(of[i - 1], (r && r.part) || 0)),
      onNote: (r, i) => { if (i > 0) mark(i - 1, Math.min(of[i - 1], r.ticks || 0)); },
      onExit: () => { if (!done && got.every((g) => g == null)) S.store.set('paper', 'draft:' + key(tid, id), null); location.hash = `#/t/${tid}/quiz`; },
      onDone(res, ui) {
        const sum = sumOf();
        const less = [...new Set(q.parts.filter((p, k) => got[k] < p.marks).map((p) => p.lesson).filter(Boolean))].map((l) => T.lessons.find((L) => L.id === l)).filter(Boolean);
        ui.screen.innerHTML = `<div><div class="ls-title">${esc(t.name)} · question in parts</div><h1>${sum} of ${all}</h1></div>
          <p class="ls-text">${sum === all ? 'Full marks. You read the evidence, used it and put the reasoning into words, which is what a paper asks for.' : 'Marks go one at a time in a paper too. Look at which part cost you, and why.'}${was && was.best < sum ? ` That is ${plural(sum - was.best, 'mark')} better than before.` : ''}</p>
          <ul class="pp-res">${q.parts.map((p, k) => `<li class="${got[k] === p.marks ? 'full' : ''}"><span class="l">${letter(k)}</span><span><b>${label(q, p)}</b><span class="small">${strip(p.ask)}</span></span><span class="m1">${got[k]} of ${p.marks}</span></li>`).join('')}</ul>
          ${less.length ? `<div><div class="lab">Worth going through again</div><ul class="take">${less.map((L) => `<li><a href="#/l/${tid}/${L.id}">${esc(L.title)}</a></li>`).join('')}</ul></div>` : ''}`;
        ui.acts.appendChild(ui.btn('Back to the topic', 'subj main', ui.leave));
      },
    });
  }

  /* ---------- figures: a table of data ---------- */
  S.widget('datatable', (host, cfg) => {
    host.classList.add('dt-host');
    host.appendChild(el('div', 'dt-w', `<table class="dt${cfg.words ? ' dt-words' : ''}"${cfg.aria ? ` aria-label="${esc(cfg.aria)}"` : ''}>${cfg.title ? `<caption>${cfg.title}</caption>` : ''}<thead><tr>${cfg.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${cfg.rows.map((r) => `<tr>${r.map((v, k) => (k ? `<td>${v}</td>` : `<th scope="row">${v}</th>`)).join('')}</tr>`).join('')}</tbody></table>`));
    return {};
  });

  /* ---------- figures: a graph to read values from ----------
     { x: { label, to, step, minor }, y: {...}, lines: [{ name, pts: [[x, y]], smooth, dots, tag: [x, y, anchor] }] }
     The grid is drawn finely on purpose: reading a value off it is part of the question. Lines differ in colour, dash and
     marker, and each carries its name beside it. */
  S.widget('datagraph', (host, cfg) => {
    const W = 340, L = 38, R = 14, T = 30, B = 40, H = cfg.h || 250, X = cfg.x, Y = cfg.y;
    const x0 = X.from || 0, y0 = Y.from || 0, px = (v) => L + ((v - x0) / (X.to - x0)) * (W - L - R), py = (v) => T + H - ((v - y0) / (Y.to - y0)) * H;
    const ticks = (a, s) => { const o = []; for (let v = a.from || 0; v <= a.to + 1e-9; v += s) o.push(+v.toFixed(6)); return o; };
    const num = (v) => String(v).replace('-', '−');
    let g = '';
    const rules = (a, s, cls, across) => ticks(a, s).forEach((v) => { g += across ? `<line class="${cls}" x1="${L}" x2="${W - R}" y1="${py(v)}" y2="${py(v)}"/>` : `<line class="${cls}" y1="${T}" y2="${T + H}" x1="${px(v)}" x2="${px(v)}"/>`; });
    if (X.minor) rules(X, X.minor, 'dg-n', false); if (Y.minor) rules(Y, Y.minor, 'dg-n', true);
    rules(X, X.step, 'dg-g', false); rules(Y, Y.step, 'dg-g', true);
    ticks(X, X.step).forEach((v) => { g += `<text class="dg-t" x="${px(v)}" y="${T + H + 16}" text-anchor="middle">${num(v)}</text>`; });
    ticks(Y, Y.step).forEach((v) => { g += `<text class="dg-t" x="${L - 7}" y="${py(v) + 4}" text-anchor="end">${num(v)}</text>`; });
    g += `<path class="dg-a" d="M${L} ${T}V${T + H}H${W - R}"/><text class="dg-l" x="${L - 30}" y="${T - 14}">${Y.label}</text><text class="dg-l" x="${W - R}" y="${T + H + 34}" text-anchor="end">${X.label}</text>`;
    /** A smooth line that never bulges past its points (monotone cubic). */
    const curve = (p) => {
      const n = p.length, m = p.slice(1).map((b, i) => (b[1] - p[i][1]) / (b[0] - p[i][0])), s = p.map((_, i) => (i === 0 ? m[0] : i === n - 1 ? m[n - 2] : m[i - 1] * m[i] <= 0 ? 0 : (2 * m[i - 1] * m[i]) / (m[i - 1] + m[i])));
      return p.map((b, i) => { if (!i) return `M${b[0]} ${b[1]}`; const a = p[i - 1], h = (b[0] - a[0]) / 3; return `C${a[0] + h} ${a[1] + h * s[i - 1]} ${b[0] - h} ${b[1] - h * s[i]} ${b[0]} ${b[1]}`; }).join('');
    };
    (cfg.lines || []).forEach((l, k) => {
      const p = l.pts.map(([a, b]) => [+px(a).toFixed(2), +py(b).toFixed(2)]);
      g += `<path class="dg-s s${k}" d="${l.smooth ? curve(p) : 'M' + p.map((q) => q.join(' ')).join('L')}"/>`;
      if (l.dots) p.forEach(([a, b]) => { g += k === 0 ? `<circle class="dg-d s0" cx="${a}" cy="${b}" r="4"/>` : k === 1 ? `<rect class="dg-d s1" x="${a - 4}" y="${b - 4}" width="8" height="8"/>` : `<path class="dg-d s2" d="M${a} ${b - 5}l5 9h-10z"/>`; });
    });
    (cfg.lines || []).forEach((l) => { if (l.name && l.tag) g += `<text class="dg-k" x="${px(l.tag[0])}" y="${py(l.tag[1])}" text-anchor="${l.tag[2] || 'start'}">${l.name}</text>`; });
    const words = cfg.aria || `Graph of ${strip(Y.label)} against ${strip(X.label)}. ${(cfg.lines || []).map((l) => `${l.name ? strip(l.name) + ': ' : ''}${l.pts.map(([a, b]) => `${b} at ${a}`).join(', ')}`).join('. ')}`;
    host.appendChild(el('div', 'dg', `<svg viewBox="0 0 ${W} ${T + H + B}" role="img" aria-label="${esc(words)}">${g}</svg>`));
    return {};
  });
  S.widget('sheet', (host, cfg, ctx) => {
    const w = el('div', 'pp-sheet'); host.classList.add('pp-bare'); host.appendChild(w);
    const cs = cfg.of.map((f) => { const b = el('div', 'pp-one'); w.appendChild(b); return S.mountFig(b, f, ctx); });
    return { destroy() { cs.forEach((c) => { if (c && c.destroy) c.destroy(); }); } };
  });

  S.paper = { list, find, total, rec, ready, waiting, panel, card, opened, view, KIND };

  S.css('paper', `
.pp-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center;padding-top:12px;border-top:1px solid var(--line)}
.pp-row>div{display:grid;gap:3px}
.pp-parts{display:grid;gap:10px}
.pp-parts ol,.pp-res{list-style:none;margin:0;padding:0;display:grid;gap:0;border-top:1px solid var(--line)}
.pp-parts li,.pp-res li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:baseline;padding:11px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.45}
.pp-parts .l,.pp-res .l{font-weight:600}
.pp-parts .m1,.pp-res .m1{font:500 14px var(--mono);color:var(--ink2);white-space:nowrap}
.pp-res li>span:nth-child(2){display:grid;gap:2px}
.pp-res li:not(.full) .m1{color:var(--shu)}
.pp-stem{font-size:15.5px;color:var(--ink2)}
.pp-stem summary{cursor:pointer;min-height:32px;display:flex;align-items:center;gap:8px;width:max-content;max-width:100%;list-style:none;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line2)}
.pp-stem summary::-webkit-details-marker{display:none}
.pp-stem[open] summary{margin-bottom:6px}
.pp-stem p+p{margin-top:8px}
.pp-bare{background:none;border:0;padding:0}
.pp-sheet{display:grid;gap:14px}
.pp-one>svg{width:100%;background:var(--paper);border:1px solid var(--line);border-radius:var(--radius)}
.dt-host{padding:6px 14px}
.dt-w{overflow-x:auto}
.dt{width:100%;border-collapse:collapse;font-size:16px;line-height:1.35}
.dt caption{text-align:left;font-weight:600;font-size:15px;padding:8px 0 4px}
.dt th,.dt td{padding:9px 8px;text-align:right;border-bottom:1px solid var(--line);vertical-align:bottom}
.dt th:first-child{text-align:left;padding-left:0}
.dt td:last-child,.dt th:last-child{padding-right:0}
.dt-words th,.dt-words td{text-align:left;vertical-align:top}
.dt thead th{font-weight:600;font-size:14.5px;color:var(--ink2);border-bottom-color:var(--line2)}
.dt tbody th{font-weight:500}
.dt td{font-variant-numeric:tabular-nums}
.dt tbody tr:last-child>*{border-bottom:0}
.dg svg{width:100%;max-width:520px;margin:0 auto}
.dg-n{stroke:var(--line);stroke-width:.5}
.dg-g{stroke:var(--line2);stroke-width:.8}
.dg-a{fill:none;stroke:var(--ink2);stroke-width:1.4}
.dg-t{font:400 12px var(--mono);fill:var(--ink2)}
.dg-l{font:500 13px var(--text);fill:var(--ink)}
.dg-k{font:600 13px var(--text);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.dg-s{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.dg-s.s0{stroke:var(--subj)}
.dg-s.s1{stroke:var(--shu);stroke-dasharray:7 4}
.dg-s.s2{stroke:var(--ink2);stroke-dasharray:2 4}
.dg-d{stroke:var(--paper);stroke-width:1.5}
.dg-d.s0{fill:var(--subj)}.dg-d.s1{fill:var(--shu)}.dg-d.s2{fill:var(--ink2)}
@media (max-width:420px){.pp-row{grid-template-columns:minmax(0,1fr)}.pp-row .btn{justify-self:start}}
`);
})();
