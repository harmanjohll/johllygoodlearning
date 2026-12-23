/* =========================================================
   Secondary Studio: investigations (inquiry based learning)
   An investigation is a lesson in the shape of a real enquiry:
   wonder, plan a fair test, predict, run the experiment and
   record the readings, plot them, find the pattern, explain it
   (Claim, Evidence, Reasoning), use it somewhere new, then ask
   the next question. It runs in the lesson player with one lab
   state (ctx.lab) shared by every screen, so the data he takes
   on the run screen is the data he plots and explains.
   Topic files list them under `investigations`; rigs (the
   apparatus) register with Studio.rig(). See AUTHORING.md.
   Route: #/i/<topic>/<investigation>. Class prefix: iq-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc, clamp = S.clamp, TYPES = S.screenTypes;

  S.rigs = {};
  /** Register a rig: factory(host, cfg, api) -> { read(), at(x), lock(on), destroy() }. api: { lab, changed(), free } */
  S.rig = (name, factory) => { if (S.rigs[name]) console.error(`Studio: two rigs are named ${name}`); S.rigs[name] = factory; };

  S.css('inquiry', `
.iq{display:grid;gap:14px;width:100%;justify-items:stretch}
.iq-rig{display:grid;gap:10px;justify-items:center;width:100%}
.iq-rec{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
.iq-rec .btn{min-width:170px}
.iq-status{font-size:15px;color:var(--ink2);text-align:center;min-height:22px}
.iq-status.bad{color:var(--shu)}
.iq.aim .rg-ctl,.iq.aim .rg-small{display:none}
.iq.aim .q-num{justify-content:center}
.iq-tblw{width:100%;overflow-x:auto}
.iq-tbl{width:100%;border-collapse:collapse;font-size:15px}
.iq-tbl caption{font-size:13.5px;color:var(--ink3);text-align:left;padding-bottom:4px;caption-side:top}
.iq-tbl th{font:600 13.5px/1.3 var(--text);color:var(--ink2);text-align:right;padding:6px 8px;border-bottom:1.5px solid var(--ink3);vertical-align:bottom}
.iq-tbl td{font:500 15.5px var(--mono);font-variant-numeric:tabular-nums;text-align:right;padding:5px 8px;border-bottom:1px solid var(--line);color:var(--ink)}
.iq-tbl td.list{font:400 14px/1.4 var(--mono);text-align:left;white-space:normal;color:var(--ink2)}
.iq-tbl th.list{text-align:left}
.iq-tbl td.dl{white-space:nowrap}
.iq-svg .ax0{stroke:var(--ink2);stroke-width:1.3}
.rdot{position:relative;display:inline-block;line-height:1}
.rdot::after{content:'';position:absolute;left:50%;top:-.2em;width:.22em;height:.22em;margin-left:-.11em;border-radius:50%;background:currentColor}
.iq-tbl td.rmc{width:44px;padding:0}
.iq-tbl tr.new td{background:var(--soft)}
.iq-tbl tr.odd td{color:var(--subj);font-weight:600}
.iq-tbl .rm{appearance:none;width:40px;height:40px;border:0;background:none;color:var(--ink3);cursor:pointer;border-radius:6px;display:grid;place-items:center}
.iq-tbl .rm:hover{background:var(--bg2);color:var(--shu)}
.iq-tbl .rm svg{width:15px;height:15px}
.iq-none{font-size:15px;color:var(--ink3);text-align:center;padding:8px 0}
.iq-svg{width:100%;max-width:520px;height:auto;display:block;margin:0 auto;touch-action:manipulation}
.iq-svg .gmin{stroke:var(--line);stroke-width:.6}
.iq-svg .gmaj{stroke:var(--line2);stroke-width:.9}
.iq-svg .ax{stroke:var(--ink2);stroke-width:1.5;stroke-linecap:square}
.iq-svg text{font:500 12px var(--mono);fill:var(--ink2)}
.iq-svg text.al{font:500 12.5px var(--text);fill:var(--ink)}
.iq-svg .x{stroke:var(--subj);stroke-width:2.3;stroke-linecap:round;fill:none}
.iq-svg .x.bad{stroke:var(--shu)}
.iq-svg .o{stroke:var(--ink);stroke-width:2;fill:none}
.iq-svg .o.bad{stroke:var(--shu)}
.iq-svg .fit.b{stroke-dasharray:7 4}
.iq-svg .faint{opacity:.5}
.iq-svg .same{stroke:var(--ink2);stroke-width:1.3;stroke-dasharray:1.5 4;stroke-linecap:round;fill:none}
.iq-svg text.tag{font:500 11.5px var(--text);fill:var(--ink);stroke:var(--paper);stroke-width:3.2;paint-order:stroke;stroke-linejoin:round}
.iq-svg text.samet{font:500 12px var(--text);fill:var(--ink2);stroke:var(--paper);stroke-width:3.2;paint-order:stroke;stroke-linejoin:round}
.iq-svg .key rect{fill:var(--paper);stroke:var(--line2);stroke-width:1}
.iq-svg .key text{font:500 12px var(--text);fill:var(--ink)}
.iq-svg .fit{stroke:var(--ink);stroke-width:1.7;fill:none;opacity:.75;stroke-linecap:round}
.iq-svg .fit.in{stroke-dasharray:600;stroke-dashoffset:600;animation:iqDraw .9s ease-out forwards}
.iq-svg .hair{stroke:var(--subj);stroke-width:1.1;stroke-dasharray:3 3}
.iq-svg .guide{stroke:var(--shu);stroke-width:1.2;stroke-dasharray:4 3}
.iq-svg .tap{fill:transparent;cursor:crosshair}
.iq-svg:focus{outline:none}
.iq-plot{display:grid;gap:10px;width:100%}
.iq-fit svg{touch-action:none}
.iq-svg .mine{stroke:var(--ink);stroke-width:2;opacity:.9}
.iq-svg .hd{cursor:ns-resize}
.iq-svg .hd .hit{fill:transparent}
.iq-svg .hd .dot{fill:var(--paper);stroke:var(--subj);stroke-width:2.6}
.iq-svg .hd:focus{outline:none}
.iq-svg .hd:focus .dot,.iq-svg .hd.on .dot{fill:var(--subj)}
.iq-plot .stage{position:relative;border-radius:8px}
.iq-plot .stage:focus-within{box-shadow:0 0 0 2px var(--subj)}
.iq-todo{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.iq-todo span{font:500 14px var(--mono);padding:5px 9px;border-radius:6px;border:1.5px solid var(--line2);color:var(--ink2);background:var(--paper)}
.iq-todo span.cur{border-color:var(--subj);color:var(--ink);background:var(--soft)}
.iq-todo span.done{border-color:transparent;color:var(--ink3);background:none}
.iq-you{border-left:3px solid var(--subj);background:var(--paper);border-radius:0 8px 8px 0;padding:10px 14px;font-size:16.5px}
.iq-you>span:first-child{display:block;font-size:13.5px;color:var(--ink3);margin-bottom:2px}
.iq-write{display:grid;gap:10px;width:100%}
.iq-write textarea{min-height:150px;resize:vertical}
.iq-chips{display:flex;flex-wrap:wrap;gap:8px}
.iq-chip{appearance:none;font:500 15px/1.35 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:12px;padding:8px 14px;min-height:44px;cursor:pointer;text-align:left}
.iq-chip:hover{border-color:var(--subj)}
.iq-chip[aria-pressed=true]{background:var(--soft);border-color:var(--subj)}
.iq-cards{display:grid;gap:12px}
.iq-card{display:grid;gap:6px;padding:16px 18px;border-radius:var(--radius);background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);text-decoration:none;color:var(--ink)}
.iq-card:hover{border-color:var(--subj)}
.iq-card .k{font-size:13.5px;color:var(--ink3)}
.iq-card b{font:600 21px/1.2 var(--display)}
.iq-card q{font-size:16px;color:var(--ink2);quotes:none}
.iq-card .go{justify-self:start;margin-top:6px}
.iq-card.iq-follow{margin-left:18px;border-left-style:dashed;padding:12px 16px}
.iq-card.iq-follow b{font-size:18.5px}
.iq-chip .t{display:block;font-size:13px;color:var(--subj);font-weight:600;margin-bottom:3px}
.iq-gate{display:grid;gap:14px;max-width:640px}
.iq-sec{display:grid;gap:12px}
.iq-sec>h2{margin-top:6px}
.iq-book{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.iq-book li{padding:10px 14px;background:var(--paper);border:1px solid var(--line);border-radius:8px;font-size:16px}
.iq-book li span{display:block;font-size:13px;color:var(--ink3)}
.lb{display:grid;gap:28px}
.lb section{display:grid;gap:12px}
.lb-rec{background:var(--paper);border:1px solid var(--line);border-left:4px solid var(--subj);border-radius:var(--radius)}
.lb-rec summary{list-style:none;cursor:pointer;padding:14px 16px;display:grid;gap:4px;min-height:44px}
.lb-rec summary::-webkit-details-marker{display:none}
/* A year of records makes a long page. What is off the screen is laid out only when he scrolls to it. */
.lb .iq-book li,.lb-rec{content-visibility:auto;contain-intrinsic-size:auto 120px}
.lb-th{content-visibility:auto;contain-intrinsic-size:auto 190px}
.lb-rec summary:focus-visible{outline-offset:-3px}
.lb-rec{scroll-margin-top:72px}
.lb-rec summary .k{font-size:13.5px;color:var(--ink3)}
.lb-rec summary b{font:600 20px/1.25 var(--display)}
.lb-rec summary .more{font-size:14px;color:var(--subj);font-weight:500}
.lb-rec[open] summary .more{display:none}
.lb-rec .in{display:grid;gap:12px;padding:0 16px 16px}
.lb-none{font-size:16px;color:var(--ink2)}
.lb-shape{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:16px;display:grid;gap:10px}
.lb-shape .hd{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px}
.lb-shape h3{font:600 19px/1.25 var(--display);margin:0}
.lb-shape .rule{font-size:19px;color:var(--ink)}
.lb-shape p{margin:0;font-size:15.5px;line-height:1.5;color:var(--ink2)}
.lb-ths{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.lb-th{display:grid;gap:6px;align-content:start;text-align:left;background:transparent;border:1px solid var(--line);border-top:3px solid var(--subj);border-radius:10px;padding:8px;font:500 13.5px/1.3 var(--text);color:var(--ink2);cursor:pointer;min-height:44px;text-decoration:none}
.lb-th:hover{border-color:var(--subj)}
.lb-th:focus-visible{outline:2px solid var(--subj);outline-offset:2px}
.lb-th svg{width:100%;height:auto;display:block}
.lb-th .iq-svgw,.lb-th figure{margin:0}
.lb-th.todo{border-style:dashed;border-top-style:solid}
.lb-th.todo .q{font:500 14.5px/1.35 var(--text);color:var(--ink)}
.lb-map{font-size:14.5px;color:var(--subj);font-weight:500;justify-self:start;min-height:44px;display:inline-flex;align-items:center}
.hm-link{font-size:15px;font-weight:500;color:var(--ink2);text-decoration:none;justify-self:start;padding:6px 0;min-height:44px;display:inline-flex;align-items:center}
.hm-link:hover{color:var(--ink)}
.hm-q{display:grid;gap:8px;padding:18px 20px;text-decoration:none;color:var(--ink);border-left:4px solid var(--subj)}
.hm-q:hover{border-color:var(--subj)}
.hm-q .k{font-size:14px;font-weight:600;color:var(--subj)}
.hm-q q{font:500 clamp(21px,3.4vw,26px)/1.25 var(--display);quotes:none;max-width:30ch}
.hm-q .meta{font-size:14.5px;color:var(--ink3)}
.fm-inv{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.fm-inv a{display:grid;gap:2px;padding:10px 12px;border:1px solid var(--line);border-left:3px solid var(--subj);border-radius:8px;text-decoration:none;color:var(--ink);background:var(--paper)}
.fm-inv a:hover{border-color:var(--subj)}
.fm-inv b{font:600 16.5px/1.25 var(--display)}
.fm-inv span{font-size:14px;color:var(--ink2)}
.iq-links{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.iq-links a{display:grid;gap:2px;padding:10px 14px;border-radius:8px;background:var(--paper);border:1px solid var(--line);text-decoration:none}
.iq-links a:hover{border-color:var(--subj)}
.iq-links b{font:600 17px var(--display)}
.iq-links span{font-size:15px;color:var(--ink2)}
@keyframes iqDraw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.iq-svg .fit.in{animation:none;stroke-dasharray:none;stroke-dashoffset:0}}
`);

  /* ---------- numbers and tables ---------- */
  const fx = (v, dp) => (v == null || !Number.isFinite(+v) ? '' : (+v).toFixed(dp || 0).replace(/^-(?=.*[1-9])/, '−').replace(/^-/, ''));
  const head = (c) => `${c.label}${c.unit ? ` / ${c.unit}` : ''}`;
  /** A unit after a number: no space before a degree sign, one space before anything else. */
  const un = (c) => (!c.unit ? '' : c.unit === '°' ? '°' : ` ${c.unit}`);
  const RM = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  const sorted = (lab, set) => (lab[set || 'data'] || []).slice().sort((a, b) => a.x - b.x);
  /** The reading nearest the middle of the range: used when a question asks about one of his own readings. */
  const mid = (lab) => { const d = sorted(lab); return d[Math.floor((d.length - 1) / 2)] || { x: 0, y: 0 }; };

  /** A reading's identity: its key when the rig gives one (a pair of numbers), otherwise its x. */
  const rid = (r) => (r.key != null ? String(r.key) : String(+r.x));
  /** The columns a table shows: the vars' own `cols` when given, otherwise x, then list, then y. */
  const colsOf = (V) => (V.cols ? V.cols.map((c) => [c.k, c]) : [['x', V.x], ...(V.list ? [['list', Object.assign({ text: true }, V.list)]] : []), ['y', V.y]]);
  /**
   * A results table. V: the investigation's vars { x, y, list?, cols? }. opt: { extra: one or a list of {label, unit, dp, fn(row)}, rm: true, fresh: id, hi(row), caption }
   */
  function tableHTML(V, rows, opt = {}) {
    if (!rows.length) return '<div class="iq-none">No readings yet.</div>';
    const cols = [...colsOf(V), ...[].concat(opt.extra || []).map((c) => ['extra', c])];
    const cell = (r, [k, c]) => (c.html ? `<td class="list dl">${c.html(r)}</td>` : c.text ? `<td class="list">${esc(r[k] || '')}</td>` : `<td>${fx(k === 'extra' ? c.fn(r) : r[k], c.dp)}</td>`);
    const what = (r) => (r.key != null ? r.list || r.key : `${fx(r.x, V.x.dp)}${un(V.x)}`);
    return `<div class="iq-tblw"><table class="iq-tbl">${opt.caption ? `<caption>${opt.caption}${V.legend ? `. ${V.legend}` : ''}</caption>` : ''}<thead><tr>${cols.map(([, c]) => `<th class="${c.text ? 'list' : ''}" scope="col">${head(c)}</th>`).join('')}${opt.rm ? '<th><span hidden>Remove</span></th>' : ''}</tr></thead>
      <tbody>${rows.map((r) => `<tr class="${opt.fresh === rid(r) ? 'new' : ''}${opt.hi && opt.hi(r) ? ' odd' : ''}">${cols.map((c) => cell(r, c)).join('')}${opt.rm ? `<td class="rmc"><button class="rm" type="button" data-rm="${esc(rid(r))}" aria-label="Remove the reading for ${esc(what(r))}">${RM}</button></td>` : ''}</tr>`).join('')}</tbody></table></div>`;
  }

  /* ---------- graphs ---------- */
  const GW = 340, GH = 262, GL = 48, GR = 16, GT = 30, GB = 42;
  function axes(V) {
    const X = (v) => GL + (v - V.x.min) / (V.x.max - V.x.min) * (GW - GL - GR);
    const Y = (v) => GH - GB - (v - V.y.min) / (V.y.max - V.y.min) * (GH - GT - GB);
    const toX = (px) => V.x.min + (px - GL) / (GW - GL - GR) * (V.x.max - V.x.min);
    const toY = (py) => V.y.min + (GH - GB - py) / (GH - GT - GB) * (V.y.max - V.y.min);
    return { X, Y, toX, toY };
  }
  const near = (v, step) => Math.abs(v / step - Math.round(v / step)) < 1e-6;
  // decimals on an axis's numbers: as many as its major step has (0.5 gives 1, 0.25 gives 2), unless tdp says otherwise
  const tdpOf = (ax) => (ax.tdp != null ? ax.tdp : (String(ax.major).split('.')[1] || '').length);
  /** The graph paper, the axes and their labels, as SVG markup. */
  function paper(V) {
    const { X, Y } = axes(V);
    let h = '';
    const lines = (ax, f) => { for (let v = ax.min; v <= ax.max + 1e-9; v += ax.minor) f(+v.toFixed(6), near(v - ax.min, ax.major) || near(v, ax.major)); };
    lines(V.x, (v, maj) => { h += `<line class="${maj ? 'gmaj' : 'gmin'}" x1="${X(v)}" y1="${GT}" x2="${X(v)}" y2="${GH - GB}"/>`; if (maj) h += `<text x="${X(v)}" y="${GH - GB + 16}" text-anchor="middle">${fx(v, tdpOf(V.x))}</text>`; });
    lines(V.y, (v, maj) => { h += `<line class="${maj ? 'gmaj' : 'gmin'}" x1="${GL}" y1="${Y(v)}" x2="${GW - GR}" y2="${Y(v)}"/>`; if (maj) h += `<text x="${GL - 6}" y="${Y(v) + 4}" text-anchor="end">${fx(v, tdpOf(V.y))}</text>`; });
    if (V.y.min < 0 && V.y.max > 0) h += `<line class="ax0" x1="${GL}" y1="${Y(0)}" x2="${GW - GR}" y2="${Y(0)}"/>`;
    h += `<line class="ax" x1="${GL}" y1="${GH - GB}" x2="${GW - GR}" y2="${GH - GB}"/><line class="ax" x1="${GL}" y1="${GT}" x2="${GL}" y2="${GH - GB}"/>`;
    if (V.guide) { // a line to compare with, such as y = x: { fn, label, at: where its label ends, along x, dy: how far above (−) or below the line it sits }
      const g = V.guide, a = V.x.min, b = V.x.max;
      h += `<path class="same" d="M${X(a)} ${Y(g.fn(a))}L${X(b)} ${Y(g.fn(b))}"/><text class="samet" x="${X(g.at) - 10}" y="${Y(g.fn(g.at)) + (g.dy != null ? g.dy : 2)}" text-anchor="end">${esc(g.label)}</text>`;
    }
    h += `<text class="al" x="${(GL + GW - GR) / 2}" y="${GH - 6}" text-anchor="middle">${head(V.x)}</text><text class="al" x="6" y="16">${head(V.y)}</text>`;
    return h;
  }
  const cross = (x, y, cls = 'x', s = 5) => `<path class="${cls}" d="M${x - s} ${y - s}L${x + s} ${y + s}M${x - s} ${y + s}L${x + s} ${y - s}"/>`;
  /** The marker for a second set of readings: a ring, so the two sets differ in shape as well as colour. */
  const ring = (x, y, cls = 'o', s = 5) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${s}"/>`;
  const mark = (set) => (set === 'data2' ? (x, y, bad) => ring(x, y, bad ? 'o bad' : 'o') : (x, y, bad) => cross(x, y, bad ? 'x bad' : 'x'));
  /** A key for two sets, in the corner of the paper the vars name (key: 'tl', 'tr', 'bl' or 'br'; top right by default). */
  function keyOf(V, names) {
    const at = V.key || 'tr', w = 30 + 6.4 * Math.max(...names.map((n) => n.length)), h = 40;
    const x0 = at[1] === 'l' ? GL + 6 : GW - GR - 6 - w, y0 = at[0] === 't' ? GT + 4 : GH - GB - 4 - h;
    return `<g class="key" aria-hidden="true"><rect x="${x0}" y="${y0}" width="${w.toFixed(0)}" height="${h}" rx="5"/>${cross(x0 + 12, y0 + 12, 'x', 4)}<text x="${x0 + 24}" y="${y0 + 16}">${esc(names[0])}</text>${ring(x0 + 12, y0 + 28, 'o', 4)}<text x="${x0 + 24}" y="${y0 + 32}">${esc(names[1])}</text></g>`;
  }
  /** A smooth line through the model, clipped to the paper. */
  function fitPath(V, fn, cls) {
    const { X, Y } = axes(V);
    let d = '', pen = false;
    const a = V.fitFrom != null ? V.fitFrom : V.x.min, b = V.fitTo != null ? V.fitTo : V.x.max;
    for (let k = 0; k <= 120; k++) {
      const x = a + (b - a) * k / 120, y = fn(x);
      if (!Number.isFinite(y) || y < V.y.min || y > V.y.max) { pen = false; continue; }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; pen = true;
    }
    return d ? `<path class="fit ${cls || ''}" d="${d}"/>` : '';
  }
  function graphSVG(V, pts, opt = {}) {
    const { X, Y } = axes(V);
    const two = opt.pts2 && opt.pts2.length;
    const b = two ? `${opt.fit2 ? fitPath(V, opt.fit2, `b${opt.anim ? ' in' : ''}`) : ''}${opt.pts2.map((p) => ring(X(p.x), Y(p.y))).join('')}` : '';
    return `<svg class="iq-svg" viewBox="0 0 ${GW} ${GH}" role="img" aria-label="${esc(opt.aria || `A graph of ${V.y.label} against ${V.x.label}${two && opt.names ? `, ${opt.names[0]} and ${opt.names[1]}` : ''}`)}">${paper(V)}${opt.fit ? fitPath(V, opt.fit, opt.anim ? 'in' : '') : ''}${pts.map((p) => cross(X(p.x), Y(p.y))).join('')}${b}${two && opt.names ? keyOf(V, opt.names) : ''}${opt.extra || ''}</svg>`;
  }
  /** The line to draw through his points: his own line of best fit once he has drawn one, otherwise the investigation's model. */
  const lineOf = (lab, inv) => (lab && lab.fit ? (x) => lab.fit.m * x + lab.fit.c : inv && inv.model ? (x) => inv.model(x, lab) : null);
  const lineOf2 = (lab, inv) => (lab && lab.fit2 ? (x) => lab.fit2.m * x + lab.fit2.c : inv && inv.model2 ? (x) => inv.model2(x, lab) : null);
  /** His graph: his first set as crosses, and a second set (a follow up) as rings, each with its line when fit is on. */
  const labGraph = (inv, lab, opt = {}) => graphSVG(inv.vars, sorted(lab), { fit: opt.fit ? lineOf(lab, inv) : null, pts2: sorted(lab, 'data2'), fit2: opt.fit ? lineOf2(lab, inv) : null, names: inv.sets ? [inv.sets.data, inv.sets.data2] : null, anim: opt.anim, aria: opt.aria, extra: opt.tags ? tagsOf(inv.vars, sorted(lab)) : '' });
  /** The name each reading was recorded under (its list), set below and to the right of its cross, where a rising graph leaves room. */
  const tagsOf = (V, pts) => { const { X, Y } = axes(V); let last = Infinity; return pts.filter((p) => p.list).map((p) => { let y = Math.min(Y(p.y) + 12, GH - GB - 4); if (last - y < 12) y = last - 13; last = y; return `<text class="tag" x="${X(p.x) + 7}" y="${y}">${esc(p.list)}</text>`; }).join(''); };
  /** His tables: one per set, each captioned with its name. */
  const labTables = (inv, lab, opt = {}) => [['data', inv.hi], ['data2', inv.hi2]].filter(([k]) => (lab[k] || []).length)
    .map(([k, hi]) => tableHTML(inv.vars, sorted(lab, k), { caption: inv.sets ? `Your results, ${inv.sets[k]}` : 'Your results', hi, extra: opt.extra })).join('');
  /** Least squares: the straight line closest to the points. */
  function lsq(pts) {
    const n = pts.length, sx = pts.reduce((a, p) => a + p.x, 0), sy = pts.reduce((a, p) => a + p.y, 0);
    const sxx = pts.reduce((a, p) => a + p.x * p.x, 0), sxy = pts.reduce((a, p) => a + p.x * p.y, 0), d = n * sxx - sx * sx;
    const m = d ? (n * sxy - sx * sy) / d : 0;
    return { m, c: (sy - m * sx) / (n || 1) };
  }
  /* every investigation, in subject order; and those that belong to, or link to, a map node */
  const all = () => Object.values(S.TOPICS || {}).flatMap((T) => (T.investigations || []).map((inv) => ({ tid: T.id, subject: T.subject, inv })));
  const about = (id) => all().filter((e) => e.tid === id || (e.inv.links || []).some((l) => l.to === id)).map((e) => Object.assign({ own: e.tid === id }, e));
  const every = () => all().flatMap((e) => [e, ...(e.inv.follow || []).map((f) => ({ tid: e.tid, subject: e.subject, inv: f, base: e.inv }))]);
  /** An investigation by topic and id: { inv, base }, where base is the investigation a follow up builds on. */
  const findInv = (tid, iid) => {
    const T = S.TOPICS && S.TOPICS[tid];
    for (const b of (T && T.investigations) || []) {
      if (b.id === iid) return { inv: b };
      const f = (b.follow || []).find((x) => x.id === iid); if (f) return { inv: f, base: b };
    }
    return {};
  };
  const status = (e) => { const k = `${e.tid}/${e.inv.id}`; return S.store.get('inquiry', 'draft:' + k, null) ? 'draft' : S.store.get('inquiry', k, null) ? 'done' : 'new'; };
  S.inq = { tableHTML, graphSVG, sorted, mid, fx, head, rid, all, every, findInv, about, status, lineOf, lineOf2, labGraph, labTables, lsq };

  /* ---------- figures: his own table and his own graph ---------- */
  S.widget('iqtable', (host, cfg, ctx) => {
    const inv = ctx.inv, lab = ctx.lab || {};
    host.innerHTML = !inv ? '' : cfg.both ? labTables(inv, lab, { extra: cfg.extra }) : tableHTML(inv.vars, sorted(lab, cfg.set), { extra: cfg.extra, caption: cfg.caption || (inv.sets && cfg.set ? `Your results, ${inv.sets[cfg.set]}` : undefined), hi: cfg.hi });
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  S.widget('iqgraph', (host, cfg, ctx) => {
    const inv = ctx.inv, lab = ctx.lab || {};
    host.innerHTML = inv ? labGraph(inv, lab, { fit: cfg.fit, tags: cfg.names }) : '';
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- screen types ---------- */

  /* A prediction: never marked. The choice is kept and compared with the data later. */
  TYPES.predict = (host, sc, ctx) => {
    const c = TYPES.choice(host, sc, ctx);
    const opts = host.querySelectorAll('.q-opt');
    const lab = ctx.lab;
    if (lab.predict != null && opts[lab.predict]) opts[lab.predict].click();
    return {
      ready: c.ready,
      check() {
        const k = [...opts].findIndex((b) => b.getAttribute('aria-pressed') === 'true');
        lab.predict = k; lab.predictText = String(sc.options[k]).replace(/<[^>]+>/g, '');
        return { neutral: true, head: 'Prediction noted.', msg: sc.after || 'Your data will test it. A prediction that turns out wrong is still useful: it shows you what surprised you.' };
      },
      retry() {}, reveal() {},
    };
  };

  /* The experiment: work the rig, record readings into the table. Marked only on whether the readings can show a pattern. */
  TYPES.run = (host, sc, ctx) => {
    const inv = ctx.inv, V = inv.vars, lab = ctx.lab, set = sc.set || 'data';
    lab[set] = lab[set] || [];
    const need = sc.need || 5;
    const cap = sc.caption || (inv.sets ? `Your results, ${inv.sets[set]}` : 'Your results');
    const w = el('div', 'iq'); host.appendChild(w);
    const rigBox = el('div', 'iq-rig'); w.appendChild(rigBox);
    const rec = el('div', 'iq-rec', '<button class="btn subj" type="button" data-rec>Record this reading</button>');
    const status = el('div', 'iq-status'); const tbl = el('div');
    w.appendChild(rec); w.appendChild(status); w.appendChild(tbl);
    const recBtn = rec.querySelector('[data-rec]');
    let fresh = null, locked = false, msg = '';
    const f = S.rigs[sc.rig.type];
    let rig = null;
    rig = f ? f(rigBox, sc.rig, { lab, free: false, changed: () => { if (rig) paint(); } }) : null;
    if (!rig) rigBox.textContent = `Missing apparatus: ${sc.rig.type}`;
    function paint() {
      const n = lab[set].length;
      recBtn.disabled = locked || !rig || !rig.read();
      tbl.innerHTML = tableHTML(V, sorted(lab, set), { rm: !locked, fresh, caption: cap });
      status.classList.toggle('bad', false);
      status.textContent = msg || (n === 0 ? (sc.start || 'Set the apparatus, then record a reading.')
        : n < need ? `${n} of ${need} readings. ${sc.more || 'Change the setting and record another.'}`
          : sc.enough ? 'Enough readings to look for a pattern. Add more if you like, then press Check.' : 'Enough readings to look for a pattern. Press Check when you are ready.');
      msg = '';
    }
    recBtn.addEventListener('click', () => {
      const r = rig && rig.read(); if (!r) return;
      if (r.bad) { msg = r.bad; paint(); status.classList.add('bad'); return; }
      const k = lab[set].findIndex((d) => rid(d) === rid(r));
      if (k !== -1) { const old = lab[set][k]; lab[set][k] = r; msg = (sc.again && sc.again(r, old)) || (r.key != null ? `You had already recorded ${r.list || r.key}; the new reading replaces the old one.` : `You measured at ${fx(r.x, V.x.dp)}${un(V.x)} again; the new reading replaces the old one.`); }
      else if (lab[set].length >= (sc.max || 10)) { msg = `That is ${sc.max || 10} readings, the most this table holds. Remove one to record another.`; paint(); return; }
      else lab[set].push(r);
      fresh = rid(r); paint(); ctx.changed();
    });
    tbl.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-rm]'); if (!b || locked) return;
      lab[set] = lab[set].filter((d) => rid(d) !== b.dataset.rm); fresh = null; paint(); ctx.changed();
    });
    paint();
    return {
      ready: () => lab[set].length >= need,
      check() {
        const m = sc.enough ? sc.enough(lab, set) : (() => { const xs = lab[set].map((d) => d.x); return Math.max(...xs) - Math.min(...xs) >= (sc.spread || 0) ? '' : `Your readings only cover ${fx(Math.min(...xs), V.x.dp)}${un(V.x)} to ${fx(Math.max(...xs), V.x.dp)}${un(V.x)}. Spread them across the whole range, so the pattern has room to show.`; })();
        return m ? { ok: false, msg: m } : { ok: true, why: sc.why || 'Readings spread across the range: enough to see a pattern.' };
      },
      retry() {},
      reveal() {
        (sc.auto || []).forEach((x) => { const r = rig && rig.at(x); if (r && !r.bad && !lab[set].some((d) => rid(d) === rid(r))) lab[set].push(r); });
        fresh = null; paint();
      },
      lock(on) { locked = on; if (rig && rig.lock) rig.lock(on); paint(); },
      destroy() { if (rig && rig.destroy) rig.destroy(); },
    };
  };

  /* Test it on the apparatus: he works out a setting from the rule he found, types it, and the apparatus is set to it.
     The reading, not a mark scheme, says whether he hit the target. The rig's own controls stay locked, so the answer
     has to come from reasoning, not from trying settings. sc: { rig, unit, range: [lo, hi], answer, goal(row, v, lab) }
     goal returns '' (or true) when the reading hits the target, otherwise a message about what the reading shows.
     whole: true refuses decimals before the rig is touched. */
  TYPES.aim = (host, sc, ctx) => {
    const lab = ctx.lab;
    sc.btn = sc.btn || 'Test it';
    const w = el('div', 'iq aim'); host.appendChild(w); // the rig's own controls are hidden: his answer sets it
    const rigBox = el('div', 'iq-rig'); w.appendChild(rigBox);
    const status = el('div', 'iq-status', sc.before || 'Work it out first. Then the apparatus is set to your answer, and its reading tests it.'); w.appendChild(status);
    const f = S.rigs[sc.rig.type];
    const rig = f ? f(rigBox, sc.rig, { lab, free: false, changed() {} }) : null;
    if (!rig) rigBox.textContent = `Missing apparatus: ${sc.rig.type}`;
    if (rig && rig.lock) rig.lock(true);
    const qBox = el('div'); w.appendChild(qBox);
    const num = TYPES.number(qBox, sc, ctx);
    const inp = qBox.querySelector('input'), box = qBox.querySelector('.q-num');
    const want = () => (typeof sc.answer === 'function' ? sc.answer(lab) : sc.answer);
    const u = sc.unit ? (/^[°%]$/.test(sc.unit) ? sc.unit : ` ${sc.unit}`) : '';
    let misses = 0;
    const sv = (v) => String(v).replace(/^-/, '−'); // a true minus sign for a negative setting
    const test = (v) => { const row = rig.set(v); status.textContent = `Set to ${sv(v)}${u}, from your answer.`; return row; };
    return {
      ready: num.ready,
      check() {
        const read = S.readNumber(inp.value, sc.unit), v = read.v;
        if (read.ask) return { retype: true, msg: read.ask };
        if (sc.whole && !Number.isInteger(v)) { box.classList.add('wrong'); return { ok: false, msg: sc.notWhole || 'Type a whole number.' }; }
        const [lo, hi] = sc.range || [-Infinity, Infinity];
        if (v < lo || v > hi) { box.classList.add('wrong'); return { ok: false, msg: sc.outside ? sc.outside(v) : `The apparatus cannot be set to ${sv(v)}${u}. Check your working.` }; }
        if (!rig) return num.check();
        const row = rig.set(v);
        if (!row) { box.classList.add('wrong'); return { ok: false, msg: sc.outside ? sc.outside(v) : `The apparatus cannot be set to ${sv(v)}${u}. Check your working.` }; }
        status.textContent = `Set to ${sv(v)}${u}, from your answer.`;
        const g = sc.goal ? sc.goal(row, v, lab) : (Math.abs(v - want()) <= (sc.tol || 0) + 1e-9 ? '' : 'Not on target.');
        const ok = g === true || g === '';
        box.classList.add(ok ? 'right' : 'wrong');
        if (ok) return { ok: true };
        // the reading speaks first; a hint joins it from the second miss, a stronger one from the third
        misses++;
        const h = misses === 2 ? sc.hint || sc.hint2 : misses > 2 ? sc.hint2 || sc.hint : '';
        return { ok: false, msg: h ? `${g} ${h}` : g };
      },
      retry() { box.classList.remove('wrong'); inp.focus(); },
      reveal() { const v = want(); inp.value = sv(v); box.classList.remove('wrong'); box.classList.add('right'); if (rig) test(v); },
      lock(on) { inp.readOnly = on; },
      destroy() { if (rig && rig.destroy) rig.destroy(); },
    };
  };

  /* Plot his readings. Tap where each point goes; a point lands only where its two readings meet. Never marked. */
  TYPES.plot = (host, sc, ctx) => {
    const inv = ctx.inv, V = inv.vars, lab = ctx.lab, set = sc.set || 'data';
    const data = sorted(lab, set), mk = mark(set);
    const other = set === 'data2' ? sorted(lab) : [];
    const { X, Y, toX, toY } = axes(V);
    let cur = 0, miss = 0, ghost = null, hair = null, locked = false;
    const w = el('div', 'iq-plot'); host.appendChild(w);
    const todo = el('div', 'iq-todo'); const stage = el('div', 'stage'); const note = el('div', 'iq-status');
    const help = el('div', 'iq-rec', '<button class="btn small quiet" type="button" data-help hidden>Place this one for me</button>');
    w.appendChild(todo); w.appendChild(stage); w.appendChild(note); w.appendChild(help);
    const helpBtn = help.querySelector('[data-help]');
    const lbl = (p) => `${fx(p.x, V.x.dp)}, ${fx(p.y, V.y.dp)}`;
    function paint() {
      todo.innerHTML = data.map((p, k) => `<span class="${k < cur ? 'done' : k === cur ? 'cur' : ''}">${k < cur ? '✓ ' : ''}(${lbl(p)})</span>`).join('');
      let extra = other.length ? `<g class="faint">${lab.fit ? fitPath(V, lineOf(lab, inv)) : ''}${other.map((p) => cross(X(p.x), Y(p.y))).join('')}</g>${inv.sets ? keyOf(V, [inv.sets.data, inv.sets.data2]) : ''}` : '';
      extra += data.slice(0, cur).map((p) => mk(X(p.x), Y(p.y))).join('');
      if (ghost) extra += mk(X(ghost[0]), Y(ghost[1]), true);
      if (ghost && miss >= 2 && cur < data.length) { const p = data[cur]; extra += `<line class="guide" x1="${X(p.x)}" y1="${GH - GB}" x2="${X(p.x)}" y2="${Y(p.y)}"/><line class="guide" x1="${GL}" y1="${Y(p.y)}" x2="${X(p.x)}" y2="${Y(p.y)}"/>`; }
      if (hair) extra += `<line class="hair" x1="${X(hair[0])}" y1="${GT}" x2="${X(hair[0])}" y2="${GH - GB}"/><line class="hair" x1="${GL}" y1="${Y(hair[1])}" x2="${GW - GR}" y2="${Y(hair[1])}"/>`;
      stage.innerHTML = `<svg class="iq-svg" viewBox="0 0 ${GW} ${GH}" tabindex="0" role="application" aria-label="Graph paper. Tap where the point for ${cur < data.length ? lbl(data[cur]) : 'each reading'} goes, or use the arrow keys and Enter.">${paper(V)}${extra}<rect class="tap" x="${GL - 12}" y="${GT - 12}" width="${GW - GL - GR + 24}" height="${GH - GT - GB + 24}"/></svg>`;
      helpBtn.hidden = locked || cur >= data.length || miss < 2;
    }
    const snap = (v, step) => Math.round(v / step) * step;
    function place(vx, vy) {
      if (locked || cur >= data.length) return;
      const p = data[cur];
      const gx = clamp(snap(vx, V.x.minor), V.x.min, V.x.max), gy = clamp(snap(vy, V.y.minor / 2), V.y.min, V.y.max);
      const tx = V.x.tol != null ? V.x.tol : V.x.minor / 2, ty = V.y.tol != null ? V.y.tol : V.y.minor;
      const okx = Math.abs(clamp(vx, V.x.min, V.x.max) - p.x) <= tx + 1e-9, oky = Math.abs(clamp(vy, V.y.min, V.y.max) - p.y) <= ty + 1e-9;
      if (okx && oky) {
        cur++; miss = 0; ghost = null;
        note.classList.remove('bad');
        note.textContent = cur < data.length ? `Plotted (${lbl(p)}). Next: (${lbl(data[cur])}).` : 'Every reading is plotted.';
        ctx.changed();
      } else {
        miss++; ghost = [gx, gy];
        note.classList.add('bad');
        note.textContent = `That point is at about (${fx(gx, V.x.dp)}, ${fx(gy, V.y.dp)}). ${!okx ? `Find ${fx(p.x, V.x.dp)} on the bottom scale first.` : `Go up from ${fx(p.x, V.x.dp)} until you reach ${fx(p.y, V.y.dp)} on the side scale.`}`;
      }
      paint();
    }
    stage.addEventListener('click', (ev) => {
      const svg = stage.querySelector('svg'); const r = svg.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width * GW, py = (ev.clientY - r.top) / r.height * GH;
      place(toX(px), toY(py));
    });
    stage.addEventListener('keydown', (ev) => {
      const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key];
      if (k) { ev.preventDefault(); hair = hair || [V.x.min, V.y.min]; hair = [clamp(hair[0] + k[0] * V.x.minor, V.x.min, V.x.max), clamp(hair[1] + k[1] * V.y.minor / 2, V.y.min, V.y.max)]; paint(); stage.querySelector('svg').focus(); note.classList.remove('bad'); note.textContent = `Cursor at (${fx(hair[0], V.x.dp)}, ${fx(hair[1], V.y.dp)}). Press Enter to plot here.`; }
      else if ((ev.key === 'Enter' || ev.key === ' ') && hair) { ev.preventDefault(); ev.stopPropagation(); place(hair[0], hair[1]); stage.querySelector('svg').focus(); }
    });
    helpBtn.addEventListener('click', () => { if (cur < data.length) { const p = data[cur]; place(p.x, p.y); } });
    note.textContent = data.length ? `Start with (${lbl(data[0])}): across to ${fx(data[0].x, V.x.dp)}, then up to ${fx(data[0].y, V.y.dp)}.` : 'There are no readings to plot.';
    paint();
    return {
      ready: () => cur >= data.length,
      check: () => ({ neutral: true, head: 'Plotted.', msg: sc.after || (set === 'data2' ? 'Each ring sits where its two readings meet, beside your crosses from the first run. Now compare the two sets, not single points.' : 'Each cross sits where its two readings meet. Now look at the shape they make, not at any single point.') }),
      retry() {}, reveal() { cur = data.length; ghost = null; paint(); },
      lock(on) { locked = on; paint(); },
    };
  };

  /*
   * Draw the line of best fit. A ruler lies across his graph; he drags its two ends (or uses the arrow keys) until the
   * line runs through the middle of his crosses. Marked: each end must lie within tol of the least squares line.
   * His line is kept (lab.fit), and later screens and figures draw it and can ask questions about it.
   */
  TYPES.fitline = (host, sc, ctx) => {
    const inv = ctx.inv, V = inv.vars, lab = ctx.lab, set = sc.set || 'data', pts = sorted(lab, set), fk = set === 'data2' ? 'fit2' : 'fit', mk = mark(set);
    const { X, Y, toY } = axes(V);
    const back = set === 'data2' ? `<g class="faint">${lab.fit ? fitPath(V, lineOf(lab, inv)) : ''}${sorted(lab).map((p) => cross(X(p.x), Y(p.y))).join('')}</g>` : '';
    const best = lsq(pts), yr = V.y.max - V.y.min;
    const tol = sc.tol != null ? sc.tol : Math.max(V.y.minor * 0.75, yr * 0.035);
    const xs = pts.map((p) => p.x), xa = Math.min(...xs), xb = Math.max(...xs);
    const yAt = (x) => best.m * x + best.c;
    const mean = pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1);
    const snap = (v) => Math.round(v / (V.y.minor / 4)) * (V.y.minor / 4);
    let ya = lab[fk] ? lab[fk].m * xa + lab[fk].c : snap(mean), yb = lab[fk] ? lab[fk].m * xb + lab[fk].c : snap(mean);
    let locked = false, drag = null;
    const w = el('div', 'iq-plot iq-fit'); host.appendChild(w);
    const stage = el('div', 'stage'), note = el('div', 'iq-status'); w.appendChild(stage); w.appendChild(note);
    const line = () => { const m = (yb - ya) / (xb - xa); return { m, c: ya - m * xa }; };
    const clampY = (v) => Math.min(V.y.max, Math.max(V.y.min, v));
    const fv = (v) => fx(v, (V.y.dp || 0) + 1);
    function paint(msg) {
      const L = line(), fn = (x) => L.m * x + L.c;
      const above = pts.filter((p) => p.y > fn(p.x) + 1e-9).length, below = pts.filter((p) => p.y < fn(p.x) - 1e-9).length;
      const hd = (k, x, y) => `<g class="hd${drag === k ? ' on' : ''}" data-h="${k}" tabindex="${locked ? -1 : 0}" role="slider" aria-label="${k === 'a' ? 'Left' : 'Right'} end of your line" aria-valuemin="${V.y.min}" aria-valuemax="${V.y.max}" aria-valuenow="${fv(y)}" aria-valuetext="${fv(y)}${un(V.y)} at ${fx(x, V.x.dp)}${un(V.x)}"><circle class="hit" cx="${X(x)}" cy="${Y(y)}" r="22"/><circle class="dot" cx="${X(x)}" cy="${Y(y)}" r="7.5"/></g>`;
      stage.innerHTML = `<svg class="iq-svg" viewBox="0 0 ${GW} ${GH}" role="group" aria-label="Your graph, with a ruler line across it. Drag either end, or focus it and use the arrow keys.">${paper(V)}${back}${fitPath(V, fn, 'mine')}${pts.map((p) => mk(X(p.x), Y(p.y))).join('')}${hd('a', xa, ya)}${hd('b', xb, yb)}</svg>`;
      note.classList.remove('bad');
      const on = pts.length - above - below;
      note.textContent = msg || `Crosses above your line: ${above}. Below it: ${below}.${on ? ` On it: ${on}.` : ''}`;
    }
    const svgY = (ev) => { const svg = stage.querySelector('svg'), r = svg.getBoundingClientRect(); return (ev.clientY - r.top) / r.height * GH; };
    stage.addEventListener('pointerdown', (ev) => {
      const g = ev.target.closest('[data-h]'); if (!g || locked) return;
      ev.preventDefault(); drag = g.dataset.h; stage.setPointerCapture(ev.pointerId); paint(); ctx.changed();
    });
    stage.addEventListener('pointermove', (ev) => {
      if (!drag || locked) return;
      const v = snap(clampY(toY(svgY(ev))));
      if (drag === 'a') ya = v; else yb = v;
      paint();
    });
    const end = (ev) => { if (!drag) return; drag = null; try { stage.releasePointerCapture(ev.pointerId); } catch (_) {} paint(); ctx.changed(); };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('keydown', (ev) => {
      const g = ev.target.closest('[data-h]'); if (!g || locked) return;
      const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 4, PageDown: -4 }[ev.key]; if (!d) return;
      ev.preventDefault();
      const k = g.dataset.h, step = V.y.minor / 4 * d;
      if (k === 'a') ya = clampY(snap(ya + step)); else yb = clampY(snap(yb + step));
      paint(); const ng = stage.querySelector(`[data-h="${k}"]`); if (ng) ng.focus(); ctx.changed();
    });
    paint(pts.length ? 'Drag each end of the line until it runs through the middle of your crosses.' : 'There are no readings to draw a line through.');
    return {
      ready: () => pts.length >= 2 && !drag,
      check() {
        const ea = ya - yAt(xa), eb = yb - yAt(xb);
        if (Math.abs(ea) <= tol && Math.abs(eb) <= tol) { lab[fk] = line(); return { ok: true }; }
        const L = line(), fn = (x) => L.m * x + L.c;
        const above = pts.filter((p) => p.y > fn(p.x)).length, below = pts.length - above;
        const hint = Math.sign(ea) === Math.sign(eb) && Math.abs(ea) > tol && Math.abs(eb) > tol
          ? `Most of your crosses lie ${ea > 0 ? 'below' : 'above'} your line (${ea > 0 ? below : above} of ${pts.length}). Move the whole line ${ea > 0 ? 'down' : 'up'}.`
          : `Your line is ${(eb - ea) > 0 ? 'too steep' : 'not steep enough'}. Look at the crosses near the ${Math.abs(eb) > Math.abs(ea) ? 'right' : 'left'} end: move that end ${(Math.abs(eb) > Math.abs(ea) ? eb : ea) > 0 ? 'down' : 'up'}.`;
        return { ok: false, msg: hint };
      },
      retry() { note.classList.remove('bad'); },
      reveal() { ya = yAt(xa); yb = yAt(xb); lab[fk] = line(); paint('This is the line of best fit for your readings.'); },
      lock(on) { locked = on; drag = null; paint(on && lab[fk] ? 'Your line of best fit.' : undefined); },
    };
  };

  /* The pattern: his graph above a choice of descriptions. A correct answer draws the line of best fit. */
  TYPES.trend = (host, sc, ctx) => {
    const inv = ctx.inv, V = inv.vars, lab = ctx.lab;
    const g = el('div'); host.appendChild(g);
    const fk = sc.set === 'data2' ? 'fit2' : 'fit';
    const draw = (fit, anim) => { g.innerHTML = labGraph(inv, lab, { fit, anim: anim && !S.reducedMotion() }); };
    draw(!!lab[fk], false); // a line he drew himself stays on his graph
    const c = TYPES.choice(host, sc, ctx);
    return Object.assign({}, c, {
      check() { const r = c.check(); if (r.ok) draw(true, !lab[fk]); return r; },
      reveal() { c.reveal(); draw(true, !lab[fk]); },
    });
  };

  /* Was the prediction supported? Marked against his own prediction, so either answer can be right. */
  TYPES.verdict = (host, sc, ctx) => {
    const lab = ctx.lab;
    const has = lab.predict != null && lab.predict >= 0;
    const truth = has && ((typeof sc.truth === 'function' ? sc.truth(lab) : sc.truth) || []).includes(lab.predict); // a function when his own readings decide
    const say = (t) => (typeof t === 'function' ? t(lab) : t);
    const inv = ctx.inv;
    if (sc.noGraph) { /* the screen shows its own figure */ } else if (inv && inv.vars && !inv.noGraph && (lab.data || []).length) host.appendChild(el('div', '', labGraph(inv, lab, { fit: true })));
    else if (inv && inv.noGraph && (lab.data || []).length) host.appendChild(el('div', '', labTables(inv, lab)));
    host.appendChild(el('div', 'iq-you', `<span>You predicted</span>${has ? esc(lab.predictText || '') : 'No prediction was saved for this run.'}`));
    const s2 = Object.assign({}, sc, { options: sc.options || ['Yes, my readings support my prediction', 'No, my readings do not support it'], answer: has ? (truth ? 0 : 1) : 0 });
    const c = TYPES.choice(host, s2, ctx);
    return Object.assign({}, c, {
      check() {
        if (!has) return { ok: true };
        const r = c.check();
        return r.ok ? { ok: true, why: truth ? (say(sc.yes) || 'Your prediction held up against the data.') : (say(sc.no) || 'Your data overturned your prediction. That is a result, not a failure: you now know something you did not expect.') }
          : { ok: false, msg: sc.noGraph ? 'Put your prediction next to the figure above, then decide again.' : inv && inv.noGraph ? 'Put your prediction next to your table, then decide again.' : 'Put your prediction next to the shape of your graph, then decide again.' };
      },
    });
  };

  /* Choose from his own readings: the options are built from the table. */
  TYPES.pick = (host, sc, ctx) => {
    const lab = ctx.lab, rows = sorted(lab);
    const options = rows.map((r) => sc.label(r));
    const answers = rows.map((r, k) => (sc.rule(r) ? k : -1)).filter((k) => k !== -1);
    return TYPES.multi(host, Object.assign({}, sc, { options, answers }), ctx);
  };

  /* Write it up: Claim, Evidence, Reasoning. The Coach can read it; saving shows a model to compare with. Never marked. */
  TYPES.write = (host, sc, ctx) => {
    const inv = ctx.inv, lab = ctx.lab, V = inv.vars;
    const id = 'iqw' + Math.random().toString(36).slice(2, 7);
    const w = el('div', 'iq-write');
    w.innerHTML = `${sc.starters ? `<div class="iq-chips" aria-label="Sentence starters">${sc.starters.map((s, k) => `<button class="iq-chip" type="button" data-k="${k}">${s}</button>`).join('')}</div>` : ''}
      <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea class="field" id="${id}" maxlength="1500" aria-label="Your conclusion" placeholder="${esc(sc.placeholder || 'Claim, then evidence from your readings, then the reason.')}"></textarea><button class="btn mic" type="button" hidden></button></div>
      <div class="row"><button class="btn small" type="button" data-coach disabled>Ask the Coach</button></div><div class="iq-coach"></div>`;
    host.appendChild(w);
    const ta = w.querySelector('textarea'), coach = w.querySelector('[data-coach]'), out = w.querySelector('.iq-coach');
    ta.value = lab.written || '';
    const upd = () => { coach.disabled = ta.value.trim().length < 30; lab.written = ta.value; ctx.changed(); };
    ta.addEventListener('input', upd);
    w.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { const s = sc.starters[+b.dataset.k]; ta.value = (ta.value.trim() ? ta.value.trim() + ' ' : '') + s + ' '; ta.focus(); upd(); }));
    S.mic(w.querySelector('.mic'), { onFinal: (x) => { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + x.trim(); upd(); } });
    const strip = (h) => String(h).replace(/<[^>]+>/g, '');
    coach.addEventListener('click', async () => {
      coach.disabled = true; out.innerHTML = '<div class="cb"></div>';
      const rows = sorted(lab).map((r) => colsOf(V).map(([k, c]) => `${c.label} ${c.text ? r[k] : fx(r[k], c.dp)}${un(c)}`).join(', ')).join('; ');
      const r = await S.probe(out.querySelector('.cb'), {
        system: S.VOICE + `\n\nThe student has just carried out an investigation and is writing a conclusion in the form Claim, Evidence, Reasoning. Check three things in this order: is the claim a clear relationship between the two variables; does the evidence quote actual readings from the student's own table, with units; does the reasoning explain the result with the ${humOf(ctx.tid) ? S.cat.topic(ctx.tid).subject : 'science'}, not just restate it. Name, in one sentence, what the conclusion already does precisely. Then ask one question about the weakest of the three. Do not write the conclusion for the student.`,
        prompt: `Investigation question: ${strip(inv.question)}\nThe student's readings (${V.x.label} against ${V.y.label}): ${rows}\nPoints a strong conclusion makes: ${(sc.points || []).map(strip).join(' | ')}\n\nThe student's conclusion: "${ta.value.trim().slice(0, 1500)}"`,
        fallback: () => '', label: 'Coach',
      });
      if (!r) out.innerHTML = `<p class="small">The live Coach is off, so check it yourself. A strong conclusion does each of these:</p><div class="ref"><ul class="points">${(sc.points || []).map((p) => `<li>${p}</li>`).join('')}</ul></div>`;
      coach.disabled = false; coach.textContent = 'Ask again';
    });
    return {
      ready: () => ta.value.trim().length >= 30,
      check() { lab.written = ta.value.trim(); const m = typeof sc.model === 'function' ? sc.model(lab) : sc.model; return { neutral: true, head: 'Saved to your lab book.', msg: m ? `Compare with one way to put it: ${m}` : '' }; },
      retry() {}, reveal() {},
      lock(on) { ta.readOnly = on; coach.disabled = on || ta.value.trim().length < 30; },
    };
  };

  /* The next question: what would he investigate now? Kept in his lab book. Never marked. */
  TYPES.next = (host, sc, ctx) => {
    const lab = ctx.lab;
    const id = 'iqn' + Math.random().toString(36).slice(2, 7);
    const w = el('div', 'iq-write');
    const testable = new Set(((ctx.inv && ctx.inv.follow) || []).map((f) => f.question));
    w.innerHTML = `${sc.ideas ? `<div class="lab">Start from one of these, or write your own</div><div class="iq-chips">${sc.ideas.map((s, k) => `<button class="iq-chip" type="button" data-k="${k}" aria-pressed="false">${testable.has(s) ? '<span class="t">You can test this one next, on the same apparatus</span>' : ''}${s}</button>`).join('')}</div>` : ''}
      <textarea class="field" id="${id}" maxlength="300" aria-label="Your next question" placeholder="What would you change, and what would you measure?" style="min-height:96px"></textarea>`;
    host.appendChild(w);
    const ta = w.querySelector('textarea');
    ta.value = lab.next || '';
    const upd = () => { lab.next = ta.value; ctx.changed(); };
    ta.addEventListener('input', () => { w.querySelectorAll('[data-k]').forEach((x) => x.setAttribute('aria-pressed', 'false')); upd(); });
    w.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { w.querySelectorAll('[data-k]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); ta.value = sc.ideas[+b.dataset.k]; upd(); }));
    return {
      ready: () => ta.value.trim().length >= 8,
      check() {
        lab.next = ta.value.trim();
        const book = S.store.get('notebook', 'list', []);
        const tid = ctx.tid, iid = ctx.inv.id;
        const k = book.findIndex((e) => e.t === tid && e.i === iid);
        const entry = { t: tid, i: iid, text: lab.next, at: new Date().toISOString() };
        if (k === -1) book.unshift(entry); else book[k] = entry;
        S.store.set('notebook', 'list', book.slice(0, 60));
        return { neutral: true, head: 'Saved to your lab book.', msg: sc.after || `Every real investigation starts with a question like this one. You will find it on the ${humOf(ctx.tid) ? 'Explore' : 'Simulate'} tab.` };
      },
      retry() {}, reveal() {},
      lock(on) { ta.readOnly = on; },
    };
  };

  const humOf = (tid) => { const t = S.cat.topic(tid); return !!t && S.isHum(t.subject); };
  const OPEN = new Set(['predict', 'plot', 'write', 'next']);

  /* ---------- running an investigation ---------- */
  S.investigate = (view, tid, iid) => {
    const t = S.cat.topic(tid);
    const { inv, base } = findInv(tid, iid);
    if (!inv || !t) { location.hash = `#/t/${tid}/simulate`; return null; }
    ['fitFrom', 'fitTo'].forEach((k) => { if (inv[k] != null && inv.vars[k] == null) inv.vars[k] = inv[k]; });
    const key = `${tid}/${iid}`;
    const draft = S.store.get('inquiry', 'draft:' + key, null);
    const first = base ? S.store.get('inquiry', `${tid}/${base.id}`, null) : null;
    if (base && !(draft && draft.lab) && !(first && (first.data || []).length)) { // a follow up compares with his own first readings, so those come first
      view.innerHTML = `<div class="s-${t.subject}"><div class="band"><div class="wrap"><a class="back" href="#/t/${tid}/simulate"><span aria-hidden="true">←</span> ${esc(t.name)}</a><h1>${esc(inv.title)}</h1><p>${inv.question}</p></div></div>
        <div class="wrap page iq-gate"><p>This follows up ${esc(base.title)}. Your new readings are compared with the readings you take there, on the same graph, so that investigation comes first.</p><a class="btn subj" style="justify-self:start" href="#/i/${tid}/${base.id}">Start ${esc(base.title)}</a></div></div>`;
      return null;
    }
    const lab = draft && draft.lab ? draft.lab : base ? { data: first.data.slice(), fit: first.fit, data2: [] } : { data: [] };
    let at = draft ? draft.i || 0 : 0;
    const screens = inv.screens.map((sc) => (OPEN.has(sc.type) && sc.open == null ? Object.assign({}, sc, { open: true }) : sc));
    S.store.set('me', 'last', tid);
    let finished = false; // once finished, leaving must not leave a draft behind
    const save = () => { if (!finished) S.store.set('inquiry', 'draft:' + key, { i: at, lab }); };
    return S.play(view, {
      subject: t.subject, title: inv.title, screens, start: at, lab, ctx: { inv, tid },
      onStep: (i) => { at = i; save(); },
      onExit: () => { save(); location.hash = `#/t/${tid}/simulate`; },
      onDone(res, ui) {
        finished = true;
        const was = S.store.get('inquiry', key, null);
        S.store.set('inquiry', key, { done: (was && was.done) || new Date().toISOString(), again: was && was.done ? new Date().toISOString() : undefined, data: lab.data, data2: lab.data2, predict: lab.predictText, written: lab.written, next: lab.next, fit: lab.fit, fit2: lab.fit2 });
        S.store.set('inquiry', 'draft:' + key, null);
        const pts = sorted(lab);
        const D = S.MAP || { ideas: [], topics: [] };
        const nameOf = (id) => { const n = D.ideas.find((i) => i.id === id) || D.topics.find((x) => x.id === id); return n ? n.name : id; };
        const subjOf = (id) => { const n = D.ideas.find((i) => i.id === id) || D.topics.find((x) => x.id === id); const tt = n && (n.topic ? D.topics.find((x) => x.id === n.topic) : n); const s = tt && S.cat.subject(tt.subject); return s ? s.name : ''; };
        ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">${esc(t.name)} · investigation finished</div><h1>${esc(inv.title)}</h1></div>
          <div class="iq-you"><span>Your question</span>${inv.question}</div>
          ${lab.predictText ? `<div class="iq-you"><span>You predicted</span>${esc(lab.predictText)}</div>` : ''}
          ${inv.finding ? `<div class="iq-you"><span>What the readings showed</span>${inv.finding}</div>` : ''}
          ${pts.length && !inv.noGraph ? labGraph(inv, lab, { fit: true }) : ''}
          ${pts.length ? labTables(inv, lab) : ''}
          ${lab.written ? `<div class="iq-you"><span>Your conclusion</span>${esc(lab.written)}</div>` : ''}
          ${(inv.follow || []).map((f) => `<a class="iq-card iq-follow" href="#/i/${tid}/${f.id}"><span class="k">Follow it up · about ${f.mins || 8} minutes · the same apparatus</span><b>${esc(f.title)}</b><q>${f.question}</q><span class="btn subj small go">Test it</span></a>`).join('')}
          ${inv.links && inv.links.length ? `<div><div class="lab">Where this idea shows up again</div><ul class="iq-links">${inv.links.map((l) => `<li><a href="#/map/${encodeURIComponent(l.to)}"><b>${esc(nameOf(l.to))}</b><span>${esc(subjOf(l.to))}${subjOf(l.to) ? '. ' : ''}${l.text}</span></a></li>`).join('')}</ul></div>` : ''}
          ${lab.next ? `<div class="iq-you"><span>Your next question, saved in your lab book</span>${esc(lab.next)}${S.plan ? `<div class="pl-book"><a class="btn small quiet" href="#/p/${tid}/${iid}">Plan how you would test it</a></div>` : ''}</div>` : ''}`;
        ui.acts.appendChild(ui.btn('Back to the topic', 'subj main', ui.leave));
      },
    });
  };

  /* ---------- the Investigate section of a topic's Simulate tab ---------- */
  S.investigations = (body, t, T) => {
    const list = (T && T.investigations) || [];
    if (!list.length) return false;
    const mins = list.map((i) => i.mins || 10), lo = Math.min(...mins), hi = Math.max(...mins);
    const sec = el('section', 'iq-sec', `<div><h2>Investigate</h2><p class="small" style="margin-top:4px">${S.isHum(t.subject) ? 'Fieldwork on models and real records: you plan what to measure, predict, take the readings, find the pattern and explain it.' : 'Real enquiries: you plan a fair test, predict, take the readings, find the pattern and explain it.'} About ${lo === hi ? lo : `${lo} to ${hi}`} minutes each.</p></div><div class="iq-cards"></div>`);
    const cards = sec.querySelector('.iq-cards');
    list.forEach((inv, k) => {
      const key = `${t.id}/${inv.id}`;
      const rec = S.store.get('inquiry', key, null), draft = S.store.get('inquiry', 'draft:' + key, null);
      const go = draft ? 'Continue' : rec ? 'Investigate again' : 'Start';
      cards.insertAdjacentHTML('beforeend', `<a class="iq-card" href="#/i/${t.id}/${inv.id}"><span class="k">Investigation ${k + 1} · about ${inv.mins || 10} minutes${rec ? ' · done' : ''}</span><b>${esc(inv.title)}</b><q>${inv.question}</q><span class="btn subj small go">${go}</span></a>`);
      if (rec) (inv.follow || []).forEach((f) => {
        const fk = `${t.id}/${f.id}`, fr = S.store.get('inquiry', fk, null), fd = S.store.get('inquiry', 'draft:' + fk, null);
        cards.insertAdjacentHTML('beforeend', `<a class="iq-card iq-follow" href="#/i/${t.id}/${f.id}"><span class="k">Follow it up · about ${f.mins || 8} minutes${fr ? ' · done' : ''}</span><b>${esc(f.title)}</b><q>${f.question}</q><span class="btn subj small go">${fd ? 'Continue' : fr ? 'Test it again' : 'Test it'}</span></a>`);
      });
    });
    body.appendChild(sec);
    const book = S.store.get('notebook', 'list', []).filter((e) => e.t === t.id);
    if (book.length) {
      const names = Object.fromEntries(list.flatMap((i) => [[i.id, i.title], ...(i.follow || []).map((f) => [f.id, f.title])]));
      const planned = (e) => S.store.get('notebook', `plan:${e.t}/${e.i}`, null);
      body.appendChild(el('section', 'iq-sec', `<div><h2>Your lab book</h2><p class="small" style="margin-top:4px">The questions you asked at the end of each investigation. Any of them could be your next investigation: plan one, and the plan is kept here.</p></div><ul class="iq-book">${book.map((e) => { const pl = planned(e); return `<li><span>After ${esc(names[e.i] || 'an investigation')}</span>${esc(e.text)}<div class="pl-book"><a class="btn small ${pl && pl.done ? 'quiet' : 'subj'}" href="#/p/${esc(e.t)}/${esc(e.i)}">${pl && pl.done ? 'Open your plan' : pl ? 'Go on with your plan' : 'Plan it'}</a>${pl && pl.done ? '<span class="tag">Planned</span>' : ''}</div></li>`; }).join('')}</ul><a class="hm-link" href="#/book">Your whole lab book, across every subject</a>`));
    }
    return true;
  };

  /* ---------- the lab book: every investigation finished, every question asked, every plan ---------- */
  const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); // made once: a new one for every record is slow on a phone
  const when = (iso) => { try { return DAY.format(new Date(iso)); } catch (_) { return ''; } };
  /* Shapes across subjects: his own graphs grouped by the shape they make, so one piece of mathematics is seen at work
     in several sciences. Each investigation with a graph names its shape (inv.shape); the shapes are defined here. */
  const SHAPES = [
    { id: 'direct', name: 'A straight line through the origin', rule: 'y = kx', words: 'Direct proportion. Double one quantity and the other doubles, so y ÷ x is the same for every reading.', map: 'm-prop' },
    { id: 'linear', name: 'A straight line that misses the origin', rule: 'y = ax + b', words: 'A linear relationship. Equal steps in x give equal steps in y, but y is not zero when x is zero, so y ÷ x changes from reading to reading.', map: 'lm-linf' },
    { id: 'inverse', name: 'A curve that falls steeply, then gently', rule: 'xy = k', words: 'Inverse proportion. Double one quantity and the other halves, so x × y is the same for every reading.', map: 'm-prop' },
    { id: 'exponential', name: 'A curve that climbs faster and faster', rule: 'y = 2<sup>x</sup>', words: 'Exponential growth. Each step multiplies by the same number, so each jump is bigger than the one before.', map: 'm-exp' },
    { id: 'decay', name: 'A curve that falls more and more gently', rule: 'y = a × r<sup>x</sup>', words: 'Exponential decay. Each step multiplies by the same number less than 1, so each drop is smaller than the one before, and the curve never quite reaches zero.', map: 'm-exp' },
    { id: 'curve', name: 'Curves with no simple rule, yet', rule: '', words: 'Not every pattern has a formula you know yet. Describe the shape in words: where it is steep, where it levels off, where it holds still. Later years give some of these curves names.' },
  ];
  S.inq.SHAPES = SHAPES;
  const shapesHTML = () => {
    const D = S.MAP || { ideas: [], topics: [] };
    const nameOf = (id) => { const n = D.ideas.find((i) => i.id === id) || D.topics.find((x) => x.id === id); return n ? n.name : id; };
    const subjName = (sid) => { const sj = S.cat.subject(sid); return sj ? sj.name : ''; };
    const and = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
    const bases = all();
    let any = false;
    const html = SHAPES.map((sh) => {
      const mem = bases.filter((e) => e.inv.shape === sh.id).map((e) => ({ e, rec: S.store.get('inquiry', `${e.tid}/${e.inv.id}`, null) }));
      if (!mem.length) return '';
      const done = mem.filter((g) => g.rec && g.rec.done && (g.rec.data || []).length);
      if (done.length) any = true;
      const found = [...new Set(done.map((g) => subjName(g.e.subject)))].filter(Boolean);
      const cards = mem.map(({ e, rec }) => (rec && rec.done && (rec.data || []).length
        ? `<button type="button" class="lb-th s-${e.subject}" data-rec="${e.tid}/${e.inv.id}" aria-label="Open your record: ${esc(e.inv.title)}">${labGraph(e.inv, rec, { fit: true, aria: `Your graph from ${esc(e.inv.title)}` })}<span>${esc(subjName(e.subject))} · ${esc(e.inv.title)}</span></button>`
        : `<a class="lb-th todo s-${e.subject}" href="#/i/${e.tid}/${e.inv.id}"><span class="q">${e.inv.question}</span><span>${esc(subjName(e.subject))} · ${esc(e.inv.title)} · not investigated yet</span></a>`)).join('');
      return `<div class="lb-shape"><div class="hd"><h3>${sh.name}</h3>${sh.rule ? `<span class="m rule">${sh.rule}</span>` : ''}</div><p>${sh.words}${found.length > 1 ? ` You have found it in ${and(found)}.` : ''}</p><div class="lb-ths">${cards}</div>${sh.map ? `<a class="lb-map" href="#/map/${sh.map}">On the map: ${esc(nameOf(sh.map))}</a>` : ''}</div>`;
    }).join('');
    return any ? html : '';
  };

  S.labBook = (view) => {
    const list = all();
    const done = every().map((e) => Object.assign({ rec: S.store.get('inquiry', `${e.tid}/${e.inv.id}`, null) }, e)).filter((e) => e.rec && e.rec.done)
      .sort((a, b) => String(b.rec.again || b.rec.done).localeCompare(String(a.rec.again || a.rec.done)));
    const book = S.store.get('notebook', 'list', []);
    const invOf = (tid, iid) => findInv(tid, iid).inv;
    const testOf = (e) => { const b = invOf(e.t, e.i); return ((b && b.follow) || []).find((f) => f.question === e.text); };
    const subjOf = (tid) => { const t = S.cat.topic(tid); return t ? t.subject : 'all'; };
    const place = (tid) => { const t = S.cat.topic(tid), sj = t && S.cat.subject(t.subject); return t ? `${sj ? sj.name + ', ' : ''}${t.name}` : ''; };
    const first = list.find((e) => status(e) !== 'done') || list[0];
    const shapes = shapesHTML();
    const qs = book.map((e) => {
      const pl = S.store.get('notebook', `plan:${e.t}/${e.i}`, null), inv = invOf(e.t, e.i);
      const f = testOf(e);
      return `<li class="s-${subjOf(e.t)}"><span>${esc(place(e.t))} · after ${esc(inv ? inv.title : 'an investigation')}</span>${esc(e.text)}<div class="pl-book">${f ? `<a class="btn small subj" href="#/i/${esc(e.t)}/${f.id}">Test it</a>` : ''}<a class="btn small ${pl && pl.done || f ? 'quiet' : 'subj'}" href="#/p/${esc(e.t)}/${esc(e.i)}">${pl && pl.done ? 'Open your plan' : pl ? 'Go on with your plan' : 'Plan it'}</a>${pl && pl.done ? '<span class="tag">Planned</span>' : ''}</div></li>`;
    }).join('');
    // A record is drawn when it is opened: a year of graphs drawn at once would make this page slow to open.
    const inside = (e) => {
      const V = e.inv.vars, r = e.rec, pts = (r.data || []).slice().sort((a, b) => a.x - b.x);
      return `<div class="iq-you"><span>Your question</span>${e.inv.question}</div>
        ${r.predict ? `<div class="iq-you"><span>You predicted</span>${esc(r.predict)}</div>` : ''}
        ${pts.length && !e.inv.noGraph ? labGraph(e.inv, r, { fit: true, aria: `Your graph of ${V.y.label} against ${V.x.label}` }) : ''}
        ${pts.length ? labTables(e.inv, r) : ''}
        ${r.written ? `<div class="iq-you"><span>Your conclusion</span>${esc(r.written)}</div>` : ''}
        ${e.inv.finding ? `<div class="iq-you"><span>What the readings showed</span>${e.inv.finding}</div>` : ''}
        <a class="btn small quiet" style="justify-self:start" href="#/i/${e.tid}/${e.inv.id}">Investigate again</a>`;
    };
    const recs = done.map((e, k) => `<details class="lb-rec s-${e.subject}" data-rec="${e.tid}/${e.inv.id}" data-k="${k}"><summary><span class="k">${esc(place(e.tid))} · ${esc(when(e.rec.again || e.rec.done))}</span><b>${esc(e.inv.title)}</b><span class="more">Open your record</span></summary><div class="in"></div></details>`).join('');
    view.innerHTML = `<div class="s-all"><div class="band"><div class="wrap"><a class="back" href="#/"><span aria-hidden="true">←</span> Home</a><h1>Your lab book</h1><p>Every investigation you finish is kept here, with your own readings, graph and conclusion, and so is every question you want to investigate next.</p></div></div>
      <div class="wrap page lb">
        <section><h2>Questions to investigate</h2>${qs ? `<p class="small">Asked at the end of your investigations. Plan one as a fair test of your own.</p><ul class="iq-book">${qs}</ul>` : '<p class="lb-none">Each investigation ends with a question of your own. They will gather here.</p>'}</section>
        <section><h2>Investigations done</h2>${recs || `<p class="lb-none">None yet. Your readings, your graph and your conclusion will be kept here.</p>${first ? `<a class="btn subj" style="justify-self:start" href="#/i/${first.tid}/${first.inv.id}">Start with ${esc(first.inv.title)}</a>` : ''}`}</section>
        ${shapes ? `<section class="lb-shapes"><h2>Shapes across subjects</h2><p class="small">The same few shapes turn up in every subject. Each is a piece of mathematics, and knowing which one you have lets you predict readings you never took. Tap one of your graphs to open its record.</p>${shapes}</section>` : ''}
      </div></div>`;
    const draw = (d) => { const b = d.querySelector('.in'); if (!b.firstChild) b.innerHTML = inside(done[+d.dataset.k]); };
    view.querySelectorAll('details.lb-rec').forEach((d) => d.addEventListener('toggle', () => { if (d.open) draw(d); }));
    view.querySelectorAll('button.lb-th').forEach((b) => b.addEventListener('click', () => {
      const d = view.querySelector(`details.lb-rec[data-rec="${b.dataset.rec}"]`); if (!d) return;
      draw(d); d.open = true; d.scrollIntoView({ block: 'start', behavior: S.reducedMotion() ? 'auto' : 'smooth' }); const sm = d.querySelector('summary'); if (sm) sm.focus({ preventScroll: true });
    }));
    return null;
  };
})();
