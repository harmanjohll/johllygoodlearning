/* =========================================================
   Secondary Studio: interactives for History, Unit 2, the fall of
   Singapore (Lower Secondary)
   campaign  ten weeks down the Malay Peninsula, 8 December 1941 to
             31 January 1942, stop by stop: what happened and why
             the defenders had to move back
   guard     early February 1942, in Percival's place: read four
             reports, then choose where the strongest troops go; each
             choice has a gain and a cost, and none is marked
   week      the island from 8 to 15 February 1942, day by day, with
             the ground held by each side
   Each follows the contract in AUTHORING.md. Class prefix: si-
   The facts behind every label are cited in the topic file that uses
   them (topics/h-port.js). The maps are simplified, and the shaded
   land is only roughly drawn. The gains and costs in guard are the
   studio's summary, not anyone's words.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;

  S.css('siege', `
.si-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.si-w>*{min-width:0}
.si-box{width:100%}
.si-svg{width:100%;height:auto;display:block;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper)}
.si-svg *{vector-effect:non-scaling-stroke}
.si-svg .sea{fill:color-mix(in srgb,var(--geography,#2E6763) 12%,var(--paper))}
.si-svg .land{fill:var(--bg2);stroke:var(--line2);stroke-width:1.2;stroke-linejoin:round}
.si-svg .held{fill:color-mix(in srgb,var(--shu) 34%,var(--paper))}
.si-svg .edge{fill:none;stroke:var(--line2);stroke-width:1.2;stroke-linejoin:round}
.si-svg .front{fill:none;stroke:var(--shu);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.si-svg .move{fill:none;stroke:var(--shu);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.si-svg .head{fill:var(--shu)}
.si-svg .st{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.si-svg .st.on{fill:var(--ink);stroke:var(--ink)}
.si-svg .st.sg{fill:var(--subj);stroke:var(--subj)}
.si-svg .own{fill:color-mix(in srgb,var(--subj) 26%,var(--paper));stroke:var(--subj);stroke-width:1.6}
.si-svg .note{fill:var(--paper);stroke:var(--ink);stroke-width:1.6}
.si-svg .note.on{fill:var(--ink)}
.si-svg .nm{font:600 12px var(--text);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:3.2;stroke-linejoin:round}
.si-svg .nm.quiet{font-weight:500;fill:var(--ink2)}
.si-svg .nm.in{stroke:none;fill:var(--paper)}
.si-svg .nm.out{stroke:none}
.si-svg .big{font:600 18px var(--display);fill:var(--ink)}
.si-svg .hull{fill:var(--ink);stroke:var(--ink);stroke-width:1}
.si-svg .gap{fill:none;stroke:var(--shu);stroke-width:2.4;stroke-linecap:round}
.si-card{width:100%;box-sizing:border-box;border:1.5px solid var(--line2);border-radius:12px;padding:12px 14px;display:grid;gap:8px;align-content:start}
.si-card h4{margin:0;font:600 17px/1.3 var(--display)}
.si-card p{margin:0;font-size:15px;line-height:1.45}
.si-card dl{margin:0;display:grid;gap:2px;font-size:15px;line-height:1.45}
.si-card dt{font-weight:600;font-size:13.5px;color:var(--ink2);margin-top:6px}
.si-card dt:first-child{margin-top:0}
.si-card dd{margin:0}
.si-rep{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));width:100%;max-width:380px}
.si-rep button{padding:0 2px}
.si-four{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.si-four button{min-height:48px;white-space:normal;line-height:1.25}
`);

  const f = (n) => Math.round(n * 10) / 10;
  const path = (pts, X, Y) => 'M' + pts.map(([a, b]) => `${f(X(a))} ${f(Y(b))}`).join('L') + 'Z';
  const open = (pts, X, Y) => 'M' + pts.map(([a, b]) => `${f(X(a))} ${f(Y(b))}`).join('L');
  const text = (x, y, s, cls = 'nm', a = 'start') => `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${a}">${s}</text>`;
  let uid = 0;
  /** An arrow along pts (already in drawing units). */
  function arrow(pts) {
    const n = pts.length, [x1, y1] = pts[n - 2], [x2, y2] = pts[n - 1], a = Math.atan2(y2 - y1, x2 - x1), k = 7;
    const w = (q) => `${f(x2 - k * Math.cos(a + q))} ${f(y2 - k * Math.sin(a + q))}`;
    return `<path class="move" d="M${pts.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}"/><path class="head" d="M${f(x2 + 2 * Math.cos(a))} ${f(y2 + 2 * Math.sin(a))}L${w(0.5)}L${w(-0.5)}Z"/>`;
  }

  /* ---------- the Malay Peninsula ---------- */
  const PX = (lon) => (lon - 99.1) * 47 + 26, PY = (lat) => (7.75 - lat) * 47;
  const PEN = [[98.4, 8.2], [98.9, 8.05], [99.35, 7.25], [100, 6.62], [100.15, 6.4], [100.33, 6.1], [100.35, 5.7], [100.4, 5.1], [100.58, 4.72], [100.6, 4.2], [100.78, 3.95], [101.24, 3.33], [101.32, 3], [101.8, 2.5], [102.25, 2.17], [102.55, 2.03], [102.92, 1.8], [103.38, 1.46], [103.52, 1.27], [103.65, 1.44], [103.78, 1.47], [103.92, 1.45], [104.1, 1.42], [104.27, 1.35], [104.28, 1.62], [104.1, 2.02], [103.85, 2.43], [103.62, 2.65], [103.44, 3], [103.42, 3.8], [103.45, 4.25], [103.42, 4.78], [103.12, 5.33], [102.55, 5.85], [102.28, 6.2], [101.85, 6.45], [101.3, 6.92], [101, 6.87], [100.6, 7.2], [100.3, 8], [100.2, 8.4]];
  const ISLE = [[103.63, 1.3], [103.65, 1.38], [103.7, 1.44], [103.82, 1.46], [103.9, 1.42], [104, 1.38], [103.95, 1.31], [103.86, 1.27], [103.75, 1.28]];
  const SUM = [[98.4, 3.6], [99.4, 3.4], [100.1, 2.7], [100.8, 2.2], [101.5, 1.95], [102.1, 1.5], [102.8, 0.9], [103.2, 0.6], [98.4, 0.6]];
  const P = (lon, lat) => [PX(lon), PY(lat)];
  // `front`: a line from the west to the east coast; land north of it is shaded.
  const STOPS = [
    { id: 'land', date: '8 December', head: 'The landings', at: [102.25, 6.13], place: 'Kota Bharu', lab: [8, 14, 'start'],
      what: 'Japanese troops land at Kota Bharu in Malaya, and at Singora and Patani in Thailand. The same day, the first bombs fall on Singapore.',
      why: 'Malaya has too few aircraft to stop them, and many of those are destroyed on the ground on the first day.' },
    { id: 'ships', date: '10 December', head: 'Two warships are lost', at: [104.05, 3.75], place: 'off Kuantan', lab: [0, 26, 'middle'],
      what: 'Japanese aircraft sink the Prince of Wales and the Repulse, the two large ships that Britain has sent.',
      why: 'The ships have no aircraft to protect them. Now Japan can land troops almost anywhere along the coast.' },
    { id: 'jitra', date: '11 to 13 December', head: 'Jitra', at: [100.42, 6.27], place: 'Jitra', lab: [9, 4, 'start'], front: [[98, 6.05], [100.9, 6.05], [101.7, 5.75], [102.7, 5.6], [106, 5.6]],
      what: 'The first line of defence in the north gives way in three days.',
      why: 'Japan attacks with tanks, and the defenders have none. Heavy rain has flooded their trenches.' },
    { id: 'kampar', date: '30 December to 2 January', head: 'Kampar', at: [101.15, 4.31], place: 'Kampar', lab: [9, 4, 'start'], front: [[98, 4.55], [101.5, 4.55], [102.3, 4.5], [106, 4.3]],
      what: 'British and Indian soldiers hold strong ground here for four days, and beat back every attack.',
      why: 'Then more Japanese troops land from the sea behind them. They must leave, or be cut off.' },
    { id: 'slim', date: '7 January', head: 'Slim River', at: [101.4, 3.83], place: 'Slim River', lab: [9, 4, 'start'], front: [[98, 3.6], [101.6, 3.72], [102.4, 3.6], [106, 3.5]],
      what: 'In heavy rain, before dawn, about twenty tanks break straight down the road and through the defences. Four days later Japan’s army enters Kuala Lumpur, and nobody defends it.',
      why: 'The defenders did not expect tanks to attack at night, and could not close the road in time.' },
    { id: 'gemas', date: '14 January', head: 'Gemas', at: [102.42, 2.52], place: 'Gemas', lab: [9, -2, 'start'], front: [[98, 2.62], [102.35, 2.62], [103, 2.8], [106, 2.9]],
      what: 'Australian soldiers let hundreds of troops on bicycles pass, then blow up a bridge and open fire. It is one of the hardest blows Japan’s army meets.',
      why: 'The bridge is mended within six hours, and troops who land on the west coast near Muar get behind the line again.' },
    { id: 'gap', date: '31 January', head: 'The Causeway', at: [103.77, 1.45], place: 'the Causeway', lab: [-10, -8, 'end'], front: [[98, 1.2], [103.4, 1.2], [103.62, 1.452], [103.78, 1.478], [103.92, 1.46], [104.4, 1.3], [106, 1.3]],
      what: 'The last soldiers cross to Singapore, and engineers blow a gap of about 21 metres in the Causeway.',
      why: 'It keeps the attackers out for just over a week. The blast also cuts the pipe that brings water from Johor.' },
  ];
  S.campaignStops = STOPS;
  /** The land and sea of that map, for others to draw on: a 340 by 330 box, with X and Y turning a longitude and a latitude into places in it. */
  S.peninsula = { X: PX, Y: PY, svg: () => `<rect class="sea" width="340" height="330"/>${[SUM, PEN, ISLE].map((p) => `<path class="land" d="${path(p, PX, PY)}"/>`).join('')}` };
  /** The map of the peninsula at stop i (0 to 6), as SVG inside a 340 by 330 box. */
  S.campaignMap = (i) => {
    const s = STOPS[i], id = `si-c${++uid}`, land = path(PEN, PX, PY);
    const plane = (x, y) => `<g class="hull" transform="translate(${f(x)} ${f(y)})"><path d="M-7 0H8M1 -7L3 0L1 7M-6 -3V3" fill="none"/></g>`;
    const ship = (x, y) => `<path class="hull" d="M${f(x - 9)} ${f(y)}H${f(x + 9)}L${f(x + 6)} ${f(y + 4)}H${f(x - 7)}ZM${f(x - 4)} ${f(y)}v-4h7v4Z"/>`;
    let g = `<rect class="sea" width="340" height="330"/><path class="land" d="${path(SUM, PX, PY)}"/><path class="land" d="${land}"/><path class="land" d="${path(ISLE, PX, PY)}"/>`;
    const last = STOPS.slice(0, i + 1).filter((x) => x.front).pop();
    if (last) g += `<clipPath id="${id}"><path d="${land}"/></clipPath><path class="held" clip-path="url(#${id})" d="${open(last.front, PX, PY)}L340 -20L-20 -20Z"/><g clip-path="url(#${id})"><path class="front" d="${open(last.front, PX, PY)}"/></g><path class="edge" d="${land}"/>`;
    // the first landings show until the army is ashore; later ones as they happen
    const L = (from, to) => arrow([P(...from), P(...to)]);
    if (i < 2) g += L([101.5, 7.72], [100.72, 7.26]) + L([102.1, 7.5], [101.34, 6.98]) + L([103.1, 6.85], [102.38, 6.27]);
    if (i === 3) g += L([100.1, 3.55], [100.86, 3.9]);
    if (i === 5) g += L([101.95, 1.62], [102.5, 1.98]);
    if (i === 1) { const [x, y] = P(104.05, 3.75); g += ship(x - 8, y) + ship(x + 14, y + 9) + plane(x - 16, y - 22) + plane(x + 8, y - 30); }
    if (i > 1) STOPS.slice(2, i).forEach((q) => { const [x, y] = P(...q.at); g += `<circle class="st" cx="${f(x)}" cy="${f(y)}" r="3"/>`; });
    if (i !== 1 && i !== 6) { const [x, y] = P(...s.at); g += `<circle class="st on" cx="${f(x)}" cy="${f(y)}" r="4.2"/>`; }
    { const [x, y] = P(...s.at); g += text(x + s.lab[0], y + s.lab[1], s.place, 'nm', s.lab[2]); }
    if (i === 0) g += text(...P(100.52, 7.02), 'Singora', 'nm', 'end') + text(...P(101.12, 6.42), 'Patani', 'nm', 'end');
    if (i === 4) { const [x, y] = P(101.69, 3.14); g += `<circle class="st" cx="${f(x)}" cy="${f(y)}" r="3"/>` + text(x + 8, y + 5, 'Kuala Lumpur', 'nm quiet'); }
    if (i === 6) { const [x, y] = P(103.77, 1.45); g += `<path class="gap" d="M${f(x - 5)} ${f(y - 5)}l10 10m0 -10l-10 10"/>`; }
    { const [x, y] = P(103.85, 1.3); g += `<circle class="st sg" cx="${f(x)}" cy="${f(y)}" r="4.2"/>` + text(x + 9, y + 12, 'Singapore'); }
    return g + text(...P(99.5, 2.35), 'Sumatra', 'nm quiet', 'middle') + text(330, 24, s.date.replace(/ to .*/, (m) => (/^ to \d+ /.test(m) && !/January/.test(m) ? m : '')), 'big', 'end');
  };

  /* ---------- a stepper: Back and Next through a list of cards ---------- */
  // o: n, draw(i) -> { svg, label, card, cap }, mode 'explore' | 'tour' | 'find', cfg
  function stepper(host, cfg, ctx, o) {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let i = Math.max(0, Math.min(o.n - 1, cfg.at || 0)), done = false; const seen = new Set([i]);
    const w = el('div', 'si-w'); host.appendChild(w);
    const box = el('div', 'si-box'); w.appendChild(box);
    const nav = el('div', 'hs-pick'); if (mode !== 'show') w.appendChild(nav);
    nav.innerHTML = '<button type="button" data-d="-1">Back</button><button type="button" data-d="1">Next</button>';
    const card = el('div', 'si-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cap = el('div', 'hs-cap'); w.appendChild(cap);
    const [back, next] = nav.children;
    function paint() {
      const d = o.draw(i);
      box.innerHTML = d.svg; card.innerHTML = d.card;
      back.disabled = i === 0; next.disabled = i === o.n - 1;
      cap.textContent = mode === 'tour' && seen.size < o.n ? `${o.word} ${i + 1} of ${o.n}` : mode === 'show' ? d.cap : `${o.word} ${i + 1} of ${o.n}. ${d.cap}`;
    }
    nav.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-d]'); if (!b || b.disabled || done) return;
      i += +b.dataset.d; seen.add(i); paint(); ctx.changed();
      if (b.disabled) (b === next ? back : next).focus({ preventScroll: true });
    });
    paint();
    return {
      ready: () => (mode === 'tour' ? seen.size === o.n : mode === 'find' ? seen.size > 1 : true),
      check() {
        if (mode !== 'find') return { ok: true };
        if (i === cfg.answer) { done = true; return { ok: true }; }
        return { ok: false, msg: (cfg.wrong || {})[i] || o.miss(i) };
      },
      retry() { done = false; },
      reveal() { for (let k = 0; k < o.n; k++) seen.add(k); if (mode === 'find') { i = cfg.answer; done = true; } paint(); },
      lock(k) { if (mode === 'find') done = !!k; },
    };
  }
  const dl = (rows) => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

  // cfg: at (first stop), mode 'explore' | 'tour' (ready once every stop is seen) | 'find' (answer: a stop's number, wrong), static.
  S.widget('campaign', (host, cfg, ctx) => stepper(host, cfg, ctx, {
    n: STOPS.length, word: 'Stop',
    miss: (i) => `${STOPS[i].place}, ${STOPS[i].date}. ${STOPS[i].why}`,
    draw: (i) => { const s = STOPS[i]; return {
      svg: `<svg class="si-svg" viewBox="0 0 340 330" role="img" aria-label="A map of the Malay Peninsula. ${s.date}, ${s.place}. ${s.what}">${S.campaignMap(i)}</svg>`,
      card: `<h4>${s.head}, ${s.date}</h4>${dl([['What happened', s.what], [i === 6 ? 'What it did' : 'Why', s.why]])}`,
      cap: 'Shaded: reached by Japan’s army, roughly.' }; },
  }));

  /* ---------- the island ---------- */
  const IX = (lon) => (lon - 103.587) * 740, IY = (lat) => (1.512 - lat) * 740;
  const COAST = [[103.636, 1.302], [103.622, 1.325], [103.634, 1.352], [103.652, 1.382], [103.664, 1.408], [103.688, 1.437], [103.706, 1.446], [103.722, 1.443], [103.735, 1.449], [103.745, 1.441], [103.768, 1.447], [103.8, 1.452], [103.825, 1.464], [103.85, 1.454], [103.868, 1.436], [103.888, 1.428], [103.908, 1.421], [103.93, 1.404], [103.955, 1.386], [103.985, 1.392], [104.003, 1.374], [103.996, 1.34], [103.96, 1.317], [103.915, 1.3], [103.882, 1.296], [103.868, 1.302], [103.856, 1.28], [103.842, 1.264], [103.815, 1.262], [103.79, 1.27], [103.768, 1.287], [103.748, 1.3], [103.735, 1.312], [103.722, 1.304], [103.69, 1.306], [103.665, 1.294]];
  const JOHOR = [[103.55, 1.36], [103.602, 1.345], [103.618, 1.372], [103.64, 1.402], [103.662, 1.43], [103.686, 1.4475], [103.71, 1.4575], [103.74, 1.4595], [103.768, 1.458], [103.8, 1.468], [103.826, 1.4765], [103.856, 1.468], [103.878, 1.45], [103.905, 1.438], [103.93, 1.432], [103.975, 1.428], [104.01, 1.434], [104.06, 1.42], [104.08, 1.6], [103.55, 1.6]];
  const UBIN = [[103.925, 1.418], [103.95, 1.404], [103.985, 1.407], [103.992, 1.418], [103.96, 1.424]];
  const Q = (lon, lat) => [IX(lon), IY(lat)];
  const PLACES = { base: [103.835, 1.452], changi: [103.985, 1.372], kranji: [103.755, 1.437], sarimbun: [103.688, 1.428], tengah: [103.71, 1.386], bukit: [103.776, 1.345], ford: [103.768, 1.353], pasir: [103.79, 1.28], town: [103.852, 1.29], jurong: [103.722, 1.34] };
  const island = () => `<rect class="sea" width="340" height="206"/><path class="held" d="${path(JOHOR, IX, IY)}"/><path class="edge" d="${path(JOHOR, IX, IY)}"/><path class="land" d="${path(COAST, IX, IY)}"/><path class="land" d="${path(UBIN, IX, IY)}"/>` + text(8, 15, 'Johor', 'nm');
  const causeway = (cut) => { const [x, y] = Q(103.768, 1.452); return `<path class="front" style="stroke:var(--ink2)" d="M${f(x)} ${f(y - 5)}V${f(y + 4)}"/>` + (cut ? `<path class="gap" d="M${f(x - 3)} ${f(y - 3)}l6 6m0 -6l-6 6"/>` : ''); };
  const dotAt = (k, cls = 'st', r = 3) => { const [x, y] = Q(...PLACES[k]); return `<circle class="${cls}" cx="${f(x)}" cy="${f(y)}" r="${r}"/>`; };
  const nameAt = (k, s, dx, dy, a = 'start', cls = 'nm') => { const [x, y] = Q(...PLACES[k]); return text(x + dx, y + dy, s, cls, a); };

  /* ---------- week ---------- */
  // `held`: ground Japan's army had taken, or the defenders had left, as an area laid over the island.
  const DAYS = [
    { date: '8 February, at night', short: '8 February', head: 'The crossing', held: [[103.56, 1.3], [103.64, 1.36], [103.688, 1.4], [103.712, 1.42], [103.728, 1.52], [103.56, 1.52]], move: [[[103.67, 1.46], [103.684, 1.424]], [[103.7, 1.466], [103.705, 1.43]]], on: 'sarimbun', name: ['Sarimbun', 24, 10],
      rows: [['The fighting', 'About 13,000 Japanese troops cross the strait in the north west. About 3,000 Australians are there to meet them.'], ['What went wrong', 'Shells have cut the telephone lines. The beach lights stay dark, because no order comes to switch them on.']] },
    { date: '9 February', head: 'The airfield', held: [[103.56, 1.28], [103.675, 1.335], [103.715, 1.368], [103.735, 1.4], [103.742, 1.45], [103.75, 1.52], [103.56, 1.52]], move: [[[103.758, 1.468], [103.752, 1.436]]], on: 'tengah', name: ['Tengah airfield', 22, 5],
      rows: [['The fighting', 'Tengah airfield is lost. That night more troops land at Kranji, through burning oil on the water.'], ['What went wrong', 'Percival still expects another landing in the north east, so help reaches the north west late.']] },
    { date: '10 February', head: 'A line given up', held: [[103.56, 1.25], [103.7, 1.27], [103.728, 1.33], [103.762, 1.375], [103.778, 1.42], [103.775, 1.52], [103.56, 1.52]], on: 'jurong', name: ['Jurong', -9, 4, 'end'],
      rows: [['The fighting', 'The defenders leave their line near Jurong, because orders to prepare another line are misunderstood. The last aircraft have gone.'], ['From London', 'Churchill cables that the battle must be fought “to the bitter end at all costs”.']] },
    { date: '11 February', head: 'Bukit Timah', held: [[103.56, 1.25], [103.735, 1.27], [103.752, 1.312], [103.79, 1.33], [103.806, 1.37], [103.8, 1.42], [103.79, 1.52], [103.56, 1.52]], on: 'bukit', name: ['Bukit Timah', 28, 4],
      rows: [['The fighting', 'Bukit Timah falls, and with it the army’s main stores of food and fuel.'], ['From Yamashita', 'He calls on Percival to “give up this meaningless and desperate resistance”. His own supplies are running low, but he does not say so.']] },
    { date: '13 February', head: 'Round the town', held: 'ring', ring: [[103.772, 1.25], [103.778, 1.292], [103.8, 1.318], [103.83, 1.344], [103.862, 1.35], [103.892, 1.33], [103.905, 1.27]], on: 'town', name: ['the town', 0, 18, 'middle'],
      rows: [['The fighting', 'The defenders have drawn back to a line round the town. The reservoirs are now behind Japanese lines.'], ['At headquarters', 'Senior officers advise Percival to surrender, to spare the people. He refuses, but asks to be allowed to decide for himself.']] },
    { date: '14 February', head: 'Pasir Panjang', held: 'ring', ring: [[103.798, 1.25], [103.802, 1.292], [103.81, 1.318], [103.832, 1.338], [103.862, 1.344], [103.888, 1.328], [103.9, 1.27]], on: 'pasir', name: ['Pasir Panjang', 4, 18, 'middle'],
      rows: [['The fighting', 'For a second day the Malay Regiment fights for the ridge above Pasir Panjang. Lieutenant Adnan Saidi and many of his men are killed on Bukit Chandu.'], ['In the town', 'About a million people are crowded in, under bombs and shells. Water pours from broken pipes, and may soon run out.']] },
    { date: '15 February', head: 'The surrender', held: 'all', on: 'ford', name: ['Ford Factory', -9, 4, 'end'],
      rows: [['The end', 'Percival meets Yamashita at the Ford Factory in Bukit Timah. The surrender is agreed that evening.'], ['What it cost', 'About 7,000 people of Singapore have died in the fighting. About 80,000 soldiers become prisoners. Japan renames the island Syonan.']] },
  ];
  S.siegeDays = DAYS;
  /** The island on day i (0 to 6), as SVG inside a 340 by 206 box. */
  S.siegeMap = (i) => {
    const d = DAYS[i], id = `si-w${++uid}`, land = path(COAST, IX, IY);
    let area = '', line = '';
    if (d.held === 'all') area = '<rect class="held" x="-5" y="-5" width="350" height="220"/>';
    else if (d.held === 'ring') { area = `<path class="held" fill-rule="evenodd" d="M-5 -5H345V215H-5Z${path(d.ring, IX, IY)}"/>`; line = open(d.ring, IX, IY); }
    else { area = `<path class="held" d="${path(d.held, IX, IY)}"/>`; line = open(d.held.slice(0, -1), IX, IY); }
    let g = island() + `<clipPath id="${id}"><path d="${land}"/></clipPath><g clip-path="url(#${id})">${area}${line ? `<path class="front" d="${line}"/>` : ''}</g><path class="edge" d="${land}"/>` + causeway(i < 5);
    (d.move || []).forEach((m) => { g += arrow(m.map((q) => Q(...q))); });
    if (d.on !== 'town') g += dotAt('town', 'st sg', 4) + nameAt('town', 'the town', 8, 5);
    g += dotAt(d.on, d.on === 'town' ? 'st sg' : 'st on', 4.2) + nameAt(d.on, d.name[0], d.name[1], d.name[2], d.name[3] || 'start');
    return g + text(332, 199, d.short || d.date, 'big', 'end');
  };
  // cfg: at (first day), mode 'explore' | 'tour' (ready once every day is seen) | 'find' (answer: a day's number, wrong), static.
  S.widget('week', (host, cfg, ctx) => stepper(host, cfg, ctx, {
    n: DAYS.length, word: 'Day',
    miss: (i) => `${DAYS[i].date}. ${DAYS[i].rows[0][1]}`,
    draw: (i) => { const d = DAYS[i]; return {
      svg: `<svg class="si-svg" viewBox="0 0 340 206" role="img" aria-label="A map of Singapore island. ${d.date}. ${d.rows[0][1]}">${S.siegeMap(i)}</svg>`,
      card: `<h4>${d.head}, ${d.date}</h4>${dl(d.rows)}`,
      cap: 'Shaded: held by Japan’s army, roughly.' }; },
  }));

  /* ---------- guard ---------- */
  const REPORTS = [
    { at: [104.022, 1.345], t: 'Your own study', s: 'In 1937, as a staff officer here, you judged that a final attack, by sea and air, could come in the east, near Changi.' },
    { at: [103.915, 1.448], t: 'Across the water', s: 'Lookouts see Japanese troops moving about, opposite the north east of the island.' },
    { at: [103.692, 1.424], t: 'The strait', s: 'An adviser points to the north west. The strait is at its narrowest there, and creeks on the far side could hide boats.' },
    { at: [103.655, 1.462], t: 'A patrol', s: 'On the night of 6 February scouts row across in the north west. They find large numbers of troops, but no boats.' },
  ];
  const POSTS = {
    ne: { name: 'North east', put: [[103.872, 1.412], [103.898, 1.386]], gain: 'Your freshest soldiers guard the naval base and the way to Changi.', cost: 'About 3,000 men, with gaps between them, hold 16 km of coast in the north west.' },
    nw: { name: 'North west', put: [[103.722, 1.392], [103.672, 1.37]], gain: 'Your freshest soldiers wait where the strait is narrowest.', cost: 'If the troops seen in the north east are the real attack, the way to the naval base is open.' },
    all: { name: 'All along the coast', put: [[103.68, 1.395], [103.76, 1.428], [103.895, 1.402], [103.958, 1.338], [103.75, 1.32]], gain: 'Somebody is watching every beach.', cost: 'The coast is about 110 km long. You are strong nowhere, and have few soldiers left to send where they are needed.' },
    mid: { name: 'Back in the middle', put: [[103.8, 1.37], [103.825, 1.35]], gain: 'Your freshest soldiers can go wherever the attack comes.', cost: 'Few men meet the first boats on the beach, and help must reach them by road, at night, under shellfire.' },
  };
  const PK = Object.keys(POSTS);
  // cfg: mode 'explore' | 'tour' (ready once all four reports are read and a choice is made), static.
  S.widget('guard', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let r = mode === 'show' ? -1 : 0, pick = cfg.choice || ''; const seen = new Set([0]);
    const w = el('div', 'si-w'); host.appendChild(w);
    const box = el('div', 'si-box'); w.appendChild(box);
    const chips = el('div', 'hs-pick si-rep'); if (mode !== 'show') w.appendChild(chips);
    const rep = el('div', 'si-card'); rep.setAttribute('aria-live', 'polite'); if (mode !== 'show') w.appendChild(rep);
    const act = el('div', 'hs-pick si-four'); if (mode !== 'show') w.appendChild(act);
    const card = el('div', 'si-card'); card.setAttribute('aria-live', 'polite'); w.appendChild(card);
    const cap = el('div', 'hs-cap'); w.appendChild(cap);
    const all = () => seen.size === REPORTS.length;
    function paint() {
      let g = island() + causeway(true) + dotAt('base') + nameAt('base', 'naval base', 0, 17, 'middle') + dotAt('changi') + nameAt('changi', 'Changi', -8, 4, 'end') + dotAt('town', 'st sg', 4) + nameAt('town', 'the town', 8, 5);
      if (pick) POSTS[pick].put.forEach(([a, b]) => { const [x, y] = Q(a, b); g += `<rect class="own" x="${f(x - 8)}" y="${f(y - 5)}" width="16" height="10" rx="2"/>`; });
      if (mode !== 'show') REPORTS.forEach((q, i) => { const [x, y] = Q(...q.at), on = i === r; g += `<circle class="note${on ? ' on' : ''}" cx="${f(x)}" cy="${f(y)}" r="9"/>` + text(x, y + 4.3, i + 1, on ? 'nm in' : 'nm out', 'middle'); });
      box.innerHTML = `<svg class="si-svg" viewBox="0 0 340 206" role="img" aria-label="A map of Singapore island and the coast of Johor, early February 1942.${pick ? ` Your strongest troops: ${POSTS[pick].name.toLowerCase()}.` : ''}">${g}</svg>`;
      chips.innerHTML = REPORTS.map((q, i) => `<button type="button" data-r="${i}" aria-pressed="${i === r}" aria-label="Report ${i + 1}, ${q.t}">Report ${i + 1}</button>`).join('');
      if (r >= 0) rep.innerHTML = `<h4>${r + 1}. ${REPORTS[r].t}</h4><p>${REPORTS[r].s}</p>`;
      act.innerHTML = PK.map((k) => `<button type="button" data-p="${k}" aria-pressed="${k === pick}">${POSTS[k].name}</button>`).join('');
      card.innerHTML = pick ? dl([['Gain', POSTS[pick].gain], ['Cost', POSTS[pick].cost]]) : '<p>Where will you put your strongest and freshest soldiers?</p>';
      cap.textContent = mode === 'tour' && !all() ? `${seen.size} of ${REPORTS.length} reports read` : 'Boxes: your strongest soldiers. Others watch the rest.';
    }
    chips.addEventListener('click', (ev) => { const b = ev.target.closest('[data-r]'); if (!b) return; r = +b.dataset.r; seen.add(r); paint(); ctx.changed(); const n = chips.querySelector(`[data-r="${r}"]`); if (n) n.focus({ preventScroll: true }); });
    act.addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (!b) return; pick = b.dataset.p; paint(); ctx.changed(); const n = act.querySelector(`[data-p="${pick}"]`); if (n) n.focus({ preventScroll: true }); });
    paint();
    return {
      ready: () => (mode === 'tour' ? all() && !!pick : true),
      check: () => ({ ok: true }),
      retry() {}, lock() {},
      reveal() { REPORTS.forEach((_, i) => seen.add(i)); pick = pick || 'ne'; paint(); },
    };
  });
})();
