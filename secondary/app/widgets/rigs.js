/* =========================================================
   Secondary Studio: rigs, the apparatus for investigations
   shadowrig  a lamp, a card and a screen with a ruler (Physics)
   diffrig    a drop of dye in water at a chosen temperature (Chemistry)
   agarrig    agar cubes soaked in dye, then cut open (Biology)
   factorrig  any whole number and its factor pairs (Mathematics)
   mirrorrig  a fixed ray on a mirror that turns (Physics)
   thermorig  a flask of alcohol with a narrow tube, in a water bath (Chemistry)
   vennrig    two numbers, their primes in a Venn diagram, HCF and LCM (Mathematics)
   scoperig   count cells along a line across a microscope view of known width (Biology)
   coolrig    molten stearic acid cooling in a tube, read once a minute (Chemistry)
   foldrig    a sheet of paper folded in half again and again, seen from above and from the side (Mathematics)
   paxrig     find the image of a candle in a sheet of glass by no parallax (Physics)
   measrig    measure onion cells one by one against an eyepiece scale at ×400 (Biology)
   decrig     1 ÷ n by long division, digit by digit, with every remainder shown (Mathematics)
   syringerig air sealed in a syringe with a pressure gauge, squashed or let out (Chemistry)
   potatorig  a piece of potato weighed, soaked in salt solution for 30 minutes, weighed again (Biology)
   stickrig   rows of matchstick squares, triangles or hexagons (Mathematics)
   consecrig  three whole numbers in a row, drawn as columns, and their sum (Mathematics)
   farerig    a taxi meter: a made up fare for rides of whole kilometres (Mathematics)
   gridrig    a 2 by 2 window on a 100 square, and its total (Mathematics)
   walkrig    a walker on a straight path, timed with a stopwatch (Mathematics)
   scalerig   one thermometer marked in °C and in °F, in a chamber (Mathematics)
   lumprig    pieces of one material: volume by displacement and mass on a balance (Physics)
   marblerig  marbles dropped into a measuring cylinder of water (Physics)
   solrig     a solid added to 100 g of water at a chosen temperature until no more dissolves (Chemistry)
   cuberig    a block of sugar cut into smaller cubes, then dissolved (Chemistry)
   searig     seawater measured out and evaporated to dryness in a weighed dish (Chemistry)
   spotrig    a purple ink on chromatography paper, the solvent stopped at a chosen height (Chemistry)
   foilrig    tiny positive particles fired at gold foil, the bounce backs counted (Chemistry)
   chainrig   a chain of carbon atoms with hydrogen atoms in every other place, counted (Chemistry)
   doorrig    a heavy door pulled open with a newton meter at a chosen distance from the hinge (Physics)
   bouncerig  a ball dropped from a chosen height onto a hard floor or carpet, its bounce read on a 2 m rule (Physics)
   springrig  a spring loaded with 1 N weights, its pointer read against a rule (Physics)
   depthrig   a pressure sensor lowered into a tall tank of water or salty water (Physics)
   canrig     a can of hot water left to cool for 10 minutes from a chosen temperature (Physics)
   rodrig     a metal rod 1 m long in a water jacket, its growth read on a gauge (Physics)
   wraprig    a beaker of hot water wrapped in layers of felt, its fall in 10 minutes (Physics)
   warmrig    a small can of water under a lamp, read every 10 minutes (Physics)
   tasterig   syrup and water mixed to taste the same as a recipe (Mathematics)
   salerig    a jacket on sale: a percentage, or a fixed sum, off every week (Mathematics)
   fizzrig    marble chips tipped into acid in an open flask on a balance, weighed before and after (Chemistry)
   neutrig    alkali run in from a burette until Universal Indicator turns green (Chemistry)
   jarrig     a lit candle covered with a jar of air, timed until the flame goes out (Chemistry)
   rustrig    damp iron wool in a tube of air standing in water, read each day (Chemistry)
   woodrig    twenty woodlice in a choice chamber, dry on one side and damp on the other, counted each minute (Biology)
   litterrig  bags of dead leaves in coarse or fine mesh on a forest floor, one dug up, dried and weighed every two weeks (Biology)
   catrig     a caterpillar weighed, fed a weighed piece of cabbage leaf until it is all eaten, weighed again (Biology)
   duckrig    duckweed fronds in a dish of water with or without minerals, counted every two days (Biology)
   wirerig    a nichrome wire on a metre rule in a circuit, the current read with a crocodile clip at a chosen length (Physics)
   resrig     10 Ω resistors added side by side or end to end across a 3.0 V battery, the current read on an ammeter (Physics)
   magrig     an iron nail wound with a chosen number of turns, the current kept the same, the paper clips it holds counted (Physics)
   coilrig    a heating coil in water in a covered polystyrene cup, the temperature read every minute (Physics)
   starchrig  starch solution and a carbohydrase in a water bath, a drop tested on iodine every 10 s (Biology)
   eggrig     boiled egg white in a protease, as one piece or cut into eight, weighed every hour (Biology)
   tuberig    a model gut of Visking tubing in water, the water outside tested for sugar every 5 minutes (Biology)
   drinkrig   sugar dissolved and made up to 100 cm³ in a flask, weighed on a zeroed balance (Biology)
   celeryrig  a fresh stalk of celery stood in red dye for a time, then split along its length and the red measured (Biology)
   jellyrig   a purple dye spreading down into clear jelly in a test tube, its depth read every 4 hours (Biology)
   pulserig   steps up onto a bench in time with a metronome for 2 minutes, then the pulse counted at the wrist (Biology)
   raisinrig  ten raisins soaked in water or a strong syrup, blotted dry and weighed every hour (Biology)
   combirig   pairs of cards in the heredity model, and every kind of egg they can make, counted (Biology)
   poprig     the world's population: the year each billion was reached, from the United Nations (Biology)
   birthrig   hospital records of babies' birth masses, grouped by how many cigarettes a day the mother smoked (Biology)
   antirig    a disc soaked in an antibiotic on agar spread with harmless bacteria, its clear zone measured (Biology)
   roadrig    a car with its cruise control set, timed along a straight road 60 km long (Mathematics)
   returnrig  a ride of 10 km out at 20 km/h and back at a chosen speed, with the average speed for the whole trip (Mathematics)
   tankrig    a tank already holding water, filled from a tap at a steady rate, its gauge read after a chosen time (Mathematics)
   echorig    a clap in front of a tall wall, the time to its echo read on a data logger (Mathematics)
   A rig shows the apparatus and its controls and gives a reading
   when asked: read() for the current setting (or null while a run
   is going), at(x) for a setting chosen by code. See inquiry.js.
   The numbers come from the physics, not from a table: shadow
   height from similar triangles, diffusion time from how fast
   particles move in water (the viscosity of water at each
   temperature), the dye in agar from a fixed depth reached in a
   fixed time. Each rig says so, and says what a real one would
   add. Class prefix: rg-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, clamp = S.clamp;
  const f1 = (v) => Math.round(v * 10) / 10;

  S.css('rigs', `
.rg{display:grid;gap:10px;justify-items:center;width:100%}
.rg-stage{position:relative;width:100%;max-width:520px;line-height:0}
.rg-svg{width:100%;height:auto}
.rg-svg text{font:500 12.5px var(--text);fill:var(--ink2)}
.rg-svg text.num{font:500 12px var(--mono);fill:var(--ink2)}
.rg-svg text.key{font:600 13px var(--text);fill:var(--ink)}
.rg-svg text.halo{paint-order:stroke;stroke:var(--paper);stroke-width:4px;stroke-linejoin:round}
.rg-svg .ray{stroke:var(--subj);stroke-width:1.1;opacity:.5}
.rg-svg .edge{stroke:var(--subj);stroke-width:2}
.rg-svg .shade{fill:color-mix(in srgb,var(--ink) 14%,transparent)}
.rg-svg .scr{stroke:var(--ink3);stroke-width:3;stroke-linecap:round}
.rg-svg .shd{stroke:var(--ink);stroke-width:6}
.rg-svg .card{stroke:var(--ink);stroke-width:6;stroke-linecap:round}
.rg-svg .lamp{fill:var(--subj)}
.rg-svg .lampr{stroke:var(--subj);stroke-width:1.6;stroke-linecap:round}
.rg-svg .tick{stroke:var(--ink3);stroke-width:1}
.rg-svg .bench{stroke:var(--line2);stroke-width:1.4}
.rg-svg .glass{fill:none;stroke:var(--ink2);stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.rg-svg .water{fill:color-mix(in srgb,var(--physics) 9%,var(--paper))}
.rg-svg .wp{fill:none;stroke:var(--ink3);stroke-width:1.1}
.rg-svg .dp{fill:var(--subj)}
.rg-svg .therm{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.rg-svg .merc{fill:var(--shu)}
.rg-svg .agar{fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.rg-svg .agar2{fill:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round}
.rg-svg .dye{fill:color-mix(in srgb,var(--subj) 72%,var(--paper))}
.rg-svg .dyeb{fill:color-mix(in srgb,var(--subj) 30%,transparent);stroke:var(--ink3);stroke-width:1.2}
.rg-svg .core{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3}
.rg-svg .dim{stroke:var(--ink2);stroke-width:1.1}
.rg-svg .knife{stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4}
.rg-svg .fl{font:500 15px var(--mono);fill:var(--ink)}
.rg-svg .fl.lone{fill:var(--shu);font-weight:600}
.rg-svg .arc{fill:none;stroke:var(--subj);stroke-width:1.8;opacity:.8}
.rg-svg .arc.lone{stroke:var(--shu);opacity:1}
.rg-read{display:grid;grid-template-columns:auto auto;gap:3px 14px;align-items:center;font-size:15px;line-height:1.35;color:var(--ink2)}
.rg-read b{font:500 16px var(--mono);color:var(--ink);text-align:right}
.rg-ctl{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center}
.rg-ctl .lab2{font-size:15px;color:var(--ink2);min-width:120px;text-align:center}
.rg-ctl .val{font:500 20px var(--mono);color:var(--ink);min-width:86px;text-align:center}
.rg-ctl .btn{min-height:44px}
.rg-range{width:min(100%,300px);accent-color:var(--subj);min-height:44px}
.rg-eq{font:500 23px/1.5 var(--mono);color:var(--ink);text-align:center;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.rg-eq .m{font-size:1em}
.rg-svg text.dg{font:500 18px var(--mono);fill:var(--ink)}
.rg-svg text.dv{font:500 11.5px var(--mono);fill:var(--ink3)}
.rg-svg text.rm{font:600 14px var(--mono);fill:var(--subj)}
.rg-svg text.rl{font:500 12px var(--text);fill:var(--ink3)}
.rg-svg .cyc{fill:color-mix(in srgb,var(--subj) 13%,transparent)}
.rg-svg .ring{fill:none;stroke:var(--shu);stroke-width:1.8}
.rg-svg .ring.z{stroke:var(--subj)}
.rg-svg .back{fill:none;stroke:var(--shu);stroke-width:1.6;stroke-dasharray:5 3}
.rg-svg .barrel{fill:color-mix(in srgb,var(--paper) 70%,transparent);stroke:var(--ink2);stroke-width:1.6}
.rg-svg .plg{fill:var(--ink2)}
.rg-svg .rod{stroke:var(--ink3);stroke-width:5;stroke-linecap:round}
.rg-svg .pipe{fill:none;stroke:var(--ink3);stroke-width:4;stroke-linecap:round}
.rg-svg .dial{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.rg-svg .needle{stroke:var(--shu);stroke-width:2.2;stroke-linecap:round}
.rg-svg .pt{fill:var(--subj)}
.rg-svg .hit{stroke:var(--shu);stroke-width:2;stroke-linecap:round}
.rg-svg .spud{fill:color-mix(in srgb,#D9B95E 46%,var(--paper));stroke:color-mix(in srgb,#8A6A1E 70%,var(--ink));stroke-width:1.3}
.rg-svg .scale{fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4}
.rg-svg .lcd{fill:var(--paper);stroke:var(--ink3);stroke-width:1}
.rg-svg text.lcdt{font:500 15px var(--mono);fill:var(--ink)}
.rg-note{font-size:15px;color:var(--ink2);text-align:center;min-height:22px;max-width:46ch}
.rg-small{font-size:13.5px;color:var(--ink3);text-align:center;max-width:52ch}
.rg-pairs{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.rg-pairs span{font:500 15px var(--mono);padding:5px 10px;border-radius:6px;border:1.5px solid var(--line2);background:var(--paper)}
.rg-pairs span.lone{border-color:var(--shu)}
.rg-svg .mir{stroke:var(--ink);stroke-width:4;stroke-linecap:round}
.rg-svg .hatch{stroke:var(--ink3);stroke-width:1.2}
.rg-svg .old{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:4 4}
.rg-svg .norm{stroke:var(--ink2);stroke-width:1.1;stroke-dasharray:5 4}
.rg-svg .beam{stroke:var(--subj);stroke-width:2.4;stroke-linecap:round}
.rg-svg .ghost{stroke:var(--subj);stroke-width:1.4;stroke-dasharray:5 4;opacity:.45}
.rg-svg .head{fill:var(--subj)}
.rg-svg .box{fill:var(--ink)}
.rg-svg .arc2{fill:none;stroke:var(--ink2);stroke-width:1.3}
.rg-svg .alc{fill:color-mix(in srgb,var(--subj) 70%,var(--paper))}
.rg-svg .tube{fill:var(--paper);stroke:var(--ink2);stroke-width:1.3}
.rg-svg .lvl{stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 2}
.rg-svg .plate{fill:var(--ink2)}
.rg-two{display:flex;flex-wrap:wrap;gap:4px 28px;justify-content:center}
.rg-two>div{display:grid;gap:4px;justify-items:center}
.rg-venn{display:grid;gap:8px;justify-items:center;width:100%}
.rg-venn .pr-chip{cursor:default}
.rg-venn .nw-line{line-height:1.5}
.rg-band{fill:var(--shu);opacity:.24}
.rg-svg .wliq{fill:color-mix(in srgb,var(--subj) 30%,var(--paper))}
.rg-svg .wsol{fill:color-mix(in srgb,var(--ink) 13%,var(--paper));stroke:color-mix(in srgb,var(--ink) 25%,transparent);stroke-width:.6}
.rg-svg .xtal{stroke:color-mix(in srgb,var(--ink) 22%,transparent);stroke-width:.8}
.rg-svg .face{fill:var(--paper);stroke:var(--ink2);stroke-width:1.6}
.rg-svg .hand{stroke:var(--ink);stroke-width:2;stroke-linecap:round}
.rg-svg .sheet{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.rg-svg .ghost{fill:none;stroke:var(--ink3);stroke-width:1;stroke-dasharray:4 3}
.rg-svg .lay{stroke:var(--subj);stroke-width:1}
.rg-svg .blk{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--subj);stroke-width:1.2}
.rg-svg .crease{stroke:var(--subj);stroke-width:1.2;stroke-dasharray:5 3}
.rg-svg .pane{fill:color-mix(in srgb,var(--physics) 14%,var(--paper));stroke:var(--ink2);stroke-width:1.2}
.rg-svg .wax{fill:var(--paper);stroke:var(--ink2);stroke-width:1.4}
.rg-svg .flame{fill:var(--shu)}
.rg-svg .eye{fill:var(--paper);stroke:var(--ink2);stroke-width:1.3}
.rg-svg .eye.on{stroke:var(--ink);stroke-width:2}
.rg-svg .sight{stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3}
.rg-svg .view{fill:color-mix(in srgb,var(--ink) 5%,var(--paper));stroke:var(--line2);stroke-width:1}
.rg-scope .gscale{fill:color-mix(in srgb,var(--paper) 94%,transparent)}
.rg-scope .gtick{stroke:var(--ink);stroke-width:.5}
.rg-scope .gnum{font:500 8px var(--mono);fill:var(--ink)}
.rg-svg .sweep{fill:color-mix(in srgb,var(--subj) 20%,transparent)}
.rg-mark{fill:var(--shu)}
.rg-scope{max-width:360px!important}
.rg .seg button:disabled{opacity:.5;cursor:default}
.rg-svg .tgt{stroke:var(--shu);stroke-width:2;fill:none}
.rg-svg .tgt.d{stroke-dasharray:6 4;stroke-width:1.6}
.rg-svg text.tgtt{fill:var(--shu);font:600 11px var(--text)}
.rg-svg .stk{stroke:var(--ink2);stroke-linecap:round}
.rg-svg .stkh{fill:var(--shu)}
.rg-svg .cmn{fill:color-mix(in srgb,var(--ink) 9%,var(--paper));stroke:var(--ink3);stroke-width:1.2}
.rg-svg .unit{fill:color-mix(in srgb,var(--subj) 55%,var(--paper));stroke:var(--subj);stroke-width:1.2}
.rg-svg .unit.moved{fill:var(--subj)}
.rg-svg .was{fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:4 3}
.rg-svg .gcell{fill:var(--paper);stroke:var(--line2);stroke-width:.8}
.rg-svg .gwin{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--line2);stroke-width:.8}
.rg-svg text.gnum{font:500 11px var(--mono);fill:var(--ink3)}
.rg-svg text.gnumw{font:600 12px var(--mono);fill:var(--ink)}
.rg-svg .gframe{fill:none;stroke:var(--shu);stroke-width:2.4}
.gw{display:inline-grid;grid-template-columns:auto auto;gap:8px;padding:8px;border:2px solid var(--shu);border-radius:6px;vertical-align:middle}
.gw>span{display:flex;align-items:center;justify-content:center;min-width:64px;min-height:44px}
`);

  function stepper(w, o) { // { label, fmt(v), min, max, step, value, onChange(v), big, bigLabel }
    const box = el('div', 'rg-ctl', `${o.big ? `<button class="nw-step" type="button" data-d="-${o.big}" aria-label="${o.minus} by ${o.bigLabel || o.big}">−${o.bigLabel || o.big}</button>` : ''}<button class="nw-step" type="button" data-d="-1" aria-label="${o.minus}">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="${o.plus}">+</button>${o.big ? `<button class="nw-step" type="button" data-d="${o.big}" aria-label="${o.plus} by ${o.bigLabel || o.big}">+${o.bigLabel || o.big}</button>` : ''}`);
    if (o.big) box.querySelectorAll('.nw-step').forEach((b) => { if (Math.abs(+b.dataset.d) > 1) b.style.cssText = 'width:auto;padding:0 10px;border-radius:22px;font-size:16px'; });
    const lab = el('div', 'rg-small', o.label); w.appendChild(lab); w.appendChild(box);
    let v = o.value, off = false;
    const val = box.querySelector('.val');
    const paint = () => { val.textContent = typeof v === 'number' ? o.fmt(v) : v; box.querySelectorAll('[data-d]').forEach((b) => { const d = +b.dataset.d; b.disabled = off || typeof v !== 'number' || (d < 0 ? v <= o.min : v >= o.max); }); };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const d = +b.dataset.d, nv = clamp(+(v + (Math.abs(d) > 1 ? d : d * o.step)).toFixed(6), o.min, o.max); if (nv === v) return; v = nv; paint(); o.onChange(v); });
    paint();
    return { get: () => v, set(nv) { v = nv; paint(); }, lock(on) { off = on; paint(); } };
  }

  /* ---------- shadowrig: how tall is the shadow? ---------- */
  S.rig('shadowrig', (host, cfg, api) => {
    const W = 340, H = 252, lx = 22, ly = 124, sx = lx + 280, hh = 20; // 10 units to 1 cm; card 4 cm, lamp to screen 28 cm
    let d = cfg.d || 16, off = false;
    const h = (dd) => f1(4 * 28 / dd);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A lamp, a card 4 cm tall and a screen with a ruler, seen from the side"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Distance from the lamp to the card', fmt: (v) => `${v} cm`, min: 6, max: 26, step: 2, value: d, minus: 'Move the card towards the lamp', plus: 'Move the card away from the lamp', onChange: (v) => { d = v; draw(); api.changed(); } });
    const note = el('div', 'rg-small', 'Kept the same: the lamp, the card (4 cm tall) and the screen, 28 cm from the lamp. Heights are read off the ruler to the nearest 0.1 cm.'); w.appendChild(note);
    function draw() {
      const cx = lx + d * 10, sh = hh * (sx - lx) / (cx - lx);
      let g = `<line class="bench" x1="6" y1="${H - 8}" x2="${W - 6}" y2="${H - 8}"/>`;
      for (let k = -5; k <= 5; k++) { const ty = ly + k * 24, yc = ly + (ty - ly) * (cx - lx) / (sx - lx); g += Math.abs(yc - ly) <= hh ? `<line class="ray" x1="${lx}" y1="${ly}" x2="${cx}" y2="${f1(yc)}"/>` : `<line class="ray" x1="${lx}" y1="${ly}" x2="${sx}" y2="${ty}"/>`; }
      g += `<path class="shade" d="M${cx} ${ly - hh}L${sx} ${f1(ly - sh)}L${sx} ${f1(ly + sh)}L${cx} ${ly + hh}Z"/>`;
      g += `<line class="edge" x1="${lx}" y1="${ly}" x2="${sx}" y2="${f1(ly - sh)}"/><line class="edge" x1="${lx}" y1="${ly}" x2="${sx}" y2="${f1(ly + sh)}"/>`;
      g += `<line class="scr" x1="${sx}" y1="8" x2="${sx}" y2="${H - 8}"/><line class="shd" x1="${sx}" y1="${f1(ly - sh)}" x2="${sx}" y2="${f1(ly + sh)}"/>`;
      // the ruler on the screen, zero at the bottom of the shadow's range
      for (let c = 0; c <= 22; c++) { const y = H - 14 - c * 10; if (y < 6) break; g += `<line class="tick" x1="${sx + 4}" y1="${y}" x2="${sx + (c % 5 ? 9 : 14)}" y2="${y}"/>`; if (c % 5 === 0) g += `<text class="num" x="${sx + 17}" y="${y + 4}">${c}</text>`; }
      g += `<line class="card" x1="${cx}" y1="${ly - hh}" x2="${cx}" y2="${ly + hh}"/><line class="tick" x1="${cx}" y1="${ly + hh + 4}" x2="${cx}" y2="${H - 8}"/>`;
      if (cfg.mark) { const m = cfg.mark * 5; g += `<path class="tgt" d="M${sx - 12} ${f1(ly - m)}H${sx}M${sx - 12} ${f1(ly + m)}H${sx}"/><text class="tgtt" x="${sx - 14}" y="${f1(ly - m + 4)}" text-anchor="end">${cfg.mark} cm</text>`; }
      g += `<circle class="lamp" cx="${lx}" cy="${ly}" r="7"/>`;
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g += `<line class="lampr" x1="${f1(lx + 10 * Math.cos(a))}" y1="${f1(ly + 10 * Math.sin(a))}" x2="${f1(lx + 15 * Math.cos(a))}" y2="${f1(ly + 15 * Math.sin(a))}"/>`; }
      g += `<text class="halo" x="${lx - 8}" y="${ly + 36}">lamp</text><text class="halo" x="${cx}" y="${ly - hh - 9}" text-anchor="middle">card</text><text class="halo" x="${sx - 8}" y="20" text-anchor="end">screen</text>`;
      svg.innerHTML = g;
      read.innerHTML = `<span>Lamp to card</span><b>${d} cm</b><span>Height of the shadow</span><b>${h(d).toFixed(1)} cm</b>`;
    }
    draw();
    return {
      read: () => ({ x: d, y: h(d) }),
      at: (x) => ({ x, y: h(x) }),
      set(x) { d = x; st.set(x); draw(); return { x: d, y: h(d) }; },
      lock(on) { off = on; st.lock(on); },
    };
  });

  /* ---------- diffrig: a drop of dye in water ---------- */
  // Viscosity of water in mPa s at 10, 20, ... 80 °C. Particles move more freely in runnier, warmer water.
  const ETA = { 10: 1.307, 20: 1.002, 30: 0.798, 40: 0.653, 50: 0.547, 60: 0.467, 70: 0.404, 80: 0.355 };
  const WOB = { 10: 1.02, 20: 0.97, 30: 1.03, 40: 0.98, 50: 1.01, 60: 0.99, 70: 1.02, 80: 0.98 }; // the spread of a stopwatch judgement
  const spreadTime = (T) => Math.round(300 / (1.002 / 293.15) * ETA[T] / (T + 273.15) * WOB[T]);
  S.rig('diffrig', (host, cfg, api) => {
    const W = 340, H = 236, bx0 = 60, bx1 = 250, by0 = 34, by1 = 212, r = 4.2;
    const still = S.reducedMotion();
    let T = cfg.T || 20, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const NW = 34, ND = 30;
    const wx = [], wy = [], dhx = [], dhy = [], dsx = [], dsy = [], ph = [];
    for (let i = 0; i < NW; i++) { wx.push(bx0 + 12 + rnd() * (bx1 - bx0 - 24)); wy.push(by0 + 26 + rnd() * (by1 - by0 - 36)); }
    for (let i = 0; i < ND; i++) { dhx.push(bx0 + 10 + rnd() * (bx1 - bx0 - 20)); dhy.push(by0 + 24 + rnd() * (by1 - by0 - 32)); dsx.push((bx0 + bx1) / 2 + (rnd() - 0.5) * 18); dsy.push(by0 + 30 + rnd() * 14); ph.push(rnd() * 6.28); }
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A beaker of water with a thermometer; a drop of dye spreads through it"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Temperature of the water', fmt: (v) => `${v} °C`, min: 10, max: 80, step: 10, value: T, minus: 'Cooler water', plus: 'Warmer water', onChange: (v) => { T = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Add a drop of dye</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Kept the same: 200 cm³ of water, one drop of dye, the same beaker, no stirring. The clock is sped up. The times come from how much faster particles move in warmer water. In a real glass small currents do much of the carrying, so it takes minutes; by random movement alone it would take days.'));
    const tEnd = () => spreadTime(T);
    function reset() { cancelAnimationFrame(raf); state = 'ready'; p = 0; draw(0); api.changed(); }
    function frame(now) {
      if (!host.isConnected) return;
      const dur = 1500 + tEnd() * 9; // ms on screen
      p = clamp((now - t0) / dur, 0, 1);
      draw(now / 1000);
      if (p < 1) raf = requestAnimationFrame(frame); else { state = 'done'; draw(now / 1000); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off) return;
      if (state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(0); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw(time) {
      const sp = Math.sqrt((T + 273.15) / 293.15) * (1.002 / ETA[T]) ** 0.35; // how lively the particles look
      const e = p < 1 ? 1 - (1 - p) ** 2.2 : 1;
      let g = `<path class="water" d="M${bx0} ${by0 + 14}H${bx1}V${by1 - 6}Q${bx1} ${by1} ${bx1 - 6} ${by1}H${bx0 + 6}Q${bx0} ${by1} ${bx0} ${by1 - 6}Z"/>`;
      for (let i = 0; i < NW; i++) { const a = time * 2.2 * sp + i * 1.7; g += `<circle class="wp" cx="${f1(wx[i] + Math.sin(a) * 3 * sp)}" cy="${f1(wy[i] + Math.cos(a * 1.3) * 3 * sp)}" r="${r}"/>`; }
      if (state !== 'ready') {
        for (let i = 0; i < ND; i++) {
          const a = time * 2.6 * sp + ph[i];
          const x = dsx[i] + (dhx[i] - dsx[i]) * e + Math.sin(a) * 2.6 * sp, y = dsy[i] + (dhy[i] - dsy[i]) * e + Math.cos(a * 1.2) * 2.6 * sp;
          g += `<circle class="dp" cx="${f1(x)}" cy="${f1(y)}" r="${r}"/>`;
        }
      }
      g += `<path class="glass" d="M${bx0 - 6} ${by0}H${bx0}V${by1 - 6}Q${bx0} ${by1} ${bx0 + 6} ${by1}H${bx1 - 6}Q${bx1} ${by1} ${bx1} ${by1 - 6}V${by0}H${bx1 + 6}"/>`;
      // thermometer
      const tx = 288, ty0 = 30, ty1 = 196, lev = ty1 - 14 - (T / 100) * (ty1 - ty0 - 30);
      g += `<rect class="therm" x="${tx - 6}" y="${ty0}" width="12" height="${ty1 - ty0}" rx="6"/><circle class="therm" cx="${tx}" cy="${ty1}" r="10"/><circle class="merc" cx="${tx}" cy="${ty1}" r="7"/><rect class="merc" x="${tx - 2.5}" y="${f1(lev)}" width="5" height="${f1(ty1 - lev)}"/>`;
      g += `<text class="num" x="${tx + 14}" y="${f1(lev + 4)}">${T} °C</text>`;
      svg.innerHTML = g;
      const clock = Math.round(p * tEnd());
      read.innerHTML = `<span>Temperature</span><b>${T} °C</b><span>Time</span><b>${state === 'ready' ? '0 s' : `${clock} s`}</b>`;
      go.textContent = state === 'done' ? 'Empty and refill the beaker' : state === 'running' ? 'Watching the dye' : 'Add a drop of dye';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Set the temperature, then add the drop.' : state === 'running' ? 'The dye particles are spreading among the water particles.' : `The colour is even all through the water after ${tEnd()} s. Record it, or change the temperature and run it again.`;
    }
    draw(0);
    return {
      read: () => (state === 'done' ? { x: T, y: tEnd() } : null),
      at: (x) => ({ x, y: spreadTime(x) }),
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.spreadTime = spreadTime;

  /* ---------- agarrig: how far into a cube does the dye get? ---------- */
  const DEPTH = 0.35; // cm reached in 10 minutes, the same for every cube
  // Warmed from 25 °C to 45 °C, the dye particles move faster and spread about 1.6 times as fast; the depth reached
  // grows with the square root of that, to about 0.45 cm. Agar stays solid until about 85 °C.
  const DEPTH_WARM = 0.45;
  const coreAt = (s, d) => Math.max(0, f1(s - 2 * d));
  const reachedAt = (s, d) => Math.round(100 * (1 - (coreAt(s, d) / s) ** 3));
  const core = (s) => coreAt(s, DEPTH);
  const reached = (s) => reachedAt(s, DEPTH);
  const sz = (v) => (Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? v.toFixed(1) : String(+v.toFixed(2)));
  S.rig('agarrig', (host, cfg, api) => {
    const W = 340, H = 214, still = S.reducedMotion();
    const dep = cfg.warm ? DEPTH_WARM : DEPTH, core = (x) => coreAt(x, dep), reached = (x) => reachedAt(x, dep);
    let s = cfg.s || 2, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="An agar cube in a dish of dye, and the cube cut in half"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Length of each side of the cube', fmt: (v) => `${sz(v)} cm`, min: 0.5, max: 4, step: 0.5, value: s, minus: 'A smaller cube', plus: 'A bigger cube', onChange: (v) => { s = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Soak for 10 minutes, then cut</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', cfg.warm ? 'Kept the same: the dye, its strength and the time (10 minutes). The dye is warmed to 45 °C; the agar stays solid until about 85 °C. In this simulation the warm dye moves 0.45 cm into the agar in that time, the same for every cube.' : 'Kept the same: the dye, its strength, the time (10 minutes) and the temperature, 25 °C. In this simulation the dye moves 0.35 cm into the agar in that time, the same for every cube.'));
    function reset() { cancelAnimationFrame(raf); state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) return;
      p = clamp((now - t0) / 1700, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { state = 'done'; draw(); api.changed(); }
    }
    function soak() {
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const soak = clamp(p / 0.7, 0, 1), cut = clamp((p - 0.7) / 0.3, 0, 1);
      // left: the dish and the cube, 22 units to 1 cm
      const k = 22, a = s * k, dx = a * 0.42, dy = a * 0.3, cx = 78, base = 168;
      let g = `<path class="dyeb" d="M14 ${base - 16}H142V${base + 6}Q142 ${base + 14} 134 ${base + 14}H22Q14 ${base + 14} 14 ${base + 6}Z"/>`;
      const x0 = cx - (a + dx) / 2, y0 = base - a;
      const tint = state === 'ready' ? '' : ` style="fill:color-mix(in srgb,var(--subj) ${Math.round(18 + 54 * soak)}%,var(--paper))"`;
      g += `<path class="agar2"${tint} d="M${f1(x0 + a)} ${f1(y0)}L${f1(x0 + a + dx)} ${f1(y0 - dy)}V${f1(base - dy)}L${f1(x0 + a)} ${base}Z"/>`;
      g += `<path class="agar"${tint} d="M${f1(x0)} ${f1(y0)}L${f1(x0 + dx)} ${f1(y0 - dy)}H${f1(x0 + a + dx)}L${f1(x0 + a)} ${f1(y0)}Z"/>`;
      g += `<rect class="agar"${tint} x="${f1(x0)}" y="${f1(y0)}" width="${f1(a)}" height="${f1(a)}"/>`;
      g += `<text x="78" y="${H - 8}" text-anchor="middle">${cfg.warm ? 'in dye at 45 °C' : 'in the dye'}</text>`;
      // right: the cut face, 34 units to 1 cm
      const K = 30, A = s * K, fx0 = 246 - A / 2, fy0 = 100 - A / 2;
      if (cut > 0) {
        const dd = dep * K * soak, c = Math.max(0, A - 2 * dd);
        g += `<g opacity="${cut.toFixed(2)}"><rect class="dye" x="${f1(fx0)}" y="${f1(fy0)}" width="${f1(A)}" height="${f1(A)}"/>${c > 0 ? `<rect class="core" x="${f1(fx0 + dd)}" y="${f1(fy0 + dd)}" width="${f1(c)}" height="${f1(c)}"/>` : ''}`;
        g += `<line class="dim" x1="${f1(fx0)}" y1="${f1(fy0 + A + 10)}" x2="${f1(fx0 + A)}" y2="${f1(fy0 + A + 10)}"/><text class="num" x="246" y="${f1(fy0 + A + 23)}" text-anchor="middle">${sz(s)} cm</text>`;
        if (c > 0 && state === 'done') g += `<text class="num halo" x="246" y="${f1(fy0 + A / 2 + 4)}" text-anchor="middle">${sz(core(s))} cm</text>`;
        g += '</g>';
        g += `<text x="246" y="${H - 8}" text-anchor="middle">cut in half</text>`;
      } else {
        g += `<rect class="agar" x="${f1(fx0)}" y="${f1(fy0)}" width="${f1(A)}" height="${f1(A)}" style="opacity:.35;stroke-dasharray:4 4"/>`;
        g += `<text x="246" y="${H - 8}" text-anchor="middle">the cut face appears here</text>`;
      }
      svg.innerHTML = g;
      const v = s ** 3, cv = core(s) ** 3;
      read.innerHTML = state === 'done'
        ? `<span>Volume of the cube</span><b>${v.toFixed(2)} cm³</b><span>Clear core, ${sz(core(s))} cm across</span><b>${cv.toFixed(2)} cm³</b><span>Volume the dye reached</span><b>${(v - cv).toFixed(2)} cm³</b><span>Share of the cube reached</span><b>${reached(s)}%</b>`
        : `<span>Side of the cube</span><b>${sz(s)} cm</b><span>Volume of the cube</span><b>${v.toFixed(2)} cm³</b>`;
      go.textContent = state === 'done' ? 'Cut a fresh cube' : state === 'running' ? 'Soaking' : 'Soak for 10 minutes, then cut';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? (off ? 'Ready to soak.' : 'Choose a size, then soak it.') : state === 'running' ? (cut > 0 ? 'Cutting it in half to see inside.' : 'The dye is moving into the agar from every face.') : core(s) > 0 ? `The dye has coloured a band ${dep} cm deep all round. The clear core in the middle is ${sz(core(s))} cm across.` : 'The dye has reached the very centre: the whole cube is coloured.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: s, y: reached(s) } : null),
      at: (x) => ({ x, y: reached(x) }),
      set(x) { cancelAnimationFrame(raf); s = x; st.set(x); p = 0; soak(); return { x: s, y: reached(s), core: core(s) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.agarReached = reached; S.agarReachedAt = reachedAt;

  /* ---------- factorrig: any number and its factors ---------- */
  const factors = (n) => { const a = []; for (let k = 1; k <= n; k++) if (n % k === 0) a.push(k); return a; };
  S.rig('factorrig', (host, cfg, api) => {
    const W = 340, H = 150;
    let n = cfg.n || 12, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const st = stepper(w, { label: 'Choose a whole number from 1 to 60', fmt: (v) => String(v), min: 1, max: 60, step: 1, big: 10, value: n, minus: 'Smaller number', plus: 'Bigger number', onChange: (v) => { n = v; draw(); api.changed(); } });
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The factors of the number in order, with each factor joined to its partner"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const pairs = el('div', 'rg-pairs'); w.appendChild(pairs);
    const read = el('div', 'rg-read'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Each arc joins two factors that multiply to make the number.'));
    function draw() {
      const fs = factors(n), m = fs.length, y = 118;
      const xs = fs.map((_, k) => (m === 1 ? W / 2 : 22 + k * (W - 44) / (m - 1)));
      let g = '';
      for (let k = 0; k < Math.ceil(m / 2); k++) {
        const j = m - 1 - k;
        if (j === k) { g += `<circle class="arc lone" cx="${f1(xs[k])}" cy="${y - 26}" r="10"/>`; continue; }
        const x1 = xs[k], x2 = xs[j], rr = (x2 - x1) / 2;
        g += `<path class="arc" d="M${f1(x1)} ${y - 14}A${f1(rr)} ${f1(Math.min(rr, 92))} 0 0 1 ${f1(x2)} ${y - 14}"/>`;
      }
      const small = m > 9;
      g += fs.map((v, k) => `<text class="fl${m % 2 && k === (m - 1) / 2 ? ' lone' : ''}" x="${f1(xs[k])}" y="${y + 4}" text-anchor="middle"${small ? ' style="font-size:12px"' : ''}>${v}</text>`).join('');
      svg.innerHTML = g;
      const pr = []; for (let k = 0; k < Math.ceil(m / 2); k++) pr.push([fs[k], fs[m - 1 - k]]);
      pairs.innerHTML = pr.map(([a, b]) => `<span class="${a === b ? 'lone' : ''}">${a} × ${b}</span>`).join('');
      read.innerHTML = `<span>Number</span><b>${n}</b><span>How many factors</span><b>${m}</b>`;
    }
    draw();
    return {
      read: () => ({ x: n, y: factors(n).length, list: factors(n).join(', ') }),
      at: (x) => ({ x, y: factors(x).length, list: factors(x).join(', ') }),
      set(x) { if (!Number.isInteger(x) || x < 1) return null; n = x; st.set(x); draw(); return { x: n, y: factors(n).length, list: factors(n).join(', ') }; },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.factors = factors;

  /* ---------- decrig: 1 ÷ n by long division ---------- */
  // Each step: 10 × the remainder, divided by n, gives the next digit and a new remainder. The division stops when the
  // remainder is 0. Otherwise a remainder must come back (it can only be 1 to n − 1), and the digits repeat from there.
  function longDiv(n) {
    const dig = [], rem = [1], seen = { 1: 0 };
    let r = 1, start = -1;
    for (let k = 1; k <= n + 1; k++) {
      const t = r * 10; dig.push(Math.floor(t / n)); r = t % n; rem.push(r);
      if (r === 0) break;
      if (seen[r] != null) { start = seen[r]; break; }
      seen[r] = k;
    }
    return { n, dig, rem, stops: r === 0, pre: start < 0 ? dig.length : start, period: start < 0 ? 0 : dig.length - start, back: start };
  }
  const DIGS = (n, k) => { const d = []; let r = 1; for (let j = 0; j < k; j++) { d.push(Math.floor(r * 10 / n)); r = (r * 10) % n; } return d.join(''); };
  /** The decimal of 1 ÷ n with dots over the first and last digits of the repeating block, as written in school. */
  function decHTML(n, max = 12) {
    const L = longDiv(n);
    if (L.stops) return `0.${L.dig.join('')}`;
    const pre = L.dig.slice(0, L.pre).join(''), rp = L.dig.slice(L.pre);
    if (L.pre + L.period > max) return `0.${DIGS(n, max)}…`;
    const dot = (d) => `<span class="rdot">${d}</span>`;
    return `0.${pre}${rp.length === 1 ? dot(rp[0]) : dot(rp[0]) + rp.slice(1, -1).join('') + dot(rp[rp.length - 1])}`;
  }
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = (k) => (k === 1 ? '' : String(k).split('').map((c) => SUP[+c]).join(''));
  /** n as a product of primes in index notation, in plain text: 40 is 2³ × 5. */
  const pfText = (n) => { const f = S.num.primeFactors(n), c = {}; f.forEach((q) => { c[q] = (c[q] || 0) + 1; }); return Object.keys(c).map((q) => q + sup(c[q])).join(' × ') || String(n); };
  const howText = (L) => (L.stops ? `stops, ${L.dig.length} place${L.dig.length === 1 ? '' : 's'}` : `repeats, ${L.period} digit${L.period === 1 ? '' : 's'}`);
  const decRow = (n) => { const L = longDiv(n); return { x: n, y: L.stops ? L.dig.length : L.period, stops: L.stops, pf: pfText(n), dec: L.stops ? `0.${L.dig.join('')}` : `0.${DIGS(n, 8)}…`, how: howText(L) }; };
  S.longDiv = longDiv; S.decHTML = decHTML; S.decRow = decRow;

  const DW = 340, DH = 150, DC = 84, DS = 24, DSTEP = 10;
  const dcx = (k) => DC + k * DS;
  /** The long division, laid out in three rows: what is divided, the digit it gives, and the remainder left over. */
  function decSVG(n) {
    const L = longDiv(n), steps = Math.min(L.dig.length, DSTEP), cut = L.dig.length > DSTEP;
    let g = `<text class="rl" x="60" y="34" text-anchor="end">divide</text><text class="rl" x="60" y="72" text-anchor="end">digit</text><text class="rl" x="60" y="108" text-anchor="end">remainder</text>`;
    if (!L.stops && !cut) g += `<rect class="cyc" x="${dcx(L.back + 1) - 11}" y="51" width="${(L.dig.length - L.back - 1) * DS + 22}" height="30" rx="6"/>`;
    g += `<text class="dg" x="${DC}" y="72" text-anchor="middle">0.</text><text class="rm" x="${DC}" y="108" text-anchor="middle">1</text>`;
    for (let k = 1; k <= steps; k++) {
      g += `<text class="dv" x="${dcx(k)}" y="34" text-anchor="middle">${L.rem[k - 1] * 10}</text>`;
      g += `<text class="dg" x="${dcx(k)}" y="72" text-anchor="middle">${L.dig[k - 1]}</text>`;
      g += `<text class="rm" x="${dcx(k)}" y="108" text-anchor="middle">${L.rem[k]}</text>`;
    }
    if (cut) g += `<text class="dg" x="${dcx(DSTEP) + 15}" y="72" text-anchor="middle">…</text>`;
    else if (L.stops) g += `<circle class="ring z" cx="${dcx(steps)}" cy="103" r="11"/>`;
    else {
      const a = dcx(L.back), b = dcx(steps);
      g += `<circle class="ring" cx="${a}" cy="103" r="11"/><circle class="ring" cx="${b}" cy="103" r="11"/>`;
      g += a === b - DS ? `<path class="back" d="M${b} 115C${b} 140 ${a} 140 ${a} 115"/>` : `<path class="back" d="M${b} 115C${b} 146 ${a} 146 ${a} 115"/>`;
    }
    const aria = `Long division of 1 by ${n}. Digits: ${L.dig.slice(0, steps).join(', ')}${cut ? ', and more' : ''}. Remainders: 1, ${L.rem.slice(1, steps + 1).join(', ')}${cut ? ', and more' : ''}.`;
    return { g, aria, L, cut };
  }
  const decSay = (n) => {
    const { L, cut } = decSVG(n);
    if (L.stops) return `Remainder 0 after ${L.dig.length} step${L.dig.length === 1 ? '' : 's'}: nothing is left to divide, so the decimal stops.`;
    if (cut) return `No remainder has come back in the first ${DSTEP} steps. One must, in the end: dividing by ${n}, a remainder can only be 1 to ${n - 1}. This one repeats a block of ${L.period}.`;
    return `Remainder ${L.rem[L.rem.length - 1]} has come back, so the same steps, and the same digits, come round again for ever.`;
  };
  S.rig('decrig', (host, cfg, api) => {
    let n = cfg.n || 4, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const eq = el('div', 'rg-eq'); w.appendChild(eq);
    w.insertAdjacentHTML('beforeend', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${DW} ${DH}" role="img"></svg></div>`);
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Choose n, the number you divide 1 by, from 2 to 100', fmt: (v) => String(v), min: 2, max: 100, step: 1, big: 10, value: n, minus: 'Smaller n', plus: 'Bigger n', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'Each step: 10 × the remainder, divided by n, gives the next digit and a new remainder. Dots over digits mark the block that repeats.'));
    function draw() {
      const d = decSVG(n), r = decRow(n);
      eq.innerHTML = `<span class="m">1 ÷ ${n}</span> = ${decHTML(n, 12)}`;
      svg.innerHTML = d.g; svg.setAttribute('aria-label', d.aria);
      note.textContent = decSay(n);
      read.innerHTML = `<span>Prime factors of ${n}</span><b>${r.pf}</b><span>The decimal</span><b>${d.L.stops ? `stops after ${d.L.dig.length} place${d.L.dig.length === 1 ? '' : 's'}` : `repeats a block of ${d.L.period}`}</b>`;
    }
    draw();
    return {
      read: () => decRow(n),
      at: (x) => decRow(x),
      set(x) { if (!Number.isInteger(x) || x < 2 || x > 100) return null; n = x; st.set(x); draw(); return decRow(n); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.widget('decfig', (host, cfg) => {
    const d = decSVG(cfg.n || 7);
    host.appendChild(el('div', 'rg', `<div class="rg-eq"><span class="m">1 ÷ ${cfg.n || 7}</span> = ${decHTML(cfg.n || 7)}</div><div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${DW} ${DH}" role="img" aria-label="${d.aria}">${d.g}</svg></div>`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- syringerig: squash the air in a sealed syringe ---------- */
  // 50 cm³ of air drawn in at 100 kPa and sealed, so volume × pressure = 5000 at room temperature. A push warms the air a
  // little (a pull cools it), so the gauge overshoots and settles back as the air returns to room temperature; a reading
  // can be taken only once it has settled. The gauge is read to the nearest kPa, with a small fixed error at each mark.
  const SY_K = 5000, SY_N = 26;
  const SYN = { 20: 2, 25: -2, 30: 1, 35: -1, 40: 2, 45: -2, 50: 0, 55: 1, 60: -1 };
  const syP = (v) => Math.round(SY_K / v + (SYN[v] || 0));
  const syRow = (v) => ({ x: v, y: syP(v) });
  const SX0 = 76, SPX = 4, SYT = 128, SYB = 166; // the barrel: 4 px to each cm³, from the nozzle at SX0
  const seeded = (k) => { let z = k * 9301 + 49297; return () => { z = (z * 9301 + 49297) % 233280; return z / 233280; }; };
  function gaugeSVG(p, cx, cy, r) {
    const at = (q, rr) => { const a = (-135 + 270 * Math.min(q, 300) / 300) * Math.PI / 180; return [f1(cx + rr * Math.sin(a)), f1(cy - rr * Math.cos(a))]; };
    let g = `<circle class="dial" cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let q = 0; q <= 300; q += 25) { const [x1, y1] = at(q, r - 3), [x2, y2] = at(q, r - (q % 100 ? 8 : 12)); g += `<line class="tick" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; if (q % 100 === 0) { const [tx, ty] = at(q, r - 23); g += `<text class="num" x="${tx}" y="${f1(+ty + 4)}" text-anchor="middle">${q}</text>`; } }
    const [nx, ny] = at(p, r - 9);
    g += `<line class="needle" x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"/><circle class="plg" cx="${cx}" cy="${cy}" r="3.5"/><text class="halo" x="${cx}" y="${cy + r - 12}" text-anchor="middle">kPa</text>`;
    return g;
  }
  /** The syringe on its side, nozzle at the left, with the particles of air at their places u, v (0 to 1) in the space. */
  function syringeSVG(v, pts, o = {}) {
    const y0 = o.y0 || 0, xf = SX0 + SPX * v, T = SYT + y0, B = SYB + y0;
    let g = `<rect class="barrel" x="${SX0}" y="${T}" width="${SPX * 60 + 6}" height="${B - T}" rx="3"/>`;
    for (let c = 0; c <= 60; c += 5) { const x = SX0 + SPX * c; g += `<line class="tick" x1="${x}" y1="${T}" x2="${x}" y2="${T - (c % 10 ? 4 : 8)}"/>`; if (c % 10 === 0 && c && !o.bare) g += `<text class="num" x="${x}" y="${T - 12}" text-anchor="middle">${c}</text>`; }
    if (!o.bare) g += `<text x="${SX0 + SPX * 60 + 6}" y="${T - 26}" text-anchor="end">cm³</text>`;
    g += pts.map((q) => `<circle class="pt" cx="${f1(SX0 + 3 + q.u * (xf - SX0 - 6))}" cy="${f1(T + 4 + q.v * (B - T - 8))}" r="2.6"/>`).join('');
    (o.hits || []).forEach((h) => { const y = T + 4 + h * (B - T - 8); g += `<line class="hit" x1="${f1(xf - 5)}" y1="${f1(y - 3)}" x2="${f1(xf - 5)}" y2="${f1(y + 3)}"/>`; });
    g += `<rect class="plg" x="${xf}" y="${T + 2}" width="6" height="${B - T - 4}" rx="1.5"/><line class="rod" x1="${xf + 6}" y1="${(T + B) / 2}" x2="${o.bare ? xf + 40 : 336}" y2="${(T + B) / 2}"/>`;
    g += `<rect class="barrel" x="${SX0 - 12}" y="${(T + B) / 2 - 5}" width="12" height="10" rx="2"/>`;
    return g;
  }
  S.rig('syringerig', (host, cfg, api) => {
    const W = 340, H = 186, still = S.reducedMotion(), rnd = seeded(7);
    let v = cfg.v || 50, off = false, raf = 0, last = 0, settle = null, hits = [];
    const pts = Array.from({ length: SY_N }, () => { const a = rnd() * Math.PI * 2; return { u: rnd(), v: rnd(), a }; });
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A syringe of air with its nozzle sealed and joined to a pressure gauge. Dots stand for the particles of air."></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Volume of the trapped air', fmt: (x) => `${x} cm³`, min: 20, max: 60, step: 5, value: v, minus: 'Push the plunger in', plus: 'Pull the plunger out', onChange: (x) => { const was = v; v = x; if (!still) settle = { t0: performance.now(), sign: x < was ? 1 : -1 }; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', '50 cm³ of air was drawn in at room pressure, 100 kPa, and the nozzle sealed. The gauge reads the pressure of the trapped air itself, to the nearest kPa. A real syringe leaks a little and its plunger sticks; this one does not.'));
    const shown = (t) => { const p = SY_K / v + (SYN[v] || 0); if (!settle) return p; const e = (t - settle.t0) / 1000; return p * (1 + 0.07 * settle.sign * Math.exp(-e / 0.45)); };
    function draw(t = performance.now()) {
      if (settle && t - settle.t0 > 1500) { settle = null; api.changed(); }
      const p = shown(t);
      svg.innerHTML = `<path class="pipe" d="M${SX0 - 12} ${(SYT + SYB) / 2}H58V${114}"/>` + gaugeSVG(p, 58, 60, 54) + syringeSVG(v, pts, { hits: hits.map((h) => h.y) });
      read.innerHTML = `<span>Volume of the air</span><b>${v} cm³</b><span>Pressure</span><b>${settle ? 'settling' : `${Math.round(p)} kPa`}</b>`;
      note.textContent = settle ? (settle.sign > 0 ? 'Pushing warmed the air a little. Wait for it to cool back to room temperature.' : 'Letting it out cooled the air a little. Wait for it to warm back to room temperature.')
        : off ? 'The gauge has settled.' : 'The gauge has settled. Each dot hitting the plunger is a tiny push.';
    }
    function frame(t) {
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      const L = SPX * v - 6, Hh = SYB - SYT - 8, sp = 90;
      pts.forEach((q) => {
        q.u += Math.cos(q.a) * sp * dt / L; q.v += Math.sin(q.a) * sp * dt / Hh;
        if (q.u > 1) { q.u = 2 - q.u; q.a = Math.PI - q.a; hits.push({ y: q.v, t }); }
        if (q.u < 0) { q.u = -q.u; q.a = Math.PI - q.a; }
        if (q.v > 1) { q.v = 2 - q.v; q.a = -q.a; }
        if (q.v < 0) { q.v = -q.v; q.a = -q.a; }
      });
      hits = hits.filter((h) => t - h.t < 160);
      draw(t);
      raf = requestAnimationFrame(frame);
    }
    draw();
    if (!still) raf = requestAnimationFrame(frame);
    return {
      read: () => (settle ? null : syRow(v)),
      at: (x) => syRow(x),
      set(x) { if (!(x >= 20 && x <= 60)) return null; v = Math.round(x * 100) / 100; settle = null; st.set(v); draw(); return { x: v, y: syP(v) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.widget('syrfig', (host, cfg) => {
    const rnd = seeded(11), pts = Array.from({ length: SY_N }, () => ({ u: rnd(), v: rnd() }));
    const g = syringeSVG(50, pts, { y0: -96, bare: true, hits: [0.2, 0.55, 0.85] }) + syringeSVG(25, pts, { y0: -6, bare: true, hits: [0.1, 0.3, 0.45, 0.6, 0.75, 0.95] })
      + `<text class="key" x="2" y="${(SYT + SYB) / 2 - 98}">50 cm³</text><text class="num" x="2" y="${(SYT + SYB) / 2 - 82}">100 kPa</text><text class="key" x="2" y="${(SYT + SYB) / 2 - 8}">25 cm³</text><text class="num" x="2" y="${(SYT + SYB) / 2 + 8}">200 kPa</text>`;
    host.appendChild(el('div', 'rg', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 176" role="img" aria-label="The same ${SY_N} particles of air in a syringe at 50 cm³, then squashed into 25 cm³, where they are twice as crowded and hit the plunger twice as often">${g}</svg></div>`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- potatorig: a piece of potato in salt solution ---------- */
  // Change in mass after 30 minutes, modelled on typical class results: potato cell sap is about as concentrated as
  // 0.9 g of salt in 100 cm³ of water, so pieces gain water below that and lose it above, and the loss levels off as the
  // cells empty. Each piece starts a little different in mass (cut by hand), and each result varies a little, as real
  // pieces of potato do: both fixed, not random. The change in size is drawn larger than life, so that it can be seen.
  const PT_C0 = 0.9, PT_A = 22, PT_S = 1.6;
  const ptModel = (c) => PT_A * Math.tanh((PT_C0 - c) / PT_S);
  const PTB = { 0: 0.04, 0.5: -0.03, 1: 0.02, 1.5: -0.05, 2: 0.01, 2.5: 0.03, 3: -0.02, 3.5: 0.05, 4: -0.01, 4.5: 0.02, 5: -0.04 };
  const PTN = { 0: 0.6, 0.5: -0.8, 1: 0.5, 1.5: 0.7, 2: -0.6, 2.5: 0.4, 3: -0.5, 3.5: 0.3, 4: 0.6, 4.5: -0.4, 5: 0.2 };
  const r2 = (v) => Math.round(v * 100) / 100;
  const ptRow = (c) => {
    const before = r2(2.5 + (PTB[c] || 0)), after = r2(before * (1 + (ptModel(c) + (PTN[c] || 0)) / 100));
    return { x: c, before, after, y: Math.round((after - before) / before * 1000) / 10 };
  };
  const cfx = (v) => (Math.abs(v * 10 - Math.round(v * 10)) < 1e-9 ? v.toFixed(1) : v.toFixed(2));
  const sgn = (v) => (v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${(-v).toFixed(1)}` : '0.0');
  S.potato = { model: ptModel, row: ptRow, c0: PT_C0, sgn };
  S.rig('potatorig', (host, cfg, api) => {
    const W = 340, H = 196, still = S.reducedMotion();
    let c = cfg.c || 0, state = 'ready', p = 0, raf = 0, t0 = 0, off = false, row = ptRow(c);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A beaker of salt solution and a top pan balance, with a cylinder of potato"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Salt dissolved in 100 cm³ of water', fmt: (v) => `${cfx(v)} g`, min: 0, max: 5, step: 0.5, value: c, minus: 'Less salt', plus: 'More salt', onChange: (v) => { c = v; reset(); } });
    const ctl = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Soak for 30 minutes, then weigh</button>'); w.appendChild(ctl);
    const go = ctl.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Kept the same: pieces cut with one cork borer to the same length, 30 minutes in 100 cm³ of solution, at room temperature. Each piece is blotted dry before it is weighed. The change in size is drawn larger than life, so you can see it.'));
    function reset() { cancelAnimationFrame(raf); state = 'ready'; p = 0; row = ptRow(c); draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) return;
      p = clamp((now - t0) / 1600, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { state = 'done'; draw(); api.changed(); }
    }
    function soak() {
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    }
    go.addEventListener('click', () => { if (off || state === 'running') return; if (state === 'done') { reset(); return; } soak(); });
    function draw() {
      const k = clamp(p / 0.85, 0, 1), dm = (row.after - row.before) / row.before; // fraction gained, drawn larger than life
      const len = 70 * (1 + 1.5 * dm * k), th = 20 * (1 + 0.8 * dm * k);
      const inBeaker = state === 'running';
      // the beaker
      let g = `<path class="water" d="M24 66H146V170Q146 178 138 178H32Q24 178 24 170Z" style="fill:color-mix(in srgb,var(--physics) ${Math.round(8 + c * 2.4)}%,var(--paper))"/>`;
      g += `<path class="glass" d="M18 40H24V170Q24 182 36 182H134Q146 182 146 170V40H152"/>`;
      g += `<text class="num" x="85" y="58" text-anchor="middle">${cfx(c)} g salt</text>`;
      // the balance
      g += `<rect class="scale" x="190" y="150" width="128" height="34" rx="6"/><rect class="lcd" x="226" y="157" width="80" height="21" rx="3"/>`;
      g += `<rect class="scale" x="214" y="140" width="80" height="8" rx="3"/><line class="tick" x1="254" y1="148" x2="254" y2="150"/>`;
      const shown = state === 'done' ? row.after : state === 'ready' ? row.before : null;
      g += `<text class="lcdt" x="300" y="173" text-anchor="end">${shown == null ? '' : `${shown.toFixed(2)} g`}</text>`;
      const piece = (cx, cy) => `<rect class="spud" x="${f1(cx - len / 2)}" y="${f1(cy - th / 2)}" width="${f1(len)}" height="${f1(th)}" rx="${f1(th / 2)}"/>`;
      if (inBeaker) g += piece(85, 150) + `<text class="num halo" x="85" y="118" text-anchor="middle">${Math.round(30 * k)} min</text>`;
      else g += piece(254, 140 - th / 2 - 1);
      svg.innerHTML = g;
      read.innerHTML = state === 'done'
        ? `<span>Mass before</span><b>${row.before.toFixed(2)} g</b><span>Mass after</span><b>${row.after.toFixed(2)} g</b><span>Change in mass</span><b>${sgn(row.y)}%</b>`
        : `<span>Mass before</span><b>${row.before.toFixed(2)} g</b><span>Mass after</span><b>${state === 'running' ? 'soaking' : 'not weighed yet'}</b>`;
      go.textContent = state === 'done' ? 'Cut a fresh piece' : state === 'running' ? 'Soaking' : 'Soak for 30 minutes, then weigh';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? (off ? 'Ready to soak.' : 'A fresh piece, weighed. Choose the solution, then soak it.') : state === 'running' ? 'Soaking in the solution.' : Math.abs(row.y) < 2 ? 'Hardly any change: water passed in and out about equally.' : row.y > 0 ? 'The piece took in water: it is heavier, and firm.' : 'The piece lost water: it is lighter, and bends.';
    }
    draw();
    return {
      read: () => (state === 'done' ? row : null),
      at: (x) => ptRow(x),
      set(x) { if (!(x >= 0 && x <= 5)) return null; cancelAnimationFrame(raf); c = Math.round(x * 100) / 100; st.set(c); row = ptRow(c); p = 0; soak(); return row; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- mirrorrig: turn the mirror, watch the reflected ray ---------- */
  // Angles are in degrees, measured clockwise from straight up. The ray box is fixed, 20° to the left of the
  // first normal. Turning the mirror by t turns its normal by t, so i = 20 + t and the reflected ray points at 20 + 2t.
  const I0 = 20, rd = (d) => d * Math.PI / 180;
  function turnSVG(t, o = {}) {
    const i0 = o.i0 != null ? o.i0 : I0; // the ray box's angle to the first normal
    const P = [170, 184], L = 150;
    const at = (a, r) => [f1(P[0] + r * Math.sin(rd(a))), f1(P[1] - r * Math.cos(rd(a)))];
    const ln = (a, r, cls, r0 = 0) => { const [x1, y1] = at(a, r0), [x2, y2] = at(a, r); return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
    const arc = (a1, a2, r, cls) => { const [x1, y1] = at(a1, r), [x2, y2] = at(a2, r); return `<path class="${cls}" d="M${x1} ${y1}A${r} ${r} 0 0 ${a2 > a1 ? 1 : 0} ${x2} ${y2}"/>`; };
    const txt = (a, r, s, cls = 'halo', dy = 4) => { const [x, y] = at(a, r); return `<text class="${cls}" x="${x}" y="${f1(y + dy)}" text-anchor="middle">${s}</text>`; };
    const head = (a, r, out) => { const [x, y] = at(a, r), d = out ? a : a + 180; const tip = [x + 7 * Math.sin(rd(d)), y - 7 * Math.cos(rd(d))], s1 = [x + 5 * Math.sin(rd(d + 140)), y - 5 * Math.cos(rd(d + 140))], s2 = [x + 5 * Math.sin(rd(d - 140)), y - 5 * Math.cos(rd(d - 140))]; return `<path class="head" d="M${f1(tip[0])} ${f1(tip[1])}L${f1(s1[0])} ${f1(s1[1])}L${f1(s2[0])} ${f1(s2[1])}Z"/>`; };
    const out = i0 + 2 * t;
    let g = '';
    if (t > 0) { const [lx, ly] = at(270 + t / 2, 104); g += ln(90, 96, 'old') + ln(270, 96, 'old') + arc(270, 270 + t, 58, 'arc') + `<text class="num halo" x="${lx}" y="${f1(ly + 4)}" text-anchor="end">${t}°</text>`; }
    g += ln(t, 128, 'norm') + txt(t, 140, 'normal', 'halo');
    if (t > 0 && !o.angles && !o.plain) g += ln(i0, L - 14, 'ghost');
    // the mirror and the hatching on its back
    const [m1x, m1y] = at(270 + t, 96), [m2x, m2y] = at(90 + t, 96);
    for (let k = -4; k <= 4; k++) { const q = [P[0] + k * 22 * Math.sin(rd(90 + t)), P[1] - k * 22 * Math.cos(rd(90 + t))], e = [q[0] + 9 * Math.sin(rd(t + 140)), q[1] - 9 * Math.cos(rd(t + 140))]; g += `<line class="hatch" x1="${f1(q[0])}" y1="${f1(q[1])}" x2="${f1(e[0])}" y2="${f1(e[1])}"/>`; }
    g += `<line class="mir" x1="${m1x}" y1="${m1y}" x2="${m2x}" y2="${m2y}"/>`;
    if (o.mark != null) g += `<path class="tgt d" d="M${at(i0 + o.mark, 0).join(' ')}L${at(i0 + o.mark, L + 6).join(' ')}"/>` + txt(i0 + o.mark, L + 16, 'target', 'tgtt');
    g += ln(-i0, L, 'beam') + head(-i0, L * 0.5, false) + ln(out, L, 'beam') + head(out, L * 0.62, true);
    if (t > 0 && !o.angles && !o.plain) g += arc(i0, out, 84, 'arc') + txt(i0 + t, 98, `${2 * t}°`, 'num halo');
    if (o.angles) g += arc(-i0, t, 46, 'arc2') + arc(t, out, 52, 'arc2') + txt((t - i0) / 2, 66, `${i0 + t}°`, 'num halo') + txt(t + (i0 + t) / 2, 70, `${i0 + t}°`, 'num halo');
    const [sx, sy] = at(-i0, L), rot = Math.atan2(P[1] - sy, P[0] - sx) * 180 / Math.PI;
    g += `<g transform="translate(${sx} ${sy}) rotate(${f1(rot)})"><rect class="box" x="-24" y="-8" width="24" height="16" rx="3"/></g>`;
    g += `<text class="halo" x="96" y="${P[1] + 30}" text-anchor="middle">mirror</text>`;
    return g;
  }
  S.rig('mirrorrig', (host, cfg, api) => {
    const W = 340, H = 262;
    let t = cfg.t || 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A ray box shines a ray at a plane mirror that can be turned about the point where the ray meets it"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Angle the mirror is turned through', fmt: (v) => `${v}°`, min: 0, max: 30, step: 5, value: t, minus: 'Turn the mirror back', plus: 'Turn the mirror further', onChange: (v) => { t = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `The faint dashed line shows where the reflected ray was before the mirror turned. ${cfg.i0 ? `The ray box now shines at ${cfg.i0}° to the first normal, instead of 20°; it stays there while the mirror turns.` : 'Kept the same: the ray box and the direction of its ray.'} The mirror turns about the point where the ray meets it. Angles are read off a protractor to the nearest degree.`));
    function draw() {
      svg.innerHTML = turnSVG(t, { i0: cfg.i0, mark: cfg.mark });
      read.innerHTML = `<span>Mirror turned through</span><b>${t}°</b><span>Reflected ray turned through</span><b>${2 * t}°</b>`;
    }
    draw();
    return {
      read: () => ({ x: t, y: 2 * t }),
      at: (x) => ({ x, y: 2 * x }),
      set(x) { t = x; st.set(x); draw(); return { x: t, y: 2 * t }; },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.widget('turnfig', (host, cfg) => {
    host.appendChild(el('div', 'rg', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 262" role="img" aria-label="The mirror turned through ${cfg.t || 0}°, with its new normal and the angles of incidence and reflection">${turnSVG(cfg.t || 0, cfg)}</svg></div>`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- hingerig: two hinged mirrors and a candle between them ---------- */
  // Seen from above. The candle stands on the line halfway between the mirrors, 10 cm from the hinge. The images lie on a
  // circle round the hinge, one in each slice of the circle as wide as the angle, so with the angle dividing 360° exactly
  // there are 360 ÷ angle candles in all: the real one and its images. The hinge clicks into place only at those angles.
  const HG_A = [30, 36, 40, 45, 60, 72, 90, 120, 180];
  function hingeSVG(a, o = {}) {
    const H = [170, 128], r = 74, L = 118, rd2 = (d) => d * Math.PI / 180;
    const at = (deg, rr) => [f1(H[0] + rr * Math.sin(rd2(deg))), f1(H[1] - rr * Math.cos(rd2(deg)))]; // 0° is straight up
    const n = Math.round(360 / a);
    let g = `<circle class="ghost" cx="${H[0]}" cy="${H[1]}" r="${r}"/>`;
    // the slices: faint spokes between neighbouring candles
    if (o.slices) for (let k = 0; k < n; k++) { const [x, y] = at(a / 2 + k * a, r + 16); g += `<line class="sight" x1="${H[0]}" y1="${H[1]}" x2="${x}" y2="${y}"/>`; }
    const cand = (deg, real) => { const [x, y] = at(deg, r); return real ? `<circle class="wax" cx="${x}" cy="${y}" r="7"/><path class="flame" d="M${x} ${f1(+y - 15)}q4 5 0 9q-4 -4 0 -9z"/>` : `<circle class="wax" cx="${x}" cy="${y}" r="6" style="opacity:.55;stroke-dasharray:3 2"/><circle class="flame" cx="${x}" cy="${f1(+y - 9)}" r="2.6" style="opacity:.6"/>`; };
    for (let k = 1; k < n; k++) g += cand(k * a, false);
    g += cand(0, true);
    // the mirrors, silvered on the inside, with hatching on their backs
    [-a / 2, a / 2].forEach((m, j) => {
      const [x2, y2] = at(m, L);
      for (let q = 1; q <= 6; q++) { const [hx, hy] = at(m, q * L / 6.5), side = j ? 1 : -1; const [ex, ey] = [f1(+hx + 8 * Math.sin(rd2(m + side * 90 + side * 40))), f1(+hy - 8 * Math.cos(rd2(m + side * 90 + side * 40)))]; g += `<line class="hatch" x1="${hx}" y1="${hy}" x2="${ex}" y2="${ey}"/>`; }
      g += `<line class="mir" x1="${H[0]}" y1="${H[1]}" x2="${x2}" y2="${y2}"/>`;
    });
    g += `<circle class="box" cx="${H[0]}" cy="${H[1]}" r="3.5"/>`;
    if (a < 180) { const [lx, ly] = at(0, 38); g += `<path class="arc" d="M${at(-a / 2, 26).join(' ')}A26 26 0 0 1 ${at(a / 2, 26).join(' ')}"/><text class="num halo" x="${lx}" y="${f1(+ly + 4)}" text-anchor="middle">${a}°</text>`; }
    g += `<text class="halo" x="${H[0]}" y="${H[1] + 20}" text-anchor="middle">hinge</text>`;
    return g;
  }
  S.rig('hingerig', (host, cfg, api) => {
    const W = 340, H = 248;
    let k = Math.max(0, HG_A.indexOf(cfg.a || 90)), off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Two mirrors hinged together, seen from above, with a candle between them and its images round the hinge"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Angle between the mirrors', fmt: (i) => `${HG_A[i]}°`, min: 0, max: HG_A.length - 1, step: 1, value: k, minus: 'Close the mirrors', plus: 'Open the mirrors wider', onChange: (v) => { k = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'Seen from above. The candle stands halfway between the mirrors, 10 cm from the hinge. The hinge clicks into place only at angles that divide 360° exactly. The faint candles are images: look into the mirrors and you see each of them.'));
    function draw() {
      const a = HG_A[k], n = Math.round(360 / a);
      svg.innerHTML = hingeSVG(a, { slices: !!cfg.slices });
      read.innerHTML = `<span>Angle between the mirrors</span><b>${a}°</b><span>Candles you can see</span><b>${n}</b><span>of which images</span><b>${n - 1}</b>`;
    }
    draw();
    const row = (a) => ({ x: a, y: Math.round(360 / a) });
    return {
      read: () => row(HG_A[k]),
      at: (x) => row(x),
      set(x) { const j = HG_A.indexOf(x); if (j === -1) return null; k = j; st.set(j); draw(); return row(x); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.widget('hingefig', (host, cfg) => {
    host.appendChild(el('div', 'rg', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 248" role="img" aria-label="Two mirrors hinged at ${cfg.a || 60}°, seen from above, with the candle and its images round the hinge, one in each slice">${hingeSVG(cfg.a || 60, cfg)}</svg></div>`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- thermorig: a home made thermometer in a water bath ---------- */
  // 25 cm³ of alcohol grows by about one thousandth of its volume per degree; a tube 3.7 mm across turns that into 0.25 cm per degree.
  const HN = { 10: 0.4, 20: -0.3, 30: 0.2, 40: 0.4, 50: -0.4, 60: 0.3, 70: -0.4, 80: 0.2 }; // the bath drifts by a degree or so, and the level is read by eye
  const tubeH = (T) => f1(1 + 0.25 * T + (HN[T] || 0));
  S.rig('thermorig', (host, cfg, api) => {
    const W = 340, H = 272, y0 = 186, k = 8, still = S.reducedMotion();
    let T = cfg.T || 20, shown = tubeH(T), from = shown, raf = 0, t0 = 0, moving = false, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A flask of coloured alcohol with a narrow glass tube and a ruler, standing in a water bath on a hot plate, with a thermometer in the water"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Temperature of the water bath', fmt: (v) => `${v} °C`, min: 10, max: 70, step: 10, value: T, minus: 'Cooler water', plus: 'Warmer water', onChange: (v) => { T = v; go(); } });
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Kept the same: the flask, the alcohol in it (25 cm³ when cool) and the width of the tube. The bath stops at 70 °C, since this alcohol boils at about 78 °C. The heights come from how much alcohol expands, about one thousandth of its volume for each degree. Like real readings, these carry small errors: the bath drifts by a degree or so, and the level is read by eye. The glass expands too, but far less.'));
    function go() {
      cancelAnimationFrame(raf); from = shown;
      if (still) { shown = tubeH(T); moving = false; draw(); api.changed(); return; }
      moving = true; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      if (!host.isConnected) return;
      const p = clamp((now - t0) / 1400, 0, 1), e = 1 - (1 - p) ** 3;
      shown = from + (tubeH(T) - from) * e; draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { shown = tubeH(T); moving = false; draw(); api.changed(); }
    }
    function draw() {
      const ly = y0 - shown * k;
      let g = `<rect class="plate" x="52" y="250" width="176" height="12" rx="3" style="fill:color-mix(in srgb,var(--shu) ${Math.round(T / 80 * 85)}%,var(--ink2))"/>`;
      g += '<path class="water" d="M64 162H216V240Q216 248 208 248H72Q64 248 64 240Z"/>';
      g += '<circle class="alc" cx="140" cy="214" r="28"/><circle class="tube" cx="140" cy="214" r="28" style="fill:none"/>';
      g += `<rect class="tube" x="135.5" y="12" width="9" height="${y0 - 10}" rx="2"/><rect class="alc" x="137" y="${f1(ly)}" width="6" height="${f1(y0 + 4 - ly)}"/>`;
      g += `<line class="lvl" x1="145" y1="${f1(ly)}" x2="156" y2="${f1(ly)}"/>`;
      for (let c = 0; c <= 22; c++) { const y = y0 - c * k; g += `<line class="tick" x1="156" y1="${y}" x2="${c % 5 ? 161 : 166}" y2="${y}"/>`; if (c % 5 === 0) g += `<text class="num" x="170" y="${y + 4}">${c}</text>`; }
      if (cfg.mark) { const my = y0 - cfg.mark * k; g += `<line class="tgt" x1="128" y1="${f1(my)}" x2="156" y2="${f1(my)}"/><text class="tgtt" x="124" y="${f1(my + 4)}" text-anchor="end">${cfg.mark.toFixed(1)} cm</text>`; }
      g += '<path class="glass" d="M58 150H64V240Q64 248 72 248H208Q216 248 216 240V150H222"/>';
      const lev = 232 - (T / 100) * 100;
      g += `<rect class="therm" x="193" y="118" width="10" height="116" rx="5"/><circle class="therm" cx="198" cy="236" r="8"/><circle class="merc" cx="198" cy="236" r="5.5"/><rect class="merc" x="196" y="${f1(lev)}" width="4" height="${f1(236 - lev)}"/>`;
      g += `<text class="num halo" x="226" y="${f1(lev + 4)}">${T} °C</text>`;
      g += '<text class="halo" x="108" y="218" text-anchor="end">alcohol</text><text class="halo" x="70" y="176">water bath</text><text class="halo" x="190" y="30">cm</text>';
      svg.innerHTML = g;
      read.innerHTML = `<span>Temperature of the bath</span><b>${T} °C</b><span>Height of the liquid</span><b>${moving ? (tubeH(T) > from ? 'rising' : 'falling') : `${tubeH(T).toFixed(1)} cm`}</b>`;
      note.textContent = moving ? 'The alcohol is reaching the temperature of the water. Wait for the level to stop.' : off ? 'The level has stopped moving.' : 'The level has stopped moving. Record it, or change the temperature.';
    }
    draw();
    return {
      read: () => (moving ? null : { x: T, y: tubeH(T) }),
      at: (x) => ({ x, y: tubeH(x) }),
      set(x) { T = x; st.set(x); go(); return { x: T, y: tubeH(T) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.tubeH = tubeH;

  /* ---------- vennrig: two numbers, their primes, the HCF and the LCM ---------- */
  function vennOf(a, b) {
    const pf = S.num.primeFactors, A = pf(a), B = pf(b).slice(), mid = [], left = [];
    A.forEach((p) => { const j = B.indexOf(p); if (j === -1) left.push(p); else { mid.push(p); B.splice(j, 1); } });
    const prod = (l) => l.reduce((x, y) => x * y, 1);
    return { A: pf(a), Bf: pf(b), left, mid, right: B, hcf: prod(mid), lcm: prod(left) * prod(mid) * prod(B) };
  }
  const pairRow = (p, q) => { const a = Math.min(p, q), b = Math.max(p, q), v = vennOf(a, b); return { key: `${a}&${b}`, list: `${a} and ${b}`, a, b, hcf: v.hcf, lcm: v.lcm, x: a * b, y: v.hcf * v.lcm }; };
  S.rig('vennrig', (host, cfg, api) => {
    let a = cfg.a || 12, b = cfg.b === null ? null : cfg.b || 18, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const two = el('div', 'rg-two'); w.appendChild(two);
    const ca = el('div'), cb = el('div'); two.appendChild(ca); two.appendChild(cb);
    const sa = stepper(ca, { label: 'First number', fmt: (v) => String(v), min: 2, max: 24, step: 1, big: 4, value: a, minus: 'First number smaller', plus: 'First number bigger', onChange: (v) => { a = v; draw(); api.changed(); } });
    const sb = stepper(cb, { label: 'Second number', fmt: (v) => String(v), min: 2, max: 24, step: 1, big: 4, value: b == null ? '?' : b, minus: 'Second number smaller', plus: 'Second number bigger', onChange: (v) => { b = v; draw(); api.changed(); } });
    const venn = el('div', 'rg-venn'); w.appendChild(venn);
    w.appendChild(el('div', 'rg-small', 'Shared primes sit in the overlap. HCF: multiply the overlap. LCM: multiply everything in the picture once.'));
    const x = (l) => l.join(' × ');
    function draw() {
      if (b == null) { // only the first number is known: its primes wait in its own circle
        const A = S.num.primeFactors(a), chip = (q) => `<span class="pr-chip">${q}</span>`;
        venn.innerHTML = `<div class="pr-heads"><span><b>${a}</b>${x(A)}</span><span></span><span><b>?</b></span></div><div class="pr-venn" role="img" aria-label="Venn diagram with the primes of ${a} and an unknown second number"><div class="pr-zone l">${A.map(chip).join('')}</div><div class="pr-zone mid"></div><div class="pr-zone r"></div></div><div class="nw-line">HCF = ?<br>LCM = ?</div>`;
        return;
      }
      const v = vennOf(a, b), chip = (p) => `<span class="pr-chip">${p}</span>`;
      venn.innerHTML = `<div class="pr-heads"><span><b>${a}</b>${x(v.A)}</span><span></span><span><b>${b}</b>${x(v.Bf)}</span></div>
        <div class="pr-venn" role="img" aria-label="Venn diagram. Only in ${a}: ${x(v.left) || 'nothing'}. In both: ${x(v.mid) || 'nothing'}. Only in ${b}: ${x(v.right) || 'nothing'}."><div class="pr-zone l">${v.left.map(chip).join('')}</div><div class="pr-zone mid">${v.mid.map(chip).join('')}</div><div class="pr-zone r">${v.right.map(chip).join('')}</div></div>
        <div class="nw-line">HCF = ${v.mid.length ? `${x(v.mid)}${v.mid.length > 1 ? ` = ${v.hcf}` : ''}` : '1, as they share no prime'}<br>LCM = ${x([...v.left, ...v.mid, ...v.right])}${v.left.length + v.mid.length + v.right.length > 1 ? ` = ${v.lcm}` : ''}</div>`;
    }
    draw();
    return {
      read: () => (b == null ? null : pairRow(a, b)),
      at: (p) => pairRow(p[0], p[1]),
      set(v) { if (!Number.isInteger(v) || v < 1) return null; b = v; sb.set(v); draw(); return Object.assign(pairRow(a, b), { other: v }); },
      lock(on) { off = on; sa.lock(on); sb.lock(on); },
    };
  });
  S.vennOf = vennOf;

  /* ---------- scoperig: how long is a cell? ---------- */
  // The view widths are those of the scope widget in cells.js. A cell's length is the width of the view divided by
  // the number of cells along a line across it. He counts; a count more than about a half (or 8%) out is sent back.
  const SC_M = [40, 100, 400], SC_W = { 40: 4.5, 100: 1.8, 400: 0.45 };
  const SC_S = { onion: { name: 'Onion', long: 'Onion skin', L: 320, Wd: 64 }, leaf: { name: 'Leaf', long: 'Water plant leaf', L: 96, Wd: 40 } };
  const scTrue = (id, m) => SC_W[m] * 1000 / SC_S[id].L;
  const scRow = (id, m, n) => ({ key: `${id}@${m}`, list: `${SC_S[id].name} ×${m}`, magl: `×${m}`, w: SC_W[m], x: (id === 'onion' ? 0 : 1000) + m, y: n });
  const half = (v) => (v === 0 ? '0' : `${Math.floor(v) || ''}${v % 1 ? '½' : ''}`);
  let scN = 0;
  S.rig('scoperig', (host, cfg, api) => {
    let id = cfg.specimen || 'onion', mi = 0, n = 0, off = false;
    const cid = 'rgsc' + (++scN);
    const w = el('div', 'rg'); host.appendChild(w);
    const seg = el('div', 'seg', '<button type="button" data-spec="onion">Onion skin</button><button type="button" data-spec="leaf">Water plant leaf</button>');
    seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Which slide'); w.appendChild(seg);
    const stage = el('div', 'rg-stage', `<svg class="cl-scope rg-scope" viewBox="0 0 220 220" role="img" style="display:block;margin:0 auto"><defs><clipPath id="${cid}"><circle cx="110" cy="110" r="100"/></clipPath></defs><g></g></svg>`);
    w.appendChild(stage);
    const svg = stage.querySelector('svg'), g = svg.querySelector('g');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    let sn = null;
    const sm = stepper(w, { label: 'Magnification', fmt: (v) => `×${SC_M[v]}`, min: 0, max: 2, step: 1, value: 0, minus: 'Lower magnification', plus: 'Higher magnification', onChange: (v) => { mi = v; n = 0; if (sn) sn.set(0); draw(); api.changed(); } });
    sn = stepper(w, { label: 'Cells in the marked row', fmt: half, min: 0, max: 60, step: 0.5, big: 5, value: 0, minus: 'Count half a cell less', plus: 'Count half a cell more', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'Count along the shaded row between the two red marks: the whole cells first, then the parts of cells at its two ends, where two halves make one. The width of each view was measured beforehand with a clear ruler on the stage.'));
    seg.addEventListener('click', (ev) => { const b = ev.target.closest('[data-spec]'); if (!b || off || b.dataset.spec === id) return; id = b.dataset.spec; n = 0; sn.set(0); draw(); api.changed(); });
    function draw() {
      const m = SC_M[mi], sp = SC_S[id], u = 200 / (SC_W[m] * 1000), hh = sp.Wd * u, my = 110 + hh / 2, k = Math.max(3.5, Math.min(6, hh / 2 + 2));
      g.innerHTML = `<circle class="cl-field" cx="110" cy="110" r="100"/><g clip-path="url(#${cid})">${S.scope.view(id, m)}<rect class="rg-band" x="8" y="110" width="204" height="${f1(hh)}"/></g><circle class="cl-rim" cx="110" cy="110" r="101.5"/><path class="rg-mark" d="M0 ${f1(my - k)}L7 ${f1(my)}L0 ${f1(my + k)}z M220 ${f1(my - k)}L213 ${f1(my)}L220 ${f1(my + k)}z"/>`;
      seg.querySelectorAll('[data-spec]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.spec === id)); b.disabled = off; });
      svg.setAttribute('aria-label', `${sp.long} magnified ${m} times, with one row of cells across the middle shaded between two red marks`);
      read.innerHTML = `<span>Width of the view</span><b>${SC_W[m]} mm</b><span>Cells you counted</span><b>${n ? half(n) : 'none yet'}</b>`;
      note.textContent = id === 'leaf' && m === 40 ? 'At ×40 the leaf cells are too small to count one by one. Raise the magnification.' : n ? 'Record your count, or count again.' : 'Count the cells in the shaded row, between the red marks.';
    }
    draw();
    return {
      read() {
        if (!n) return null;
        const m = SC_M[mi], r = scRow(id, m, n), t = scTrue(id, m);
        if (id === 'leaf' && m === 40) r.bad = 'At ×40 the leaf cells are too small to count one by one. Raise the magnification first.';
        else if (Math.abs(n - t) > Math.max(0.6, 0.08 * t)) r.bad = `That is ${n > t ? 'more' : 'fewer'} cells than lie in the row. Count again: whole cells first, then the parts at the two ends.`;
        return r;
      },
      at: (p) => scRow(p[0], p[1], Math.round(scTrue(p[0], p[1]) * 2) / 2),
      lock(on) { off = on; sm.lock(on); sn.lock(on); draw(); },
    };
  });
  S.scTrue = scTrue;

  /* ---------- coolrig: why does the wax stop cooling? ---------- */
  // Stearic acid, heated to 85 °C in a water bath, is lifted out to cool in the air of the room (30 °C). It freezes at
  // 69 °C: the temperature holds there while it turns solid (from 2 to 7 minutes), then falls again. Time only runs
  // forward: he waits a minute, reads, records. A minute missed is a minute missed, as in a real lab.
  const CL_K1 = Math.log(55 / 39) / 2, CL_FP = 69, CL_A = 2, CL_B = 7, CL_END = 10;
  const clModel = (t) => (t <= CL_A ? 30 + 55 * Math.exp(-CL_K1 * t) : t <= CL_B ? CL_FP : 30 + 39 * Math.exp(-0.2 * (t - CL_B)));
  const CL_N = [0, 0.2, -0.2, 0.1, -0.1, 0.2, 0, -0.2, 0.3, -0.2, 0.1]; // read by eye to the nearest 0.1 °C
  const clRead = (t) => f1(clModel(t) + (CL_N[t] || 0));
  // In a beaker of cold water at 20 °C the tube loses energy about three times as fast: the solid that forms at the wall
  // insulates the liquid inside, so not ten times. It reaches 69 °C within the first minute, freezes from 1 to 3 minutes,
  // then cools quickly towards 20 °C. The freezing point does not move.
  const CW_K1 = Math.log(65 / 49), CW_A = 1, CW_B = 3;
  const cwModel = (t) => (t <= CW_A ? 20 + 65 * Math.exp(-CW_K1 * t) : t <= CW_B ? CL_FP : 20 + 49 * Math.exp(-0.45 * (t - CW_B)));
  const CW_N = [0, -0.2, 0.1, -0.1, 0.2, -0.2, 0.1, 0.2, -0.1, 0.1, -0.2];
  const cwRead = (t) => f1(cwModel(t) + (CW_N[t] || 0));
  const COOL = {
    air: { model: clModel, read: clRead, A: CL_A, B: CL_B, aria: 'cooling in a beaker of air', small: 'The tube was heated in a water bath to 85 °C, then lifted out to cool in the air of the room, at 30 °C.' },
    water: { model: cwModel, read: cwRead, A: CW_A, B: CW_B, aria: 'cooling in a beaker of cold water', small: 'The tube was heated in a water bath to 85 °C, then put straight into a beaker of cold water, at 20 °C. Everything else is as before: the same tube, the same amount of stearic acid, the same thermometer.' },
  };
  S.rig('coolrig', (host, cfg, api) => {
    const W = 340, H = 262, still = S.reducedMotion();
    const P = COOL[cfg.bath] || COOL.air, wet = cfg.bath === 'water';
    let t = 0, shown = 0, moving = false, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A boiling tube of stearic acid with a thermometer in it, ${P.aria}, beside a stopwatch"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait one minute</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `${P.small} The thermometer is read by eye to the nearest 0.1 °C, so like real readings these wobble by a few tenths of a degree.`));
    go.addEventListener('click', () => {
      if (off || moving || t >= CL_END) return;
      t += 1;
      if (still) { shown = t; draw(); api.changed(); return; }
      moving = true; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; shown = 0; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const p = clamp((now - t0) / 900, 0, 1);
      shown = t - 1 + p; draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { shown = t; moving = false; draw(); api.changed(); }
    }
    function draw() {
      const T = moving ? P.model(shown) : P.read(t);
      const f = clamp((shown - P.A) / (P.B - P.A), 0, 1); // fraction that is solid
      const tx = 96, tw = 34, top = 34, wt = 118, bot = 232, cx = tx + tw / 2;
      let g = wet ? '<path class="water" d="M60 140H166V236Q166 246 156 246H70Q60 246 60 236Z"/>' : '';
      g += '<path class="glass" d="M52 108H60V236Q60 246 70 246H156Q166 246 166 236V108H174"/>';
      g += `<path class="tube" d="M${tx} ${top}V${bot - tw / 2}A${tw / 2} ${tw / 2} 0 0 0 ${tx + tw} ${bot - tw / 2}V${top}"/>`;
      // the stearic acid: liquid, then solid growing in from the wall, then solid throughout
      const inner = `M${tx + 2} ${wt}V${bot - tw / 2}A${tw / 2 - 2} ${tw / 2 - 2} 0 0 0 ${tx + tw - 2} ${bot - tw / 2}V${wt}Z`;
      g += `<path class="${f >= 1 ? 'wsol' : 'wliq'}" d="${inner}"/>`;
      if (f > 0 && f < 1) {
        const d = (tw / 2 - 2) * f;
        g += `<path class="wsol" d="M${tx + 2} ${wt}V${bot - tw / 2}A${tw / 2 - 2} ${tw / 2 - 2} 0 0 0 ${tx + tw - 2} ${bot - tw / 2}V${wt}H${f1(tx + tw - 2 - d)}V${f1(bot - tw / 2)}A${f1(tw / 2 - 2 - d)} ${f1(tw / 2 - 2 - d)} 0 0 1 ${f1(tx + 2 + d)} ${f1(bot - tw / 2)}V${wt}Z"/>`;
      }
      if (f > 0) for (let k = 0; k < 9; k++) { const y = wt + 8 + k * 11, l = Math.min(4 + 10 * f, 12); g += `<line class="xtal" x1="${tx + 3}" y1="${y}" x2="${f1(tx + 3 + l * 0.8)}" y2="${y - 3}"/><line class="xtal" x1="${tx + tw - 3}" y1="${y + 5}" x2="${f1(tx + tw - 3 - l * 0.8)}" y2="${y + 2}"/>`; }
      // the thermometer: 20 °C at the bulb top to 100 °C near the top of the stem
      const yv = (v) => 196 - (v - 20) * 1.9;
      g += `<rect class="therm" x="${cx - 4}" y="10" width="8" height="196" rx="4"/><circle class="therm" cx="${cx}" cy="210" r="7"/><circle class="merc" cx="${cx}" cy="210" r="4.6"/><rect class="merc" x="${cx - 1.6}" y="${f1(yv(T))}" width="3.2" height="${f1(212 - yv(T))}"/>`;
      g += `<text class="num halo" x="${tx + tw + 8}" y="${f1(yv(T) + 4)}">${T.toFixed(1)} °C</text>`;
      g += `<text class="halo" x="50" y="${wt + 34}" text-anchor="end">stearic</text><text class="halo" x="50" y="${wt + 50}" text-anchor="end">acid</text>`;
      // the stopwatch: one turn is 10 minutes
      const sx = 268, sy = 76, r = 40, a = (shown / 10) * 2 * Math.PI;
      g += `<rect class="tube" x="${sx - 6}" y="${sy - r - 12}" width="12" height="9" rx="2"/><circle class="face" cx="${sx}" cy="${sy}" r="${r}"/>`;
      if (shown > 0) g += shown >= 10 ? `<circle class="sweep" cx="${sx}" cy="${sy}" r="${r - 4}"/>` : `<path class="sweep" d="M${sx} ${sy}V${sy - r + 4}A${r - 4} ${r - 4} 0 ${a > Math.PI ? 1 : 0} 1 ${f1(sx + (r - 4) * Math.sin(a))} ${f1(sy - (r - 4) * Math.cos(a))}Z"/>`;
      for (let k = 0; k < 10; k++) { const b = k / 10 * 2 * Math.PI; g += `<line class="tick" x1="${f1(sx + (r - 7) * Math.sin(b))}" y1="${f1(sy - (r - 7) * Math.cos(b))}" x2="${f1(sx + (r - 2) * Math.sin(b))}" y2="${f1(sy - (r - 2) * Math.cos(b))}"/>`; }
      g += `<line class="hand" x1="${sx}" y1="${sy}" x2="${f1(sx + (r - 9) * Math.sin(a))}" y2="${f1(sy - (r - 9) * Math.cos(a))}"/><circle cx="${sx}" cy="${sy}" r="2.6" style="fill:var(--ink)"/>`;
      g += `<text class="num" x="${sx}" y="${sy + r + 20}" text-anchor="middle">${moving ? '…' : `${t} min`}</text>`;
      svg.innerHTML = g;
      read.innerHTML = `<span>Time</span><b>${moving ? 'running' : `${t} min`}</b><span>Temperature</span><b>${moving ? 'falling' : `${T.toFixed(1)} °C`}</b>`;
      note.textContent = moving ? 'Watch the tube as the minute passes.'
        : t === 0 ? 'The stearic acid is a clear liquid, just lifted out of the hot water.'
          : shown < P.A ? 'The stearic acid is still a clear liquid.'
            : f < 1 ? (t === P.A ? 'White solid has just appeared at the wall of the tube.' : 'White solid is growing in from the wall of the tube. The middle is still liquid.')
              : t === P.B ? 'The last of the liquid in the middle has just turned solid.' : 'The stearic acid is solid all the way through.';
      go.disabled = off || moving || t >= CL_END;
      go.textContent = t >= CL_END ? 'Ten minutes are up' : 'Wait one minute';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: P.read(t) }),
      at: (x) => ({ x, y: P.read(x) }),
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.clModel = clModel; S.cwModel = cwModel;

  /* ---------- foldrig: fold a sheet of paper in half, again and again ---------- */
  // A sheet of A4 (210 mm by 297 mm, 0.1 mm thick). Each fold halves the longer side and doubles the layers.
  // Seven folds is about the most a sheet of A4 takes by hand, so the rig stops there.
  const FD_MAX = 7;
  // With cut: 3, each step cuts the stack into three equal pieces across its longer side and piles them up instead;
  // after four cuts the pieces are about 23 mm by 33 mm, too small to cut neatly again.
  const fdDims = (n, B = 2) => { let a = 297, b = 210; for (let k = 0; k < n; k++) { a /= B; if (a < b) [a, b] = [b, a]; } return [b, a]; }; // [width, height] as drawn
  const fdRow = (n, B = 2) => ({ x: n, y: B ** n, th: f1(0.1 * B ** n) });
  S.rig('foldrig', (host, cfg, api) => {
    const W = 340, H = 236, still = S.reducedMotion();
    const B = cfg.cut === 3 ? 3 : 2, MAX = B === 3 ? 4 : FD_MAX, cut = B === 3;
    const dims = (k) => fdDims(k, B), rowAt = (k) => fdRow(k, B);
    let n = 0, off = false, moving = false, raf = 0, t0 = 0, pf = 1;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="A sheet of paper seen from above, and the ${cut ? 'stack of cut pieces' : 'folded stack'} seen from the side"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', `<button class="btn" type="button" data-go>${cut ? 'Cut into three and stack' : 'Fold it in half'}</button><button class="btn quiet small" type="button" data-again>${cut ? 'Start again' : 'Unfold'}</button>`); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', cut ? 'A sheet of A4 paper: 210 mm by 297 mm, about 0.1 mm thick. Each step cuts the stack into three equal pieces across its longer side and piles them up. After four cuts the pieces are about 23 mm by 33 mm, too small to cut neatly again.' : 'A sheet of A4 paper: 210 mm by 297 mm, about 0.1 mm thick. By hand, it will fold in half about seven times.'));
    go.addEventListener('click', () => {
      if (off || moving || n >= MAX) return;
      n += 1;
      if (still) { pf = 1; draw(); api.changed(); return; }
      moving = true; pf = 0; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; n = 0; pf = 1; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      pf = clamp((now - t0) / 650, 0, 1); draw();
      if (pf < 1) raf = requestAnimationFrame(frame); else { moving = false; draw(); api.changed(); }
    }
    function draw() {
      const k = 0.5, ox = 20, oy = 34; // top view: 0.5 units to 1 mm
      let g = `<text x="${ox}" y="20">seen from above</text><text x="196" y="20">seen from the side</text>`;
      g += `<rect class="ghost" x="${ox}" y="${oy}" width="${210 * k}" height="${f1(297 * k)}"/>`;
      const [cw, ch] = dims(n), [pw, ph] = dims(Math.max(0, n - 1));
      if (moving && cut) { // the stack is cut into three across its longer side, and the pieces slide apart, then pile up
        const e = Math.sin(Math.PI * pf), third = ph * k / 3;
        for (let j = 0; j < 3; j++) g += `<rect class="sheet" x="${f1(ox + e * 10 * (j - 1))}" y="${f1(oy + j * third + e * 6 * j)}" width="${f1(pw * k)}" height="${f1(third)}"/>`;
      } else if (moving) { // the top half folds down over the crease onto the bottom half
        const e = 1 - (1 - pf) ** 2, half = ph * k / 2, yc = oy + half;
        g += `<rect class="sheet" x="${ox}" y="${f1(yc)}" width="${f1(pw * k)}" height="${f1(half)}"/>`;
        g += e < 0.5 ? `<rect class="sheet" x="${ox}" y="${f1(yc - half * (1 - 2 * e))}" width="${f1(pw * k)}" height="${f1(half * (1 - 2 * e))}"/>`
          : `<rect class="sheet" x="${ox}" y="${f1(yc)}" width="${f1(pw * k)}" height="${f1(half * (2 * e - 1))}" style="fill:color-mix(in srgb,var(--ink) 7%,var(--paper))"/>`;
      } else {
        g += `<rect class="sheet" x="${ox}" y="${oy}" width="${f1(cw * k)}" height="${f1(ch * k)}"/>`;
        if (n < MAX) for (let j = 1; j < B; j++) g += `<line class="crease" x1="${ox}" y1="${f1(oy + ch * k * j / B)}" x2="${f1(ox + cw * k)}" y2="${f1(oy + ch * k * j / B)}"/>`;
      }
      g += `<text class="num" x="${f1(ox + 210 * k / 2)}" y="${f1(oy + 297 * k + 18)}" text-anchor="middle">${moving ? '' : `${f1(cw)} mm by ${f1(ch)} mm`}</text>`;
      // side view: 1.2 units per layer, sitting on a bench
      const L = B ** n, bx = 192, by = 210, sw = Math.max(16, f1(Math.max(cw, ch) * 0.28));
      g += `<line class="bench" x1="186" y1="${by}" x2="332" y2="${by}"/>`;
      const hh = f1(L * 1.2);
      if (L <= 16) for (let j = 0; j < L; j++) { const y = f1(by - 1.2 * j - 0.6); g += `<line class="lay" x1="${bx}" y1="${y}" x2="${f1(bx + sw)}" y2="${y}"/>`; }
      else g += `<rect class="blk" x="${bx}" y="${f1(by - hh)}" width="${sw}" height="${hh}"/>`;
      if (hh >= 16) g += `<line class="dim" x1="${f1(bx + sw + 8)}" y1="${by}" x2="${f1(bx + sw + 8)}" y2="${f1(by - hh)}"/>`;
      g += hh < 16 ? `<text class="num halo" x="${f1(bx + sw / 2)}" y="${f1(by - hh - 8)}" text-anchor="middle">${f1(0.1 * L)} mm</text>` : `<text class="num halo" x="${f1(bx + sw + 14)}" y="${f1(by - hh / 2 + 4)}">${f1(0.1 * L)} mm</text>`;
      svg.innerHTML = g;
      read.innerHTML = `<span>${cut ? 'Cuts' : 'Folds'}</span><b>${n}</b><span>Layers</span><b>${moving ? (cut ? 'cutting' : 'folding') : L}</b><span>Thickness</span><b>${moving ? '' : `${f1(0.1 * L)} mm`}</b>`;
      note.textContent = moving ? (cut ? 'Cutting and stacking…' : 'Folding…') : n === 0 ? 'One flat sheet: one layer.'
        : n >= MAX ? (cut ? 'Four cuts: the pieces are too small to cut neatly again.' : 'Seven folds: the stack is a small, thick block, and it will not bend again.')
          : cut ? 'Record the cuts and the layers, then cut again.' : 'Record the folds and the layers, then fold again.';
      go.disabled = off || moving || n >= MAX;
      go.textContent = n >= MAX ? (cut ? 'Too small to cut again' : 'It will not fold again') : cut ? 'Cut into three and stack' : 'Fold it in half';
      again.disabled = off || moving || n === 0;
    }
    draw();
    return {
      read: () => (moving ? null : rowAt(n)),
      at: (x) => rowAt(x),
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- paxrig: the candle behind the glass ---------- */
  // Seen from above: a sheet of glass, a lit candle in front of it and an unlit candle behind it, and an eye that can
  // look from the left or the right. Below, what that eye sees: the image of the flame and the unlit candle. They sit
  // together, from both sides, only when the unlit candle stands where the image is (no parallax).
  let pxN = 0;
  S.rig('paxrig', (host, cfg, api) => {
    const W = 340, H = 284, gy = 100, k = 3, cx = 170, eyeY = 180, K = 600;
    let u = cfg.u || 10, v = cfg.v || 4, side = -1, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const cid = 'rgpx' + (++pxN);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Seen from above: a sheet of glass with a lit candle in front of it and an unlit candle behind it. Below: what the eye sees through the glass."><defs><clipPath id="${cid}"><rect x="20" y="206" width="300" height="74" rx="6"/></clipPath></defs><g></g></svg></div>`;
    const svg = w.querySelector('svg'), g0 = svg.querySelector('g');
    const seg = el('div', 'seg', '<button type="button" data-eye="-1">Look from the left</button><button type="button" data-eye="1">Look from the right</button>');
    seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Where you look from'); w.appendChild(seg);
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const su = stepper(w, { label: 'Lit candle, in front of the glass', fmt: (x) => `${x} cm`, min: 4, max: 20, step: 2, value: u, minus: 'Move the lit candle closer to the glass', plus: 'Move the lit candle further from the glass', onChange: (x) => { u = x; draw(); api.changed(); } });
    const sv = stepper(w, { label: 'Unlit candle, behind the glass', fmt: (x) => `${x} cm`, min: 0, max: 30, step: 0.5, big: 5, value: v, minus: 'Move the unlit candle closer to the glass', plus: 'Move the unlit candle further behind the glass', onChange: (x) => { v = x; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'Distances are measured from the glass with a ruler, to the nearest 0.5 cm. The glass reflects some light and lets some through, so you see the image of the flame and the unlit candle at the same time.'));
    seg.addEventListener('click', (ev) => { const b = ev.target.closest('[data-eye]'); if (!b || off) return; side = +b.dataset.eye; draw(); });
    const ang = (ex, ty) => Math.atan2(cx - ex, eyeY - ty);
    function candle(x, y, lit, faint) {
      return `<g${faint ? ' style="opacity:.4"' : ''}><circle class="wax" cx="${f1(x)}" cy="${f1(y)}" r="5.5"/>${lit ? `<circle class="flame" cx="${f1(x)}" cy="${f1(y)}" r="2.6"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.2" style="fill:var(--ink2)"/>`}</g>`;
    }
    function draw() {
      const ex = cx + side * 74, yo = gy + u * k, ys = gy - v * k, yi = gy - u * k;
      let g = `<text x="20" y="16">seen from above</text>`;
      g += `<rect class="pane" x="40" y="${gy - 2}" width="260" height="4" rx="1"/><text class="halo" x="300" y="${gy - 8}" text-anchor="end">glass</text>`;
      g += `<line class="sight" x1="${ex}" y1="${eyeY}" x2="${cx}" y2="${f1(ys)}"/>`;
      g += candle(cx, yo, true) + `<text class="halo" x="${cx + 10}" y="${f1(yo + 4)}">lit candle</text>`;
      g += candle(cx, ys, false) + `<text class="halo" x="${cx + 10}" y="${f1(ys + 4)}">unlit candle</text>`;
      [-1, 1].forEach((sd) => { const x = cx + sd * 74; g += `<path class="eye${sd === side ? ' on' : ''}" d="M${x - 10} ${eyeY}Q${x} ${eyeY - 8} ${x + 10} ${eyeY}Q${x} ${eyeY + 8} ${x - 10} ${eyeY}Z"/><circle cx="${x}" cy="${eyeY}" r="2.6" style="fill:var(--ink)${sd === side ? '' : ';opacity:.35'}"/>`; });
      // what this eye sees: the image of the lit candle (as far behind the glass as the candle is in front) and the unlit candle
      const a0 = ang(ex, gy), pi = clamp(cx + K * (ang(ex, yi) - a0), 30, 310), ps = clamp(cx + K * (ang(ex, ys) - a0), 30, 310);
      g += `<rect class="view" x="20" y="206" width="300" height="74" rx="6"/><text x="20" y="200">what you see through the glass</text>`;
      g += `<g clip-path="url(#${cid})"><rect class="wax" x="${f1(ps - 5)}" y="238" width="10" height="44"/><line x1="${f1(ps)}" y1="238" x2="${f1(ps)}" y2="232" style="stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<g style="opacity:.42"><rect class="wax" x="${f1(pi - 5)}" y="238" width="10" height="44"/></g><path class="flame" d="M${f1(pi)} 213Q${f1(pi + 6)} 223 ${f1(pi)} 232Q${f1(pi - 6)} 223 ${f1(pi)} 213Z"/></g>`;
      g0.innerHTML = g;
      seg.querySelectorAll('[data-eye]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.eye === side)); b.disabled = off; });
      read.innerHTML = `<span>Lit candle in front</span><b>${u} cm</b><span>Unlit candle behind</span><b>${v} cm</b>`;
      const d = Math.abs(v - u);
      note.textContent = d < 0.01 ? 'The flame sits on the unlit candle, from either side: no parallax. The unlit candle seems to burn.'
        : d <= 0.5 ? 'Almost together: only a very slight shift between the two sides. Record it, or try half a centimetre either way.'
          : 'The flame and the unlit candle are apart. Look from the other side and watch which way they shift.';
    }
    draw();
    return {
      read() {
        if (!v) return null;
        const r = { x: u, y: v };
        if (Math.abs(v - u) > 0.5) r.bad = 'There is still parallax: look from the other side and the flame and the unlit candle move apart. Move the unlit candle until they stay together.';
        return r;
      },
      at: (x) => ({ x, y: x }),
      lock(on) { off = on; su.lock(on); sv.lock(on); draw(); },
    };
  });

  /* ---------- measrig: are all cells the same length? ---------- */
  // Onion skin at ×400: the view is 0.45 mm across. An eyepiece scale, 0 to 0.40 mm in steps of 0.01 mm, lies along the
  // middle row, and the cell he is measuring is shaded with its left end on 0. He reads its right end to the nearest
  // 0.01 mm; a reading more than 0.01 mm out is sent back. Cell 6 is unusually short: a real sample has odd ones.
  const MS_L = [0.32, 0.36, 0.30, 0.31, 0.34, 0.15, 0.40, 0.30, 0.34, 0.38, 0.29, 0.31]; // the first ten average 0.32 mm
  const msTrue = (i) => MS_L[(i - 1) % MS_L.length];
  let msN = 0;
  S.rig('measrig', (host, cfg, api) => {
    const u = 200 / 450, x0 = 21, Wd = 64 * u, cid = 'rgms' + (++msN);
    let i = 1, rd = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="cl-scope rg-scope" viewBox="0 0 220 220" role="img" style="display:block;margin:0 auto"><defs><clipPath id="${cid}"><circle cx="110" cy="110" r="100"/></clipPath></defs><g></g></svg>`);
    w.appendChild(stage);
    const svg = stage.querySelector('svg'), g0 = svg.querySelector('g');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    let sr = null;
    const sc = stepper(w, { label: 'Which cell', fmt: (v) => `cell ${v}`, min: 1, max: MS_L.length, step: 1, value: 1, minus: 'The cell before', plus: 'The next cell', onChange: (v) => { i = v; rd = 0; if (sr) sr.set(0); draw(); api.changed(); } });
    sr = stepper(w, { label: 'Your reading of its length', fmt: (v) => `${(v / 100).toFixed(2)} mm`, min: 0, max: 45, step: 1, big: 10, bigLabel: '0.1', value: 0, minus: 'Read 0.01 mm less', plus: 'Read 0.01 mm more', onChange: (v) => { rd = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'The scale is marked in millimetres, and the shaded cell starts at 0. Read the scale where the cell ends: the small divisions are 0.01 mm apart; the scale was checked beforehand against a slide ruled in 0.01 mm.'));
    const hs = (a, b) => { const t = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return t - Math.floor(t); };
    function rowCells(r, startX, list) { // cells of one row laid end to end from startX, both ways
      let h = '';
      const y = 110 - Wd + r * Wd; // the measured row sits just above the middle, so its scale lies across the widest part of the view
      let x = startX;
      for (let k = 0; x < 215; k++) { const L = list(k) * 1000 * u; h += cellRect(x, y, L); x += L; }
      x = startX;
      for (let k = -1; x > 5; k--) { const L = list(k) * 1000 * u; x -= L; h += cellRect(x, y, L); }
      return h;
    }
    const cellRect = (x, y, L) => `<rect class="cl-sc-cyto" x="${f1(x)}" y="${f1(y)}" width="${f1(L)}" height="${f1(Wd)}" rx="3" stroke-width="1.6"/><rect class="cl-sc-vac" x="${f1(x + 3.5)}" y="${f1(y + 3.5)}" width="${f1(Math.max(1, L - 7))}" height="${f1(Wd - 7)}" rx="2.5"/><circle class="cl-sc-nuc" cx="${f1(x + L * 0.3)}" cy="${f1(y + Wd * 0.3)}" r="3.4"/>`;
    function draw() {
      const L = msTrue(i);
      let h = `<circle class="cl-field" cx="110" cy="110" r="100"/><g clip-path="url(#${cid})">`;
      for (let r = -4; r <= 4; r++) {
        if (r === 0) h += rowCells(0, x0, (k) => msTrue(((i - 1 + k) % MS_L.length + MS_L.length) % MS_L.length + 1));
        else h += rowCells(r, x0 - hs(r, i) * 140, (k) => MS_L[((k + r * 5) % MS_L.length + MS_L.length) % MS_L.length]);
      }
      const yr = 110 - Wd;
      h += `<rect class="rg-band" x="${x0}" y="${f1(yr)}" width="${f1(L * 1000 * u)}" height="${f1(Wd)}"/>`;
      // the eyepiece scale, along the lower edge of the middle row
      const ys = yr + Wd + 1;
      h += `<rect class="gscale" x="${x0 - 6}" y="${f1(ys)}" width="${f1(400 * u + 14)}" height="15" rx="2"/>`;
      for (let d = 0; d <= 40; d++) { const x = x0 + d * 10 * u, len = d % 10 === 0 ? 6 : d % 5 === 0 ? 4 : 2.4; h += `<line class="gtick" x1="${f1(x)}" y1="${f1(ys)}" x2="${f1(x)}" y2="${f1(ys + len)}"/>`; if (d % 10 === 0) h += `<text class="gnum" x="${f1(x)}" y="${f1(ys + 13.5)}" text-anchor="middle">${d ? (d / 100).toFixed(1) : '0'}</text>`; }
      h += `</g><circle class="cl-rim" cx="110" cy="110" r="101.5"/>`;
      g0.innerHTML = h;
      svg.setAttribute('aria-label', `Onion skin magnified 400 times. Cell ${i} is shaded, with its left end on 0 of an eyepiece scale in millimetres.`);
      read.innerHTML = `<span>Cell</span><b>${i}</b><span>Your reading</span><b>${rd ? `${(rd / 100).toFixed(2)} mm` : 'none yet'}</b>`;
      note.textContent = rd ? 'Record your reading, or read the scale again.' : 'Read the scale where the shaded cell ends.';
    }
    draw();
    return {
      read() {
        if (!rd) return null;
        const r = { key: `c${i}`, list: `cell ${i}`, x: i, y: rd / 100 };
        if (Math.abs(rd - Math.round(msTrue(i) * 100)) > 1) r.bad = `Read the scale again for cell ${i}: find where the shaded cell ends, then count the small divisions past the last number. Each is 0.01 mm.`;
        return r;
      },
      at: (x) => ({ key: `c${x}`, list: `cell ${x}`, x, y: msTrue(x) }),
      lock(on) { off = on; sc.lock(on); sr.lock(on); draw(); },
    };
  });
  S.msTrue = msTrue;

  /* ---------- stickrig: rows of matchstick shapes ---------- */
  // cfg.kind: 'squares' (3n + 1), 'triangles' (2n + 1) or 'hexagons' (5n + 1), drawn by Studio.alg.sticksOf, so the
  // count is the sticks on the screen. The stepper builds rows of 1 to 12 shapes; set(x) draws any row up to 40.
  const STK = { squares: ['square', 'squares'], triangles: ['triangle', 'triangles'], hexagons: ['hexagon', 'hexagons'] };
  function stickSVG(kind, n, W) {
    const st = S.alg.sticksOf(kind, n);
    const xs = st.flatMap((q) => [q[0], q[2]]), ys = st.flatMap((q) => [q[1], q[3]]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const u = Math.min(46, (W - 32) / Math.max(x1 - x0, 3)), pad = 14;
    const ox = (W - (x1 - x0) * u) / 2 - x0 * u, oy = pad - y0 * u, H = f1((y1 - y0) * u + 2 * pad);
    const sw = f1(clamp(u * 0.09, 1.6, 4.2)), hr = f1(clamp(u * 0.065, 1.1, 2.6));
    const g = st.map((q) => {
      const X1 = ox + q[0] * u, Y1 = oy + q[1] * u, X2 = ox + q[2] * u, Y2 = oy + q[3] * u;
      return `<line class="stk" style="stroke-width:${sw}" x1="${f1(X1 + (X2 - X1) * 0.06)}" y1="${f1(Y1 + (Y2 - Y1) * 0.06)}" x2="${f1(X2 - (X2 - X1) * 0.06)}" y2="${f1(Y2 - (Y2 - Y1) * 0.06)}"/><circle class="stkh" cx="${f1(X2 - (X2 - X1) * 0.12)}" cy="${f1(Y2 - (Y2 - Y1) * 0.12)}" r="${hr}"/>`;
    }).join('');
    return { g, H: Math.max(H, 60), c: st.length };
  }
  S.rig('stickrig', (host, cfg, api) => {
    const kind = STK[cfg.kind] ? cfg.kind : 'squares', [one, many] = STK[kind], W = 340;
    let n = cfg.n || 1, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: `Choose how many ${many} in the row, from 1 to 12`, fmt: (v) => String(v), min: 1, max: 12, step: 1, value: n, minus: `One ${one} fewer`, plus: `One ${one} more`, onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `Each ${one} is made of matchsticks of the same length, and touching ${many} share a side. The count is every stick on the screen.`));
    const row = (k) => ({ x: k, y: S.alg.sticksCount(kind, k) });
    function draw() {
      const d = stickSVG(kind, n, W);
      svg.setAttribute('viewBox', `0 0 ${W} ${d.H}`);
      svg.innerHTML = d.g;
      svg.setAttribute('aria-label', `A row of ${n} ${n === 1 ? one : many} made of ${d.c} matchsticks`);
      read.innerHTML = `<span>${many[0].toUpperCase() + many.slice(1)}</span><b>${n}</b><span>Matchsticks</span><b>${d.c}</b>`;
    }
    draw();
    return {
      read: () => row(n),
      at: (x) => row(x),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > 40) return null; n = x; st.set(Math.min(x, 12)); draw(); return row(n); },
      lock(on) { off = on; st.lock(on); },
    };
  });

  /* ---------- consecrig: three whole numbers in a row ---------- */
  // Each number is drawn as a column: the first number, then one more block, then two more. levelfig shows the move
  // that proves the rule: the top block of the last column goes onto the first, and all three equal the middle one.
  function consecSVG(n, level, W) {
    const lab = typeof n === 'number' ? (j) => String(n + j) : (j) => (j ? `${n} + ${j}` : n);
    const base = 160, ch = 80, bh = 22, cw = 62, xs = [W / 2 - 92, W / 2, W / 2 + 92];
    const ital = typeof n !== 'number';
    let g = `<line class="bench" x1="${xs[0] - 50}" y1="${base}" x2="${xs[2] + 50}" y2="${base}"/>`;
    xs.forEach((x, j) => {
      const k = level ? 1 : j;
      g += `<rect class="cmn" x="${x - cw / 2}" y="${base - ch}" width="${cw}" height="${ch}" rx="3"/><text class="dg" x="${x}" y="${base - ch / 2 + 6}" text-anchor="middle"${ital ? ' style="font-style:italic;font-family:var(--math)"' : ''}>${typeof n === 'number' ? n : 'n'}</text>`;
      for (let b = 0; b < k; b++) g += `<rect class="unit" x="${x - cw / 2}" y="${base - ch - bh * (b + 1)}" width="${cw}" height="${bh - 2}" rx="3"/>`;
      if (level && j === 0) g += `<rect class="unit moved" x="${x - cw / 2}" y="${base - ch - bh}" width="${cw}" height="${bh - 2}" rx="3"/>`;
      if (level && j === 2) g += `<rect class="was" x="${x - cw / 2}" y="${base - ch - bh * 2}" width="${cw}" height="${bh - 2}" rx="3"/>`;
      const tot = level ? lab(1) : lab(j);
      g += `<text class="key" x="${x}" y="${base + 24}" text-anchor="middle"${ital ? ' style="font-family:var(--math);font-size:16px"' : ''}>${ital ? tot.replace(/n/, '<tspan style="font-style:italic">n</tspan>') : tot}</text>`;
    });
    if (level) { const t = base - ch - bh * 2 - 4, e = base - ch - bh - 6; g += `<path class="back" d="M${xs[2]} ${t}C${xs[2]} ${t - 30} ${xs[0]} ${t - 30} ${xs[0]} ${e}"/><path class="stkh" d="M${xs[0] - 5} ${e - 8}L${xs[0]} ${e}L${xs[0] + 5} ${e - 8}Z"/>`; }
    return g;
  }
  const consecRow = (n) => ({ x: n, list: `${n}, ${n + 1}, ${n + 2}`, y: 3 * n + 3 });
  S.rig('consecrig', (host, cfg, api) => {
    const W = 340, H = 196;
    let n = cfg.n || 6, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const eq = el('div', 'rg-eq'); w.appendChild(eq);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const st = stepper(w, { label: 'Choose the first number, from 1 to 99', fmt: (v) => String(v), min: 1, max: 99, step: 1, big: 10, value: n, minus: 'Smaller first number', plus: 'Bigger first number', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'The three numbers are drawn as columns: the first number, then one block more, then two blocks more.'));
    function draw() {
      const r = consecRow(n);
      eq.textContent = `${n} + ${n + 1} + ${n + 2} = ${r.y}`;
      svg.innerHTML = consecSVG(n, false, W);
      svg.setAttribute('aria-label', `Three columns: ${n}, ${n + 1} and ${n + 2}. Their sum is ${r.y}.`);
    }
    draw();
    return {
      read: () => consecRow(n),
      at: (x) => consecRow(x),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > 99) return null; n = x; st.set(x); draw(); return consecRow(n); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.widget('levelfig', (host, cfg) => {
    const W = 340, H = 196, n = cfg.n == null ? 'n' : cfg.n, level = !!cfg.level;
    const say = typeof n === 'number' ? `${n}, ${n + 1} and ${n + 2}` : 'n, n + 1 and n + 2';
    host.appendChild(el('div', 'rg', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${level ? `The top block of the last column moved onto the first, so all three columns are the same height as the middle one` : `Three columns: ${say}`}">${consecSVG(n, level, W)}</svg></div>${cfg.caption ? `<div class="rg-small">${cfg.caption}</div>` : ''}`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });
  S.consecRow = consecRow;


  /* ---------- farerig: a taxi meter ---------- */
  // A made up taxi company: $3.00 when the meter starts, then 50 cents at the end of each whole kilometre. cfg.start and
  // cfg.per change the rule (a second company). The stepper drives 1 to 20 km; set(x) drives up to 30.
  const fareOf = (d, a, b) => Math.round((a + b * d) * 100) / 100;
  const money = (v) => `$${v.toFixed(2)}`;
  S.rig('farerig', (host, cfg, api) => {
    const W = 340, H = 150, A = cfg.start != null ? cfg.start : 3, B = cfg.per != null ? cfg.per : 0.5;
    let d = cfg.d || 2, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Choose the length of the ride, from 1 to 20 km', fmt: (v) => `${v} km`, min: 1, max: 20, step: 1, big: 5, value: d, minus: 'One kilometre shorter', plus: 'One kilometre longer', onChange: (v) => { d = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `A made up taxi company. The meter shows ${money(A)} as the ride starts, then adds ${B * 100} cents at the end of each whole kilometre. Rides here are whole kilometres.`));
    const row = (k) => ({ x: k, y: fareOf(k, A, B) });
    function draw() {
      const L = 30, R = 310, km = Math.max(20, d), X = (k) => L + (R - L) * k / km, y = 112;
      let g = `<rect class="lcd" x="104" y="10" width="132" height="40" rx="6"/><text class="lcdt" x="170" y="37" text-anchor="middle" style="font-size:20px">${money(fareOf(d, A, B))}</text>`;
      g += `<line class="bench" x1="${L}" y1="${y}" x2="${R}" y2="${y}"/>`;
      for (let k = 0; k <= km; k++) { const big = k % 5 === 0; g += `<line class="tick" x1="${f1(X(k))}" y1="${y}" x2="${f1(X(k))}" y2="${y + (big ? 9 : 5)}"/>`; if (big) g += `<text class="num" x="${f1(X(k))}" y="${y + 24}" text-anchor="middle">${k}</text>`; }
      g += `<text x="${R}" y="${y + 38}" text-anchor="end">km</text>`;
      g += `<line class="edge" x1="${L}" y1="${y - 4}" x2="${f1(X(d))}" y2="${y - 4}"/>`;
      const tx = X(d); // the taxi, drawn plainly: a body, a roof and two wheels
      g += `<rect class="plg" x="${f1(tx - 22)}" y="${y - 24}" width="34" height="13" rx="3"/><rect class="plg" x="${f1(tx - 15)}" y="${y - 33}" width="18" height="10" rx="3"/><circle class="dial" cx="${f1(tx - 14)}" cy="${y - 10}" r="4"/><circle class="dial" cx="${f1(tx + 4)}" cy="${y - 10}" r="4"/>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A taxi meter showing ${money(fareOf(d, A, B))} after a ride of ${d} km`);
      read.innerHTML = `<span>Ride</span><b>${d} km</b><span>Fare</span><b>${money(fareOf(d, A, B))}</b>`;
    }
    draw();
    return {
      read: () => row(d),
      at: (x) => row(x),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > 30) return null; d = x; st.set(Math.min(x, 20)); draw(); return row(d); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.fareOf = fareOf;

  /* ---------- gridrig: a 2 by 2 window on a 100 square ---------- */
  // The window is named by its top left number, which must leave room for the window: not in the last column, and not
  // in the last row. The stepper moves through those numbers in order (+ and −), or a whole row at a time (+10 and −10).
  const gridOK = (n) => Number.isInteger(n) && n >= 1 && n <= 89 && n % 10 !== 0;
  const gridRow = (n) => ({ x: n, list: `${n}, ${n + 1}, ${n + 10}, ${n + 11}`, y: 4 * n + 22 });
  function gridSVG(n, W) {
    const c = 30, o = (W - 10 * c) / 2;
    let g = '';
    for (let k = 1; k <= 100; k++) {
      const r = Math.floor((k - 1) / 10), q = (k - 1) % 10, inW = n && (k === n || k === n + 1 || k === n + 10 || k === n + 11);
      g += `<rect class="${inW ? 'gwin' : 'gcell'}" x="${o + q * c}" y="${4 + r * c}" width="${c}" height="${c}"/><text class="${inW ? 'gnumw' : 'gnum'}" x="${o + q * c + c / 2}" y="${4 + r * c + c / 2 + 4}" text-anchor="middle">${k}</text>`;
    }
    if (n) { const r = Math.floor((n - 1) / 10), q = (n - 1) % 10; g += `<rect class="gframe" x="${o + q * c}" y="${4 + r * c}" width="${2 * c}" height="${2 * c}" rx="2"/>`; }
    return g;
  }
  S.rig('gridrig', (host, cfg, api) => {
    const W = 340, H = 308;
    let n = gridOK(cfg.n) ? cfg.n : 23, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const eq = el('div', 'rg-eq'); w.appendChild(eq);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    w.appendChild(el('div', 'rg-small', 'Choose the top left number of the window'));
    const box = el('div', 'rg-ctl', `<button class="nw-step" type="button" data-d="-10" aria-label="Up a row" style="width:auto;padding:0 10px;border-radius:22px;font-size:16px">−10</button><button class="nw-step" type="button" data-d="-1" aria-label="Back one">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="On one">+</button><button class="nw-step" type="button" data-d="10" aria-label="Down a row" style="width:auto;padding:0 10px;border-radius:22px;font-size:16px">+10</button>`);
    w.appendChild(box);
    w.appendChild(el('div', 'rg-small', 'A 100 square: ten numbers in each row. The window covers four numbers, two by two, and must stay on the grid.'));
    const step = (v, dd) => { if (Math.abs(dd) === 10) return gridOK(v + dd) ? v + dd : v; let t = v + dd; if (!gridOK(t)) t += dd; return gridOK(t) ? t : v; };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const t = step(n, +b.dataset.d); if (t === n) return; n = t; draw(); api.changed(); });
    function draw() {
      const r = gridRow(n);
      eq.textContent = `${n} + ${n + 1} + ${n + 10} + ${n + 11} = ${r.y}`;
      svg.innerHTML = gridSVG(n, W);
      svg.setAttribute('aria-label', `A 100 square with a two by two window on ${r.list}. The total is ${r.y}.`);
      box.querySelector('.val').textContent = String(n);
      box.querySelectorAll('[data-d]').forEach((b) => { b.disabled = off || step(n, +b.dataset.d) === n; });
    }
    draw();
    return {
      read: () => gridRow(n),
      at: (x) => gridRow(x),
      set(x) { if (!gridOK(x)) return null; n = x; draw(); return gridRow(n); },
      lock(on) { off = on; draw(); },
    };
  });
  S.gridRow = gridRow;
  /* ---------- walkrig: a walker on a straight path, timed with a stopwatch ---------- */
  // A made up walker who keeps a perfectly steady pace: cfg.v metres every second (1.5 for a stroll, 2 for a brisk walk),
  // from cfg.from metres (0: the start line). The stepper sets the stopwatch, 0 to 20 s; set(t) takes 0 to 30 s.
  const walkAt = (t, v, d0) => Math.round((d0 + v * t) * 100) / 100;
  S.rig('walkrig', (host, cfg, api) => {
    const W = 340, H = 150, V = cfg.v || 1.5, D0 = cfg.from || 0, LEN = cfg.len || 40;
    let t = cfg.t || 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Set the stopwatch, from 0 to 20 seconds', fmt: (v) => `${v} s`, min: 0, max: 20, step: 1, big: 5, value: t, minus: 'One second earlier', plus: 'One second later', onChange: (v) => { t = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `A made up walker who keeps a perfectly steady pace${cfg.brisk ? ', walking briskly' : ''}. The path is marked every metre, and the distance is read from the start line. A real walker takes a moment to get going, and the stopwatch and the marks each add a small error.`));
    const row = (k) => ({ x: k, y: walkAt(k, V, D0) });
    function draw() {
      const L = 22, R = 318, X = (m) => L + (R - L) * m / LEN, y = 104, d = Math.min(walkAt(t, V, D0), LEN);
      let g = `<rect class="lcd" x="112" y="8" width="116" height="34" rx="6"/><text class="lcdt" x="170" y="32" text-anchor="middle" style="font-size:19px">${t.toFixed(1)} s</text>`;
      g += `<line class="bench" x1="${L}" y1="${y}" x2="${R}" y2="${y}"/>`;
      for (let m = 0; m <= LEN; m++) { const big = m % 5 === 0; g += `<line class="tick" x1="${f1(X(m))}" y1="${y}" x2="${f1(X(m))}" y2="${y + (m % 10 === 0 ? 10 : big ? 7 : 4)}"/>`; if (m % 10 === 0) g += `<text class="num" x="${f1(X(m))}" y="${y + 24}" text-anchor="middle">${m}</text>`; }
      g += `<text x="${R}" y="${y + 40}" text-anchor="end">metres from the start line</text>`;
      g += `<line class="hatch" x1="${L}" y1="${y - 40}" x2="${L}" y2="${y}"/>`;
      if (d > D0) g += `<line class="edge" x1="${f1(X(D0))}" y1="${y - 3}" x2="${f1(X(d))}" y2="${y - 3}"/>`;
      const wx = X(d), step = Math.round(t) % 2 ? 6 : 3; // the walker, drawn plainly: a head, a body, two arms and two legs
      g += `<circle class="head" cx="${f1(wx)}" cy="${y - 37}" r="5"/><line class="stk" style="stroke-width:3" x1="${f1(wx)}" y1="${y - 31}" x2="${f1(wx)}" y2="${y - 16}"/>`;
      g += `<line class="stk" style="stroke-width:2.4" x1="${f1(wx)}" y1="${y - 27}" x2="${f1(wx - step)}" y2="${y - 19}"/><line class="stk" style="stroke-width:2.4" x1="${f1(wx)}" y1="${y - 27}" x2="${f1(wx + step)}" y2="${y - 19}"/>`;
      g += `<line class="stk" style="stroke-width:2.6" x1="${f1(wx)}" y1="${y - 16}" x2="${f1(wx - step)}" y2="${y - 4}"/><line class="stk" style="stroke-width:2.6" x1="${f1(wx)}" y1="${y - 16}" x2="${f1(wx + step)}" y2="${y - 4}"/>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A walker on a straight path, ${f1(d)} metres from the start line when the stopwatch reads ${t} seconds`);
      read.innerHTML = `<span>Stopwatch</span><b>${t} s</b><span>Distance from the start line</span><b>${walkAt(t, V, D0)} m</b>`;
    }
    draw();
    return {
      read: () => row(t),
      at: (x) => row(x),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 30) return null; t = x; st.set(Math.min(x, 20)); draw(); return row(t); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.walkAt = walkAt;

  /* ---------- scalerig: one thermometer marked in °C and in °F ---------- */
  // The chamber holds any temperature from −40 °C to 100 °C, in steps of 10 (set(C) takes any whole number in that range).
  // The Fahrenheit marks follow the definition of the scale: water freezes at 32 °F and boils at 212 °F.
  const toF = (c) => Math.round((1.8 * c + 32) * 100) / 100;
  S.rig('scalerig', (host, cfg, api) => {
    const W = 340, H = 268, y0 = 228, k = 1.45; // y0: −40 °C on the tube; k: pixels for each degree Celsius
    let C = cfg.C != null ? cfg.C : 20, off = false;
    const Yc = (c) => y0 - (c + 40) * k, Yf = (f) => Yc((f - 32) / 1.8);
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Temperature of the chamber', fmt: (v) => `${v} °C`, min: -40, max: 100, step: 10, value: C, minus: 'Colder', plus: 'Warmer', onChange: (v) => { C = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'One thermometer, marked in degrees Celsius on the left and degrees Fahrenheit on the right, as many are. It sits in a chamber that can be held at any temperature from −40 °C to 100 °C. The Fahrenheit scale is still used in the United States, for weather and for ovens.'));
    const row = (c) => ({ x: c, y: toF(c) });
    function draw() {
      const cx = 170, top = Yc(104), lev = Yc(C);
      let g = `<rect class="therm" x="${cx - 7}" y="${f1(top)}" width="14" height="${f1(y0 + 12 - top)}" rx="7"/><circle class="therm" cx="${cx}" cy="${y0 + 20}" r="12"/>`;
      g += `<circle class="merc" cx="${cx}" cy="${y0 + 20}" r="8.5"/><rect class="merc" x="${cx - 3}" y="${f1(lev)}" width="6" height="${f1(y0 + 20 - lev)}"/>`;
      for (let c = -40; c <= 100; c += 5) { const y = f1(Yc(c)), big = c % 20 === 0; g += `<line class="tick" x1="${cx - 10}" y1="${y}" x2="${cx - (big ? 22 : c % 10 === 0 ? 18 : 14)}" y2="${y}"/>`; if (big) g += `<text class="num" x="${cx - 26}" y="${f1(+y + 4)}" text-anchor="end">${S.graphs ? S.graphs.num(c) : c}</text>`; }
      for (let f = -40; f <= 210; f += 10) { const y = f1(Yf(f)), big = f % 40 === 0; g += `<line class="tick" x1="${cx + 10}" y1="${y}" x2="${cx + (big ? 22 : 16)}" y2="${y}"/>`; if (big) g += `<text class="num" x="${cx + 26}" y="${f1(+y + 4)}">${S.graphs ? S.graphs.num(f) : f}</text>`; }
      g += `<text class="key" x="${cx - 26}" y="${f1(top - 6)}" text-anchor="end">°C</text><text class="key" x="${cx + 26}" y="${f1(top - 6)}">°F</text>`;
      g += `<line class="lvl" x1="${cx - 40}" y1="${f1(lev)}" x2="${cx + 40}" y2="${f1(lev)}"/>`;
      svg.innerHTML = g;
      const n = S.graphs ? S.graphs.num : String;
      svg.setAttribute('aria-label', `A thermometer marked in both scales. The liquid stands at ${n(C)} on the Celsius scale and ${n(toF(C))} on the Fahrenheit scale.`);
      read.innerHTML = `<span>Celsius scale</span><b>${n(C)} °C</b><span>Fahrenheit scale</span><b>${n(toF(C))} °F</b>`;
    }
    draw();
    return {
      read: () => row(C),
      at: (x) => row(x),
      set(x) { if (!Number.isInteger(x) || x < -40 || x > 100) return null; C = x; st.set(x); draw(); return row(C); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.toF = toF;

  /* ---------- lumprig: pieces of one material, measured by displacement and on a balance ---------- */
  // Each piece has a true volume; the level is read to the nearest half division (0.5 cm³), as a careful reader would,
  // so the points scatter a little about the line. The mass comes from the density and the true volume, to 0.1 g.
  const LUMPS = {
    aluminium: { name: 'aluminium', d: 2.7, v: [2.4, 4.6, 6.3, 8.8, 11.2, 13.7, 15.9, 18.6] },
    plastic: { name: 'hard plastic', d: 1.4, v: [3.1, 5.4, 7.7, 9.6, 12.3, 14.4, 17.2, 19.4] },
  };
  const lumpRow = (L, n) => { const v = L.v[n - 1], vr = Math.round(v * 2) / 2; return { x: vr, y: f1(L.d * v), key: `piece ${n}`, list: `piece ${n}`, before: 30, after: f1(30 + vr) }; };
  S.rig('lumprig', (host, cfg, api) => {
    const W = 340, H = 262, L = LUMPS[cfg.mat] || LUMPS.aluminium;
    let n = cfg.piece || 1, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg ms-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: `Choose a piece of ${L.name}`, fmt: (v) => `piece ${v}`, min: 1, max: L.v.length, step: 1, value: n, minus: 'The piece before', plus: 'The next piece', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `Eight pieces of ${L.name}, each a different size and shape. Each is lowered into a measuring cylinder holding 30.0 cm³ of water, marked every 1 cm³ and read to the nearest 0.5 cm³, then dried and put on a balance that was zeroed first.`));
    function lump(cx, cy, s) { // an irregular lump about s across
      const p = [[-0.5, 0.1], [-0.32, -0.38], [0.05, -0.5], [0.42, -0.3], [0.5, 0.12], [0.22, 0.44], [-0.24, 0.42]];
      return `<path class="stone" d="M${p.map(([a, b]) => `${f1(cx + a * s)} ${f1(cy + b * s * 0.8)}`).join('L')}Z"/>`;
    }
    function draw() {
      const v = L.v[n - 1], r = lumpRow(L, n);
      const cy = S.meas.cylinderSVG({ lo: 24, hi: 52, div: 1, major: 5, level: 30 + v, was: 30, W, H, top: 16, bot: 252, xL: 46, xR: 128 });
      let g = cy.h + lump(87, cy.Y(25.6), 14 + 3.2 * Math.cbrt(v) * 2.2);
      // the balance, with the dried piece on its pan
      g += `<rect class="body" x="176" y="196" width="152" height="52" rx="10"/><rect class="pan" x="196" y="182" width="112" height="12" rx="4"/><line class="line" x1="252" y1="194" x2="252" y2="196"/>`;
      g += `<rect class="lcd" x="196" y="205" width="112" height="32" rx="5"/><text class="lcdt" x="300" y="228" text-anchor="end">${r.y.toFixed(1)} g</text>`;
      const s = 16 + 7 * Math.cbrt(v);
      g += lump(252, 182 - s * 0.4, s);
      g += `<text class="key" x="252" y="40" text-anchor="middle">piece ${n}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Piece ${n} of ${L.name} in a measuring cylinder: the water rose from 30.0 cm³ to ${r.after.toFixed(1)} cm³. On the balance it reads ${r.y.toFixed(1)} g.`);
      read.innerHTML = `<span>Water before</span><b>30.0 cm³</b><span>Water with the piece in</span><b>${r.after.toFixed(1)} cm³</b><span>Volume of the piece</span><b>${r.x.toFixed(1)} cm³</b><span>Mass of the piece</span><b>${r.y.toFixed(1)} g</b>`;
    }
    draw();
    return {
      read: () => lumpRow(L, n),
      at: (k) => (k >= 1 && k <= L.v.length ? lumpRow(L, k) : null),
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.lumps = LUMPS;

  /* ---------- marblerig: marbles dropped one by one into a measuring cylinder of water ---------- */
  // Each small glass marble has a volume of 1.2 cm³ and the cylinder starts with 50 cm³ of water. The level is read
  // to the nearest 0.5 cm³, so a few points sit a little off the line.
  const marbleLevel = (n, V0, v) => Math.round((V0 + v * n) * 2) / 2;
  S.rig('marblerig', (host, cfg, api) => {
    const W = 340, H = 262, V0 = cfg.start || 50, VM = cfg.vol || 1.2, max = cfg.max || 20;
    let n = cfg.n || 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    const stage = el('div', 'rg-stage', `<svg class="rg-svg ms-svg" viewBox="0 0 ${W} ${H}" role="img"></svg>`); w.appendChild(stage);
    const svg = stage.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Marbles in the cylinder', fmt: (v) => `${v}`, min: 0, max, step: 1, big: 5, value: n, minus: 'Take a marble out', plus: 'Drop a marble in', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `A 100 cm³ measuring cylinder, marked every 1 cm³, starts with ${V0} cm³ of water. Identical small glass marbles are dropped in, and the level is read to the nearest 0.5 cm³ at eye level.`));
    const row = (k) => ({ x: k, y: marbleLevel(k, V0, VM) });
    function draw() {
      const lev = V0 + VM * n, r = row(n);
      // the whole cylinder, small, on the left: 0 to 100 cm³
      const x0 = 30, x1 = 84, yb = 250, yt = 30, Yw = (v) => yb - (yb - yt) * v / 100;
      let g = `<rect class="liq" x="${x0}" y="${f1(Yw(lev))}" width="${x1 - x0}" height="${f1(yb - Yw(lev))}"/>`;
      for (let i = 0; i < n; i++) { const c = i % 5, rw = Math.floor(i / 5); g += `<circle class="stone" cx="${f1(x0 + 7 + c * 10 + (rw % 2) * 3)}" cy="${f1(yb - 5.5 - rw * 9)}" r="4.6"/>`; }
      g += `<path class="glass" d="M${x0} ${yt - 6}V${yb}H${x1}V${yt - 6}"/>`;
      // a box on it shows the part enlarged on the right
      const lo = 46, hi = 86, Yb = Yw(lo), Yt = Yw(hi);
      g += `<rect x="${x0 - 4}" y="${f1(Yt)}" width="${x1 - x0 + 8}" height="${f1(Yb - Yt)}" style="fill:none;stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`;
      g += `<path d="M${x1 + 4} ${f1(Yt)}L156 4M${x1 + 4} ${f1(Yb)}L156 ${H - 4}" style="fill:none;stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`;
      g += S.meas.cylinderSVG({ lo, hi, div: 1, major: 5, level: lev, W, H, top: 8, bot: H - 8, xL: 196, xR: 290 }).h;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A measuring cylinder with ${n} marble${n === 1 ? '' : 's'} at the bottom. The water level reads ${r.y.toFixed(1)} cm³.`);
      read.innerHTML = `<span>Marbles in the cylinder</span><b>${n}</b><span>Water level</span><b>${r.y.toFixed(1)} cm³</b>`;
    }
    draw();
    return {
      read: () => row(n),
      at: (k) => row(k),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 40) return null; n = x; st.set(Math.min(x, max)); draw(); return row(n); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.marbleLevel = marbleLevel;

  /** A small seeded source of random numbers, so a drawing is the same every time. */
  const rngR = (seed) => { let s = (Math.floor(seed * 9973) >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  /* ---------- solrig: how much dissolves in 100 g of water at each temperature ---------- */
  // Standard solubility data in grams per 100 g of water, every 10 °C, joined by a smooth curve that never
  // overshoots (monotone cubic). Readings carry a small fixed error, as a class's would.
  const SOLT = {
    kno3: { name: 'potassium nitrate', v: [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 110, 138, 169], err: [0.3, -0.4, 0.2, -0.5, 0.4, -0.3, 0.5, -0.4, 0.3] },
    salt: { name: 'salt', v: [35.7, 35.8, 36.0, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4], err: [0.1, -0.1, 0.1, 0, -0.1, 0.1, 0, -0.1, 0.1] },
  };
  function monotone(xs, ys) {
    const n = xs.length, d = [], m = new Array(n).fill(0);
    for (let k = 0; k < n - 1; k++) d.push((ys[k + 1] - ys[k]) / (xs[k + 1] - xs[k]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let k = 1; k < n - 1; k++) m[k] = d[k - 1] * d[k] <= 0 ? 0 : (d[k - 1] + d[k]) / 2;
    for (let k = 0; k < n - 1; k++) {
      if (d[k] === 0) { m[k] = 0; m[k + 1] = 0; continue; }
      const a = m[k] / d[k], b = m[k + 1] / d[k], s = a * a + b * b;
      if (s > 9) { const t = 3 / Math.sqrt(s); m[k] = t * a * d[k]; m[k + 1] = t * b * d[k]; }
    }
    return (x) => {
      const k = clamp(Math.floor((x - xs[0]) / (xs[1] - xs[0])), 0, n - 2), h = xs[k + 1] - xs[k], t = (x - xs[k]) / h;
      const t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h * m[k] + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h * m[k + 1];
    };
  }
  const SOLX = [0, 10, 20, 30, 40, 50, 60, 70, 80];
  const solCurve = {}; Object.keys(SOLT).forEach((k) => { solCurve[k] = monotone(SOLX, SOLT[k].v); });
  const solAt = (k, T) => solCurve[k](clamp(T, 0, 80));
  const solRead = (k, T) => { const i = SOLX.indexOf(T); return Math.round((i >= 0 ? SOLT[k].v[i] + SOLT[k].err[i] : solAt(k, T)) * 10) / 10; };
  S.rig('solrig', (host, cfg, api) => {
    const W = 340, H = 226, sol = SOLT[cfg.solute] ? cfg.solute : 'kno3', N = SOLT[sol].name;
    let T = cfg.T != null ? cfg.T : 20, added = cfg.added || 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Temperature of the water', fmt: (v) => `${+v.toFixed(1)} °C`, min: 0, max: 80, step: 10, value: T, minus: 'Cooler water', plus: 'Warmer water', onChange: (v) => { T = v; added = 0; draw(); api.changed(); } });
    const row = el('div', 'rg-ctl', '<button class="btn small" type="button" data-g="1">Add 1 g</button><button class="btn small" type="button" data-g="10">Add 10 g</button><button class="btn small" type="button" data-g="50">Add 50 g</button><button class="btn small quiet" type="button" data-g="0">Fresh water</button>');
    w.appendChild(row);
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `Each time: 100 g of fresh water, held at the temperature shown and stirred. Once some ${N} stays undissolved, it is filtered off, dried and weighed; the mass that dissolved is the mass added minus that. The values are standard data with a small error added, as a class’s readings would have.`));
    row.addEventListener('click', (ev) => { const b = ev.target.closest('[data-g]'); if (!b || off) return; const g = +b.dataset.g; added = g ? Math.min(250, added + g) : 0; draw(); api.changed(); });
    const cap = () => solRead(sol, T);
    function draw() {
      const c = cap(), und = Math.max(0, added - c), sat = und > 0;
      let g = `<line class="bench" x1="10" y1="214" x2="330" y2="214"/>`;
      g += `<path class="water" d="M60 86H216V206H60Z"/>`;
      if (sat) {
        const hh = clamp(5 + 5 * Math.log2(1 + und), 6, 34), R = rngR(T * 7 + und);
        g += `<path d="M66 206C92 ${f1(206 - hh)} 184 ${f1(206 - hh)} 210 206Z" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1"/>`;
        for (let i = 0; i < 16; i++) { const x = 80 + R() * 116, top = 206 - hh * 0.72 * Math.sin(Math.PI * (x - 66) / 144); g += `<rect x="${f1(x)}" y="${f1(top + 2 + R() * Math.max(1, 202 - top - 3))}" width="2.8" height="2.8" style="fill:var(--paper);stroke:var(--ink2);stroke-width:.9"/>`; }
      }
      g += `<path class="glass" d="M54 50H60V206H216V50H222"/>`;
      g += `<text x="138" y="78" text-anchor="middle">100 g of water</text>`;
      const tx = 270, ty0 = 40, ty1 = 196, lev = ty1 - 12 - (T / 100) * (ty1 - ty0 - 26);
      g += `<rect class="therm" x="${tx - 6}" y="${ty0}" width="12" height="${ty1 - ty0}" rx="6"/><circle class="therm" cx="${tx}" cy="${ty1}" r="10"/><circle class="merc" cx="${tx}" cy="${ty1}" r="7"/><rect class="merc" x="${tx - 2.5}" y="${f1(lev)}" width="5" height="${f1(ty1 - lev)}"/>`;
      g += `<text class="num" x="${tx + 14}" y="${f1(lev + 4)}">${+T.toFixed(1)} °C</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A beaker of 100 g of water at ${+T.toFixed(1)} degrees Celsius. ${added ? `${added} g of ${N} added; ${sat ? `some stays undissolved at the bottom` : 'all of it has dissolved'}.` : `No ${N} added yet.`}`);
      read.innerHTML = `<span>Temperature</span><b>${+T.toFixed(1)} °C</b><span>${N.replace(/^./, (x) => x.toUpperCase())} added</span><b>${added} g</b><span>Dissolved</span><b>${sat ? `${c.toFixed(1)} g` : added ? `all ${added} g` : '0 g'}</b>`;
      row.querySelectorAll('[data-g]').forEach((b) => { b.disabled = off || (+b.dataset.g ? added >= 250 : added === 0); });
      note.textContent = sat ? `No more dissolves: ${und.toFixed(1)} g stays at the bottom, so ${c.toFixed(1)} g has dissolved. Record it, or change the temperature.` : added && c - added < 0.5 ? `All ${added} g has just dissolved, and not a gram more would: the solution is saturated.` : added ? `All ${added} g has dissolved. Add more until some stays undissolved.` : `Add ${N} until no more will dissolve.`;
    }
    draw();
    return {
      read: () => { const c = cap(); return added > c ? { x: T, y: c } : null; },
      at: (x) => ({ x, y: solRead(sol, x) }),
      set(x) { if (!(x >= 0 && x <= 80)) return null; T = x; added = cfg.aimAdd || 50; st.set(x); draw(); return { x, y: solRead(sol, x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
    };
  });
  S.solAt = solAt;

  /* ---------- cuberig: a block of sugar cut into smaller cubes, then dissolved ---------- */
  // A 2 cm block cut k times along each edge gives k³ cubes, each 2/k cm wide, with a total surface area of 24k cm².
  // Modelled, not measured: each piece dissolves inward from all its faces at the same rate, so a piece half as wide
  // takes half as long, and the whole block, unstirred in water at 25 °C, takes 360 s. A small fixed error is added.
  const CUBE_ERR = [0, 0.02, -0.025, 0.03, -0.02, 0.025, 0, 0.012, -0.01, 0.008, -0.006];
  const cubeTime = (k) => Math.round(360 / k * (1 + (CUBE_ERR[k] || 0)));
  const cubeRow = (k) => ({ x: 24 * k, y: cubeTime(k), k, pieces: k * k * k, list: k === 1 ? 'the whole block' : `${k * k * k} cubes` });
  S.rig('cuberig', (host, cfg, api) => {
    const W = 340, H = 216, max = cfg.max || 5, still = S.reducedMotion();
    let k = cfg.k || 1, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Slices along each edge', fmt: (v) => `${v}`, min: 1, max, step: 1, value: k, minus: 'Fewer slices', plus: 'More slices', onChange: (v) => { k = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Drop them in</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A block of sugar 2 cm on each side, cut into equal cubes, dropped into 200 cm³ of water at 25 °C and not stirred. The clock is sped up. The times are modelled, not measured: each piece dissolves inward from all its faces at the same rate, so a piece half as wide takes half as long. Real pieces also clump together.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / (clamp(cubeTime(k) / 120, 0.8, 3) * 1000), 0, 1);
      draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const r = cubeRow(k), side = 2 / k;
      let g = `<line class="bench" x1="10" y1="204" x2="330" y2="204"/>`;
      // the block from above, with its cuts
      const bx = 22, by = 54, bs = 110;
      if (state === 'ready') {
        g += `<rect x="${bx}" y="${by}" width="${bs}" height="${bs}" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.6"/>`;
        for (let i = 1; i < k; i++) { const o = f1(bs * i / k); g += `<line x1="${f1(bx + +o)}" y1="${by}" x2="${f1(bx + +o)}" y2="${by + bs}" style="stroke:var(--ink3);stroke-width:1"/><line x1="${bx}" y1="${f1(by + +o)}" x2="${bx + bs}" y2="${f1(by + +o)}" style="stroke:var(--ink3);stroke-width:1"/>`; }
        g += `<text x="${bx + bs / 2}" y="${by - 10}" text-anchor="middle">2 cm</text>`;
      }
      // the beaker
      const x0 = 176, x1 = 316, yb = 198;
      g += `<path class="water" d="M${x0} 70H${x1}V${yb}H${x0}Z"/>`;
      if (state !== 'ready' && p < 1) {
        const n = Math.min(r.pieces, 60), cols = Math.min(n, 12), sz = clamp(110 / (k * 2.4), 4, 26) * (1 - p * 0.92);
        for (let i = 0; i < n; i++) { const c = i % cols, rw = Math.floor(i / cols); g += `<rect x="${f1(x0 + 10 + c * ((x1 - x0 - 20) / cols))}" y="${f1(yb - 2 - (rw + 1) * Math.max(sz, 4) * 1.05)}" width="${f1(sz)}" height="${f1(sz)}" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1"/>`; }
      }
      g += `<path class="glass" d="M${x0 - 6} 46H${x0}V${yb}H${x1}V46H${x1 + 6}"/>`;
      g += `<text x="${(x0 + x1) / 2}" y="34" text-anchor="middle">${state === 'ready' ? '200 cm³ of water' : `${Math.round(p * r.y)} s`}</text>`;
      svg.innerHTML = g;
      const pieces = r.pieces === 1 ? 'one block' : `${k} × ${k} × ${k} = ${r.pieces} cubes`;
      svg.setAttribute('aria-label', `A block of sugar 2 cm on each side, cut into ${pieces}, each ${+side.toFixed(2)} cm wide, and a beaker of water.`);
      read.innerHTML = `<span>Pieces</span><b class="w" style="font:600 15px var(--text)">${pieces}</b><span>Each piece</span><b>${+side.toFixed(2)} cm wide</b><span>Total surface area</span><b>${r.x} cm²</b><span>Time to dissolve</span><b>${state === 'done' ? `${r.y} s` : '?'}</b>`;
      go.textContent = state === 'done' ? 'Start again' : state === 'running' ? 'Dissolving' : 'Drop them in';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Choose how many slices to cut along each edge, then drop the pieces in.' : state === 'running' ? 'The pieces dissolve from every face inward.' : `All the sugar has dissolved, after ${r.y} s. Record it, or cut it differently.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? cubeRow(k) : null),
      at: (x) => (x >= 1 && x <= 10 ? cubeRow(x) : null),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > 10) return null; cancelAnimationFrame(raf); raf = 0; k = x; st.set(Math.min(x, max)); state = 'done'; p = 1; draw(); return cubeRow(x); },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.cubeTime = cubeTime;

  /* ---------- searig: seawater measured out and evaporated to dryness in a weighed dish ---------- */
  // Modelled on typical seawater: about 3.5 g of dissolved solids in every 100 cm³. The dish is weighed empty, then
  // again with the dry solid; a small fixed error (up to 0.04 g) is added at each volume, as a class's readings would have.
  const SEA_ERR = [0.02, -0.03, 0.01, 0.04, -0.02, 0.03, -0.04, 0.01, 0.03, -0.01];
  const DISH = 48.62;
  const seaSalt = (V) => Math.round((0.035 * V + (SEA_ERR[Math.round(V / 20) - 1] || 0)) * 100) / 100;
  const seaRow = (V) => ({ x: V, y: seaSalt(V), both: Math.round((DISH + seaSalt(V)) * 100) / 100 });
  let seaSeq = 0;
  S.rig('searig', (host, cfg, api) => {
    const W = 340, H = 222, still = S.reducedMotion(), cid = `seaclip${++seaSeq}`;
    let V = cfg.V || 40, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg ms-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Seawater measured out', fmt: (v) => `${v} cm³`, min: 20, max: 200, step: 20, value: V, minus: 'Less seawater', plus: 'More seawater', onChange: (v) => { V = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Evaporate to dryness</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each time: the seawater is measured with a measuring cylinder, poured into an evaporating dish that was weighed empty, and heated gently until only dry solid is left; the dish is cooled and weighed again. The clock is sped up. The masses are modelled on typical seawater, with a small error added, as a class’s readings would have.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1600, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    // an evaporating dish, rim at y, centred on cx: a shallow bowl 116 wide and 30 deep
    const bowl = (cx, y) => `M${cx - 58} ${y}Q${cx} ${y + 60} ${cx + 58} ${y}Z`;
    function dish(cx, y, fill, salt) {
      let g = `<clipPath id="${cid}-${cx}"><path d="${bowl(cx, y)}"/></clipPath>`;
      const depth = 30, full = Math.min(1, 0.25 + V / 260);
      if (fill > 0.01) { const top = y + depth * (1 - full * fill); g += `<rect class="water" clip-path="url(#${cid}-${cx})" x="${cx - 60}" y="${f1(top)}" width="120" height="${f1(y + depth + 2 - top)}"/>`; }
      if (salt > 0) {
        const R = rngR(V + cx), n = Math.round(4 + salt * Math.min(40, V / 4));
        for (let i = 0; i < n; i++) { const u = R() * 2 - 1, x = cx + u * 40, bot = y + depth * (1 - u * u) - 3; g += `<rect x="${f1(x - 1.6)}" y="${f1(bot - R() * 5 * salt)}" width="3.2" height="3.2" style="fill:var(--paper);stroke:var(--ink2);stroke-width:.9"/>`; }
      }
      return g + `<path d="${bowl(cx, y)}" style="fill:none;stroke:var(--ink2);stroke-width:2.4;stroke-linejoin:round"/>`;
    }
    function draw() {
      const r = seaRow(V), done = state === 'done', heat = state === 'running';
      let g = `<line class="bench" x1="8" y1="210" x2="332" y2="210"/>`;
      // tripod and gauze, with a flame while heating
      g += `<line class="tick" x1="22" y1="118" x2="170" y2="118" style="stroke-width:2"/><path class="glass" style="stroke-width:2" d="M40 118L28 210M152 118L164 210"/>`;
      g += `<path class="glass" style="stroke-width:2" d="M90 208V170H102V208M78 208H114"/>`;
      if (heat) g += `<path d="M96 168C84 156 90 142 96 128C102 142 108 156 96 168Z" style="fill:var(--shu);opacity:.75"/><path d="M96 166C91 158 93 150 96 143C99 150 101 158 96 166Z" style="fill:var(--paper);opacity:.8"/>`;
      if (!done) g += dish(96, 88, 1 - p, p);
      // the balance: the empty dish's mass is shown until the dry dish is on it
      g += `<rect class="body" x="190" y="160" width="140" height="48" rx="10"/><rect class="pan" x="206" y="146" width="108" height="12" rx="4"/>`;
      g += `<rect class="lcd" x="206" y="168" width="108" height="30" rx="5"/><text class="lcdt" x="306" y="190" text-anchor="end">${done ? r.both.toFixed(2) : '0.00'} g</text>`;
      if (done) g += dish(260, 116, 0, 1);
      g += `<text x="96" y="30" text-anchor="middle">${V} cm³ of seawater</text><text x="260" y="30" text-anchor="middle">Empty dish: ${DISH.toFixed(2)} g</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The dry dish is on the balance, reading ${r.both.toFixed(2)} g. The empty dish was ${DISH.toFixed(2)} g, so ${r.y.toFixed(2)} g of solid was left from ${V} cubic centimetres of seawater.` : `${V} cubic centimetres of seawater in an evaporating dish on a tripod${heat ? ', being heated' : ''}. The empty dish weighed ${DISH.toFixed(2)} g.`);
      read.innerHTML = `<span>Seawater</span><b>${V} cm³</b><span>Empty dish</span><b>${DISH.toFixed(2)} g</b><span>Dish and dry solid</span><b>${done ? `${r.both.toFixed(2)} g` : '?'}</b><span>Solid left</span><b>${done ? `${r.y.toFixed(2)} g` : '?'}</b>`;
      go.textContent = heat ? 'Heating' : done ? 'Start again' : 'Evaporate to dryness';
      go.disabled = off || heat;
      note.textContent = done ? `The dish and solid weigh ${r.both.toFixed(2)} g, so ${r.both.toFixed(2)} − ${DISH.toFixed(2)} = ${r.y.toFixed(2)} g was left. Record it, or measure out a different volume.` : heat ? 'Heating gently until only dry solid is left.' : 'Evaporate the water away, then weigh the dish.';
    }
    draw();
    return {
      read: () => (state === 'done' ? seaRow(V) : null),
      at: (x) => seaRow(x),
      set(x) { if (!(x >= 20 && x <= 400)) return null; cancelAnimationFrame(raf); raf = 0; V = x; if (x <= 200 && x % 20 === 0) st.set(x); state = 'done'; p = 1; draw(); return seaRow(x); },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.seaSalt = seaSalt;

  /* ---------- spotrig: a purple ink on chromatography paper, the solvent stopped at a chosen height ---------- */
  // The ink holds a pink dye and a blue dye. Each dye moves a fixed fraction of the distance the solvent moves:
  // pink 0.68, blue 0.30 (chosen to read clearly, the same values as the chromatography widget). The spot is
  // measured to its centre, to 0.1 cm, with a small fixed error.
  const SPOT = { pink: { name: 'pink', f: 0.68, c: '#C2547A', err: [0.1, -0.1, 0, 0.1, 0, -0.1, 0.1, 0, -0.1, 0, 0.1] }, blue: { name: 'blue', f: 0.30, c: '#3E62A8', err: [0, 0.1, -0.1, 0, 0.1, 0, -0.1, 0.1, 0, -0.1, 0] } };
  const spotAt = (dye, s) => Math.round((SPOT[dye].f * s + (Number.isInteger(s) ? SPOT[dye].err[s - 2] || 0 : 0)) * 10) / 10;
  S.rig('spotrig', (host, cfg, api) => {
    const W = 340, H = 236, dye = SPOT[cfg.dye] ? cfg.dye : 'pink', still = S.reducedMotion();
    let s = cfg.s || 4, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Stop the solvent at', fmt: (v) => `${v} cm`, min: 2, max: 12, step: 1, value: s, minus: 'Stop it lower', plus: 'Stop it higher', onChange: (v) => { s = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Run it</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `Each run uses a fresh strip of paper with a pencil start line and one spot of the same purple ink, dipped in the same solvent. The paper is taken out when the solvent reaches the height chosen, and each distance is measured from the start line to the centre of the spot, to 0.1 cm. The dyes are chosen to read clearly; they are not a real ink.`));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / (700 + 140 * s), 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    const Y0 = 206, CM = 13.4, Y = (d) => Y0 - d * CM; // 12 cm reaches y 45
    function draw() {
      const done = state === 'done', now = done ? s : s * p, px = 160, pw = 64;
      let g = `<line class="bench" x1="8" y1="226" x2="332" y2="226"/>`;
      // beaker of solvent, the strip hanging in it from a rod
      g += `<path class="water" d="M130 ${Y0 + 8}H294V222H130Z"/><path class="glass" d="M124 186V222H300V186"/>`;
      g += `<line class="tick" x1="140" y1="24" x2="244" y2="24" style="stroke-width:3"/>`;
      g += `<rect x="${px}" y="24" width="${pw}" height="${Y0 + 12 - 24}" style="fill:var(--paper);stroke:var(--ink3);stroke-width:1.2"/>`;
      if (now > 0) g += `<rect x="${px + 0.6}" y="${f1(Y(now))}" width="${pw - 1.2}" height="${f1(Y0 + 12 - Y(now))}" style="fill:color-mix(in srgb,var(--physics) 10%,transparent)"/><line x1="${px}" x2="${px + pw}" y1="${f1(Y(now))}" y2="${f1(Y(now))}" style="stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`;
      g += `<line x1="${px}" x2="${px + pw}" y1="${Y0}" y2="${Y0}" style="stroke:var(--ink3);stroke-width:1"/>`;
      ['blue', 'pink'].forEach((k) => { const d = SPOT[k].f * now, cy = Y(d), spread = 3.4 + d * 0.35; g += `<ellipse cx="${px + pw / 2}" cy="${f1(cy)}" rx="${f1(spread + 1.5)}" ry="${f1(spread)}" style="fill:${SPOT[k].c};opacity:${now > 0 ? 0.78 : 0.5}"/>`; });
      // a ruler beside the strip, 0 at the start line
      g += `<rect x="${px + pw + 10}" y="${f1(Y(12.6))}" width="26" height="${f1(Y(-0.4) - Y(12.6))}" style="fill:var(--paper);stroke:var(--ink3);stroke-width:1"/>`;
      for (let c = 0; c <= 12; c++) g += `<line class="tick" x1="${px + pw + 10}" x2="${px + pw + (c % 2 ? 16 : 20)}" y1="${f1(Y(c))}" y2="${f1(Y(c))}"/>${c % 2 ? '' : `<text class="num" x="${px + pw + 34}" y="${f1(Y(c) + 4)}" text-anchor="end" style="font-size:9.5px">${c}</text>`}`;
      const labs = [{ y: Y0 + 4, t: 'start line' }];
      if (done) labs.push({ y: Y(spotAt(dye, s)) + 4, t: `${SPOT[dye].name} spot`, key: true }, { y: Y(s) + 4, t: 'solvent front' });
      labs.forEach((l, i) => { if (i) l.y = Math.min(l.y, labs[i - 1].y - 14); g += `<line x1="118" x2="${px - 3}" y1="${f1(l.y - 4)}" y2="${f1(l.y - 4)}" style="stroke:var(--ink3);stroke-width:.8"/><text${l.key ? ' class="key"' : ''} x="114" y="${f1(l.y)}" text-anchor="end">${l.t}</text>`; });
      svg.innerHTML = g;
      const d = spotAt(dye, s);
      svg.setAttribute('aria-label', done ? `The solvent stopped ${s} cm above the start line. The ${dye} spot is ${d.toFixed(1)} cm above the start line.` : `A strip of chromatography paper with a spot of purple ink on its start line, standing in solvent. The solvent will be stopped at ${s} cm.`);
      read.innerHTML = `<span>Solvent moved</span><b>${done ? `${s.toFixed(1)} cm` : '?'}</b><span>${SPOT[dye].name.replace(/^./, (x) => x.toUpperCase())} dye moved</span><b>${done ? `${d.toFixed(1)} cm` : '?'}</b>`;
      go.textContent = state === 'running' ? 'Running' : done ? 'Fresh paper' : 'Run it';
      go.disabled = off || state === 'running';
      note.textContent = done ? `Measured from the start line: the solvent moved ${s.toFixed(1)} cm and the ${dye} dye ${d.toFixed(1)} cm. Record it, or try a fresh paper.` : state === 'running' ? 'The solvent soaks up the paper, carrying the dyes.' : `Choose where to stop the solvent, then run it.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: s, y: spotAt(dye, s) } : null),
      at: (x) => ({ x, y: spotAt(dye, x) }),
      set(x) { if (!(x >= 2 && x <= 12)) return null; cancelAnimationFrame(raf); raf = 0; s = x; if (Number.isInteger(x)) st.set(x); state = 'done'; p = 1; draw(); return { x, y: spotAt(dye, x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.spotAt = spotAt;

  /* ---------- foilrig: tiny positive particles fired at gold foil, counted where they land ---------- */
  // Modelled on the gold foil experiment of 1909, simplified: a million particles are fired at foil a given number of
  // atoms thick. Each layer of atoms gives the same tiny chance of a nucleus in the way, so the number bounced back is
  // directly proportional to the thickness: 90 per million for every 1000 atoms. A small fixed error (up to 3%) is
  // added at each thickness (in steps of 500 atoms), as a real count would scatter.
  const FOIL_ERR = [0.03, -0.02, 0.025, -0.03, 0.015, -0.01, 0.02, -0.025, 0.01, -0.015, 0.02, -0.02, 0.025, -0.01, 0.015, -0.03, 0.01, -0.02, 0.03, -0.015, 0.02, -0.025, 0.01, -0.01];
  const foilBack = (T) => Math.round(0.09 * T * (1 + (FOIL_ERR[Math.round(T / 500) - 1] || 0)));
  const foilRow = (T) => ({ x: T, y: foilBack(T), on: 1000000 - foilBack(T) });
  const grp3 = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  S.rig('foilrig', (host, cfg, api) => {
    const W = 340, H = 220, still = S.reducedMotion();
    let T = cfg.T || 1000, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Thickness of the gold foil', fmt: (v) => `${grp3(v)} atoms`, min: 500, max: cfg.max || 6000, step: 500, value: T, minus: 'Thinner foil', plus: 'Thicker foil', onChange: (v) => { T = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Fire a million</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Tiny, fast, positively charged particles are fired at a thin gold foil in a vacuum. A screen all round the foil counts where each one lands. Modelled on the experiment of 1909 and simplified; a little scatter is added to each count.'));
    // sample tracks for the drawing: most go straight on, a few turn aside, one in a great many comes back
    const R = rngR(7), FX = 182, FY = 104, SX = 46;
    const tracks = [...Array(22)].map((_, i) => ({ y: FY - 15 + (i / 21) * 30 + (R() - 0.5) * 1.5, a: (R() - 0.5) * 0.05, d: R() * 0.35 }));
    tracks[4].a = -0.5; tracks[17].a = 0.65; tracks[10].a = 2.75; tracks[10].back = true; tracks[10].y = FY;
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1800, 0, 1);
      draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const r = foilRow(T), th = 2 + T / 1000;
      const ga = (13 * Math.PI) / 180, gx = f1(FX - 92 * Math.cos(ga)), gy = f1(92 * Math.sin(ga));
      let g = `<path d="M${gx} ${f1(FY - gy)}A92 92 0 1 1 ${gx} ${f1(FY + gy)}" style="fill:none;stroke:var(--line2);stroke-width:5"/>`;
      g += `<rect x="${SX - 34}" y="${FY - 16}" width="30" height="32" rx="3" style="fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="${SX - 6}" y="${FY - 4}" width="8" height="8" style="fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<text x="${SX - 19}" y="${FY + 34}" text-anchor="middle">source</text>`;
      // tracks: in to the foil, then on, aside or back
      if (state !== 'ready') {
        tracks.forEach((tk) => {
          const q = clamp((p - tk.d) / 0.65, 0, 1); if (q <= 0) return;
          const inLen = FX - SX, outLen = 84, tot = inLen + outLen, s = q * tot;
          const y0 = tk.back ? FY : tk.y;
          const cls = tk.back ? 'stroke:var(--shu);stroke-width:2' : Math.abs(tk.a) > 0.2 ? 'stroke:var(--ink);stroke-width:1.3' : 'stroke:color-mix(in srgb,var(--ink) 35%,var(--paper));stroke-width:1';
          const sx2 = SX + Math.min(s, inLen);
          let d = `M${SX} ${f1(y0)}L${f1(sx2)} ${f1(y0)}`;
          let hx = sx2, hy = y0;
          if (s > inLen) { const L = Math.min(s - inLen, outLen); hx = FX + L * Math.cos(tk.a); hy = y0 + L * Math.sin(tk.a); d += `L${f1(hx)} ${f1(hy)}`; }
          g += `<path d="${d}" style="fill:none;${cls}"/>`;
          if (q < 1) g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="2.4" style="fill:${tk.back ? 'var(--shu)' : 'var(--ink)'}"/>`;
          else if (Math.abs(tk.a) > 0.2) g += `<circle cx="${f1(hx)}" cy="${f1(hy)}" r="3" style="fill:${tk.back ? 'var(--shu)' : 'var(--ink)'}"/>`;
        });
      }
      g += `<rect x="${f1(FX - th / 2)}" y="${FY - 46}" width="${f1(th)}" height="92" style="fill:color-mix(in srgb,var(--chemistry) 60%,var(--paper));stroke:var(--ink2);stroke-width:1"/>`;
      g += `<text class="halo" x="${FX}" y="${FY - 54}" text-anchor="middle">gold foil</text><text class="halo" x="${FX}" y="212" text-anchor="middle">screen all round</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Particles fired from a source at gold foil ${T} atoms thick, inside a ring shaped screen.${state === 'done' ? ` Almost all went straight through; ${r.y} in a million bounced back.` : ''}`);
      const done = state === 'done';
      read.innerHTML = `<span>Foil</span><b>${grp3(T)} atoms thick</b><span>Fired</span><b>1 000 000</b><span>Went on through</span><b>${done ? grp3(r.on) : state === 'running' ? 'counting' : 'not yet'}</b><span>Bounced back</span><b>${done ? grp3(r.y) : state === 'running' ? 'counting' : 'not yet'}</b>`;
      go.textContent = done ? 'Start again' : state === 'running' ? 'Firing' : 'Fire a million';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Choose the thickness of the foil, then fire.' : state === 'running' ? 'Most particles pass straight through the foil.' : `Almost all went straight through, but ${r.y} in a million bounced back. Record it, or change the thickness.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? foilRow(T) : null),
      at: (x) => ({ x, y: foilBack(x) }),
      set(x) { if (!(x >= 500 && x <= 20000)) return null; cancelAnimationFrame(raf); raf = 0; T = x; st.set(clamp(Math.round(x / 500) * 500, 500, cfg.max || 6000)); state = 'done'; p = 1; draw(); return foilRow(x); },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.foilBack = foilBack;

  /* ---------- chainrig: a chain of carbon atoms, with hydrogen atoms in every other place ---------- */
  // The rule given for this investigation: each carbon atom joins to four other atoms, and each hydrogen atom to one.
  // A chain of n carbon atoms then holds 2n + 2 hydrogen atoms (the alkanes, met in Upper Secondary Chemistry).
  // Counted, not measured, so there is no error. Drawn space filling: atoms that touch are joined.
  const ALK = ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane', 'nonane', 'decane', 'undecane', 'dodecane'];
  const chainRow = (n) => ({ x: n, y: 2 * n + 2, all: 3 * n + 2, name: ALK[n - 1] || '' });
  S.rig('chainrig', (host, cfg, api) => {
    const W = 340, H = 150, max = cfg.max || 12;
    let n = clamp(cfg.n || 1, 1, max), off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg at-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Carbon atoms in the chain', fmt: (v) => `${v}`, min: 1, max, step: 1, value: n, minus: 'One fewer carbon atom', plus: 'One more carbon atom', onChange: (v) => { n = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'The rule for these chains: each carbon atom (C) joins to four other atoms, and each hydrogen atom (H) joins to one. Atoms drawn touching are joined.'));
    function draw() {
      const rC = 12, rH = 7.5, dCC = 0.95 * 2 * rC, dCH = 0.9 * (rC + rH);
      const width = (n - 1) * dCC + 2 * (dCH + rH), k = Math.min(1.5, 316 / width), cy = 70;
      const x0 = 170 - (k * (n - 1) * dCC) / 2;
      const atoms = [];
      for (let i = 0; i < n; i++) {
        const x = x0 + k * i * dCC;
        atoms.push(['H', x, cy - k * dCH], ['H', x, cy + k * dCH]);
      }
      atoms.push(['H', x0 - k * dCH, cy], ['H', x0 + k * (n - 1) * dCC + k * dCH, cy]);
      for (let i = 0; i < n; i++) atoms.push(['C', x0 + k * i * dCC, cy]);
      let g = '';
      atoms.forEach(([e, x, y]) => {
        const r = k * (e === 'C' ? rC : rH);
        g += `<circle class="a${e}" cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/><text class="as ${e === 'H' ? 'dk' : 'lt'}" x="${f1(x)}" y="${f1(y + 0.5)}" style="font-size:${f1(Math.min(12.5, 9 + k * 2))}px">${e}</text>`;
      });
      const rw = chainRow(n);
      g += `<text x="170" y="140" text-anchor="middle">${rw.name ? `${rw.name.replace(/^./, (c) => c.toUpperCase())}: ` : ''}a chain of ${n} carbon atom${n === 1 ? '' : 's'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A molecule with ${n} carbon atom${n === 1 ? '' : 's'} in a chain and ${rw.y} hydrogen atoms around it.`);
      read.innerHTML = `<span>Carbon atoms</span><b>${n}</b><span>Hydrogen atoms</span><b>${rw.y}</b><span>Formula</span><b class="w" style="font:600 15px var(--text)">${n === 1 ? 'C' : `C<sub>${n}</sub>`}H<sub>${rw.y}</sub></b>`;
    }
    draw();
    return {
      read: () => chainRow(n),
      at: (x) => (Number.isInteger(x) && x >= 1 ? chainRow(x) : null),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > max) return null; n = x; st.set(n); draw(); return chainRow(x); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  /* ---------- doorrig: a heavy door pulled open with a newton meter at different distances from the hinge ---------- */
  // The door needs a turning effect of 1400 N cm to open, the same door as the Turning forces lesson (Studio.DOOR_NEED),
  // so the smallest force that opens it is 1400 ÷ distance. Pulled slowly at right angles, the meter is read to the
  // nearest newton as the door just starts to move; each distance carries a small fixed error, as a class's would.
  const DOOR_K = 1400;
  const DOORE = { 10: 2, 20: -1, 30: 0.3, 40: 0, 50: 1, 60: -0.3, 70: 0, 80: 0.5 };
  const doorF = (d) => Math.round(DOOR_K / d + (DOORE[d] || 0));
  S.rig('doorrig', (host, cfg, api) => {
    const W = 340, H = 236, HX = 40, HY = 186, SC = 3.2, still = S.reducedMotion(), fc = S.fc;
    let d = cfg.d || 40, state = 'ready', F = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg fc-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Where the newton meter is hooked, from the hinge', fmt: (v) => `${v} cm`, min: 10, max: 80, step: 10, value: d, minus: 'Nearer the hinge', plus: 'Further from the hinge', onChange: (v) => { d = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Pull slowly</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A heavy door, 80 cm wide, seen from above. The newton meter is pulled at right angles to the door, more and more firmly, and read to the nearest newton at the moment the door starts to move. Each reading carries a small error, as a real one would.'));
    const need = () => (cfg.exact || !(d in DOORE) ? Math.round(DOOR_K / d) : doorF(d));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; F = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      const p = clamp((now - t0) / 1500, 0, 1);
      F = need() * p;
      if (p >= 1) { raf = 0; state = 'moved'; F = need(); draw(); api.changed(); return; }
      draw(); raf = requestAnimationFrame(frame);
    }
    go.addEventListener('click', () => {
      if (off || state === 'pulling') return;
      if (state === 'moved') { reset(); return; }
      state = 'pulling'; api.changed();
      if (still) { F = need(); state = 'moved'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const ang = state === 'moved' ? 7 : 0, a = (-ang * Math.PI) / 180, len = 80 * SC, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
      const px = HX + d * SC * dx, py = HY + d * SC * dy;
      let g = `<rect class="wall" x="0" y="${HY - 7}" width="${HX - 7}" height="14"/><rect class="wall" x="${HX + len + 7}" y="${HY - 7}" width="${W - HX - len - 7}" height="14"/>`;
      // floor marks along the closed door, below it, every 10 cm from the hinge
      for (let c = 10; c <= 80; c += 10) g += `<line class="ruler" x1="${HX + c * SC}" y1="${HY + 9}" x2="${HX + c * SC}" y2="${HY + (c % 20 === 0 ? 16 : 13)}"/>` + (c % 20 === 0 ? `<text class="num" x="${HX + c * SC}" y="${HY + 30}" text-anchor="middle" style="font-size:11px">${c} cm</text>` : '');
      g += `<path class="door" d="M${f1(HX + nx * 4)} ${f1(HY + ny * 4)}L${f1(HX + len * dx + nx * 4)} ${f1(HY + len * dy + ny * 4)}L${f1(HX + len * dx - nx * 4)} ${f1(HY + len * dy - ny * 4)}L${f1(HX - nx * 4)} ${f1(HY - ny * 4)}Z"/><circle class="hinge" cx="${HX}" cy="${HY}" r="5"/>`;
      g += `<text class="halo" x="${HX - 6}" y="${HY + 30}" text-anchor="middle">hinge</text>`;
      // the newton meter, hooked on and pulled straight out from the door
      const hx = px - nx * 5, hy = py - ny * 5, top = 28, bodyTop = 52, bodyBot = 132, bx = hx;
      g += `<line class="hook" x1="${f1(hx)}" y1="${f1(hy)}" x2="${f1(bx)}" y2="${bodyBot}"/>`;
      g += `<rect class="body" x="${f1(bx - 11)}" y="${bodyTop}" width="22" height="${bodyBot - bodyTop}" rx="5"/>`;
      const s0 = bodyBot - 8, s1 = bodyTop + 8, Ys = (v) => s0 - (s0 - s1) * clamp(v, 0, 150) / 150;
      for (let v = 0; v <= 150; v += 25) g += `<line class="tk${v % 50 === 0 ? ' big' : ''}" x1="${f1(bx - 6)}" y1="${f1(Ys(v))}" x2="${f1(bx + (v % 50 === 0 ? 6 : 3))}" y2="${f1(Ys(v))}"/>`;
      g += `<path class="ptr" d="M${f1(bx - 9)} ${f1(Ys(F) - 3)}L${f1(bx - 3)} ${f1(Ys(F))}L${f1(bx - 9)} ${f1(Ys(F) + 3)}Z"/>`;
      g += `<line class="hook" x1="${f1(bx)}" y1="${bodyTop}" x2="${f1(bx)}" y2="${top + 8}"/>` + fc.arrow(bx, top + 10, bx, top - 6, 'push');
      const right = bx < W - 92, lx = bx + (right ? 18 : -18);
      g += `<text class="key" x="${f1(lx)}" y="${f1(Ys(F) + 5)}" text-anchor="${right ? 'start' : 'end'}">${state === 'ready' ? '0 N' : `${Math.round(F)} N`}</text>`;
      g += `<text class="halo" x="${f1(lx)}" y="${top + 4}" text-anchor="${right ? 'start' : 'end'}">pull</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A door 80 cm wide, hinged at one end, seen from above, with a newton meter hooked on ${d} cm from the hinge.${state === 'moved' ? ` The door started to move when the meter read ${F} N.` : ''}`);
      const done = state === 'moved';
      read.innerHTML = `<span>Distance from the hinge</span><b>${d} cm</b><span>Newton meter</span><b>${state === 'ready' ? 'not yet pulled' : `${Math.round(F)} N`}</b><span>The door</span><b class="w" style="font:600 15px var(--text)">${done ? 'just started to move' : state === 'pulling' ? 'not moving yet' : 'shut'}</b>`;
      go.textContent = done ? 'Let go' : state === 'pulling' ? 'Pulling' : 'Pull slowly';
      go.disabled = off || state === 'pulling';
      note.textContent = state === 'ready' ? 'Choose where to hook the meter, then pull slowly.' : state === 'pulling' ? 'Pulling more and more firmly.' : `The door started to move at ${F} N. Record it, or move the meter.`;
    }
    draw();
    return {
      read: () => (state === 'moved' ? { x: d, y: F } : null),
      at: (x) => ({ x, y: x in DOORE ? doorF(x) : Math.round(DOOR_K / x) }),
      set(x) { if (!(x >= 5 && x <= 80)) return null; cancelAnimationFrame(raf); raf = 0; d = Math.round(x * 10) / 10; st.set(clamp(Math.round(d / 10) * 10, 10, 80)); F = Math.round(DOOR_K / d); state = 'moved'; draw(); return { x: d, y: F }; },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'pulling'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.doorF = doorF;

  /* ---------- bouncerig: a ball dropped from a chosen height, its bounce read against a 2 m rule ---------- */
  // Each bounce keeps the same fraction of the height: 0.6 on a hard floor and 0.3 on carpet, modelled on a rubber ball,
  // not measured. The bounce is read to the nearest centimetre at the bottom of the ball, from a video paused at the top,
  // and each drop height carries a small fixed error, as a class's readings would. Air resistance is left out.
  const FLOORS = { hard: { name: 'a hard floor', k: 0.6, err: { 20: 0.4, 40: -0.6, 60: 0.8, 80: -0.4, 100: 1.2, 120: -1, 140: 0.6, 160: -1.4, 180: 1, 200: -0.6 } },
    carpet: { name: 'carpet', k: 0.3, err: { 20: -0.4, 40: 0.5, 60: -0.6, 80: 0.6, 100: -0.8, 120: 0.4, 140: -1, 160: 0.8, 180: -0.4, 200: 1 } } };
  const bounceOf = (fl, h) => { const F = FLOORS[fl] || FLOORS.hard; return Math.round(F.k * h + (F.err[h] || 0)); };
  S.rig('bouncerig', (host, cfg, api) => {
    const W = 340, H = 276, FY = 254, PX = 1.1, BX = 140, R = 8, RX = 214, still = S.reducedMotion();
    const fl = FLOORS[cfg.floor] ? cfg.floor : 'hard', FL = FLOORS[fl];
    let h = cfg.h || 100, b = 0, state = 'ready', y = h, sq = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Drop it from a height of', fmt: (v) => `${v} cm`, min: 20, max: 200, step: 20, value: h, minus: 'Lower', plus: 'Higher', onChange: (v) => { h = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Drop it</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `A rubber ball dropped onto ${FL.name} beside two metre rules. A phone films each bounce, and the video is paused at the top, so the bounce can be read to the nearest centimetre from the bottom of the ball. Modelled, not measured, with a small error on each reading.`));
    const bnc = () => (cfg.exact || !(h in FL.err) ? Math.round(FL.k * h) : bounceOf(fl, h));
    const Y = (cm) => FY - cm * PX;
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; y = h; sq = 0; b = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      const t = (now - t0) / 1000, tf = 0.25 + Math.sqrt(h) * 0.05, tu = 0.22 + Math.sqrt(b) * 0.05, ts = 0.12;
      if (t < tf) { const p = t / tf; y = h * (1 - p * p); sq = 0; }
      else if (t < tf + ts) { y = 0; sq = Math.sin(((t - tf) / ts) * Math.PI); }
      else if (t < tf + ts + tu) { const p = (t - tf - ts) / tu; y = b * (1 - (1 - p) * (1 - p)); sq = 0; }
      else { y = b; sq = 0; raf = 0; state = 'done'; draw(); api.changed(); return; }
      draw(); raf = requestAnimationFrame(frame);
    }
    go.addEventListener('click', () => {
      if (off || state === 'falling') return;
      if (state === 'done') { reset(); return; }
      b = bnc(); state = 'falling'; api.changed();
      if (still) { y = b; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      let g = '';
      // the floor
      if (fl === 'carpet') { g += `<rect x="20" y="${FY}" width="300" height="12" style="fill:color-mix(in srgb,var(--shu) 22%,var(--paper))"/>`; for (let x = 22; x < 320; x += 5) g += `<line x1="${x}" y1="${FY}" x2="${x + 1.5}" y2="${FY + 4}" style="stroke:color-mix(in srgb,var(--shu) 50%,var(--paper));stroke-width:1"/>`; }
      else { g += `<rect x="20" y="${FY}" width="300" height="12" style="fill:color-mix(in srgb,var(--ink) 12%,var(--paper))"/>`; for (let x = 20; x <= 320; x += 50) g += `<line x1="${x}" y1="${FY}" x2="${x}" y2="${FY + 12}" style="stroke:var(--line2);stroke-width:1"/>`; }
      g += `<line x1="20" y1="${FY}" x2="320" y2="${FY}" style="stroke:var(--ink2);stroke-width:1.4"/>`;
      // two metre rules, end to end, marked every 10 cm
      g += `<rect x="${RX}" y="${f1(Y(200))}" width="18" height="${f1(200 * PX)}" style="fill:color-mix(in srgb,#D9B95E 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
      g += `<line x1="${RX}" y1="${f1(Y(100))}" x2="${RX + 18}" y2="${f1(Y(100))}" style="stroke:var(--ink2);stroke-width:1.2"/>`;
      for (let c = 0; c <= 200; c += 10) g += `<line class="tick" x1="${RX}" y1="${f1(Y(c))}" x2="${RX + (c % 50 === 0 ? 10 : 6)}" y2="${f1(Y(c))}"/>` + (c % 50 === 0 && c ? `<text class="num" x="${RX + 24}" y="${f1(Y(c) + 4)}">${c} cm</text>` : '');
      // where it was let go, and, once paused, the top of the bounce
      const ghost = state !== 'ready';
      if (ghost) g += `<circle cx="${BX}" cy="${f1(Y(h) - R)}" r="${R}" style="fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:3 3"/><line x1="${BX + 12}" y1="${f1(Y(h))}" x2="${RX}" y2="${f1(Y(h))}" style="stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`;
      if (state === 'done') g += `<line x1="${BX - 30}" y1="${f1(Y(b))}" x2="${RX}" y2="${f1(Y(b))}" style="stroke:var(--shu);stroke-width:1.4;stroke-dasharray:5 3"/><text class="key halo" x="${BX - 34}" y="${f1(Y(b) + 4)}" text-anchor="end">${b} cm</text>`;
      g += `<text class="halo" x="${BX - 34}" y="${f1(Y(h) + 4)}" text-anchor="end"${state === 'done' && Math.abs(Y(h) - Y(b)) < 16 ? ' style="opacity:0"' : ''}>${h} cm</text>`;
      // the ball, squashed for an instant as it hits the floor
      const rx = R * (1 + 0.35 * sq), ry = R * (1 - 0.35 * sq);
      g += `<ellipse cx="${BX}" cy="${f1(Y(y) - ry)}" rx="${f1(rx)}" ry="${f1(ry)}" style="fill:var(--shu);stroke:var(--ink);stroke-width:1.2"/>`;
      svg.innerHTML = g;
      const done = state === 'done';
      svg.setAttribute('aria-label', `A ball dropped from ${h} cm onto ${FL.name}, beside two metre rules.${done ? ` It bounced to ${b} cm.` : ''}`);
      read.innerHTML = `<span>Dropped from</span><b>${h} cm</b><span>Bounced to</span><b>${done ? `${b} cm` : state === 'falling' ? 'watching' : 'not yet dropped'}</b>`;
      go.textContent = done ? 'Pick it up' : state === 'falling' ? 'Bouncing' : 'Drop it';
      go.disabled = off || state === 'falling';
      note.textContent = state === 'ready' ? 'Choose the height, then drop the ball.' : state === 'falling' ? 'Watch the top of the bounce.' : `Paused at the top: it bounced to ${b} cm. Record it, or change the height.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: h, y: b } : null),
      at: (x) => ({ x, y: x in FL.err ? bounceOf(fl, x) : Math.round(FL.k * x) }),
      set(x) { if (!(x >= 10 && x <= 200)) return null; cancelAnimationFrame(raf); raf = 0; h = Math.round(x); st.set(clamp(Math.round(h / 20) * 20, 20, 200)); b = Math.round(FL.k * h); y = b; state = 'done'; draw(); return { x: h, y: b }; },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'falling'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.bounceOf = bounceOf;
  /* ---------- springrig: a spring loaded with 1 N weights, its pointer read against a rule ---------- */
  // The spring stretches 1.5 cm for each newton up to 6 N, its limit of proportionality (beyond Lower Secondary). The
  // pointer reads 10.0 cm with no load, and is read to the nearest millimetre with a small fixed error at each load.
  const SPRING_K = 1.5, SPRING_0 = 10.0;
  const SPE = { 0: 0, 1: 0.1, 2: -0.1, 3: 0, 4: 0.1, 5: -0.1, 6: 0.1 };
  const springPos = (L) => Math.round((SPRING_0 + SPRING_K * L + (SPE[L] || 0)) * 10) / 10;
  const springRow = (L) => { const pos = springPos(L); return { x: L, pos, y: Math.round((pos - SPRING_0) * 10) / 10 }; };
  /** The spring, rule and weights as SVG: the pointer at pos cm on the rule, n weights on the hanger. */
  function springSVG(o) { // { pos, n, x0 (left of the drawing), top, px (px per cm), label }
    const x0 = o.x0 || 0, top = o.top || 22, PX = o.px || 8.6, Y = (cm) => top + cm * PX, cx = x0 + 70, RX = x0 + 112;
    let g = `<rect x="${x0 + 20}" y="${top - 10}" width="${RX - x0}" height="8" rx="2" style="fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
    // the rule, 0 to 25 cm, marked every centimetre
    g += `<rect x="${RX}" y="${top}" width="16" height="${f1(25 * PX)}" style="fill:color-mix(in srgb,#D9B95E 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
    for (let c = 0; c <= 25; c++) g += `<line class="tick" x1="${RX}" y1="${f1(Y(c))}" x2="${RX + (c % 5 === 0 ? 9 : 5)}" y2="${f1(Y(c))}"/>` + (c % 5 === 0 ? `<text class="num" x="${RX + 21}" y="${f1(Y(c) + 4)}">${c}</text>` : '');
    if (o.label !== false) g += `<text class="num" x="${RX + 21}" y="${f1(Y(25) + 18)}">cm</text>`;
    // the spring: a zigzag from the clamp down to the pointer
    const yb = Y(o.pos) - 4, turns = 16, sp = (yb - top - 8) / turns;
    let d = `M${cx} ${top}V${top + 4}`;
    for (let i = 0; i < turns; i++) d += `L${i % 2 ? cx - 9 : cx + 9} ${f1(top + 4 + sp * (i + 0.5))}`;
    d += `L${cx} ${f1(yb)}`;
    g += `<path class="spring" d="${d}" style="fill:none;stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round"/>`;
    // the pointer, level with the reading, and the hanger with its weights
    g += `<line x1="${cx}" y1="${f1(Y(o.pos))}" x2="${RX - 1}" y2="${f1(Y(o.pos))}" style="stroke:var(--shu);stroke-width:2"/><path d="M${RX - 1} ${f1(Y(o.pos) - 3)}L${RX + 3} ${f1(Y(o.pos))}L${RX - 1} ${f1(Y(o.pos) + 3)}Z" style="fill:var(--shu)"/>`;
    g += `<line x1="${cx}" y1="${f1(Y(o.pos))}" x2="${cx}" y2="${f1(Y(o.pos) + 12)}" style="stroke:var(--ink2);stroke-width:1.6"/>`;
    for (let i = 0; i < o.n; i++) { const yy = Y(o.pos) + 12 + i * 7.5; g += `<rect x="${cx - 17}" y="${f1(yy)}" width="34" height="6.5" rx="1.5" style="fill:color-mix(in srgb,var(--ink) 45%,var(--paper));stroke:var(--ink);stroke-width:1"/>`; }
    g += `<line x1="${cx - 10}" y1="${f1(Y(o.pos) + 12 + o.n * 7.5)}" x2="${cx + 10}" y2="${f1(Y(o.pos) + 12 + o.n * 7.5)}" style="stroke:var(--ink2);stroke-width:2;stroke-linecap:round"/>`;
    return g;
  }
  S.rig('springrig', (host, cfg, api) => {
    const W = 340, H = 300, max = cfg.max || 6;
    let L = cfg.L || 0, off = false, exact = false;
    const row = () => { if (!exact) return springRow(L); const pos = Math.round((SPRING_0 + SPRING_K * L) * 10) / 10; return { x: L, pos, y: Math.round((pos - SPRING_0) * 10) / 10 }; };
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Load on the spring', fmt: (v) => `${v} N`, min: 0, max, step: 1, value: L, minus: 'Take a weight off', plus: 'Add a weight', onChange: (v) => { L = v; exact = false; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'A spring hangs from a clamp beside a rule. Each weight on the hanger is 1 N; the hanger itself is light. The pointer is read to the nearest millimetre, with your eye level with it. Each reading carries a small error, as a real one would.'));
    function draw() {
      const r = row();
      let g = springSVG({ pos: r.pos, n: L, x0: 60 });
      g += `<text class="key halo" x="104" y="${f1(22 + r.pos * 8.6 + 4)}" text-anchor="end">${r.pos.toFixed(1)} cm</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A spring with ${L} weight${L === 1 ? '' : 's'} of 1 N on its hanger. Its pointer reads ${r.pos.toFixed(1)} cm on the rule.`);
      read.innerHTML = `<span>Load</span><b>${L} N</b><span>Pointer reading</span><b>${r.pos.toFixed(1)} cm</b><span>Reading with no load</span><b>${SPRING_0.toFixed(1)} cm</b><span>Extension</span><b>${r.y.toFixed(1)} cm</b>`;
    }
    draw();
    return {
      read: () => row(),
      at: (x) => springRow(x),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > max) return null; L = x; exact = true; st.set(x); draw(); return row(); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.springRow = springRow;
  /** Still figure: the spring loaded to 8 N, past its limit, then with the weights taken off. */
  S.widget('springfig', (host) => {
    const g = springSVG({ pos: 23.6, n: 8, x0: 20, top: 22, px: 7, label: false }) + springSVG({ pos: 11.2, n: 0, x0: 180, top: 22, px: 7, label: false })
      + `<text class="key halo" x="68" y="${f1(22 + 23.6 * 7 + 4)}" text-anchor="end">23.6 cm</text><text class="key halo" x="228" y="${f1(22 + 11.2 * 7 + 4)}" text-anchor="end">11.2 cm</text>`
      + `<text class="key" x="90" y="284" text-anchor="middle">8 N on</text><text class="key" x="250" y="284" text-anchor="middle">all taken off</text>`;
    host.appendChild(el('div', 'rg', `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 292" role="img" aria-label="Left: the spring with 8 N on it, its pointer at 23.6 cm. Right: the same spring with every weight taken off, its pointer at 11.2 cm instead of 10.0 cm.">${g}</svg></div>`));
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- depthrig: a pressure sensor lowered into a tall tank of water or salty water ---------- */
  // The sensor is zeroed at the surface, so it reads the extra pressure from the liquid above it: depth × density ×
  // 10 N per kilogram, 0.01 N/cm² for each centimetre of water and 0.012 for salty water of 1.2 g/cm³. Readings to the
  // nearest 0.01 N/cm² with a small fixed error at each depth. Modelled, not measured.
  const LIQ = { water: { name: 'water', rho: 1.0, err: { 10: 0, 20: 0.01, 30: 0, 40: -0.01, 50: 0, 60: 0.01, 70: 0, 80: -0.01, 90: 0.01, 100: 0 } },
    salty: { name: 'salty water', rho: 1.2, err: { 10: 0.01, 20: 0, 30: -0.01, 40: 0, 50: 0.01, 60: 0, 70: -0.01, 80: 0.01, 90: 0, 100: -0.01 } } };
  const depthP = (liq, d) => { const Q = LIQ[liq] || LIQ.water; return Math.round((Q.rho * d / 100 + (Q.err[d] || 0)) * 100) / 100; };
  S.rig('depthrig', (host, cfg, api) => {
    const W = 340, H = 262, TY = 42, PX = 2, TX0 = 34, TX1 = 214;
    const liq = LIQ[cfg.liquid] ? cfg.liquid : 'water', Q = LIQ[liq];
    let d = cfg.d || 0, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Depth of the sensor below the surface', fmt: (v) => `${v} cm`, min: 0, max: 100, step: 10, value: d, minus: 'Raise the sensor', plus: 'Lower the sensor', onChange: (v) => { d = v; exact = false; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `A pressure sensor on a rod is lowered into a tall tank of ${Q.name}${liq === 'salty' ? ', so salty that 1 cm³ has a mass of 1.2 g' : ''}. It was zeroed at the surface, so it reads only the extra pressure from the liquid above it, to the nearest 0.01 N/cm². Modelled, not measured, with a small error on each reading.`));
    const P = () => (exact || !(d in Q.err) ? Math.round(Q.rho * d) / 100 : depthP(liq, d));
    function draw() {
      const p = P(), sy = TY + d * PX;
      let g = `<rect x="${TX0}" y="${TY}" width="${TX1 - TX0}" height="${f1(108 * PX)}" style="fill:color-mix(in srgb,var(--physics) ${liq === 'salty' ? 20 : 11}%,var(--paper))"/>`;
      g += `<path d="M${TX0} ${TY - 14}V${f1(TY + 108 * PX)}H${TX1}V${TY - 14}" style="fill:none;stroke:var(--ink2);stroke-width:2.4;stroke-linejoin:round"/>`;
      g += `<line x1="${TX0}" y1="${TY}" x2="${TX1}" y2="${TY}" style="stroke:var(--physics);stroke-width:1.4"/>`;
      // a depth scale down the inside of the tank, every 10 cm
      for (let c = 0; c <= 100; c += 10) g += `<line class="tick" x1="${TX0}" y1="${TY + c * PX}" x2="${TX0 + (c % 50 === 0 ? 12 : 7)}" y2="${TY + c * PX}"/>` + (c % 20 === 0 && c ? `<text class="num" x="${TX0 + 16}" y="${TY + c * PX + 4}">${c} cm</text>` : '');
      // the rod and the sensor
      const sx = 124;
      g += `<line x1="${sx}" y1="8" x2="${sx}" y2="${f1(sy - 7)}" style="stroke:var(--ink3);stroke-width:4;stroke-linecap:round"/>`;
      g += `<rect x="${sx - 12}" y="${f1(sy - 8)}" width="24" height="10" rx="2" style="fill:var(--ink2)"/><line x1="${sx - 10}" y1="${f1(sy + 2)}" x2="${sx + 10}" y2="${f1(sy + 2)}" style="stroke:var(--shu);stroke-width:2.4"/>`;
      g += `<path d="M${sx} 14H246V96" style="fill:none;stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:3 3"/>`;
      // the display
      g += `<rect x="226" y="96" width="104" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="234" y="104" width="88" height="30" rx="4" class="lcd"/><text class="lcdt" x="314" y="125" text-anchor="end">${p.toFixed(2)}</text><text x="278" y="148" text-anchor="middle" style="font-size:11px">N/cm²</text>`;
      g += `<text class="halo" x="${TX1 - 8}" y="${TY + 18}" text-anchor="end">${Q.name}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A tall tank of ${Q.name} with a pressure sensor ${d} cm below the surface. The display reads ${p.toFixed(2)} N/cm².`);
      read.innerHTML = `<span>Depth</span><b>${d} cm</b><span>Extra pressure</span><b>${p.toFixed(2)} N/cm²</b>`;
    }
    draw();
    return {
      read: () => ({ x: d, y: P() }),
      at: (x) => ({ x, y: x in Q.err ? depthP(liq, x) : Math.round(Q.rho * x) / 100 }),
      set(x) { if (!(x >= 0 && x <= 100)) return null; d = Math.round(x); exact = true; st.set(clamp(Math.round(d / 10) * 10, 0, 100)); draw(); return { x: d, y: P() }; },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.depthP = depthP;

  /* ---------- canrig: a can of hot water left to cool for 10 minutes from a chosen starting temperature ---------- */
  // The can follows the cans model in widgets/radiation.js (Studio.canTemp): 330 g of water, lid on, still air at
  // 30 °C, losing heat to the air and by radiation. The fall in 10 minutes is read on a digital thermometer to the
  // nearest 0.1 °C, with a small fixed error at each starting temperature. Modelled, not measured.
  const CANR = { black: { name: 'dull black', err: { 40: 0, 50: 0.1, 60: -0.1, 70: 0, 80: 0.1, 90: -0.1 } },
    shiny: { name: 'shiny silver', err: { 40: 0.1, 50: 0, 60: 0.1, 70: -0.1, 80: 0, 90: 0.1 } } };
  const canEnd = (s, t0) => (S.canTemp ? S.canTemp(s, t0, 10) : t0 - (s === 'shiny' ? 0.063 : 0.135) * (t0 - 30));
  const canRow = (s, t0, exact) => {
    const fall = Math.round((t0 - canEnd(s, t0) + (exact ? 0 : (CANR[s].err[t0] || 0))) * 10) / 10;
    return { x: t0, end: Math.round((t0 - fall) * 10) / 10, y: fall };
  };
  S.rig('canrig', (host, cfg, api) => {
    const W = 340, H = 236, s = CANR[cfg.surface] ? cfg.surface : 'black', C = CANR[s], still = S.reducedMotion();
    let t0 = cfg.t0 || 80, state = 'ready', t = 0, raf = 0, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Fill it with water at', fmt: (v) => `${v} °C`, min: 40, max: 90, step: 10, value: t0, minus: 'Cooler water', plus: 'Hotter water', onChange: (v) => { t0 = v; exact = false; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Start the clock</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `A ${C.name} can with a lid, holding 330 g of water, on a mat in a still room at 30 °C. The clock starts when the thermometer reads the starting temperature. The thermometer reads to 0.1 °C. Modelled, not measured, with a small error on each reading.`));
    const res = () => canRow(s, t0, exact || !(t0 in C.err));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; t = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      t = Math.min(600, ((now - frame.t0) / 2400) * 600);
      draw();
      if (t < 600) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; t = 0; api.changed();
      if (still) { t = 600; state = 'done'; draw(); api.changed(); return; }
      frame.t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    const black = 'light-dark(color-mix(in srgb,var(--ink) 90%,var(--paper)),var(--on))';
    const silver = 'light-dark(color-mix(in srgb,var(--ink) 9%,var(--paper)),color-mix(in srgb,var(--ink) 80%,var(--paper)))';
    const band = 'light-dark(color-mix(in srgb,var(--ink) 30%,var(--paper)),color-mix(in srgb,var(--ink) 52%,var(--paper)))';
    const glint = 'light-dark(var(--paper),var(--ink))';
    function draw() {
      const r = res(), shown = state === 'ready' ? t0 : Math.round((t0 - r.y * (1 - Math.exp(-2.2 * t / 600)) / (1 - Math.exp(-2.2))) * 10) / 10;
      const temp = state === 'done' ? r.end : shown, mm = Math.floor(t / 60), ss = Math.floor(t % 60);
      const L = 56, CX = L + 34, TOP = 82, BOT = 200;
      let g = `<line class="bench" x1="16" y1="${BOT + 8}" x2="324" y2="${BOT + 8}"/>`;
      g += `<text x="16" y="24">The room is at 30 °C</text>`;
      // the can, its lid, and the thermometer probe through the lid
      g += `<path d="M${L} ${TOP}V${BOT}A34 7 0 0 0 ${L + 68} ${BOT}V${TOP}" style="fill:${s === 'black' ? black : silver};stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round"/>`;
      if (s === 'shiny') g += `<rect x="${L + 9}" y="${TOP + 1}" width="6" height="${BOT - TOP + 4}" style="fill:${band}"/><rect x="${L + 20}" y="${TOP + 1}" width="5" height="${BOT - TOP + 5}" style="fill:${glint}"/><rect x="${L + 50}" y="${TOP + 1}" width="4" height="${BOT - TOP + 4}" style="fill:${band}"/>`;
      g += `<ellipse cx="${CX}" cy="${TOP}" rx="34" ry="7" style="fill:${s === 'black' ? black : silver};stroke:var(--ink2);stroke-width:1.2"/>`;
      g += `<rect x="${CX - 24}" y="${TOP - 11}" width="48" height="9" rx="2" style="fill:var(--bg2);stroke:var(--ink2);stroke-width:1.1"/>`;
      g += `<line x1="${CX + 10}" y1="${TOP - 40}" x2="${CX + 10}" y2="${BOT - 30}" style="stroke:var(--ink3);stroke-width:3;stroke-linecap:round"/>`;
      g += `<path d="M${CX + 10} ${TOP - 40}V${TOP - 52}H${196}V${TOP - 40}" style="fill:none;stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:3 3"/>`;
      // the thermometer's display and the stopwatch
      g += `<rect x="176" y="${TOP - 40}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP - 32}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP - 11}" text-anchor="end">${temp.toFixed(1)} °C</text><text x="246" y="${TOP + 12}" text-anchor="middle" style="font-size:11px">thermometer</text>`;
      g += `<rect x="176" y="${TOP + 34}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP + 42}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP + 63}" text-anchor="end">${mm}:${String(ss).padStart(2, '0')}</text><text x="246" y="${TOP + 86}" text-anchor="middle" style="font-size:11px">minutes and seconds</text>`;
      svg.innerHTML = g;
      const done = state === 'done';
      svg.setAttribute('aria-label', `A ${C.name} can of water, filled at ${t0} °C, with a thermometer through its lid and a stopwatch.${done ? ` After 10 minutes it reads ${r.end.toFixed(1)} °C.` : ''}`);
      read.innerHTML = `<span>Started at</span><b>${t0.toFixed(1)} °C</b><span>After 10 minutes</span><b>${done ? `${r.end.toFixed(1)} °C` : state === 'running' ? 'cooling' : 'not yet'}</b><span>Fall in 10 minutes</span><b>${done ? `${r.y.toFixed(1)} °C` : ''}</b>`;
      go.textContent = done ? 'Refill it' : state === 'running' ? 'Cooling' : 'Start the clock';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Choose the starting temperature, then start the clock.' : state === 'running' ? 'Ten minutes, speeded up.' : `It fell by ${r.y.toFixed(1)} °C in 10 minutes. Record it, or change the starting temperature.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? res() : null),
      at: (x) => canRow(s, x, !(x in C.err)),
      set(x) { if (!(x >= 30 && x <= 100)) return null; cancelAnimationFrame(raf); raf = 0; t0 = Math.round(x); exact = true; st.set(clamp(Math.round(t0 / 10) * 10, 40, 90)); t = 600; state = 'done'; draw(); return res(); },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.canRow = canRow;

  /* ---------- rodrig: a metal rod 1 m long in a water jacket, its growth read on a digital gauge ---------- */
  // Brass grows by 19 millionths of its length for each °C, iron by 12 millionths, so a 1 m rod grows 0.019 mm or
  // 0.012 mm for each °C of temperature rise. The gauge is zeroed with the rod at room temperature, 30 °C, and reads to
  // the nearest 0.01 mm, with a small fixed error at each temperature. Modelled, not measured.
  const RODS = { brass: { name: 'brass', k: 0.019, err: { 0: 0, 10: 0.01, 20: 0, 30: -0.01, 40: 0.01, 50: 0, 60: -0.01, 70: 0.01 } },
    iron: { name: 'iron', k: 0.012, err: { 0: 0, 10: 0, 20: 0.01, 30: 0, 40: -0.01, 50: 0.01, 60: 0, 70: -0.01 } } };
  const rodRow = (m, rise, exact) => { const R = RODS[m]; return { x: rise, temp: 30 + rise, y: Math.round((R.k * rise + (exact ? 0 : (R.err[rise] || 0))) * 100) / 100 }; };
  S.rig('rodrig', (host, cfg, api) => {
    const W = 340, H = 196, m = RODS[cfg.metal] ? cfg.metal : 'brass', R = RODS[m];
    let T = cfg.temp || 30, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Water through the jacket at', fmt: (v) => `${v} °C`, min: 30, max: 100, step: 10, value: T, minus: 'Cooler water', plus: 'Hotter water', onChange: (v) => { T = v; exact = false; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `${m === 'iron' ? 'An' : 'A'} ${R.name} rod, 1 m long at room temperature (30 °C), is clamped at its left end inside a jacket. Water at a chosen temperature flows through until the rod is at that temperature. Its right end pushes a gauge, zeroed at 30 °C, which reads to 0.01 mm. The movement is drawn far larger than it is. Modelled, not measured, with a small error on each reading.`));
    const row = () => rodRow(m, T - 30, exact || !((T - 30) in R.err));
    function draw() {
      const r = row(), grow = r.y * 18, warm = Math.round(((T - 30) / 70) * 40);
      const X0 = 30, X1 = 236 + grow, Y = 104;
      let g = `<line class="bench" x1="10" y1="160" x2="330" y2="160"/>`;
      // the clamp, the jacket with water flowing through it, and the rod
      g += `<rect x="12" y="${Y - 30}" width="18" height="86" style="fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
      g += `<rect x="44" y="${Y - 16}" width="180" height="32" rx="6" style="fill:color-mix(in srgb,var(--shu) ${warm}%,color-mix(in srgb,var(--physics) 14%,var(--paper)));stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<path d="M64 ${Y - 16}V${Y - 34}M204 ${Y - 16}V${Y - 34}" style="stroke:var(--ink2);stroke-width:5;stroke-linecap:round"/><path d="M58 ${Y - 44}L64 ${Y - 34}L70 ${Y - 44}" style="fill:none;stroke:var(--ink3);stroke-width:1.4"/><path d="M198 ${Y - 36}L204 ${Y - 46}L210 ${Y - 36}" style="fill:none;stroke:var(--ink3);stroke-width:1.4"/>`;
      g += `<text x="56" y="${Y - 50}">water in</text><text x="214" y="${Y - 50}" text-anchor="end">water out</text>`;
      g += `<rect x="${X0}" y="${Y - 5}" width="${f1(X1 - X0)}" height="10" rx="2" style="fill:${m === 'brass' ? 'color-mix(in srgb,#C9A227 70%,var(--paper))' : 'color-mix(in srgb,var(--ink) 55%,var(--paper))'};stroke:var(--ink);stroke-width:1.2"/>`;
      g += `<text class="halo" x="134" y="${Y + 34}" text-anchor="middle">${R.name} rod, 1 m</text>`;
      // the gauge: a plunger pushed by the end of the rod, and its display
      g += `<line x1="${f1(X1)}" y1="${Y}" x2="262" y2="${Y}" style="stroke:var(--ink2);stroke-width:3"/>`;
      g += `<rect x="262" y="${Y - 32}" width="70" height="64" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="268" y="${Y - 24}" width="58" height="28" rx="4" class="lcd"/><text class="lcdt" x="321" y="${Y - 4}" text-anchor="end">${r.y.toFixed(2)}</text><text x="297" y="${Y + 22}" text-anchor="middle" style="font-size:11px">mm</text>`;
      g += `<text x="134" y="186" text-anchor="middle">Water at ${T} °C: ${T === 30 ? 'room temperature' : `${T - 30} °C above room temperature`}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A ${R.name} rod 1 m long in a water jacket at ${T} °C. The gauge at its end reads ${r.y.toFixed(2)} mm.`);
      read.innerHTML = `<span>Water temperature</span><b>${T} °C</b><span>Temperature rise</span><b>${T - 30} °C</b><span>Gauge reading</span><b>${r.y.toFixed(2)} mm</b>`;
    }
    draw();
    return {
      read: () => row(),
      at: (x) => rodRow(m, x, !(x in R.err)),
      set(x) { if (!(x >= 0 && x <= 70)) return null; T = 30 + Math.round(x); exact = true; st.set(clamp(Math.round(T / 10) * 10, 30, 100)); draw(); return row(); },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.rodRow = rodRow;

  /* ---------- wraprig: a beaker of hot water wrapped in layers of felt, its fall in 10 minutes ---------- */
  // Heat leaves through the sides, slowed by each layer of felt, and through the lid, which the felt does not cover:
  // fall in 10 minutes = lid + 6 ÷ (1 + layers) °C, from 80 °C in a room at 30 °C. A cardboard lid lets 2.0 °C out in
  // 10 minutes, an insulated foam lid 0.6 °C. Read to 0.1 °C with a small fixed error at each number of layers.
  // Illustrative numbers, chosen so that the sides and the lid each matter by a believable amount. Modelled, not measured.
  const LIDS = { card: { name: 'a cardboard lid', short: 'cardboard lid', loss: 2.0, err: { 0: 0, 1: 0.1, 2: -0.1, 3: 0, 4: 0.1, 5: 0, 6: -0.1 } },
    foam: { name: 'an insulated foam lid', short: 'foam lid', loss: 0.6, err: { 0: 0.1, 1: 0, 2: 0, 3: -0.1, 4: 0, 5: 0.1, 6: 0 } } };
  const wrapFall = (lid, n, exact) => Math.round((LIDS[lid].loss + 6 / (1 + n) + (exact ? 0 : (LIDS[lid].err[n] || 0))) * 10) / 10;
  const wrapRow = (lid, n, exact) => { const y = wrapFall(lid, n, exact); return { x: n, end: Math.round((80 - y) * 10) / 10, y }; };
  S.rig('wraprig', (host, cfg, api) => {
    const W = 340, H = 236, lid = LIDS[cfg.lid] ? cfg.lid : 'card', L = LIDS[lid], still = S.reducedMotion(), max = cfg.max || 6;
    let n = cfg.n || 0, state = 'ready', t = 0, raf = 0, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Layers of felt round the beaker', fmt: (v) => `${v}`, min: 0, max, step: 1, value: n, minus: 'Take a layer off', plus: 'Add a layer', onChange: (v) => { n = v; exact = false; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Start the clock</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `A beaker of 250 cm³ of water at 80 °C with ${L.name}, in a room at 30 °C. Each layer of felt is wrapped round the sides only. The thermometer reads to 0.1 °C. The numbers are illustrative: modelled, not measured, with a small error on each reading.`));
    const res = () => wrapRow(lid, n, exact || !(n in L.err));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; t = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      t = Math.min(600, ((now - frame.t0) / 2400) * 600);
      draw();
      if (t < 600) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; t = 0; api.changed();
      if (still) { t = 600; state = 'done'; draw(); api.changed(); return; }
      frame.t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const r = res(), temp = state === 'done' ? r.end : state === 'ready' ? 80 : Math.round((80 - r.y * (t / 600)) * 10) / 10;
      const mm = Math.floor(t / 60), ss = Math.floor(t % 60), BX0 = 62, BX1 = 122, TOP = 92, BOT = 206, th = 5;
      let g = `<line class="bench" x1="16" y1="${BOT + 2}" x2="324" y2="${BOT + 2}"/><text x="16" y="24">The room is at 30 °C</text>`;
      // the felt: n layers either side, drawn as bands of growing width
      for (let k = Math.min(n, 10); k >= 1; k--) g += `<rect x="${BX0 - k * th}" y="${TOP + 6}" width="${BX1 - BX0 + 2 * k * th}" height="${BOT - TOP - 6}" rx="2" style="fill:color-mix(in srgb,var(--shu) ${k % 2 ? 26 : 18}%,var(--paper));stroke:var(--ink3);stroke-width:.8"/>`;
      // the beaker, its water and its lid
      g += `<rect x="${BX0}" y="${TOP + 14}" width="${BX1 - BX0}" height="${BOT - TOP - 14}" style="fill:color-mix(in srgb,var(--physics) 14%,var(--paper))"/>`;
      g += `<path d="M${BX0} ${TOP}V${BOT}H${BX1}V${TOP}" style="fill:none;stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round"/>`;
      g += lid === 'foam' ? `<rect x="${BX0 - 6}" y="${TOP - 14}" width="${BX1 - BX0 + 12}" height="14" rx="3" style="fill:color-mix(in srgb,var(--ink) 6%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`
        : `<rect x="${BX0 - 6}" y="${TOP - 4}" width="${BX1 - BX0 + 12}" height="4" rx="1" style="fill:color-mix(in srgb,#B08A52 55%,var(--paper));stroke:var(--ink2);stroke-width:1"/>`;
      g += `<line x1="${BX0 + 40}" y1="${TOP - 40}" x2="${BX0 + 40}" y2="${BOT - 24}" style="stroke:var(--ink3);stroke-width:3;stroke-linecap:round"/>`;
      g += `<path d="M${BX0 + 40} ${TOP - 40}V${TOP - 52}H196V${TOP - 40}" style="fill:none;stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:3 3"/>`;
      g += `<rect x="176" y="${TOP - 40}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP - 32}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP - 11}" text-anchor="end">${temp.toFixed(1)} °C</text><text x="246" y="${TOP + 12}" text-anchor="middle" style="font-size:11px">thermometer</text>`;
      g += `<rect x="176" y="${TOP + 34}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP + 42}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP + 63}" text-anchor="end">${mm}:${String(ss).padStart(2, '0')}</text><text x="246" y="${TOP + 86}" text-anchor="middle" style="font-size:11px">minutes and seconds</text>`;
      g += `<text class="halo" x="${(BX0 + BX1) / 2}" y="${BOT + 20}" text-anchor="middle">${n} layer${n === 1 ? '' : 's'} of felt, ${L.short}</text>`;
      svg.innerHTML = g;
      const done = state === 'done';
      svg.setAttribute('aria-label', `A beaker of hot water with ${L.name} and ${n} layer${n === 1 ? '' : 's'} of felt round it, a thermometer and a stopwatch.${done ? ` After 10 minutes it reads ${r.end.toFixed(1)} °C.` : ''}`);
      read.innerHTML = `<span>Layers of felt</span><b>${n}</b><span>After 10 minutes</span><b>${done ? `${r.end.toFixed(1)} °C` : state === 'running' ? 'cooling' : 'not yet'}</b><span>Fall in 10 minutes</span><b>${done ? `${r.y.toFixed(1)} °C` : ''}</b>`;
      go.textContent = done ? 'Refill it' : state === 'running' ? 'Cooling' : 'Start the clock';
      go.disabled = off || state === 'running';
      note.textContent = state === 'ready' ? 'Fill it at 80 °C, then start the clock.' : state === 'running' ? 'Ten minutes, speeded up.' : `It fell by ${r.y.toFixed(1)} °C in 10 minutes. Record it, or change the layers.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? res() : null),
      at: (x) => wrapRow(lid, x, !(x in L.err)),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 10) return null; cancelAnimationFrame(raf); raf = 0; n = x; exact = true; st.set(clamp(x, 0, max)); t = 600; state = 'done'; draw(); return res(); },
      lock(on) { off = on; st.lock(on); go.disabled = on || state === 'running'; },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.wrapRow = wrapRow;

  /* ---------- warmrig: a small can of water at room temperature under a lamp, read every 10 minutes ---------- */
  // The can takes in a fixed share of the lamp's radiation and loses heat faster the hotter it is than the room, so it
  // warms along T = 30 + D(1 − e^(−t/τ)): dull black D = 22 °C, τ = 25 minutes; shiny silver D = 4 °C, τ = 30 minutes.
  // Read to 0.1 °C with a small fixed error at each reading. Modelled, not measured.
  const WARM = { black: { name: 'dull black', D: 22, tau: 25, err: [0, 0.1, -0.1, 0.1, 0, -0.1, 0.1, 0, -0.1, 0.1] },
    shiny: { name: 'shiny silver', D: 4, tau: 30, err: [0, 0, 0.1, -0.1, 0, 0.1, 0, -0.1, 0.1, 0] } };
  const warmAt = (s, t) => 30 + WARM[s].D * (1 - Math.exp(-t / WARM[s].tau));
  const warmRead = (s, t, exact) => Math.round((warmAt(s, t) + (exact || t % 10 ? 0 : (WARM[s].err[t / 10] || 0))) * 10) / 10;
  S.rig('warmrig', (host, cfg, api) => {
    const W = 340, H = 236, s = WARM[cfg.surface] ? cfg.surface : 'black', P = WARM[s], END = 90, still = S.reducedMotion();
    let t = 0, shown = 0, moving = false, raf = 0, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 10 minutes</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `A small ${P.name} can holding 50 g of water, with a lid, 30 cm below a lamp, in a room at 30 °C. The lamp was switched on at 0 minutes. The thermometer reads to 0.1 °C. Modelled, not measured, with a small error on each reading.`));
    go.addEventListener('click', () => {
      if (off || moving || t >= END) return;
      t += 10; exact = false;
      if (still) { shown = t; draw(); api.changed(); return; }
      moving = true; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; shown = 0; exact = false; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const p = clamp((now - frame.t0) / 900, 0, 1);
      shown = t - 10 + 10 * p; draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { shown = t; moving = false; draw(); api.changed(); }
    }
    const black = 'light-dark(color-mix(in srgb,var(--ink) 90%,var(--paper)),var(--on))';
    const silver = 'light-dark(color-mix(in srgb,var(--ink) 9%,var(--paper)),color-mix(in srgb,var(--ink) 80%,var(--paper)))';
    const band = 'light-dark(color-mix(in srgb,var(--ink) 30%,var(--paper)),color-mix(in srgb,var(--ink) 52%,var(--paper)))';
    const glint = 'light-dark(var(--paper),var(--ink))';
    function draw() {
      const T = moving ? Math.round(warmAt(s, shown) * 10) / 10 : warmRead(s, t, exact);
      const L = 70, CX = L + 26, TOP = 132, BOT = 206, mm = Math.floor(shown);
      let g = `<line class="bench" x1="16" y1="${BOT + 8}" x2="324" y2="${BOT + 8}"/><text x="16" y="24">The room is at 30 °C</text>`;
      // the lamp and its rays
      g += `<line x1="${CX}" y1="34" x2="${CX}" y2="50" style="stroke:var(--ink3);stroke-width:2"/><path d="M${CX - 30} 76Q${CX} 40 ${CX + 30} 76Z" style="fill:color-mix(in srgb,var(--ink) 40%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/><ellipse cx="${CX}" cy="78" rx="14" ry="5" style="fill:color-mix(in srgb,var(--shu) 60%,var(--paper))"/>`;
      for (const dx of [-22, 0, 22]) g += `<line x1="${CX + dx * 0.6}" y1="86" x2="${CX + dx}" y2="${TOP - 18}" style="stroke:var(--shu);stroke-width:1.4;stroke-dasharray:4 3;opacity:.8"/>`;
      // the can, its lid, and the thermometer
      g += `<path d="M${L} ${TOP}V${BOT}A26 6 0 0 0 ${L + 52} ${BOT}V${TOP}" style="fill:${s === 'black' ? black : silver};stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round"/>`;
      if (s === 'shiny') g += `<rect x="${L + 7}" y="${TOP + 1}" width="5" height="${BOT - TOP + 4}" style="fill:${band}"/><rect x="${L + 16}" y="${TOP + 1}" width="4" height="${BOT - TOP + 5}" style="fill:${glint}"/><rect x="${L + 39}" y="${TOP + 1}" width="3" height="${BOT - TOP + 4}" style="fill:${band}"/>`;
      g += `<ellipse cx="${CX}" cy="${TOP}" rx="26" ry="6" style="fill:${s === 'black' ? black : silver};stroke:var(--ink2);stroke-width:1.2"/><rect x="${CX - 18}" y="${TOP - 10}" width="36" height="8" rx="2" style="fill:var(--bg2);stroke:var(--ink2);stroke-width:1.1"/>`;
      g += `<line x1="${CX + 12}" y1="${TOP - 26}" x2="${CX + 12}" y2="${BOT - 20}" style="stroke:var(--ink3);stroke-width:3;stroke-linecap:round"/><path d="M${CX + 12} ${TOP - 26}H170V${TOP - 30}" style="fill:none;stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:3 3"/>`;
      g += `<rect x="176" y="${TOP - 58}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP - 50}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP - 29}" text-anchor="end">${T.toFixed(1)} °C</text><text x="246" y="${TOP - 6}" text-anchor="middle" style="font-size:11px">thermometer</text>`;
      g += `<rect x="176" y="${TOP + 10}" width="140" height="58" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="184" y="${TOP + 18}" width="124" height="30" rx="4" class="lcd"/><text class="lcdt" x="300" y="${TOP + 39}" text-anchor="end">${mm} min</text><text x="246" y="${TOP + 62}" text-anchor="middle" style="font-size:11px">since the lamp went on</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A ${P.name} can of water under a lamp, ${t} minutes after it was switched on. The thermometer reads ${T.toFixed(1)} °C.`);
      read.innerHTML = `<span>Time</span><b>${moving ? 'running' : `${t} min`}</b><span>Temperature</span><b>${moving ? 'changing' : `${T.toFixed(1)} °C`}</b>`;
      note.textContent = moving ? 'Ten minutes, speeded up.' : t === 0 ? 'The lamp has just been switched on. Record the temperature, then wait.' : t >= END ? 'An hour and a half has passed.' : 'Record the temperature, then wait another 10 minutes.';
      go.disabled = off || moving || t >= END;
      go.textContent = t >= END ? 'Time is up' : 'Wait 10 minutes';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: warmRead(s, t, exact) }),
      at: (x) => ({ x, y: warmRead(s, x, false) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END) return null; cancelAnimationFrame(raf); raf = 0; moving = false; t = x; shown = x; exact = true; draw(); return { x, y: warmRead(s, x, true) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.warmAt = warmAt;

  /* ---------- tasterig: the same taste in a bigger jug ---------- */
  // A drink made to a recipe of syrup and water, in cups. He sets the syrup, then adds water until his jug tastes the
  // same as a glass made to the recipe. It tastes the same when the same fraction of the drink is syrup, which happens
  // exactly when syrup : water is equivalent to the recipe. Cups are measured exactly here: a real tongue could not
  // tell a drink that is 40% syrup from one that is 41%.
  const halfc = (v) => (v === 0 ? '0' : `${Math.floor(v) || ''}${v % 1 ? '½' : ''}`);
  const cups = (v) => `${halfc(v)} cup${v === 1 ? '' : 's'}`;
  S.rig('tasterig', (host, cfg, api) => {
    const R = cfg.recipe || [2, 3], r = R[1] / R[0], W = 340, H = 230, U = 5, MAXW = 20;
    let s = cfg.s || 4, wt = cfg.w != null ? cfg.w : 2, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const two = el('div', 'rg-two'); w.appendChild(two);
    const ca = el('div'), cb = el('div'); two.appendChild(ca); two.appendChild(cb);
    const ss = stepper(ca, { label: 'Syrup', fmt: cups, min: 1, max: 8, step: 1, value: s, minus: 'Less syrup', plus: 'More syrup', onChange: (v) => { s = v; draw(); api.changed(); } });
    const sw = stepper(cb, { label: 'Water', fmt: cups, min: 0, max: MAXW, step: 0.5, big: 5, value: wt, minus: 'Less water', plus: 'More water', onChange: (v) => { wt = v; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', `The glass is made to the recipe: ${R[0]} cups of syrup to ${R[1]} cups of water. Your jug tastes the same when the same fraction of it is syrup. Cups are measured exactly here; a real tongue is far less exact.`));
    const frac = (a, b) => (a + b ? a / (a + b) : 0);
    const same = () => Math.abs(wt - s * r) < 1e-9;
    const tint = (q) => `color-mix(in srgb,var(--subj) ${Math.min(96, Math.round(10 + 140 * q))}%,var(--paper))`;
    const taste = () => (same() ? 'the same' : frac(s, wt) > frac(R[0], R[1]) ? 'sweeter' : 'weaker');
    const row = (a, b) => ({ x: a, y: b });
    function bar(x, n, m, B) { // a bar model beside a vessel: n cups of syrup under m cups of water, U px a cup
      const hs = n * U, hw = m * U;
      return `<rect x="${x}" y="${B - hs}" width="12" height="${hs}" style="fill:${tint(0.62)};stroke:var(--ink2);stroke-width:1"/>${hw ? `<rect class="water" x="${x}" y="${B - hs - hw}" width="12" height="${hw}" style="stroke:var(--ink2);stroke-width:1"/>` : ''}`;
    }
    function draw() {
      const f = frac(s, wt), f0 = frac(R[0], R[1]), B = 150;
      // the recipe glass, and its bar
      const g0 = (R[0] + R[1]) * U;
      let g = `<line class="bench" x1="12" y1="${B + 1}" x2="328" y2="${B + 1}"/>`;
      g += `<rect x="31" y="${B - g0}" width="38" height="${g0}" style="fill:${tint(f0)}"/><path class="glass" d="M30 ${B - g0 - 10}V${B}H70V${B - g0 - 10}"/>`;
      g += bar(76, R[0], R[1], B);
      g += `<text x="50" y="${B - g0 - 18}" text-anchor="middle">Recipe</text><text class="num" x="50" y="${B + 18}" text-anchor="middle">${R[0]} : ${R[1]}</text>`;
      // his jug, and its bar
      const hj = (s + wt) * U, JT = B - 28 * U;
      g += `<rect x="129" y="${B - hj}" width="84" height="${hj}" style="fill:${tint(f)}"/><path class="glass" d="M128 ${JT}V${B}H214V${JT}"/><path class="glass" d="M214 ${JT + 14}h10v40h-10"/>`;
      for (let k = 4; k < 28; k += 4) g += `<line class="tick" x1="128" y1="${B - k * U}" x2="135" y2="${B - k * U}"/>`;
      g += bar(232, s, wt, B);
      g += `<text x="171" y="${B + 18}" text-anchor="middle">Your jug</text>`;
      if (s * U >= 14) g += `<text x="250" y="${B - s * U / 2 + 4}">syrup</text>`;
      if (wt * U >= 14) g += `<text x="250" y="${B - s * U - wt * U / 2 + 4}">water</text>`;
      // the sweetness scale: the fraction of the drink that is syrup
      const L = 30, RR = 310, Y = 200, X = (q) => L + (RR - L) * q;
      g += `<line class="dim" x1="${L}" y1="${Y}" x2="${RR}" y2="${Y}"/>`;
      for (let k = 0; k <= 10; k++) g += `<line class="tick" x1="${f1(X(k / 10))}" y1="${Y - (k % 5 ? 3 : 6)}" x2="${f1(X(k / 10))}" y2="${Y + (k % 5 ? 3 : 6)}"/>`;
      g += `<line class="tgt d" x1="${f1(X(f0))}" y1="${Y - 14}" x2="${f1(X(f0))}" y2="${Y + 10}"/><text class="tgtt" x="${f1(X(f0))}" y="${Y - 17}" text-anchor="middle">recipe</text>`;
      g += `<path class="head" d="M${f1(X(f))} ${Y + 3}l-6 10h12z"/>`;
      g += `<text x="${L}" y="${Y + 24}" style="font-size:11.5px">weaker</text><text x="${RR}" y="${Y + 24}" text-anchor="end" style="font-size:11.5px">sweeter</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A glass made to the recipe, ${R[0]} cups of syrup to ${R[1]} cups of water, beside your jug of ${cups(s)} of syrup and ${cups(wt)} of water. Your jug tastes ${taste()}${same() ? ' as the recipe' : ' than the recipe'}.`);
      read.innerHTML = `<span>Syrup : water</span><b>${s} : ${halfc(wt)}</b><span>Taste</span><b>${same() ? 'same' : taste()}</b>`;
      note.textContent = same() ? `Same taste as the recipe: ${cups(s)} of syrup to ${cups(wt)} of water.`
        : wt === 0 ? 'Syrup alone: far too sweet. Add water.'
          : taste() === 'sweeter' ? 'Sweeter than the recipe. Add water, or use less syrup.' : 'Weaker than the recipe. Add syrup, or use less water.';
    }
    draw();
    const at = (p) => (Array.isArray(p) ? row(p[0], p[1]) : row(p, p * r));
    return {
      read: () => (same() ? row(s, wt) : Object.assign(row(s, wt), { bad: `This jug tastes ${taste()} than the recipe. Match the taste first, then record it.` })),
      at,
      set(x) { if (!Number.isInteger(x) || x < 1 || x > 8 || x * r > MAXW) return null; s = x; wt = x * r; ss.set(s); sw.set(wt); draw(); return row(s, wt); },
      lock(on) { off = on; ss.lock(on); sw.lock(on); },
    };
  });

  /* ---------- salerig: ten per cent off, again and again ---------- */
  // A jacket at $80 in a shop window. Each week the shop takes a percentage off the price of the week before; in the
  // second shop, the same number of dollars every week. The arithmetic is exact; prices are shown to the cent.
  const saleAt = (mode, x, p, c, base) => (mode === 'fixed' ? Math.max(0, base - c * x) : base * (1 - p / 100) ** x);
  const cents = (v) => Math.round(v * 100) / 100;
  const usd = (v) => `$${cents(v).toFixed(2)}`;
  S.rig('salerig', (host, cfg, api) => {
    const W = 340, H = 194, base = cfg.base || 80, mode = cfg.mode === 'fixed' ? 'fixed' : 'pct', p = cfg.pct || 10, c = cfg.cut || 8, END = cfg.end || 10, still = S.reducedMotion();
    const price = (x) => saleAt(mode, x, p, c, base);
    let t = 0, shown = 0, moving = false, raf = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const ctl = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Another week</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(ctl);
    const go = ctl.querySelector('[data-go]'), again = ctl.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', mode === 'fixed' ? `A jacket goes on sale at ${usd(base)}. Every week the shop takes ${usd(c)} off the price. A made up shop.` : `A jacket goes on sale at ${usd(base)}. Every week the shop takes ${p}% off the price it had the week before. A made up shop. Prices are rounded to the nearest cent.`));
    go.addEventListener('click', () => {
      if (off || moving || t >= END) return;
      t += 1;
      if (still) { shown = t; draw(); api.changed(); return; }
      moving = true; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; shown = 0; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const q = clamp((now - frame.t0) / 700, 0, 1);
      shown = t - 1 + q; draw();
      if (q < 1) raf = requestAnimationFrame(frame); else { shown = t; moving = false; draw(); api.changed(); }
    }
    function draw() {
      const L = 20, RR = 320, X = (v) => L + (RR - L) * v / base, now = price(t), last = t > 0 ? price(t - 1) : null;
      const vis = moving ? last - (last - now) * (shown - (t - 1)) : now;
      let g = '';
      // the week and the price tag
      g += `<rect x="16" y="8" width="110" height="46" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="24" y="15" width="94" height="28" rx="4"/><text class="lcdt" x="110" y="35" text-anchor="end">week ${t}</text>`;
      g += `<rect x="140" y="8" width="184" height="46" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="148" y="15" width="168" height="28" rx="4"/><text class="lcdt" x="308" y="35" text-anchor="end" style="font-size:18px">${usd(moving ? vis : now)}</text>`;
      // last week and this week, against the price at the start
      const BY1 = 86, BY2 = 132, BH = 22;
      if (last != null) {
        g += `<text x="${L}" y="${BY1 - 7}">Week ${t - 1}: ${usd(last)}</text><rect class="blk" x="${L}" y="${BY1}" width="${f1(X(last) - L)}" height="${BH}"/>`;
      }
      g += `<text x="${L}" y="${BY2 - 7}">${t === 0 ? 'Week 0, on sale' : `Week ${t}`}: ${usd(moving ? vis : now)}</text><rect class="blk" x="${L}" y="${BY2}" width="${f1(Math.max(0, X(vis) - L))}" height="${BH}"/>`;
      if (last != null && last - vis > 1e-9) g += `<rect x="${f1(X(vis))}" y="${BY2}" width="${f1(X(last) - X(vis))}" height="${BH}" style="fill:none;stroke:var(--shu);stroke-width:1.6;stroke-dasharray:5 3"/>`;
      g += `<line x1="${X(base)}" y1="${BY1 - 4}" x2="${X(base)}" y2="${BY2 + BH + 6}" style="stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:4 3"/><text x="${X(base) - 5}" y="${BY1 - 8}" text-anchor="end" style="font-size:11px">price at the start</text>`;
      // the dollar scale
      const AY = BY2 + BH + 12;
      g += `<line class="bench" x1="${L}" y1="${AY}" x2="${RR}" y2="${AY}"/>`;
      for (let v = 0; v <= base + 1e-9; v += 10) g += `<line class="tick" x1="${f1(X(v))}" y1="${AY}" x2="${f1(X(v))}" y2="${AY + (v % 20 ? 4 : 7)}"/>${v % 20 ? '' : `<text class="num" x="${f1(X(v))}" y="${AY + 20}" text-anchor="middle">$${v}</text>`}`;
      svg.innerHTML = g;
      const cut = last != null ? last - now : 0;
      svg.setAttribute('aria-label', `A jacket on sale, week ${t}. Its price is ${usd(now)}${last != null ? `, down from ${usd(last)} the week before` : ''}.`);
      read.innerHTML = `<span>Week</span><b>${moving ? 'passing' : t}</b><span>Price</span><b>${moving ? 'changing' : usd(now)}</b>`;
      note.textContent = moving ? 'A week passes.'
        : t === 0 ? `On sale at ${usd(base)}. Record the price, then wait a week.`
          : `This week’s cut: ${mode === 'fixed' ? `${usd(c)} off ${usd(last)}` : `${p}% of ${usd(last)}, which is ${usd(cut)}`}.${t >= END ? ` That is ${END} weeks.` : ''}`;
      go.disabled = off || moving || t >= END;
      go.textContent = t >= END ? 'The sale has ended' : 'Another week';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: cents(price(t)) }),
      at: (x) => ({ x, y: cents(price(x)) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END) return null; cancelAnimationFrame(raf); raf = 0; moving = false; t = x; shown = x; draw(); return { x, y: cents(price(x)) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.saleAt = saleAt;

  /* ---------- fizzrig: marble chips tipped into acid in an open flask on a balance, weighed before and after ---------- */
  // Marble is taken as pure calcium carbonate: every 1 g gives off 0.44 g of carbon dioxide with plenty of acid. Real chips
  // hold a little else, and a little of the gas stays dissolved, so a class's losses run a little smaller. The flask with its
  // acid, the cotton wool and the paper boat weigh 165.30 g; a small fixed error (up to 0.02 g) is added to each loss.
  const FIZZ_ERR = [0.01, -0.02, 0.02, 0, -0.01, 0.02, -0.02, 0.01, 0, -0.01];
  const FLASK = 165.3;
  const fizzLoss = (m) => r2(0.44 * m + (Number.isInteger(m) ? FIZZ_ERR[m - 1] || 0 : 0));
  const fizzRow = (m) => { const before = r2(FLASK + m), y = fizzLoss(m); return { x: m, y, before, after: r2(before - y) }; };
  let fizzSeq = 0;
  S.rig('fizzrig', (host, cfg, api) => {
    const W = 340, H = 232, BY = 222, PAN = 168, CX = 140, still = S.reducedMotion(), cid = `fizzclip${++fizzSeq}`;
    let m = cfg.m || 4, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg ms-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Marble chips weighed out', fmt: (v) => `${v} g`, min: 1, max: 10, step: 1, value: m, minus: 'Less marble', plus: 'More marble', onChange: (v) => { m = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Tip the chips in</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each time: fresh dilute hydrochloric acid in the flask, more than enough to react with all the chips, and a loose plug of cotton wool in its neck. The chips are weighed out, set on the pan in a paper boat, and tipped in; the reading is taken when the fizzing stops. Marble is taken as pure calcium carbonate, and a small error is added to each reading, as a class’s readings would have.'));
    const ease = (q) => 1 - Math.pow(1 - q, 2.2);
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 2400, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    // a chip of marble: a small rounded block, drawn the same way each time for the same mass
    const chip = (x, y, s, R) => `<rect x="${f1(x - 3.4 * s)}" y="${f1(y - 3 * s)}" width="${f1(6.8 * s)}" height="${f1(5.6 * s)}" rx="${f1(1.6 * s)}" transform="rotate(${Math.round(R() * 60 - 30)} ${f1(x)} ${f1(y)})" style="fill:#ebe7dd;stroke:var(--ink2);stroke-width:.9"/>`;
    const nChips = () => clamp(Math.round(m * 1.2), 1, 12);
    function draw() {
      const r = fizzRow(m), done = state === 'done', run = state === 'running';
      const shown = state === 'ready' ? r.before : done ? r.after : r2(r.before - r.y * ease(p));
      let g = `<line class="bench" x1="8" y1="${BY}" x2="332" y2="${BY}"/>`;
      // the balance
      g += `<rect class="body" x="56" y="${PAN + 10}" width="228" height="${BY - PAN - 12}" rx="10"/><rect class="pan" x="66" y="${PAN - 2}" width="208" height="12" rx="4"/>`;
      g += `<rect class="lcd" x="178" y="${PAN + 18}" width="94" height="22" rx="5"/><text class="lcdt" x="264" y="${PAN + 34}" text-anchor="end">${shown.toFixed(2)} g</text>`;
      // the conical flask, its acid, and the cotton wool in its neck
      const top = 64, sh = 92, bw = 46, base = PAN - 2;
      const out = `M${CX - 10} ${top}V${sh}L${CX - bw} ${base - 6}Q${CX - bw} ${base} ${CX - bw + 6} ${base}H${CX + bw - 6}Q${CX + bw} ${base} ${CX + bw} ${base - 6}L${CX + 10} ${sh}V${top}`;
      g += `<clipPath id="${cid}"><path d="${out}Z"/></clipPath>`;
      const lvl = base - 30;
      g += `<rect class="water" clip-path="url(#${cid})" x="${CX - bw}" y="${lvl}" width="${2 * bw}" height="${base - lvl}"/><line clip-path="url(#${cid})" x1="${CX - bw}" y1="${lvl}" x2="${CX + bw}" y2="${lvl}" style="stroke:var(--ink3);stroke-width:1"/>`;
      const R = rngR(m * 7 + 3), n = nChips();
      if (run || done) {
        const left = done ? 0 : 1 - ease(p);
        for (let i = 0; i < n; i++) { const x = CX - 30 + R() * 60, s = 0.35 + 0.65 * left; if (left > 0.04) g += chip(x, base - 4 - R() * 4, s, R); else { R(); R(); } }
        if (run) for (let i = 0; i < 14; i++) { const x = CX - 32 + ((i * 37) % 64), yy = base - 6 - ((p * 900 + i * 23) % (base - lvl - 6)); g += `<circle cx="${x}" cy="${f1(yy)}" r="${1.6 + (i % 3) * 0.5}" style="fill:var(--paper);stroke:var(--ink3);stroke-width:.8"/>`; }
      }
      g += `<path d="${out}" class="glass" style="stroke-width:2.2"/>`;
      g += `<path d="M${CX - 11} ${top + 14}C${CX - 18} ${top + 8} ${CX - 14} ${top - 4} ${CX - 6} ${top - 3}C${CX - 3} ${top - 11} ${CX + 7} ${top - 10} ${CX + 8} ${top - 3}C${CX + 17} ${top - 3} ${CX + 18} ${top + 9} ${CX + 11} ${top + 14}Z" style="fill:var(--paper);stroke:var(--ink3);stroke-width:1.1"/>`;
      if (run) for (let i = 0; i < 4; i++) { const yy = top - 14 - ((p * 400 + i * 12) % 40); g += `<circle cx="${CX - 6 + (i % 2) * 12}" cy="${f1(yy)}" r="2" style="fill:none;stroke:var(--ink3);stroke-width:.9"/>`; }
      if (run || done) g += `<text class="halo" x="${CX + 24}" y="${top - 26}">${run ? 'carbon dioxide escapes' : 'the fizzing has stopped'}</text>`;
      g += `<text x="${CX - bw - 8}" y="${lvl + 18}" text-anchor="end">acid</text><text x="${CX - 24}" y="${top + 4}" text-anchor="end">cotton wool</text>`;
      // the paper boat: chips in it before, empty after
      const bx = 232;
      g += `<path d="M${bx - 22} ${PAN - 14}L${bx - 16} ${PAN - 2}H${bx + 16}L${bx + 22} ${PAN - 14}Z" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.2;stroke-linejoin:round"/>`;
      if (state === 'ready') { const R2 = rngR(m * 7 + 3); for (let i = 0; i < n; i++) g += chip(bx - 14 + (i % 4) * 9.3, PAN - 15 - Math.floor(i / 4) * 5.5, 0.9, R2); }
      g += `<text x="${bx}" y="${PAN - 44}" text-anchor="middle">${state === 'ready' ? `${m} g of marble` : 'empty boat'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The fizzing has stopped. The balance reads ${r.after.toFixed(2)} g, down from ${r.before.toFixed(2)} g: ${r.y.toFixed(2)} g of carbon dioxide escaped.` : run ? `Marble chips fizzing in acid in an open flask on a balance. The reading is falling: ${shown.toFixed(2)} g.` : `A flask of acid with cotton wool in its neck, and ${m} g of marble chips in a paper boat, on a balance reading ${r.before.toFixed(2)} g.`);
      read.innerHTML = `<span>Marble chips</span><b>${m} g</b><span>Before</span><b>${r.before.toFixed(2)} g</b><span>After</span><b>${done ? `${r.after.toFixed(2)} g` : run ? 'falling' : '?'}</b><span>Mass lost</span><b>${done ? `${r.y.toFixed(2)} g` : '?'}</b>`;
      go.textContent = run ? 'Fizzing' : done ? 'Start again' : 'Tip the chips in';
      go.disabled = off || run;
      note.textContent = done ? `The fizzing has stopped: all the marble has reacted. ${r.before.toFixed(2)} − ${r.after.toFixed(2)} = ${r.y.toFixed(2)} g was lost. Record it, or weigh out a different mass.`
        : run ? 'Fizzing: carbon dioxide escapes through the cotton wool, and the reading falls.'
          : `The balance weighs the flask, the acid, the cotton wool and the chips together: ${r.before.toFixed(2)} g. Tip the chips in.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? fizzRow(m) : null),
      at: (x) => fizzRow(x),
      set(x) { if (!(x >= 0.5 && x <= 12)) return null; cancelAnimationFrame(raf); raf = 0; m = x; if (Number.isInteger(x) && x <= 10) st.set(x); state = 'done'; p = 1; draw(); return fizzRow(x); },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.fizzLoss = fizzLoss;

  /* ---------- neutrig: alkali run in from a burette until Universal Indicator turns green ---------- */
  // The same bottles as the Acids and alkalis react lesson: 20.0 cm³ of the dilute acid needs 18.35 cm³ of the alkali, so
  // each cm³ needs 0.9175 cm³, and the acid twice as concentrated needs twice as much. The burette is read to the nearest
  // drop, 0.05 cm³, and the end is judged to within a drop: a small fixed error of one drop either way. It holds 50 cm³, so
  // a reading that would need more is refused, as it could not have been taken in one filling.
  const NEUT_K = 0.9175, NEUT_ERR = { 4: 1, 6: 0, 8: -1, 10: 0, 12: 1, 14: -1, 16: 0, 18: 1, 20: 0, 22: -1, 24: 1, 26: 0, 28: -1, 30: 1 };
  const neutVol = (a, k) => Math.round((Math.round((NEUT_K * k * a) / 0.05) + (Number.isInteger(a) ? (NEUT_ERR[a] || 0) * (k === 2 ? -1 : 1) : 0)) * 5) / 100;
  const neutRow = (a, k) => { const v = neutVol(a, k); return v > 50 ? { x: a, y: null, bad: `${a} cm³ of this acid needs more than the 50 cm³ the burette holds, so the reading cannot be taken in one filling. Use less acid.` } : { x: a, y: v }; };
  S.rig('neutrig', (host, cfg, api) => {
    const W = 340, H = 236, BY = 226, BX = 222, still = S.reducedMotion(), k = cfg.k === 2 ? 2 : 1;
    const UI = S.INDICATORS.UI, strength = S.INDICATORS.strength;
    let a = cfg.a || 20, state = 'ready', b = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Acid measured into the flask', fmt: (v) => `${v} cm³`, min: 4, max: 30, step: 2, value: a, minus: 'Less acid', plus: 'More acid', onChange: (v) => { a = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Run the alkali in</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `Each time: ${k === 2 ? 'the more concentrated acid' : 'the dilute acid'} is measured into a clean flask with a measuring cylinder, with a few drops of Universal Indicator, on a white tile. The burette is filled to 0.00 cm³, and the flask is swirled as the alkali runs in: quickly at first, then a drop at a time, stopped at the first green. The bottles are the ones in the lesson; the burette is read to the nearest drop, 0.05 cm³, and the end judged to within a drop.`));
    const target = () => neutRow(a, k);
    const end = () => { const r = target(); return r.bad ? 50 : r.y; };
    // the colour number Universal Indicator shows with b cm³ added, judged against the end this run reaches
    function colourAt(bb) {
      const r = target(), need = r.bad ? NEUT_K * k * a : r.y;
      if (!r.bad && Math.abs(need - bb) < 0.025) return 7;
      const c = (Math.abs(need - bb) * (0.1 / NEUT_K)) / (a + bb);
      const ph = bb < need ? -Math.log10(c) : 14 + Math.log10(c);
      return Math.max(1, Math.min(13, Math.round(ph)));
    }
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; b = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      const q = clamp((now - t0) / 2600, 0, 1), e = end();
      b = q < 1 ? Math.floor((e * (1 - Math.pow(1 - q, 3))) / 0.05) * 0.05 : e; draw();
      if (q < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { b = end(); state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const r = target(), done = state === 'done', run = state === 'running', pn = colourAt(b), col = UI[pn];
      let g = `<line class="bench" x1="8" y1="${BY}" x2="332" y2="${BY}"/>`;
      // the stand, its clamp, and the burette: 0 cm³ at the top, 50 cm³ at the bottom
      const t0b = 10, t1b = 118, per = (t1b - t0b - 8) / 50;
      g += `<rect x="298" y="10" width="6" height="${BY - 14}" rx="2" style="fill:var(--ink3)"/><rect x="282" y="${BY - 6}" width="44" height="6" rx="2" style="fill:var(--ink3)"/><rect x="${BX + 8}" y="58" width="${298 - BX - 8}" height="5" rx="2" style="fill:var(--ink3)"/>`;
      g += `<rect x="${BX - 7}" y="${t0b}" width="14" height="${t1b - t0b}" rx="2" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.3"/>`;
      const lvl = t0b + 4 + Math.min(50, b) * per;
      if (b < 50) g += `<rect class="water" x="${BX - 5.5}" y="${f1(lvl)}" width="11" height="${f1(t1b - 1.5 - lvl)}"/><line x1="${BX - 5.5}" y1="${f1(lvl)}" x2="${BX + 5.5}" y2="${f1(lvl)}" style="stroke:var(--ink2);stroke-width:1"/>`;
      for (let v = 0; v <= 50; v += 5) { const y = t0b + 4 + v * per; g += `<line class="tick" x1="${BX - 7}" y1="${f1(y)}" x2="${BX - (v % 10 ? 3 : 1)}" y2="${f1(y)}"/>`; if (v % 10 === 0) g += `<text class="num" x="${BX - 11}" y="${f1(y + 4)}" text-anchor="end" style="font-size:10.5px">${v}</text>`; }
      g += `<path d="M${BX - 3} ${t1b}V${t1b + 9}H${BX + 3}V${t1b}" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.2"/><rect x="${BX - 9}" y="${t1b + 2}" width="18" height="5" rx="1.5" style="fill:var(--ink3)"/><path d="M${BX - 1.5} ${t1b + 9}V${t1b + 19}H${BX + 1.5}V${t1b + 9}" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1"/>`;
      if (run) g += `<circle cx="${BX}" cy="${t1b + 23 + ((b * 40) % 10)}" r="1.8" class="water" style="stroke:var(--ink3);stroke-width:.6"/>`;
      g += `<text x="${BX - 30}" y="30" text-anchor="end">dilute sodium</text><text x="${BX - 30}" y="45" text-anchor="end">hydroxide</text>`;
      // the flask on a white tile
      const top = 146, pan = BY - 4, nw = 9, bw = 44, vol = a + b;
      g += `<rect x="${BX - 56}" y="${pan}" width="112" height="4" rx="1" style="fill:var(--paper);stroke:var(--line2);stroke-width:1"/>`;
      const lv = pan - 8 - Math.min(1, vol / 80) * 34, slope = (bw - nw) / (pan - 4 - top - 18), xl = BX - nw - Math.max(0, lv - top - 18) * slope;
      g += `<path d="M${f1(xl)} ${f1(lv)}H${f1(2 * BX - xl)}L${BX + bw - 1.5} ${pan - 4}Q${BX + bw - 1.5} ${pan - 1.5} ${BX + bw - 5} ${pan - 1.5}H${BX - bw + 5}Q${BX - bw + 1.5} ${pan - 1.5} ${BX - bw + 1.5} ${pan - 4}Z" style="fill:${col[1]};stroke:none;opacity:.9"/>`;
      g += `<path class="glass" style="stroke-width:1.8" d="M${BX - nw} ${top}V${top + 18}L${BX - bw} ${pan - 4}Q${BX - bw} ${pan} ${BX - bw + 4} ${pan}H${BX + bw - 4}Q${BX + bw} ${pan} ${BX + bw} ${pan - 4}L${BX + nw} ${top + 18}V${top}"/>`;
      const al = k === 2 ? ['hydrochloric acid,', 'twice as concentrated,', 'and Universal Indicator'] : ['dilute', 'hydrochloric acid', 'and Universal Indicator'];
      al.forEach((t, i) => { g += `<text x="${BX - 54}" y="${178 + i * 15}" text-anchor="end">${t}</text>`; });
      svg.innerHTML = g;
      const added = done ? end() : b;
      svg.setAttribute('aria-label', `A burette of dilute sodium hydroxide over a flask of ${a} cubic centimetres of ${k === 2 ? 'hydrochloric acid twice as concentrated' : 'dilute hydrochloric acid'} with Universal Indicator. ${added.toFixed(2)} cubic centimetres added; the flask is ${col[0]}, ${strength(pn)}.`);
      read.innerHTML = `<span>Acid in the flask</span><b>${a} cm³</b><span>Alkali added</span><b>${run ? 'running in' : `${added.toFixed(2)} cm³`}</b><span>Universal Indicator</span><b style="font-family:var(--text)">${col[0]}</b>`;
      go.textContent = run ? 'Running in' : done ? 'Start again' : 'Run the alkali in';
      go.disabled = off || run;
      note.textContent = done ? (r.bad ? `The burette is empty at 50.00 cm³ and the flask is still ${col[0]}: this much acid needs more alkali than the burette holds. Use less acid.` : `Green at ${r.y.toFixed(2)} cm³: neutral. Record it, or measure out a different volume of acid.`)
        : run ? (pn >= 3 ? `${col[0][0].toUpperCase()}${col[0].slice(1)}: close now, a drop at a time.` : `${col[0][0].toUpperCase()}${col[0].slice(1)}: ${strength(pn)}. The alkali reacts with the acid as it goes in.`)
          : 'The burette is filled to 0.00 cm³. Run the alkali in, and it stops at the first green.';
    }
    draw();
    return {
      read: () => (state === 'done' ? target() : null),
      at: (x) => neutRow(x, k),
      set(x) { if (!(x >= 2 && x <= 40)) return null; cancelAnimationFrame(raf); raf = 0; a = x; if (Number.isInteger(x) && x % 2 === 0 && x >= 4 && x <= 30) st.set(x); state = 'done'; b = end(); draw(); return target(); },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.neutVol = neutVol;

  /* ---------- jarrig: a lit candle covered with a jar of air, timed until the flame goes out ---------- */
  // The candle uses oxygen at a steady rate and goes out when the oxygen in the jar falls to the same level, about 16 parts
  // in every 100 of the air, whatever the jar. So the time is in proportion to the volume: 0.024 s for every cm³ (a small
  // candle; real candles and jars vary). Modelled, not measured, with a small fixed error on each timing (up to 0.3 s), as a
  // hand on a stopwatch adds.
  const JAR_ERR = [0.2, -0.3, 0.1, 0.3, -0.2, 0.2, -0.1, -0.3];
  const jarTime = (V) => Math.round((0.024 * V + (V % 250 === 0 ? JAR_ERR[V / 250 - 1] || 0 : 0)) * 10) / 10;
  S.rig('jarrig', (host, cfg, api) => {
    const W = 340, H = 232, BY = 214, MAT = 208, CX = 128, still = S.reducedMotion();
    let V = cfg.V || 1000, state = 'ready', p = 0, raf = 0, t0 = 0, D = 2000, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Volume of the jar', fmt: (v) => `${v} cm³`, min: 250, max: 2000, step: 250, value: V, minus: 'A smaller jar', plus: 'A bigger jar', onChange: (v) => { V = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Cover the candle</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each time: the same small candle, relit and burning steadily on a heatproof mat, is covered with a jar full of fresh air, and the stopwatch runs from the moment the jar touches the mat until the flame goes out. The jar is aired between runs. The clock is sped up. Modelled, not measured, with a small error on each timing, as a hand on a stopwatch adds.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / D, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      D = 1400 + 25 * jarTime(V); t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const T = jarTime(V), done = state === 'done', run = state === 'running';
      const down = run ? Math.min(1, p / 0.12) : done ? 1 : 0, q = run ? clamp((p - 0.12) / 0.88, 0, 1) : done ? 1 : 0;
      const clock = run ? Math.floor(T * q * 10) / 10 : done ? T : 0;
      let g = `<line class="bench" x1="8" y1="${BY}" x2="332" y2="${BY}"/><rect x="${CX - 80}" y="${MAT}" width="160" height="6" rx="1.5" style="fill:color-mix(in srgb,var(--ink) 18%,var(--paper));stroke:var(--ink3);stroke-width:1"/>`;
      // the candle, its wick and its flame, which shrinks and flickers as the oxygen runs low
      g += `<rect x="${CX - 8}" y="${MAT - 32}" width="16" height="32" rx="2" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.4"/><line x1="${CX}" y1="${MAT - 32}" x2="${CX}" y2="${MAT - 37}" style="stroke:var(--ink);stroke-width:1.6"/>`;
      const fl = done ? 0 : 1 - 0.55 * Math.pow(q, 2.5);
      if (fl > 0) { const fh = 15 * fl, fw = 5 * fl, fy = MAT - 37; g += `<path d="M${CX} ${f1(fy - fh)}C${f1(CX + fw)} ${f1(fy - fh * 0.45)} ${f1(CX + fw)} ${fy} ${CX} ${fy}C${f1(CX - fw)} ${fy} ${f1(CX - fw)} ${f1(fy - fh * 0.45)} ${CX} ${f1(fy - fh)}Z" style="fill:#e2602a"/><path d="M${CX} ${f1(fy - fh * 0.55)}C${f1(CX + fw * 0.45)} ${f1(fy - fh * 0.25)} ${f1(CX + fw * 0.4)} ${fy - 1} ${CX} ${fy - 1}C${f1(CX - fw * 0.4)} ${fy - 1} ${f1(CX - fw * 0.45)} ${f1(fy - fh * 0.25)} ${CX} ${f1(fy - fh * 0.55)}Z" style="fill:#f3c34a"/>`; }
      if (done) g += `<path d="M${CX} ${MAT - 39}c-4 -6 4 -10 0 -16s4 -10 0 -16" style="fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:2 3"/>`;
      // the jar: an upturned glass, its size from its volume, held above until it covers the candle
      const s = Math.cbrt(V / 2000), jw = 150 * s, jh = 170 * s, lift = 26 * (1 - down), bot = MAT - lift, top = bot - jh;
      g += `<path d="M${f1(CX - jw / 2)} ${f1(bot)}V${f1(top + 8)}Q${f1(CX - jw / 2)} ${f1(top)} ${f1(CX - jw / 2 + 8)} ${f1(top)}H${f1(CX + jw / 2 - 8)}Q${f1(CX + jw / 2)} ${f1(top)} ${f1(CX + jw / 2)} ${f1(top + 8)}V${f1(bot)}" style="fill:color-mix(in srgb,var(--physics) 6%,transparent)" class="glass"/>`;
      g += `<text class="halo" x="${CX}" y="${f1(top - 8)}" text-anchor="middle">${V} cm³</text>`;
      // the stopwatch
      g += `<rect x="236" y="120" width="92" height="56" rx="12" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="${282 - 4}" y="112" width="8" height="8" rx="2" style="fill:var(--ink3)"/>`;
      g += `<rect class="lcd" x="246" y="134" width="72" height="28" rx="5"/><text class="lcdt" x="310" y="154" text-anchor="end">${clock.toFixed(1)} s</text><text x="282" y="194" text-anchor="middle">stopwatch</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The flame went out ${T.toFixed(1)} seconds after the ${V} cubic centimetre jar covered it.` : run ? `A ${V} cubic centimetre jar covers a burning candle. The stopwatch reads ${clock.toFixed(1)} seconds.` : `A burning candle on a heatproof mat, with a ${V} cubic centimetre jar held above it, and a stopwatch at zero.`);
      read.innerHTML = `<span>Jar</span><b>${V} cm³</b><span>Burned for</span><b>${done ? `${T.toFixed(1)} s` : run ? 'timing' : '?'}</b>`;
      go.textContent = run ? 'Burning' : done ? 'Air the jar and relight' : 'Cover the candle';
      go.disabled = off || run;
      note.textContent = done ? `The flame went out after ${T.toFixed(1)} s. Record it, or try a different jar.` : run ? 'Timing: watch the flame.' : 'The candle is burning steadily. Cover it with the jar, and the stopwatch starts.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: V, y: jarTime(V) } : null),
      at: (x) => ({ x, y: jarTime(x) }),
      set(x) { if (!(x >= 100 && x <= 3000)) return null; cancelAnimationFrame(raf); raf = 0; V = x; if (x % 250 === 0 && x <= 2000) st.set(x); state = 'done'; p = 1; draw(); return { x, y: jarTime(x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.jarTime = jarTime;

  /* ---------- rustrig: damp iron wool in a tube of air standing in water, read each day ---------- */
  // 50.0 cm³ of air is trapped above the water. Rusting iron takes oxygen from it, and the water rises to take its place. Air
  // is about 21 parts in every 100 oxygen, and damp iron wool uses almost all of it, 10.4 cm³, most in the first two days.
  // The tube is read to the nearest 0.2 cm³. Modelled on typical class results, not measured, with a small fixed error.
  const RUST_ERR = [0, 0.2, -0.2, 0.2, 0, 0, 0, 0, 0];
  const rustUsed = (d) => Math.round((10.4 * (1 - Math.exp(-d / 1.6)) + (RUST_ERR[d] || 0)) * 5) / 5;
  S.rig('rustrig', (host, cfg, api) => {
    const W = 340, H = 240, END = 8, TOP = 30, ZERO = 166, still = S.reducedMotion(), PER = (ZERO - TOP) / 50;
    let d = 0, shown = 0, moving = false, raf = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait a day</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', 'Two tubes, each holding 50.0 cm³ of air above water in a trough. Tube A has damp iron wool pushed to its top; tube B, the control, has none. The level is read each day to the nearest 0.2 cm³. Modelled on typical class results, not measured, with a small error on each reading.'));
    go.addEventListener('click', () => {
      if (off || moving || d >= END) return;
      d += 1;
      if (still) { shown = d; draw(); api.changed(); return; }
      moving = true; frame.from = shown; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; d = 0; shown = 0; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const q = clamp((now - frame.t0) / 900, 0, 1);
      shown = frame.from + (d - frame.from) * q; draw();
      if (q < 1) raf = requestAnimationFrame(frame); else { raf = 0; moving = false; shown = d; draw(); api.changed(); }
    }
    // the volume used, drawn smoothly between whole days while the day passes
    const usedAt = (x) => { const a = Math.floor(x), b = Math.min(END, a + 1); return a === x ? rustUsed(a) : rustUsed(a) + (rustUsed(b) - rustUsed(a)) * (x - a); };
    function tube(cx, used, wool, label) {
      const lvl = ZERO - used * PER;
      let g = `<rect class="water" x="${cx - 12}" y="${f1(lvl)}" width="24" height="${f1(204 - lvl)}"/><line x1="${cx - 12}" y1="${f1(lvl)}" x2="${cx + 12}" y2="${f1(lvl)}" style="stroke:var(--ink2);stroke-width:1.2"/>`;
      if (wool != null) { const c = `color-mix(in srgb,#a0522d ${Math.round(wool * 85)}%,#8b8d92)`; g += `<path d="M${cx - 9} ${TOP + 4}c4 6 8 -4 12 3s-6 8 -2 12 8 -6 8 2-10 6-14 2 2 -8 -4 -9z" style="fill:none;stroke:${c};stroke-width:2.4;stroke-linejoin:round"/><path d="M${cx - 8} ${TOP + 14}c5 -4 9 4 14 -1" style="fill:none;stroke:${c};stroke-width:2"/>`; }
      for (let v = 0; v <= 50; v += 5) { const y = TOP + v * PER; g += `<line class="tick" x1="${cx + 12}" y1="${f1(y)}" x2="${cx + (v % 10 ? 7 : 4)}" y2="${f1(y)}"/>`; if (v % 10 === 0) g += `<text class="num" x="${cx + 16}" y="${f1(y + 4)}" style="font-size:10.5px">${v}</text>`; }
      g += `<path d="M${cx - 13} 206V${TOP + 6}Q${cx - 13} ${TOP - 2} ${cx - 5} ${TOP - 2}H${cx + 5}Q${cx + 13} ${TOP - 2} ${cx + 13} ${TOP + 6}V206" class="glass" style="stroke-width:2"/>`;
      return g + `<text x="${cx}" y="${TOP - 12}" text-anchor="middle">${label}</text>`;
    }
    function draw() {
      const u = usedAt(shown), wool = u / 10.4;
      let g = `<line class="bench" x1="8" y1="226" x2="332" y2="226"/>`;
      // the trough of water
      g += `<rect class="water" x="34" y="184" width="272" height="38"/><path d="M30 178V222H310V178" class="glass" style="stroke-width:2.2"/><line x1="34" y1="184" x2="306" y2="184" style="stroke:var(--ink3);stroke-width:1"/>`;
      g += tube(118, u, wool, 'A: damp iron wool') + tube(236, 0, null, 'B: no iron wool');
      g += `<text x="300" y="216" text-anchor="end">water</text><text x="20" y="${ZERO + 4}" style="font-size:11px">start</text><line x1="50" y1="${ZERO}" x2="102" y2="${ZERO}" style="stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`;
      svg.innerHTML = g;
      const r = rustUsed(d);
      svg.setAttribute('aria-label', `Day ${d}. In tube A, with damp iron wool, the water has risen ${r.toFixed(1)} cubic centimetres, so ${(50 - r).toFixed(1)} cubic centimetres of air are left. In tube B, with no iron wool, the water has not moved.`);
      read.innerHTML = `<span>Day</span><b>${moving ? 'passing' : d}</b><span>Air left in A</span><b>${moving ? 'changing' : `${(50 - r).toFixed(1)} cm³`}</b><span>Air used up in A</span><b>${moving ? 'changing' : `${r.toFixed(1)} cm³`}</b><span>Air left in B</span><b>50.0 cm³</b>`;
      note.textContent = moving ? 'A day passes.' : d === 0 ? 'Day 0: the tubes have just been set up. Record the reading, then wait a day.' : `Day ${d}: ${r.toFixed(1)} cm³ of air used up in tube A since the start; tube B has not changed.${d >= END ? ` That is ${END} days.` : ''}`;
      go.disabled = off || moving || d >= END;
      go.textContent = d >= END ? `That is ${END} days` : 'Wait a day';
      again.disabled = off || moving || d === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: d, y: rustUsed(d) }),
      at: (x) => ({ x, y: rustUsed(x) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END) return null; cancelAnimationFrame(raf); raf = 0; moving = false; d = x; shown = x; draw(); return { x, y: rustUsed(x) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.rustUsed = rustUsed;

  /* ---------- woodrig: twenty woodlice in a choice chamber, counted on each side once a minute ---------- */
  // Ten woodlice start on each side. Over damp paper they slow down and stay; over the drying agent they keep moving, so
  // they collect on the damp side, about 18 of the 20 after a few minutes. With both sides dry (the control) they stay
  // about evenly spread. The counts are fixed, modelled on typical class results, not measured.
  const WOOD = { damp: [10, 13, 15, 15, 17, 17, 18, 18, 17, 18, 18], control: [10, 9, 11, 10, 10, 9, 11, 10, 11, 10, 9] };
  const woodCount = (mode, t) => (WOOD[mode] || WOOD.damp)[t];
  const WRANK = [3, 11, 7, 16, 0, 9, 14, 5, 18, 2, 12, 6, 19, 1, 10, 15, 4, 13, 8, 17];
  const hsh = (a, b) => { const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return v - Math.floor(v); };
  let woodSeq = 0;
  S.rig('woodrig', (host, cfg, api) => {
    const cid = `wdclip${++woodSeq}`;
    const W = 340, H = 252, CX = 150, CY = 112, R = 92, END = 10, mode = cfg.mode === 'control' ? 'control' : 'damp', still = S.reducedMotion();
    let t = 0, shown = 0, moving = false, raf = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait a minute</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', mode === 'control'
      ? 'The control: the same chamber with drying agent under both halves, so both sides are dry. Twenty woodlice on a gauze floor, ten put on each side, in an even, dim light. Counted once a minute. Modelled on typical class results, not measured.'
      : 'A choice chamber: drying agent under the left half, wet paper under the right, and a gauze floor between the woodlice and both. Twenty woodlice, ten put on each side, in an even, dim light. Counted once a minute. Modelled on typical class results, not measured.'));
    go.addEventListener('click', () => {
      if (off || moving || t >= END) return;
      t += 1;
      if (still) { shown = t; draw(); api.changed(); return; }
      moving = true; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; shown = 0; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const q = clamp((now - frame.t0) / 1100, 0, 1);
      shown = t - 1 + q; draw();
      if (q < 1) raf = requestAnimationFrame(frame); else { raf = 0; moving = false; shown = t; draw(); api.changed(); }
    }
    // where woodlouse i is at minute m: its side from its rank, its place in that half from a fixed hash
    function spot(i, m) {
      const right = WRANK[i] < woodCount(mode, m);
      const settle = mode === 'damp' && right && m > 0 ? Math.min(1, m / 4) : 0;
      const a = (hsh(i, m * 3 + 1) - 0.5) * 2.6, r = 12 + (52 - 10 * settle) * Math.sqrt(hsh(i, m * 3 + 2)) + 12 * settle;
      const ang = right ? a : Math.PI + a;
      return [CX + Math.cos(ang) * r + (right ? 6 : -6), CY + Math.sin(ang) * r * 0.97];
    }
    function louse(x, y, hd) {
      const d = hd * 180 / Math.PI;
      return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(d)})"><ellipse rx="7" ry="4.3" style="fill:color-mix(in srgb,var(--ink) 52%,var(--paper));stroke:var(--ink);stroke-width:.9"/><line x1="-2.6" y1="-4" x2="-2.6" y2="4" style="stroke:var(--paper);stroke-width:.8"/><line x1="0.6" y1="-4.2" x2="0.6" y2="4.2" style="stroke:var(--paper);stroke-width:.8"/><line x1="3.6" y1="-3.6" x2="3.6" y2="3.6" style="stroke:var(--paper);stroke-width:.8"/><line x1="7" y1="-1.5" x2="10" y2="-3.5" style="stroke:var(--ink);stroke-width:.9"/><line x1="7" y1="1.5" x2="10" y2="3.5" style="stroke:var(--ink);stroke-width:.9"/></g>`;
    }
    function draw() {
      const a = Math.floor(shown), b = Math.min(END, a + 1), q = shown - a;
      let g = `<defs><clipPath id="${cid}"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath></defs>`;
      const dry = 'color-mix(in srgb,#C9B27A 26%,var(--paper))', damp = 'color-mix(in srgb,var(--physics) 20%,var(--paper))';
      g += `<g clip-path="url(#${cid})"><rect x="${CX - R}" y="${CY - R}" width="${R}" height="${2 * R}" style="fill:${dry}"/><rect x="${CX}" y="${CY - R}" width="${R}" height="${2 * R}" style="fill:${mode === 'control' ? dry : damp}"/>`;
      for (let k = -R; k <= R; k += 9) g += `<line x1="${CX - R}" y1="${CY + k}" x2="${CX + R}" y2="${CY + k}" style="stroke:var(--ink3);stroke-width:.4;opacity:.5"/><line x1="${CX + k}" y1="${CY - R}" x2="${CX + k}" y2="${CY + R}" style="stroke:var(--ink3);stroke-width:.4;opacity:.5"/>`;
      g += `</g><line x1="${CX}" y1="${CY - R}" x2="${CX}" y2="${CY + R}" style="stroke:var(--ink2);stroke-width:1.6;stroke-dasharray:6 4"/><circle cx="${CX}" cy="${CY}" r="${R}" class="glass" style="stroke-width:2.4"/>`;
      for (let i = 0; i < 20; i++) {
        const p0 = spot(i, a), p1 = spot(i, b), x = p0[0] + (p1[0] - p0[0]) * q, y = p0[1] + (p1[1] - p0[1]) * q;
        const mv = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 1 && moving;
        g += louse(x, y, mv ? Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) : hsh(i, a * 7 + 5) * 6.283);
      }
      g += `<text x="${CX - 50}" y="${CY + R + 18}" text-anchor="middle">left: dry</text><text x="${CX + 50}" y="${CY + R + 18}" text-anchor="middle">right: ${mode === 'control' ? 'dry' : 'damp'}</text>`;
      g += `<text x="${CX - 50}" y="${CY + R + 33}" text-anchor="middle" style="font-size:11px">drying agent below</text><text x="${CX + 50}" y="${CY + R + 33}" text-anchor="middle" style="font-size:11px">${mode === 'control' ? 'drying agent below' : 'wet paper below'}</text>`;
      g += `<rect x="258" y="14" width="74" height="46" rx="10" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="266" y="22" width="58" height="26" rx="4"/><text class="lcdt" x="318" y="41" text-anchor="end">${moving ? '…' : `${t} min`}</text>`;
      svg.innerHTML = g;
      const n = woodCount(mode, t);
      svg.setAttribute('aria-label', `Minute ${t}. ${n} of the 20 woodlice are on the right side, which is ${mode === 'control' ? 'dry' : 'damp'}, and ${20 - n} on the left side, which is dry.`);
      read.innerHTML = `<span>Minute</span><b>${moving ? 'passing' : t}</b><span>On the right (${mode === 'control' ? 'dry' : 'damp'})</span><b>${moving ? 'moving' : n}</b><span>On the left (dry)</span><b>${moving ? 'moving' : 20 - n}</b>`;
      note.textContent = moving ? 'A minute passes. Watch where they go.' : t === 0 ? 'Minute 0: ten on each side. Record the count, then wait a minute.' : `Minute ${t}: ${n} on the right, ${20 - n} on the left.${t >= END ? ` That is ${END} minutes.` : ''}`;
      go.disabled = off || moving || t >= END;
      go.textContent = t >= END ? `That is ${END} minutes` : 'Wait a minute';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: woodCount(mode, t) }),
      at: (x) => ({ x, y: woodCount(mode, x) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END) return null; cancelAnimationFrame(raf); raf = 0; moving = false; t = x; shown = x; draw(); return { x, y: woodCount(mode, x) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.woodCount = woodCount;

  /* ---------- litterrig: bags of dead leaves on a forest floor, one dug up, dried and weighed every two weeks ---------- */
  // Each bag starts with 10.0 g of dried leaves. The same fraction of what is left goes each week: 10% in coarse mesh, which
  // lets in earthworms, woodlice and other small animals, and 4% in fine mesh, which keeps them out and leaves the leaves to
  // bacteria and fungi alone. The rates are chosen to show the pattern, typical of a warm, wet forest floor, not measured.
  // The balance reads to 0.1 g, with a small fixed error.
  const LIT = { coarse: { r: 0.9, err: [0, 0.1, -0.1, 0.1, 0, -0.1, 0.1, 0, 0] }, fine: { r: 0.96, err: [0, -0.1, 0.1, 0, 0.1, -0.1, 0, 0.1, 0] } };
  const litMass = (mesh, wk) => { const L = LIT[mesh] || LIT.coarse; return Math.round((10 * Math.pow(L.r, wk) + (wk % 2 === 0 ? L.err[wk / 2] || 0 : 0)) * 10) / 10; };
  S.rig('litterrig', (host, cfg, api) => {
    const W = 340, H = 236, END = 16, mesh = cfg.mesh === 'fine' ? 'fine' : 'coarse', still = S.reducedMotion();
    let wk = 0, moving = false, tm = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait two weeks</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `Nine bags of ${mesh} mesh (holes ${mesh === 'fine' ? '0.5 mm' : '5 mm'} across), each holding 10.0 g of dried leaves, laid in the leaf litter on a forest floor. One bag is dug up at the start and one every two weeks; its leaves are rinsed of soil, dried in an oven and weighed. Modelled, with rates chosen to show the pattern, not measured.`));
    go.addEventListener('click', () => {
      if (off || moving || wk >= END) return;
      wk += 2;
      if (still) { draw(); api.changed(); return; }
      moving = true; draw(); api.changed();
      tm = setTimeout(() => { tm = 0; if (!host.isConnected) return; moving = false; draw(); api.changed(); }, 900);
    });
    again.addEventListener('click', () => { if (off || moving) return; wk = 0; draw(); api.changed(); });
    function leaf(x, y, a, s, c) { return `<path transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})" d="M-7 0Q0 -5 7 0Q0 5 -7 0Z" style="fill:${c};stroke:color-mix(in srgb,#6b4a22 70%,var(--ink));stroke-width:.7"/>`; }
    function draw() {
      const m = litMass(mesh, wk), dug = wk / 2 + 1, left = 9 - dug, GY = 72;
      let g = `<rect x="8" y="${GY}" width="324" height="44" style="fill:color-mix(in srgb,#7a5a35 22%,var(--paper))"/><rect x="8" y="${GY + 44}" width="324" height="20" style="fill:color-mix(in srgb,#7a5a35 34%,var(--paper))"/>`;
      g += `<text x="14" y="${GY + 59}" style="font-size:11px">soil</text><text x="14" y="${GY - 6}" style="font-size:11px">leaf litter on the forest floor</text>`;
      for (let k = 0; k < 26; k++) g += leaf(20 + k * 12.3, GY + 4 + hsh(k, 2) * 12, hsh(k, 3) * 180, 0.9, `color-mix(in srgb,#b07a3a ${40 + Math.round(hsh(k, 4) * 30)}%,var(--paper))`);
      // the bags still in the ground, nine at the start, one fewer each time one is dug up
      const sp = mesh === 'fine' ? 2.2 : 5.5;
      for (let k = 0; k < 9; k++) {
        const x = 26 + k * 34, y = GY + 16, here = k >= dug;
        if (!here) { g += `<rect x="${x}" y="${y}" width="26" height="16" rx="2" style="fill:none;stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 3"/>`; continue; }
        g += `<rect x="${x}" y="${y}" width="26" height="16" rx="2" style="fill:color-mix(in srgb,#b07a3a ${Math.round(18 + 40 * litMass(mesh, wk) / 10)}%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
        for (let u = sp; u < 26; u += sp) g += `<line x1="${f1(x + u)}" y1="${y}" x2="${f1(x + u)}" y2="${y + 16}" style="stroke:var(--ink3);stroke-width:.5"/>`;
        for (let u = sp; u < 16; u += sp) g += `<line x1="${x}" y1="${f1(y + u)}" x2="${x + 26}" y2="${f1(y + u)}" style="stroke:var(--ink3);stroke-width:.5"/>`;
      }
      if (mesh === 'coarse') g += `<path d="M${Math.min(282, 26 + Math.min(8, dug) * 34 - 6)} ${GY + 46}c6 -8 12 4 18 -4s10 2 14 -6" style="fill:none;stroke:color-mix(in srgb,#b0606a 80%,var(--ink));stroke-width:3.2;stroke-linecap:round"/>`;
      // the balance with the last bag's dried leaves
      const BX = 214, BY = 224;
      g += `<rect class="scale" x="${BX}" y="${BY - 22}" width="112" height="22" rx="4"/><rect class="lcd" x="${BX + 40}" y="${BY - 18}" width="66" height="15" rx="2"/><text class="lcdt" x="${BX + 102}" y="${BY - 6}" text-anchor="end" style="font-size:12.5px">${moving ? '…' : `${m.toFixed(1)} g`}</text>`;
      g += `<line x1="${BX + 8}" y1="${BY - 24}" x2="${BX + 104}" y2="${BY - 24}" style="stroke:var(--ink2);stroke-width:2.2"/>`;
      if (!moving) { const n = Math.max(1, Math.round(m * 1.6)); for (let k = 0; k < n; k++) g += leaf(BX + 56 + (hsh(k, 9) - 0.5) * (12 + m * 5), BY - 28 - hsh(k, 8) * (2 + m * 1.6), hsh(k, 7) * 180, 0.8, 'color-mix(in srgb,#8a5a2a 60%,var(--paper))'); }
      g += `<text x="${BX + 56}" y="${BY - 58}" text-anchor="middle" style="font-size:11px">dried, then weighed</text>`;
      g += `<text x="20" y="${BY - 34}">${mesh === 'fine' ? 'fine' : 'coarse'} mesh bags</text><text x="20" y="${BY - 16}" style="font-size:11px">${mesh === 'fine' ? 'holes 0.5 mm: animals kept out' : 'holes 5 mm: small animals get in'}</text>`;
      g += `<rect x="20" y="14" width="96" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="27" y="21" width="82" height="26" rx="4"/><text class="lcdt" x="103" y="40" text-anchor="end">${moving ? '…' : `week ${wk}`}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Week ${wk}. The ${mesh} mesh bag dug up this week holds ${m.toFixed(1)} grams of dried leaves, from 10.0 grams at the start. ${left} bags are still in the ground.`);
      read.innerHTML = `<span>Week</span><b>${moving ? 'passing' : wk}</b><span>Leaves left in the bag</span><b>${moving ? 'drying' : `${m.toFixed(1)} g`}</b><span>Bags still in the ground</span><b>${left}</b>`;
      note.textContent = moving ? 'Two weeks pass. A bag is dug up, dried and weighed.' : wk === 0 ? 'Week 0: the first bag, dug up at once, holds the 10.0 g it started with. Record it, then wait two weeks.' : `Week ${wk}: ${m.toFixed(1)} g of leaves left in the bag.${wk >= END ? ' That was the last bag.' : ''}`;
      go.disabled = off || moving || wk >= END;
      go.textContent = wk >= END ? 'No bags left' : 'Wait two weeks';
      again.disabled = off || moving || wk === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: wk, y: litMass(mesh, wk) }),
      at: (x) => ({ x, y: litMass(mesh, x) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 24) return null; clearTimeout(tm); tm = 0; moving = false; wk = x; draw(); return { x, y: litMass(mesh, x) }; },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(tm); tm = 0; },
    };
  });
  S.litMass = litMass;

  /* ---------- catrig: a caterpillar weighed, fed a weighed piece of cabbage leaf until it is all eaten, weighed again ---------- */
  // Each run is a fresh caterpillar of about 0.80 g. It gains about 0.12 g for each 1 g of leaf it eats: most of the food
  // is released in respiration or passes out as droppings. Modelled on typical class results, not measured, with a small
  // fixed error on each gain; the balance reads to 0.01 g.
  const CAT_BEF = [0.02, -0.01, 0.03, 0, -0.02, 0.01, -0.03, 0.02, 0, -0.01];
  const CAT_ERR = [0.01, -0.01, 0, 0.01, -0.01, 0, 0.01, -0.01, 0, 0.01];
  const catIdx = (x) => { const k = Math.round(x * 2) - 1; return Math.abs(x * 2 - Math.round(x * 2)) < 1e-9 && k >= 0 && k < 10 ? k : -1; };
  const catGain = (x) => { const k = catIdx(x); return r2(0.12 * x + (k >= 0 ? CAT_ERR[k] : 0)); };
  const catRow = (x) => { const k = catIdx(x), before = r2(0.8 + (k >= 0 ? CAT_BEF[k] : 0)), y = catGain(x); return { x, y, before, after: r2(before + y) }; };
  S.rig('catrig', (host, cfg, api) => {
    const W = 340, H = 214, still = S.reducedMotion();
    let L = cfg.L || 2, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 66 ${W} ${H - 66}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Cabbage leaf given', fmt: (v) => `${v.toFixed(1)} g`, min: 0.5, max: 5, step: 0.5, value: L, minus: 'Less leaf', plus: 'More leaf', onChange: (v) => { L = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Feed it</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each time: a fresh cabbage white caterpillar of about 0.80 g, weighed, then kept in a pot at the same temperature with a weighed piece of cabbage leaf until the leaf is all eaten (a few days, with the droppings cleared away each day), and weighed again. The days are sped up. Modelled on typical class results, not measured, with a small error on each gain.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1800, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function cater(x, y, s) {
      let g = '';
      for (let k = 6; k >= 0; k--) g += `<circle cx="${f1(x - k * 7.4 * s)}" cy="${f1(y - Math.sin(k * 0.9) * 2.2 * s)}" r="${f1((k === 0 ? 5.6 : 5) * s)}" style="fill:color-mix(in srgb,#7fa83a 75%,var(--paper));stroke:color-mix(in srgb,#3f5a1a 80%,var(--ink));stroke-width:1"/>`;
      for (let k = 1; k < 7; k++) g += `<circle cx="${f1(x - k * 7.4 * s)}" cy="${f1(y - Math.sin(k * 0.9) * 2.2 * s - 1.5 * s)}" r="${f1(1 * s)}" style="fill:#e3c64a"/>`;
      return g + `<circle cx="${f1(x + 2.2 * s)}" cy="${f1(y - 1.4 * s)}" r="${f1(1.1 * s)}" style="fill:var(--ink)"/>`;
    }
    function draw() {
      const R = catRow(L), done = state === 'done', run = state === 'running', q = done ? 1 : run ? p : 0;
      let g = `<line class="bench" x1="8" y1="200" x2="332" y2="200"/>`;
      // the pot, seen from the side, with what is left of the leaf
      g += `<path d="M24 92V188Q24 196 32 196H176Q184 196 184 188V92" class="glass" style="stroke-width:2.2"/><line x1="20" y1="92" x2="188" y2="92" style="stroke:var(--ink2);stroke-width:2.4"/>`;
      const left = L * (1 - q), lw = 30 + 26 * Math.sqrt(left / 5) * 2.2;
      if (left > 0.01) g += `<path d="M${f1(104 - lw / 2)} 188Q${104} ${f1(188 - lw * 0.55)} ${f1(104 + lw / 2)} 188Z" style="fill:color-mix(in srgb,#8fbf5a 70%,var(--paper));stroke:color-mix(in srgb,#3f6a1a 80%,var(--ink));stroke-width:1.2"/><path d="M${f1(104 - lw / 2 + 4)} 187Q104 ${f1(188 - lw * 0.32)} ${f1(104 + lw / 2 - 4)} 187" style="fill:none;stroke:color-mix(in srgb,#3f6a1a 60%,var(--paper));stroke-width:.9"/>`;
      const s = 1 + 0.5 * (R.y * q) / 0.6, cy = left > 0.01 ? Math.max(150, 186 - lw * 0.4) : 184;
      if (run) g += cater(118 + 20 * s, cy, s);
      g += `<text x="104" y="84" text-anchor="middle">pot</text>`;
      // the balance and its reading
      g += `<rect class="scale" x="212" y="166" width="112" height="26" rx="4"/><rect class="lcd" x="238" y="171" width="80" height="16" rx="2"/><text class="lcdt" x="314" y="184" text-anchor="end" style="font-size:13px">${done ? `${R.after.toFixed(2)} g` : run ? '…' : `${R.before.toFixed(2)} g`}</text><line x1="220" y1="164" x2="316" y2="164" style="stroke:var(--ink2);stroke-width:2.2"/>`;
      if (!run) g += cater(282, 158, done ? 1 + 0.5 * R.y / 0.6 : 1);
      g += `<text x="268" y="${done ? 124 : 132}" text-anchor="middle" style="font-size:11px">${done ? 'weighed after' : 'weighed before'}</text>`;
      g += `<text class="halo" x="104" y="${f1(Math.min(170, 188 - lw * 0.55 - 8))}" text-anchor="middle">${left > 0.01 ? `${left.toFixed(1)} g of leaf` : 'all eaten'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The caterpillar ate all ${L.toFixed(1)} grams of leaf and went from ${R.before.toFixed(2)} grams to ${R.after.toFixed(2)} grams, a gain of ${R.y.toFixed(2)} grams.` : `A caterpillar of ${R.before.toFixed(2)} grams in a pot with ${L.toFixed(1)} grams of cabbage leaf.`);
      read.innerHTML = `<span>Leaf eaten</span><b>${done ? `${L.toFixed(1)} g` : run ? 'eating' : '?'}</b><span>Caterpillar before</span><b>${R.before.toFixed(2)} g</b><span>Caterpillar after</span><b>${done ? `${R.after.toFixed(2)} g` : '?'}</b><span>Gain in mass</span><b>${done ? `${R.y.toFixed(2)} g` : '?'}</b>`;
      go.textContent = run ? 'Eating' : done ? 'A new caterpillar' : 'Feed it';
      go.disabled = off || run;
      note.textContent = done ? `It ate all ${L.toFixed(1)} g of leaf and gained ${R.y.toFixed(2)} g. Record it, or try a different piece of leaf.` : run ? 'A few days pass while it eats.' : `Weighed: ${R.before.toFixed(2)} g. Give it the leaf, and wait until it is all eaten.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: L, y: catGain(L) } : null),
      at: (x) => ({ x, y: catGain(x) }),
      set(x) { if (!(x >= 0.25 && x <= 6)) return null; cancelAnimationFrame(raf); raf = 0; L = x; if (catIdx(x) >= 0) st.set(x); state = 'done'; p = 1; draw(); return { x, y: catGain(x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.catGain = catGain;

  /* ---------- duckrig: duckweed in a dish of water with or without minerals, the fronds counted every two days ---------- */
  // Ten fronds to start. With minerals, the number is multiplied by about 1.74 every two days (it doubles in about two and a
  // half days); in distilled water, with no minerals, by about 1.17. Modelled, with rates typical of duckweed in good light,
  // not measured; the counts carry a small fixed error.
  const DUCK = { minerals: [10, 17, 31, 52, 94, 158, 282], distilled: [10, 12, 14, 16, 19, 22, 25] };
  const duckCount = (water, d) => (DUCK[water] || DUCK.minerals)[d / 2];
  const DSLOTS = (() => { const a = []; for (let k = 0; k < 300; k++) { const r = 84 * Math.sqrt((k + 0.5) / 300), t = k * 2.39996; a.push([r * Math.cos(t), r * Math.sin(t), hsh(k, 31)]); } return a.sort((u, v) => u[2] - v[2]); })();
  S.rig('duckrig', (host, cfg, api) => {
    const W = 340, H = 232, CX = 132, CY = 116, END = 12, water = cfg.water === 'distilled' ? 'distilled' : 'minerals', still = S.reducedMotion();
    let d = 0, shown = 0, moving = false, raf = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait two days</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `Ten duckweed fronds from one plant, floating on 200 cm³ of ${water === 'distilled' ? 'distilled water, with no minerals' : 'water with minerals added'}, in a dish under a lamp, at the same temperature. The fronds are counted every two days. Modelled, with rates typical of duckweed in good light, not measured.`));
    go.addEventListener('click', () => {
      if (off || moving || d >= END) return;
      d += 2;
      if (still) { shown = d; draw(); api.changed(); return; }
      moving = true; frame.from = shown; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; d = 0; shown = 0; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const q = clamp((now - frame.t0) / 1000, 0, 1);
      shown = frame.from + (d - frame.from) * q; draw();
      if (q < 1) raf = requestAnimationFrame(frame); else { raf = 0; moving = false; shown = d; draw(); api.changed(); }
    }
    function draw() {
      const a = Math.floor(shown / 2) * 2, b = Math.min(END, a + 2), q = (shown - a) / 2;
      const n = Math.round(duckCount(water, a) + (duckCount(water, b) - duckCount(water, a)) * q);
      const pale = water === 'distilled', col = pale ? 'color-mix(in srgb,#b7c75a 70%,var(--paper))' : 'color-mix(in srgb,#5f9a2e 82%,var(--paper))', sz = pale ? 0.82 : 1;
      let g = `<circle cx="${CX}" cy="${CY}" r="96" style="fill:color-mix(in srgb,var(--physics) 12%,var(--paper))"/><circle cx="${CX}" cy="${CY}" r="96" class="glass" style="stroke-width:2.4"/>`;
      for (let k = 0; k < n; k++) {
        const [x, y, h] = DSLOTS[k];
        g += `<ellipse cx="${f1(CX + x)}" cy="${f1(CY + y)}" rx="${f1(4.6 * sz)}" ry="${f1(3.3 * sz)}" transform="rotate(${Math.round(h * 180)} ${f1(CX + x)} ${f1(CY + y)})" style="fill:${col};stroke:color-mix(in srgb,#2f4a12 70%,var(--ink));stroke-width:.6"/>`;
      }
      g += `<rect x="248" y="18" width="84" height="46" rx="10" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="256" y="26" width="68" height="26" rx="4"/><text class="lcdt" x="318" y="45" text-anchor="end">${moving ? '…' : `day ${d}`}</text>`;
      g += `<text x="290" y="96" text-anchor="middle" style="font-size:11px">${pale ? 'distilled' : 'with'}</text><text x="290" y="110" text-anchor="middle" style="font-size:11px">${pale ? 'water' : 'minerals'}</text>`;
      g += `<text x="${CX}" y="226" text-anchor="middle" style="font-size:11px">seen from above</text>`;
      svg.innerHTML = g;
      const c = duckCount(water, d);
      svg.setAttribute('aria-label', `Day ${d}. ${c} duckweed fronds float on ${pale ? 'distilled water' : 'water with minerals'}, from 10 at the start.`);
      read.innerHTML = `<span>Day</span><b>${moving ? 'passing' : d}</b><span>Fronds counted</span><b>${moving ? 'growing' : c}</b>`;
      note.textContent = moving ? 'Two days pass.' : d === 0 ? 'Day 0: ten fronds. Record the count, then wait two days.' : `Day ${d}: ${c} fronds, from ${duckCount(water, d - 2)} two days before.${d >= END ? ` That is ${END} days.` : ''}`;
      go.disabled = off || moving || d >= END;
      go.textContent = d >= END ? `That is ${END} days` : 'Wait two days';
      again.disabled = off || moving || d === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: d, y: duckCount(water, d) }),
      at: (x) => ({ x, y: duckCount(water, x) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END || x % 2) return null; cancelAnimationFrame(raf); raf = 0; moving = false; d = x; shown = x; draw(); return { x, y: duckCount(water, x) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.duckCount = duckCount;

  /* ---------- circuit parts shared by wirerig and resrig, in the standard symbols of widgets/circuits.js ---------- */
  const ckSwitch = (x, y, on) => `<path class="ck-w" d="M${x - 22} ${y}H${x - 14}M${x + 14} ${y}H${x + 22}"/><circle class="ck-term" cx="${x - 14}" cy="${y}" r="2.6"/><circle class="ck-term" cx="${x + 14}" cy="${y}" r="2.6"/>` + (on ? `<path class="ck-p" d="M${x - 12} ${y}L${x + 12} ${y}"/>` : `<path class="ck-p" d="M${x - 12} ${y - 1}L${x + 11} ${y - 13}"/>`);
  const ckAmm = (x, y) => `<circle class="ck-pf" cx="${x}" cy="${y}" r="13"/><text class="ck-m" x="${x}" y="${y + 5}" text-anchor="middle">A</text>`;
  const ckRes = (x, y) => `<rect class="ck-pf" x="${x - 16}" y="${y - 6.5}" width="32" height="13"/>`;
  const ckBattery = (x, y) => { const art = S.circuitArt; return art ? `<g transform="translate(${x} ${y})">${art.cellSVG(2)}</g><text class="ck-n" x="${x - 9}" y="${y - 19}" text-anchor="middle" style="font-size:11px">+</text>` : `<rect class="ck-pf" x="${x - 14}" y="${y - 9}" width="28" height="18"/>`; };
  const ckHalf = () => (S.circuitArt ? S.circuitArt.cellHalf(2) : 14);
  /** The ammeter's reading climbing to its value, as a digital meter settles; at once when motion is reduced. */
  function settle(api, get, to, done) {
    const still = S.reducedMotion(), t0 = performance.now();
    let raf = 0;
    const step = (now) => { const p = clamp((now - t0) / 700, 0, 1); get(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(step); else { raf = 0; done(); } };
    if (still) { get(to); done(); return () => {}; }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }

  /* ---------- wirerig: a nichrome wire on a metre rule, the current read with the clip at a chosen length ---------- */
  // Two cells, 3.0 V with no resistance of their own (as in the circuit lessons), and a nichrome wire of 10 ohms for each
  // metre, so the current is 30 / length in cm, in amperes, read to 0.01 A on a digital ammeter with a small fixed error,
  // as a class's readings would carry. The clip is never put nearer than 20 cm: a shorter wire would take a large current
  // and grow hot. Modelled, not measured; a real wire warms a little and its resistance rises, which is left out.
  const WIRE_K = 30;
  const WERR = { 20: 0.02, 30: -0.01, 40: 0.01, 50: -0.01, 60: 0.01, 70: 0, 80: -0.01, 90: 0.01, 100: 0 };
  const wireI = (L) => Math.round((WIRE_K / L + (WERR[L] || 0)) * 100) / 100;
  S.rig('wirerig', (host, cfg, api) => {
    const W = 340, H = 214, X0 = 30, PX = 2.8, YW = 158, YT = 46;
    let L = cfg.L || 50, state = 'open', shown = 0, stop = () => {}, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg fc-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Length of wire in the circuit: from the end of the wire to the clip', fmt: (v) => `${v} cm`, min: 20, max: 100, step: 10, value: L, minus: 'Clip nearer the end', plus: 'Clip further along', onChange: (v) => { L = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Close the switch</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A thin nichrome wire, the wire of a heating element, stretched along a metre rule. The current passes only through the wire between its end, at 0 cm, and the crocodile clip. Two cells give 3.0 V. The switch is opened between readings so the wire stays cool, and the clip is never put nearer than 20 cm. Modelled, not measured: each reading carries a small error, as a real ammeter’s would.'));
    function reset() { stop(); state = 'open'; shown = 0; draw(); api.changed(); }
    go.addEventListener('click', () => {
      if (off || state === 'closing') return;
      if (state === 'on') { reset(); return; }
      state = 'closing'; api.changed();
      stop = settle(api, (v) => { shown = v; draw(); }, wireI(L), () => { state = 'on'; shown = wireI(L); draw(); api.changed(); });
    });
    function draw() {
      const xc = X0 + L * PX, on = state !== 'open', I = on ? shown : 0;
      let g = '';
      // the metre rule, under the wire
      g += `<rect x="${X0 - 8}" y="${YW + 8}" width="${100 * PX + 16}" height="24" rx="2" style="fill:color-mix(in srgb,#d8b46a 30%,var(--paper));stroke:var(--ink3);stroke-width:1"/>`;
      for (let c = 0; c <= 100; c += 5) g += `<line class="tick" x1="${f1(X0 + c * PX)}" y1="${YW + 8}" x2="${f1(X0 + c * PX)}" y2="${YW + (c % 10 === 0 ? 17 : 13)}"/>` + (c % 20 === 0 ? `<text class="num" x="${f1(X0 + c * PX)}" y="${YW + 29}" text-anchor="middle" style="font-size:10.5px">${c}</text>` : '');
      g += `<text x="${X0 + 100 * PX + 4}" y="${YW + 46}" text-anchor="end" style="font-size:11px">cm</text>`;
      // the wire: the part in the circuit drawn darker
      g += `<line x1="${X0}" y1="${YW}" x2="${X0 + 100 * PX}" y2="${YW}" style="stroke:var(--ink3);stroke-width:1.6"/>`;
      g += `<line x1="${X0}" y1="${YW}" x2="${f1(xc)}" y2="${YW}" style="stroke:${on ? 'var(--subj)' : 'var(--ink)'};stroke-width:2.6"/>`;
      g += `<circle class="ck-term" cx="${X0}" cy="${YW}" r="3.4"/><circle class="ck-term" cx="${X0 + 100 * PX}" cy="${YW}" r="3.4"/>`;
      // the circuit above: end of the wire up to the battery, the switch, the ammeter, then a lead down to the clip
      const xb = 92, xs = 166, xa = 236, xr = 306, ch = ckHalf();
      g += `<path class="ck-w" d="M${X0} ${YW}V${YT}H${xb - ch}M${xb + ch} ${YT}H${xs - 22}M${xs + 22} ${YT}H${xa - 13}M${xa + 13} ${YT}H${xr}V${YT + 26}"/>`;
      g += ckBattery(xb, YT) + ckSwitch(xs, YT, on) + ckAmm(xa, YT);
      g += `<path class="ck-w" d="M${xr} ${YT + 26}C${xr} ${YT + 70} ${f1(xc + 26)} ${YW - 46} ${f1(xc)} ${YW - 14}"/>`;
      // the crocodile clip, biting the wire
      g += `<path d="M${f1(xc - 5)} ${YW - 15}L${f1(xc + 5)} ${YW - 15}L${f1(xc + 3)} ${YW + 1}L${f1(xc - 3)} ${YW + 1}Z" style="fill:var(--shu);stroke:var(--ink);stroke-width:1"/><path d="M${f1(xc - 3)} ${YW + 1}L${f1(xc)} ${YW + 5}L${f1(xc + 3)} ${YW + 1}" style="fill:none;stroke:var(--ink);stroke-width:1"/>`;
      g += `<text class="halo" x="${f1(clamp(xc, 60, 290))}" y="${YW - 22}" text-anchor="middle">clip at ${L} cm</text>`;
      g += `<text class="halo" x="${xb}" y="${YT + 30}" text-anchor="middle" style="font-size:11.5px">3.0 V</text>`;
      g += `<text class="key" x="${xa}" y="${YT - 20}" text-anchor="middle">${on ? `${I.toFixed(2)} A` : '0.00 A'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A circuit: two cells, a switch, an ammeter and ${L} cm of nichrome wire between the end of the wire and a crocodile clip.${state === 'on' ? ` The ammeter reads ${wireI(L).toFixed(2)} A.` : ' The switch is open.'}`);
      read.innerHTML = `<span>Length of wire in the circuit</span><b>${L} cm</b><span>Ammeter</span><b>${state === 'on' ? `${wireI(L).toFixed(2)} A` : state === 'closing' ? '…' : 'switch open'}</b>`;
      go.textContent = state === 'on' ? 'Open the switch' : state === 'closing' ? 'Reading' : 'Close the switch';
      go.disabled = off || state === 'closing';
      note.textContent = state === 'on' ? `With ${L} cm of wire in the circuit, the current is ${wireI(L).toFixed(2)} A. Record it, or move the clip.` : state === 'closing' ? 'The ammeter settles.' : 'Put the clip where you want it, then close the switch.';
    }
    draw();
    return {
      read: () => (state === 'on' ? { x: L, y: wireI(L) } : null),
      at: (x) => ({ x, y: wireI(x) }),
      set(x) { if (!(x >= 15 && x <= 100)) return null; stop(); L = Math.round(x * 2) / 2; st.set(clamp(Math.round(L / 10) * 10, 20, 100)); state = 'on'; shown = wireI(L); draw(); return { x: L, y: wireI(L) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { stop(); },
    };
  });
  S.wireI = wireI;

  /* ---------- resrig: identical 10 ohm resistors side by side or end to end, the current from the battery read on an ammeter ---------- */
  // 3.0 V from two cells with no resistance of their own, and 10 ohm resistors, as in the Resistance lesson: side by side
  // (in parallel) each adds a path carrying 0.30 A, so the current is 0.30 A for each resistor; end to end (in series) the
  // current is 0.30 A divided by the number of resistors. Read to 0.01 A, with a small fixed error. Modelled, not measured.
  const RERR = { parallel: { 1: 0, 2: 0.01, 3: -0.01, 4: 0.02, 5: -0.01, 6: 0.01 }, series: { 1: 0, 2: 0, 3: 0.01, 4: 0, 5: 0, 6: 0 } };
  const resI = (arr, n) => Math.round(((arr === 'series' ? 0.3 / n : 0.3 * n) + ((RERR[arr] || {})[n] || 0)) * 100) / 100;
  S.rig('resrig', (host, cfg, api) => {
    const W = 340, H = 232, YT = 40, arr = cfg.arr === 'series' ? 'series' : 'parallel';
    let n = cfg.n || 1, state = 'open', shown = 0, stop = () => {}, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg fc-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const side = arr === 'series' ? 'end to end, in series' : 'side by side, in parallel';
    const st = stepper(w, { label: `Resistors, each 10 Ω, ${side}`, fmt: (v) => String(v), min: 1, max: 6, step: 1, value: n, minus: 'One resistor fewer', plus: 'One more resistor', onChange: (v) => { n = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Close the switch</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `Identical 10 Ω resistors, the resistors of the Resistance lesson, joined ${side}. Two cells give 3.0 V, and the ammeter is in the main wire beside the battery, so it reads the whole current from the battery. Modelled, not measured: each reading carries a small error, as a real ammeter’s would.`));
    function reset() { stop(); state = 'open'; shown = 0; draw(); api.changed(); }
    go.addEventListener('click', () => {
      if (off || state === 'closing') return;
      if (state === 'on') { reset(); return; }
      state = 'closing'; api.changed();
      stop = settle(api, (v) => { shown = v; draw(); }, resI(arr, n), () => { state = 'on'; shown = resI(arr, n); draw(); api.changed(); });
    });
    function draw() {
      const on = state !== 'open', xl = 30, xr = 310, xb = 92, xs = 170, xa = 248, ch = ckHalf();
      let g = `<path class="ck-w" d="M${xl} ${YT}H${xb - ch}M${xb + ch} ${YT}H${xs - 22}M${xs + 22} ${YT}H${xa - 13}M${xa + 13} ${YT}H${xr}"/>`;
      g += ckBattery(xb, YT) + ckSwitch(xs, YT, on) + ckAmm(xa, YT);
      g += `<text class="halo" x="${xb}" y="${YT + 30}" text-anchor="middle" style="font-size:11.5px">3.0 V</text>`;
      g += `<text class="key" x="${xa}" y="${YT - 19}" text-anchor="middle">${on ? `${shown.toFixed(2)} A` : '0.00 A'}</text>`;
      if (arr === 'series') {
        const y = 150, gap = 40, x0 = 170 - ((n - 1) * gap) / 2;
        let d = `M${xl} ${YT}V${y}H${x0 - 16}`;
        for (let k = 0; k < n; k++) { const x = x0 + k * gap; g += ckRes(x, y); d += k < n - 1 ? `M${x + 16} ${y}H${x + gap - 16}` : `M${x + 16} ${y}H${xr}V${YT}`; }
        g = `<path class="ck-w" d="${d}"/>` + g;
      } else {
        const ya = 88, gap = 22, ra = 104, rb = 236, yb = ya + (n - 1) * gap;
        let d = `M${xl} ${YT}V${ya}H${ra}V${yb}M${rb} ${ya}V${yb}M${rb} ${ya}H${xr}V${YT}`;
        for (let k = 0; k < n; k++) { const y = ya + k * gap; d += `M${ra} ${y}H${170 - 16}M${170 + 16} ${y}H${rb}`; g += ckRes(170, y); if (k < n - 1) g += `<circle class="ck-jn" cx="${ra}" cy="${y}" r="3"/><circle class="ck-jn" cx="${rb}" cy="${y}" r="3"/>`; }
        g = `<path class="ck-w" d="${d}"/>` + g;
      }
      g += `<text x="170" y="${H - 8}" text-anchor="middle" style="font-size:11.5px">each resistor 10 Ω</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A circuit: two cells, a switch, an ammeter in the main wire and ${n === 1 ? 'one 10 ohm resistor' : `${n} resistors of 10 ohms ${side}`}.${state === 'on' ? ` The ammeter reads ${resI(arr, n).toFixed(2)} A.` : ' The switch is open.'}`);
      read.innerHTML = `<span>Resistors ${arr === 'series' ? 'end to end' : 'side by side'}</span><b>${n}</b><span>Ammeter</span><b>${state === 'on' ? `${resI(arr, n).toFixed(2)} A` : state === 'closing' ? '…' : 'switch open'}</b>`;
      go.textContent = state === 'on' ? 'Open the switch' : state === 'closing' ? 'Reading' : 'Close the switch';
      go.disabled = off || state === 'closing';
      note.textContent = state === 'on' ? `With ${n === 1 ? 'one resistor' : `${n} resistors ${arr === 'series' ? 'end to end' : 'side by side'}`}, the current is ${resI(arr, n).toFixed(2)} A. Record it, or change the resistors.` : state === 'closing' ? 'The ammeter settles.' : `Choose how many resistors, then close the switch.`;
    }
    draw();
    return {
      read: () => (state === 'on' ? { x: n, y: resI(arr, n) } : null),
      at: (x) => ({ x, y: resI(arr, x) }),
      set(x) { if (!(x >= 1 && x <= 6 && Number.isInteger(x))) return null; stop(); n = x; st.set(n); state = 'on'; shown = resI(arr, n); draw(); return { x: n, y: resI(arr, n) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { stop(); },
    };
  });
  S.resI = resI;

  /* ---------- magrig: an electromagnet's paper clips against its turns, with the current kept the same ---------- */
  // An iron nail wound with 10 to 100 turns, the current set with a variable resistor and checked on the ammeter, at 2.0 A
  // or 1.0 A. The clips held are modelled as 0.15 for each ampere for each turn (the electromagnet widget's 3 for each
  // ampere for each 20 turns), with the scatter a real count would have. A real nail stops getting stronger once it is
  // strongly magnetised, which is left out. Modelled, not measured.
  const CLIPS = { 2: { 10: 3, 20: 6, 30: 10, 40: 12, 50: 15, 60: 17, 70: 22, 80: 24, 90: 27, 100: 31 }, 1: { 10: 1, 20: 3, 30: 5, 40: 6, 50: 8, 60: 9, 70: 10, 80: 12, 90: 13, 100: 15 } };
  const clipsHeld = (I, t) => { const T = CLIPS[I] || CLIPS[2]; return t in T ? T[t] : Math.round(0.15 * (I || 2) * t); };
  const clipPath = (x, y, a = 0) => `<path class="el-clip" transform="translate(${f1(x)} ${f1(y)}) rotate(${a})" d="M-5 -2H4A2 2 0 0 1 4 2H-4A1.4 1.4 0 0 1 -4 -0.8H3"/>`;
  S.rig('magrig', (host, cfg, api) => {
    const W = 340, H = 256, I = cfg.I === 1 ? 1 : 2, DISH = 40;
    let t = cfg.t || 20, state = 'open', stop = () => {}, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg fc-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Turns of wire on the nail', fmt: (v) => String(v), min: 10, max: 100, step: 10, value: t, minus: 'Ten turns fewer', plus: 'Ten turns more', onChange: (v) => { t = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Close the switch</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', `An iron nail wound with insulated wire, held over a dish of steel paper clips. The current is kept at ${I.toFixed(1)} A for every coil: more turns means a longer wire, so the variable resistor is turned until the ammeter reads ${I.toFixed(1)} A again. Modelled, not measured: the counts scatter a little, as real ones do.`));
    function reset() { stop(); state = 'open'; draw(); api.changed(); }
    go.addEventListener('click', () => {
      if (off || state === 'closing') return;
      if (state === 'on') { reset(); return; }
      state = 'closing'; draw(); api.changed();
      stop = settle(api, () => {}, 1, () => { state = 'on'; draw(); api.changed(); });
    });
    function draw() {
      const on = state === 'on', held = on ? clipsHeld(I, t) : 0, nx = 170, ch = ckHalf();
      const xb = 70, xv = 136, xa = 204, xs = 262, y = 34;
      let g = `<path class="ck-w" d="M40 ${y}H${xb - ch}M${xb + ch} ${y}H${xv - 16}M${xv + 16} ${y}H${xa - 13}M${xa + 13} ${y}H${xs - 22}M${xs + 22} ${y}H300V84H${nx + 9}M${nx - 9} 136H40V${y}"/>`;
      g += ckBattery(xb, y) + ckRes(xv, y) + `<path class="ck-p" d="M${xv - 18} ${y + 11}L${xv + 13} ${y - 9}"/><path class="ck-p" d="M${xv + 7} ${y - 10.5}L${xv + 14} ${y - 9.6}L${xv + 11} ${y - 3.4}"/>` + ckAmm(xa, y) + ckSwitch(xs, y, state !== 'open');
      g += `<text class="key" x="${xa}" y="${y - 19}" text-anchor="middle">${state !== 'open' ? `${I.toFixed(2)} A` : '0.00 A'}</text>`;
      // the nail and its coil
      g += `<rect class="el-nail" x="${nx - 9}" y="58" width="18" height="6" rx="1"/><path class="el-nail" d="M${nx - 4} 64H${nx + 4}V150L${nx} 159L${nx - 4} 150Z"/>`;
      const shown = clamp(Math.round(t / 4), 3, 25);
      for (let i = 0; i < shown; i++) { const yy = 84 + (52 * i) / (shown - 1); g += `<line class="el-turn" x1="${nx - 9}" y1="${f1(yy + 1.5)}" x2="${nx + 9}" y2="${f1(yy - 1.5)}"/>`; }
      g += `<text class="halo" x="${nx - 18}" y="114" text-anchor="end">iron nail</text><text class="halo" x="${nx + 18}" y="114">${t} turns</text>`;
      // the dish and the clips
      g += `<ellipse class="el-dish" cx="${nx}" cy="242" rx="72" ry="8"/>`;
      for (let i = 0; i < DISH - held; i++) { const x = nx - 56 + ((i * 37) % 112), yy = 240 + ((i * 5) % 5) - 2; g += clipPath(x, yy, (i * 47) % 60 - 30); }
      for (let i = 0; i < held; i++) { const r = Math.floor(i / 5), c = i % 5; g += clipPath(nx - 24 + c * 12, 166 + r * 9, r % 2 ? 12 : -12); }
      g += `<text x="${nx + 80}" y="246">paper clips</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `An iron nail with ${t} turns of wire, in a circuit with a battery, a variable resistor, an ammeter and a switch.${on ? ` With ${I.toFixed(1)} amperes in the coil it holds ${held} paper clips.` : ' The switch is open and it holds no clips.'}`);
      read.innerHTML = `<span>Turns on the nail</span><b>${t}</b><span>Current in the coil</span><b>${state !== 'open' ? `${I.toFixed(2)} A` : '0 A'}</b><span>Clips held</span><b>${on ? held : state === 'closing' ? '…' : 0}</b>`;
      go.textContent = on ? 'Open the switch' : state === 'closing' ? 'Lifting' : 'Close the switch';
      go.disabled = off || state === 'closing';
      note.textContent = on ? `With ${t} turns it holds ${held} paper clips. Record it, or change the turns.` : state === 'closing' ? 'The nail is lowered into the clips and lifted.' : 'Choose the number of turns, then close the switch.';
    }
    draw();
    return {
      read: () => (state === 'on' ? { x: t, y: clipsHeld(I, t) } : null),
      at: (x) => ({ x, y: clipsHeld(I, x) }),
      set(x) { if (!(x >= 5 && x <= 120 && Number.isInteger(x))) return null; stop(); t = x; st.set(clamp(Math.round(x / 10) * 10, 10, 100)); state = 'on'; draw(); return { x, y: clipsHeld(I, x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { stop(); },
    };
  });
  S.clipsHeld = clipsHeld;

  /* ---------- coilrig: a heating coil in water in a covered polystyrene cup, read every minute ---------- */
  // Three cells, 4.5 V, drive 2.25 A through a 2 ohm coil (the heater widget's coil), converting about 10 J each second, all
  // of it taken to warm the water: 100 g rises 1.45 °C a minute, 200 g half as fast. Read to 0.1 °C with a small fixed
  // error. The cup and lid keep the heat in, and the room is at 30 °C, so little heat is lost in 10 minutes; a real line
  // would bend a little as the water grows warmer than the room, which is left out. Modelled, not measured.
  const COILR = { 100: (S.heatRise ? S.heatRise(3) : 2.893) / 2 };
  COILR[200] = COILR[100] / 2;
  const COILE = { 100: [0, 0.1, -0.1, 0, 0.1, -0.1, 0, 0.1, 0, -0.1, 0.1], 200: [0, 0, 0.1, -0.1, 0, 0.1, 0, -0.1, 0.1, 0, 0] };
  const coilT = (m, t, exact) => Math.round((30 + COILR[m] * t + (exact || !Number.isInteger(t) ? 0 : COILE[m][t] || 0)) * 10) / 10;
  S.rig('coilrig', (host, cfg, api) => {
    const W = 340, H = 236, m = cfg.mass === 200 ? 200 : 100, END = 10, still = S.reducedMotion();
    let t = 0, shown = 0, moving = false, raf = 0, off = false, exact = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg fc-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 1 minute</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `${m} g of water at 30.0 °C, the temperature of the room, in a polystyrene cup with a lid. A heating coil in the water is joined to three cells and a switch, closed at 0 minutes, and the water is stirred before each reading. The thermometer reads to 0.1 °C. Modelled, not measured, with a small error on each reading.`));
    go.addEventListener('click', () => {
      if (off || moving || t >= END) return;
      t += 1; exact = false;
      if (still) { shown = t; draw(); api.changed(); return; }
      moving = true; frame.t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; shown = 0; exact = false; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      const p = clamp((now - frame.t0) / 800, 0, 1);
      shown = t - 1 + p; draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { shown = t; moving = false; draw(); api.changed(); }
    }
    function draw() {
      const T = moving ? Math.round((30 + COILR[m] * shown) * 10) / 10 : coilT(m, t, exact);
      const cx = 104, top = 112, bot = 206, wl = top + (m === 200 ? 14 : 42), ch = S.circuitArt ? S.circuitArt.cellHalf(3) : 22, y = 40;
      let g = `<line class="bench" x1="16" y1="${bot + 8}" x2="324" y2="${bot + 8}"/>`;
      // the circuit: three cells and a closed switch, leads down through the lid to the coil
      g += `<path class="ck-w" d="M${cx - 14} ${top - 4}V${y}H${70 - ch}M${70 + ch} ${y}H${150 - 22}M${150 + 22} ${y}H${cx + 74}V${y + 30}H${cx + 14}V${top - 4}"/>`;
      g += (S.circuitArt ? `<g transform="translate(70 ${y})">${S.circuitArt.cellSVG(3)}</g>` : '') + ckSwitch(150, y, true);
      g += `<text class="halo" x="70" y="${y + 30}" text-anchor="middle" style="font-size:11.5px">4.5 V</text>`;
      // the cup, the water, the coil and the lid
      g += `<path d="M${cx - 46} ${top}L${cx - 38} ${bot}H${cx + 38}L${cx + 46} ${top}Z" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.4;stroke-linejoin:round"/>`;
      g += `<path class="el-water" d="M${f1(cx - 46 + 8 * (wl - top) / (bot - top))} ${wl}L${cx - 38} ${bot - 1}H${cx + 38}L${f1(cx + 46 - 8 * (wl - top) / (bot - top))} ${wl}Z"/>`;
      let coil = `M${cx - 14} ${top - 4}V${bot - 34}`;
      for (let k = 0; k < 7; k++) coil += `L${cx - 14 + 4 * k + 2} ${k % 2 ? bot - 34 : bot - 20}`;
      coil += `L${cx + 14} ${bot - 34}V${top - 4}`;
      g += `<path class="el-coil hot" d="${coil}"/>`;
      g += `<rect x="${cx - 52}" y="${top - 8}" width="104" height="8" rx="2" style="fill:var(--bg2);stroke:var(--ink2);stroke-width:1.2"/>`;
      // the thermometer probe and its display
      g += `<line x1="${cx + 30}" y1="${top - 26}" x2="${cx + 30}" y2="${bot - 14}" style="stroke:var(--ink3);stroke-width:3;stroke-linecap:round"/><path d="M${cx + 30} ${top - 26}H200" style="fill:none;stroke:var(--ink3);stroke-width:1.4"/>`;
      g += `<rect x="200" y="${top - 60}" width="120" height="50" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="208" y="${top - 52}" width="104" height="26" rx="4" class="lcd"/><text class="lcdt" x="304" y="${top - 33}" text-anchor="end" style="font-size:17px">${T.toFixed(1)} °C</text><text x="260" y="${top - 14}" text-anchor="middle" style="font-size:11px">thermometer</text>`;
      g += `<rect x="200" y="${top + 14}" width="120" height="50" rx="8" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect x="208" y="${top + 22}" width="104" height="26" rx="4" class="lcd"/><text class="lcdt" x="304" y="${top + 41}" text-anchor="end" style="font-size:17px">${Math.floor(shown + 1e-9)}:${String(Math.round(((shown + 1e-9) % 1) * 60) % 60).padStart(2, '0')}</text><text x="260" y="${top + 60}" text-anchor="middle" style="font-size:11px">minutes</text>`;
      g += `<text class="halo" x="${cx}" y="${bot + 24}" text-anchor="middle" style="font-size:11.5px">${m} g of water</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A heating coil in ${m} grams of water in a covered polystyrene cup, ${t} minutes after the current was switched on. The thermometer reads ${T.toFixed(1)} °C.`);
      read.innerHTML = `<span>Time</span><b>${moving ? 'running' : `${t} min`}</b><span>Temperature</span><b>${moving ? 'rising' : `${T.toFixed(1)} °C`}</b>`;
      note.textContent = moving ? 'One minute, speeded up.' : t === 0 ? 'The switch has just been closed. Record the temperature, then wait.' : t >= END ? 'Ten minutes have passed. The switch is opened.' : 'Stir, record the temperature, then wait another minute.';
      go.disabled = off || moving || t >= END;
      go.textContent = t >= END ? 'Time is up' : 'Wait 1 minute';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: coilT(m, t, exact) }),
      at: (x) => ({ x, y: coilT(m, x, false) }),
      set(x) { if (!(x >= 0 && x <= END)) return null; cancelAnimationFrame(raf); raf = 0; moving = false; t = Math.round(x * 10) / 10; shown = t; exact = true; draw(); return { x: t, y: coilT(m, t, true) }; },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.coilT = coilT;
  /* ---------- starchrig: starch solution and a carbohydrase in a water bath, a drop tested on iodine every 10 s ---------- */
  // Each tube: 5 cm³ of starch solution, the carbohydrase, and water to make 10 cm³, at 37 °C. Each unit of enzyme digests
  // starch at the same rate and is not used up, so the starch is gone after 300 ÷ volume seconds, with a small fixed error
  // on each volume, as a class's tubes would carry. A drop is tested every 10 s, so the time recorded is the first test
  // that leaves the iodine brown: up to 10 s after the starch has really gone. With no carbohydrase the starch stays.
  // Modelled, not measured.
  const STA_K = 300;
  const STA_ERR = { 1: 0.01, 2: -0.02, 3: 0.03, 4: -0.03, 5: 0, 6: -0.02, 7: 0.01, 8: -0.03, 9: 0.02, 10: -0.02 };
  const staTrue = (v) => { const k = Math.round(v * 2); return STA_K / v * (1 + (Math.abs(v * 2 - k) < 1e-9 ? STA_ERR[k] || 0 : 0)); };
  const staTime = (v) => (v > 0 ? 10 * Math.ceil(staTrue(v) / 10 - 1e-9) : null);
  const staFmt = (v) => (Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 ? v.toFixed(1) : v.toFixed(2));
  S.rig('starchrig', (host, cfg, api) => {
    const W = 340, H = 226, CAP = 600, still = S.reducedMotion();
    let V = cfg.V != null ? cfg.V : 2, state = 'ready', tau = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Carbohydrase solution added', fmt: (v) => `${staFmt(v)} cm³`, min: 0, max: 5, step: 0.5, value: V, minus: 'Less carbohydrase', plus: 'More carbohydrase', onChange: (v) => { V = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Mix and start the clock</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each tube holds 5 cm³ of starch solution, the carbohydrase, and water to make 10 cm³, in a water bath at 37 °C. Every 10 seconds a drop of the mixture is added to a drop of iodine solution on a white spotting tile. Modelled, not measured: each tube carries a small error, as real ones would.'));
    const end = () => (V > 0 ? staTime(V) : CAP);
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; tau = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      const T = end(), D = 400 + 3 * T;
      tau = clamp((now - t0) / D, 0, 1) * T; draw();
      if (tau < T) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; tau = T; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { tau = end(); state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    // the colour a drop gives iodine: brown with no starch, purple with a little, blue black with plenty
    function drop(s) {
      if (s <= 0) return '#b8742a';
      if (s >= 0.4) return '#1b1d3a';
      return `color-mix(in srgb,#1b1d3a ${Math.round(s / 0.4 * 100)}%,#7a3f7e)`;
    }
    function draw() {
      const tt = V > 0 ? staTrue(V) : Infinity, run = state === 'running', done = state === 'done';
      const n = Math.floor((tau + 1e-9) / 10), s = V > 0 ? Math.max(0, 1 - tau / tt) : 1;
      let g = '';
      // the water bath and the tube
      g += `<path d="M20 34V126Q20 134 28 134H122Q130 134 130 126V34" class="glass" style="stroke-width:2.2"/>`;
      g += `<path d="M22 54H128V126Q128 132 122 132H28Q22 132 22 126Z" class="water"/>`;
      g += `<path d="M62 14V112Q62 124 74 124Q86 124 86 112V14" style="fill:none;stroke:var(--ink2);stroke-width:2"/>`;
      g += `<path d="M63.5 46H84.5V112Q84.5 122.5 74 122.5Q63.5 122.5 63.5 112Z" style="fill:color-mix(in srgb,#ebe4d2 ${Math.round(45 + 45 * s)}%,var(--paper));stroke:color-mix(in srgb,#b9ae90 60%,transparent);stroke-width:.8"/>`;
      g += `<text x="92" y="28" style="font-size:11px">water bath</text><text x="92" y="122" style="font-size:11px">37 °C</text>`;
      // the stopwatch
      g += `<rect x="196" y="12" width="128" height="50" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="204" y="20" width="112" height="28" rx="4"/>`;
      g += `<text class="lcdt" x="310" y="40" text-anchor="end" style="font-size:17px">${Math.floor(tau + 1e-9)} s</text><text x="260" y="76" text-anchor="middle" style="font-size:11px">stopwatch</text>`;
      g += `<text class="halo" x="198" y="104" style="font-size:11.5px">${staFmt(V)} cm³ carbohydrase</text><text class="halo" x="198" y="120" style="font-size:11.5px">${staFmt(5 - V)} cm³ water</text>`;
      // the spotting tile: the last eight drops tested, each labelled with its time
      g += `<rect x="12" y="160" width="316" height="58" rx="6" style="fill:#f3f1ea;stroke:var(--ink3);stroke-width:1.2"/>`;
      g += `<text x="14" y="154" style="font-size:11px">spotting tile: the last eight drops tested</text>`;
      const first = Math.max(1, n - 7);
      for (let k = 0; k < 8; k++) {
        const j = first + k, cx = 32 + k * 39.4, tj = j * 10, has = j <= n && j >= 1;
        const fill = has ? drop(V > 0 ? Math.max(0, 1 - tj / tt) : 1) : '#c98a43';
        g += `<circle cx="${f1(cx)}" cy="181" r="12.5" style="fill:#e6e2d8;stroke:#a9a395;stroke-width:1"/><circle cx="${f1(cx)}" cy="181" r="9.5" style="fill:${fill};opacity:${has ? 1 : 0.55}"/>`;
        if (has) g += `<text x="${f1(cx)}" y="211" text-anchor="middle" style="font:500 10.5px var(--mono);fill:#4a4740">${tj} s</text>`;
      }
      svg.innerHTML = g;
      const gone = done && V > 0;
      svg.setAttribute('aria-label', `A tube of starch solution with ${staFmt(V)} cubic centimetres of carbohydrase in a water bath. ${n ? `${n} drops tested so far; the last ${gone ? 'left the iodine brown' : 'turned the iodine blue black'}.` : 'No drops tested yet.'}`);
      read.innerHTML = `<span>Carbohydrase</span><b>${staFmt(V)} cm³</b><span>Water to make it up</span><b>${staFmt(5 - V)} cm³</b><span>Starch all digested at</span><b>${gone ? `${staTime(V)} s` : done ? 'not by 600 s' : run ? 'testing' : '?'}</b>`;
      go.textContent = run ? 'Testing' : done ? 'A fresh tube' : 'Mix and start the clock';
      go.disabled = off || run;
      note.textContent = run ? 'A drop is tested every 10 seconds.' : gone ? `At ${staTime(V)} s a drop first left the iodine brown: no starch is left. Record it, or try a different amount.` : done ? 'After 10 minutes every drop still turns the iodine blue black: with no carbohydrase, the starch is not digested.' : 'Choose how much carbohydrase, then mix and start the clock.';
    }
    draw();
    return {
      read: () => (state !== 'done' ? null : V > 0 ? { x: V, y: staTime(V) } : { x: 0, y: 0, bad: 'With no carbohydrase the starch was still there after 10 minutes, so there is no time to record. This tube is the control: it shows that the carbohydrase digests the starch.' }),
      at: (x) => ({ x, y: staTime(x) }),
      set(x) { if (!(x >= 0.25 && x <= 5)) return null; cancelAnimationFrame(raf); raf = 0; V = Math.round(x * 100) / 100; if (Math.abs(V * 2 - Math.round(V * 2)) < 1e-9) st.set(V); state = 'done'; tau = staTime(V); draw(); return { x: V, y: staTime(V) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.staTime = staTime;

  /* ---------- eggrig: boiled egg white in a protease at 37 °C, as one piece or cut into eight, weighed every hour ---------- */
  // 2.00 g of boiled egg white, as one cube or the same cube cut into eight. The protease digests it inward from every face
  // at the same rate, so each piece shrinks steadily along its edges and its mass falls as (1 − t ÷ T)³: one piece is gone
  // in T = 8 hours, eight pieces, each half as thick, in 4. Each hour the egg white is lifted out, blotted dry, weighed to
  // 0.01 g and put back. Modelled, not measured, with a small fixed error on some readings.
  const EGG = { 1: { T: 8, err: [0, 0.02, -0.02, 0.01, -0.01, 0.01, 0, 0.01, 0] }, 8: { T: 4, err: [0, -0.02, 0.01, 0.01, 0, 0, 0, 0, 0] } };
  const eggMass = (pieces, h) => { const E = EGG[pieces] || EGG[1], f = Math.max(0, 1 - h / E.T); return f <= 0 ? 0 : Math.max(0, r2(2 * f * f * f + (Number.isInteger(h) ? E.err[h] || 0 : 0))); };
  S.rig('eggrig', (host, cfg, api) => {
    const W = 340, H = 228, END = 8, pieces = cfg.pieces === 8 ? 8 : 1, still = S.reducedMotion();
    let h = 0, moving = false, tm = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 1 hour</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `2.00 g of boiled egg white${pieces === 8 ? ', cut into eight smaller cubes,' : ' in one cube'} in 20 cm³ of a protease solution, in a water bath at 37 °C. Every hour it is lifted out, blotted dry, weighed and put back. The hours are sped up. Modelled, not measured, with a small error on some readings.`));
    go.addEventListener('click', () => {
      if (off || moving || h >= END) return;
      h += 1;
      if (still) { draw(); api.changed(); return; }
      moving = true; draw(); api.changed();
      tm = setTimeout(() => { tm = 0; if (!host.isConnected) return; moving = false; draw(); api.changed(); }, 900);
    });
    again.addEventListener('click', () => { if (off || moving) return; h = 0; draw(); api.changed(); });
    // a cube of egg white, its corners rounding as it is digested
    function cube(x, y, side, fresh) {
      if (side < 0.6) return '';
      const rx = f1(Math.min(side / 2, side * (fresh ? 0.08 : 0.28)));
      return `<rect x="${f1(x - side / 2)}" y="${f1(y - side)}" width="${f1(side)}" height="${f1(side)}" rx="${rx}" style="fill:color-mix(in srgb,#ffffff 88%,#e8dcc0);stroke:#9c9584;stroke-width:1"/>`;
    }
    function lump(cx, by, m, big) { // the egg white left: one cube, or eight smaller ones in a heap
      const f = Math.cbrt(Math.max(0, m) / 2), fresh = m >= 1.99;
      if (pieces === 1) return cube(cx, by, big * f, fresh);
      const s = (big / 2) * f, gap = s + 2;
      let g = '';
      const spots = [[-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [-0.5, 2], [0.5, 2]];
      for (const [u, v] of spots) g += cube(cx + u * gap, by - v * (s + 1), s, fresh);
      return g;
    }
    function draw() {
      const m = eggMass(pieces, h);
      let g = '';
      // the water bath, a boiling tube of protease, and the egg white at its foot
      g += `<path d="M14 44V176Q14 184 22 184H132Q140 184 140 176V44" class="glass" style="stroke-width:2.2"/>`;
      g += `<path d="M16 64H138V176Q138 182 132 182H22Q16 182 16 176Z" class="water"/>`;
      g += `<path d="M48 20V160Q48 174 62 174H92Q106 174 106 160V20" style="fill:none;stroke:var(--ink2);stroke-width:2"/>`;
      g += `<path d="M49.5 52H104.5V160Q104.5 172.5 92 172.5H62Q49.5 172.5 49.5 160Z" style="fill:color-mix(in srgb,#e9d9a8 ${pieces === 8 ? 26 : 22}%,var(--paper))"/>`;
      if (!moving) g += lump(77, 170, m, 30);
      g += `<text x="77" y="202" text-anchor="middle" style="font-size:11px">protease, 37 °C</text>`;
      // the clock
      g += `<rect x="200" y="12" width="124" height="44" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="207" y="19" width="110" height="28" rx="4"/><text class="lcdt" x="311" y="39" text-anchor="end">${moving ? '…' : `hour ${h}`}</text>`;
      // the balance, with the blotted egg white on it
      const BX = 204, BY = 212;
      g += `<rect class="scale" x="${BX}" y="${BY - 22}" width="120" height="22" rx="4"/><rect class="lcd" x="${BX + 44}" y="${BY - 18}" width="70" height="15" rx="2"/><text class="lcdt" x="${BX + 110}" y="${BY - 6}" text-anchor="end" style="font-size:12.5px">${moving ? '…' : `${m.toFixed(2)} g`}</text>`;
      g += `<line x1="${BX + 8}" y1="${BY - 24}" x2="${BX + 112}" y2="${BY - 24}" style="stroke:var(--ink2);stroke-width:2.2"/>`;
      if (!moving) g += m > 0 ? lump(BX + 60, BY - 25, m, 24) : '';
      g += `<text x="${BX + 60}" y="${BY - 78}" text-anchor="middle" style="font-size:11px">blotted, then weighed</text>`;
      g += `<text class="halo" x="200" y="80" style="font-size:11.5px">${pieces === 8 ? 'cut into 8 pieces' : 'one piece'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Hour ${h}. ${m > 0 ? `${m.toFixed(2)} grams of the egg white is left` : 'None of the egg white is left to weigh'}, from 2.00 grams at the start, ${pieces === 8 ? 'cut into eight pieces' : 'in one piece'}.`);
      read.innerHTML = `<span>Hour</span><b>${moving ? 'passing' : h}</b><span>Egg white left</span><b>${moving ? 'weighing' : `${m.toFixed(2)} g`}</b><span>Pieces at the start</span><b>${pieces}</b>`;
      note.textContent = moving ? 'An hour passes. The egg white is lifted out, blotted and weighed.' : h === 0 ? 'Hour 0: the egg white has just gone in, 2.00 g. Record it, then wait an hour.' : m > 0 ? `Hour ${h}: ${m.toFixed(2)} g of egg white left.${h >= END ? ' That is the last reading.' : ''}` : `Hour ${h}: nothing left to weigh.${h >= END ? ' That is the last reading.' : ''}`;
      go.disabled = off || moving || h >= END;
      go.textContent = h >= END ? 'Time is up' : 'Wait 1 hour';
      again.disabled = off || moving || h === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: h, y: eggMass(pieces, h) }),
      at: (x) => ({ x, y: eggMass(pieces, x) }),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > END) return null; clearTimeout(tm); tm = 0; moving = false; h = x; draw(); return { x, y: eggMass(pieces, x) }; },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(tm); tm = 0; },
    };
  });
  S.eggMass = eggMass;
  /* ---------- tuberig: a model gut of Visking tubing in water at 37 °C, the water outside tested for sugar every 5 minutes ---------- */
  // A bag of Visking tubing holds 10 cm³ of starch solution and a carbohydrase, or a glucose solution holding the same mass of
  // sugar the starch gives once digested. It hangs in 30 cm³ of water at 37 °C. Only small molecules pass the tubing, so the
  // starch must first be broken into sugars; the sugars then spread out until they are as concentrated outside as inside,
  // 2.0 g in each 100 cm³. Glucose: 2(1 − e^(−t/10)); starch and carbohydrase, digested and spreading at the same pace:
  // 2(1 − (1 + t/10)e^(−t/10)). Each sample is tested for sugar and its colour matched to a chart, to the nearest 0.1 g.
  // Modelled, not measured.
  const tubeSugar = (what, t) => { const e = Math.exp(-t / 10), c = what === 'glucose' ? 2 * (1 - e) : 2 * (1 - (1 + t / 10) * e); return Math.round(Math.max(0, c) * 10 + 1e-9) / 10; };
  // the colour of the sugar test: blue with no sugar, then green, yellow and orange, brick red with plenty
  const SUG_STOPS = ['#3c6fb4', '#4f9a6a', '#c9b23a', '#d27a2c', '#a8442c'];
  const sugarCol = (c) => { const u = clamp(c / 0.5, 0, 4), i = Math.min(3, Math.floor(u)), p = Math.round((u - i) * 100); return p <= 0 ? SUG_STOPS[i] : `color-mix(in srgb,${SUG_STOPS[i + 1]} ${p}%,${SUG_STOPS[i]})`; };
  S.rig('tuberig', (host, cfg, api) => {
    const W = 340, H = 256, END = 60, STEP = 5, what = cfg.what === 'glucose' ? 'glucose' : 'starch', still = S.reducedMotion();
    let t = 0, moving = false, tm = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 5 minutes</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `The bag of Visking tubing holds 10 cm³ of ${what === 'glucose' ? 'a glucose solution, with the same mass of sugar the starch gives once it is all digested' : 'starch solution with a carbohydrase'}. It hangs in 30 cm³ of water in a water bath at 37 °C. Every 5 minutes a sample of the water outside is tested for sugar, and its colour matched to a chart made from known sugar solutions, to the nearest 0.1 g. The minutes are sped up. Modelled, not measured.`));
    go.addEventListener('click', () => {
      if (off || moving || t >= END) return;
      t += STEP;
      if (still) { draw(); api.changed(); return; }
      moving = true; draw(); api.changed();
      tm = setTimeout(() => { tm = 0; if (!host.isConnected) return; moving = false; draw(); api.changed(); }, 900);
    });
    again.addEventListener('click', () => { if (off || moving) return; t = 0; draw(); api.changed(); });
    function tube(x, top, c, label) { // a test tube of sugar test, coloured by the sugar in its sample
      let g = `<path d="M${x} ${top}V${top + 40}Q${x} ${top + 48} ${x + 7} ${top + 48}Q${x + 14} ${top + 48} ${x + 14} ${top + 40}V${top}" style="fill:none;stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<path d="M${x + 1.2} ${top + 18}H${x + 12.8}V${top + 40}Q${x + 12.8} ${top + 46.6} ${x + 7} ${top + 46.6}Q${x + 1.2} ${top + 46.6} ${x + 1.2} ${top + 40}Z" style="fill:${sugarCol(c)}"/>`;
      return g + `<text x="${x + 7}" y="${top + 64}" text-anchor="middle" style="font:500 10.5px var(--mono)">${label}</text>`;
    }
    function draw() {
      const c = tubeSugar(what, t), sh = moving ? tubeSugar(what, t - STEP) : c;
      const left = what === 'glucose' ? 0 : Math.exp(-t / 10); // the share of the starch not yet digested
      let g = '';
      // the water bath, a boiling tube of water, and the bag hanging in it from a rod
      g += `<path d="M12 40V178Q12 186 20 186H134Q142 186 142 178V40" class="glass" style="stroke-width:2.2"/>`;
      g += `<path d="M14 60H140V178Q140 184 134 184H20Q14 184 14 178Z" class="water"/>`;
      g += `<path d="M42 16V164Q42 176 54 176H100Q112 176 112 164V16" style="fill:none;stroke:var(--ink2);stroke-width:2"/>`;
      g += `<path d="M43.5 48H110.5V164Q110.5 174.5 100 174.5H54Q43.5 174.5 43.5 164Z" style="fill:color-mix(in srgb,#ffffff 30%,color-mix(in srgb,var(--physics) 12%,var(--paper)))"/>`;
      g += `<line x1="30" y1="24" x2="124" y2="24" style="stroke:var(--ink2);stroke-width:3;stroke-linecap:round"/>`;
      const bag = 'M64 24Q60 26 61 34L62 136Q62 146 71 150L77 152L83 150Q92 146 92 136L93 34Q94 26 90 24Z';
      const fill = what === 'glucose' ? 'color-mix(in srgb,#e9e2c8 34%,var(--paper))' : `color-mix(in srgb,#cfc6ab ${Math.round(70 - 30 * (1 - left))}%,var(--paper))`;
      g += `<path d="${bag}" style="fill:${fill};stroke:#8f8a78;stroke-width:1.4;stroke-dasharray:1.5 2.5"/>`;
      g += `<path d="M73 152L77 160L81 152" style="fill:none;stroke:var(--ink2);stroke-width:1.2"/>`;
      g += `<text x="77" y="204" text-anchor="middle" style="font-size:11px">water bath, 37 °C</text>`;
      // the clock and what is in the bag
      g += `<rect x="196" y="10" width="128" height="44" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="203" y="17" width="114" height="28" rx="4"/><text class="lcdt" x="311" y="37" text-anchor="end">${moving ? '…' : `${t} min`}</text>`;
      g += `<text class="halo" x="164" y="76" style="font-size:11.5px">In the bag:</text><text class="halo" x="164" y="91" style="font-size:11.5px">${what === 'glucose' ? 'glucose solution' : 'starch and carbohydrase'}</text><text class="halo" x="164" y="108" style="font-size:11.5px">Outside: water</text>`;
      // the test tubes: the last six samples of the water outside
      const n = Math.floor((moving ? t - STEP : t) / STEP), first = Math.max(1, n - 5);
      for (let k = 0; k < 6; k++) {
        const j = first + k, x = 168 + k * 27;
        if (j <= n) g += tube(x, 122, tubeSugar(what, j * STEP), j * STEP);
        else g += `<path d="M${x} 122V162Q${x} 170 ${x + 7} 170Q${x + 14} 170 ${x + 14} 162V122" style="fill:none;stroke:var(--ink3);stroke-width:1.2;stroke-dasharray:3 3"/>`;
      }
      g += `<text x="164" y="204" style="font-size:11px">samples tested (minutes)</text>`;
      // the colour chart
      for (let k = 0; k < 20; k++) g += `<rect x="${f1(168 + k * 8)}" y="222" width="8.4" height="12" style="fill:${sugarCol((k + 0.5) / 10)}"/>`;
      g += `<rect x="168" y="222" width="160" height="12" style="fill:none;stroke:var(--ink3);stroke-width:1"/>`;
      g += `<text x="168" y="248" text-anchor="middle" style="font:500 10.5px var(--mono)">0</text><text x="248" y="248" text-anchor="middle" style="font:500 10.5px var(--mono)">1.0</text><text x="328" y="248" text-anchor="end" style="font:500 10.5px var(--mono)">2.0</text>`;
      g += `<text x="12" y="232" style="font-size:11px">colour chart, g in</text><text x="12" y="246" style="font-size:11px">each 100 cm³</text>`;
      if (!moving && t > 0) g += `<path d="M${f1(168 + Math.min(2, c) * 80)} 216l-4 -6h8z" style="fill:var(--ink)"/>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A bag of Visking tubing holding ${what === 'glucose' ? 'a glucose solution' : 'starch solution and a carbohydrase'}, hanging in water in a water bath. ${t === 0 ? 'Minute 0: the bag has just gone in.' : `Minute ${t}: the water outside holds ${sh.toFixed(1)} grams of sugar in each 100 cubic centimetres.`}`);
      read.innerHTML = `<span>Time</span><b>${moving ? 'passing' : `${t} min`}</b><span>Sugar in the water outside</span><b>${moving ? 'testing' : `${c.toFixed(1)} g in 100 cm³`}</b><span>In the bag</span><b>${what === 'glucose' ? 'glucose' : 'starch and carbohydrase'}</b>`;
      note.textContent = moving ? 'Five minutes pass. A sample of the water outside is tested for sugar.' : t === 0 ? 'Minute 0: the bag has just gone in, and the water outside holds no sugar. Record it, then wait 5 minutes.' : `Minute ${t}: the sample matches ${c.toFixed(1)} g of sugar in each 100 cm³ on the chart.${t >= END ? ' That is the last sample.' : ''}`;
      go.disabled = off || moving || t >= END;
      go.textContent = t >= END ? 'Time is up' : 'Wait 5 minutes';
      again.disabled = off || moving || t === 0;
    }
    draw();
    return {
      read: () => (moving ? null : { x: t, y: tubeSugar(what, t) }),
      at: (x) => ({ x, y: tubeSugar(what, x) }),
      set(x) { if (!Number.isInteger(x) || x % STEP || x < 0 || x > END) return null; clearTimeout(tm); tm = 0; moving = false; t = x; draw(); return { x, y: tubeSugar(what, x) }; },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(tm); tm = 0; },
    };
  });
  S.tubeSugar = tubeSugar;

  /* ---------- drinkrig: sugar dissolved and made up to 100 cm³ in a flask, weighed on a zeroed balance ---------- */
  // Each gram of table sugar, once dissolved, takes up about 0.62 cm³, so making it up to the 100 cm³ mark leaves room for
  // about 0.62 g less water: the 100 cm³ gains about 0.38 g for each gram of sugar. Water alone, at about 25 °C, is 99.7 g.
  // So the mass is 99.7 + 0.38 × sugar, from measured densities of sugar solutions, rounded, read to 0.1 g, with a small
  // fixed error on some readings from filling to the mark.
  const DRK_ERR = { 1: 0.1, 3: -0.1, 5: 0.1, 7: -0.1, 8: 0.1, 10: -0.1, 12: 0.1, 14: -0.1 };
  const drinkMass = (s) => Math.round((99.7 + 0.38 * s + (Number.isInteger(s) ? DRK_ERR[s] || 0 : 0)) * 10 + 1e-6) / 10;
  const drkFmt = (s) => (Number.isInteger(s) ? String(s) : s.toFixed(1));
  let drkN = 0;
  S.rig('drinkrig', (host, cfg, api) => {
    const W = 340, H = 232, still = S.reducedMotion(), cid = `drk-clip${++drkN}`;
    let s = cfg.s != null ? cfg.s : 6, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Sugar dissolved, then made up to 100 cm³', fmt: (v) => `${drkFmt(v)} g`, min: 0, max: 15, step: 1, value: s, minus: 'Less sugar', plus: 'More sugar', onChange: (v) => { s = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Make it up and weigh</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'The sugar is dissolved in a little water in the flask, then water is added until the bottom of the meniscus sits on the mark, at exactly 100 cm³. The balance was zeroed with the empty, dry flask on it, so it weighs only the solution, to 0.1 g, at about 25 °C. Modelled on measured densities of sugar solutions, with a small error on some readings from filling to the mark.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1600, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const run = state === 'running', done = state === 'done', m = drinkMass(s);
      const sugarIn = done ? 1 : run ? clamp(p / 0.35, 0, 1) : 0, lvl = done ? 1 : run ? clamp((p - 0.3) / 0.6, 0, 1) : 0;
      let g = '';
      // the balance, zeroed with the flask on it
      const BX = 30, BY = 214;
      g += `<rect class="scale" x="${BX}" y="${BY - 22}" width="168" height="22" rx="4"/><rect class="lcd" x="${BX + 82}" y="${BY - 18}" width="80" height="15" rx="2"/><text class="lcdt" x="${BX + 158}" y="${BY - 6}" text-anchor="end" style="font-size:12.5px">${run ? '…' : done ? `${m.toFixed(1)} g` : '0.0 g'}</text>`;
      g += `<line x1="${BX + 10}" y1="${BY - 24}" x2="${BX + 158}" y2="${BY - 24}" style="stroke:var(--ink2);stroke-width:2.2"/>`;
      // the flask: a round bulb and a long neck with a mark at 100 cm³
      const cx = 114, cy = 156, r = 32, nTop = 30, mark = 64, jy = f1(cy - Math.sqrt(r * r - 49));
      const outline = `M${cx - 7} ${nTop}V${jy}A${r} ${r} 0 1 0 ${cx + 7} ${jy}V${nTop}`;
      // the liquid: the bulb fills first, then the neck up to the mark
      const bulbTop = cy + r - 2 * r * clamp(lvl / 0.82, 0, 1), neckTop = lvl > 0.82 ? jy - (jy - mark) * (lvl - 0.82) / 0.18 : null;
      if (lvl > 0.01) {
        g += `<clipPath id="${cid}"><path d="${outline}Z"/></clipPath>`;
        g += `<g clip-path="url(#${cid})"><rect x="${cx - r}" y="${f1(neckTop != null ? neckTop : bulbTop)}" width="${2 * r}" height="${f1(cy + r - (neckTop != null ? neckTop : bulbTop))}" style="fill:color-mix(in srgb,var(--physics) 24%,var(--paper))"/></g>`;
      }
      if (sugarIn > 0 && sugarIn < 1) g += `<path d="M${cx - 5} ${f1(cy + r - 6 - 6 * (1 - sugarIn))}h10l-5 6z" style="fill:#f4efe2;stroke:#a9a395;stroke-width:0.8"/>`;
      g += `<path d="${outline}" style="fill:none;stroke:var(--ink2);stroke-width:2"/>`;
      g += `<line x1="${cx - 11}" y1="${mark}" x2="${cx + 11}" y2="${mark}" style="stroke:var(--ink);stroke-width:1.6"/>`;
      g += `<text class="halo" x="${cx + 16}" y="${mark + 4}" style="font-size:11px">mark: 100 cm³</text>`;
      // the sugar, weighed out on a watch glass, until it is tipped in
      const heap = (1 - sugarIn) * Math.sqrt(s / 15);
      g += `<path d="M232 70Q270 82 308 70" style="fill:none;stroke:var(--ink2);stroke-width:1.6"/>`;
      if (heap > 0.02) g += `<path d="M${f1(270 - 30 * heap)} ${f1(75 - 0)}Q270 ${f1(75 - 26 * heap)} ${f1(270 + 30 * heap)} 75Z" style="fill:#f4efe2;stroke:#a9a395;stroke-width:1"/>`;
      g += `<text x="270" y="98" text-anchor="middle" style="font-size:11.5px">${drkFmt(s)} g of sugar</text>`;
      g += `<text x="270" y="40" text-anchor="middle" style="font-size:11px">${sugarIn >= 1 ? 'tipped in and dissolved' : 'weighed out'}</text>`;
      g += `<text class="halo" x="156" y="150" style="font-size:11.5px">${done ? 'made up to the mark' : run ? 'dissolving, then filling' : 'the empty flask'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A flask with a mark at 100 cubic centimetres on a zeroed balance, and ${drkFmt(s)} grams of sugar. ${done ? `The solution, made up to the mark, weighs ${m.toFixed(1)} grams.` : 'The flask is empty.'}`);
      read.innerHTML = `<span>Sugar dissolved</span><b>${drkFmt(s)} g</b><span>Volume of solution</span><b>${done ? '100 cm³' : run ? 'filling' : 'empty'}</b><span>Mass of the solution</span><b>${done ? `${m.toFixed(1)} g` : run ? 'weighing' : '?'}</b>`;
      go.textContent = run ? 'Filling to the mark' : done ? 'A fresh flask' : 'Make it up and weigh';
      go.disabled = off || run;
      note.textContent = run ? 'The sugar dissolves, then water is added up to the mark.' : done ? `100 cm³ of solution with ${drkFmt(s)} g of sugar weighs ${m.toFixed(1)} g. Record it, or make a fresh flask.` : 'Choose how much sugar, then make it up to the mark and weigh it.';
    }
    draw();
    return {
      read: () => (state !== 'done' ? null : { x: s, y: drinkMass(s) }),
      at: (x) => ({ x, y: drinkMass(x) }),
      set(x) { if (!(x >= 0 && x <= 15)) return null; cancelAnimationFrame(raf); raf = 0; s = Math.round(x * 10) / 10; if (Number.isInteger(s)) st.set(s); state = 'done'; p = 1; draw(); return { x: s, y: drinkMass(s) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.drinkMass = drinkMass;
  /* ---------- celeryrig: a fresh stalk of celery stood in red dye for a time, then split along its length and the red measured ---------- */
  // The dye rises about 5 cm an hour, the celery widget's rate, in a room kept at the same temperature and light. Modelled, not
  // measured, with a small fixed error at each half hour; the red streak is measured from the surface of the dye, to 0.1 cm.
  const CEL_ERR = [0.2, -0.1, 0.3, -0.2, 0.1, -0.3, 0.2, 0, -0.2, 0.3, -0.1, 0.1];
  const DYE = '#c2453a';
  const celIdx = (t) => { const k = Math.round(t * 2) - 1; return Math.abs(t * 2 - Math.round(t * 2)) < 1e-9 && k >= 0 && k < CEL_ERR.length ? k : -1; };
  const celRise = (t) => { const k = celIdx(t); return f1(5 * t + (k >= 0 ? CEL_ERR[k] : 0)); };
  const hrs = (v) => (v === 0.5 ? 'half an hour' : v === 1 ? '1 hour' : `${v} hours`);
  S.rig('celeryrig', (host, cfg, api) => {
    const W = 340, H = 250, LEN = 35, SC = 3.4, SURF = 140, RX = 20, RS = 8.4, still = S.reducedMotion();
    let t = cfg.t || 2, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Time in the dye', fmt: hrs, min: 0.5, max: 6, step: 0.5, value: t, minus: 'Less time', plus: 'More time', onChange: (v) => { t = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Stand it in the dye</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each time: a fresh stalk from the same bunch, its base cut just before it goes in, stood in the same red dye in a room kept at the same temperature and light. After its time in the dye it is split along its length, and the red streak is measured from the surface of the dye, to 0.1 cm. The hours are sped up. Modelled, not measured: about 5 cm an hour, with a small error on each reading.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1600, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const y = celRise(t), done = state === 'done', run = state === 'running', q = done ? 1 : run ? p : 0, h = y * q;
      const top = SURF - LEN * SC;
      let g = '';
      // the beaker of dye and the stalk standing in it
      g += `<rect x="20" y="${SURF}" width="70" height="30" rx="3" style="fill:color-mix(in srgb,${DYE} 55%,var(--paper))"/><path class="glass" d="M18 106V166Q18 172 24 172H86Q92 172 92 166V106"/>`;
      if (!done) {
        g += `<rect x="48" y="${f1(top)}" width="14" height="${f1(168 - top)}" rx="5" style="fill:color-mix(in srgb,#8fbf5a 50%,var(--paper));stroke:color-mix(in srgb,#3f6a1a 70%,var(--ink));stroke-width:1.1"/>`;
        g += `<ellipse cx="46" cy="${f1(top - 4)}" rx="9" ry="5" transform="rotate(-30 46 ${f1(top - 4)})" style="fill:color-mix(in srgb,#6f9f3a 60%,var(--paper));stroke:color-mix(in srgb,#3f6a1a 70%,var(--ink));stroke-width:1"/><ellipse cx="64" cy="${f1(top - 4)}" rx="9" ry="5" transform="rotate(30 64 ${f1(top - 4)})" style="fill:color-mix(in srgb,#6f9f3a 60%,var(--paper));stroke:color-mix(in srgb,#3f6a1a 70%,var(--ink));stroke-width:1"/>`;
        if (h > 0) g += `<line x1="52" y1="166" x2="52" y2="${f1(SURF - h * SC)}" style="stroke:${DYE};stroke-width:2"/><line x1="58" y1="166" x2="58" y2="${f1(SURF - h * SC)}" style="stroke:${DYE};stroke-width:2"/>`;
        g += `<text x="70" y="70">${run ? 'standing in the dye' : 'a fresh stalk'}</text>`;
      } else g += `<text x="28" y="96">the stalk, taken out</text>`;
      g += `<text x="98" y="160">red dye</text>`;
      // the clock
      g += `<rect x="190" y="18" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="25" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="44" text-anchor="end">${(t * q).toFixed(1)} h</text><text x="255" y="74" text-anchor="middle" style="font-size:11px">time in the dye</text>`;
      // split along its length, beside a ruler
      if (done) {
        g += `<text x="${RX}" y="184">split along its length</text>`;
        g += `<rect x="${RX}" y="190" width="${f1(LEN * RS)}" height="14" rx="6" style="fill:color-mix(in srgb,#8fbf5a 40%,var(--paper));stroke:color-mix(in srgb,#3f6a1a 70%,var(--ink));stroke-width:1"/>`;
        g += `<line x1="${RX}" y1="194" x2="${f1(RX + y * RS)}" y2="194" style="stroke:${DYE};stroke-width:2.2"/><line x1="${RX}" y1="200" x2="${f1(RX + y * RS)}" y2="200" style="stroke:${DYE};stroke-width:2.2"/>`;
        g += `<line x1="${f1(RX + y * RS)}" y1="186" x2="${f1(RX + y * RS)}" y2="214" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 2"/>`;
      } else g += `<text x="170" y="196" text-anchor="middle">${run ? 'The hours pass.' : 'After its time, it is split and measured.'}</text>`;
      g += `<rect x="${RX - 4}" y="208" width="${f1(LEN * RS + 8)}" height="26" rx="3" style="fill:color-mix(in srgb,#d9b26a 30%,var(--paper));stroke:var(--ink2);stroke-width:1"/>`;
      for (let c = 0; c <= LEN; c++) g += `<line x1="${f1(RX + c * RS)}" y1="208" x2="${f1(RX + c * RS)}" y2="${c % 5 ? 213 : 218}" style="stroke:var(--ink2);stroke-width:${c % 5 ? 0.7 : 1.1}"/>`;
      for (let c = 0; c <= LEN; c += 5) g += `<text x="${f1(RX + c * RS)}" y="230" text-anchor="middle" style="font:500 11px var(--mono)">${c}</text>`;
      g += `<text x="${RX + LEN * RS + 4}" y="246" text-anchor="end" style="font-size:11px">cm from the surface of the dye</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `A stalk of celery that stood in red dye for ${hrs(t)}, split along its length beside a ruler. The red streak reaches ${y.toFixed(1)} cm from the surface of the dye.` : `A fresh stalk of celery ${run ? 'standing' : 'ready to stand'} in red dye for ${hrs(t)}.`);
      read.innerHTML = `<span>In the dye</span><b>${hrs(t)}</b><span>Red streak</span><b>${done ? `${y.toFixed(1)} cm` : run ? 'rising' : '?'}</b><span>Stalk</span><b>${done ? 'split and measured' : run ? 'in the dye' : 'fresh'}</b>`;
      go.textContent = run ? 'In the dye' : done ? 'A fresh stalk' : 'Stand it in the dye';
      go.disabled = off || run;
      note.textContent = done ? `After ${hrs(t)} the red has risen ${y.toFixed(1)} cm. Record it, or choose a different time for a fresh stalk.` : run ? 'The hours pass, sped up.' : `A fresh stalk, ready to stand in the dye for ${hrs(t)}.`;
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: t, y: celRise(t) } : null),
      at: (x) => ({ x, y: celRise(x) }),
      set(x) { if (!(x >= 0.25 && x <= 6.5)) return null; cancelAnimationFrame(raf); raf = 0; t = Math.round(x * 10) / 10; if (celIdx(t) >= 0) st.set(t); state = 'done'; p = 1; draw(); return { x: t, y: celRise(t) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.celRise = celRise;

  /* ---------- jellyrig: a purple dye spreading down into clear jelly in a test tube, its depth read every 4 hours ---------- */
  // The depth to which the purple can be seen is 0.5 × √(hours) cm, so going twice as deep takes four times as long: the rule
  // diffusion follows. The rate is illustrative, chosen for a dye in jelly at room temperature; read to 0.1 cm, with a small fixed
  // error at each reading.
  const JEL_ERR = { 4: 0.1, 8: 0, 12: -0.1, 16: 0, 20: 0, 24: 0, 28: 0.1, 32: 0, 36: 0, 40: 0, 44: 0.1, 48: 0 };
  const PURPLE = '#7a3d8f';
  const jellyAt = (hh) => f1(0.5 * Math.sqrt(hh) + (JEL_ERR[hh] || 0));
  S.rig('jellyrig', (host, cfg, api) => {
    const W = 340, H = 250, END = 48, SURF = 64, SC = 30, still = S.reducedMotion();
    let hr = 0, moving = false, tm = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 4 hours</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', 'A test tube of clear jelly, with a purple dye poured on top at hour 0, kept in a room at the same temperature. Every 4 hours the depth to which the purple can be seen is measured from the surface of the jelly, to 0.1 cm. Modelled: the dye follows the rule diffusion follows, but its rate is illustrative, with a small error on each reading.'));
    go.addEventListener('click', () => {
      if (off || moving || hr >= END) return;
      hr += 4;
      if (still) { draw(); api.changed(); return; }
      moving = true; draw(); api.changed();
      tm = setTimeout(() => { tm = 0; if (!host.isConnected) return; moving = false; draw(); api.changed(); }, 900);
    });
    again.addEventListener('click', () => { if (off || moving) return; hr = 0; draw(); api.changed(); });
    const dots = (() => { const a = []; for (let k = 0; k < 140; k++) a.push([hsh(k, 41), hsh(k, 42), hsh(k, 43)]); return a; })();
    function draw() {
      const d = hr === 0 ? 0 : (Number.isInteger(hr) && JEL_ERR[hr] !== undefined ? jellyAt(hr) : f1(0.5 * Math.sqrt(hr))), dd = moving ? Math.max(0, d - 0.15) : d;
      let g = '';
      // the tube: dye on top, jelly below, the purple shading down to its front
      g += `<rect x="72" y="36" width="36" height="${SURF - 36}" style="fill:color-mix(in srgb,${PURPLE} 80%,var(--paper))"/>`;
      g += `<path d="M72 ${SURF}V214Q72 232 90 232Q108 232 108 214V${SURF}Z" style="fill:color-mix(in srgb,#cfe3e8 35%,var(--paper))"/>`;
      const bands = 12;
      for (let b = 0; b < bands && dd > 0; b++) { const y0 = SURF + (dd * SC * b) / bands, hb = (dd * SC) / bands; g += `<rect x="72" y="${f1(y0)}" width="36" height="${f1(hb + 0.6)}" style="fill:${PURPLE};opacity:${(0.62 * (1 - b / bands) + 0.04).toFixed(2)}"/>`; }
      g += `<path class="glass" d="M70 20V214Q70 234 90 234Q110 234 110 214V20"/>`;
      if (dd > 0) g += `<line x1="64" y1="${f1(SURF + dd * SC)}" x2="116" y2="${f1(SURF + dd * SC)}" style="stroke:var(--ink);stroke-width:1.2;stroke-dasharray:3 2"/>`;
      g += `<text x="62" y="54" text-anchor="end">purple dye</text><text x="62" y="208" text-anchor="end">clear jelly</text>`;
      // the ruler, 0 at the surface of the jelly
      g += `<rect x="118" y="${SURF - 6}" width="22" height="${5 * SC + 12}" rx="2" style="fill:color-mix(in srgb,#d9b26a 30%,var(--paper));stroke:var(--ink2);stroke-width:1"/>`;
      for (let k = 0; k <= 50; k++) g += `<line x1="118" y1="${f1(SURF + k * SC / 10)}" x2="${k % 10 ? (k % 5 ? 122 : 125) : 129}" y2="${f1(SURF + k * SC / 10)}" style="stroke:var(--ink2);stroke-width:${k % 10 ? 0.6 : 1.1}"/>`;
      for (let k = 0; k <= 5; k++) g += `<text x="132" y="${SURF + k * SC + 4}" style="font:500 10.5px var(--mono)">${k}</text>`;
      g += `<text x="129" y="${SURF + 5 * SC + 22}" text-anchor="middle" style="font-size:11px">cm</text>`;
      // the clock
      g += `<rect x="190" y="18" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="25" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="44" text-anchor="end">${moving ? '…' : `hour ${hr}`}</text>`;
      // a close up of the particles near the surface
      const PX = 176, PY = 92, PW = 152, PH = 128;
      g += `<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="10" style="fill:color-mix(in srgb,#cfe3e8 30%,var(--paper));stroke:var(--ink3);stroke-width:1.2"/><rect x="${PX}" y="${PY}" width="${PW}" height="18" rx="9" style="fill:color-mix(in srgb,${PURPLE} 70%,var(--paper))"/>`;
      const reach = dd / 3.5;
      dots.forEach(([a, b, c]) => { const yy = PY + 22 + b * (PH - 28); const depth = (yy - PY - 18) / (PH - 18); if (dd > 0 && c > depth / Math.max(0.02, reach)) g += `<circle cx="${f1(PX + 8 + a * (PW - 16))}" cy="${f1(yy)}" r="2.4" style="fill:${PURPLE}"/>`; });
      g += `<text x="${PX + PW / 2}" y="${PY + PH + 16}" text-anchor="middle" style="font-size:11px">close up: dye particles spreading</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', hr === 0 ? 'A test tube of clear jelly with purple dye just poured on top.' : `Hour ${hr}. The purple has spread ${d.toFixed(1)} cm down into the clear jelly, fading towards its front.`);
      read.innerHTML = `<span>Time</span><b>${moving ? 'passing' : `hour ${hr}`}</b><span>Purple has reached</span><b>${moving ? 'spreading' : hr === 0 ? '0.0 cm' : `${d.toFixed(1)} cm deep`}</b><span>Room</span><b>the same temperature</b>`;
      note.textContent = moving ? 'Four hours pass.' : hr === 0 ? 'Hour 0: the dye has just been poured on, and none has spread into the jelly yet. Record it, then wait 4 hours.' : `Hour ${hr}: the purple can be seen ${d.toFixed(1)} cm below the surface of the jelly.${hr >= END ? ' That was the last reading.' : ''}`;
      go.disabled = off || moving || hr >= END;
      go.textContent = hr >= END ? 'Two days are up' : 'Wait 4 hours';
      again.disabled = off || moving || hr === 0;
    }
    draw();
    const rowAt = (x) => ({ x, y: x === 0 ? 0 : JEL_ERR[x] !== undefined ? jellyAt(x) : f1(0.5 * Math.sqrt(x)) });
    return {
      read: () => (moving ? null : rowAt(hr)),
      at: (x) => rowAt(x),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 60) return null; clearTimeout(tm); tm = 0; moving = false; hr = x; draw(); return rowAt(x); },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(tm); tm = 0; },
    };
  });
  S.jellyAt = jellyAt;

  /* ---------- pulserig: steps up onto a bench and down in time with a metronome for 2 minutes, then the pulse counted at the wrist ---------- */
  // The pulse is about 70 beats a minute standing still and rises about 2 beats a minute for each extra step a minute, a typical
  // pattern for a teenager over this range. Modelled, not measured. The beats are counted for 30 s and doubled, so every pulse is
  // an even number, with a fixed miscount of up to one beat at some rates.
  const PUL_ERR = [0, 1, -1, 0, 1, -1, 1, 0, -1];
  const BLOOD = '#a8323a';
  const pulBeats = (r) => { const k = r % 5 === 0 && r >= 0 && r <= 40 ? r / 5 : -1; return 35 + r + (k >= 0 ? PUL_ERR[k] : 0); };
  const pulseOf = (r) => 2 * pulBeats(r);
  const spm = (v) => (v === 0 ? 'standing still' : `${v} steps a minute`);
  S.rig('pulserig', (host, cfg, api) => {
    const W = 340, H = 250, FLOOR = 224, still = S.reducedMotion(), STEP = 1400, COUNT = 1400;
    let r = cfg.r != null ? cfg.r : 20, state = 'ready', q = 0, up = false, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Stepping rate', fmt: spm, min: 0, max: 40, step: 5, value: r, minus: 'Slower', plus: 'Faster', onChange: (v) => { r = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Step for 2 minutes</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'One person, rested until the pulse is back to normal before each go, steps up onto a bench 30 cm high and down again in time with a metronome for 2 minutes. Straight away, two fingers on the artery at the wrist count the beats for 30 seconds, and the count is doubled to give beats a minute. The minutes are sped up. Modelled, not measured: a typical teenager, with a miscount of up to one beat on some readings.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; q = 0; up = false; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      const e = now - t0;
      if (e < STEP) { state = 'stepping'; up = r > 0 && Math.floor(e / (420 - 8 * r)) % 2 === 1; }
      else if (e < STEP + COUNT) { if (state !== 'counting') { state = 'counting'; up = false; api.changed(); } q = (e - STEP) / COUNT; }
      else { raf = 0; state = 'done'; q = 1; up = false; draw(); api.changed(); return; }
      draw(); raf = requestAnimationFrame(frame);
    }
    go.addEventListener('click', () => {
      if (off || state === 'stepping' || state === 'counting') return;
      if (state === 'done') { reset(); return; }
      if (still) { state = 'done'; q = 1; draw(); api.changed(); return; }
      state = 'stepping'; api.changed(); t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    const person = (x, foot) => {
      const k = 'style="stroke:var(--ink);stroke-width:3.2;stroke-linecap:round;fill:none"';
      return `<circle cx="${x}" cy="${foot - 80}" r="9" style="fill:var(--paper);stroke:var(--ink);stroke-width:2.6"/><path d="M${x} ${foot - 70}V${foot - 34}M${x} ${foot - 34}L${x - 7} ${foot}M${x} ${foot - 34}L${x + 7} ${foot}M${x} ${foot - 62}L${x - 13} ${foot - 42}M${x} ${foot - 62}L${x + 13} ${foot - 42}" ${k}/>`;
    };
    function draw() {
      const n = pulBeats(r), done = state === 'done', stepping = state === 'stepping', counting = state === 'counting';
      let g = '';
      // the bench and the person, on the floor or up on the bench
      g += `<line x1="10" y1="${FLOOR}" x2="176" y2="${FLOOR}" style="stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<rect x="86" y="196" width="80" height="${FLOOR - 196}" rx="2" style="fill:color-mix(in srgb,#d9b26a 40%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/><text x="126" y="214" text-anchor="middle" style="font-size:11px">bench</text>`;
      g += up ? person(126, 196) : person(50, FLOOR);
      g += `<text x="14" y="24">${stepping ? (r === 0 ? 'standing still' : 'stepping up and down') : counting ? 'counting the pulse' : done ? 'pulse counted' : 'rested'}</text>`;
      // the metronome and the stopwatch
      g += `<rect x="190" y="14" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="21" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="40" text-anchor="end">${r === 0 ? 'off' : r}</text><text x="255" y="68" text-anchor="middle" style="font-size:11px">metronome: steps a minute</text>`;
      const secs = done ? 30 : counting ? Math.floor(30 * q) : 0;
      g += `<rect x="190" y="80" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="87" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="106" text-anchor="end">0:${String(secs).padStart(2, '0')}</text><text x="255" y="134" text-anchor="middle" style="font-size:11px">stopwatch</text>`;
      // the wrist, two fingers on the artery
      g += `<rect x="196" y="156" width="124" height="40" rx="18" style="fill:color-mix(in srgb,var(--ink) 7%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
      const pulseNow = counting && Math.floor(q * n * 2) % 2 === 0;
      g += `<line x1="204" y1="170" x2="312" y2="170" style="stroke:${BLOOD};stroke-width:${pulseNow ? 4 : 2.4};stroke-linecap:round"/>`;
      g += `<ellipse cx="248" cy="166" rx="13" ry="7" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.4"/><ellipse cx="274" cy="166" rx="13" ry="7" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.4"/>`;
      g += `<text x="258" y="214" text-anchor="middle" style="font-size:11px">the artery at the wrist</text>`;
      g += `<text x="258" y="236" text-anchor="middle" style="font:600 13px var(--mono)">${done ? `${n} beats` : counting ? `${Math.floor(q * n)} beats` : ''}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `After 2 minutes ${r === 0 ? 'standing still' : `stepping at ${r} steps a minute`}, the pulse at the wrist counted ${n} beats in 30 seconds: ${2 * n} beats a minute.` : `A bench, a metronome set to ${r === 0 ? 'off' : `${r} steps a minute`}, and a stopwatch. ${stepping ? 'Stepping.' : counting ? 'Counting the pulse.' : 'Rested.'}`);
      read.innerHTML = `<span>Stepping</span><b>${spm(r)}</b><span>Beats in 30 s</span><b>${done ? n : counting ? 'counting' : '?'}</b><span>Pulse</span><b>${done ? `${2 * n} beats a minute` : '?'}</b>`;
      go.textContent = stepping ? (r === 0 ? 'Standing still' : 'Stepping') : counting ? 'Counting' : done ? 'Rest, then go again' : r === 0 ? 'Stand still for 2 minutes' : 'Step for 2 minutes';
      go.disabled = off || stepping || counting;
      note.textContent = done ? `${n} beats in 30 seconds, so ${2 * n} beats a minute. Record it, or rest and choose another rate.` : stepping ? 'Two minutes, sped up.' : counting ? 'Counting the beats for 30 seconds.' : r === 0 ? 'Rested. Stand still beside the bench for 2 minutes, then count the pulse.' : `Rested, the pulse back to normal. Step up and down in time with the metronome, ${r} steps a minute, for 2 minutes.`;
    }
    draw();
    const rowAt = (x) => ({ x, n: pulBeats(x), y: pulseOf(x) });
    return {
      read: () => (state === 'done' ? rowAt(r) : null),
      at: (x) => rowAt(x),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 45) return null; cancelAnimationFrame(raf); raf = 0; r = x; if (x % 5 === 0 && x <= 40) st.set(x); state = 'done'; q = 1; up = false; draw(); return rowAt(x); },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.pulseOf = pulseOf;

  /* ---------- raisinrig: ten raisins soaked in water or a strong syrup, lifted out, blotted dry and weighed every hour ---------- */
  // In water the mass rises from 5.00 g towards 8.6 g, 5 + 3.6(1 − e^(−t/2.5)); in a syrup about as concentrated as their sap it
  // hardly changes, 5 + 0.15(1 − e^(−t/2.5)). Modelled on typical class results, not measured; weighed to 0.01 g, with a small
  // fixed error at each hour.
  const RAI_ERR = { water: [0, 0.03, -0.04, 0.02, -0.02, 0.04, -0.03, 0.01, -0.02], syrup: [0, 0.01, -0.01, 0.01, 0, -0.01, 0.01, 0, -0.01] };
  const RAISIN = '#4b2a3c';
  const raiTrue = (liq, t) => 5 + (liq === 'syrup' ? 0.15 : 3.6) * (1 - Math.exp(-t / 2.5));
  const raisinMass = (liq, t) => r2(raiTrue(liq, t) + (Number.isInteger(t) && t >= 0 && t <= 8 ? RAI_ERR[liq][t] : 0));
  S.rig('raisinrig', (host, cfg, api) => {
    const W = 340, H = 250, END = 8, liq = cfg.liquid === 'syrup' ? 'syrup' : 'water', still = S.reducedMotion();
    let hr = 0, moving = false, tm = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const note = el('div', 'rg-note'); w.appendChild(note);
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Wait 1 hour</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    w.appendChild(el('div', 'rg-small', `Ten raisins, 5.00 g in all, put into 100 cm³ of ${liq === 'syrup' ? 'a strong sugar syrup' : 'water'} at hour 0, in a room at the same temperature. Every hour they are lifted out, blotted dry on a paper towel, weighed together to 0.01 g and put back. Modelled on typical class results, not measured, with a small error on each reading.`));
    go.addEventListener('click', () => {
      if (off || moving || hr >= END) return;
      hr += 1;
      if (still) { draw(); api.changed(); return; }
      moving = true; draw(); api.changed();
      tm = setTimeout(() => { tm = 0; if (!host.isConnected) return; moving = false; draw(); api.changed(); }, 900);
    });
    again.addEventListener('click', () => { if (off || moving) return; hr = 0; draw(); api.changed(); });
    const spots = [[34, 176], [52, 184], [70, 174], [88, 186], [106, 176], [42, 196], [62, 200], [80, 198], [98, 202], [116, 194]];
    function draw() {
      const m = raisinMass(liq, hr), s = Math.sqrt(m / 5), wr = Math.max(0, Math.round(3 * (1 - (m - 5) / 3.4))), rate = (liq === 'syrup' ? 0.15 : 3.6) * Math.exp(-hr / 2.5) / 2.5;
      let g = '';
      // the beaker and the raisins
      const fill = liq === 'syrup' ? 'color-mix(in srgb,#d9a441 45%,var(--paper))' : 'color-mix(in srgb,#cfe3e8 55%,var(--paper))';
      g += `<rect x="22" y="150" width="108" height="64" style="fill:${fill}"/><path class="glass" d="M20 120V210Q20 216 26 216H126Q132 216 132 210V120"/>`;
      spots.forEach(([x, y], i) => {
        const rx = 7.5 * s, ry = 5 * s, a = (i * 37) % 60 - 30;
        g += `<ellipse cx="${x}" cy="${y}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${a} ${x} ${y})" style="fill:${RAISIN};stroke:color-mix(in srgb,${RAISIN} 60%,var(--ink));stroke-width:0.8"/>`;
        for (let k = 0; k < wr; k++) g += `<path d="M${f1(x - rx * 0.6)} ${f1(y - ry * 0.4 + k * ry * 0.4)}Q${x} ${f1(y - ry * 0.7 + k * ry * 0.4)} ${f1(x + rx * 0.6)} ${f1(y - ry * 0.3 + k * ry * 0.4)}" transform="rotate(${a} ${x} ${y})" style="fill:none;stroke:color-mix(in srgb,${RAISIN} 40%,var(--paper));stroke-width:0.8"/>`;
      });
      g += `<text x="76" y="140" text-anchor="middle">${liq === 'syrup' ? 'strong syrup' : 'water'}</text><text x="76" y="236" text-anchor="middle" style="font-size:11px">ten raisins</text>`;
      // the clock and the balance
      g += `<rect x="190" y="14" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="21" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="40" text-anchor="end">${moving ? '…' : `hour ${hr}`}</text>`;
      g += `<rect x="190" y="68" width="130" height="40" rx="9" style="fill:color-mix(in srgb,var(--ink) 8%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/><rect class="lcd" x="197" y="75" width="116" height="26" rx="4"/><text class="lcdt" x="307" y="94" text-anchor="end">${moving ? '…' : `${m.toFixed(2)} g`}</text><text x="255" y="122" text-anchor="middle" style="font-size:11px">blotted dry, weighed</text>`;
      // a close up of one cell at the surface of a raisin
      const CX = 196, CY = 140, CW = 124, CH = 74;
      g += `<rect x="${CX}" y="${CY}" width="${CW}" height="${CH}" rx="10" style="fill:${fill};stroke:var(--ink3);stroke-width:1.2"/>`;
      g += `<rect x="${CX + 40}" y="${CY + 14}" width="${CW - 54}" height="${CH - 28}" rx="10" style="fill:color-mix(in srgb,${RAISIN} 22%,var(--paper));stroke:var(--ink2);stroke-width:1.4"/>`;
      g += `<text x="${CX + 75}" y="${CY + CH / 2 + 4}" text-anchor="middle" style="font-size:10.5px">sugary sap</text>`;
      const arrow = (y, inward) => { const x1 = inward ? CX + 10 : CX + 50, x2 = inward ? CX + 34 : CX + 14; return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" style="stroke:var(--ink);stroke-width:1.5"/><path d="M${x2} ${y}l${inward ? -6 : 6} -4v8z" style="fill:var(--ink)"/>`; };
      if (!moving) {
        if (liq === 'syrup') { g += arrow(CY + 26, true) + arrow(CY + 48, false); }
        else { const k = rate > 0.6 ? 3 : rate > 0.2 ? 2 : 1; for (let i = 0; i < k; i++) g += arrow(CY + 22 + i * 15, true); }
      }
      g += `<text x="${CX + CW / 2}" y="${CY + CH + 16}" text-anchor="middle" style="font-size:11px">close up: water and a raisin cell</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `Hour ${hr}. Ten raisins in ${liq === 'syrup' ? 'a strong syrup' : 'water'} weigh ${m.toFixed(2)} g after blotting.`);
      const look = hr === 0 ? 'wrinkled' : liq === 'syrup' ? 'hardly changed' : m > 8 ? 'plump' : 'swelling';
      read.innerHTML = `<span>Time</span><b>${moving ? 'passing' : `hour ${hr}`}</b><span>Ten raisins</span><b>${moving ? 'soaking' : `${m.toFixed(2)} g`}</b><span>Raisins</span><b>${moving ? 'soaking' : look}</b>`;
      note.textContent = moving ? 'An hour passes.' : hr === 0 ? `Hour 0: ten wrinkled raisins, 5.00 g, just put into the ${liq === 'syrup' ? 'syrup' : 'water'}. Record it, then wait 1 hour.` : `Hour ${hr}: blotted dry, the ten raisins weigh ${m.toFixed(2)} g.${hr >= END ? ' That was the last reading.' : ''}`;
      go.disabled = off || moving || hr >= END;
      go.textContent = hr >= END ? 'Eight hours are up' : 'Wait 1 hour';
      again.disabled = off || moving || hr === 0;
    }
    draw();
    const rowAt = (x) => ({ x, y: raisinMass(liq, x) });
    return {
      read: () => (moving ? null : rowAt(hr)),
      at: (x) => rowAt(x),
      set(x) { if (!Number.isInteger(x) || x < 0 || x > 12) return null; clearTimeout(tm); tm = 0; moving = false; hr = x; draw(); return rowAt(x); },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(tm); tm = 0; },
    };
  });
  S.raisinMass = raisinMass;

  /* ---------- combirig: the heredity model's pairs of cards, and every kind of egg they can make ---------- */
  // The model of the Puberty and heredity lesson: a parent has pairs of cards, and every egg takes one card from each
  // pair. With n pairs there are 2 to the power n kinds of egg, counted exactly: a model, not a cell. Up to 8 pairs are
  // drawn (256 eggs); an aim screen may set up to 12, which is shown as a count only.
  const CB_MUM = '#b0506a', CB_DRAW = 8, CB_MAX = 12;
  const grp = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  S.rig('combirig', (host, cfg, api) => {
    const W = 340, H = 236, AX = 136, AY = 30, AW = 194, AH = 180, still = S.reducedMotion();
    let n = cfg.n || 1, off = false, moving = false, raf = 0, t0 = 0, pf = 1;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Add a pair</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'The heredity model from the lessons, counted. Each pair of cards stands for one pair of the instructions in the nucleus, and every egg takes one card from each pair. The mother’s pairs are shown; a father’s sperm are made in the same way. A model, not a real cell.'));
    go.addEventListener('click', () => {
      if (off || moving || n >= CB_DRAW) return;
      n += 1;
      if (still) { pf = 1; draw(); api.changed(); return; }
      moving = true; pf = 0; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; n = 1; pf = 1; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      pf = clamp((now - t0) / 750, 0, 1); draw();
      if (pf < 1) raf = requestAnimationFrame(frame); else { raf = 0; moving = false; draw(); api.changed(); }
    }
    const tile = (x, y, k, solid, a) => `<g style="opacity:${a}"><rect x="${x}" y="${y}" width="32" height="16" rx="4" style="fill:${solid ? CB_MUM : 'var(--paper)'};stroke:${CB_MUM};stroke-width:1.6"/><text class="num" x="${x + 16}" y="${y + 12}" text-anchor="middle" style="font-size:11px;fill:${solid ? '#fff' : CB_MUM}">${k + 1}</text></g>`;
    function draw() {
      const N = 2 ** n;
      let g = `<text x="14" y="18">the mother’s pairs</text><text x="${AX + AW / 2}" y="18" text-anchor="middle">every kind of egg</text>`;
      const shown = Math.min(n, CB_DRAW);
      for (let k = 0; k < shown; k++) {
        const y = AY + 4 + k * 21, a = moving && k === n - 1 ? pf : 1;
        g += tile(18, y, k, true, a) + `<text x="65" y="${y + 12}" text-anchor="middle" style="font-size:11px;opacity:${a}">or</text>` + tile(78, y, k, false, a);
      }
      if (n > CB_DRAW) g += `<text x="64" y="${AY + 4 + CB_DRAW * 21 + 10}" text-anchor="middle" style="font-size:11px">and ${n - CB_DRAW} more pair${n - CB_DRAW > 1 ? 's' : ''}</text>`;
      g += `<line x1="${AX - 8}" y1="${AY}" x2="${AX - 8}" y2="${AY + AH}" style="stroke:var(--line);stroke-width:1"/>`;
      if (n <= CB_DRAW) {
        const cols = 2 ** Math.ceil(n / 2), rows = 2 ** Math.floor(n / 2), cell = Math.min(AW / cols, AH / rows); // each pair doubles the columns or the rows, in turn
        const r = Math.min(24, cell * 0.42), x0 = AX + (AW - cols * cell) / 2 + cell / 2, y0 = AY + (AH - rows * cell) / 2 + cell / 2;
        const marks = n <= 5 && r >= 8.5, s = Math.min(6, (1.45 * r) / (n * 1.35)), gap = 0.35 * s, mw = n * s + (n - 1) * gap;
        for (let i = 0; i < N; i++) {
          const cx = f1(x0 + (i % cols) * cell), cy = f1(y0 + Math.floor(i / cols) * cell), grow = moving && i >= N / 2 ? pf : 1;
          const rr = f1(r * grow);
          if (rr <= 0.2) continue;
          g += `<circle cx="${cx}" cy="${cy}" r="${rr}" style="fill:color-mix(in srgb,${CB_MUM} 12%,var(--paper));stroke:color-mix(in srgb,${CB_MUM} 75%,var(--ink));stroke-width:${r > 8 ? 1.2 : 0.7}"/>`;
          if (marks && grow === 1) for (let k = 0; k < n; k++) {
            const hollow = (i >> k) & 1, mx = f1(cx - mw / 2 + k * (s + gap)), my = f1(cy - s / 2);
            g += `<rect x="${mx}" y="${my}" width="${f1(s)}" height="${f1(s)}" rx="${f1(s * 0.2)}" style="fill:${hollow ? 'var(--paper)' : CB_MUM};stroke:${CB_MUM};stroke-width:${hollow ? 0.8 : 0}"/>`;
          }
        }
      } else {
        g += `<rect x="${AX + 12}" y="${AY + 40}" width="${AW - 24}" height="96" rx="12" style="fill:color-mix(in srgb,${CB_MUM} 10%,var(--paper));stroke:color-mix(in srgb,${CB_MUM} 60%,var(--ink));stroke-width:1.2"/>`;
        g += `<text class="key" x="${AX + AW / 2}" y="${AY + 80}" text-anchor="middle" style="font-size:20px">${grp(N)}</text><text x="${AX + AW / 2}" y="${AY + 102}" text-anchor="middle">kinds of egg,</text><text x="${AX + AW / 2}" y="${AY + 118}" text-anchor="middle">too many to draw</text>`;
      }
      g += `<text x="14" y="${H - 6}" style="font-size:11px">solid or hollow: which card of each pair the egg took</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `${n} pair${n > 1 ? 's' : ''} of cards. Every egg takes one card from each pair, so there are ${N} kinds of egg, each one different.`);
      read.innerHTML = `<span>Pairs of cards</span><b>${n}</b><span>Kinds of egg</span><b>${moving ? 'counting' : grp(N)}</b><span>Cards in each egg</span><b>${n}</b>`;
      note.textContent = moving ? 'Every kind of egg there was can now take either card of the new pair…'
        : n === 1 ? 'One pair: an egg takes the solid card 1 or the hollow card 1. Record it, then add a pair.'
          : n > CB_DRAW ? `${n} pairs: ${grp(N)} kinds of egg.`
            : n === CB_DRAW ? `Eight pairs: ${N} kinds of egg. Any more would be too many to draw.`
              : `${n} pairs: ${N} kinds of egg, each one different. Record it, then add a pair.`;
      go.disabled = off || moving || n >= CB_DRAW;
      go.textContent = n >= CB_DRAW ? 'Too many to draw' : 'Add a pair';
      again.disabled = off || moving || n === 1;
    }
    draw();
    const rowAt = (x) => ({ x, y: 2 ** x });
    return {
      read: () => (moving ? null : rowAt(n)),
      at: (x) => rowAt(x),
      set(x) { if (!Number.isInteger(x) || x < 1 || x > CB_MAX) return null; cancelAnimationFrame(raf); raf = 0; moving = false; pf = 1; n = x; draw(); return rowAt(x); },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });

  /* ---------- poprig: the world's population, the year each billion was reached ---------- */
  // The United Nations' figures: 1 billion in about 1804, then 2 in 1927, 3 in 1960, 4 in 1974, 5 in 1987, 6 in 1999,
  // 7 in 2011 and 8 in 2022. Real data, not a model. The early years are estimates made from old records; the later
  // ones rest on censuses.
  const POP = [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
  const popRow = (k) => ({ x: POP[k][0], y: POP[k][1], gap: k ? POP[k][0] - POP[k - 1][0] : null });
  S.rig('poprig', (host, cfg, api) => {
    const W = 340, H = 226, TY = 180, still = S.reducedMotion();
    const TX = (yr) => 24 + (yr - 1800) / 230 * 292;
    let k = 0, off = false, moving = false, raf = 0, t0 = 0, pf = 1;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Next billion</button><button class="btn quiet small" type="button" data-again>Start again</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]'), again = row.querySelector('[data-again]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'The year the world’s population reached each billion, from the United Nations. Nobody counted the whole world before about 1950, so the early years are estimates made from old records; the later ones rest on censuses, counts of everyone in each country.'));
    go.addEventListener('click', () => {
      if (off || moving || k >= POP.length - 1) return;
      k += 1;
      if (still) { pf = 1; draw(); api.changed(); return; }
      moving = true; pf = 0; t0 = performance.now(); draw(); api.changed(); raf = requestAnimationFrame(frame);
    });
    again.addEventListener('click', () => { if (off || moving) return; k = 0; pf = 1; draw(); api.changed(); });
    function frame(now) {
      if (!host.isConnected) return;
      pf = clamp((now - t0) / 1000, 0, 1); draw();
      if (pf < 1) raf = requestAnimationFrame(frame); else { raf = 0; moving = false; draw(); api.changed(); }
    }
    const person = (cx, on, a = 1) => {
      const st = on ? 'fill:color-mix(in srgb,var(--subj) 70%,var(--paper));stroke:var(--ink2);stroke-width:1' : 'fill:none;stroke:var(--ink3);stroke-width:1;stroke-dasharray:3 2';
      return `<g style="opacity:${a}"><circle cx="${cx}" cy="70" r="6" style="${st}"/><path d="M${cx - 10} 108V90q0 -11 10 -11q10 0 10 11V108z" style="${st}"/></g>`;
    };
    function draw() {
      const [yr, b] = POP[k], prev = k ? POP[k - 1][0] : yr;
      const shownYr = moving ? Math.round(prev + (yr - prev) * pf) : yr;
      let g = `<rect class="lcd" x="16" y="12" width="76" height="28" rx="4"/><text class="lcdt" x="84" y="31" text-anchor="end">${shownYr}</text><text x="100" y="31">${moving ? 'years passing' : `${b} billion people`}</text>`;
      for (let j = 0; j < POP.length; j++) {
        const cx = 34 + j * 39, on = j <= k;
        g += person(cx, on, moving && j === k ? pf : 1);
        if (on && !(moving && j === k)) g += `<text class="num" x="${cx}" y="124" text-anchor="middle" style="font-size:10.5px">${POP[j][0]}</text>`;
      }
      g += `<text x="${W / 2}" y="144" text-anchor="middle" style="font-size:11px">one figure for each billion people</text>`;
      g += `<line x1="${TX(1800)}" y1="${TY}" x2="${TX(2030)}" y2="${TY}" style="stroke:var(--ink2);stroke-width:1.4"/>`;
      for (let t = 1800; t <= 2000; t += 50) g += `<line x1="${f1(TX(t))}" y1="${TY}" x2="${f1(TX(t))}" y2="${TY + 6}" style="stroke:var(--ink2);stroke-width:1.2"/><text class="num" x="${f1(TX(t))}" y="${TY + 19}" text-anchor="middle" style="font-size:10.5px">${t}</text>`;
      for (let j = 0; j <= k; j++) {
        if (moving && j === k) continue;
        g += `<circle cx="${f1(TX(POP[j][0]))}" cy="${TY}" r="4" style="fill:var(--subj);stroke:var(--paper);stroke-width:1.2"/>`;
      }
      if (moving) g += `<circle cx="${f1(TX(shownYr))}" cy="${TY}" r="4.5" style="fill:none;stroke:var(--subj);stroke-width:2"/>`;
      if (k > 0 && !moving) {
        const xa = TX(prev), xb = TX(yr), mid = (xa + xb) / 2;
        g += `<path d="M${f1(xa)} ${TY - 8}V${TY - 14}H${f1(xb)}V${TY - 8}" style="fill:none;stroke:var(--ink2);stroke-width:1.1"/>`;
        g += `<text class="halo" x="${f1(Math.min(W - 40, Math.max(40, mid)))}" y="${TY - 19}" text-anchor="middle" style="font-size:11px">${yr - prev} years</text>`;
      }
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `${yr}: the world's population reaches ${b} billion${k ? `, ${yr - prev} years after it reached ${b - 1} billion` : ''}.`);
      const r = popRow(k);
      read.innerHTML = `<span>Year</span><b>${moving ? shownYr : yr}</b><span>World population</span><b>${moving ? 'growing' : `${b} billion`}</b><span>Since the last billion</span><b>${moving ? 'counting' : r.gap ? `${r.gap} years` : 'the first'}</b>`;
      note.textContent = moving ? 'The years pass…'
        : k === 0 ? 'About 1804: 1 billion people, after all of human history. Record it, then go on to the next billion.'
          : k >= POP.length - 1 ? `2022: 8 billion people, ${r.gap} years after 7 billion. That is the latest billion.`
            : `${yr}: ${b} billion people, ${r.gap} years after ${b - 1} billion. Record it, then go on.`;
      go.disabled = off || moving || k >= POP.length - 1;
      go.textContent = k >= POP.length - 1 ? 'The latest billion' : 'Next billion';
      again.disabled = off || moving || k === 0;
    }
    draw();
    const idx = (x) => POP.findIndex((p) => p[0] === x);
    return {
      read: () => (moving ? null : popRow(k)),
      at: (x) => { const j = idx(x); return j < 0 ? null : popRow(j); },
      set(x) { const j = idx(x); if (j < 0) return null; cancelAnimationFrame(raf); raf = 0; moving = false; pf = 1; k = j; draw(); return popRow(j); },
      lock(on) { off = on; draw(); },
      destroy() { cancelAnimationFrame(raf); raf = 0; },
    };
  });
  S.popData = POP;

  /* ---------- birthrig: hospital records of 200 babies born at full term, grouped by how many cigarettes a day the mother smoked ---------- */
  // The mean birth mass falls about 10 g for each cigarette a day, 3.35 − 0.010c kg, with a fixed error of up to 0.01 kg on each
  // group's mean; each group's 200 masses spread about its mean with a standard deviation of 0.45 kg (a seeded, fixed sample).
  // Modelled on the pattern found in large studies, not real records.
  const BIRTH_ERR = [0.01, -0.01, 0, 0.01, -0.01, 0];
  const birthMean = (c) => { const k = c / 5; return r2(3.35 - 0.01 * c + (Number.isInteger(k) && k >= 0 && k < BIRTH_ERR.length ? BIRTH_ERR[k] : 0)); };
  const BIRTH_BINS = 14, BIRTH_LO = 1.5, BIRTH_W = 0.25;
  const birthHist = (() => {
    const memo = {};
    const mb32 = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    return (c) => {
      if (memo[c]) return memo[c];
      const rnd = mb32(7919 * (c + 3)), z = [];
      while (z.length < 200) { const u = Math.max(rnd(), 1e-9), v = rnd(), q = Math.sqrt(-2 * Math.log(u)); z.push(q * Math.cos(2 * Math.PI * v), q * Math.sin(2 * Math.PI * v)); }
      z.length = 200;
      const mu = z.reduce((a, b) => a + b, 0) / 200, sd = Math.sqrt(z.reduce((a, b) => a + (b - mu) ** 2, 0) / 200);
      const n = new Array(BIRTH_BINS).fill(0), mean = birthMean(c);
      z.forEach((v) => { const m = clamp(mean + 0.45 * (v - mu) / sd, BIRTH_LO + 0.01, BIRTH_LO + BIRTH_BINS * BIRTH_W - 0.01); n[Math.floor((m - BIRTH_LO) / BIRTH_W)] += 1; });
      memo[c] = n; return n;
    };
  })();
  S.rig('birthrig', (host, cfg, api) => {
    const W = 340, H = 236, X0 = 36, X1 = 326, BASE = 190, TOP = 58, PER = (BASE - TOP) / 60, still = S.reducedMotion();
    const KX = (kg) => X0 + (kg - BIRTH_LO) / (BIRTH_BINS * BIRTH_W) * (X1 - X0);
    let c = cfg.c != null ? cfg.c : 0, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const cigs = (v) => (v === 0 ? 'none' : `${v} a day`);
    const st = stepper(w, { label: 'Cigarettes the mother smoked each day while pregnant', fmt: cigs, min: 0, max: 25, step: 5, value: c, minus: 'Fewer cigarettes', plus: 'More cigarettes', onChange: (v) => { c = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Look up the records</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Hospital records of babies born at full term, after about 40 weeks, grouped by how many cigarettes a day the mother said she smoked while pregnant. Each group has 200 babies, weighed at birth to 0.01 kg. Modelled on the pattern found in large studies of many thousands of babies, not real records.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 900, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    const steps = (n) => { let d = `M${f1(KX(BIRTH_LO))} ${BASE}`; n.forEach((v, i) => { const y = f1(BASE - v * PER); d += `V${y}H${f1(KX(BIRTH_LO + (i + 1) * BIRTH_W))}`; }); return d + `V${BASE}`; };
    function draw() {
      const run = state === 'running', done = state === 'done', mean = birthMean(c), n = birthHist(c), k = done ? 1 : run ? p : 0;
      let g = `<text x="14" y="22" style="font-weight:600">${c === 0 ? 'Mothers who did not smoke' : `Mothers who smoked ${c} a day`}</text><text x="${W - 14}" y="22" text-anchor="end" style="font-size:11.5px">${done ? '200 babies' : run ? 'sorting the records' : 'records not yet opened'}</text>`;
      // the count axis
      for (const v of [0, 20, 40, 60]) g += `<line x1="${X0 - 4}" y1="${f1(BASE - v * PER)}" x2="${X1}" y2="${f1(BASE - v * PER)}" style="stroke:var(--ink3);stroke-width:${v ? 0.5 : 1.2};${v ? 'stroke-dasharray:2 3' : ''}"/><text class="num" x="${X0 - 7}" y="${f1(BASE - v * PER + 4)}" text-anchor="end" style="font-size:10.5px">${v}</text>`;
      g += `<text x="${X0 - 26}" y="${TOP - 10}" style="font-size:11px">babies</text>`;
      // the bars: how many babies in each 0.25 kg of birth mass
      if (k > 0) n.forEach((v, i) => { if (!v) return; const h = v * PER * k; g += `<rect x="${f1(KX(BIRTH_LO + i * BIRTH_W) + 1)}" y="${f1(BASE - h)}" width="${f1(KX(BIRTH_W + BIRTH_LO) - KX(BIRTH_LO) - 2)}" height="${f1(h)}" style="fill:color-mix(in srgb,var(--subj) 58%,var(--paper))"/>`; });
      if (c > 0 && done) g += `<path d="${steps(birthHist(0))}" style="fill:none;stroke:var(--ink2);stroke-width:1.3;stroke-dasharray:4 3"/>`;
      // the mass axis
      for (let kg = 2; kg <= 5; kg++) g += `<line x1="${f1(KX(kg))}" y1="${BASE}" x2="${f1(KX(kg))}" y2="${BASE + 5}" style="stroke:var(--ink2);stroke-width:1.2"/><text class="num" x="${f1(KX(kg))}" y="${BASE + 18}" text-anchor="middle" style="font-size:10.5px">${kg}</text>`;
      g += `<text x="${X1}" y="${BASE + 33}" text-anchor="end" style="font-size:11px">birth mass / kg</text>`;
      if (done) {
        const mx = f1(KX(mean));
        g += `<line x1="${mx}" y1="${BASE}" x2="${mx}" y2="${TOP - 4}" style="stroke:var(--ink);stroke-width:1.8;stroke-dasharray:5 3"/>`;
        g += `<text class="halo" x="${mx + 6}" y="${TOP + 4}" style="font-size:11.5px;font-weight:600">mean ${mean.toFixed(2)} kg</text>`;
        if (c > 0) g += `<text x="${X0}" y="${BASE + 33}" style="font-size:11px">dashed: no smoking</text>`;
      }
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `A bar chart of the birth masses of 200 babies whose mothers ${c === 0 ? 'did not smoke' : `smoked ${c} cigarettes a day`} while pregnant, spread from about 2 to about 4.5 kilograms. The mean is ${mean.toFixed(2)} kilograms.${c > 0 ? ' The chart for mothers who did not smoke is drawn dashed behind it.' : ''}` : `An empty chart for the babies of mothers who ${c === 0 ? 'did not smoke' : `smoked ${c} cigarettes a day`}.`);
      read.innerHTML = `<span>Cigarettes a day</span><b>${c === 0 ? 'none' : c}</b><span>Babies in the records</span><b>${done ? 200 : '?'}</b><span>Mean birth mass</span><b>${done ? `${mean.toFixed(2)} kg` : run ? 'working out' : '?'}</b>`;
      go.textContent = run ? 'Looking up' : done ? 'A fresh chart' : 'Look up the records';
      go.disabled = off || run;
      note.textContent = run ? 'Each baby goes into the bar for its birth mass.' : done ? `200 babies; their mean birth mass is ${mean.toFixed(2)} kg. Record it, or choose another group.` : `Choose a group of mothers, then look up the birth masses of their babies.`;
    }
    draw();
    return {
      read: () => (state !== 'done' ? null : { x: c, y: birthMean(c) }),
      at: (x) => ({ x, y: birthMean(x) }),
      set(x) { if (!(Number.isInteger(x) && x % 5 === 0 && x >= 0 && x <= 25)) return null; cancelAnimationFrame(raf); raf = 0; c = x; st.set(x); state = 'done'; p = 1; draw(); return { x, y: birthMean(x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.birthMean = birthMean; S.birthHist = birthHist;

  /* ---------- antirig: a paper disc soaked in an antibiotic, on agar spread with harmless bacteria, left 2 days at 25 °C ---------- */
  // The clear zone, disc included, is 6 + 4 log2(1 + c) mm across for c mg of antibiotic in each litre of the soaking solution, so each
  // doubling of a large dose adds about 4 mm; with water only it is the 6 mm disc. Modelled, not measured; read to the nearest millimetre.
  const antiZone = (c) => Math.round(6 + 4 * Math.log2(1 + c));
  let antiN = 0;
  S.rig('antirig', (host, cfg, api) => {
    const W = 340, H = 236, still = S.reducedMotion(), uid = `anti${++antiN}`;
    const DX = 84, DY = 124, DR = 66, DS = DR / 45; // the dish, 90 mm across
    const BX = 176, BY = 40, BW = 158, BH = 150, ZX = BX + BW / 2, ZY = BY + 62, ZS = 3; // the close up: 3 units to 1 mm
    let c = cfg.c != null ? cfg.c : 10, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const dose = (v) => (v === 0 ? 'none, water only' : `${v} mg per litre`);
    const st = stepper(w, { label: 'Antibiotic in the solution the disc is soaked in', fmt: dose, min: 0, max: 40, step: 5, value: c, minus: 'Less antibiotic', plus: 'More antibiotic', onChange: (v) => { c = v; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Leave it 2 days at 25 °C</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'Each dish holds agar jelly spread evenly with a harmless kind of bacteria. A paper disc 6 mm across, soaked in the solution, is laid in the middle; the lid is taped shut and never opened again, and the dish is kept at 25 °C for 2 days. The clear zone is measured across, disc included, to the nearest millimetre. Modelled, not measured.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1400, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    const AGAR = 'color-mix(in srgb,#e3c35e 30%,var(--paper))';
    function draw() {
      const run = state === 'running', done = state === 'done', d = antiZone(c), grow = done ? 1 : run ? p : 0;
      const day = done ? 2 : run ? Math.min(1, Math.floor(p * 2)) : 0;
      let g = `<defs><pattern id="${uid}" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" style="fill:#d8c99c"/><circle cx="2" cy="2" r="1.4" style="fill:#ad9a68"/><circle cx="5.5" cy="5" r="1.1" style="fill:#bfae7f"/></pattern>`;
      g += `<clipPath id="${uid}c"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}"/></clipPath></defs>`;
      g += `<rect class="lcd" x="14" y="12" width="64" height="26" rx="4"/><text class="lcdt" x="70" y="30" text-anchor="end">day ${day}</text><text x="86" y="30" style="font-size:11.5px">at 25 °C</text>`;
      // the dish, from above
      g += `<circle cx="${DX}" cy="${DY}" r="${DR}" style="fill:${AGAR};stroke:var(--ink2);stroke-width:2"/>`;
      if (grow > 0) g += `<circle cx="${DX}" cy="${DY}" r="${DR - 3}" style="fill:url(#${uid});opacity:${f1(0.15 + 0.85 * grow)}"/><circle cx="${DX}" cy="${DY}" r="${f1(d / 2 * DS)}" style="fill:${AGAR};stroke:#9c8a58;stroke-width:0.6"/>`;
      g += `<circle cx="${DX}" cy="${DY}" r="${f1(3 * DS)}" style="fill:#fbfaf5;stroke:var(--ink2);stroke-width:0.8"/>`;
      g += `<rect x="${DX - 7}" y="${DY - DR - 5}" width="14" height="12" rx="1" style="fill:color-mix(in srgb,var(--ink) 18%,transparent)"/><rect x="${DX - 7}" y="${DY + DR - 7}" width="14" height="12" rx="1" style="fill:color-mix(in srgb,var(--ink) 18%,transparent)"/>`;
      g += `<text x="${DX}" y="${DY + DR + 22}" text-anchor="middle" style="font-size:11px">taped shut</text>`;
      // the close up, with a ruler laid with its zero at one edge of the clear zone
      g += `<text x="${BX}" y="${BY - 8}" style="font-size:11px">close up, with a ruler</text>`;
      g += `<g clip-path="url(#${uid}c)"><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" style="fill:${AGAR}"/>`;
      if (grow > 0) g += `<rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" style="fill:url(#${uid});opacity:${f1(0.15 + 0.85 * grow)}"/><circle cx="${ZX}" cy="${ZY}" r="${f1(d / 2 * ZS)}" style="fill:${AGAR};stroke:#9c8a58;stroke-width:0.8"/>`;
      g += `<circle cx="${ZX}" cy="${ZY}" r="${3 * ZS}" style="fill:#fbfaf5;stroke:var(--ink2);stroke-width:1"/>`;
      if (done) {
        const xl = ZX - d / 2 * ZS, xr = ZX + d / 2 * ZS, ry = BY + BH - 34;
        g += `<line x1="${f1(xl)}" y1="${ZY}" x2="${f1(xl)}" y2="${ry}" style="stroke:var(--ink);stroke-width:1;stroke-dasharray:3 2"/><line x1="${f1(xr)}" y1="${ZY}" x2="${f1(xr)}" y2="${ry}" style="stroke:var(--ink);stroke-width:1;stroke-dasharray:3 2"/>`;
        g += `<rect x="${f1(xl - 4)}" y="${ry}" width="${33 * ZS}" height="26" style="fill:color-mix(in srgb,#f3e4b0 80%,var(--paper));stroke:var(--ink2);stroke-width:1"/>`;
        for (let mm = 0; mm <= 32; mm++) { const x = f1(xl + mm * ZS), L = mm % 10 === 0 ? 10 : mm % 5 === 0 ? 7 : 4; g += `<line x1="${x}" y1="${ry}" x2="${x}" y2="${ry + L}" style="stroke:#3a3328;stroke-width:${mm % 10 ? 0.6 : 1}"/>`; if (mm % 10 === 0) g += `<text x="${x}" y="${ry + 22}" text-anchor="middle" style="font:500 9.5px var(--mono);fill:#3a3328">${mm}</text>`; }
      }
      g += `</g><rect x="${BX}" y="${BY}" width="${BW}" height="${BH}" style="fill:none;stroke:var(--ink2);stroke-width:1.2"/>`;
      g += `<text x="${ZX}" y="${BY + BH + 18}" text-anchor="middle" style="font-size:11.5px;font-weight:600">${done ? (c === 0 ? 'no clear zone' : `clear zone ${d} mm across`) : run ? 'the bacteria growing' : 'too few to see yet'}</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `A dish of agar after 2 days at 25 degrees. The bacteria have grown all over it${c === 0 ? ', right up to the disc soaked in water: no clear zone.' : ` except in a clear zone ${d} millimetres across round the disc soaked in ${c} milligrams of antibiotic per litre.`}` : `A dish of agar spread with bacteria, too few to see yet, with a disc soaked in ${c === 0 ? 'water' : `${c} milligrams of antibiotic per litre`} in the middle.`);
      read.innerHTML = `<span>Antibiotic in the solution</span><b>${dose(c)}</b><span>Days at 25 °C</span><b>${day}</b><span>Clear zone across</span><b>${done ? `${d} mm` : '?'}</b>`;
      go.textContent = run ? 'Growing' : done ? 'A fresh dish' : 'Leave it 2 days at 25 °C';
      go.disabled = off || run;
      note.textContent = run ? 'Two days, sped up. The bacteria multiply wherever they can.' : done ? (c === 0 ? 'The bacteria grew right up to the disc: no clear zone. The 6 mm is the disc itself. Record it, or set up a fresh dish.' : `The bacteria grew everywhere except a clear zone ${d} mm across, disc included. Record it, or set up a fresh dish.`) : `A fresh dish, spread with bacteria too few to see, and a disc soaked in ${c === 0 ? 'water only' : `${c} mg of antibiotic per litre`}. Tape it shut and leave it.`;
    }
    draw();
    return {
      read: () => (state !== 'done' ? null : { x: c, y: antiZone(c) }),
      at: (x) => ({ x, y: antiZone(x) }),
      set(x) { if (!(Number.isInteger(x) && x >= 0 && x <= 60)) return null; cancelAnimationFrame(raf); raf = 0; c = x; if (x % 5 === 0 && x <= 40) st.set(x); state = 'done'; p = 1; draw(); return { x, y: antiZone(x) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.antiZone = antiZone;
  /* ---------- road rigs: a car on a straight road, drawn the same way in both ---------- */
  function roadCar(xc, y, back) { // a plain car: a body, a cabin and two wheels, facing the way it goes
    return `<path d="M${f1(xc - 18)} ${y}v-9q0 -3 3 -3h5l5 -6h12l7 6h1q3 0 3 3v9z"${back ? ` transform="translate(${f1(2 * xc)} 0) scale(-1 1)"` : ''} style="fill:var(--subj);stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round"/>`
      + `<circle cx="${f1(xc - 10)}" cy="${y + 1}" r="4" style="fill:var(--ink)"/><circle cx="${f1(xc + 10)}" cy="${y + 1}" r="4" style="fill:var(--ink)"/>`;
  }
  function roadBand(L, R, y) {
    return `<rect x="${L - 10}" y="${y}" width="${R - L + 20}" height="16" rx="2" style="fill:color-mix(in srgb,var(--ink) 14%,var(--paper))"/><line x1="${L - 6}" y1="${y + 8}" x2="${R + 6}" y2="${y + 8}" style="stroke:var(--paper);stroke-width:1.6;stroke-dasharray:8 7"/>`;
  }
  function roadPost(x, y, label) {
    return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 42}" style="stroke:var(--ink2);stroke-width:1.6"/><rect x="${x - 22}" y="${y - 58}" width="44" height="17" rx="3" style="fill:var(--paper);stroke:var(--ink2);stroke-width:1.2"/><text x="${x}" y="${y - 45.5}" text-anchor="middle" style="font-size:11px">${label}</text>`;
  }
  function roadDim(L, R, y, label) {
    return `<line class="dim" x1="${L}" y1="${y}" x2="${R}" y2="${y}"/><path d="M${L} ${y}l7 -4v8zM${R} ${y}l-7 -4v8z" style="fill:var(--ink2)"/><line class="tick" x1="${L}" y1="${y - 7}" x2="${L}" y2="${y + 7}"/><line class="tick" x1="${R}" y1="${y - 7}" x2="${R}" y2="${y + 7}"/><text class="halo" x="${(L + R) / 2}" y="${y + 4}" text-anchor="middle">${label}</text>`;
  }
  function roadLCD(x, val, cap) {
    return `<rect class="lcd" x="${x}" y="10" width="128" height="32" rx="6"/><text class="lcdt" x="${x + 64}" y="32" text-anchor="middle" style="font-size:17px">${val}</text><text x="${x + 64}" y="58" text-anchor="middle" style="font-size:11.5px">${cap}</text>`;
  }

  /* ---------- roadrig: a car with its cruise control set, timed along a straight road 60 km long ---------- */
  // Time = distance ÷ speed: 60 km at v km/h takes 60 ÷ v hours, or 3600 ÷ v minutes, read to a tenth of a minute (set(v)
  // takes any speed from 10 to 150 km/h, to a tenth). The
  // car's speed wanders a little either side of the set speed, as a real cruise control's does, so each reading carries a
  // small fixed error. A made up road and a made up car: modelled, not measured; the car passes the start at full speed.
  const ROAD_ERR = { 20: 0.3, 30: -0.2, 40: 0.2, 50: -0.1, 60: 0, 70: 0.2, 80: -0.2, 90: 0.1, 100: -0.1, 110: 0.1, 120: 0 };
  const roadTime = (v) => Math.round((3600 / v + (ROAD_ERR[v] || 0)) * 10) / 10;
  S.rig('roadrig', (host, cfg, api) => {
    const W = 340, H = 184, L = 34, R = 306, Y = 128, still = S.reducedMotion();
    let v = cfg.v || 60, state = 'ready', p = 0, raf = 0, t0 = 0, D = 1500, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Set the cruise control', fmt: (x) => `${x} km/h`, min: 20, max: 120, step: 10, value: v, minus: 'Slower by 10 km/h', plus: 'Faster by 10 km/h', onChange: (x) => { v = x; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Drive</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A made up car on a straight, empty road, 60 km from the start post to the finish post. The car passes the start already at the set speed, and the stopwatch runs from the start post to the finish post. A real car’s speed wanders a little either side of the set speed, so each time carries a small error. Modelled, not measured.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / D, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      D = 700 + 9 * roadTime(v); t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const T = roadTime(v), done = state === 'done', run = state === 'running', q = done ? 1 : run ? p : 0;
      const clock = done ? T : run ? Math.floor(T * q * 10) / 10 : 0;
      let g = roadLCD(12, `${v} km/h`, 'cruise control') + roadLCD(200, `${clock.toFixed(1)} min`, 'stopwatch');
      g += roadBand(L, R, Y) + roadPost(L, Y, 'start') + roadPost(R, Y, 'finish') + roadDim(L, R, Y + 34, '60 km');
      g += roadCar(f1(L + (R - L) * q), Y + 7, false);
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The car, at ${v} km/h, took ${T.toFixed(1)} minutes to drive the 60 km from the start post to the finish post.` : run ? `The car drives at ${v} km/h. The stopwatch reads ${clock.toFixed(1)} minutes.` : `A car with its cruise control set at ${v} km/h waits before a straight road 60 km long.`);
      read.innerHTML = `<span>Speed</span><b>${v} km/h</b><span>Time for 60 km</span><b>${done ? `${T.toFixed(1)} min` : run ? 'timing' : '?'}</b>`;
      go.textContent = run ? 'Driving' : done ? 'Back to the start' : 'Drive';
      go.disabled = off || run;
      note.textContent = done ? `At ${v} km/h the 60 km took ${T.toFixed(1)} minutes. Record it, or set another speed.` : run ? 'Timing: watch the car.' : 'Set a speed, then drive the 60 km.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: v, y: roadTime(v) } : null),
      at: (x) => ({ x, y: roadTime(x) }),
      set(x) { if (!(x >= 10 && x <= 150)) return null; cancelAnimationFrame(raf); raf = 0; v = Math.round(x * 10) / 10; if (v % 10 === 0 && v >= 20 && v <= 120) st.set(v); state = 'done'; p = 1; draw(); return { x: v, y: roadTime(v) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.roadTime = roadTime;

  /* ---------- returnrig: 10 km out at 20 km/h, back at a chosen speed, and the average speed for the whole trip ---------- */
  // Out: 10 km at 20 km/h takes 30 minutes. Back: 10 km at v km/h takes 600 ÷ v minutes. Average speed for the whole trip
  // = 20 km ÷ total time = 40v ÷ (v + 20) km/h, to a tenth. The speeds are taken as exactly steady, which a real ride never
  // is: a made up trip worked out from the speeds, so it carries no error.
  const retBack = (v) => 600 / v;
  const retAvg = (v) => Math.round(40 * v / (v + 20) * 10) / 10;
  function roadBike(xc, y, back) { // a plain cyclist: two wheels, a frame, a rider, facing the way they go
    let g = `<circle cx="${f1(xc - 11)}" cy="${y - 7}" r="7" style="fill:none;stroke:var(--ink);stroke-width:1.6"/><circle cx="${f1(xc + 11)}" cy="${y - 7}" r="7" style="fill:none;stroke:var(--ink);stroke-width:1.6"/>`;
    g += `<path d="M${f1(xc - 11)} ${y - 7}L${f1(xc - 3)} ${y - 18}L${f1(xc + 8)} ${y - 18}L${f1(xc + 11)} ${y - 7}M${f1(xc - 3)} ${y - 18}L${f1(xc)} ${y - 7}L${f1(xc + 8)} ${y - 18}M${f1(xc + 8)} ${y - 18}L${f1(xc + 7)} ${y - 22}" style="fill:none;stroke:var(--subj);stroke-width:1.8;stroke-linejoin:round"/>`;
    g += `<path d="M${f1(xc - 3)} ${y - 20}L${f1(xc + 2)} ${y - 32}L${f1(xc + 7)} ${y - 22}M${f1(xc - 3)} ${y - 20}L${f1(xc)} ${y - 7}" style="fill:none;stroke:var(--ink);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round"/><circle cx="${f1(xc + 4)}" cy="${y - 37}" r="4" style="fill:var(--ink)"/>`;
    return back ? `<g transform="translate(${f1(2 * xc)} 0) scale(-1 1)">${g}</g>` : g;
  }
  S.rig('returnrig', (host, cfg, api) => {
    const W = 340, H = 184, L = 46, R = 294, Y = 128, still = S.reducedMotion();
    let v = cfg.v || 10, state = 'ready', p = 0, raf = 0, t0 = 0, D = 2000, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Speed on the way back (on the way there, always 20 km/h)', fmt: (x) => `${x} km/h`, min: 5, max: 40, step: 5, value: v, minus: 'Slower back by 5 km/h', plus: 'Faster back by 5 km/h', onChange: (x) => { v = x; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Ride there and back</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A made up ride: 10 km from home to a park at a steady 20 km/h, then straight back by the same path at the speed you choose, with no stop at the park. The stopwatch runs for the whole trip. A real ride speeds up and slows down; here each speed is exactly steady, so the times are worked out, not measured.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / D, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      D = 20 * (30 + retBack(v)); t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const tb = retBack(v), tt = 30 + tb, done = state === 'done', run = state === 'running';
      const tm = done ? tt : run ? tt * p : 0; // minutes into the trip
      const out = tm < 30 && !done, xc = out ? L + (R - L) * tm / 30 : R - (R - L) * Math.min(1, (tm - 30) / tb);
      let g = roadLCD(12, out ? '20 km/h' : `${v} km/h`, out ? 'speed there' : 'speed back') + roadLCD(200, `${(Math.floor(tm * 10) / 10).toFixed(1)} min`, 'stopwatch');
      g += roadBand(L, R, Y) + roadPost(L, Y, 'home') + roadPost(R, Y, 'park') + roadDim(L, R, Y + 34, '10 km');
      g += roadBike(f1(xc), Y + 9, !out && (run || done));
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `The cyclist rode 10 km to the park at 20 km/h and back at ${v} km/h: ${tt.toFixed(1)} minutes in all, an average speed of ${retAvg(v).toFixed(1)} km/h for the whole trip.` : run ? `The cyclist is ${out ? 'on the way to the park at 20 km/h' : `on the way home at ${v} km/h`}. The stopwatch reads ${tm.toFixed(1)} minutes.` : `A cyclist waits at home. The park is 10 km away. The ride there is at 20 km/h and the ride back at ${v} km/h.`);
      const fin = (s) => (done ? s : run ? '…' : '?');
      read.innerHTML = `<span>Time there, at 20 km/h</span><b>${fin('30.0 min')}</b><span>Time back, at ${v} km/h</span><b>${fin(`${tb.toFixed(1)} min`)}</b><span>Total: 20 km in</span><b>${fin(`${tt.toFixed(1)} min`)}</b><span>Average speed for the whole trip</span><b>${fin(`${retAvg(v).toFixed(1)} km/h`)}</b>`;
      go.textContent = run ? 'Riding' : done ? 'Home again: start again' : 'Ride there and back';
      go.disabled = off || run;
      note.textContent = done ? `Back at ${v} km/h, the whole 20 km took ${tt.toFixed(1)} minutes: an average speed of ${retAvg(v).toFixed(1)} km/h. Record it, or choose another speed back.` : run ? 'Riding: watch the stopwatch.' : 'Choose the speed back, then ride.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: v, y: retAvg(v) } : null),
      at: (x) => ({ x, y: retAvg(x) }),
      set(x) { if (!(x >= 1 && x <= 120)) return null; cancelAnimationFrame(raf); raf = 0; v = Math.round(x * 10) / 10; if (v % 5 === 0 && v >= 5 && v <= 40) st.set(v); state = 'done'; p = 1; draw(); return { x: v, y: retAvg(v) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.retAvg = retAvg;
  /* ---------- tankrig: a tank already holding 40 litres, filled from a tap at 12 litres a minute ---------- */
  // Volume = 40 + 12t litres after t minutes, read on the tank's gauge to the nearest litre. A real gauge is read with a
  // small error, so each reading at a whole minute carries a fixed error of up to 1 litre. set(t) takes any time from 0 to
  // 13 minutes, to a tenth (the tank holds 200 litres, full after 13 minutes 20 seconds). A made up tank and tap: modelled, not measured.
  const TANK_ERR = [0, 1, 0, -1, 0, 1, 0, -1, 1, 0, -1];
  const tankV = (t) => Math.round(40 + 12 * t + (Number.isInteger(t) ? TANK_ERR[t] || 0 : 0));
  S.rig('tankrig', (host, cfg, api) => {
    const W = 340, H = 236, TX = 186, TW = 120, TB = 214, TT = 68, CAP = 200;
    let t = cfg.t || 1, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'How long the tap has been running', fmt: (x) => `${x} min`, min: 1, max: 10, step: 1, value: t, minus: 'One minute less', plus: 'One minute more', onChange: (x) => { t = x; draw(); api.changed(); } });
    w.appendChild(el('div', 'rg-small', 'A made up tank that already held some water when the tap was opened. The tap pours at a steady rate, and the stopwatch started when it was opened; the gauge is read from 1 minute on, once the water is pouring evenly. The gauge on the side is marked every 10 litres and read to the nearest litre, so each reading carries a small error. Modelled, not measured.'));
    const Y = (v) => TB - (TB - TT) * v / CAP;
    function draw() {
      const V = tankV(t), y = Y(Math.min(V, CAP));
      let g = roadLCD(12, `${t} min`, 'stopwatch');
      // the tap and its stream
      g += `<path d="M${TX + 30} 22H${TX + 66}V34" style="fill:none;stroke:var(--ink2);stroke-width:7;stroke-linecap:round;stroke-linejoin:round"/><rect x="${TX + 40}" y="12" width="12" height="8" rx="2" style="fill:var(--ink3)"/>`;
      if (t > 0) g += `<rect x="${TX + 63}" y="38" width="6" height="${f1(y - 38)}" style="fill:color-mix(in srgb,var(--physics) 45%,var(--paper))"/>`;
      // the tank, its water and its gauge
      g += `<rect x="${TX}" y="${f1(y)}" width="${TW}" height="${f1(TB - y)}" class="water"/>`;
      g += `<line x1="${TX}" y1="${f1(y)}" x2="${TX + TW}" y2="${f1(y)}" style="stroke:color-mix(in srgb,var(--physics) 70%,var(--ink));stroke-width:1.4"/>`;
      g += `<path d="M${TX} ${TT - 6}V${TB}H${TX + TW}V${TT - 6}" class="glass"/>`;
      for (let v = 0; v <= CAP; v += 10) { const yy = f1(Y(v)), big = v % 50 === 0; g += `<line class="tick" x1="${TX - (big ? 12 : 7)}" y1="${yy}" x2="${TX}" y2="${yy}"/>`; if (v % 50 === 0) g += `<text class="num" x="${TX - 16}" y="${f1(Y(v) + 4)}" text-anchor="end">${v}</text>`; }
      g += `<text x="${TX - 16}" y="${TT - 14}" text-anchor="end" style="font-size:11.5px">litres</text>`;
      g += `<text class="halo key" x="${TX + TW / 2}" y="${f1(Math.min(TB - 8, y + 20))}" text-anchor="middle">${V} L</text>`;
      svg.innerHTML = g;
      svg.setAttribute('aria-label', `A tank with a gauge marked in litres. ${t ? `After the tap has run for ${t} minutes, the gauge reads ${V} litres.` : `Before the tap is opened, the gauge reads ${V} litres.`}`);
      read.innerHTML = `<span>Tap running for</span><b>${t} min</b><span>Water in the tank</span><b>${V} L</b>`;
    }
    draw();
    return {
      read: () => ({ x: t, y: tankV(t) }),
      at: (x) => ({ x, y: tankV(x) }),
      set(x) { if (!(x >= 0 && x <= 13)) return null; t = Math.round(x * 10) / 10; if (Number.isInteger(t) && t >= 1 && t <= 10) st.set(t); draw(); return { x: t, y: tankV(t) }; },
      lock(on) { off = on; st.lock(on); },
    };
  });
  S.tankV = tankV;

  /* ---------- echorig: a clap in front of a tall wall, the time to its echo on a data logger ---------- */
  // The sound goes to the wall and back, 2d metres, at 340 m/s (the usual rounded value in air), so the echo comes
  // 2d ÷ 340 seconds after the clap, read to a thousandth of a second, with a small fixed error for where the logger
  // marks each sound. set(d) takes any distance from 10 to 300 m, to a metre. Modelled, not measured.
  const ECHO_ERR = { 20: 0.002, 40: -0.002, 60: 0.001, 80: 0, 100: -0.003, 120: 0.002, 140: -0.001, 160: 0.003, 180: -0.002, 200: 0 };
  const echoT = (d) => Math.round((2 * d / 340 + (ECHO_ERR[d] || 0)) * 1000) / 1000;
  S.rig('echorig', (host, cfg, api) => {
    const W = 340, H = 190, L = 40, R = 300, G = 160, still = S.reducedMotion();
    let d = cfg.d || 100, state = 'ready', p = 0, raf = 0, t0 = 0, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 ${W} ${H}" role="img"></svg></div>`;
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); w.appendChild(read);
    const st = stepper(w, { label: 'Distance from the wall', fmt: (x) => `${x} m`, min: 20, max: 200, step: 20, value: d, minus: 'Nearer by 20 m', plus: 'Further by 20 m', onChange: (x) => { d = x; reset(); } });
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Clap</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    const note = el('div', 'rg-note'); w.appendChild(note);
    w.appendChild(el('div', 'rg-small', 'A clap in front of a tall wall across an open field. A microphone beside the hands sends both the clap and its echo to a data logger, which shows the time between them to a thousandth of a second. The distance to the wall is measured with a long tape. Modelled, not measured: each time carries a small error, from where the logger marks the start of each sound.'));
    function reset() { cancelAnimationFrame(raf); raf = 0; state = 'ready'; p = 0; draw(); api.changed(); }
    function frame(now) {
      if (!host.isConnected) { raf = 0; return; }
      p = clamp((now - t0) / 1600, 0, 1); draw();
      if (p < 1) raf = requestAnimationFrame(frame); else { raf = 0; state = 'done'; draw(); api.changed(); }
    }
    go.addEventListener('click', () => {
      if (off || state === 'running') return;
      if (state === 'done') { reset(); return; }
      state = 'running'; api.changed();
      if (still) { p = 1; state = 'done'; draw(); api.changed(); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    });
    function draw() {
      const T = echoT(d), done = state === 'done', run = state === 'running', xs = L + 14, xw = xs + 34 + (R - xs - 34) * Math.min(d, 200) / 200; // drawn to scale beyond the first 34 px
      let g = roadLCD(200, done ? `${T.toFixed(3)} s` : run ? `${(Math.floor(T * p * 1000) / 1000).toFixed(3)} s` : '0.000 s', 'data logger');
      g += `<line class="bench" x1="8" y1="${G}" x2="332" y2="${G}"/>`;
      // the wall, as tall as the drawing allows, hatched on its far side
      g += `<rect x="${f1(xw)}" y="70" width="10" height="${G - 70}" style="fill:color-mix(in srgb,var(--ink) 22%,var(--paper));stroke:var(--ink2);stroke-width:1.2"/>`;
      for (let y = 76; y < G; y += 12) g += `<line class="hatch" x1="${f1(xw + 10)}" y1="${y}" x2="${f1(xw + 16)}" y2="${y - 6}"/>`;
      // the person clapping, and the microphone on a stand
      g += `<circle class="head" cx="${L}" cy="${G - 44}" r="6"/><line class="stk" style="stroke-width:3" x1="${L}" y1="${G - 37}" x2="${L}" y2="${G - 16}"/><line class="stk" style="stroke-width:2.6" x1="${L}" y1="${G - 16}" x2="${L - 6}" y2="${G}"/><line class="stk" style="stroke-width:2.6" x1="${L}" y1="${G - 16}" x2="${L + 6}" y2="${G}"/>`;
      g += `<line class="stk" style="stroke-width:2.4" x1="${L}" y1="${G - 32}" x2="${L + 9}" y2="${G - 38}"/><line class="stk" style="stroke-width:2.4" x1="${L}" y1="${G - 30}" x2="${L + 10}" y2="${G - 33}"/>`;
      g += `<line x1="${xs}" y1="${G}" x2="${xs}" y2="${G - 22}" style="stroke:var(--ink3);stroke-width:1.4"/><rect x="${xs - 3}" y="${G - 30}" width="6" height="9" rx="3" style="fill:var(--ink2)"/>`;
      // the sound: a pulse out to the wall, then back
      if (run) {
        const q = p < 0.5 ? p * 2 : 2 - p * 2, x = xs + (xw - xs) * q, back = p >= 0.5;
        g += `<path d="M${f1(x)} ${G - 52}q${back ? -9 : 9} 12 0 24" style="fill:none;stroke:var(--subj);stroke-width:2.2;stroke-linecap:round"/><path d="M${f1(x + (back ? 6 : -6))} ${G - 47}q${back ? -6 : 6} 7 0 14" style="fill:none;stroke:var(--subj);stroke-width:1.4;stroke-linecap:round;opacity:.6"/>`;
      }
      g += roadDim(xs, f1(xw), G + 16, `${d} m`);
      svg.innerHTML = g;
      svg.setAttribute('aria-label', done ? `A clap ${d} metres from a tall wall. The data logger shows the echo ${T.toFixed(3)} seconds after the clap.` : `A person ready to clap ${d} metres from a tall wall, with a microphone and a data logger.`);
      read.innerHTML = `<span>Distance from the wall</span><b>${d} m</b><span>Time from the clap to its echo</span><b>${done ? `${T.toFixed(3)} s` : run ? 'listening' : '?'}</b>`;
      go.textContent = run ? 'Listening' : done ? 'Clap again' : 'Clap';
      go.disabled = off || run;
      note.textContent = done ? `${d} m from the wall, the echo came ${T.toFixed(3)} s after the clap. Record it, or move.` : run ? 'Listening for the echo.' : 'Stand where you choose, then clap.';
    }
    draw();
    return {
      read: () => (state === 'done' ? { x: d, y: echoT(d) } : null),
      at: (x) => ({ x, y: echoT(x) }),
      set(x) { if (!(x >= 10 && x <= 300)) return null; cancelAnimationFrame(raf); raf = 0; d = Math.round(x); if (d % 20 === 0 && d <= 200) st.set(d); state = 'done'; p = 1; draw(); return { x: d, y: echoT(d) }; },
      lock(on) { off = on; st.lock(on); draw(); },
      destroy() { cancelAnimationFrame(raf); },
    };
  });
  S.echoT = echoT;
})();
