/* =========================================================
   Secondary Studio: Geography, Topic 1.2, Rainforests and mangroves
   Scope: MOE Lower Secondary Geography syllabus (G2/G3, 2021),
   Thematic Question 1, Topic 1.2, Tropical Rainforests and
   Mangroves, taught in Sec 1.
   This file holds the first three lessons:
   1 Two forests (GQ1, characteristics): evergreen, diversity of plant
     species, and structure: the emergent, canopy and undergrowth
     layers of a rainforest, and the horizontal zonation of a
     mangrove. The syllabus asks students to "respect the worth of
     tropical rainforests and mangroves to humans", so the lesson
     reads two real writers on the same kind of shore and ends with a
     voice from it.
   2 Where they grow (GQ1, distribution; GQ2, conditions): latitude
     and longitude, the Equator and the tropics; high annual rainfall
     and high mean annual temperature, read from climographs; warm
     waters, a sheltered environment, sediments and salinity.
   3 Built for the place (GQ2, adaptations): broad, waxy, drip tip
     leaves and buttress roots; salt secreting leaves; pencil, cone,
     prop and knee bend roots; salt excluding roots; and the two
     forests compared.
   Still to come: what the forests do for the environment and for
   people, deforestation, and managing the forests (GQ3 and GQ4).
   Flagged:
   - The syllabus gives high annual rainfall as a condition. The
     lesson adds that the rain falls all year, with little or no dry
     season, because the yearly total alone would let Mumbai pass.
     This is from the Wikipedia article below (all months at least
     about 60 mm in a true rainforest climate). Manaus and Kisangani
     each have one or two months a little under that.
   - Heights of the layers and the shares of light are typical values
     from the same article; the light within the canopy is drawn as a
     smooth curve and is illustrative. The article names four layers;
     the syllabus names three, so the forest floor is taught as the
     foot of the undergrowth.
   - Zonation varies from shore to shore. Avicennia and Sonneratia at
     the seaward edge and Bruguiera farther inland are well supported;
     the place of Rhizophora differs between accounts. The screens say
     that zones overlap on a real shore.
   - The names of the trees, the coast with four spots, the two dams
     and Place X are for teaching; the coast and Place X are imagined,
     and the screens say so. The map of forests is drawn roughly.
   - That a leaf which dries quickly is harder for mould and moss to
     grow on is common textbook teaching, not taken from the sources
     below.
   - The voices on the shore are imagined models and are labelled so.
     The two source cards are real.
   Sources, all read 22 December 2026:
   - Wikipedia: Tropical rainforest; Evergreen; Mangrove; Avicennia;
     Sonneratia; Bruguiera; Rhizophora; Aerial root; Buttress root;
     Glossary of botanical terms (drip tip); Mangrove tree
     distribution; Bukit Timah Nature Reserve.
   - Climate means: Wikipedia weather boxes for Singapore, Manaus,
     Cairo and London Heathrow (1991 to 2020), Kisangani, and Mumbai
     (Santacruz).
   - Ang Seow Leng, Mangroves: A Tale of Survival, BiblioAsia, Apr to
     Jun 2017 (Hornaday 1878; Wells 1951; 75 sq km then, 7.35 now;
     Pulau Semakau).
   - Chia Jie Lin, Deforestation in 19th century Singapore,
     BiblioAsia, Apr to Jun 2021 (90 per cent of primary forest lost
     by the turn of the century).
   - Land outline: Natural Earth, public domain.
   Copy rule: no hyphens or dashes in visible text. Uses NBSP before
   units. "Secrete" and "exclude" are the syllabus's words for salt.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const CK = S.clipKit;
  const clip = (name, def) => { if (S.clip) S.clip(name, def); };
  const F = () => window.Studio.forest;
  const term = (t) => `<b>${t}</b>`;
  const fx = (n) => Math.round(n * 10) / 10;
  const TAG = 'Drawn in the studio from the facts in this lesson’s sources. It shows no one real forest.';

  /* ---------- sources ---------- */
  const HORNADAY = {
    type: 'source', short: 'A traveller, 1878', kind: 'Travel account', when: '1878',
    title: 'The road into the town',
    origin: 'William Hornaday, a zoologist from America, came to Singapore in 1878 to collect animals for a Professor Ward of Rochester, New York.',
    quote: 'For the first stage out from New Harbour, the road is built through a muddy and dismal mangrove swamp.',
    text: '<span class="small">New Harbour: the harbour now called Keppel Harbour. dismal: gloomy and dull.</span>',
    cite: 'William Hornaday, 1878, quoted in Ang Seow Leng, Mangroves: A Tale of Survival, BiblioAsia, April to June 2017.',
    lens: {
      origin: 'Written by an American visitor, about the road out from the harbour.',
      nature: 'A traveller’s account of what he saw and felt.',
      purpose: 'To describe Singapore to readers who had never seen it.',
      content: 'He calls the swamp muddy and dismal. He says nothing of what lived in it, or of who used it.',
    },
  };
  const WELLS = {
    type: 'source', short: 'A reporter, 1951', kind: 'Newspaper article', when: '1951',
    title: 'The bakau settlers of Jurong',
    origin: 'Marian Wells wrote this for The Singapore Free Press on 20 January 1951, after visiting families in Jurong who cut bakau, a mangrove tree, for firewood.',
    quote: ['Apart from the felling of trees the men are engaged in some fishing and crab catching.', 'Children find sport in racing along raised mudbanks and plank bridges which are their only pathways in a land of mud and sludge.'],
    cite: 'Marian Wells, In the forests of Singapore island, The Singapore Free Press, 20 January 1951, page 7, quoted in BiblioAsia, April to June 2017.',
    lens: {
      origin: 'Written by a newspaper reporter who visited the families where they lived.',
      nature: 'A newspaper article.',
      purpose: 'To show readers in town a way of life close by that few of them had seen.',
      content: 'The mangrove gave these families wood to sell, fish and crabs, and a place to play. She also calls it a land of mud and sludge.',
    },
  };

  /* ---------- clips ---------- */
  const pad = (g) => `<rect class="sky" width="340" height="236"/><g transform="translate(0 10)">${g}</g>`;
  const pill = (x, y, s, op) => (op > 0.02 ? `<g opacity="${fx(op * 10) / 10}">${CK.text(x, y, s, 'lab')}</g>` : '');
  clip('gf-glance', {
    title: 'Two forests of the tropics', h: 236, tag: TAG,
    scenes: [
      { d: 7, cap: 'Near the Equator it is hot all year, and rain falls in every month. The forest that grows here is green all year too. It is a tropical rainforest.',
        draw: (p, K, t) => F().rainforest({ bare: true, t }) + K.cloud(K.lerp(-30, 210, K.ease(p)), 24, 1.1, true) + K.rain(K.lerp(-50, 180, K.ease(p)), K.lerp(0, 240, K.ease(p)), 34, 210, t, 9, 0.9) },
      { d: 8.5, cap: 'It grows in layers. Below, in the shade, is the undergrowth. Above it the crowns of the canopy meet like a roof. A few giants, the emergent trees, stand higher still.',
        draw: (p, K, t) => { const k = p < 0.32 ? 1 : p < 0.64 ? 2 : 3, ids = ['under', 'canopy', 'emergent']; return F().rainforest({ t, hi: ids[k - 1], labels: ids.slice(0, k) }); } },
      { d: 8, cap: 'Where this hot, wet land meets a sheltered sea, another forest stands in the mud. Twice a day the tide rises around its trees. It is a mangrove.',
        draw: (p, K, t) => pad(F().shoreline({ level: K.lerp(F().LOW, F().HIGH, K.ease(K.seg(p, 0.2, 0.9))), t })) },
      { d: 7, cap: 'Its trees change as you walk from the sea to dry land. This is zonation: a coastal, a middle and an inland zone.',
        draw: (p, K, t) => { const z = ['coast', 'middle', 'inland'][Math.min(2, Math.floor(p * 3))]; return pad(F().shoreline({ level: F().LOW, lines: true, names: true, hi: z, t }) + K.person(K.lerp(50, 290, K.ease(p)), F().mud(K.lerp(50, 290, K.ease(p))), 0.7, { step: t * 5 })); } },
      { d: 8.5, cap: 'Each forest is built for its place. Rainforest leaves shed the rain from a pointed tip. Mangrove roots stand up in the air, because there is almost no oxygen in the mud.',
        draw: (p, K, t) => `<rect class="sky" width="340" height="236"/>` + F().leafBig('drip', 84, 104, 62, { t }) + K.text(84, 194, 'a drip tip leaf', 'lab')
          + F().mtree('pencil', 254, () => 164, 1.35) + `<path class="rf-mud" d="M172 164H338V204H172Z"/>` + K.text(254, 190, 'pencil roots', 'lab') },
      { d: 8.5, cap: 'Both are homes to a great many living things. They store carbon, give out oxygen, and hold the soil and the shore in place.',
        draw: (p, K, t) => pad(F().shoreline({ level: F().HIGH, t }) + K.fish(K.lerp(20, 108, K.ease(p)), 170, 0.7) + K.fish(K.lerp(-14, 78, K.ease(p)), 180, 0.6) + K.bird(K.lerp(330, 236, K.ease(K.seg(p, 0, 0.5))), 62 + 4 * Math.sin(t * 2), 0.8, -1)
          + pill(66, 40, 'a home', K.seg(p, 0.1, 0.2)) + pill(166, 26, 'carbon stored', K.seg(p, 0.3, 0.4)) + pill(270, 40, 'oxygen given out', K.seg(p, 0.5, 0.6)) + pill(150, 216, 'the shore held in place', K.seg(p, 0.7, 0.8))) },
      { d: 7.5, cap: 'People have long lived from them. In Jurong in 1951, families still cut mangrove wood for fuel, fished, and caught crabs.',
        draw: (p, K, t) => pad(F().shoreline({ level: F().LOW, t, trees: { coast: ['pencil'], middle: [], inland: ['knee'] } }) + K.hut(168, F().mud(168) + 2, 1) + K.person(204, F().mud(204), 0.8, { step: t * 3 }) + K.person(222, F().mud(222), 0.55, { step: t * 6 }) + K.boat(K.lerp(-34, 12, K.ease(p)), 192, 0.7, 1, { crew: 1 })) },
      { d: 8.5, cap: 'People have also cleared them, for timber, farms and towns. By about 1900 some 90 per cent of Singapore’s first forest had gone.',
        draw: (p, K, t) => {
          const G = 214, T = [[40, 120, 26, 15, 0], [84, 150, 28, 17, 1], [128, 118, 26, 15, 2], [172, 134, 28, 16, 3], [214, 116, 25, 15, 4], [256, 128, 27, 16, 5], [306, 156, 30, 18, 6]];
          let g = '<rect class="sky" width="340" height="236"/>' + K.sun(26, 24, 9, t);
          T.forEach(([x, h, rx, ry, i]) => {
            const u = i === 6 ? 0 : K.ease(K.seg(p, 0.12 + i * 0.09, 0.26 + i * 0.09)), a = 82 * u;
            if (u > 0.02) g += `<rect class="rf-trunk" x="${x - 3}" y="${G - 9}" width="6" height="9"/>`;
            if (u < 1) g += `<g transform="rotate(${fx(a)} ${x} ${G})" opacity="${fx((1 - K.seg(u, 0.7, 1)) * 10) / 10}">${F().rtree(x, G, h, rx, ry, { w: 5, cls: i % 2 ? 'b' : '', seed: i })}</g>`;
          });
          g += `<path class="rf-soil" d="M-2 ${G}H342V238H-2Z"/>`;
          const v = K.seg(p, 0.78, 0.95);
          if (v > 0.02) g += `<g opacity="${fx(v * 10) / 10}">${[16, 62, 106, 150, 193, 235].map((x) => K.shrub(x, G, 0.62)).join('')}</g>`;
          return g;
        } },
      { d: 8.5, cap: 'Some is now protected, and some is planted again. Bukit Timah became a forest reserve in 1883. At Pulau Semakau, 400,000 mangrove seedlings were planted.',
        draw: (p, K, t) => {
          const u = K.seg(p, 0.15, 0.95);
          let g = F().shoreline({ level: F().LOW, t, trees: {} });
          for (let i = 0; i < 9; i++) { const x = 70 + i * 26, y = F().mud(x), s = K.ease(K.seg(u, i * 0.07, 0.35 + i * 0.07)); if (s > 0.03) g += `<path class="ink" d="M${x} ${fx(y)}V${fx(y - 20 * s)}" style="stroke-width:1.8"/>` + F().leafy(x - 4 * s, y - 20 * s, 6 * s, 4 * s, '', 7, i) + F().leafy(x + 4 * s, y - 23 * s, 6 * s, 4 * s, 'b', 7, i + 3); }
          return pad(g + K.person(K.lerp(58, 292, u), F().mud(K.lerp(58, 292, u)), 0.78, { step: t * 4 }));
        } },
    ],
  });

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  clip('gf-year', {
    title: 'A year in two forests', h: 236, tag: 'Drawn in the studio. The English wood is a general one of broad leaved trees.',
    scenes: [
      { d: 9, cap: 'A wood of oak trees in England. New leaves open in spring. In autumn they turn brown and fall, all within some weeks. In winter the branches are bare.', hold: 0.97,
        draw: (p, K, t) => {
          const m = 2 + p * 11, G = 206;           // March to the end of January
          const grow = K.seg(m, 3, 5), fall = K.seg(m, 9, 11), brown = K.seg(m, 8, 9.4);
          let g = '<rect class="sky" width="340" height="236"/>';
          [[60, 1], [170, 1.15], [280, 0.95]].forEach(([x, s], i) => {
            g += `<path class="ink" d="M${x} ${G}V${fx(G - 62 * s)}M${x} ${fx(G - 48 * s)}L${fx(x - 34 * s)} ${fx(G - 96 * s)}M${x} ${fx(G - 58 * s)}L${fx(x + 32 * s)} ${fx(G - 104 * s)}M${x} ${fx(G - 62 * s)}L${fx(x - 6 * s)} ${fx(G - 122 * s)}M${fx(x - 18 * s)} ${fx(G - 73 * s)}L${fx(x - 40 * s)} ${fx(G - 78 * s)}M${fx(x + 17 * s)} ${fx(G - 82 * s)}L${fx(x + 42 * s)} ${fx(G - 86 * s)}" style="stroke-width:3.4;stroke-linecap:round"/>`;
            const op = K.c01(grow * (1 - fall));
            if (op > 0.02) g += `<g opacity="${fx(op * 10) / 10}">${brown > 0.4 ? F().leafy(x, G - 96 * s, 52 * s, 38 * s, '', 11, i).replace('class="rf-leaf "', 'class="rf-leaf" style="fill:color-mix(in srgb,#B4703A 52%,var(--paper))"') : F().leafy(x, G - 96 * s, 52 * s, 38 * s, 'b', 11, i)}</g>`;
          });
          if (fall > 0.02 && fall < 1) for (let i = 0; i < 14; i++) { const ph = (t * 0.32 + i * 0.29) % 1; g += `<ellipse cx="${fx(20 + i * 23 + 6 * Math.sin(t * 2 + i))}" cy="${fx(110 + ph * 94)}" rx="3" ry="1.7" style="fill:#B4703A"/>`; }
          return g + `<path class="rf-soil" d="M-2 ${G}H342V238H-2Z"/>` + K.text(170, 24, MONTHS[Math.floor(m) % 12], 'big');
        } },
      { d: 9, cap: 'A rainforest in Singapore, through the same months. Each tree drops old leaves a few at a time, and grows new ones as they go. The roof of leaves never opens.', hold: 0.97,
        draw: (p, K, t) => {
          const m = 2 + p * 11;
          let g = F().rainforest({ bare: true, t });
          for (let i = 0; i < 7; i++) { const ph = (t * 0.2 + i * 0.37) % 1; g += `<ellipse cx="${fx(26 + i * 48 + 5 * Math.sin(t * 2 + i))}" cy="${fx(118 + ph * 92)}" rx="2.8" ry="1.6" style="fill:#B4703A"/>`; }
          return g + K.text(180, 24, MONTHS[Math.floor(m) % 12], 'big');
        } },
    ],
  });

  // Mud from a river: a section from the river mouth out into the bay. The bank grows by u.
  const bank = (u) => `M-2 128L70 132Q${fx(120 + 50 * u)} ${fx(142 - 10 * u)} ${fx(160 + 70 * u)} 172L342 186V238H-2Z`;
  clip('gf-settle', {
    title: 'Where mud settles', h: 236, tag: 'An imagined river mouth, drawn in the studio.',
    scenes: [
      { d: 8.5, cap: 'A river carries fine mud down from the land. In a sheltered bay the water slows down. The mud sinks, and a bank of it builds up. Mud and sand carried by water are called <b>sediments</b>.',
        draw: (p, K, t) => {
          const u = K.ease(p);
          let g = '<rect class="sky" width="340" height="236"/><path class="rf-water" d="M-2 112H342V238H-2Z"/>';
          for (let i = 0; i < 26; i++) { const ph = (t * 0.09 + i * 0.385) % 1, x = ph * 250, y = 118 + (i % 5) * 2 + Math.pow(ph, 2.2) * 52; g += `<circle cx="${fx(x)}" cy="${fx(y)}" r="1.8" style="fill:color-mix(in srgb,#8B6B47 65%,var(--ink))" opacity="${fx((1 - K.seg(ph, 0.85, 1)) * 10) / 10}"/>`; }
          g += `<path class="rf-mud" d="${bank(u)}"/>`;
          return g + '<path class="ink" d="M20 100H84M76 95L84 100L76 105" style="stroke-width:1.8;fill:none"/>' + K.text(52, 90, 'river', 'lab') + K.text(254, 98, 'quiet bay', 'lab') + K.text(80, 206, 'mud', 'lab2');
        } },
      { d: 7.5, cap: 'Now a mangrove can start. A seedling drops from its parent tree, floats, and is left on the mud by the tide. In quiet water it stays put and takes root.',
        draw: (p, K, t) => {
          const u = K.ease(K.seg(p, 0, 0.45)), v = K.ease(K.seg(p, 0.55, 1)), x = K.lerp(66, 152, u), y = p < 0.45 ? 112 : K.lerp(112, 139, K.ease(K.seg(p, 0.45, 0.56)));
          let g = '<rect class="sky" width="340" height="236"/>' + F().mtree('prop', 42, () => 131, 1) + `<path class="rf-water" d="M-2 ${fx(112 + 10 * K.seg(p, 0.45, 0.7))}H342V238H-2Z"/>`;
          g += p < 0.45 ? `<path class="ink" d="M${fx(x - 8)} ${fx(y + Math.sin(t * 3))}h16" style="stroke-width:3.4;stroke-linecap:round"/>` : `<path class="ink" d="M152 ${fx(y + 4)}V${fx(y - 14 - 8 * v)}" style="stroke-width:3;stroke-linecap:round"/>${v > 0.05 ? F().leafy(152 - 7 * v, y - 24 * v - 4, 8 * v, 5 * v, '', 7, 1) + F().leafy(152 + 7 * v, y - 27 * v - 4, 8 * v, 5 * v, 'b', 7, 2) : ''}`;
          return g + `<path class="rf-mud" d="${bank(1)}"/>` + (v > 0.2 ? `<path class="ink" d="M152 146L${fx(152 - 12 * v)} ${fx(146 + 8 * v)}M152 146V${fx(146 + 11 * v)}M152 146L${fx(152 + 12 * v)} ${fx(146 + 8 * v)}" style="stroke-width:1.6"/>` : '') + K.text(270, 98, 'quiet bay', 'lab');
        } },
      { d: 7.5, cap: 'On an open shore, waves break all day. They stir up the fine mud and carry it off, and they wash a seedling away before it can root.',
        draw: (p, K, t) => {
          const out = K.ease(K.seg(p, 0.35, 1));
          let g = '<rect class="sky" width="340" height="236"/><path class="rf-water" d="M342 238V112';
          for (let x = 340; x >= 60; x -= 10) { const a = 9 * K.c01((x - 50) / 120); g += `L${x} ${fx(114 + a * Math.sin(x * 0.075 + t * 3.2))}`; }
          g += 'L40 122V238Z"/>';
          for (let i = 0; i < 16; i++) { const ph = (t * 0.16 + i * 0.23) % 1; g += `<circle cx="${fx(110 + ph * 210)}" cy="${fx(150 - 14 * Math.sin(ph * 3.1) - (i % 4) * 4)}" r="1.8" style="fill:color-mix(in srgb,#8B6B47 65%,var(--ink))" opacity="${fx((1 - ph) * 10) / 10}"/>`; }
          g += `<g transform="translate(${fx(K.lerp(120, 300, out))} ${fx(K.lerp(136, 118, out) + 5 * out * Math.sin(t * 3))}) rotate(${fx(80 * out)})"><path class="ink" d="M0 6V-14" style="stroke-width:3;stroke-linecap:round"/>${F().leafy(-6, -16, 6, 4, '', 7, 1)}${F().leafy(6, -18, 6, 4, 'b', 7, 2)}</g>`;
          return g + '<path class="rf-soil" d="M-2 116Q60 124 110 142Q190 168 342 178V238H-2Z"/>' + K.text(262, 90, 'open sea', 'lab') + K.text(84, 206, 'bare sand', 'lab2');
        } },
    ],
  });

  clip('gf-drip', {
    title: 'Two leaves in the rain', h: 236, tag: 'Drawn in the studio, much larger than life.',
    scenes: [
      { d: 8, cap: 'Rain falls on a soft, round leaf. The water spreads out and lies on it. The leaf stays wet for a long time.', hold: 0.8,
        draw: (p, K, t) => {
          let g = '<rect class="sky" width="340" height="236"/>' + K.cloud(170, 32, 1.2, true) + K.rain(96, 250, 42, 122, t, 9);
          g += '<path class="ink" d="M20 150Q60 136 92 136" style="stroke-width:3"/><path class="rf-leaf c" d="M90 136Q128 112 190 116Q254 120 262 138Q258 156 194 154Q126 154 90 136Z"/><path class="thin" d="M90 136Q170 130 246 138"/>';
          const u = K.seg(p, 0.1, 0.8); [[134, 131], [160, 128], [188, 131], [214, 135], [238, 140], [174, 139], [146, 140], [204, 143]].forEach(([x, y], i) => { const s = K.ease(K.seg(u, i * 0.09, 0.3 + i * 0.09)); if (s > 0.03) g += `<ellipse class="rf-water" cx="${x}" cy="${y}" rx="${fx(9 * s)}" ry="${fx(3.4 * s)}"/>`; });
          return g + K.text(170, 196, 'the water stays', 'lab');
        } },
      { d: 8, cap: 'Now a broad leaf with a waxy surface and a long, pointed tip. The water runs down the wax, reaches the <b>drip tip</b>, and falls off. The leaf soon dries.', hold: 0.8,
        draw: (p, K, t) => {
          let g = '<rect class="sky" width="340" height="236"/>' + K.cloud(170, 32, 1.2, true) + K.rain(84, 240, 42, 108, t, 9);
          g += '<path class="ink" d="M20 116Q50 106 78 108" style="stroke-width:3"/><path class="rf-leaf b" d="M76 108Q110 84 162 92Q216 102 240 134Q248 146 262 172Q246 154 232 148Q172 152 126 132Q96 120 76 108Z"/><path class="thin" d="M76 108Q160 112 236 142L262 172M130 104L146 95M126 113L132 128M168 113L186 102M164 121L172 140M204 126L218 116"/>';
          for (let i = 0; i < 4; i++) { const ph = (t * 0.35 + i / 4) % 1, q = K.along([[110, 106], [170, 118], [228, 138], [261, 170]], ph); g += K.drop(q[0], q[1] - 2, 0.7); }
          const d = (t * 0.7) % 1; g += K.drop(262, 176 + d * d * 44, 0.9);
          return g + K.text(292, 168, 'drip tip', 'lab') + K.text(140, 196, 'the water runs off', 'lab');
        } },
    ],
  });

  // A section through the mud, with pencil roots; the water's surface at lv.
  const pencils = (K, t, lv, air) => {
    const G = 132, X = [96, 128, 160, 236, 268, 300];
    let g = '<rect class="sky" width="340" height="236"/>';
    g += `<path class="rf-trunk" d="M190 ${G + 8}L193 -2H205L210 ${G + 8}Z"/>`;
    X.forEach((x) => { g += `<path class="rf-trunk" d="M${x - 5} ${G + 40}L${x - 4} ${G}L${x} ${G - 46}L${x + 4} ${G}L${x + 5} ${G + 40}Z"/>${[8, 18, 28, 38].map((d) => `<circle cx="${x}" cy="${G - d}" r="1.3" style="fill:var(--ink)"/>`).join('')}`; });
    if (lv < G) g += `<path class="rf-water" d="M-2 ${fx(lv)}H342V${G}H-2Z"/>` + K.waves(t, lv - 3, lv + 8).replace(/class="wv"/g, 'class="gg-wv"');
    g += `<path class="rf-mud" d="M-2 ${G}H342V238H-2Z"/><path class="rf-trunk" d="M60 ${G + 38}H334V${G + 49}H60Z"/><path class="rf-trunk" d="M184 ${G + 49}Q190 ${G + 20} 190 ${G - 2}H210Q210 ${G + 20} 218 ${G + 49}Z"/>`;
    X.forEach((x) => { g += `<path d="M${x - 5} ${G + 40}L${x - 4.4} ${G + 1}H${x + 4.4}L${x + 5} ${G + 40}Z" style="fill:color-mix(in srgb,#8B6B47 46%,var(--paper));stroke:var(--ink);stroke-width:1"/>`; });
    if (air > 0.02) {
      let a = '';
      X.forEach((x, i) => { for (let j = 0; j < 2; j++) { const ph = (t * 0.45 + j / 2 + i * 0.17) % 1, sd = i % 2 ? 1 : -1; const q = ph < 0.35 ? [x + sd * K.lerp(20, 0, ph / 0.35), G - 26] : [x, K.lerp(G - 26, G + 44, (ph - 0.35) / 0.65)]; a += `<circle cx="${fx(q[0])}" cy="${fx(q[1])}" r="2.6" style="fill:var(--shu);stroke:var(--paper);stroke-width:.8"/>`; } });
      g += `<g opacity="${fx(air * 10) / 10}">${a}</g>`;
    }
    return g;
  };
  clip('gf-breath', {
    title: 'How a root gets its air', h: 236, tag: 'Drawn in the studio. The dots stand for oxygen, and are not to scale.',
    scenes: [
      { d: 7, cap: 'Roots need oxygen. Dry soil has air in the gaps between its grains. In this mud, water fills every gap, and there is almost no oxygen.',
        draw: (p, K, t) => pencils(K, t, 132, 0) + K.text(70, 216, 'mud: almost no oxygen', 'lab', 'start') },
      { d: 7, cap: 'High tide. The sea covers the mud and the <b>pencil roots</b>. For some hours the tree lives on the oxygen it has stored inside them.', hold: 0.9,
        draw: (p, K, t) => pencils(K, t, K.lerp(132, 62, K.ease(K.seg(p, 0, 0.6))), 0) + K.text(60, 40, 'high tide', 'lab') },
      { d: 9, cap: 'Low tide. The tips stand in the air again. Oxygen enters through tiny pores and passes down spongy tissue to the roots under the mud.', hold: 0.9,
        draw: (p, K, t) => pencils(K, t, K.lerp(62, 132, K.ease(K.seg(p, 0, 0.35))), K.seg(p, 0.4, 0.55)) + K.text(60, 40, 'low tide', 'lab') + (p > 0.45 ? K.text(70, 216, 'oxygen passes down', 'lab', 'start') : '') },
    ],
  });

  // One tree on prop roots, seen by three people.
  const propTree = (K, t, lv) => {
    const G = 178;
    return `<rect class="sky" width="340" height="236"/>${F().mtree('prop', 176, () => G, 2)}<path class="rf-water" d="M-2 ${lv}H342V${G}H-2Z"/><path class="rf-mud" d="M-2 ${G}H342V238H-2Z"/>`;
  };
  const crab = (x, y) => `<g transform="translate(${fx(x)} ${fx(y)})"><path class="ink" d="M-6 0L-11 4M-5 2L-9 7M6 0L11 4M5 2L9 7M-6 -3L-11 -7M6 -3L11 -7" style="stroke-width:1.2"/><ellipse class="fire" cx="0" cy="-1" rx="7" ry="4.6"/></g>`;
  clip('gf-builder', { title: 'The roots, seen by a builder', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“This ground would swallow a post. So the tree stands on many legs, spread wide. I would build a jetty on mud in just this way.”', hold: 0.9,
      draw: (p, K, t) => { const u = K.ease(K.seg(p, 0.25, 0.7)); return propTree(K, t, 172) + K.person(44, 178, 1.2) + (u > 0.05 ? `<path class="rf-rope" d="M${fx(176 - 62 * u)} 190H${fx(176 + 62 * u)}M${fx(176 - 62 * u)} 184V196M${fx(176 + 62 * u)} 184V196" style="stroke-width:2.2"/>` : '') + (u > 0.9 ? K.text(176, 216, 'a wide base', 'lab') : ''); } },
  ] });
  clip('gf-crabber', { title: 'The roots, seen by a crab catcher', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“I look between the roots, not at them. Mud crabs hide there, and small fish too, where the big fish cannot follow. Break up the roots and I go home with an empty basket.”', hold: 0.9,
      draw: (p, K, t) => propTree(K, t, 156) + K.person(44, 178, 1.2, { step: t * 2 }) + crab(152 + 4 * Math.sin(t), 178) + crab(204 - 3 * Math.sin(t * 1.3), 179) + K.fish(K.lerp(270, 188, K.ease(p)), 167, 0.55, -1) + K.fish(K.lerp(300, 222, K.ease(p)), 164, 0.5, -1) },
  ] });
  clip('gf-botanist', { title: 'The roots, seen by a botanist', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“The mud has almost no oxygen, and the sea is salt. These roots take in air above the mud, and they keep most of the salt out. Few trees can live here. This one can.”', hold: 0.9,
      draw: (p, K, t) => { let g = propTree(K, t, 170) + K.person(44, 178, 1.2); for (let i = 0; i < 5; i++) { const ph = (t * 0.3 + i / 5) % 1, q = K.along([[262, 96], [214, 128], [198, 142], [222, 186]], ph); g += `<circle cx="${fx(q[0])}" cy="${fx(q[1])}" r="3" style="fill:var(--shu);stroke:var(--paper);stroke-width:.8"/>`; } return g + K.text(276, 88, 'oxygen', 'lab'); } },
  ] });

  const EYES = [
    { name: 'A builder', clip: 'gf-builder', facts: [['Who', 'Builds jetties and houses on stilts'], ['Asks', 'How does it stand up?']] },
    { name: 'A crab catcher', clip: 'gf-crabber', facts: [['Who', 'Catches mud crabs at low tide'], ['Asks', 'What lives in there?']] },
    { name: 'A botanist', clip: 'gf-botanist', facts: [['Who', 'Studies how plants live'], ['Asks', 'How does it stay alive?']] },
  ];

  S.topic({
    id: 'g-forest', subject: 'geography', floor: 1,
    unit: 'Sec 1: Thematic Question 1, Topic 1.2',
    blurb: 'Two forests of the hot, wet tropics: the rainforest on land and the mangrove at the edge of the sea. What they are like, where they grow, and how each is built for its place.',
    coming: ['What forests do', 'People and the forest', 'When forests are cleared', 'Looking after forests'],
    storyIntro: 'Nine pictures, from the rainforest’s roof to seedlings on the mud. Read them before the lessons or after them.',
    story: [
      { y: 'All year', title: 'Green in every month', lesson: 'two', clip: 'gf-glance', scene: 0,
        text: 'Near the Equator it is hot all year, and rain falls in every month. The rainforest replaces its leaves a few at a time, so it is never bare.' },
      { y: '0 to 55 m up', title: 'A forest in layers', lesson: 'two', clip: 'gf-glance', scene: 1,
        text: 'Undergrowth in the shade, a canopy like a roof, and a few emergent giants above it. The higher the layer, the more light it gets.' },
      { y: 'Twice a day', title: 'A forest in the tide', lesson: 'two', clip: 'gf-glance', scene: 2,
        text: 'Mangroves stand in mud on sheltered coasts and at river mouths. Salt water rises around their trunks, and drains away again.' },
      { y: 'From sea to land', title: 'Zones across the shore', lesson: 'two', clip: 'gf-glance', scene: 3,
        text: 'The trees best at standing salt grow nearest the sea. Others grow behind them. This pattern across the shore is zonation.' },
      { y: 'Leaf and root', title: 'Built for the place', lesson: 'adapt', clip: 'gf-glance', scene: 4,
        text: 'Drip tips shed the rain. Buttress roots hold up tall trunks in thin soil. Aerial roots take in oxygen above airless mud.' },
      { y: 'Every day', title: 'What the forests do', clip: 'gf-glance', scene: 5,
        text: 'They are homes to a great many living things. They store carbon, give out oxygen, and protect the soil and the coast.' },
      { y: 'Jurong, 1951', title: 'Living from the mangrove', clip: 'gf-glance', scene: 6,
        text: 'Families of bakau cutters sell firewood, fish and catch crabs. Their children race along the mudbanks and the plank bridges.' },
      { y: '1819 to 1900', title: 'The forest goes', clip: 'gf-glance', scene: 7,
        text: 'Gambier and pepper farms, timber and a growing town clear the land. By about 1900 some 90 per cent of Singapore’s first forest has gone.' },
      { y: 'Since 1883', title: 'Kept, and planted again', clip: 'gf-glance', scene: 8,
        text: 'Bukit Timah becomes a forest reserve in 1883. About a century later, 400,000 mangrove seedlings are planted at Pulau Semakau.' },
    ],

    lessons: [
      {
        id: 'two', title: 'Two forests', mins: 11, ideas: ['lg-chars'],
        goal: 'See the whole story once, then describe the two forests the way a geographer does: their leaves through the year, their many species, and how each is arranged.',
        screens: [
          { type: 'say', title: 'Two forests of the tropics',
            text: ['Here is the whole story of this topic first. It takes a little over a minute.',
              'As you watch, look for one way in which the two forests are alike, and one way in which they differ. The lessons go back over each scene.'],
            fig: { type: 'clip', clip: 'gf-glance' } },
          { type: 'choice', title: 'Never bare',
            text: `A forest that keeps green leaves all year is ${term('evergreen')}. Tropical rainforests and mangroves both are. Watch a year pass in an English wood, and then in Singapore.`,
            fig: { type: 'clip', clip: 'gf-year' },
            ask: 'Someone says, “An evergreen tree never loses a leaf.” What would you tell them?',
            options: ['It loses leaves all year round, a few at a time', 'It loses all its leaves in the driest month', 'It loses leaves only when wind or people break them off', 'They are right: each leaf lives as long as the tree'], answer: 0,
            wrong: { 1: 'Then the tree would stand bare. Did the rainforest ever look bare?', 2: 'Look at the air under the canopy in the second scene. Was there a storm?', 3: 'Look at the air under the canopy in the second scene. What is falling?' },
            hint: 'In the second scene, look at what falls while the roof stays green.',
            why: 'Evergreen trees do drop old leaves. They grow new ones at the same time, so the tree is never bare. The oaks lose all of theirs together, before the cold months.' },
          { type: 'widget', title: 'Climb the rainforest',
            text: `The plants of a rainforest grow at different heights, in ${term('layers')}. There is a rope down the middle of this one.`,
            ask: 'Climb from the ground to the top. Read what each layer is like.',
            widget: { type: 'layers', goal: { visit: true } },
            why: 'Undergrowth, canopy, emergent. The canopy takes most of the light, so only about 2% reaches the ground. Each layer is a different place to live in.' },
          { type: 'sort', title: 'Which layer?',
            text: 'Five plants from one rainforest. Light is the clue to where each one lives.',
            ask: 'Put each in its layer.', bins: ['Emergent', 'Canopy', 'Undergrowth'],
            items: [['A tree 50 m tall, its crown in full sun and wind', 0], ['Tall trees whose crowns touch and form a roof', 1], ['A fern with wide leaves, in deep shade', 2], ['A young tree waiting for a gap above it', 2], ['An orchid on a branch, 30 m up', 1]],
            hint: 'The undergrowth is dim. The canopy is a roof of crowns. The emergent trees stand above that roof.',
            why: 'The orchid grows on a branch and takes nothing from the tree. High up it gets light that would never reach it on the ground.' },
          { type: 'number', title: 'How many kinds?',
            text: `One hectare is a square 100 m by 100 m. A single hectare of rainforest may hold as many as 807 trees, of 313 different ${term('species')}, or kinds.`,
            ask: 'On average, about how many trees of each species would you find there? Give the nearest whole number.', answer: 3, unit: 'trees',
            hint: 'Share the trees out equally among the species.', hint2: '807 ÷ 313.',
            why: '807 ÷ 313 is about 2.6. You could walk a long way from one tree before you met another of its kind. Geographers call this a high diversity of plant species.' },
          { type: 'widget', title: 'From the sea to dry land',
            text: 'Now the other forest. A mangrove has fewer kinds of tree, and there are only about 70 true mangrove species in the world. Its pattern runs along the ground.',
            ask: 'Change the tide, then open all three zones.',
            widget: { type: 'shore', goal: { visit: true } },
            why: `The ground rises from the sea to the land, so each strip of the shore is flooded for a different length of time. The trees change with it. This pattern is called ${term('horizontal zonation')}.` },
          { type: 'widget', title: 'Plant the shore',
            text: 'Now without the trees. You know one thing about each of three kinds.',
            ask: 'Choose a zone for each tree.',
            widget: { type: 'shore', goal: { plant: true } },
            why: 'Avicennia stands the most salt and grows on new mud, so it is nearest the sea. Rhizophora stands on prop roots where every tide floods the mud. Bruguiera grows behind them. On a real shore the zones overlap, and they differ from place to place.' },
          { type: 'multi', title: 'Alike and different',
            text: 'A classmate has written four notes comparing the two forests.',
            ask: 'Which of the notes are correct?',
            options: ['Both are evergreen', 'A rainforest changes with height, and a mangrove changes with distance from the sea', 'A mangrove usually has more species of tree than a rainforest', 'Both stand in salt water at high tide'], answers: [0, 1],
            wrong: { 2: 'One hectare of rainforest may hold 313 species. About how many true mangrove species are there in the whole world?', 3: 'Which of the two grows on dry land?' },
            hint: 'Test each half of a note. Is it true of both forests?',
            why: 'Layers go up and zones go across. Both are evergreen. The rainforest has far more species of tree, and only the mangrove meets the tide.' },
          { type: 'choice', title: 'One kind of shore, two writers',
            text: 'Two people wrote about Singapore’s mangroves, 73 years apart. Read both.',
            fig: { type: 'source', static: true, sources: [HORNADAY, WELLS] },
            ask: 'Which best explains why they describe it so differently?',
            options: ['One rode past it, and the other met people who lived there', 'One was lying, and the other was telling the truth', 'The mud had dried up by 1951, so it was a better place', 'Hornaday knew no science, so he could not judge it'], answer: 0,
            wrong: { 1: 'Is it a lie to call a muddy place muddy? What did each of them stop to look at?', 2: 'Read the last words of the 1951 article again.', 3: 'Look at who he was. What was his work?' },
            hint: 'How did each of them come to see the mangrove? From where?',
            why: 'Both write of mud. Hornaday saw it from a road, on his way to somewhere else. Wells visited families for whom it was firewood, food and a playground. What a place is worth depends on who is asked.' },
          { type: 'voice', title: 'Speak from the mud', open: true, btn: 'Done',
            text: 'It is low tide in the mangrove. Choose someone who is there, and tell in three or four sentences what this place is to them.',
            event: 'Low tide in a mangrove. The mud shines, the roots stand up out of it, and crabs come out of their holes. The tide will be back in a few hours.',
            topic: 'what a mangrove is worth to someone',
            voices: [
              { name: 'A bakau cutter’s child, Jurong, 1951', note: 'Your father cuts bakau for firewood, fishes and catches crabs. Plank bridges are your paths.',
                model: 'People from town hold their noses when they come here. I know which planks are loose and where the mud will take your leg to the knee. When the tide goes out we race along the bank, and my father goes for crabs. The wood he cuts pays for our rice, so if the trees went, we would have to go too.' },
              { name: 'A traveller on the harbour road, 1878', note: 'You have just landed. You have never seen a mangrove, and the road runs through one.',
                model: 'I came to see the East, and the first of it is mud. The trees stand on their roots as if they too would rather not touch it. I see no house, and the smell is strong. I hope the town is better. Perhaps if I stopped the carriage I would see what makes all those holes, but I want my dinner.' },
              { name: 'A guide on a boardwalk today', note: 'You take classes of students through a nature reserve. Most of them have never looked down at mud before.',
                model: 'They arrive looking at their phones. Then someone sees a crab wave its claw, and it goes quiet. I tell them that this small patch is a piece of what once ran along much of our coast. I want them to leave thinking of it as somewhere, and not as a gap between two places.' },
            ],
            points: ['Stays inside the facts: mud, tides, roots, crabs, wood, and what people did there', 'Shows what this person comes for, or passes by', 'Says something the other two people would not have said'],
            after: 'A telling in someone else’s voice is never marked. These models are imagined, not sources. Wells and Hornaday are the sources.' },
          { type: 'choice', title: 'Green, but is it?',
            text: 'A student shows a photograph from a trip. The trees are green all year. They stand in straight rows, all of one kind, and all about 10 m tall.',
            ask: 'Is it a tropical rainforest?',
            options: ['No, for it has one species and a single layer', 'No, for a rainforest loses its leaves each year', 'Yes, for any evergreen forest in the tropics is one', 'Yes, for the trees have formed a canopy'], answer: 0,
            wrong: { 1: 'Is a rainforest evergreen or not?', 2: 'Being evergreen is one of three things you looked for. What of the other two?', 3: 'What else would you see above and below a rainforest’s canopy?' },
            hint: 'Check it for all three: evergreen, many species, and layers.',
            why: 'It is evergreen, and that is all. One kind of tree in rows at one height is a plantation, such as oil palm or rubber. One characteristic is not enough to name a forest.' },
        ],
        takeaways: [
          'Tropical rainforests and mangroves are both evergreen: they replace their leaves a few at a time all year, so they are never bare.',
          'A rainforest has a very high diversity of species and grows in layers: undergrowth, canopy and emergent. Little light reaches the ground.',
          'A mangrove has fewer species. Its trees change across the shore, from a coastal to a middle to an inland zone. This is horizontal zonation.',
        ],
        say: { prompt: 'Describe how the structure of a tropical rainforest differs from the structure of a mangrove.',
          ref: 'A tropical rainforest is arranged by height, in layers. At the bottom is the undergrowth, in deep shade. Above it the crowns of tall trees meet to form the canopy, and a few emergent trees stand higher still, in full sun. A mangrove is arranged across the shore, in zones. From the sea to the land there is a coastal, a middle and an inland zone, each with different trees, because each is flooded by the tide for a different length of time.' },
      },

      {
        id: 'where', title: 'Where they grow', mins: 11, ideas: ['lg-tropic'],
        goal: 'Read the two forests from a world map, then work out from rain, temperature, mud and waves why each grows where it does.',
        screens: [
          { type: 'widget', title: 'Two forests on one map',
            text: `This map shows the ${term('distribution')} of each forest: the pattern of where it is found. The two dashed lines mark the edges of the ${term('tropics')}.`,
            ask: 'Look at the rainforests, then at the mangroves.',
            widget: { type: 'fmap', show: 'rain', goal: { visit: true } },
            why: 'Rainforests fill large areas of land near the Equator. Mangroves are thin lines along coasts. Most of both lie between the Tropic of Cancer and the Tropic of Capricorn, and a few mangrove coasts lie just beyond.' },
          { type: 'choice', title: 'Put the pattern into words',
            text: 'To describe a distribution, give the general pattern first, then name places that show it.',
            fig: { type: 'fmap', show: 'rain', static: true },
            ask: 'Which sentence best describes the distribution of tropical rainforests?',
            options: ['Mostly near the Equator, as in the Amazon, Central Africa and Southeast Asia', 'All over the tropics, on all of the land between the two dashed lines on the map', 'In hot places, such as Brazil, Indonesia, Egypt and the north of Australia', 'In many parts of the world, some in the north and some in the south'], answer: 0,
            wrong: { 1: 'Look at northern Africa and at India. Is all the land between the lines shaded?', 2: 'Find Egypt, at the top of Africa. Is it shaded?', 3: 'That is true of nearly anything on a world map. What line do the shaded areas follow?' },
            hint: 'A good description gives a pattern and then examples, and every example must be right.',
            why: 'It names the line that the pattern follows, then three regions a reader can find. Large parts of the tropics have no rainforest at all, so “all over the tropics” would be wrong.' },
          { type: 'choice', title: 'An address on the globe',
            text: `${term('Latitude')} tells how far north or south of the Equator a place is. ${term('Longitude')} tells how far east or west it is of a line through London. The tropics end at 23½° N and 23½° S.`,
            fig: { type: 'fmap', show: 'both', static: true },
            ask: 'Judging by latitude alone, which place might have a tropical rainforest?',
            options: ['16° S, 145° E', '31° N, 30° E', '35° S, 149° E', '52° N, 0°'], answer: 0, cols: 2,
            wrong: { 1: 'How far is 31° N from the Equator? Is that inside 23½°?', 2: 'Which of the two numbers is the latitude? Is it inside 23½° S?', 3: 'Its longitude is 0°. Its latitude is the number to test.' },
            hint: 'Latitude is written first, with N or S. Longitude makes no difference here.',
            why: '16° S lies between the Equator and the Tropic of Capricorn. That spot is on the northeast coast of Australia, and rainforest does grow there. Latitude is only a first test, since much of the tropics is too dry.' },
          { type: 'number', title: 'Reading a climograph',
            text: `A ${term('climograph')} puts two graphs together. The line shows the mean temperature of each month, on the left scale. The bars show its rainfall, on the right. Tap a month to read it.`,
            fig: { type: 'climes', place: 'sin' },
            ask: 'How much warmer is Singapore’s warmest month than its coolest?', answer: 1.8, tol: 0.05, unit: '°C',
            hint: 'Find the highest and the lowest points of the line. They are close, so tap the months to compare them.', hint2: 'May is the warmest, at 28.6 °C. January and December are the coolest.',
            why: '28.6 − 26.8 = 1.8 °C. This is the annual temperature range, and it is tiny. In London it is 13.4 °C. Near the Equator the year has no cold season.' },
          { type: 'widget', title: 'Could it grow here?',
            text: `A tropical rainforest needs a ${term('high mean annual temperature')}, with no month below about 18 °C. It also needs ${term('high annual rainfall')}, about 1,700 mm or more, with little or no dry season.`,
            ask: 'Judge all six places from their climographs.',
            widget: { type: 'climes', goal: { judge: true } },
            why: 'Singapore, Manaus and Kisangani are hot and wet all year. Cairo is hot but dry. London is too cool. Mumbai gets more rain in a year than Singapore, but nearly all of it falls from June to September. In its long dry season many trees drop their leaves.' },
          { type: 'choice', title: 'What mangroves need',
            text: `Mangroves need ${term('warm waters')}, and salt water that comes and goes with the tide. They also need somewhere to stand. Watch how that is made, and unmade.`,
            fig: { type: 'clip', clip: 'gf-settle' },
            ask: 'Why do mangroves grow on sheltered coasts and at river mouths, and not on open beaches?',
            options: ['Waves on an open beach carry off the mud that seedlings root in', 'The water at an open beach is far too salty for any mangrove', 'Open beaches in the tropics are too cold for mangroves', 'Mangrove seedlings cannot float as far as an open beach'], answer: 0,
            wrong: { 1: 'It is the same sea. What is different about the way the water moves?', 2: 'Both shores lie in the same warm sea. What did the waves do in the last scene?', 3: 'The seedling reached the beach. What happened to it there?' },
            hint: 'Compare what the water does to the mud in the first scene and in the last.',
            why: `Fine sediments settle only where water is quiet. So mangroves need a ${term('sheltered environment')}: a bay, or a river mouth behind an island or a headland. A river also brings the mud.` },
          { type: 'widget', title: 'Find the spot',
            text: 'An imagined coast in the tropics, seen from above. The sea is warm at every spot.',
            ask: 'Where would you expect to find a mangrove? Read all four spots, then choose one.',
            widget: { type: 'coast', goal: { find: 'c', wrong: { a: 'Think back to the seedling in the waves. What would happen to it at A?', b: 'What would a root hold on to at B?', d: 'There is mud here, and quiet water. Does the tide bring salt water this far?' } } },
            why: 'C has all of it: warm water, shelter, sediments from the river, and salt water at each tide. On the riverbank far inland, other trees grow faster and take the ground.' },
          { type: 'sort', title: 'Whose need is it?',
            text: 'On the desert coasts of the Persian Gulf it hardly ever rains, and yet mangroves grow there.',
            ask: 'Who needs each of these conditions?', bins: ['Rainforest only', 'Mangrove only', 'Both'],
            items: [['Heavy rain all year', 0], ['Warmth all year', 2], ['A shore sheltered from waves', 1], ['Fine sediments to root in', 1], ['Salt water at high tide', 1]],
            hint: 'What does the Persian Gulf tell you about mangroves and rain?',
            why: 'Both need warmth. The rainforest depends on rain. A mangrove takes its water from the tide and the river, so it can grow on a dry coast if the sea is warm and the shore is quiet.' },
          { type: 'choice', title: 'A dam upstream',
            text: 'A river carries mud to a sheltered bay, where a mangrove grows. A large dam is built far upstream. The mud now settles in the lake behind the dam.',
            ask: 'Many years later, what is most likely to have happened to the mangrove?',
            options: ['It has shrunk, since little new mud arrives', 'It has spread, since the river now runs clear', 'It has not changed, since it lives on sea water', 'It has turned into a rainforest as the bay dried up'], answer: 0,
            wrong: { 1: 'What do seedlings root in? Where is it now?', 2: 'Sea water comes with each tide. What came with the river?', 3: 'The sea is still there. What is missing from the river’s water?' },
            hint: 'What did the river bring to the bay? Where does it settle now?',
            why: 'Tides and waves still take a little mud away, and the river no longer replaces it. The edge wears back. What is done to a river far inland can change a coast.' },
          { type: 'choice', title: 'Place X',
            text: 'Place X lies at 1° N, 300 km from the sea. Every month has a mean temperature of about 26 °C and more than 150 mm of rain.',
            ask: 'What natural vegetation would you expect there?',
            options: ['Rainforest, but no mangrove', 'Mangrove, but no rainforest', 'Both rainforest and mangrove', 'Neither of the two'], answer: 0, cols: 2,
            wrong: { 1: 'How would the tide reach a place 300 km inland?', 2: 'Test the mangrove’s needs one at a time. Is there a coast?', 3: 'Test its temperature and its rain against what a rainforest needs.' },
            hint: 'Test each forest’s conditions in turn: heat, rain, salt water, mud.',
            why: 'It is hot and wet in every month: more than 1,800 mm falls in a year. So rainforest fits. With no tide and no salt water, there is no mangrove. Place X is imagined, but Kisangani is much like it.' },
        ],
        takeaways: [
          'Tropical rainforests grow in the tropics, mostly near the Equator: the Amazon, Central Africa and Southeast Asia. They need high rainfall all year and a high mean temperature.',
          'Mangroves grow along sheltered coasts and at river mouths, mostly in the tropics. They need warm waters, shelter from waves, fine sediments to root in, and salt water at each tide.',
          'A climograph shows the temperature (line) and rainfall (bars) of each month. Read the total, and also when the rain falls.',
        ],
        say: { prompt: 'Explain why mangroves are found at some places on a tropical coast and not at others.',
          ref: 'Mangroves need fine sediments in which their seedlings can take root. Sediments settle only where the water is quiet, such as in a sheltered bay or at a river mouth, where the river also brings more mud. On an open coast, waves carry the mud off and wash seedlings away, so mangroves cannot grow there. They also need warm water, and salt water that comes with each tide, which is why they do not grow far up a river.' },
      },

      {
        id: 'adapt', title: 'Built for the place', mins: 11, ideas: ['lg-adapt'],
        goal: 'Look closely at leaves and roots, work out what each is for, and compare how the two forests cope with two very different places.',
        screens: [
          { type: 'choice', title: 'Two leaves in the rain',
            text: `An ${term('adaptation')} is a feature that helps a living thing survive where it lives. Rainforest leaves have to deal with a great deal of rain.`,
            fig: { type: 'clip', clip: 'gf-drip' },
            ask: 'Which features helped the second leaf to shed the water?',
            options: ['Its waxy surface and its pointed tip', 'Its thick stalk and its dark colour', 'Its small size and its soft surface', 'Its hairs and its curled edges'], answer: 0,
            wrong: { 1: 'Colour does not move water. Where did the drops go?', 2: 'Was the second leaf small? Was it soft?', 3: 'Look again. What was the surface like? What shape was the end?' },
            hint: 'Follow a drop: across the surface, and then off the leaf.',
            why: 'Water cannot soak into wax, so it runs, and the drip tip lets it fall. Mould and moss find it hard to grow on a leaf that dries quickly, and they would block the light it needs.' },
          { type: 'widget', title: 'Fit a rainforest tree',
            text: 'It rains in every month. The young tree starts life in the shade, and it will grow to 40 m. Only a thin layer at the top of the soil is rich in nutrients.',
            ask: 'Choose its leaves and its roots, then check how it copes.',
            widget: { type: 'build', site: 'rain', goal: { fit: true } },
            why: `Broad leaves catch the dim light, and wax and drip tips shed the rain. ${term('Buttress roots')} spread wide from the foot of the trunk, like walls.` },
          { type: 'choice', title: 'Why not go deep?',
            text: 'Buttress roots can stand as tall as 9 m above the ground, yet the tree’s roots below ground are shallow. Dead leaves rot quickly on the warm, wet forest floor.',
            fig: { type: 'buttress' },
            ask: 'Why do most roots stay near the surface?',
            options: ['The nutrients from rotting leaves are in the top layer', 'There is no water deeper down for the roots to reach', 'The deeper soil is too hot for the roots to live in', 'Roots near the surface can take in more sunlight'], answer: 0,
            wrong: { 1: 'More than 1,700 mm of rain falls each year. Is water hard to find?', 2: 'The Sun heats the top of the ground first. And what does the text say about dead leaves?', 3: 'Leaves use sunlight. What do roots take in?' },
            hint: 'Where do dead leaves rot? What do they leave behind?',
            why: 'Leaves rot at the surface, so the nutrients are there, and the roots spread out to reach them. Shallow roots hold a tall trunk badly. Buttresses solve that problem.' },
          { type: 'widget', title: 'Four kinds of root',
            text: `Now the mangrove. Mangroves have ${term('aerial roots')}, which stand partly in the air. There are four kinds, and each is named after what it looks like.`,
            ask: 'Find each kind of root.',
            widget: { type: 'aerial', goal: { finds: ['pencil', 'prop', 'cone', 'knee'] } },
            why: 'Pencil roots on Avicennia, cone roots on Sonneratia, prop roots on Rhizophora, knee bend roots on Bruguiera. All four kinds grow in Singapore.' },
          { type: 'choice', title: 'How a root gets its air',
            text: 'Why would a root grow upwards? Watch one tide come and go.',
            fig: { type: 'clip', clip: 'gf-breath' },
            ask: 'A bucket of thick oil is spilled, and coats the pencil roots of one tree. Why might the tree die?',
            options: ['Oxygen can no longer get into its roots', 'Its leaves can no longer make food', 'Its roots can no longer hold on to the mud', 'Salt can no longer get out of its roots'], answer: 0,
            wrong: { 1: 'The oil is on the roots. What were the pores in them for?', 2: 'The oil coats the parts above the mud. What do those parts do?', 3: 'Was it salt that passed through the pores?' },
            hint: 'What passes through the tiny pores at low tide?',
            why: 'The oil blocks the pores, and there is almost no oxygen in the mud to use instead. The roots under the mud suffocate. This is one reason why oil spills do so much harm to mangroves.' },
          { type: 'choice', title: 'What to do with salt',
            text: `Salt water would kill most trees. Mangroves deal with it in two ways. Some have ${term('salt excluding')} roots, which keep most of the salt out as they take in water. Others have ${term('salt secreting')} leaves, which push salt out onto their surface.`,
            ask: 'A student finds tiny white crystals on the leaves of an Avicennia. What are they?',
            options: ['Salt that came up from the roots and was pushed out', 'Salt that the leaves are taking in from the sea wind', 'Sugar that the leaves have made in the sunlight', 'Dried mud left on the leaves by the last high tide'], answer: 0,
            wrong: { 1: 'To secrete is to let out. Which way is the salt moving?', 2: 'Leaves do make sugar, but they keep it. What does this tree have too much of?', 3: 'Mud is brown. What is white, and dissolved in the water the roots take up?' },
            hint: 'What is dissolved in the water that this tree’s roots take up?',
            why: 'Avicennia takes in some salt with its water, and its leaves let it out. The water dries in the sun, and crystals are left. Rhizophora works at the other end: its roots keep most of the salt out.' },
          { type: 'widget', title: 'Fit a mangrove tree',
            text: 'The same tree maker, in another place: soft mud, almost no oxygen in it, and salt water at every tide.',
            ask: 'Choose its leaves and its roots, then check how it copes.',
            widget: { type: 'build', site: 'mud', goal: { fit: true } },
            why: 'More than one answer works. Pencil roots with salt secreting leaves make an Avicennia. Prop roots that keep the salt out make a Rhizophora. Different species have solved the same problems in different ways.' },
          { type: 'sort', title: 'Match it to the problem',
            text: 'A comparison works best when you start from the problem that each feature solves.',
            ask: 'Which problem does each adaptation solve?', bins: ['Heavy rain', 'Shallow soil', 'Airless mud', 'Salty water'],
            items: [['A drip tip', 0], ['A waxy leaf', 0], ['Buttress roots', 1], ['Pencil roots', 2], ['Cone roots', 2], ['Roots that filter the water they take in', 3]],
            hint: 'Two of these problems belong to the rainforest, and two to the mangrove.',
            why: 'Rainforest trees cope with too much rain and poor, shallow soil. Mangrove trees cope with salt and with mud that has almost no oxygen. Both need special roots, for different reasons.' },
          { type: 'choice', title: 'Three people, one tree',
            text: 'A Rhizophora stands on its prop roots at the edge of the sea. See it as three people do.',
            fig: { type: 'tellers', tellers: EYES, label: 'Seen by', noun: 'view' },
            ask: 'A plan would clear these trees and build a concrete wall, to hold the shore in place. Whose loss does the plan leave out completely?',
            options: ['The crab catcher’s', 'The builder’s', 'Nobody’s, since the wall does the same job', 'Everyone’s, since no wall can hold a shore'], answer: 0,
            wrong: { 1: 'The builder cares how things stand up on mud. Does a wall do that?', 2: 'Watch all three views. What do the roots do besides standing still?', 3: 'A wall can hold a shore for a time. What can it not do that the roots do?' },
            hint: 'The wall stands firm, and so do the roots. Who needs something else from them?',
            why: 'The wall copies what the builder sees. It gives no shelter to crabs and young fish. The botanist would lose something too: a living tree, and all it can teach. A plan looks different when you ask who sees what.' },
          { type: 'choice', title: 'A tree in a wet park',
            text: 'A park’s soil is often full of water, and its trees are dying. A gardener sinks open pipes into the soil around each trunk, with their tops standing above the ground.',
            ask: 'Which roots do the pipes copy?',
            options: ['Pencil roots', 'Buttress roots', 'Salt excluding roots', 'Deep roots'], answer: 0, cols: 2,
            wrong: { 1: 'Buttress roots hold up a trunk. Do the pipes hold anything up?', 2: 'Is there salt in this story? What is missing from soil that is full of water?', 3: 'The pipes go down, but what matters is where their tops are. Why?' },
            hint: 'What is missing from soil when water fills every gap?',
            why: 'Soil full of water has little oxygen, like mangrove mud. The pipes let air down to the roots, as pencil roots do. Gardeners and engineers often borrow from adaptations.' },
        ],
        takeaways: [
          'Rainforest trees: broad, waxy leaves with drip tips shed heavy rain and catch dim light. Buttress roots hold up tall trunks and spread through the thin, rich layer at the top of the soil.',
          'Mangrove trees: aerial roots (pencil, cone, prop and knee bend) take in oxygen above mud that has almost none, and help to hold the tree in place.',
          'Mangroves deal with salt in two ways: salt excluding roots keep most of it out, and salt secreting leaves push it out.',
        ],
        say: { prompt: 'Compare how the roots of rainforest trees and of mangrove trees are adapted to where they grow.',
          ref: 'Both have special roots, for different reasons. In a rainforest the soil is shallow and the trees are tall. Buttress roots spread wide from the trunk to hold it up, and they reach the nutrients near the surface. In a mangrove the problem is the mud, which is soft and has almost no oxygen. Aerial roots, such as pencil and prop roots, stand above the mud and take in oxygen from the air at low tide, and prop roots also hold the tree up. Some mangrove roots keep salt out as well.' },
      },
    ],

    keyIdeas: [
      { id: 'evergreen', text: 'Tropical rainforests and mangroves are <b>evergreen</b>. They drop and replace their leaves a few at a time all year, so they are never bare.', say: 'What does evergreen mean, and what does it not mean?' },
      { id: 'layers', text: 'A rainforest has many species and grows in <b>layers</b>: undergrowth, canopy and emergent. The canopy takes most of the light, so only about 2% reaches the ground.', say: 'Name the three layers of a rainforest from the ground up, and say what the light is like in each.' },
      { id: 'zones', text: 'A mangrove shows <b>horizontal zonation</b>: its trees change from the coastal to the middle to the inland zone, as salt and flooding by the tide change.', say: 'What is horizontal zonation, and what causes it in a mangrove?' },
      { id: 'where', text: 'Rainforests grow in the tropics, mostly near the Equator. Mangroves grow along <b>sheltered coasts and river mouths</b>, mostly in the tropics.', say: 'Describe where tropical rainforests and mangroves are found.' },
      { id: 'climate', text: 'A tropical rainforest needs <b>high annual rainfall</b>, spread through the year, and a <b>high mean annual temperature</b>. A climograph shows both.', say: 'Mumbai has more rain in a year than Singapore. Why does it have no tropical rainforest?' },
      { id: 'coast', text: 'Mangroves need <b>warm waters</b>, a <b>sheltered environment</b> and fine <b>sediments</b>. Waves would carry off the mud and the seedlings.', say: 'Why do mangroves not grow on open beaches?' },
      { id: 'leaves', text: 'Broad, waxy leaves with <b>drip tips</b> suit heavy rain and dim light. <b>Salt secreting</b> leaves suit salty water.', say: 'How do the leaves of the two forests differ, and why?' },
      { id: 'roots', text: '<b>Buttress roots</b> hold up tall trees in shallow soil. <b>Aerial roots</b> (pencil, cone, prop and knee bend) take in oxygen above airless mud.', say: 'Why does a mangrove tree need roots that stand in the air?' },
    ],
    glossary: [
      { term: 'natural vegetation', def: 'The plants that grow in a place without being planted by people.' },
      { term: 'evergreen', def: 'Keeping green leaves all year, by replacing old leaves a few at a time.' },
      { term: 'diversity of plant species', def: 'How many different kinds of plants grow in an area.' },
      { term: 'undergrowth', def: 'The lowest layer of a rainforest, in deep shade: ferns, shrubs and young trees.' },
      { term: 'canopy', def: 'The middle layer of a rainforest, where the crowns of tall trees meet and form a roof.' },
      { term: 'emergent layer', def: 'The highest layer of a rainforest: a few very tall trees that stand above the canopy.' },
      { term: 'horizontal zonation', def: 'The change in the kinds of trees from the sea to the land in a mangrove.' },
      { term: 'distribution', def: 'The pattern of where something is found.' },
      { term: 'latitude', def: 'How far north or south of the Equator a place is, in degrees.' },
      { term: 'longitude', def: 'How far east or west of the line through Greenwich, in London, a place is, in degrees.' },
      { term: 'tropics', def: 'The part of the Earth between the Tropic of Cancer (23½° N) and the Tropic of Capricorn (23½° S).' },
      { term: 'climograph', def: 'A graph that shows the mean temperature and the rainfall of a place for each month of the year.' },
      { term: 'sediments', def: 'Mud, sand and other small pieces carried by water and dropped where it slows down.' },
      { term: 'salinity', def: 'How much salt there is in water.' },
      { term: 'adaptation', def: 'A feature that helps a living thing survive where it lives.' },
      { term: 'drip tip', def: 'The long, pointed end of a leaf, from which rainwater runs off.' },
      { term: 'buttress roots', def: 'Large, wide roots at the foot of a tall tree that hold it up in shallow soil.' },
      { term: 'aerial roots', def: 'Roots that stand partly in the air. In mangroves they take in oxygen.' },
      { term: 'salt excluding', def: 'Keeping salt out at the roots as they take in water.' },
      { term: 'salt secreting', def: 'Pushing salt out through the leaves.' },
    ],

    quiz: [
      { lesson: 'two', type: 'order', ask: 'Put these in order, from the least light to the most.',
        items: ['The forest floor', 'A young tree in the undergrowth', 'The middle of the canopy', 'The crown of an emergent tree'],
        why: 'About 2% of the light reaches the floor and about 5% the undergrowth. The canopy takes most of it. Only emergent trees stand in full sun.' },
      { lesson: 'two', type: 'choice', ask: 'You walk inland through a mangrove, from the sea to dry land. What would you see change?',
        options: ['The kinds of trees, from zone to zone', 'The number of layers, from one to three', 'The season, from summer to winter', 'The leaves, from green to bare'], answer: 0,
        why: 'This is horizontal zonation. Each zone is flooded for a different length of time, so different trees grow there.' },
      { lesson: 'two', type: 'multi', ask: 'Which of these are characteristics of both tropical rainforests and mangroves?',
        options: ['They are evergreen', 'They are natural vegetation of the tropics', 'Their trees stand in tidal water', 'They have an emergent layer 50 m high'], answers: [0, 1],
        why: 'Both are evergreen and both grow in the tropics. Only mangroves meet the tide, and only rainforests have an emergent layer.' },
      { lesson: 'where', type: 'choice', ask: 'A town has a mean temperature of 27 °C in every month. It gets 2,300 mm of rain a year, and none of it falls from November to April. Why is there no tropical rainforest?',
        options: ['It has a long dry season', 'It is not hot enough', 'Its yearly rainfall is too low', 'It is too close to the Equator'], answer: 0,
        why: 'The yearly total is high enough and so is the temperature. But half the year has no rain, and a rainforest needs rain all year.' },
      { lesson: 'where', type: 'choice', ask: 'Which of these shores would most likely have mangroves?',
        options: ['A quiet river mouth in Malaysia', 'A rocky cliff in Malaysia', 'A beach in Indonesia with high waves', 'A sheltered bay in Norway'], answer: 0,
        why: 'It has warm water, shelter and sediments. The cliff has no mud, the beach has too many waves, and the sea off Norway is too cold.' },
      { lesson: 'where', type: 'number', ask: 'In Manaus, the warmest month has a mean temperature of 28.6 °C and the coolest has 26.6 °C. What is the annual temperature range?', answer: 2, tol: 0.05, unit: '°C',
        why: '28.6 − 26.6 = 2.0 °C. A small range like this is typical of places near the Equator.' },
      { lesson: 'adapt', type: 'choice', ask: 'How does a drip tip help a rainforest leaf?',
        options: ['Rainwater runs off it, so the leaf dries quickly', 'It stores rainwater for the dry season', 'It takes in water straight from the air', 'It lets extra salt drip out of the leaf'], answer: 0,
        why: 'The leaf gets far more rain than it needs. A leaf that dries quickly is harder for mould and moss to grow on.' },
      { lesson: 'adapt', type: 'choice', ask: 'Why do mangrove trees have aerial roots?',
        options: ['The mud has almost no oxygen', 'The mud has almost no water', 'The mud is too hot in the day', 'The mud is too hard to grow in'], answer: 0,
        why: 'Water fills every gap in the mud, so there is almost no air in it. Aerial roots take in oxygen above it, at low tide.' },
      { lesson: 'adapt', type: 'multi', ask: 'Which of these help a mangrove tree to live with salt?',
        options: ['Roots that keep salt out', 'Leaves that push salt out', 'Roots spread like walls', 'Leaves with long drip tips'], answers: [0, 1],
        why: 'Salt excluding roots and salt secreting leaves. Roots like walls are buttress roots. They and drip tips belong to the rainforest, for shallow soil and heavy rain.' },
    ],

    explain: [
      { q: 'Describe the structure of a tropical rainforest, and explain why few plants grow on the forest floor.', marks: 4,
        points: ['It has distinct layers: undergrowth, canopy and emergent', 'The canopy is formed by the crowns of tall trees, which meet like a roof', 'A few emergent trees stand above the canopy', 'The canopy takes most of the sunlight, so very little reaches the floor for plants to make food'],
        model: 'A tropical rainforest has three distinct layers. The undergrowth, at the bottom, has ferns, shrubs and young trees. Above it is the canopy, where the crowns of tall trees meet and form a roof. A few emergent trees stand higher than the canopy. The canopy takes most of the sunlight, and only about 2% reaches the ground. Plants need light to make food by photosynthesis, so few can grow on the forest floor.' },
      { q: 'Explain how mangrove trees are adapted to the conditions of a tropical coast.', marks: 4,
        points: ['Problem: the mud is waterlogged and has almost no oxygen', 'Adaptation: aerial roots, such as pencil roots, take in oxygen from the air at low tide', 'Problem: the water is salty, or the mud is soft and moved by tides', 'Adaptation: salt secreting leaves or salt excluding roots, or prop roots that hold the tree in place'],
        model: 'The mud of a tropical coast is full of water and has almost no oxygen. Mangrove trees have aerial roots, such as pencil roots, that stand above the mud and take in oxygen from the air at low tide. The water is also salty, which would kill most trees. Some mangroves have salt excluding roots, which keep most of the salt out, and others have salt secreting leaves, which push it out. Prop roots spread wide and hold the tree up in the soft mud when tides and waves pull at it.' },
    ],

    simulate: [
      { title: 'The layers of a rainforest', intro: 'Climb the rope, from the forest floor to the top of the emergent layer.', widget: { type: 'layers' },
        prompts: ['Between which heights does the light change fastest? Why there?', 'If one emergent tree fell, what would change for the plants below it?'] },
      { title: 'A mangrove shore', intro: 'Three tides and three zones. Tap a zone to read about it.', widget: { type: 'shore' },
        prompts: ['Which zone is under water at high tide but not at low tide?', 'If the sea level rose by a metre, what might happen to each zone?'] },
      { title: 'Six climates', intro: 'A map and six climographs. Tap a place, then tap a month.', widget: { type: 'climes' },
        prompts: ['Which place has the largest annual temperature range? Which has the smallest?', 'Which two places have the most alike climates? How far apart are they on the map?'] },
      { title: 'Fit a tree to its place', intro: 'Choose leaves and roots, then see how the tree copes in the rainforest or on the mud.', widget: { type: 'build', choose: true },
        prompts: ['Which single change would save a rainforest tree that was planted on the mud? Is one change enough?', 'Find two trees that both cope on the mud.'] },
    ],
  });
})();
