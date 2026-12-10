/* =========================================================
   Secondary Studio · widgets/eco.js
   Ecology (Lower Secondary Science topic 12, Interactions within
   Ecosystems).
   logger:  a data logger with light, temperature, humidity and pH
            probes, taken to four places in a school garden.
   moths:   pale and dark moths resting on pale or sooty bark,
            hunted by birds for a week.
   foodweb: a garden food web: build a food chain, or remove one
            kind of organism and see what follows.
   Loads after kinds.js and forces.js (Studio.fc). The readings,
   the moths that survive and the food web are illustrative:
   typical of such places and such webs, not measured.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const { f, rows, cap, stageOf } = S.fc;
  const label = (x, y, t, anchor = 'middle', cls = 'halo') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const thou = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const list = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);

  S.css('eco', `
.fc-svg .ecsky{fill:color-mix(in srgb,var(--physics) 8%,var(--paper))}
.fc-svg .ecsoil{fill:color-mix(in srgb,#8a6a44 22%,var(--paper));stroke:none}
.fc-svg .ecgrass{fill:none;stroke:#6f8f3c;stroke-width:2;stroke-linecap:round}
.fc-svg .ecleaf{fill:#6f8f3c;stroke:none}
.fc-svg .ecleaf2{fill:#4f6b2c;stroke:none}
.fc-svg .ectrunk{fill:#7a5a3a;stroke:none}
.fc-svg .ecsun{fill:#f3c34a;stroke:none}
.fc-svg .ecray{stroke:#e2a92a;stroke-width:2;stroke-linecap:round}
.fc-svg .ecwater{fill:color-mix(in srgb,var(--physics) 26%,var(--paper));stroke:var(--ink3);stroke-width:1}
.fc-svg .eclog{fill:#8a6440;stroke:#5e4128;stroke-width:1.4}
.fc-svg .ecbox{fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.fc-svg .eclcd{fill:color-mix(in srgb,var(--ok) 12%,var(--paper));stroke:var(--ink3);stroke-width:1}
.fc-svg text.eclcdt{font:600 15px var(--mono);fill:var(--ink)}
.fc-svg .eccable{fill:none;stroke:var(--ink2);stroke-width:1.6}
.fc-svg .ecprobe{fill:var(--ink);stroke:none}
.fc-svg .ecbark{fill:#d9d2bf;stroke:none}
.fc-svg .ecbark.dark{fill:#3b3631}
.fc-svg .eclichen{fill:#b9c49a;stroke:none;opacity:.8}
.fc-svg .ecsoot{fill:#24201c;stroke:none;opacity:.7}
.fc-svg .ecmoth{stroke:#2a2622;stroke-width:.8}
.fc-svg .ecmoth.pale{fill:#e8e2cf}
.fc-svg .ecmoth.dk{fill:#2f2a25;stroke:#8c8478}
.fc-svg .ecgone{fill:none;stroke:var(--shu);stroke-width:1.6;stroke-dasharray:2 2}
.fc-svg .ecnode{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.fc-svg .ecnode.prod{fill:color-mix(in srgb,#6f8f3c 18%,var(--paper))}
.fc-svg .ecnode.on{stroke:var(--subj);stroke-width:2.6}
.fc-svg .ecnode.out{fill:var(--bg2);stroke:var(--ink3);stroke-dasharray:3 3}
.fc-svg .ecnode.more{stroke:var(--ok);stroke-width:2.4}
.fc-svg .ecnode.less{stroke:var(--shu);stroke-width:2.4}
.fc-svg .ecarr{stroke:var(--ink3);stroke-width:1.4;fill:none}
.fc-svg .ecarrh{fill:var(--ink3)}
.fc-svg .ecarr.on{stroke:var(--subj);stroke-width:3}
.fc-svg .ecarrh.on{fill:var(--subj)}
.fc-svg .ecarr.out{stroke-dasharray:3 4;opacity:.45}
.fc-svg .ecarrh.out{opacity:.45}
.fc-svg .ectap{cursor:pointer}
.fc-svg .ectap:focus{outline:none}
.fc-svg .ectap:focus-visible .ecnode{stroke:var(--subj);stroke-width:3}
.fc-svg text.ecname{font:600 13px var(--text);fill:var(--ink);pointer-events:none}
.fc-svg text.ecname.out{fill:var(--ink3)}
.ec-tab{width:100%;max-width:440px;border-collapse:collapse;font-size:14px;line-height:1.3}
.ec-tab th,.ec-tab td{border-bottom:1px solid var(--line);padding:5px 6px;text-align:right}
.ec-tab th{font:600 13px var(--text);color:var(--ink2)}
.ec-tab th:first-child,.ec-tab td:first-child{text-align:left}
.ec-tab td{font:500 14px var(--mono);color:var(--ink);white-space:nowrap}
.ec-tab th{font-size:12.5px}
.ec-tab td:first-child{font:500 14px var(--text);white-space:normal}
.ec-tab td.blank{color:var(--ink3)}
.ec-tab td.cur{background:var(--soft)}
.ec-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:440px}
.ec-card{border:1px solid var(--line);border-radius:12px;padding:10px 8px;background:var(--paper);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}
.ec-card .fc-chips{flex-direction:column;align-items:stretch;width:100%}
.ec-org{font:600 17px var(--display);color:var(--ink)}
.ec-how{font-size:13.5px;line-height:1.35;color:var(--ink2)}
.ec-chain{font:600 15px var(--text);color:var(--ink);text-align:center;line-height:1.5;min-height:1.5em}
`);

  /* ---------- logger: a data logger and its probes in four places ---------- */
  const SITES = {
    field: { name: 'Open field', at: 'in the open field', light: 62000, temp: 33.5, hum: 55, ph: 6.5, life: ['grass', 'touch me not plants', 'grasshoppers'] },
    shade: { name: 'Under the trees', at: 'under the trees', light: 1500, temp: 28.5, hum: 84, ph: 5.5, life: ['ferns', 'mosses', 'millipedes'] },
    pond: { name: 'Pond', at: 'at the pond', light: 48000, temp: 30.0, hum: 70, ph: 7.0, life: ['water lettuce', 'fish', 'tadpoles'] },
    log: { name: 'Under a log', at: 'under a log', light: 20, temp: 27.0, hum: 96, ph: 6.0, life: ['woodlice', 'earthworms', 'fungi'] },
  };
  const PROBES = {
    light: { name: 'Light', what: 'light intensity', unit: 'lux', fmt: (v) => thou(v) },
    temp: { name: 'Temperature', what: 'temperature', unit: '°C', fmt: (v) => v.toFixed(1) },
    hum: { name: 'Humidity', what: 'humidity', unit: '%', fmt: (v) => String(v) },
    ph: { name: 'pH', what: 'pH', unit: '', fmt: (v) => v.toFixed(1) },
  };
  const withUnit = (p, v) => p.fmt(v) + (p.unit === '%' ? '%' : p.unit ? ' ' + p.unit : '');
  const PH_OF = { field: 'of the soil', shade: 'of the soil', pond: 'of the water', log: 'of the soil' };
  S.LOGGER = { SITES, PROBES };

  S.widget('logger', (host, cfg, ctx) => {
    const W = 340, H = 200, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const sites = cfg.sites || ['field', 'shade', 'pond', 'log'];
    const probes = cfg.probes || ['light', 'temp', 'hum', 'ph'];
    let site = cfg.site || sites[0], probe = cfg.probe || probes[0];
    const done = {}; // 'site:probe' measured
    (cfg.done === true ? sites.flatMap((s) => probes.map((p) => `${s}:${p}`)) : cfg.done || []).forEach((k) => { done[k] = true; });
    if (!fixed) done[`${site}:${probe}`] = true;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A data logger with a probe');
    let siteChips = null, probeChips = null;
    if (!fixed && !cfg.lockSite) { siteChips = el('div', 'fc-chips', sites.map((s) => `<button class="fc-chip" type="button" data-s="${s}" aria-pressed="false">${SITES[s].name}</button>`).join('')); w.appendChild(siteChips); }
    if (!fixed && probes.length > 1) { probeChips = el('div', 'fc-chips', probes.map((p) => `<button class="fc-chip" type="button" data-p="${p}" aria-pressed="false">${PROBES[p].name}</button>`).join('')); w.appendChild(probeChips); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    const tab = cfg.table === false ? null : el('table', 'ec-tab'); if (tab) w.appendChild(tab);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'Readings taken at midday on a dry, sunny day, all within half an hour. Typical of such places, not measured.'));
    let frozen = fixed;
    if (siteChips) siteChips.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b || frozen) return; site = b.dataset.s; done[`${site}:${probe}`] = true; paint(); ctx.changed(); });
    if (probeChips) probeChips.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b || frozen) return; probe = b.dataset.p; done[`${site}:${probe}`] = true; paint(); ctx.changed(); });

    function scene(id) {
      const gy = 150;
      let h = `<rect class="ecsky" x="0" y="0" width="${W}" height="${gy}"/><rect class="ecsoil" x="0" y="${gy}" width="${W}" height="${H - gy}"/>`;
      if (id === 'field') {
        h += `<circle class="ecsun" cx="46" cy="38" r="16"/>`;
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; h += `<line class="ecray" x1="${f(46 + 21 * Math.cos(a))}" y1="${f(38 + 21 * Math.sin(a))}" x2="${f(46 + 28 * Math.cos(a))}" y2="${f(38 + 28 * Math.sin(a))}"/>`; }
        for (let x = 12; x < 220; x += 13) h += `<path class="ecgrass" d="M${x} ${gy}l-3 -12M${x} ${gy}l1 -15M${x} ${gy}l4 -11"/>`;
      } else if (id === 'shade') {
        [30, 212].forEach((x) => { h += `<rect class="ectrunk" x="${x - 7}" y="${gy - 90}" width="14" height="90"/>`; });
        h += `<path class="ecleaf2" d="M0 0H230V44Q200 70 160 56Q130 76 96 58Q60 76 26 58Q10 66 0 60Z"/>`;
        [[66, gy], [104, gy], [186, gy]].forEach(([x, y]) => { h += `<path class="ecleaf" d="M${x} ${y}q-14 -6 -20 -22q12 4 20 18zM${x} ${y}q12 -8 16 -26q-12 8 -16 22zM${x} ${y}q2 -14 -2 -30q-6 14 2 30z"/>`; });
      } else if (id === 'pond') {
        h += `<circle class="ecsun" cx="46" cy="38" r="14"/>`;
        h += `<path class="ecwater" d="M14 ${gy}Q20 ${gy + 34} 116 ${gy + 38}Q212 ${gy + 34} 220 ${gy}Z"/>`;
        [[60, gy + 8], [150, gy + 12]].forEach(([x, y]) => { h += `<path class="ecleaf" d="M${x} ${y}a14 6 0 1 0 1 0z"/>`; });
      } else {
        for (let x = 10; x < 230; x += 22) h += `<path class="ecgrass" d="M${x} ${gy}l-2 -8M${x} ${gy}l2 -9"/>`;
        h += logFront();
      }
      return h;
    }
    function logFront() { const gy = 150; return `<rect class="eclog" x="40" y="${gy - 30}" width="150" height="34" rx="16"/><ellipse class="eclog" cx="190" cy="${gy - 13}" rx="9" ry="17" style="fill:#a77c52"/>`; }
    function paint() {
      const s = SITES[site], p = PROBES[probe], v = s[probe];
      // the probe in the place, its cable to the logger
      const tipX = site === 'pond' ? 116 : site === 'log' ? 120 : 150, tipY = site === 'pond' ? 168 : site === 'log' ? 156 : 152;
      let h = scene(site);
      h += `<path class="eccable" d="M${tipX} ${tipY - 30}C${tipX} 30 250 40 262 92"/><rect class="ecprobe" x="${tipX - 3}" y="${tipY - 34}" width="6" height="${probe === 'light' ? 22 : 34}" rx="3"/>`;
      if (probe === 'light') h += `<circle class="ecprobe" cx="${tipX}" cy="${tipY - 36}" r="5"/>`;
      if (site === 'log') h += logFront(); // the probe reaches under the log
      h += `<rect class="ecbox" x="236" y="88" width="96" height="78" rx="9"/><rect class="eclcd" x="244" y="98" width="80" height="32" rx="4"/>`;
      h += `<text class="eclcdt" x="320" y="120" text-anchor="end">${p.fmt(v)}</text><text x="284" y="146" text-anchor="middle" style="font-size:12px">${p.unit ? p.unit : 'pH'}</text><text x="284" y="160" text-anchor="middle" style="font-size:11.5px">data logger</text>`;
      h += label(118, 194, s.name, 'middle', 'key');
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `${s.name}. The ${p.name === 'pH' ? 'pH' : p.name.toLowerCase()} probe reads ${withUnit(p, v)}${probe === 'ph' ? ' ' + PH_OF[site] : ''}.`);
      if (siteChips) siteChips.querySelectorAll('[data-s]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.s === site ? 'true' : 'false'); b.disabled = frozen; });
      if (probeChips) probeChips.querySelectorAll('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.p === probe ? 'true' : 'false'); b.disabled = frozen; });
      if (tab) {
        tab.innerHTML = `<thead><tr><th>Place</th>${probes.map((q) => `<th>${PROBES[q].name}${PROBES[q].unit ? `<br>${PROBES[q].unit}` : ''}</th>`).join('')}</tr></thead><tbody>${sites.map((id) => `<tr><td>${SITES[id].name}</td>${probes.map((q) => { const k = `${id}:${q}`; return done[k] ? `<td class="${id === site && q === probe && !fixed ? 'cur' : ''}">${PROBES[q].fmt(SITES[id][q])}</td>` : '<td class="blank">?</td>'; }).join('')}</tr>`).join('')}</tbody>`;
      }
      const lives = `Living here: ${list(s.life)}.`;
      note.classList.remove('bad');
      note.textContent = `${s.name}: the ${p.what} ${probe === 'ph' ? PH_OF[site] + ' ' : ''}is ${withUnit(p, v)}. ${lives}`;
    }
    function missing() {
      const need = (goal && goal.fill) || [];
      const out = [];
      need.forEach((q) => sites.forEach((id) => { if (!done[`${id}:${q}`]) out.push([id, q]); }));
      return out;
    }
    paint();
    return {
      ready: () => !goal || Object.keys(done).length > 1,
      check() {
        const m = missing();
        if (!m.length) return { ok: true };
        const qs = [...new Set(m.map(([, q]) => PROBES[q].what))], ss = [...new Set(m.map(([id]) => SITES[id].at))];
        return { ok: false, msg: `Still blank in the table: the ${list(qs)} ${list(ss)}. Take the logger there with that probe.` };
      },
      retry() { frozen = false; paint(); },
      reveal() { ((goal && goal.fill) || []).forEach((q) => sites.forEach((id) => { done[`${id}:${q}`] = true; })); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- moths: camouflage on pale and sooty bark ---------- */
  // Ten pale and ten dark moths rest on a tree trunk for a week while birds hunt. The birds find the moths that stand out:
  // on pale bark 8 pale and 2 dark survive; on sooty bark 3 pale and 8 dark. Illustrative numbers.
  const MOTHS = [[52, 30], [118, 22], [186, 40], [244, 26], [84, 64], [150, 72], [214, 80], [62, 104], [126, 116], [196, 120], [254, 108], [90, 150], [160, 158], [228, 152], [56, 186], [122, 196], [190, 190], [250, 196], [100, 226], [176, 232]];
  const EATEN = { pale: [1, 4, 3, 5, 12, 7, 11, 13, 17, 19], dark: [0, 7, 2, 6, 15, 8, 10, 14, 18] };
  // each moth's colour: even index pale, odd index dark
  const mothKind = (i) => (i % 2 === 0 ? 'pale' : 'dark');
  const survivors = (bark) => { const gone = new Set(EATEN[bark]); const s = { pale: 0, dark: 0 }; MOTHS.forEach((_, i) => { if (!gone.has(i)) s[mothKind(i)] += 1; }); return s; };
  S.MOTHS = { survivors };

  S.widget('moths', (host, cfg, ctx) => {
    const W = 340, H = 262, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let bark = cfg.bark || 'pale', ran = cfg.at === 'end', frozen = fixed, k = ran ? 1 : 0, running = false, stopAnim = 0;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'Moths resting on a tree trunk');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed && cfg.barks !== false) { chips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-b="pale" aria-pressed="false">Pale bark, with lichen</button><button class="fc-chip" type="button" data-b="dark" aria-pressed="false">Dark bark, with soot</button>'); w.appendChild(chips); }
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'Ten pale moths and ten dark moths rest on the trunk each time. The numbers that survive are illustrative.'));
    if (chips) chips.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (!b || frozen || running) return; bark = b.dataset.b; ran = false; k = 0; paint(); ctx.changed(); });
    if (btns) btns.querySelector('button').addEventListener('click', () => {
      if (frozen || running) return;
      if (ran) { ran = false; k = 0; paint(); ctx.changed(); return; }
      if (S.reducedMotion()) { k = 1; ran = true; paint(); ctx.changed(); return; }
      running = true; const t0 = performance.now();
      const step = (t) => { if (!host.isConnected) return; k = Math.min(1, (t - t0) / 1600); paint(); if (k < 1) stopAnim = requestAnimationFrame(step); else { running = false; ran = true; paint(); ctx.changed(); } };
      paint(); stopAnim = requestAnimationFrame(step);
    });
    function moth(x, y, kind) { return `<path class="ecmoth ${kind === 'pale' ? 'pale' : 'dk'}" d="M${x} ${y}c-10 -9 -20 -7 -18 2c1 6 10 7 18 0c8 7 17 6 18 0c2 -9 -8 -11 -18 -2z"/><line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 7}" style="stroke:#2a2622;stroke-width:1.6"/>`; }
    function paint() {
      const dark = bark === 'dark';
      let h = `<rect class="ecbark${dark ? ' dark' : ''}" x="20" y="0" width="300" height="${H - 12}" rx="6"/>`;
      // bark texture: lichen patches on pale bark, soot streaks on dark
      for (let i = 0; i < 14; i++) { const x = 30 + ((i * 53) % 280), y = 12 + ((i * 89) % 230); h += dark ? `<rect class="ecsoot" x="${x}" y="${y}" width="${8 + (i % 3) * 5}" height="${22 + (i % 4) * 8}" rx="3"/>` : `<ellipse class="eclichen" cx="${x}" cy="${y}" rx="${10 + (i % 3) * 5}" ry="${6 + (i % 2) * 4}"/>`; }
      const gone = new Set(EATEN[bark]);
      MOTHS.forEach(([x, y], i) => {
        const kind = mothKind(i), eaten = gone.has(i);
        const shown = !eaten || k < (0.15 + 0.8 * (EATEN[bark].indexOf(i) / EATEN[bark].length));
        if (shown) h += moth(x, y, kind);
        else h += `<circle class="ecgone" cx="${x}" cy="${y}" r="9"/>`;
      });
      svg.innerHTML = h;
      const sv = survivors(bark);
      svg.setAttribute('aria-label', ran ? `${dark ? 'Dark, sooty' : 'Pale, lichen covered'} bark after a week of bird hunting: ${sv.pale} pale moths and ${sv.dark} dark moths are left of 10 each.` : `Ten pale moths and ten dark moths resting on ${dark ? 'dark, sooty' : 'pale, lichen covered'} bark.`);
      read.innerHTML = rows([['Bark', dark ? 'dark, with soot' : 'pale, with lichen', true], ['Pale moths left', ran ? `${sv.pale} of 10` : running ? 'hunting' : '10 of 10'], ['Dark moths left', ran ? `${sv.dark} of 10` : running ? 'hunting' : '10 of 10']]);
      if (chips) chips.querySelectorAll('[data-b]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.b === bark ? 'true' : 'false'); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('button'); b.textContent = running ? 'Birds hunting' : ran ? 'Start again' : 'A week of bird hunting'; b.disabled = frozen || running; }
      note.classList.remove('bad');
      note.textContent = ran ? `On ${dark ? 'the sooty bark' : 'the pale bark'}, the birds found the moths that stood out: ${sv.pale > sv.dark ? 'more pale moths' : 'more dark moths'} survived.` : running ? 'The birds hunt for a week.' : 'Ten pale moths and ten dark moths rest on the bark. Let the birds hunt for a week.';
    }
    paint();
    const target = goal && goal.more; // 'pale' | 'dark': the moths that must survive in greater numbers
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Let the birds hunt first.' };
        if (!target) return { ok: true };
        const sv = survivors(bark), other = target === 'dark' ? 'pale' : 'dark';
        return sv[target] > sv[other] ? { ok: true } : { ok: false, msg: `On this bark, more ${other} moths survived. Try the other bark.` };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (target) bark = target === 'dark' ? 'dark' : 'pale'; ran = true; k = 1; running = false; cancelAnimationFrame(stopAnim); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(stopAnim); },
    };
  });

  /* ---------- foodweb: a garden food web ---------- */
  const ORGS = {
    grass: { name: 'grass', pl: 'grass', x: 92, y: 244, prod: true },
    shrub: { name: 'shrub', pl: 'shrubs', x: 246, y: 244, prod: true },
    grasshopper: { name: 'grasshopper', pl: 'grasshoppers', x: 62, y: 180 },
    caterpillar: { name: 'caterpillar', pl: 'caterpillars', x: 178, y: 180 },
    snail: { name: 'snail', pl: 'snails', x: 288, y: 180 },
    spider: { name: 'spider', pl: 'spiders', x: 146, y: 118 },
    frog: { name: 'frog', pl: 'frogs', x: 48, y: 82 },
    bird: { name: 'bird', pl: 'birds', x: 270, y: 92 },
    snake: { name: 'snake', pl: 'snakes', x: 162, y: 28 },
  };
  // [food, eater]: the arrow points from the food to the organism that eats it, the way the energy passes
  const EATS = [['grass', 'grasshopper'], ['shrub', 'caterpillar'], ['shrub', 'snail'], ['grasshopper', 'spider'], ['caterpillar', 'spider'], ['grasshopper', 'frog'], ['spider', 'frog'], ['caterpillar', 'bird'], ['snail', 'bird'], ['spider', 'bird'], ['frog', 'snake'], ['bird', 'snake']];
  const foodOf = (id) => EATS.filter(([, e]) => e === id).map(([a]) => a);
  const eatersOf = (id) => EATS.filter(([a]) => a === id).map(([, e]) => e);
  /** What follows when one kind of organism is removed: those left with no food die out, in turn. */
  function knock(id) {
    const out = new Set([id]);
    let grew = true;
    while (grew) { grew = false; Object.keys(ORGS).forEach((o) => { if (!out.has(o) && !ORGS[o].prod && foodOf(o).every((a) => out.has(a))) { out.add(o); grew = true; } }); }
    const less = [], more = [];
    Object.keys(ORGS).forEach((o) => { if (out.has(o)) return; if (foodOf(o).some((a) => out.has(a))) less.push(o); if (eatersOf(o).some((e) => out.has(e))) more.push(o); });
    return { out: [...out], less, more };
  }
  S.FOODWEB = { ORGS, EATS, foodOf, eatersOf, knock };
  const boxW = (id) => 14 + ORGS[id].name.length * 7.4;

  S.widget('foodweb', (host, cfg, ctx) => {
    const W = 340, H = 262, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let mode = goal ? (goal.chain ? 'chain' : 'remove') : cfg.mode || (fixed ? 'look' : 'chain');
    let chain = (cfg.chain || []).slice(), removed = cfg.removed || null, frozen = fixed;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A garden food web');
    const line = el('div', 'ec-chain'); w.appendChild(line);
    let modes = null, btns = null;
    if (!fixed && !goal && (ctx.free || cfg.modes)) { modes = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-m="chain" aria-pressed="false">Build a food chain</button><button class="fc-chip" type="button" data-m="remove" aria-pressed="false">Remove one</button>'); w.appendChild(modes); }
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn quiet small" type="button" data-back>Take back the last</button><button class="btn quiet small" type="button" data-clear>Start again</button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    let msg = '', bad = false;
    if (modes) modes.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b || frozen) return; mode = b.dataset.m; chain = []; removed = null; msg = ''; bad = false; paint(); ctx.changed(); });
    if (btns) {
      btns.querySelector('[data-back]').addEventListener('click', () => { if (frozen) return; if (mode === 'chain') chain.pop(); else removed = null; msg = ''; bad = false; paint(); ctx.changed(); });
      btns.querySelector('[data-clear]').addEventListener('click', () => { if (frozen) return; chain = []; removed = null; msg = ''; bad = false; paint(); ctx.changed(); });
    }
    function tap(id) {
      if (frozen || mode === 'look') return;
      if (mode === 'remove') { removed = removed === id ? null : id; msg = ''; bad = false; paint(); ctx.changed(); return; }
      const o = ORGS[id];
      if (!chain.length) {
        if (!o.prod) { msg = `A food chain starts with a producer, an organism that makes its own food. The ${o.name} has to eat something.`; bad = true; paint(); return; }
        chain.push(id); msg = ''; bad = false;
      } else {
        const last = chain[chain.length - 1];
        if (id === last) { chain.pop(); msg = ''; bad = false; }
        else if (!foodOf(id).includes(last)) { const eats = foodOf(id).map((a) => ORGS[a].pl); msg = o.prod ? `The ${o.name} makes its own food; it does not eat the ${ORGS[last].name}. Tap something that eats the ${ORGS[last].name}.` : `In this web the ${o.pl} eat ${list(eats)}, not the ${ORGS[last].pl}. Tap something that eats the ${ORGS[last].name}.`; bad = true; paint(); return; }
        else { chain.push(id); msg = ''; bad = false; }
      }
      paint(); ctx.changed();
    }
    svg.addEventListener('click', (e) => { const g = e.target.closest('[data-o]'); if (g) tap(g.dataset.o); });
    svg.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('[data-o]'); if (g) { e.preventDefault(); tap(g.dataset.o); } });
    function ends(a, b) { // shorten a line between two node centres to the edges of their boxes
      const A = ORGS[a], B = ORGS[b], dx = B.x - A.x, dy = B.y - A.y;
      const t = (id, sx, sy) => { const hw = boxW(id) / 2 + 2, hh = 15; return Math.min(sx ? hw / Math.abs(sx) : 9, sy ? hh / Math.abs(sy) : 9); };
      const ta = t(a, dx, dy), tb = t(b, dx, dy);
      return [A.x + dx * ta, A.y + dy * ta, B.x - dx * (tb + 0.02), B.y - dy * (tb + 0.02), dx, dy];
    }
    function paint() {
      const K = mode === 'remove' && removed ? knock(removed) : null;
      const outSet = new Set(K ? K.out : []);
      const onPairs = new Set(); for (let i = 1; i < chain.length; i++) onPairs.add(`${chain[i - 1]}>${chain[i]}`);
      let h = '';
      EATS.forEach(([a, b]) => {
        const [x1, y1, x2, y2, dx, dy] = ends(a, b), L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        const cls = onPairs.has(`${a}>${b}`) ? ' on' : outSet.has(a) || outSet.has(b) ? ' out' : '';
        h += `<line class="ecarr${cls}" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2 - ux * 6)}" y2="${f(y2 - uy * 6)}"/><path class="ecarrh${cls}" d="M${f(x2)} ${f(y2)}L${f(x2 - ux * 9 - uy * 4.5)} ${f(y2 - uy * 9 + ux * 4.5)}L${f(x2 - ux * 9 + uy * 4.5)} ${f(y2 - uy * 9 - ux * 4.5)}Z"/>`;
      });
      Object.keys(ORGS).forEach((id) => {
        const o = ORGS[id], bw = boxW(id);
        let cls = o.prod ? ' prod' : '';
        if (chain.includes(id)) cls += ' on';
        if (outSet.has(id)) cls += ' out'; else if (K && K.more.includes(id) && !K.less.includes(id)) cls += ' more'; else if (K && K.less.includes(id)) cls += ' less';
        const tapAttrs = !fixed && mode !== 'look' ? ` class="ectap" tabindex="0" role="button" aria-label="${o.name}${chain.includes(id) ? ', in your chain' : ''}${outSet.has(id) ? ', removed or died out' : ''}"` : '';
        h += `<g data-o="${id}"${tapAttrs}><rect class="ecnode${cls}" x="${f(o.x - bw / 2)}" y="${o.y - 13}" width="${f(bw)}" height="26" rx="8"/><text class="ecname${outSet.has(id) ? ' out' : ''}" x="${o.x}" y="${o.y + 4.5}" text-anchor="middle">${o.name}</text></g>`;
      });
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `A garden food web. Producers: grass and a shrub. ${EATS.map(([a, b]) => `${ORGS[b].pl} eat ${ORGS[a].pl}`).join('; ')}.`);
      line.innerHTML = mode === 'chain' ? (chain.length ? chain.map((id) => ORGS[id].name).join(' → ') : '&nbsp;') : mode === 'remove' && removed ? `Removed: the ${ORGS[removed].pl}` : '&nbsp;';
      if (modes) modes.querySelectorAll('[data-m]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.m === mode ? 'true' : 'false'); b.disabled = frozen; });
      if (btns) { btns.querySelector('[data-back]').disabled = frozen || (mode === 'chain' ? !chain.length : !removed); btns.querySelector('[data-clear]').disabled = frozen || (!chain.length && !removed); btns.querySelector('[data-back]').textContent = mode === 'remove' ? 'Put them back' : 'Take back the last'; }
      note.classList.toggle('bad', bad);
      if (msg) note.textContent = msg;
      else if (mode === 'chain') note.textContent = chain.length ? (eatersOf(chain[chain.length - 1]).length ? `${cap(ORGS[chain[chain.length - 1]].pl)} are eaten by ${list(eatersOf(chain[chain.length - 1]).map((e) => ORGS[e].pl))}. Tap one to add it, or tap the last again to take it back.` : `Nothing in this web eats ${ORGS[chain[chain.length - 1]].pl}: the chain ends here.`) : 'Tap a producer to start a food chain. The arrows point the way the energy passes, from the food to the eater.';
      else if (mode === 'remove') note.textContent = K ? [K.out.length > 1 ? `Die out, with no food left: ${list(K.out.filter((o) => o !== removed).map((o) => ORGS[o].pl))}.` : '', K.less.length ? `Lose some of their food: ${list(K.less.map((o) => ORGS[o].pl))}.` : '', K.more.length ? `Fewer animals eat them, so they may increase: ${list(K.more.map((o) => ORGS[o].pl))}.` : ''].filter(Boolean).join(' ') || 'Nothing else is affected.' : 'Tap an organism to remove it from the web, and see what follows.';
      else note.textContent = 'The arrows point the way the energy passes, from the food to the organism that eats it.';
    }
    paint();
    const need = goal && goal.chain;
    return {
      ready: () => !goal || (mode === 'chain' ? chain.length >= 2 : !!removed),
      check() {
        if (need) {
          if (chain.length >= need) return { ok: true };
          return { ok: false, msg: chain.length ? `Your chain has ${chain.length} organisms. Keep going until it has ${need}: tap something that eats the ${ORGS[chain[chain.length - 1]].name}.` : `Start with a producer, then add ${need - 1} more.` };
        }
        if (goal && goal.remove) return removed === goal.remove ? { ok: true } : { ok: false, msg: `Remove the ${ORGS[goal.remove].pl}.` };
        return { ok: true };
      },
      retry() { frozen = false; msg = ''; bad = false; paint(); },
      reveal() { if (need) { chain = ['grass', 'grasshopper', 'frog', 'snake'].slice(0, Math.max(need, 4)); } else if (goal && goal.remove) removed = goal.remove; msg = ''; bad = false; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });
  /* ---------- preypred: owls and mice on an island, over 30 years ---------- */
  // dN/dt = rN(1 − N/K) − aNP, dP/dt = caNP − mP, integrated in steps of 0.01 year and read once a year.
  // r = 0.8, K = 2000 mice (the food sets the limit), a = 0.02, c = 0.05, m = 0.4. Illustrative, not data.
  const PP_SCEN = {
    both: { name: 'Mice and owls', owls: true },
    mice: { name: 'Mice only', owls: false },
    cull: { name: 'Owls taken away in year 12', owls: true, cull: 12 },
  };
  function ppRun(sc) {
    let N = 200, P = sc.owls ? 10 : 0;
    const out = [[N, P]];
    for (let y = 1; y <= 30; y++) {
      if (sc.cull && y === sc.cull + 1) P = 0;
      for (let i = 0; i < 100; i++) { const dN = 0.8 * N * (1 - N / 2000) - 0.02 * N * P, dP = 0.05 * 0.02 * N * P - 0.4 * P; N += dN * 0.01; P += dP * 0.01; }
      out.push([N, P]);
    }
    return out;
  }
  const PP = {}; Object.keys(PP_SCEN).forEach((k) => { PP[k] = ppRun(PP_SCEN[k]); });
  const ppPeak = (arr, j) => { for (let y = 1; y < arr.length - 1; y++) if (arr[y][j] > arr[y - 1][j] && arr[y][j] >= arr[y + 1][j] && arr[y][j] > 1) return y; return -1; };
  const mice10 = (v) => Math.round(v / 10) * 10;
  S.PREYPRED = { PP, ppPeak };

  S.widget('preypred', (host, cfg, ctx) => {
    const W = 340, H = 262, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let sc = cfg.scen || 'both', k = cfg.at === 'end' ? 30 : 0, ran = cfg.at === 'end', running = false, frozen = fixed, raf = 0;
    const scens = cfg.scens || (ctx.free ? ['both', 'mice', 'cull'] : ['both', 'mice']);
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'Graphs of the numbers of mice and owls over 30 years');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed && scens.length > 1 && cfg.lockScen !== true) { chips = el('div', 'fc-chips', scens.map((id) => `<button class="fc-chip" type="button" data-c="${id}" aria-pressed="false">${PP_SCEN[id].name}</button>`).join('')); w.appendChild(chips); }
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A model of an island, with numbers chosen to show the pattern clearly. Real populations also vary with the weather and with disease.'));
    if (chips) chips.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b || frozen || running) return; sc = b.dataset.c; ran = false; k = 0; paint(); ctx.changed(); });
    if (btns) btns.querySelector('button').addEventListener('click', () => {
      if (frozen || running) return;
      if (ran) { ran = false; k = 0; paint(); ctx.changed(); return; }
      if (S.reducedMotion()) { k = 30; ran = true; paint(); ctx.changed(); return; }
      running = true; const t0 = performance.now();
      const step = (t) => { if (!host.isConnected) return; k = Math.min(30, (t - t0) / 70); paint(); if (k < 30) raf = requestAnimationFrame(step); else { running = false; ran = true; paint(); ctx.changed(); } };
      raf = requestAnimationFrame(step);
    });
    const X0 = 48, X1 = 328, gx = (y) => X0 + (X1 - X0) * y / 30;
    const G = [{ j: 0, top: 18, bot: 108, max: 2000, ticks: [0, 1000, 2000], name: 'Mice', cls: 'ecmice' }, { j: 1, top: 140, bot: 222, max: 60, ticks: [0, 30, 60], name: 'Owls', cls: 'ecowls' }];
    function paint() {
      const data = PP[sc], kk = Math.floor(k);
      let h = '';
      G.forEach((g) => {
        const gy = (v) => g.bot - (g.bot - g.top) * Math.min(v, g.max) / g.max;
        h += `<rect x="${X0}" y="${g.top}" width="${X1 - X0}" height="${g.bot - g.top}" style="fill:none;stroke:var(--line)"/>`;
        g.ticks.forEach((t) => { h += `<line x1="${X0 - 4}" y1="${f(gy(t))}" x2="${X0}" y2="${f(gy(t))}" style="stroke:var(--ink3)"/><text x="${X0 - 7}" y="${f(gy(t) + 4)}" text-anchor="end" style="font-size:11.5px">${thou(t)}</text>`; });
        h += `<text class="key" x="${X0 + 6}" y="${g.top + 15}">${g.name}</text>`;
        if (kk >= 1 || k > 0) {
          const pts = []; for (let y = 0; y <= kk; y++) pts.push(`${f(gx(y))},${f(gy(data[y][g.j]))}`);
          if (k > kk && kk < 30) { const fr = k - kk, v = data[kk][g.j] + (data[kk + 1][g.j] - data[kk][g.j]) * fr; pts.push(`${f(gx(k))},${f(gy(v))}`); }
          h += `<polyline points="${pts.join(' ')}" style="fill:none;stroke:${g.j ? 'var(--ink)' : 'var(--subj)'};stroke-width:2.4;stroke-linejoin:round"/>`;
        }
      });
      for (let y = 0; y <= 30; y += 5) h += `<line x1="${f(gx(y))}" y1="222" x2="${f(gx(y))}" y2="226" style="stroke:var(--ink3)"/><text x="${f(gx(y))}" y="240" text-anchor="middle" style="font-size:11.5px">${y}</text>`;
      h += `<text x="${(X0 + X1) / 2}" y="256" text-anchor="middle" style="font-size:12px">years</text>`;
      if (PP_SCEN[sc].cull && k >= PP_SCEN[sc].cull) h += `<line x1="${f(gx(PP_SCEN[sc].cull))}" y1="18" x2="${f(gx(PP_SCEN[sc].cull))}" y2="222" style="stroke:var(--shu);stroke-dasharray:3 3"/>`;
      svg.innerHTML = h;
      const now = data[Math.min(30, Math.round(k))];
      const pm = ppPeak(data, 0), po = ppPeak(data, 1);
      svg.setAttribute('aria-label', ran ? `${PP_SCEN[sc].name}, over 30 years. ${pm > 0 ? `The mice first peak in year ${pm}, at about ${mice10(data[pm][0])}` : `The mice rise to about ${mice10(data[30][0])}`}${po > 0 ? `; the owls first peak in year ${po}, at about ${Math.round(data[po][1])}` : ''}.` : `${PP_SCEN[sc].name}: 200 mice${PP_SCEN[sc].owls ? ' and 10 owls' : ''} at the start.`);
      read.innerHTML = rows([['Year', String(Math.min(30, Math.round(k))), true], ['Mice', thou(mice10(now[0]))], ['Owls', String(Math.round(now[1]))]]);
      if (chips) chips.querySelectorAll('[data-c]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.c === sc ? 'true' : 'false'); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('button'); b.textContent = running ? 'Running' : ran ? 'Start again' : 'Run 30 years'; b.disabled = frozen || running; }
      note.classList.remove('bad');
      if (!ran) note.textContent = running ? 'The years go by.' : `${PP_SCEN[sc].name}: 200 mice${PP_SCEN[sc].owls ? ' and 10 owls' : ''} at the start. Run 30 years.`;
      else if (sc === 'mice') note.textContent = `With no owls, the mice rise to about ${thou(mice10(data[30][0]))}, then stay there: the food on the island sets the limit.`;
      else if (sc === 'cull') note.textContent = `The owls are taken away in year 12. The mice then rise to about ${thou(mice10(data[30][0]))}, the limit the food sets.`;
      else note.textContent = `The mice first peak in year ${pm}, at about ${thou(mice10(data[pm][0]))}; the owls first peak later, in year ${po}, at about ${Math.round(data[po][1])}. Then both fall, and rise again.`;
    }
    paint();
    const want = goal && goal.run;
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Run the 30 years first.' };
        if (want && sc !== want) return { ok: false, msg: `Choose ${PP_SCEN[want].name.toLowerCase()}, then run it.` };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (want) sc = want; ran = true; running = false; k = 30; cancelAnimationFrame(raf); paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- partners: how is each partner affected? ---------- */
  const PAIRS = {
    bee: { a: 'bee', b: 'flower', fa: 1, fb: 1, ha: 'gets nectar, a sugary food', hb: 'has its pollen carried to another flower, so it can make seeds', ka: 'What does the bee take away with it?', kb: 'What does the bee carry from this flower to the next?' },
    clown: { a: 'clownfish', b: 'sea anemone', fa: 1, fb: 1, ha: 'is sheltered among the stinging arms, which do not sting it', hb: 'is cleaned, and guarded from fish that eat anemones', ka: 'What do the stinging arms do for a small fish that can live among them?', kb: 'What does the clownfish chase away?' },
    lichen: { a: 'fungus', b: 'alga', fa: 1, fb: 1, ha: 'gets food that the alga makes by photosynthesis', hb: 'is kept moist and sheltered inside the fungus', ka: 'Can a fungus make its own food?', kb: 'What does the alga need in order to survive on a dry rock?' },
    coral: { a: 'coral', b: 'alga', fa: 1, fb: 1, ha: 'gets much of the food the alga makes', hb: 'gets shelter, and a place in the light', ka: 'What does the alga make in the light?', kb: 'Where does the alga live, and what does it need?' },
    tick: { a: 'tick', b: 'dog', fa: 1, fb: -1, para: true, ha: 'feeds on the dog’s blood', hb: 'loses blood, and may catch a disease', ka: 'What does the tick feed on?', kb: 'What does the dog lose?' },
    tapeworm: { a: 'tapeworm', b: 'person', fa: 1, fb: -1, para: true, ha: 'absorbs digested food in the gut', hb: 'loses food, and may become ill', ka: 'Where does the tapeworm get its food?', kb: 'Whose food is the tapeworm taking?' },
    dodder: { a: 'dodder', b: 'host plant', fa: 1, fb: -1, para: true, ha: 'takes food and water from the host', hb: 'loses food and water, and grows poorly', ka: 'Dodder has no leaves to make food. Where does it get food?', kb: 'What is the host plant losing?' },
    owl: { a: 'owl', b: 'mouse', fa: 1, fb: -1, pred: true, ha: 'gets food', hb: 'is killed and eaten', ka: 'What does the owl get?', kb: 'What happens to the mouse?' },
  };
  S.PAIRS = PAIRS;
  const kindOf = (P, A, B) => (A === 1 && B === 1 ? 'mutual' : A === 1 && B === -1 ? (P.pred ? 'pred' : P.para ? 'para' : 'onesided') : A === -1 && B === 1 ? 'flip' : 'both');

  S.widget('partners', (host, cfg, ctx) => {
    const fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    const list2 = cfg.pairs || Object.keys(PAIRS);
    let pair = cfg.pair || list2[0], fa = 0, fb = 0, frozen = fixed, shown = !!cfg.shown;
    const w = el('div', 'nw fc'); host.appendChild(w);
    let pick = null;
    if (!fixed && !goal && list2.length > 1) { pick = el('div', 'fc-chips', list2.map((id) => `<button class="fc-chip" type="button" data-p="${id}" aria-pressed="false">${cap(PAIRS[id].a)} and ${PAIRS[id].b}</button>`).join('')); w.appendChild(pick); }
    const cards = el('div', 'ec-pair'); w.appendChild(cards);
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (pick) pick.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b || frozen) return; pair = b.dataset.p; fa = 0; fb = 0; shown = false; paint(); ctx.changed(); });
    cards.addEventListener('click', (e) => {
      const b = e.target.closest('[data-side]'); if (!b || frozen) return;
      const v = +b.dataset.v; if (b.dataset.side === 'a') fa = fa === v ? 0 : v; else fb = fb === v ? 0 : v;
      shown = false; paint(); ctx.changed();
    });
    function card(side) {
      const P = PAIRS[pair], name = side === 'a' ? P.a : P.b, v = side === 'a' ? fa : fb;
      return `<div class="ec-card"><div class="ec-org">The ${name}</div><div class="fc-chips">${[[1, 'benefits'], [-1, 'is harmed']].map(([x, t]) => `<button class="fc-chip" type="button" data-side="${side}" data-v="${x}" aria-pressed="${v === x ? 'true' : 'false'}" aria-label="The ${name} ${t}"${frozen ? ' disabled' : ''}>${t}</button>`).join('')}</div>${shown ? `<div class="ec-how">${side === 'a' ? P.ha : P.hb}</div>` : ''}</div>`;
    }
    function paint() {
      const P = PAIRS[pair];
      cards.innerHTML = card('a') + card('b');
      if (pick) pick.querySelectorAll('[data-p]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.p === pair ? 'true' : 'false'); b.disabled = frozen; });
      note.classList.remove('bad');
      if (!fa || !fb) { note.textContent = `How is each partner affected by the other? Choose for both the ${P.a} and the ${P.b}.`; return; }
      const kd = kindOf(P, fa, fb);
      note.textContent = {
        mutual: 'Both benefit: this is mutualism.',
        pred: `One benefits and one is harmed. The ${P.a} kills and eats the ${P.b}: predator and prey.`,
        para: `One benefits and one is harmed. The ${P.a} lives on or in the ${P.b} and feeds on it: parasitism. The ${P.a} is the parasite, and the ${P.b} its host.`,
        onesided: `You have the ${P.a} benefiting and the ${P.b} harmed.`,
        flip: `You have the ${P.b} benefiting and the ${P.a} harmed.`,
        both: 'You have both harmed. Then neither would gain from living together.',
      }[kd];
      if (shown) note.textContent += ` The ${P.a} ${P.ha}; the ${P.b} ${P.hb}.`;
    }
    paint();
    return {
      ready: () => !goal || (fa !== 0 && fb !== 0),
      check() {
        const P = PAIRS[pair];
        if (!fa || !fb) return { ok: false, msg: 'Choose for both partners.' };
        if (fa === P.fa && fb === P.fb) { shown = true; paint(); return { ok: true }; }
        return { ok: false, msg: fa !== P.fa ? P.ka : P.kb };
      },
      retry() { frozen = false; paint(); },
      reveal() { const P = PAIRS[pair]; fa = P.fa; fb = P.fb; shown = true; paint(); },
      lock(on) { frozen = on || fixed; paint(); },
      destroy() {},
    };
  });

  /* ---------- decomp: a tree, its fallen leaves and the soil, with and without decomposers ---------- */
  // Each year the tree grows G = 10 kg of leaves while the soil holds at least 60% of its minerals (less in proportion
  // below that), and drops them all. Decomposers break down 80% of the leaves on the ground each year and return their
  // minerals; growing the leaves takes the same minerals up. Illustrative: minerals reach the soil here only from leaves.
  function dcRun(on) {
    let L = 2.5, M = 100;
    const out = [{ L, M, G: 10 }];
    for (let y = 1; y <= 10; y++) {
      const G = 10 * Math.min(1, M / 60);
      L += G; const d = on ? 0.8 * L : 0; L -= d; M = Math.max(0, M + d - G);
      out.push({ L, M, G });
    }
    return out;
  }
  const DC = { on: dcRun(true), off: dcRun(false) };
  S.DECOMP = DC;

  S.widget('decomp', (host, cfg, ctx) => {
    const W = 340, H = 220, fixed = !!cfg.static;
    const goal = !ctx.figure && !ctx.free && cfg.goal ? cfg.goal : null;
    let on = cfg.on !== false, y = cfg.at === 'end' ? 10 : 0, ran = cfg.at === 'end', running = false, frozen = fixed, timer = 0;
    const w = el('div', 'nw fc'); host.appendChild(w);
    const { svg } = stageOf(w, W, H, 'A tree, the dead leaves under it and the soil');
    const read = el('div', 'fc-read'); w.appendChild(read);
    let chips = null, btns = null;
    if (!fixed && cfg.lock !== true) { chips = el('div', 'fc-chips', '<button class="fc-chip" type="button" data-d="on" aria-pressed="false">With decomposers</button><button class="fc-chip" type="button" data-d="off" aria-pressed="false">No decomposers</button>'); w.appendChild(chips); }
    if (!fixed) { btns = el('div', 'fc-btns', '<button class="btn" type="button"></button>'); w.appendChild(btns); }
    const note = el('div', 'nw-note'); w.appendChild(note);
    if (!ctx.figure || ctx.free) w.appendChild(el('div', 'rg-small', 'A simple model: here the minerals reach the soil only from dead leaves. The numbers are illustrative.'));
    if (chips) chips.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b || frozen || running) return; on = b.dataset.d === 'on'; ran = false; y = 0; paint(); ctx.changed(); });
    if (btns) btns.querySelector('button').addEventListener('click', () => {
      if (frozen || running) return;
      if (ran) { ran = false; y = 0; paint(); ctx.changed(); return; }
      if (S.reducedMotion()) { y = 10; ran = true; paint(); ctx.changed(); return; }
      running = true; paint();
      const tick = () => { if (!host.isConnected) return; y += 1; if (y >= 10) { y = 10; running = false; ran = true; paint(); ctx.changed(); return; } paint(); timer = setTimeout(tick, 220); };
      timer = setTimeout(tick, 220);
    });
    function paint() {
      const d = (on ? DC.on : DC.off)[y], gy = 150;
      let h = `<rect class="ecsky" x="0" y="0" width="${W}" height="${gy}"/><rect class="ecsoil" x="0" y="${gy}" width="${W}" height="${H - gy}"/>`;
      // tree: canopy blobs, fewer as fewer leaves grow
      h += `<rect class="ectrunk" x="104" y="${gy - 92}" width="16" height="92"/>`;
      const blobs = [[112, 40, 34], [80, 56, 26], [146, 56, 26], [96, 26, 22], [130, 26, 22], [112, 66, 24], [64, 40, 18], [160, 40, 18]];
      const nb = Math.max(2, Math.round(blobs.length * d.G / 10));
      blobs.slice(0, nb).forEach(([x, yy, r]) => { h += `<circle class="ecleaf" cx="${x}" cy="${yy}" r="${r}"/>`; });
      // the layer of dead leaves: its thickness grows with the mass on the ground
      const th = Math.min(40, 2 + d.L * 0.45);
      h += `<rect x="10" y="${f(gy - th)}" width="220" height="${f(th)}" rx="4" style="fill:#9c6b3a;opacity:.85"/>`;
      for (let i = 0; i < Math.min(30, Math.round(d.L / 2.5)); i++) { const x = 16 + ((i * 37) % 208), yy = gy - th + 3 + ((i * 13) % Math.max(4, th - 4)); h += `<path d="M${x} ${f(yy)}q5 -4 10 0q-5 4 -10 0z" style="fill:#c48a45"/>`; }
      // minerals in the soil: one dot for every 5%
      for (let i = 0; i < Math.round(d.M / 5); i++) { const x = 18 + ((i * 47) % 206), yy = gy + 14 + ((i * 23) % 50); h += `<circle cx="${x}" cy="${yy}" r="3.2" style="fill:var(--physics)"/>`; }
      if (on) { [[40, gy - th], [196, gy - th]].forEach(([x, yy]) => { h += `<path d="M${x - 9} ${f(yy)}a9 7 0 0 1 18 0z" style="fill:#d8c7a4;stroke:var(--ink2);stroke-width:1"/><rect x="${x - 2}" y="${f(yy)}" width="4" height="6" style="fill:#d8c7a4"/>`; }); }
      h += `<text class="key" x="290" y="40" text-anchor="middle">Year ${y}</text>`;
      h += `<text x="290" y="${gy - 6}" text-anchor="middle" style="font-size:12px">dead leaves</text><text x="290" y="${gy + 36}" text-anchor="middle" style="font-size:12px">minerals</text><text x="290" y="${gy + 51}" text-anchor="middle" style="font-size:12px">in the soil</text>`;
      svg.innerHTML = h;
      svg.setAttribute('aria-label', `${on ? 'With decomposers' : 'No decomposers'}, year ${y}: ${f(d.L)} kg of dead leaves on the ground, minerals in the soil at ${Math.round(d.M)}% of the start, ${f(d.G)} kg of leaves grown this year.`);
      read.innerHTML = rows([['Year', String(y), true], ['Dead leaves on the ground', `${d.L.toFixed(1)} kg`], ['Minerals left in the soil', `${Math.round(d.M)}%`], ['Leaves grown this year', `${d.G.toFixed(1)} kg`]]);
      if (chips) chips.querySelectorAll('[data-d]').forEach((b) => { b.setAttribute('aria-pressed', (b.dataset.d === 'on') === on ? 'true' : 'false'); b.disabled = frozen || running; });
      if (btns) { const b = btns.querySelector('button'); b.textContent = running ? 'Running' : ran ? 'Start again' : 'Run ten years'; b.disabled = frozen || running; }
      note.classList.remove('bad');
      if (!ran) note.textContent = running ? 'Each year the tree grows its leaves, then drops them.' : `${on ? 'Fungi and bacteria live in the dead leaves.' : 'Nothing breaks the dead leaves down.'} Run ten years.`;
      else note.textContent = on ? 'Decomposers break down most of the fallen leaves each year and return their minerals to the soil, so the tree grows as many leaves in year 10 as in year 1.' : `The dead leaves pile up to ${d.L.toFixed(1)} kg. Their minerals stay locked in them, so the soil falls to ${Math.round(d.M)}% and the tree grows only ${d.G.toFixed(1)} kg of leaves in year 10.`;
    }
    paint();
    const want = goal && goal.run;
    return {
      ready: () => !goal || ran,
      check() {
        if (!ran) return { ok: false, msg: 'Run the ten years first.' };
        if (want && (want === 'on') !== on) return { ok: false, msg: `Choose ${want === 'on' ? 'with decomposers' : 'no decomposers'}, then run it.` };
        return { ok: true };
      },
      retry() { frozen = false; paint(); },
      reveal() { if (want) on = want === 'on'; y = 10; ran = true; running = false; clearTimeout(timer); paint(); },
      lock(on2) { frozen = on2 || fixed; paint(); },
      destroy() { clearTimeout(timer); },
    };
  });
})();
