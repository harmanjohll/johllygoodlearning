/* =========================================================
   Secondary Studio: interactives for History, Unit 2, A port city
   under the British (Lower Secondary)
   entrepot  the harbour of a free port: three ships come in, one from
             each of its trading networks; choose what each carries
             home, and find that nothing need be made in the port
   chain     who ruled Singapore: a letter from the island goes up the
             chain of command, era by era, from 1819 to 1867; or, as a
             task, find the year that fits
   arrivals  the regional map with the places people came from: tap a
             place to read who came, why and how; or, as a task, visit
             them all, or find the place a clue describes
   Each follows the contract in AUTHORING.md. Class prefix: pc-
   The facts behind every label are cited in the topic file that uses
   them (topics/h-port.js). Drawn with Studio.clipKit and Studio.histMap.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el, esc = S.esc;

  S.css('port', `
.pc-w{width:100%;max-width:560px;display:grid;gap:12px;justify-items:center}
.pc-task{font:500 15px/1.45 var(--text);color:var(--ink2);text-align:center}
.pc-task b{color:var(--ink)}
.pc-goods{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.pc-good{appearance:none;display:grid;gap:1px;text-align:left;min-height:52px;padding:7px 12px;border-radius:10px;border:1.5px solid var(--line2);background:var(--paper);font:600 15px/1.3 var(--text);color:var(--ink);cursor:pointer}
.pc-good span{font:400 13px/1.3 var(--text);color:var(--ink2)}
.pc-good[aria-pressed=true]{border-color:var(--subj);background:var(--soft)}
.pc-good.no{border-color:var(--shu)}
.pc-good:disabled{cursor:default;opacity:.6}
.pc-note{font:500 15px/1.5 var(--text);color:var(--ink2);text-align:center;min-height:45px;max-width:520px}
.pc-log{list-style:none;margin:0;padding:0;width:100%;display:grid;border-top:1px solid var(--line)}
.pc-log li{display:grid;gap:1px;padding:9px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.45}
.pc-log b{font-weight:600}
.pc-log span{color:var(--ink2)}
.pc-svg{width:100%;height:auto;display:block}
.pc-svg .line{fill:none;stroke:var(--line2);stroke-width:1.6;stroke-dasharray:4 4}
.pc-svg .line.on{stroke:var(--subj);stroke-width:2.4;stroke-dasharray:none}
.pc-svg .nd{fill:var(--paper);stroke:var(--line2);stroke-width:1.6}
.pc-svg .nd.on{fill:var(--subj);stroke:var(--subj)}
.pc-svg .nd.sg{fill:var(--shu);stroke:var(--shu)}
.pc-svg .nm{font:600 13px var(--text);fill:var(--ink)}
.pc-svg .nm.off{fill:var(--ink3);font-weight:500}
.pc-svg .rl{font:500 12px var(--text);fill:var(--ink2)}
.pc-svg .env{fill:var(--paper);stroke:var(--shu);stroke-width:1.6;stroke-linejoin:round}
.pc-steps{list-style:none;counter-reset:pc;margin:0;padding:0;width:100%;display:grid;gap:6px}
.pc-steps li{counter-increment:pc;display:grid;grid-template-columns:26px minmax(0,1fr);gap:8px;font-size:15px;line-height:1.45}
.pc-steps li::before{content:counter(pc);display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--soft);font:700 12px var(--text);color:var(--ink)}
.pc-svg .hot{cursor:pointer}
.pc-place{width:100%;border:1.5px solid var(--line2);border-radius:12px;padding:12px 14px;display:grid;gap:6px;min-height:150px;align-content:start}
.pc-place .og{margin:0;font-size:15px;line-height:1.45;color:var(--ink2)}
.pc-years button{padding:0 10px}
.pc-place h4{margin:0;font:600 17px/1.3 var(--display)}
.pc-place dl{margin:0;display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 8px;font-size:15px;line-height:1.45}
.pc-place dt{font-weight:600;color:var(--ink2)}
.pc-place dd{margin:0}
`);

  /* ---------- entrepot ---------- */
  // Three ships, one for each network the port relied on (the Chinese, the Southeast Asian, the European and Indian Ocean).
  // brought: what each landed; the other goods are what it may carry home. cfg: none, or static (the finished table).
  const GOODS = {
    silk: ['Raw silk', 'landed from China'],
    earth: ['Earthenware', 'landed from China'],
    trepang: ['Trepang', 'sea cucumber, from the islands'],
    nests: ['Birds’ nests', 'from the islands'],
    cotton: ['Cotton cloth', 'landed from India'],
    wool: ['Woollen cloth', 'landed from Britain'],
    pepper: ['Pepper', 'grown on the island and at Riau'],
    tin: ['Tin', 'from the Malay Peninsula'],
  };
  const SHIPS = [
    { id: 'junk', name: 'A junk from China', the: 'The junk', brought: ['silk', 'earth'], home: 'China', best: ['trepang', 'nests'],
      note: 'Buyers in China want trepang above all. That demand kept boats across the islands gathering it.' },
    { id: 'perahu', name: 'A Bugis perahu from the islands', the: 'The perahu', brought: ['trepang', 'nests'], home: 'the islands', best: ['silk', 'cotton'],
      note: 'Bugis traders did carry home raw silk, earthenware, tin and cotton cloth, to sell from island to island.' },
    { id: 'brit', name: 'A British trader’s ship from India', the: 'The British ship', brought: ['cotton', 'wool'], home: 'India and Britain', best: ['pepper', 'tin'],
      note: 'Pepper and tin stood near the top of a traveller’s list of what left Singapore, sixty years on.' },
  ];
  const low = (k) => GOODS[k][0].toLowerCase();
  function vessel(K, id, x, y) {
    if (id === 'junk') return K.junk(x, y, 1);
    if (id === 'perahu') return K.boat(x, y + 2, 1.7, 1, { crew: 2 });
    return `<g transform="translate(${K.f(x)} ${K.f(y)})"><path class="pap" d="M-36 -22H-21V-12H25L37 -17L29 -1Q0 8 -30 -1Z"/><path class="ink" d="M0 -12V-56M18 -12V-46M-27 -22V-46"/><path class="subs" d="M-11 -52H11Q14 -40 11 -27H-11Q-8 -40 -11 -52Z"/><path class="subs" d="M10 -42H26Q28 -33 26 -25H10Q12 -33 10 -42Z"/><path class="subs" d="M-27 -46L-18 -27H-35Z"/></g>`;
  }
  const crate = (x, y, cls = 'pap') => `<rect class="${cls}" x="${x}" y="${y}" width="12" height="10"/><path class="thin" d="M${x} ${y + 5}h12M${x + 6} ${y}v10"/>`;
  function harbour(K, o) {
    const H = 150;
    let g = K.bg(H, 72) + K.waves(o.t || 0, 72, H, 0, 210) + K.shore(H, 214, 112);
    // the godown, a warehouse by the river, with three arched doors
    g += '<rect class="pap" x="236" y="66" width="92" height="46"/><path class="subs" d="M230 67L246 48H318L334 67Z"/>'
      + [246, 274, 302].map((x) => `<path class="dark" d="M${x} 112V90Q${x + 8} 80 ${x + 16} 90V112Z" opacity=".4"/>`).join('');
    g += K.text(282, 42, 'Singapore', 'lab');
    if (o.ship) {
      g += vessel(K, o.ship.id, o.x, 118);
      for (let i = 0; i < o.aboard; i++) g += crate(o.x - 16 + i * 14, 100, 'sub');
      if (!o.gone) o.ship.brought.forEach((_, i) => { g += crate(218 + i * 15, 124); });
    }
    return g;
  }
  S.widget('entrepot', (host, cfg, ctx) => {
    const K = S.clipKit;
    let k = 0, pick = [], bad = [], gone = false, raf = 0, note = '';
    const loads = SHIPS.map(() => null);
    const w = el('div', 'pc-w'); host.appendChild(w);
    const task = el('div', 'pc-task'), stage = el('div', 'clp-stage'), goods = el('div', 'pc-goods'), nt = el('div', 'pc-note'), row = el('div', 'hs-ctl'), log = el('ul', 'pc-log');
    stage.style.width = '100%'; nt.setAttribute('aria-live', 'polite');
    const go = el('button', 'btn subj', ''); go.type = 'button'; row.appendChild(go);
    [task, stage, nt, goods, row, log].forEach((n) => w.appendChild(n));
    const all = () => loads.every(Boolean);
    const X = 96;
    function draw(x) {
      const s = SHIPS[Math.min(k, SHIPS.length - 1)];
      stage.innerHTML = `<svg class="clp-svg" viewBox="0 0 340 150" role="img" aria-label="${esc(all() && !gone ? 'The harbour at Singapore, with a warehouse by the water. All three ships have sailed.' : `${s.name} at Singapore, beside a warehouse.${gone ? ' It sails away.' : ''}`)}">${harbour(K, all() && !gone ? {} : { ship: s, x, aboard: pick.length, gone })}</svg>`;
    }
    function paint() {
      const s = SHIPS[Math.min(k, SHIPS.length - 1)], done = all() && !gone;
      task.innerHTML = done ? '<b>Three ships, three full holds</b>' : `<b>${s.name}</b> has landed ${s.brought.map(low).join(' and ')}. ${gone ? '' : 'Choose two goods for its voyage home.'}`;
      goods.hidden = done || gone;
      goods.innerHTML = Object.keys(GOODS).map((id) => `<button type="button" class="pc-good${bad.includes(id) ? ' no' : ''}" data-g="${id}" aria-pressed="${pick.includes(id)}">${GOODS[id][0]}<span>${GOODS[id][1]}</span></button>`).join('');
      nt.textContent = note || (done ? '' : pick.length === 2 ? `Loaded: ${pick.map(low).join(' and ')}.` : pick.length ? 'One more.' : 'What would sell well at home?');
      nt.hidden = done && !note;
      row.hidden = done;
      go.textContent = gone ? (k + 1 < SHIPS.length ? 'Next ship' : 'See all three') : 'Set sail';
      go.disabled = !gone && pick.length < 2;
      log.hidden = !loads.some(Boolean);
      log.innerHTML = SHIPS.map((q, i) => (loads[i] ? `<li><b>${q.name}</b><span>Brought ${q.brought.map(low).join(' and ')}. Took home ${loads[i].map(low).join(' and ')}.</span></li>` : '')).join('');
      draw(X);
    }
    goods.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-g]'); if (!b || gone) return;
      const id = b.dataset.g; note = ''; bad = [];
      if (pick.includes(id)) pick = pick.filter((q) => q !== id);
      else { if (pick.length === 2) pick = [pick[1]]; pick.push(id); }
      paint();
      const nb = goods.querySelector(`[data-g="${id}"]`); if (nb) nb.focus({ preventScroll: true });
    });
    go.addEventListener('click', () => {
      const s = SHIPS[k];
      if (gone) { k += 1; pick = []; note = ''; gone = false; paint(); ctx.changed(); return; }
      bad = pick.filter((q) => s.brought.includes(q));
      if (bad.length) { note = `${s.the} has just brought ${bad.map(low).join(' and ')} from ${s.home}, where there is plenty. Carry home something ${s.home === 'China' ? 'China' : 'they'} cannot get so easily.`; paint(); return; }
      loads[k] = pick.slice(); gone = true; note = s.note; paint(); ctx.changed();
      if (S.reducedMotion()) { draw(-60); return; }
      let t0 = 0; const run = (now) => { if (!gone || !w.isConnected) return; t0 = t0 || now; const u = Math.min(1, (now - t0) / 1600); draw(X - 170 * K.ease(u)); if (u < 1) raf = requestAnimationFrame(run); };
      raf = requestAnimationFrame(run);
    });
    paint();
    return {
      ready: () => all(),
      check: () => ({ ok: all() }),
      reveal() { SHIPS.forEach((s, i) => { loads[i] = loads[i] || s.best.slice(); }); k = SHIPS.length; gone = false; note = ''; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- chain: who rules Singapore ---------- */
  // A diagram of offices, not a map: left to right is roughly west to east, and distances are not to scale.
  const NODES = {
    lon: { x: 44, y: 62, name: 'London', a: 'middle', dx: 0, dy: -20 },
    cal: { x: 168, y: 62, name: 'Calcutta', a: 'middle', dx: 0, dy: -20 },
    pen: { x: 246, y: 95, name: 'Penang', a: 'start', dx: 15, dy: -8 },
    ben: { x: 214, y: 172, name: 'Bencoolen', a: 'middle', dx: 0, dy: 26 },
    sin: { x: 298, y: 148, name: 'Singapore', a: 'middle', dx: 0, dy: 28 },
  };
  const CHAIN = {
    1819: { path: ['sin', 'ben', 'cal', 'lon'], steps: ['Singapore: the Resident, William Farquhar, runs the settlement.', 'Bencoolen, in Sumatra: his superior, Stamford Raffles, is Lieutenant Governor there.', 'Calcutta, in India: the Governor General, head of the East India Company’s lands in Asia.', 'London: the Company’s directors.'] },
    1826: { path: ['sin', 'pen', 'cal', 'lon'], steps: ['Singapore: one of the Straits Settlements, with Penang and Melaka.', 'Penang: the capital of the Straits Settlements.', 'Calcutta: the Company’s government in India.', 'London: the Company’s directors.'] },
    1832: { path: ['sin', 'cal', 'lon'], steps: ['Singapore: now the capital of the Straits Settlements.', 'Calcutta: since 1830 the Straits Settlements come under Bengal, a part of the Company’s India.', 'London: the Company’s directors.'] },
    1858: { path: ['sin', 'cal', 'lon'], steps: ['Singapore: still the capital of the Straits Settlements.', 'Calcutta: the government of India. The Company’s rule has ended, and India is ruled for the British Crown.', 'London: the British government.'] },
    1867: { path: ['sin', 'lon'], steps: ['Singapore: a Governor, with an Executive Council to advise him and a Legislative Council to make laws.', 'London: the Colonial Office, a department of the British government. India is out of the chain.'] },
  };
  const YEARS = Object.keys(CHAIN);
  // cfg: era (the year shown first), mode: 'explore' | 'find' (answer: a year, wrong: { year: message }), static.
  S.widget('chain', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let era = String(cfg.era || 1819), done = false, raf = 0;
    const seen = new Set([era]);
    const w = el('div', 'pc-w'); host.appendChild(w);
    const chips = el('div', 'hs-pick pc-years'); if (mode !== 'show') w.appendChild(chips);
    const box = el('div'); box.style.width = '100%'; w.appendChild(box);
    const steps = el('ol', 'pc-steps'); steps.setAttribute('aria-live', 'polite'); w.appendChild(steps);
    const cap = el('div', 'hs-cap', 'A diagram, not a map. Distances are not to scale.'); w.appendChild(cap);
    function draw(u) {
      const E = CHAIN[era], pts = E.path.map((k) => [NODES[k].x, NODES[k].y]);
      let g = '';
      for (let i = 1; i < pts.length; i++) g += `<path class="line on" d="M${pts[i - 1].join(' ')}L${pts[i].join(' ')}"/>`;
      Object.entries(NODES).forEach(([k, n]) => {
        const on = E.path.includes(k);
        g += `<circle class="nd${k === 'sin' ? ' sg' : on ? ' on' : ''}" cx="${n.x}" cy="${n.y}" r="${on ? 9 : 5}"/><text class="nm${on ? '' : ' off'}" x="${n.x + n.dx}" y="${n.y + n.dy}" text-anchor="${n.a}">${n.name}</text>`;
      });
      const [x, y] = S.clipKit ? S.clipKit.along(pts, u) : pts[pts.length - 1];
      g += `<path class="env" d="M${(x - 9).toFixed(1)} ${(y - 6).toFixed(1)}h18v12h-18zl9 7l9 -7"/>`;
      box.innerHTML = `<svg class="pc-svg" viewBox="0 0 340 206" role="img" aria-label="A letter from Singapore in ${era} goes ${E.path.slice(1).map((k) => 'to ' + NODES[k].name).join(', then ')}.">${g}</svg>`;
    }
    function send() {
      cancelAnimationFrame(raf);
      if (S.reducedMotion() || mode === 'show') { draw(1); return; }
      let t0 = 0; const n = CHAIN[era].path.length - 1;
      const run = (now) => { if (!w.isConnected) return; t0 = t0 || now; const u = Math.min(1, (now - t0) / (700 * n)); draw(u); if (u < 1) raf = requestAnimationFrame(run); };
      draw(0); raf = requestAnimationFrame(run);
    }
    function paint() {
      chips.innerHTML = YEARS.map((y) => `<button type="button" data-y="${y}" aria-pressed="${y === era}">${y}</button>`).join('');
      steps.innerHTML = CHAIN[era].steps.map((t) => `<li><span>${t}</span></li>`).join('');
    }
    chips.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-y]'); if (!b || done) return;
      era = b.dataset.y; seen.add(era); paint(); send(); ctx.changed();
      const nb = chips.querySelector(`[data-y="${era}"]`); if (nb) nb.focus({ preventScroll: true });
    });
    paint(); draw(1);
    return {
      ready: () => mode !== 'find' || seen.size > 1,
      check() {
        if (mode !== 'find') return { ok: true };
        if (era === String(cfg.answer)) { done = true; return { ok: true }; }
        return { ok: false, msg: (cfg.wrong || {})[era] || `In ${era} a letter goes from Singapore to ${CHAIN[era].path.slice(1).map((k) => NODES[k].name).join(', then ')}.` };
      },
      retry() { done = false; },
      reveal() { era = String(cfg.answer || era); seen.add(era); done = true; paint(); cancelAnimationFrame(raf); draw(1); },
      lock(on) { if (mode === 'find') done = !!on; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- arrivals: where people came from ---------- */
  const PX = (lon) => (lon - 75) * 6.8, PY = (lat) => (30 - lat) * 6.8;
  // Sulawesi is not on the map of history.js, which draws only the lands its lessons name; its outline here is simplified too.
  const SULAWESI = [[119.5, -5.5], [119.6, -4], [118.8, -2.8], [119.3, -1.2], [119.8, 0.4], [120.8, 1.2], [123, 0.9], [124.8, 1.6], [124.4, 0.4], [121.4, 0.4], [120.3, -0.4], [120.8, -1.3], [123, -0.9], [121.8, -1.9], [122.5, -3.5], [122.4, -4.6], [121.5, -4.4], [121, -2.8], [120.4, -3.2], [120.4, -5.4]];
  const FROM = {
    china: { x: PX(115.2), y: PY(23.6), name: 'South China', dx: -9, dy: 1, a: 'end', t: 'Fujian, Guangdong and Hainan, in south China',
      who: 'Hokkien, Teochew, Cantonese, Hakka and Hainanese people. Most were men looking for work; some were traders.', why: 'Work and wages. At home rice was short, rents were high, and there was war and drought.', how: 'By junk with the northeast monsoon, and later by steamship.' },
    india: { x: PX(79.6), y: PY(11.6), name: 'South India', dx: 9, dy: 14, a: 'start', t: 'South India',
      who: 'Mostly Tamil speakers: traders, soldiers and labourers, and from 1825 convicts.', why: 'Traders came for profit and labourers for wages. Soldiers were posted here. Convicts were sent, as a punishment.', how: 'By ship across the Bay of Bengal. Many labourers later came under contracts of three or five years.' },
    java: { x: PX(112.6), y: PY(-6.4), name: 'Java and Bawean', dx: 0, dy: 19, a: 'middle', t: 'Java, and the small island of Bawean',
      who: 'Javanese and Boyanese people. Many Boyanese men drove horse carts, and lived together in shared houses.', why: 'To earn cash that farming at home did not bring.', how: 'By boat across the Java Sea.' },
    bugis: { x: PX(120.1), y: PY(-3.8), name: 'Sulawesi', dx: 3, dy: 18, a: 'middle', t: 'Sulawesi, home of the Bugis, and Riau',
      who: 'Bugis traders and sailors. About 500 came together from Riau, soon after the British arrived.', why: 'They had fought the Dutch at Riau, and wanted a port where they could trade freely.', how: 'In their own perahu, sailing with the monsoons.' },
    melaka: { x: PX(102.25), y: PY(2.3), name: 'Melaka', dx: -9, dy: -4, a: 'end', t: 'Melaka',
      who: 'Malays, and Chinese families long settled in Melaka, whom we call Peranakan.', why: 'Trade in a new port. Farquhar, once in charge of Melaka, invited people to come.', how: 'By boat down the strait.' },
    west: { x: 21, y: 168, name: 'Arabia, Europe', dx: 11, dy: 4, a: 'start', t: 'Arabia and Europe, far off the map',
      who: 'Arab merchants from Hadhramaut, and British and other European merchants and officials. They were few in number, but had a large part in trade.', why: 'Trade in a port with no duties. Officials came to govern.', how: 'By sailing ship, and later by steamship.' },
  };
  const FROM_IDS = ['china', 'india', 'java', 'bugis', 'melaka', 'west'];
  // cfg: mode: 'explore' | 'tour' (ready once every place has been opened) | 'find' (answer: a place id; wrong: { id: message }), static, on.
  S.widget('arrivals', (host, cfg, ctx) => {
    const mode = cfg.static ? 'show' : cfg.mode || 'explore';
    let sel = cfg.on || null, done = false;
    const seen = new Set(sel ? [sel] : []);
    const w = el('div', 'pc-w'); host.appendChild(w);
    const box = el('div'); box.style.width = '100%';
    const pick = el('div', 'hs-pick'), card = el('div', 'pc-place'), need = el('div', 'hs-cap');
    card.setAttribute('aria-live', 'polite');
    w.appendChild(box); if (mode !== 'show') w.appendChild(pick); if (mode !== 'find') w.appendChild(card); w.appendChild(need);
    const path = (pts) => 'M' + pts.map(([lo, la]) => `${PX(lo).toFixed(1)} ${PY(la).toFixed(1)}`).join('L') + 'Z';
    function draw() {
      const sx = PX(103.85), sy = PY(1.29);
      let g = S.histMap({ hide: ['Java', 'China'] }) + `<path class="land" d="${path(SULAWESI)}"/>`;
      FROM_IDS.forEach((k) => {
        const p = FROM[k], on = k === sel;
        g += `<path class="route${on ? ' on' : ''}" d="M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${((p.x + sx) / 2 + (k === 'china' ? 14 : 0)).toFixed(1)} ${((p.y + sy) / 2 - (k === 'india' || k === 'west' ? 12 : 0)).toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)}"/>`;
      });
      FROM_IDS.forEach((k) => {
        const p = FROM[k], on = k === sel;
        g += `<g class="hot" data-k="${k}"><circle class="hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="20" fill="transparent"/><circle class="pt${on ? ' key' : ''}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${on ? 6 : 4.6}"/><text class="pl halo${on ? ' key' : ''}" x="${(p.x + p.dx).toFixed(1)}" y="${(p.y + p.dy).toFixed(1)}" style="text-anchor:${p.a}">${p.name}</text></g>`;
      });
      g += `<circle class="ship" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="5"/><text class="pl halo" x="${(sx + 10).toFixed(1)}" y="${(sy - 15).toFixed(1)}">Singapore</text>`;
      box.innerHTML = `<svg class="hs-svg" viewBox="0 0 340 272" role="img" aria-label="A simplified map of the seas from India to China, with routes to Singapore from ${FROM_IDS.map((k) => FROM[k].name).join(', ')}.${sel ? ` Chosen: ${FROM[sel].name}.` : ''}">${g}</svg>`;
    }
    function paint() {
      draw();
      pick.innerHTML = FROM_IDS.map((k) => `<button type="button" data-k="${k}" aria-pressed="${k === sel}">${FROM[k].name}</button>`).join('');
      const p = sel && FROM[sel];
      card.innerHTML = p ? `<h4>${p.t}</h4><dl><dt>Who</dt><dd>${p.who}</dd><dt>Why</dt><dd>${p.why}</dd><dt>How</dt><dd>${p.how}</dd></dl>` : '<h4>Where did they come from?</h4><p class="og">Tap a place on the map, or its name below it.</p>';
      need.textContent = mode === 'tour' && seen.size < FROM_IDS.length ? `${seen.size} of ${FROM_IDS.length} places opened` : 'A simplified map. The lines join places; they are not the exact sea routes.';
    }
    function choose(k) {
      if (done || mode === 'show' || !FROM[k]) return;
      sel = k; seen.add(k); paint(); ctx.changed();
      const nb = pick.querySelector(`[data-k="${k}"]`); if (nb) nb.focus({ preventScroll: true });
    }
    box.addEventListener('click', (ev) => { const h = ev.target.closest('[data-k]'); if (h) choose(h.dataset.k); });
    pick.addEventListener('click', (ev) => { const h = ev.target.closest('[data-k]'); if (h) choose(h.dataset.k); });
    paint();
    return {
      ready: () => (mode === 'tour' ? seen.size === FROM_IDS.length : mode === 'find' ? !!sel : true),
      check() {
        if (mode !== 'find') return { ok: true };
        if (sel === cfg.answer) { done = true; return { ok: true }; }
        return { ok: false, msg: (cfg.wrong || {})[sel] || `${FROM[sel].name}: ${FROM[sel].who}` };
      },
      retry() { done = false; },
      reveal() { if (mode === 'find') { sel = cfg.answer; done = true; } else if (mode === 'tour') FROM_IDS.forEach((k) => seen.add(k)); paint(); },
      lock(on) { if (mode === 'find') done = !!on; },
    };
  });
})();
