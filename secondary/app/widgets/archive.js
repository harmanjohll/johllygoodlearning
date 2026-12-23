/* =========================================================
   Secondary Studio: the apparatus for the History investigations
   boxrig     a box of seven papers about the people of Singapore,
              opened one at a time: letters, counts and a memory
   paperfig   one of those papers, or two, as a still figure
   wheelrig   a map wheel rolled down the road from Singora towards
              Singapore, to where Japan's army stood on six dates
   roadfig    the same road with its dates, as a still figure
   crowdrig   one woman and the right number of men, for six counts of
              the Chinese community: a small picture of a large town
   growthrig  two arrows on a line of people, births less deaths and
              people from outside, to reach the next count of the town
   growthfig  the same two arrows, as a still figure
   Every figure and quotation on the papers is cited in the topic
   file that uses them (topics/h-port.js), and so are the dates and
   the counts. The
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
.ar-crowd .mn{fill:var(--subj)}
.ar-crowd .wo{fill:var(--shu)}
.ar-crowd .gh{fill:none;stroke:var(--ink3);stroke-width:1.1}
.ar-crowd .bar{stroke:var(--line2);stroke-width:1.4;fill:none}
.ar-line .ax{stroke:var(--ink3);stroke-width:1.2;fill:none}
.ar-line .cn{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:4 4;fill:none}
.ar-line .cn.on{stroke:var(--ink);stroke-dasharray:none;stroke-width:1.8}
.ar-line .a1{stroke:var(--ink2);stroke-width:5;fill:none}
.ar-line .a2{stroke:var(--subj);stroke-width:5;fill:none}
.ar-line .a1.hd,.ar-line .a1.pt{fill:var(--ink2);stroke:none}
.ar-line .a2.hd,.ar-line .a2.pt{fill:var(--subj);stroke:none}
.ar-line .dn{stroke:var(--subj);stroke-width:1.4;stroke-dasharray:3 3;fill:none}
.ar-line .at{fill:var(--paper);stroke:var(--subj);stroke-width:2}
.ar-line .at.on{fill:var(--subj)}
.ar-line .ic{fill:var(--ink2)}
.ar-line .ic .ln{fill:none;stroke:var(--ink2);stroke-width:1.8;stroke-linecap:round}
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

  /* ---------- small pictures of a large town, and a number line of people ---------- */
  const com = (n) => Math.round(n).toLocaleString('en');
  /** A stepper button. `by` is what one press adds to the value shown, where that is not `d`. */
  const press = (d, t, a, by) => `<button class="nw-step" type="button" data-d="${d}"${by ? ` data-by="${by}"` : ''} aria-label="${a}"${t.length > 1 ? ' style="width:auto;min-width:46px;padding:0 10px;border-radius:22px;font-size:16px"' : ''}>${t}</button>`;
  const ends = (c, off, lo, hi) => c.querySelectorAll('.nw-step').forEach((b) => { b.disabled = off || (+b.dataset.d < 0 ? lo : hi); });

  // The Chinese community, men and women, children included. per: the source gives the men for every 1,000 women.
  const COUNTS = [{ x: 1826, m: 5747, w: 341 }, { x: 1836, m: 14642, w: 1000, per: true }, { x: 1901, m: 130367, w: 33674 }, { x: 1931, m: 1656, w: 1000, per: true }, { x: 1947, m: 1132, w: 1000, per: true }, { x: 1967, m: 1020, w: 1000, per: true }];
  const NEAR = 0.06; // a picture is close enough when it is out by less than this many men for each woman: the nearest tenth, or either of two that tie
  const person = (x, y, cls) => (cls === 'wo'
    ? `<g class="${cls}"><circle cx="${x}" cy="${y + 6}" r="5.6"/><path d="M${x - 4} ${y + 14}H${x + 4}L${x + 10} ${y + 44}H${x - 10}Z"/></g>`
    : `<g class="${cls}"><circle cx="${x}" cy="${y + 6}" r="5.6"/><path d="M${x - 7} ${y + 14}H${x + 7}V${y + 30}H${x + 4}V${y + 44}H${x - 4}V${y + 30}H${x - 7}Z"/></g>`);
  let clips = 0;
  /** One woman, and t tenths of a man for each ten in the picture. */
  function crowd(t) {
    const whole = Math.floor(t / 10), part = t % 10, n = whole + (part ? 1 : 0), rows = Math.max(1, Math.ceil(n / 8)), y0 = 88 - rows * 27 + 4; let g = person(30, 66, 'wo') + '<path class="bar" d="M58 22V154"/>';
    for (let k = 0; k < n; k++) {
      const x = 86 + (k % 8) * 32, y = y0 + Math.floor(k / 8) * 54;
      if (k < whole) { g += person(x, y, 'mn'); continue; }
      const id = `ar-cl${++clips}`, h = 44 * part / 10; g += `<clipPath id="${id}"><rect x="${x - 12}" y="${f(y + 44 - h)}" width="24" height="${f(h + 1)}"/></clipPath>${person(x, y, 'gh')}<g clip-path="url(#${id})">${person(x, y, 'mn')}</g>`;
    }
    return g;
  }

  S.rig('crowdrig', (host, cfg, api) => {
    let i = 0, t = 10, off = false; const TOP = 200;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg ar-crowd" viewBox="0 0 340 176" role="img"></svg></div>';
    const svg = w.querySelector('svg'), note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const cy = el('div', 'rg-ctl', `${press(-1, '−', 'The count before')}<span class="val" aria-live="polite"></span>${press(1, '+', 'The next count')}`); w.appendChild(cy);
    const cm = el('div', 'rg-ctl', `<span class="lab2" style="flex-basis:100%">Men beside one woman</span>${press(-10, '−1', 'One man fewer', 1)}${press(-1, '−0.1', 'A tenth of a man fewer')}<span class="val" style="min-width:58px" aria-live="polite"></span>${press(1, '+0.1', 'A tenth of a man more')}${press(10, '+1', 'One man more', 1)}`); w.appendChild(cm);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'The counts are of Singapore’s Chinese community, and they include children: “men” takes in boys, and “women” takes in girls.'));
    const mine = () => COUNTS[i].w * t / 10;
    function draw() {
      const c = COUNTS[i], v = (t / 10).toFixed(1); svg.innerHTML = crowd(t);
      svg.setAttribute('aria-label', `One woman, with ${v} men beside her.`);
      note.textContent = c.per ? `Count of ${c.x}. There were ${com(c.m)} men for every ${com(c.w)} women.` : `Count of ${c.x}. There were ${com(c.m)} men and ${com(c.w)} women.`;
      cy.querySelector('.val').textContent = c.x; cm.querySelector('.val').textContent = v;
      ends(cy, off, i === 0, i === COUNTS.length - 1); ends(cm, off, t <= 0, t >= TOP);
      read.innerHTML = `<span>Your picture: ${com(c.w)} × ${v}</span><b>${com(mine())} men</b><span>The count</span><b>${com(c.m)} men</b>`;
    }
    cy.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; i = S.clamp(i + +b.dataset.d, 0, COUNTS.length - 1); draw(); api.changed(); });
    cm.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; t = S.clamp(t + +b.dataset.d, 0, TOP); draw(); api.changed(); });
    draw();
    const row = (c, y) => ({ x: c.x, y, key: String(c.x) });
    return {
      read: () => { const c = COUNTS[i], d = mine() - c.m; return Math.abs(d) <= NEAR * c.w ? row(c, t / 10) : { bad: `Your picture stands for ${com(mine())} men, and the count found ${com(c.m)}. ${d < 0 ? 'Add men, a tenth at a time when you are close.' : 'Take some away, a tenth at a time when you are close.'}` }; },
      at: (v) => { const c = COUNTS.find((q) => q.x === (Array.isArray(v) ? v[0] : v)); return row(c, Math.round(c.m / c.w * 10) / 10); },
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  // Ten years between two counts, in thousands. exact: grew, births less deaths, from outside, as people.
  const SPANS = [{ a: 1881, b: 1891, mid: 1886, exact: [43857, -30932, 74798] }, { a: 1901, b: 1911, mid: 1906, exact: [75729, -59978, 135707] }, { a: 1921, b: 1931, mid: 1926, exact: [139387, 18176, 121211] }, { a: 1947, b: 1957, mid: 1952, exact: [507800, 395600, 112200] }, { a: 1970, b: 1980, mid: 1975, exact: [339400, 315400, 24000] }]
    .map((q) => Object.assign(q, { grew: Math.round(q.exact[0] / 1000), born: Math.round(q.exact[1] / 1000) }));
  const min = (n) => (n < 0 ? '−' : '') + Math.abs(n);
  const CRADLE = (x, y) => `<g class="ic" transform="translate(${f(x)} ${f(y)})"><path d="M-9 -6H9L7 3H-7Z"/><path class="ln" d="M-10 5Q0 10 10 5M-9 -6V-11H-3"/></g>`;
  const SHIP = (x, y) => `<g class="ic" transform="translate(${f(x)} ${f(y)})"><path d="M-10 1H10L6.5 7H-7Z"/><path d="M-5 -4H6V0H-5Z"/><path class="ln" d="M-1 -4V-10M3 -4V-9"/></g>`;
  /** Two arrows on a line of people: births less deaths, then those from outside. came: null for an arrow he has yet to find. */
  function line2(s, came) {
    const wide = s.grew > 200, lo = wide ? -60 : -80, hi = wide ? 560 : 180, by = wide ? 100 : 40, X = (v) => 14 + (v - lo) / (hi - lo) * 312, z = X(0);
    const arrow = (a, b, y, cls) => { if (a === b) return `<circle class="${cls} pt" cx="${f(X(a))}" cy="${y}" r="3"/>`; const d = b > a ? 1 : -1, q = Math.min(8, Math.abs(X(b) - X(a))); return `<path class="${cls}" d="M${f(X(a))} ${y}H${f(X(b) - d * q * 0.7)}"/><path class="${cls} hd" d="M${f(X(b))} ${y}L${f(X(b) - d * q)} ${y - 6}V${y + 6}Z"/>`; };
    let g = `<path class="ax" d="M8 134H332"/>`;
    for (let v = Math.ceil(lo / by) * by; v <= hi; v += by) g += `<path class="ax" d="M${f(X(v))} 134V139"/><text class="num" x="${f(X(v))}" y="152" text-anchor="middle">${min(v)}</text>`;
    g += `<path class="cn" d="M${f(z)} 24V134"/><path class="cn on" d="M${f(X(s.grew))} 24V134"/><text class="key" x="${f(z)}" y="17" text-anchor="middle">${s.a}</text><text class="key" x="${f(X(s.grew))}" y="17" text-anchor="middle">${s.b}</text>`;
    g += arrow(0, s.born, 66, 'a1') + (came == null ? '' : arrow(s.born, s.born + came, 110, 'a2'));
    if (came != null) g += `<path class="dn" d="M${f(X(s.born + came))} 110V134"/><circle class="at${s.born + came === s.grew ? ' on' : ''}" cx="${f(X(s.born + came))}" cy="134" r="4.6"/>`;
    g += `${CRADLE(z + 15, 49)}<text class="key halo" x="${f(z + 31)}" y="52">births less deaths: ${min(s.born)}</text>${SHIP(z + 15, 91)}<text class="key halo" x="${f(z + 31)}" y="95">from outside: ${came == null ? '?' : came}</text>`;
    return `${g}<text x="170" y="170" text-anchor="middle">thousands of people more, or fewer, than in ${s.a}</text>`;
  }

  S.rig('growthrig', (host, cfg, api) => {
    let i = 0, v = 0, off = false; const TOP = 160;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg ar-line" viewBox="0 0 340 176" role="img"></svg></div>';
    const svg = w.querySelector('svg'), note = el('div', 'gr-note'); note.setAttribute('aria-live', 'polite'); w.appendChild(note);
    const cs = el('div', 'rg-ctl', `${press(-1, '−', 'The ten years before')}<span class="val" aria-live="polite"></span>${press(1, '+', 'The next ten years')}`); w.appendChild(cs);
    const cv = el('div', 'rg-ctl', `<span class="lab2" style="flex-basis:100%">From outside, in thousands</span>${press(-10, '−10', 'Ten thousand fewer')}${press(-1, '−1', 'One thousand fewer')}<span class="val" style="min-width:58px" aria-live="polite"></span>${press(1, '+1', 'One thousand more')}${press(10, '+10', 'Ten thousand more')}`); w.appendChild(cv);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', '“From outside” means everyone who came, less everyone who left, by sea or by land.'));
    const met = () => SPANS[i].born + v === SPANS[i].grew, share = (s, n) => Math.round(100 * n / s.grew);
    function draw() {
      const s = SPANS[i]; svg.innerHTML = line2(s, v);
      svg.setAttribute('aria-label', `A number line of people, in thousands. Births less deaths come to ${min(s.born)}. With ${v} from outside, the arrows reach ${min(s.born + v)}. The count of ${s.b} stands at ${s.grew}.`);
      note.textContent = `From the count of ${s.a} to the count of ${s.b} the town grew by ${s.grew} thousand people.`;
      cs.querySelector('.val').textContent = `${s.a} to ${s.b}`; cv.querySelector('.val').textContent = v;
      ends(cs, off, i === 0, i === SPANS.length - 1); ends(cv, off, v <= 0, v >= TOP);
      read.innerHTML = `<span>Your arrows reach</span><b>${min(s.born + v)}</b><span>The town grew by</span><b>${s.grew}</b><span>From outside, for every 100</span><b>${met() ? share(s, v) : '…'}</b>`;
    }
    cs.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; i = S.clamp(i + +b.dataset.d, 0, SPANS.length - 1); draw(); api.changed(); });
    cv.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; v = S.clamp(v + +b.dataset.d, 0, TOP); draw(); api.changed(); });
    draw();
    const row = (s) => ({ x: s.mid, y: share(s, s.grew - s.born), list: `${s.a} to ${s.b}`, key: String(s.a) });
    return {
      read: () => { const s = SPANS[i]; return met() ? row(s) : { bad: `Your arrows reach ${min(s.born + v)} thousand, and the town grew by ${s.grew} thousand. ${s.born + v < s.grew ? 'More people must have come.' : 'Fewer people must have come.'}` }; },
      at: (q) => row(SPANS.find((s) => s.a === (Array.isArray(q) ? q[0] : q))),
      lock(on) { off = on; draw(); }, destroy() {},
    };
  });

  /* The same line, still, with the second arrow not yet found: { from: 1901 }, or found: { from: 1901, found: true } */
  S.widget('growthfig', (host, cfg) => {
    const s = SPANS.find((q) => q.a === (cfg.from || 1901)), w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg ar-line" viewBox="0 0 340 176" role="img" aria-label="A number line of people, in thousands. From ${s.a} to ${s.b} births less deaths come to ${min(s.born)}, and the town grew by ${s.grew}.${cfg.found ? ` From outside came ${s.grew - s.born}.` : ''}">${line2(s, cfg.found ? s.grew - s.born : null)}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.archive = { PAPERS, no, STANDS, LAST, KM, ROAD, END, COUNTS, NEAR, SPANS };
})();
