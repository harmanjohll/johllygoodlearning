/* =========================================================
   Secondary Studio: the apparatus for the History investigations
   boxrig     a box of seven papers about the people of Singapore,
              opened one at a time: letters, counts and a memory
   paperfig   one of those papers, or two, as a still figure
   wheelrig   a map wheel rolled down the road from Singora towards
              Singapore, to where Japan's army stood on six dates
   roadfig    the same road with its dates, as a still figure
   Every figure and quotation on the papers is cited in the topic
   file that uses them (topics/h-port.js), and so are the dates. The
   distances are measured by the studio along straight lines from
   town to town, so the road itself was longer; the rig says so.
   Loads after rigs.js (Studio.rig and the rg- classes) and siege.js
   (Studio.peninsula and the si-svg classes).
   Class prefix: ar-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, NB = '\u00a0';
  const f = (n) => Math.round(n * 10) / 10;

  S.css('archive', `
.ar-box{width:100%;max-width:440px;height:auto;display:block}
.ar-box *{vector-effect:non-scaling-stroke}
.ar-box .sheet{fill:var(--paper);stroke:var(--line2);stroke-width:1.3}
.ar-box .sheet.on{fill:color-mix(in srgb,var(--history,#7E5F22) 20%,var(--paper));stroke:var(--history,#7E5F22);stroke-width:1.8}
.ar-box .rule{stroke:var(--line2);stroke-width:1.2;fill:none}
.ar-box .rule.on{stroke:var(--history,#7E5F22)}
.ar-box .front{fill:color-mix(in srgb,var(--history,#7E5F22) 34%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.ar-box .slot{fill:var(--paper);stroke:var(--ink2);stroke-width:1.1}
.ar-pp{width:100%;max-width:440px;box-sizing:border-box;border:1.5px solid var(--line2);border-top:4px solid var(--history,#7E5F22);border-radius:4px 4px 10px 10px;background:color-mix(in srgb,var(--history,#7E5F22) 6%,var(--paper));padding:12px 16px 14px;display:grid;gap:8px;align-content:start;text-align:left}
.ar-hd{display:flex;justify-content:space-between;gap:12px;font:600 13.5px/1.3 var(--text);color:var(--ink2)}
.ar-pp q,.ar-n{font:500 19px/1.4 var(--display);color:var(--ink);quotes:none}
.ar-pp q::before,.ar-pp q::after{content:none}
.ar-n b{font:600 26px/1.2 var(--display)}
.ar-pp dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:3px 12px;font-size:14.5px;line-height:1.42}
.ar-pp dt{font-weight:600;color:var(--ink2)}
.ar-pp dd{margin:0;color:var(--ink)}
.ar-pp small{font-size:13.5px;line-height:1.4;color:var(--ink2)}
.ar-two{display:grid;gap:10px;width:100%;justify-items:center}
.ar-map .road{fill:none;stroke:var(--ink2);stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}
.ar-map .went{fill:none;stroke:var(--shu);stroke-width:3.4;stroke-linejoin:round;stroke-linecap:round}
.ar-map .pole{stroke:var(--ink);stroke-width:1.6;stroke-linecap:round}
.ar-map .flag{fill:var(--subj);stroke:var(--ink);stroke-width:1}
.ar-map .rim{fill:var(--paper);stroke:var(--ink);stroke-width:2}
.ar-map .spoke{stroke:var(--ink);stroke-width:1.2;fill:none}
.ar-map .grip{stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;fill:none}
.ar-map .tap{fill:transparent}
.ar-map .num2{font:600 12px var(--mono);fill:var(--ink);paint-order:stroke;stroke:var(--paper);stroke-width:3.2;stroke-linejoin:round}
`);

  /* ---------- a box of papers ---------- */
  // y: people in thousands, to 1 decimal place. say: what the paper says. how: how the writer knew.
  const PAPERS = [
    { id: 'lansdowne', kind: 'letter', x: 1820, y: 10, tag: 'Letter', date: '15 April 1820', list: 'to Lord Lansdowne', q: '“it now exceeds 10,000 principally Chinese”', who: 'Stamford Raffles', to: 'Lord Lansdowne, in Britain', how: 'The part quoted does not say.', num: '10,000' },
    { id: 'c1824', kind: 'count', x: 1824, y: 10.7, tag: 'Count', date: 'January 1824', list: 'census', n: '10,683', who: 'Officials in Singapore', to: 'The government', how: 'People were counted, group by group.', num: '10,683' },
    { id: 'memory', kind: 'memory', x: 1819, y: 0.5, tag: 'Memory', date: 'Printed in 1830', q: '“four or five hundred followers”', who: 'William Farquhar', to: 'Readers of a journal', how: 'He remembered the Temenggong’s people as he had found them in 1819.', num: '400 or 500' },
    { id: 'c1820', kind: 'count', x: 1820, y: 4.7, tag: 'Count', date: 'May 1820', list: 'Farquhar’s count', n: '4,727', extra: 'in 506 houses. Of these people, 1,159 were Chinese.', who: 'William Farquhar, in charge of the settlement', to: 'Raffles', how: 'People and houses were counted.', num: '4,727' },
    { id: 'c1836', kind: 'count', x: 1836, y: 30, tag: 'Count', date: '1836', list: 'yearly count', n: '29,980', who: 'Officials in Singapore', to: 'The government', how: 'People were counted, as in most years.', num: '29,980' },
    { id: 'duchess', kind: 'letter', x: 1819, y: 5, tag: 'Letter', date: 'June 1819', list: 'to the Duchess', q: '“it has received an accession of population exceeding 5,000”', extra: 'Accession: people who have joined.', who: 'Stamford Raffles', to: 'The Duchess of Somerset', how: 'The part quoted does not say.', num: '5,000' },
    { id: 'c1826', kind: 'count', x: 1826, y: 13.8, tag: 'Count', date: '1826', list: 'yearly count', n: '13,750', who: 'Officials in Singapore', to: 'The government', how: 'People were counted, as in most years.', num: '13,750' },
  ];
  const byId = (id) => PAPERS.find((p) => p.id === id);
  const paperHTML = (p) => `<div class="ar-hd"><span>${p.tag}</span><span>${p.date}</span></div>${p.q ? `<q>${p.q}</q>` : `<div class="ar-n"><b>${p.n}</b> people</div>`}${p.extra ? `<small>${p.extra}</small>` : ''}<dl><dt>Who</dt><dd>${p.who}</dd><dt>To whom</dt><dd>${p.to}</dd><dt>How they knew</dt><dd>${p.how}</dd></dl>`;
  const row = (p) => ({ x: p.x, y: p.y, list: p.list || p.tag, key: p.id });
  /** Why a paper does not belong in the set he is collecting. want: 'count' or 'letter'. */
  const no = (p, want) => (p.kind === want ? '' : want === 'count'
    ? (p.kind === 'letter' ? 'Nobody’s counting is described here. This is a figure in a letter, so leave it in the box for now.' : 'This was remembered eleven years later, and it is about one chief’s followers. Leave it in the box.')
    : (p.kind === 'count' ? 'This is one of the counts, and you have those already. Look for the letters.' : 'Farquhar wrote this one. You are after the letters that Raffles wrote.'));

  S.rig('boxrig', (host, cfg, api) => {
    const want = cfg.want || 'count', N = PAPERS.length; let i = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="ar-box" viewBox="0 0 340 66" aria-hidden="true" style="margin:0 auto"></svg></div>';
    const svg = w.querySelector('svg'), pp = el('div', 'ar-pp'); pp.setAttribute('aria-live', 'polite'); w.appendChild(pp);
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="The paper before">−</button><span class="val"></span><button class="nw-step" type="button" data-d="1" aria-label="The next paper">+</button>'); w.appendChild(ctl);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'The figures and the words in quotation marks are from the records, as later books and articles give them. The papers are drawn by the studio.'));
    function draw() {
      const p = PAPERS[i]; let g = '';
      PAPERS.forEach((_, k) => { if (k === i) return; const x = 40 + k * 36; g += `<path class="sheet" d="M${x} 66V26H${x + 34}V66Z"/><path class="rule" d="M${x + 7} 33H${x + 27}"/>`; });
      { const x = 40 + i * 36; g += `<path class="sheet on" d="M${x - 1} 66V6H${x + 35}V66Z"/><path class="rule on" d="M${x + 6} 14H${x + 28}M${x + 6} 21H${x + 28}M${x + 6} 28H${x + 20}"/>`; }
      svg.innerHTML = `${g}<path class="front" d="M22 40H318L312 65H28Z"/><rect class="slot" x="146" y="47" width="48" height="11" rx="2"/>`;
      pp.innerHTML = paperHTML(p);
      ctl.querySelector('.val').textContent = `${i + 1} of ${N}`;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || i === 0; up.disabled = off || i === N - 1;
      read.innerHTML = `<span>People, in thousands</span><b>${p.kind === 'memory' ? '…' : p.y.toFixed(1)}</b>`;
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; i = S.clamp(i + +b.dataset.d, 0, N - 1); draw(); api.changed(); });
    draw();
    return {
      read: () => { const p = PAPERS[i], bad = no(p, want); return bad ? { bad } : row(p); },
      at: (k) => row(PAPERS[k - 1]),
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /* One paper, or two: { ids: ['lansdowne'] } */
  S.widget('paperfig', (host, cfg) => {
    const w = el('div', 'ar-two'); host.appendChild(w);
    (cfg.ids || ['lansdowne']).forEach((id) => { const p = el('div', 'ar-pp'); p.innerHTML = paperHTML(byId(id)); w.appendChild(p); });
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- a map wheel on the road south ---------- */
  // the towns along the road, from Singora to the Causeway, as [longitude, latitude]
  const ROAD = [['Singora', 100.60, 7.20], ['Hat Yai', 100.47, 7.01], ['Sadao', 100.42, 6.64], ['Changlun', 100.43, 6.43], ['Jitra', 100.42, 6.27], ['Alor Star', 100.37, 6.12], ['Gurun', 100.47, 5.82], ['Sungai Petani', 100.49, 5.65], ['Bukit Mertajam', 100.46, 5.36], ['Taiping', 100.74, 4.85], ['Kuala Kangsar', 100.94, 4.77], ['Ipoh', 101.08, 4.60], ['Kampar', 101.15, 4.31], ['Bidor', 101.29, 4.11], ['Slim River', 101.40, 3.83], ['Tanjung Malim', 101.52, 3.68], ['Rawang', 101.58, 3.32], ['Kuala Lumpur', 101.69, 3.14], ['Seremban', 101.94, 2.73], ['Tampin', 102.23, 2.47], ['Gemas', 102.42, 2.52], ['Gemas town', 102.61, 2.58], ['Segamat', 102.82, 2.51], ['Labis', 103.02, 2.38], ['Yong Peng', 103.06, 2.01], ['Ayer Hitam', 103.18, 1.92], ['Kulai', 103.60, 1.66], ['the Causeway', 103.77, 1.45]];
  const RAD = Math.PI / 180;
  const gap = (a, b) => 6371 * Math.acos(Math.min(1, Math.sin(a[2] * RAD) * Math.sin(b[2] * RAD) + Math.cos(a[2] * RAD) * Math.cos(b[2] * RAD) * Math.cos((b[1] - a[1]) * RAD)));
  const KM = []; ROAD.reduce((s, q, i) => { const t = i ? s + gap(ROAD[i - 1], q) : 0; KM.push(t); return t; }, 0);
  const END = 840, ten = (v) => Math.round(v / 10) * 10, kmOf = (name) => ten(KM[ROAD.findIndex((q) => q[0] === name)]);
  // where the army stood, and the day, counted from the landings on 8 December 1941
  const STANDS = [['Singora', 0, '8 December', 'The army lands. This is day 0.', 'end'], ['Jitra', 3, '11 December', 'The fight for Jitra begins.'], ['Kampar', 22, '30 December', 'The fight for Kampar begins.'], ['Slim River', 30, '7 January', 'Tanks break through at Slim River.'], ['Kuala Lumpur', 34, '11 January', 'The army enters Kuala Lumpur.'], ['Gemas', 37, '14 January', 'The ambush near Gemas.']]
    .map(([place, day, date, said, side]) => ({ place, day, date, said, side: side || 'start', km: kmOf(place) }));
  const LAST = { place: 'the Causeway', day: 54, date: '31 January', km: END };
  /** The point of the drawing `km` down the road, and the road up to it. */
  function upTo(km) {
    const M = S.peninsula, xy = (q) => [M.X(q[1]), M.Y(q[2])], L = KM[KM.length - 1], d = S.clamp(km / END, 0, 1) * L, pts = [xy(ROAD[0])];
    for (let i = 1; i < ROAD.length; i++) {
      if (KM[i] <= d) { pts.push(xy(ROAD[i])); continue; }
      const u = (d - KM[i - 1]) / (KM[i] - KM[i - 1]), a = xy(ROAD[i - 1]), b = xy(ROAD[i]);
      if (u > 1e-9) pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); break;
    }
    return pts;
  }
  const line = (pts) => `M${pts.map((q) => q.map(f).join(' ')).join('L')}`;
  const tx = (x, y, s, a = 'start', cls = 'nm') => `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${a}">${s}</text>`;
  const spot = (km) => upTo(km).pop();
  const flag = ([x, y]) => `<path class="pole" d="M${f(x)} ${f(y)}V${f(y - 20)}"/><path class="flag" d="M${f(x)} ${f(y - 20)}L${f(x + 13)} ${f(y - 15.5)}L${f(x)} ${f(y - 11)}Z"/>`;
  function wheel([x, y], km) { // it turns once every 60 km, and its handle stands clear of the road
    const a = km / 60 * 2 * Math.PI; let g = `<path class="grip" d="M${f(x)} ${f(y)}L${f(x - 21)} ${f(y - 15)}"/><circle class="rim" cx="${f(x)}" cy="${f(y)}" r="8"/>`;
    for (let k = 0; k < 3; k++) { const q = a + k * Math.PI / 3; g += `<path class="spoke" d="M${f(x - 6.6 * Math.cos(q))} ${f(y - 6.6 * Math.sin(q))}L${f(x + 6.6 * Math.cos(q))} ${f(y + 6.6 * Math.sin(q))}"/>`; }
    return g;
  }
  const isle = () => { const M = S.peninsula, x = M.X(103.85), y = M.Y(1.3); return `<circle class="st sg" cx="${f(x)}" cy="${f(y)}" r="4.2"/>${tx(x + 9, y + 12, 'Singapore')}`; };

  S.rig('wheelrig', (host, cfg, api) => {
    let i = 0, km = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="si-svg ar-map" viewBox="0 0 340 330" role="img"></svg></div>';
    const svg = w.querySelector('svg'), note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const step = (btns) => { const c = el('div', 'rg-ctl', btns); w.appendChild(c); return c; };
    const b1 = (d, t, a) => `<button class="nw-step" type="button" data-d="${d}" aria-label="${a}"${Math.abs(d) > 1 ? ' style="width:auto;padding:0 10px;border-radius:22px;font-size:16px"' : ''}>${t}</button>`;
    const cd = step(`${b1(-1, '−', 'The date before')}<span class="val" aria-live="polite"></span>${b1(1, '+', 'The next date')}`);
    const ck = step(`${b1(-100, '−100', 'Roll back 100 km')}${b1(-1, '−', 'Roll back 10 km')}<span class="val" aria-live="polite"></span>${b1(1, '+', 'Roll on 10 km')}${b1(100, '+100', 'Roll on 100 km')}`);
    w.appendChild(el('div', 'rg-small', `The wheel counts the kilometres from Singora, and clicks once every 10${NB}km. The studio measured this road along straight lines from town to town. The road itself bends more than this, so it was longer.`));
    function draw() {
      const s = STANDS[i], at = spot(km), to = spot(s.km), M = S.peninsula;
      let g = `${M.svg()}<path class="road" d="${line(upTo(END))}"/>${km > 0 ? `<path class="went" d="${line(upTo(km))}"/>` : ''}${isle()}`;
      g += flag(to) + wheel(at, km);
      g += s.side === 'end' ? tx(to[0] - 28, to[1] + 6, s.place, 'end') : tx(to[0] + 16, to[1] + 4, s.place);
      svg.innerHTML = `${g}${tx(330, 24, s.date, 'end', 'big')}<rect class="tap" width="340" height="330"/>`;
      svg.setAttribute('aria-label', `A map of the Malay Peninsula with the road from Singora to Singapore. The flag is at ${s.place}. The wheel has rolled ${km} km from Singora.`);
      note.textContent = `${s.date}. ${s.said}`;
      cd.querySelector('.val').textContent = `Day ${s.day}`; ck.querySelector('.val').textContent = `${km}${NB}km`;
      const lim = (c, lo, hi) => c.querySelectorAll('.nw-step').forEach((b) => { b.disabled = off || (+b.dataset.d < 0 ? lo : hi); });
      lim(cd, i === 0, i === STANDS.length - 1); lim(ck, km <= 0, km >= END);
    }
    const to = (v) => { km = S.clamp(v, 0, END); draw(); api.changed(); };
    cd.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; i = S.clamp(i + +b.dataset.d, 0, STANDS.length - 1); draw(); api.changed(); });
    ck.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const d = +b.dataset.d; to(km + (Math.abs(d) > 1 ? d : d * 10)); });
    svg.addEventListener('click', (ev) => { // a tap on the road brings the wheel there, to the nearest click
      if (off) return; const r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) / r.width * 340, py = (ev.clientY - r.top) / r.height * 330; let best = null;
      for (let k = 0; k <= END; k += 10) { const [x, y] = spot(k), d = Math.hypot(x - px, y - py); if (!best || d < best.d) best = { d, k }; }
      if (best.d < 30) to(best.k);
    });
    draw();
    return {
      read: () => { const s = STANDS[i]; return km === s.km ? { x: s.day, y: s.km, list: s.place, key: s.place } : { bad: km < s.km ? `The wheel stands at ${km}${NB}km, short of ${s.place}. Roll it on to the flag.` : `The wheel has gone past ${s.place}. Roll it back to the flag.` }; },
      at: (v) => { const s = STANDS.find((q) => q.day === (Array.isArray(v) ? v[0] : v)); return { x: s.day, y: s.km, list: s.place, key: s.place }; },
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /* The road, still, with a date at each place. { all: true } goes on to the Causeway. */
  S.widget('roadfig', (host, cfg) => {
    const w = el('div', 'rg'), L = STANDS.concat(cfg.all ? [LAST] : []); host.appendChild(w);
    let g = `${S.peninsula.svg()}<path class="road" d="${line(upTo(END))}"/><path class="went" d="${line(upTo(L[L.length - 1].km))}"/>`;
    L.forEach((s) => { const [x, y] = spot(s.km), end = s.side === 'end' || s === LAST, [dx, dy] = s === LAST ? [-10, 2] : s.side === 'end' ? [-10, -2] : [10, 4]; g += `<circle class="st on" cx="${f(x)}" cy="${f(y)}" r="4"/>${tx(x + dx, y + dy, `${s.place === 'the Causeway' ? 'Causeway' : s.place}, day ${s.day}`, end ? 'end' : 'start')}`; });
    w.innerHTML = `<div class="rg-stage"><svg class="si-svg ar-map" viewBox="0 0 340 330" role="img" aria-label="The road from Singora to Singapore. ${L.map((s) => `${s.place}, day ${s.day}, ${s.km} km`).join('. ')}.">${g}${isle()}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.archive = { PAPERS, no, STANDS, LAST, KM, ROAD, END };
})();
