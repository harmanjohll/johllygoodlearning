/* =========================================================
   Secondary Studio: samples, the apparatus for the Data investigations
   gaprig        ten surveys of the same size, their results as dots on one
                 scale, and the gap between the highest and the lowest
   wordrig       a page of 1000 words, each word a bar as long as the word,
                 with the words of one length picked out and counted
   tensurveys    ten survey results as a still figure
   pagemap       one of those pages with its words hidden, as a still figure
   lettercurves  the counts for two or three pages on one graph
   The surveys are modelled and the rig says so. The pages are real: the
   lengths below were counted by a script from the texts on Wikisource
   (en.wikisource.org, read on 22 December 2026).
     alice, alice2  Lewis Carroll, Alice's Adventures in Wonderland, the 1866
                    printing, chapter 2: words 1 to 1000 and 1001 to 2000
     origin         Charles Darwin, On the Origin of Species, 1859, chapter 3:
                    words 1 to 1000
     glass          Lewis Carroll, Through the Looking Glass, 1871, chapter 1:
                    words 1 to 1000
     beagle         Charles Darwin, his journal of the voyage of the Beagle,
                    chapter 20 (Keeling Island), the 1860 printing: words
                    1 to 1000
   Letters only are counted: an apostrophe is skipped (don't has 4 letters),
   and a word with a hyphen counts as two words.
   Loads after rigs.js (Studio.rig and the rg- classes).
   Class prefix: sv-. Copy rule: no hyphens or dashes in visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, el = S.el;
  const f = (n) => Math.round(n * 10) / 10;
  const num = (n) => (n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')); // 1600, but 20,000

  S.css('survey', `
.sv-dot{fill:var(--subj);stroke:var(--paper);stroke-width:1}
.sv-true{stroke:var(--ink3);stroke-width:1.4;stroke-dasharray:4 4;fill:none}
.sv-ax{stroke:var(--ink2);stroke-width:1.3;fill:none}
.sv-gap{stroke:var(--ink);stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}
.rg-svg .sv-t{font:400 12px var(--mono);fill:var(--ink2)}
.rg-svg .sv-l{font:500 13px var(--text);fill:var(--ink2)}
.rg-svg .sv-k{font:600 13.5px var(--text);fill:var(--ink)}
.sv-in .sv-dot{animation:sv-drop .28s ease-out both}
@keyframes sv-drop{from{opacity:0;transform:translateY(-26px)}to{opacity:1;transform:none}}
.sv-sheet{fill:color-mix(in srgb,var(--ink) 3%,var(--paper));stroke:var(--line2);stroke-width:1.2}
.sv-bar{fill:color-mix(in srgb,var(--ink) 19%,var(--paper))}
.sv-bar.on{fill:var(--subj)}
.sv-text{margin:0;max-width:46ch;font:400 18px/1.55 var(--math);color:var(--ink2);text-align:left}
.sv-text b{font-weight:600;color:var(--ink);background:color-mix(in srgb,var(--subj) 24%,transparent);border-radius:4px;box-shadow:0 0 0 2px color-mix(in srgb,var(--subj) 24%,transparent)}
.sv-cap{font:500 14px/1.45 var(--text);color:var(--ink2);text-align:center;max-width:48ch}
.sv-g{stroke:var(--line);stroke-width:.8}
.sv-line{fill:none;stroke-width:2;stroke-linejoin:round}
.sv-line.a{stroke:var(--subj)}
.sv-line.b{stroke:var(--ink3);stroke-dasharray:5 4}
.sv-line.c{stroke:var(--ink)}
.sv-m.a{fill:var(--subj);stroke:var(--paper);stroke-width:1.2}
.sv-m.b{fill:var(--paper);stroke:var(--ink3);stroke-width:1.8}
.sv-m.c{fill:var(--ink);stroke:var(--paper);stroke-width:1.2}
.sv-key{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;font:500 14px/1.35 var(--text);color:var(--ink)}
.sv-key span{display:inline-flex;align-items:center;gap:7px}
.sv-key svg{flex:none}
`);

  /* ---------- gaprig: how far apart can ten honest surveys fall? ---------- */
  // Two imagined places where 40% of the pupils walk to school. A computer drew the names by chance, ten surveys of each
  // size, without asking anyone twice, and one draw was kept for each size: one whose gap is typical, close to 160 ÷ √n.
  // (In theory the mean gap of ten surveys is about 3.08 standard deviations, or 151 ÷ √n when the share is 40%.)
  const SIZES = [10, 25, 50, 75, 100, 150, 200, 300, 400];
  const PLACES = {
    town: { name: 'an imagined town', all: 20000, runs: {
      10: [40, 50, 30, 10, 60, 40, 30, 40, 60, 50],
      25: [32, 32, 56, 36, 24, 28, 36, 48, 48, 48],
      50: [40, 48, 44, 44, 40, 34, 42, 34, 26, 44],
      75: [45, 40, 41, 52, 43, 33, 37, 36, 37, 41],
      100: [38, 42, 45, 37, 37, 46, 30, 45, 43, 39],
      150: [41, 37, 47, 39, 45, 39, 38, 41, 43, 34],
      200: [35, 43, 38, 43, 38, 38, 34, 40, 41, 45],
      300: [45, 40, 38, 40, 41, 40, 39, 40, 36, 39],
      400: [38, 43, 40, 39, 42, 41, 38, 43, 35, 39],
    } },
    country: { name: 'an imagined country', all: 2000000, runs: {
      10: [30, 30, 60, 30, 40, 30, 10, 40, 60, 50],
      25: [48, 32, 56, 36, 36, 56, 44, 40, 24, 24],
      50: [48, 26, 40, 32, 44, 36, 38, 42, 48, 40],
      75: [39, 39, 48, 43, 37, 31, 37, 44, 39, 35],
      100: [42, 43, 49, 34, 42, 35, 40, 37, 44, 41],
      150: [39, 42, 43, 41, 38, 34, 46, 33, 42, 43],
      200: [33, 45, 41, 38, 38, 44, 41, 38, 41, 44],
      300: [38, 34, 39, 44, 39, 40, 42, 38, 41, 40],
      400: [39, 39, 40, 40, 38, 41, 44, 41, 45, 37],
    } },
  };
  const SHARE = 40;
  const gapAt = (n) => 160 / Math.sqrt(n);
  /** The ten results for n pupils: the drawn ones for the sizes on the stepper, and the last set squeezed or stretched to the rule for any other size. */
  function resultsAt(place, n) {
    const R = PLACES[place].runs;
    if (R[n]) return R[n];
    const g = gapAt(n), base = R[400], lo = Math.min(...base), hi = Math.max(...base);
    return base.map((v) => { const p = SHARE + ((v - (lo + hi) / 2) / (hi - lo)) * g; return (100 * Math.max(0, Math.min(n, Math.round((p * n) / 100)))) / n; }); // whole pupils only
  }
  const exact = (place, n) => !PLACES[place].runs[n];
  function gapRow(place, n) {
    const v = resultsAt(place, n), lo = Math.min(...v), hi = Math.max(...v), r = exact(place, n) ? f : Math.round;
    return { x: n, lo: r(lo), hi: r(hi), y: r(hi - lo) };
  }
  const DX = (v) => 20 + v * 3;
  /** Dots on a scale from 0 to 100%, each as low as it can sit without covering another. y0: the axis. */
  function dots(vals, y0, step) {
    const put = []; let g = '';
    vals.forEach((v, i) => { let h = 0; while (put.some(([a, b]) => b === h && Math.abs(DX(a) - DX(v)) < 10.4)) h++; put.push([v, h]); g += `<circle class="sv-dot" cx="${f(DX(v))}" cy="${y0 - 8 - h * 11}" r="5"${step ? ` style="animation-delay:${i * step}ms"` : ''}/>`; });
    return g;
  }
  const scale = (y0) => { let g = `<path class="sv-ax" d="M${DX(0)} ${y0}H${DX(100)}"/>`; for (let m = 0; m <= 100; m += 20) g += `<path class="sv-ax" d="M${DX(m)} ${y0}v5"/><text class="sv-t" x="${DX(m)}" y="${y0 + 19}" text-anchor="middle">${m}%</text>`; return g; };
  function bracket(lo, hi, y, label) {
    const a = DX(lo), b = DX(hi), mid = Math.max(60, Math.min(280, (a + b) / 2));
    return `<path class="sv-gap" d="M${f(a)} ${y - 5}v10M${f(b)} ${y - 5}v10M${f(a)} ${y}H${f(b)}"/><text class="sv-k" x="${f(mid)}" y="${y + 20}" text-anchor="middle">${label}</text>`;
  }

  S.rig('gaprig', (host, cfg, api) => {
    const place = cfg.place === 'country' ? 'country' : 'town', P = PLACES[place], still = S.reducedMotion();
    let k = Math.max(0, SIZES.indexOf(cfg.n || 10)), n = SIZES[k], done = false, busy = false, off = false, t = 0;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = '<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 206" role="img"></svg></div>';
    const svg = w.querySelector('svg');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Pupils asked in each survey'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="Ask fewer pupils">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="Ask more pupils">+</button>'); w.appendChild(ctl);
    const row = el('div', 'rg-ctl', '<button class="btn" type="button" data-go>Run ten surveys</button>'); w.appendChild(row);
    const go = row.querySelector('[data-go]');
    w.appendChild(el('div', 'rg-small', `Kept the same: ${P.name} of ${num(P.all)} pupils, the question, and names drawn by chance. Modelled: a computer drew the names, and each set of ten shown has a typical gap.`));
    function draw(anim) {
      const v = done ? resultsAt(place, n) : [], r = done ? gapRow(place, n) : null, all = f(100 * n / P.all * 10) / 10;
      let g = `<text class="sv-k" x="170" y="15" text-anchor="middle">${done || busy ? 'Ten surveys' : 'Nobody asked yet'}, ${num(n)} pupils in each</text>`;
      g += `<path class="sv-true" d="M${DX(SHARE)} 44V142"/><text class="sv-l" x="${DX(SHARE)}" y="37" text-anchor="middle">40% really do walk</text>`;
      g += scale(142);
      g += `<g${anim ? ' class="sv-in"' : ''}>${dots(busy ? resultsAt(place, n) : v, 142, anim ? 110 : 0)}</g>`;
      if (r) g += bracket(Math.min(...v), Math.max(...v), 176, `gap: ${r.y} points`);
      svg.innerHTML = g;
      svg.setAttribute('aria-label', r ? `Ten surveys of ${num(n)} pupils each. The percentages who walk to school, in order, are ${[...v].sort((a, b) => a - b).map((x) => f(x)).join(', ')}. The gap from lowest to highest is ${r.y} percentage points.` : `A scale from 0 to 100 per cent, with no results on it yet.`);
      read.innerHTML = `<span>Lowest result</span><b>${r ? `${r.lo}%` : '…'}</b><span>Highest result</span><b>${r ? `${r.hi}%` : '…'}</b><span>Gap between them</span><b>${r ? r.y : '…'}</b><span>Share of all pupils in one survey</span><b>${shareOf(n, P.all)}</b>`;
      ctl.querySelector('.val').textContent = num(n);
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || busy || k <= 0; up.disabled = off || busy || k >= SIZES.length - 1;
      go.disabled = off || busy || done;
    }
    const finish = () => { busy = false; done = true; draw(); api.changed(); };
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off || busy) return; const j = k + +b.dataset.d; if (j < 0 || j >= SIZES.length) return; k = j; n = SIZES[k]; done = false; draw(); api.changed(); });
    go.addEventListener('click', () => { if (off || busy || done) return; if (still) { finish(); return; } busy = true; draw(true); api.changed(); t = setTimeout(finish, 1400); });
    draw();
    return {
      read: () => (done ? gapRow(place, n) : null),
      at: (v) => gapRow(place, v),
      set(v) { if (!(v >= 2 && v <= P.all)) return null; clearTimeout(t); n = v; busy = false; done = true; draw(); return gapRow(place, v); },
      lock(on) { off = on; draw(); },
      destroy() { clearTimeout(t); },
    };
  });
  /** What share of everyone one survey asks: 2%, 0.05%, 0.0005%. */
  function shareOf(n, all) { const p = (100 * n) / all; return `${p >= 1 ? f(p) : +p.toPrecision(2)}%`; }

  /* ten results as a still figure: { vals: [...], n, gap: true to show the gap } */
  S.widget('tensurveys', (host, cfg) => {
    const v = cfg.vals, H = cfg.gap ? 178 : 142;
    let g = `<text class="sv-k" x="170" y="15" text-anchor="middle">${cfg.title || `Ten surveys, ${num(cfg.n)} pupils in each`}</text>${scale(116)}${dots(v, 116)}`;
    if (cfg.gap) g += bracket(Math.min(...v), Math.max(...v), 150, `gap: ${Math.max(...v) - Math.min(...v)} points`);
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${H}" role="img" aria-label="Survey results on a scale from 0 to 100 per cent: ${[...v].sort((a, b) => a - b).join(', ')}.">${g}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* ---------- wordrig: how many words of each length are on the page? ---------- */
  const B36 = '0123456789abcdefghijklmnop';
  const PAGES = {
    alice: { name: "Alice", by: 'Lewis Carroll', book: 'Alice’s Adventures in Wonderland', year: 1865, ch: 2, opens: "“Curiouser and curiouser!” cried Alice (she was so much surprised, that for the moment she quite forgot how to speak good English)",
      w: '93955332494336356325473273437944343434364234462263254472332246416343245393335241524152154333276533463433331424247527444331422323344134255933428273356244223737335447824343333a44244827424634673423424333644444332442366337323644523242352542342474364333237348443343523535227284515443354342226243446143334233487255531543535464384434514351692423833753423436233569a741425362343153235248521559272242373724326234375429433523423324364433521355236336797353633338443824225254233363234343347733434274435a223396424251623472353253134413247165138716932233434823235212535633584338344423432723235447332424233343344244834622823324142531435263323541467433213243823233214336142432345426345328345522415532624473e567439623725352372434253527144473533333436337352332234673526233576373353343424422343697374343623425653a2524367353866246742453335544533464552342142553315422342446534422424432424725234224522253444422357554364254154423332144245342145463422334444284324554165251244535541224525354234436423533923433323237653653373314' },
    alice2: { name: "Alice, the next 1000 words", by: 'Lewis Carroll', book: 'Alice’s Adventures in Wonderland', year: 1865, ch: 2, opens: "",
      w: '44371427553323423527722354262355333534433529734534352433333733727424247494a4316645144a23663442475293333633343542364343643453366335235526363544734531532524653173334222345534732766332234245354343376433324413242734275342374234334237a483222375341627823348723446641327636417773443433234255334433444141552445234562433315283231725722354421552247a25234435995234163333462434232537242162c343a353333344342341543724752223337525245a223233444165462342346242623515234333244124528541557442353282153354415633a6423857152152151515356236d3623244323643247726a7751731654447393433927532456343838235523265335823664354164323536263446213465576433434781563544344535216a553442342473452184425523314154333515441524235433324145554242723465234334726234734373433241445253441733842134655534435393433472426824453342463265353394233234221542417366545366432434514645215526372c333342243533625427524146343516424316647344244554345643543432333363352614842432721634324326351762425334324552194263825335384432422523651923422423665254244532445424' },
    origin: { name: "Origin of Species", by: 'Charles Darwin', book: 'On the Origin of Species', year: 1859, ch: 3, opens: "Before entering on the subject of this chapter, I must make a few preliminary remarks, to show how the struggle for existence bears on Natural Selection.",
      w: '6823724714413b72433839527923442347477621526524ab6123544344822a3271928526723729443833257852763824239234692833492ab32434696923a33452362d3752634359b23423c274323a243238752754923592b4723a3934164723885623521928214239236557352364526238625239ba3254237552325322495146976a94438752459644534423923473256275a43686356445442372345535722545323476a4383452483439763485a222236a22a23723a79257632864423c24a34929239394444166293234b23753c4315637146492546926292342792524382452924443293975733576233473c2636a5232342637922593215b536322c824672352632523243721646383922644752722482476352835473f543763726b26262337474463741742a936235d9726425253523983424925145224a244a243622a92341294357264542c69a39425425d263426648253e242233226435534752642725334aa42263759254259392536242236424464323d22322372494167413348392153c59a23527395249343423a3727736721426325428445553434315234216242834737648262422923815588185252274352832454284362343555763639292353135533421375242845532342594234424833378a758234634524284452392c2539725323e242845576252552634b3564' },
    glass: { name: "the unknown page", by: 'Lewis Carroll', book: 'Through the Looking Glass', year: 1871, ch: 1, opens: "One thing was certain, that the white kitten had had nothing to do with it",
      w: '353743563372242233575833563463462333334722437264b2334274334238335639534534345423343334435336343435392343432143342423565355536242574233533433563484723932553762216235847273463634615425434275346242334722344233465352364363353743675334236236665558236362164242a423286552463673553435357d23333822515235634394433563633743357234533532442337334923639275348234a253823733347333368342225242422523442625554472442236424536342371383472633732562654232432624325354542333726455325523753744233254432182534644353535223752341325554224244b754133383345134673637334343448236b744332338349234272362524334663385553744473344251535433a4363833444345453744424445227483443473663368423442133436246343474332343573336537532375157556535348332433426234b3947435232b34274274364542233214162426174334232374a322571644393416422757244184442362744342343473b534342642243373634716234535364264263426424344155372422584365534442236545a325355834525465583427243531224234243546236436375533453452426297424743374223a23414536423145536154322543456449452654473' },
    beagle: { name: "the second page", by: 'Charles Darwin', book: 'The Voyage of the Beagle', year: 1839, ch: 20, opens: "We arrived in view of the Keeling or Cocos Islands, situated in the Indian Ocean, and about six hundred miles distant from the coast of Sumatra.",
      w: '527242372578236535375743527423236726259725233b5264434323723825278432343723b24522352822754532419974346b1625653986244177a74336757238474784336353a543425334142363564344352524373675524443a725353633921527393223275893245643a2645c543884525374416d6334a3632899333349a235335a235724434753433334a5352939543744626723534345364368722353741444292643524342446a346423662a2374236266238274522775734239628353473663678823a23b737535523672374254249218323455497752522357621424584347623524345262362472354235352155435718843532236526563755347591425296352342413752523645215a53945546734a323551554254625382343943655244342882792524153543723d755718a2423767524743625353455357a46847434152a5461625551434162377257543479188353423565273545374235532552145434378234277479634873536262b7382d522a58176375536779146362463542532533263351452362184234354355753343622351a4524323612372354354645a55387237782532344472456535bb444b42352332a44373539216339977242367862963552244782772725239221173766257237535654452446255364734446223423842375444536627339273532' },
  };
  const lens = {}; // each page as an array of word lengths, unpacked once
  const lensOf = (id) => lens[id] || (lens[id] = [...PAGES[id].w].map((c) => B36.indexOf(c)));
  const counted = {};
  const countsOf = (id) => counted[id] || (counted[id] = lensOf(id).reduce((a, n) => { a[n] = (a[n] || 0) + 1; return a; }, []));
  const wordsOf = (id, n) => countsOf(id)[n] || 0;
  /** Words of n letters or more. */
  const longer = (id, n) => countsOf(id).reduce((a, c, k) => a + (k >= n ? c : 0), 0);
  /** The joined line through a page's counts, for any x between two lengths. */
  function curveAt(id, x) { const a = Math.floor(x), t = x - a; return wordsOf(id, a) * (1 - t) + (t > 1e-9 ? wordsOf(id, a + 1) * t : 0); }

  const letters = (w) => w.replace(/[^A-Za-zÀ-ÿ]/g, '').length;
  /** The opening words, with those of n letters picked out. */
  const opening = (id, n) => S.esc(PAGES[id].opens).replace(/&#39;/g, '’').split(/(\s+)/).map((t) => { const m = t.match(/^([^A-Za-zÀ-ÿ]*)([A-Za-zÀ-ÿ’]+)(.*)$/); return m && letters(m[2]) === n ? `${m[1]}<b>${m[2]}</b>${m[3]}` : t; }).join('');
  /** The page from far off: every word a bar as long as the word. */
  function sheet(id, on) {
    const U = 1.12, GAP = 2, X0 = 14, X1 = 326, LH = 7.2; let x = X0, y = 13, a = '', b = '';
    lensOf(id).forEach((n) => { const wd = n * U; if (x + wd > X1) { x = X0; y += LH; } const d = `M${f(x)} ${f(y)}h${f(wd)}v4h${f(-wd)}z`; if (n === on) b += d; else a += d; x += wd + GAP; });
    const H = Math.ceil(y + 16);
    return { H, svg: `<rect class="sv-sheet" x="4" y="4" width="332" height="${H - 8}" rx="3"/><path class="sv-bar" d="${a}"/><path class="sv-bar on" d="${b}"/>` };
  }

  S.rig('wordrig', (host, cfg, api) => {
    const id = PAGES[cfg.page] ? cfg.page : 'alice', P = PAGES[id], MAX = 13;
    let n = cfg.n || 1, off = false;
    const w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="sv-cap">${P.by}, <i>${P.book}</i>, ${P.year}</div><p class="sv-text"></p><div class="rg-stage"><svg class="rg-svg" role="img"></svg></div>`;
    const svg = w.querySelector('svg'), txt = w.querySelector('.sv-text');
    const read = el('div', 'rg-read'); read.setAttribute('aria-live', 'polite'); w.appendChild(read);
    w.appendChild(el('div', 'rg-small', 'Letters in the word'));
    const ctl = el('div', 'rg-ctl', '<button class="nw-step" type="button" data-d="-1" aria-label="One letter fewer">−</button><span class="val" aria-live="polite"></span><button class="nw-step" type="button" data-d="1" aria-label="One letter more">+</button>'); w.appendChild(ctl);
    w.appendChild(el('div', 'rg-small', `The first 1000 words of chapter ${P.ch}, each drawn as a bar as long as the word. The words are real, and counted from the book.`));
    function draw() {
      const s = sheet(id, n), c = wordsOf(id, n);
      svg.setAttribute('viewBox', `0 0 340 ${s.H}`); svg.innerHTML = s.svg;
      svg.setAttribute('aria-label', `A page of 1000 words, each a bar. ${c} of them have ${n} ${n === 1 ? 'letter' : 'letters'} and are picked out.`);
      txt.innerHTML = `${opening(id, n)}\u00a0…`;
      read.innerHTML = `<span>Words of ${n} ${n === 1 ? 'letter' : 'letters'}, out of 1000</span><b>${c}</b>`;
      ctl.querySelector('.val').textContent = n;
      const [dn, up] = ctl.querySelectorAll('.nw-step'); dn.disabled = off || n <= 1; up.disabled = off || n >= MAX;
    }
    ctl.addEventListener('click', (ev) => { const b = ev.target.closest('[data-d]'); if (!b || off) return; const v = n + +b.dataset.d; if (v < 1 || v > MAX) return; n = v; draw(); api.changed(); });
    draw();
    const row = (v) => ({ x: v, y: wordsOf(id, v) });
    return { read: () => row(n), at: row, set(v) { if (!Number.isInteger(v) || v < 1 || v > MAX) return null; n = v; draw(); return row(v); }, lock(on) { off = on; draw(); }, destroy() {} };
  });

  /* a page with its words hidden: only the bars are left */
  S.widget('pagemap', (host, cfg) => {
    const s = sheet(cfg.page, cfg.n || 0), w = el('div', 'rg'); host.appendChild(w);
    w.innerHTML = `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${s.H}" role="img" aria-label="A page of 1000 words with the words hidden. Each word is a bar as long as the word.">${s.svg}</svg></div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* two or three pages on one graph: { pages: [ids], names: [...], sheet: true to show the last page above, its words hidden } */
  S.widget('lettercurves', (host, cfg) => {
    const L = 40, R = 332, T = 24, B = 206, YM = 300, X = (v) => L + ((v - 0) / 13.4) * (R - L), Y = (v) => B - (v / YM) * (B - T), CL = ['a', 'b', 'c'];
    const mk = (c, x, y) => (c === 'c' ? `<rect class="sv-m c" x="${f(x - 4)}" y="${f(y - 4)}" width="8" height="8"/>` : `<circle class="sv-m ${c}" cx="${f(x)}" cy="${f(y)}" r="${c === 'a' ? 4.4 : 3.8}"/>`);
    let g = '';
    for (let v = 0; v <= YM; v += 50) g += `<path class="sv-g" d="M${L} ${f(Y(v))}H${R}"/>${v % 100 ? '' : `<text class="sv-t" x="${L - 6}" y="${f(Y(v) + 4)}" text-anchor="end">${v}</text>`}`;
    for (let v = 1; v <= 13; v++) g += `<path class="sv-ax" d="M${f(X(v))} ${B}v4"/><text class="sv-t" x="${f(X(v))}" y="${B + 17}" text-anchor="middle">${v}</text>`;
    g += `<path class="sv-ax" d="M${L} ${T - 6}V${B}H${R}"/><text class="sv-l" x="6" y="13">words in every 1000</text><text class="sv-l" x="${(L + R) / 2}" y="${B + 35}" text-anchor="middle">letters in the word</text>`;
    cfg.pages.forEach((id, i) => { g += `<path class="sv-line ${CL[i]}" d="M${[...Array(13)].map((_, k) => `${f(X(k + 1))} ${f(Y(wordsOf(id, k + 1)))}`).join('L')}"/>`; });
    cfg.pages.forEach((id, i) => { for (let v = 1; v <= 13; v++) g += mk(CL[i], X(v), Y(wordsOf(id, v))); });
    const names = cfg.names || cfg.pages.map((id) => PAGES[id].name);
    const key = names.map((n, i) => `<span><svg width="30" height="14" viewBox="0 0 30 14" aria-hidden="true"><path class="sv-line ${CL[i]}" d="M1 7H29"/>${mk(CL[i], 15, 7)}</svg>${n}</span>`).join('');
    const w = el('div', 'rg'); host.appendChild(w);
    const last = cfg.sheet ? sheet(cfg.pages[cfg.pages.length - 1], 0) : null; // the page itself, its words hidden, above the graph
    w.innerHTML = `${last ? `<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 ${last.H}" role="img" aria-label="The page with its words hidden. Each word is a bar as long as the word.">${last.svg}</svg></div>` : ''}<div class="rg-stage"><svg class="rg-svg" viewBox="0 0 340 246" role="img" aria-label="${S.esc(cfg.pages.map((id, i) => `${names[i]}: ${[...Array(13)].map((_, k) => wordsOf(id, k + 1)).join(', ')} words of 1 to 13 letters in every 1000.`).join(' '))}">${g}</svg></div><div class="sv-key">${key}</div>`;
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  S.survey = { SIZES, PLACES, gapAt, gapRow, resultsAt, PAGES, wordsOf, longer, curveAt, lensOf };
})();
