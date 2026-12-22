/* =========================================================
   Secondary Studio: Geography, Topic 1.2, Rainforests and mangroves
   Scope: MOE Lower Secondary Geography syllabus (G2/G3, 2021),
   Thematic Question 1, Topic 1.2, Tropical Rainforests and
   Mangroves, taught in Sec 1.
   This file holds the first five lessons:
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
   4 What forests do (GQ3, the environment): habitat for biodiversity,
     carbon storage, oxygen generation by photosynthesis, protection
     from soil erosion and from coastal erosion, with a schematic
     diagram to label, as the syllabus asks.
   5 People and the forest (GQ3, people): places of habitation
     (longhouse, stilt house), raw materials (wood, minerals),
     recreation (trekking, camping) and food (hunting and gathering,
     aquaculture).
   Still to come: deforestation (the rest of GQ3), and managing the
   forests (GQ4).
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
   - The hillside, the belt of trees and the creek of crabs are models
     with illustrative numbers, and each says so (see
     widgets/grove.js). That the dead leaves on the ground protect the
     soil more than the crowns do, that drops regain full speed after
     about 8 m, and that 200 m of mangrove may take 75 per cent of a
     wave's energy, are from the articles below.
   - The Amazon's net oxygen of about zero, the FAO's caution about
     the tsunami of 2004, and using the forest sustainably are a step
     beyond the syllabus wording. They are here because the common
     claims about forests are often wrong in the same few ways.
   - The land with seven uses, the creek and its four people, the
     orchard, the road and the village meeting are imagined.
   - The voices on the shore are imagined models and are labelled so.
     The two source cards are real.
   Sources, all read 22 December 2026:
   - Wikipedia: Tropical rainforest; Evergreen; Mangrove; Avicennia;
     Sonneratia; Bruguiera; Rhizophora; Aerial root; Buttress root;
     Glossary of botanical terms (drip tip); Mangrove tree
     distribution; Bukit Timah Nature Reserve; Soil erosion;
     Ecological values of mangroves; Amazon rainforest; Bauxite;
     Longhouse; Iban people; Stilt house; Penan people; Rattan;
     Marine shrimp farming; MacRitchie Reservoir; Sundarbans.
   - Climate means: Wikipedia weather boxes for Singapore, Manaus,
     Cairo and London Heathrow (1991 to 2020), Kisangani, and Mumbai
     (Santacruz).
   - Ang Seow Leng, Mangroves: A Tale of Survival, BiblioAsia, Apr to
     Jun 2017 (Hornaday 1878; Wells 1951; 75 sq km then, 7.35 now;
     Pulau Semakau; 450,571.7 tonnes of carbon in 960 hectares; the
     two villages of 2004 and the FAO's caution).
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
  const KITTEN = {
    type: 'source', short: 'A reporter, 1951', kind: 'Newspaper article', when: '1951',
    title: 'Inside the bakau settlers’ huts',
    origin: 'From the same article by Marian Wells in The Singapore Free Press, 20 January 1951, about families in Jurong who cut bakau for firewood.',
    quote: ['The bakau settlers themselves are shabby and poor.', 'It was amusing to see a kitten clinging desperately to a stake while its body swung in space. It had fallen through a gap in the flooring.'],
    cite: 'Marian Wells, In the forests of Singapore island, The Singapore Free Press, 20 January 1951, page 7, quoted in BiblioAsia, April to June 2017.',
    lens: {
      origin: 'Written by a newspaper reporter who visited the families where they lived.',
      nature: 'A newspaper article, with small things she saw for herself.',
      purpose: 'To show readers in town a way of life close by that few of them had seen.',
      content: 'The families are poor. A kitten hangs from a stake under the floor, so the floor stands above the ground.',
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

  // What lives in the two forests. Small animals, drawn plainly.
  const G = () => window.Studio.grove;
  const hornbill = (x, y, s = 1, dir = 1) => `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s * dir} ${s})"><path class="dark" d="M-12 3Q-4 -7 6 -5L8 1Q0 8 -12 3Z"/><path class="ink" d="M-11 3L-22 8" style="stroke-width:3"/><circle class="dark" cx="8" cy="-5" r="4.2"/><path class="fire" d="M11 -7Q19 -8 21 -1Q15 -3 11 -3Z"/><path class="fire" d="M7 -9Q12 -13 16 -9L11 -7Z"/><path class="ink" d="M-1 5V9M3 5V9" style="stroke-width:1.2"/></g>`;
  const frog = (x, y, s = 1) => `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s})"><path class="rf-leaf b" d="M-9 0Q-9 -8 0 -9Q8 -10 10 -4Q9 0 4 0Z"/><circle class="pap" cx="6" cy="-9" r="2"/><path class="ink" d="M-7 0h7M4 0h5" style="stroke-width:1.6"/></g>`;
  const orchid = (x, y, s = 1) => `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s})"><path class="ink" d="M0 0Q-3 -7 -9 -8M0 0Q3 -8 9 -9M0 0V-6" style="stroke-width:1.5"/><circle class="fire" cx="-9" cy="-9" r="2.6"/><circle class="fire" cx="9" cy="-10" r="2.6"/><circle class="fire" cx="0" cy="-8" r="2.6"/></g>`;
  const co2 = (x, y, op = 1) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="3.4" style="fill:var(--ink);stroke:var(--paper);stroke-width:1" opacity="${fx(op * 10) / 10}"/>`;
  clip('gf-homes', {
    title: 'Who lives here?', h: 236, tag: 'Drawn in the studio. The animals are drawn larger than life.',
    scenes: [
      { d: 9, cap: 'One rainforest, from the floor to the giants. A hornbill nests in a hole high in a trunk. Orchids and ants live on the branches. A frog hides among wet leaves on the ground.', hold: 0.97,
        draw: (p, K, t) => F().rainforest({ bare: true, t })
          + '<ellipse class="dark" cx="262" cy="86" rx="3.4" ry="5"/>' + hornbill(K.lerp(352, 281, K.ease(K.seg(p, 0.02, 0.22))), 84 + 3 * Math.sin(t * 2) * (1 - K.seg(p, 0.18, 0.22)), 0.9, -1) + pill(200, 84, 'a hornbill', K.seg(p, 0.16, 0.24))
          + (p > 0.28 ? orchid(140, 104, 1) + orchid(186, 110, 0.9) : '') + pill(162, 134, 'orchids and ants', K.seg(p, 0.32, 0.42))
          + (p > 0.52 ? frog(66 + 10 * Math.floor(K.seg(p, 0.6, 0.9) * 3), 213, 1.1) : '') + pill(92, 190, 'a frog', K.seg(p, 0.56, 0.66)) },
      { d: 9, cap: 'A mangrove at high tide. Young fish slip in between the roots, where bigger fish cannot follow. Crabs feed on fallen leaves. When the fish have grown, many swim out to sea.', hold: 0.97,
        draw: (p, K, t) => {
          let g = `<rect class="sky" width="340" height="236"/>${F().mtree('prop', 214, () => 196, 2.1)}<path class="rf-water" d="M-2 118H342V196H-2Z"/>` + K.waves(t, 115, 128).replace(/class="wv"/g, 'class="gg-wv"') + '<path class="rf-mud" d="M-2 196H342V238H-2Z"/>';
          [[0, 172, 0.5], [0.08, 184, 0.45], [0.15, 164, 0.48], [0.22, 178, 0.42]].forEach(([d, y, s], i) => { g += K.fish(K.lerp(-16, 206 + i * 13, K.ease(K.seg(p, 0.05 + d, 0.42 + d))), y + 2 * Math.sin(t * 3 + i), s, 1); });
          const b = K.ease(K.seg(p, 0.3, 0.6)), back = K.ease(K.seg(p, 0.72, 0.98));
          g += K.fish(back > 0 ? K.lerp(118, -50, back) : K.lerp(-40, 118, b), 150, 1.35, back > 0 ? -1 : 1);
          g += crab(272 + 5 * Math.sin(t), 195);
          return g + pill(214, 222, 'young fish between the roots', K.seg(p, 0.44, 0.54)) + pill(86, 142, 'a bigger fish', K.seg(p, 0.6, 0.66) * (1 - K.seg(p, 0.72, 0.76)));
        } },
    ],
  });

  clip('gf-carbon', {
    title: 'Where the carbon goes', h: 236, tag: 'Drawn in the studio. The dark dots stand for carbon.',
    scenes: [
      { d: 8, cap: 'Carbon dioxide from the air goes into a leaf. In sunlight the leaf makes food from it. The carbon is now part of the tree: its leaves, its wood and its roots.', hold: 0.95,
        draw: (p, K, t) => {
          let g = G().treeflow({ t, arrows: false });
          for (let i = 0; i < 9; i++) { const s = 0.04 + i * 0.07, u = K.seg(p, s, s + 0.36), q = K.along([[-6, 60 + i * 9], [136, 78 + (i % 3) * 8], [170, 96], [170, 104 + i * 7]], u); if (u > 0) g += co2(q[0] + (u === 1 ? ((i * 5) % 9) - 4 : 0), q[1]); }
          return g + pill(62, 158, 'carbon dioxide', K.seg(p, 0.06, 0.16)) + pill(262, 142, 'carbon in the wood', K.seg(p, 0.72, 0.84));
        } },
      { d: 8, cap: 'In a rainforest, fallen leaves rot within months on the warm, damp ground. Most of their carbon goes back into the air. What stays is mainly in the living trees.', hold: 0.95,
        draw: (p, K, t) => {
          const GR = 196; let g = '<rect class="sky" width="340" height="236"/>' + F().rtree(84, GR, 150, 46, 28, { w: 9, butt: true, cls: '', n: 10, seed: 3 }) + F().rtree(262, GR, 128, 42, 26, { w: 8, butt: true, cls: 'b', n: 10, seed: 6 }) + `<path class="rf-soil" d="M-2 ${GR}H342V238H-2Z"/>`;
          for (let i = 0; i < 7; i++) {
            const s = i * 0.05, d = K.ease(K.seg(p, s, s + 0.3)), x = 130 + i * 13, r = K.seg(p, 0.42 + s, 0.62 + s);
            if (r < 1) g += `<ellipse class="gv-litter" cx="${fx(x + 6 * Math.sin(p * 9 + i) * (1 - d))}" cy="${fx(K.lerp(66, GR - 2, d))}" rx="${fx(6 * (1 - 0.7 * r))}" ry="${fx(2.6 * (1 - 0.5 * r))}"/>`;
            const u = K.seg(p, 0.5 + s, 0.86 + s * 0.4); if (u > 0) g += co2(x + 5 * Math.sin(u * 7 + i), K.lerp(GR - 6, 30, u), 1 - K.seg(u, 0.85, 1));
          }
          return g + pill(172, 22, 'back into the air', K.seg(p, 0.66, 0.78));
        } },
      { d: 9, cap: 'In a mangrove, leaves and roots are buried in mud with almost no oxygen. They rot very slowly there. Year after year, the mud keeps more of the carbon.', hold: 0.95,
        draw: (p, K, t) => {
          let g = `<rect class="sky" width="340" height="236"/>${F().mtree('prop', 170, () => 150, 1.35)}<path class="rf-mud" d="M-2 150H342V238H-2Z"/>`;
          for (let i = 0; i < 15; i++) {
            const s = (i % 5) * 0.04 + Math.floor(i / 5) * 0.27, u = K.ease(K.seg(p, s, s + 0.2)), dep = 226 - Math.floor(i / 5) * 24, x = 40 + (i % 5) * 64 + (Math.floor(i / 5) % 2) * 22;
            if (u > 0) g += `<ellipse class="gv-litter" cx="${fx(x)}" cy="${fx(K.lerp(92, dep, u))}" rx="6.5" ry="2.7" transform="rotate(${(i * 31) % 50 - 25} ${fx(x)} ${fx(K.lerp(92, dep, u))})"/>` + (u === 1 ? co2(x + 13, dep) : '');
          }
          return g + pill(62, 60, 'leaves fall', K.seg(p, 0.05, 0.12)) + pill(268, 114, 'almost no oxygen below', K.seg(p, 0.5, 0.6));
        } },
    ],
  });

  // A longhouse, seen from the side; n rooms.
  const longhouse = (K, x, y, n, w = 34) => {
    const L = n * w; let g = '<path class="gv-post" d="';
    for (let i = 0; i <= n; i++) g += `M${fx(x + i * w)} ${y - 18}V${y}`;
    g += `"/><rect class="gv-wall" x="${x - 4}" y="${y - 44}" width="${L + 8}" height="27"/><path class="gv-roof" d="M${x - 14} ${y - 42}L${x + 6} ${y - 72}H${x + L - 6}L${x + L + 14} ${y - 42}Z"/><path class="thin" d="`;
    for (let i = 1; i < n; i++) g += `M${fx(x + i * w)} ${y - 42}V${y - 17}`;
    return g + `"/><path class="ink" d="M${x - 4} ${y - 17}L${x - 20} ${y}M${x - 9} ${y - 12}h6M${x - 14} ${y - 6}h6" style="stroke-width:1.5"/>`;
  };
  clip('gf-house', {
    title: 'A village under one roof', h: 236, tag: 'Drawn in the studio from accounts of Iban longhouses in Borneo.',
    scenes: [
      { d: 8, cap: 'A longhouse by a river in Borneo, raised off the ground on posts. Each family has its own rooms. Along the front runs one long gallery that they all share.', hold: 0.95,
        draw: (p, K, t) => {
          const Y = 176; let g = '<rect class="sky" width="340" height="236"/>' + [[14, 92], [326, 100], [292, 84]].map(([x, h], i) => F().rtree(x, Y, h, 22, 15, { w: 5, cls: i % 2 ? 'b' : '', seed: i + 3 })).join('');
          g += `<path class="rf-soil" d="M-2 ${Y}H342V204H-2Z"/><path class="rf-water" d="M-2 202H342V238H-2Z"/>` + K.waves(t, 206, 236).replace(/class="wv"/g, 'class="gg-wv"') + longhouse(K, 56, Y, 6);
          for (let i = 0; i < 6; i++) { const s = K.seg(p, 0.1 + i * 0.07, 0.18 + i * 0.07); if (s > 0) g += `<g opacity="${fx(s * 10) / 10}">${K.person(73 + i * 34, Y - 18, 0.62, { robe: i % 2 === 1 })}</g>`; }
          return g + pill(158, 88, 'many families, one roof', K.seg(p, 0.6, 0.72));
        } },
      { d: 7.5, cap: 'The house itself came out of the forest. So did the boats, and the mats and baskets that people plaited.', hold: 0.95,
        draw: (p, K, t) => {
          const Y = 176, u = K.ease(K.seg(p, 0.05, 0.6)); let g = '<rect class="sky" width="340" height="236"/>' + [[20, 96], [52, 112], [84, 90]].map(([x, h], i) => F().rtree(x, Y, h, 22, 15, { w: 5, cls: i % 2 ? 'b' : '', seed: i + 1 })).join('');
          g += `<path class="rf-soil" d="M-2 ${Y}H342V204H-2Z"/><path class="rf-water" d="M-2 202H342V238H-2Z"/>` + longhouse(K, 176, Y, 4, 32);
          const x = K.lerp(84, 118, u); g += K.person(x, Y, 0.86, { step: u < 1 ? t * 4 : 0 }) + K.person(x + 34, Y, 0.86, { step: u < 1 ? t * 4 + 1 : 0 }) + `<rect class="rf-trunk" x="${fx(x - 12)}" y="${Y - 24}" width="60" height="6" rx="3"/>`;
          return g + K.boat(262, 218, 0.9, 1, { crew: 0 }) + pill(74, 40, 'timber', K.seg(p, 0.1, 0.2)) + pill(240, 90, 'a new house', K.seg(p, 0.55, 0.66)) + pill(196, 224, 'a boat', K.seg(p, 0.7, 0.8));
        } },
      { d: 9, cap: 'They divided the land around it. Each family farmed its own fields. In a wider area, all might look for food. And one part was kept as a forest reserve, for everyone.', hold: 0.97,
        draw: (p, K) => {
          const k = p < 0.3 ? 1 : p < 0.6 ? 2 : 3; let g = '<rect class="gg-mapl" width="340" height="236"/>';
          const tr = (x, y, i) => `<circle class="gg-leaf" cx="${x}" cy="${y}" r="${7 + (i % 3)}"/>`;
          if (k >= 2) g += [[126, 34], [150, 58], [118, 74], [168, 88], [138, 104], [184, 40], [196, 74], [128, 138], [160, 132]].map(([x, y], i) => tr(x, y, i)).join('');
          if (k >= 3) g += `<rect class="rf-band" x="222" y="18" width="104" height="122" rx="8"/>` + Array.from({ length: 20 }, (_, i) => tr(236 + (i % 4) * 25 + (Math.floor(i / 4) % 2) * 5, 34 + Math.floor(i / 4) * 23, i)).join('');
          for (let i = 0; i < 4; i++) g += `<rect class="gg-field" x="${16 + (i % 2) * 42}" y="${40 + Math.floor(i / 2) * 42}" width="38" height="38"/>`;
          g += '<path class="rf-water" d="M-2 196Q90 182 170 198T342 190V238H-2Z"/><rect class="gv-roof" x="118" y="168" width="110" height="13"/>' + CK.text(173, 160, 'longhouse', 'lab') + CK.text(56, 30, 'fields', 'lab');
          return g + pill(150, 22, 'shared for food', k >= 2 ? 1 : 0) + pill(274, 156, 'forest reserve', k >= 3 ? 1 : 0) + CK.text(300, 220, 'river', 'lab2');
        } },
    ],
  });

  // One creek and four people. lv: the water; the creek is on the left, the trees on the right.
  const creek = (K, t, trees = true) => `<rect class="sky" width="340" height="236"/>${trees ? F().mtree('prop', 206, () => 178, 1.2) + F().mtree('prop', 284, () => 176, 1.35) : ''}<path class="rf-water" d="M-2 168H132L108 238H-2Z"/>` + K.waves(t, 172, 196, 0, 110).replace(/class="wv"/g, 'class="gg-wv"') + '<path class="rf-mud" d="M130 178H342V238H96Z"/>';
  clip('gf-uscrab', { title: 'The creek, seen by a crab catcher', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“I set my traps by the roots at low tide and lift them the next day. The small crabs go back. The trees feed the crabs, and the crabs feed us.”', hold: 0.9,
      draw: (p, K, t) => creek(K, t) + K.person(K.lerp(142, 164, K.ease(p)), 184, 1.1, { arms: 'give', step: p < 0.9 ? t * 2 : 0 }) + '<path class="gv-roof" d="M178 176h20l-3 10h-14Z"/>' + crab(232 + 4 * Math.sin(t), 186) + crab(258 - 4 * Math.sin(t * 1.4), 190) + (p > 0.5 ? crab(K.lerp(196, 120, K.ease(K.seg(p, 0.5, 0.95))), 196) : '') } ] });
  clip('gf-usfarm', { title: 'The creek, seen by a prawn farmer', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 8, cap: '“Prawns sell for a good price. The tide will fill my ponds, if I can dig them here. The trees would have to go. But I could pay for school, and hire six neighbours.”', hold: 0.9,
      draw: (p, K, t) => { const u = K.ease(K.seg(p, 0.35, 0.65)); return creek(K, t, false) + (u < 1 ? `<g opacity="${fx((1 - u) * 10) / 10}">${F().mtree('prop', 206, () => 178, 1.2)}${F().mtree('prop', 284, () => 176, 1.35)}</g>` : '') + '<path class="rf-mud" d="M130 178H342V238H96Z"/>' + (u > 0 ? `<g opacity="${fx(u * 10) / 10}"><rect class="rf-water" x="178" y="188" width="70" height="18" rx="3"/><rect class="rf-water" x="256" y="188" width="70" height="18" rx="3"/><rect class="rf-water" x="178" y="212" width="70" height="18" rx="3"/><rect class="rf-water" x="256" y="212" width="70" height="18" rx="3"/></g>` : '') + K.person(150, 186, 1.1, { arms: 'point' }) + pill(252, 172, 'ponds', K.seg(p, 0.7, 0.8)); } } ] });
  clip('gf-ushome', { title: 'The creek, seen from a stilt house', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“My grandfather cut these posts. The tide comes in under the floor and goes out again. When a storm blows from the sea, the trees take the worst of it before it reaches us.”', hold: 0.9,
      draw: (p, K, t) => creek(K, t) + `<path class="gv-post" d="M30 142V${200}M56 142V204M82 142V204M106 142V198"/><rect class="gv-wall" x="24" y="112" width="88" height="31"/><path class="gv-roof" d="M14 114L34 88H102L122 114Z"/><rect class="dark" x="58" y="120" width="16" height="23" style="opacity:.6"/>` + K.person(94, 142, 0.8, { arms: 'wave' }) + '<path class="ink" d="M112 143H150L158 182" style="stroke-width:2;fill:none"/>' } ] });
  clip('gf-uswalk', { title: 'The creek, seen by a guide', h: 236, tag: 'An imagined view, drawn in the studio.', scenes: [
    { d: 7, cap: '“I bring people here on a raised boardwalk, so that no one treads on the roots. They pay to look, and they take home photographs. The trees must stay, or nobody will come.”', hold: 0.9,
      draw: (p, K, t) => { const x = K.lerp(128, 176, K.ease(p)); return creek(K, t) + '<path class="gv-post" d="M128 158V186M172 158V190M216 158V188M260 158V190M304 158V188"/><path class="ink" d="M112 157H342" style="stroke-width:4"/><path class="thin" d="M112 141H342M128 141V157M172 141V157M216 141V157M260 141V157M304 141V157"/>' + K.person(x + 46, 156, 0.95, { arms: 'point', step: t * 2 }) + K.person(x + 14, 156, 0.8, { step: t * 2 + 1 }) + K.person(x - 8, 156, 0.72, { step: t * 2 + 2, robe: true }) + K.bird(K.lerp(330, 240, K.ease(p)), 60, 0.9, -1); } } ] });

  const USERS = [
    { name: 'A crab catcher', clip: 'gf-uscrab', facts: [['Takes', 'Grown crabs, a few each week'], ['Gets', 'Food, and some to sell']] },
    { name: 'A prawn farmer', clip: 'gf-usfarm', facts: [['Takes', 'The land itself, for ponds'], ['Gets', 'Prawns to sell, and work for others']] },
    { name: 'A family in a stilt house', clip: 'gf-ushome', facts: [['Takes', 'Wood for posts and for cooking'], ['Gets', 'A home, and shelter from storms']] },
    { name: 'A guide', clip: 'gf-uswalk', facts: [['Takes', 'Nothing but photographs'], ['Gets', 'Pay from visitors']] },
  ];

  S.topic({
    id: 'g-forest', subject: 'geography', floor: 1,
    unit: 'Sec 1: Thematic Question 1, Topic 1.2',
    blurb: 'Two forests of the hot, wet tropics: the rainforest on land and the mangrove at the edge of the sea. What they are like, where they grow, what they do for the Earth, and how people live from them.',
    coming: ['When forests are cleared', 'Looking after forests'],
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
      { y: 'Every day', title: 'What the forests do', lesson: 'do', clip: 'gf-glance', scene: 5,
        text: 'They are homes to a great many living things. They store carbon, give out oxygen, and protect the soil and the coast.' },
      { y: 'Jurong, 1951', title: 'Living from the mangrove', lesson: 'people', clip: 'gf-glance', scene: 6,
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

      {
        id: 'do', title: 'What forests do', mins: 11, ideas: ['lg-forfn'],
        goal: 'Find out what the two forests do for the living things in them, for the air, for the soil and for the coast, and test some famous claims about them.',
        screens: [
          { type: 'choice', title: 'A tree full of homes',
            text: `A ${term('habitat')} is the natural home of a living thing. A forest holds thousands of them, so a great variety of life fits in. That variety is ${term('biodiversity')}. About half of the world’s kinds of plants and animals live in rainforests.`,
            fig: { type: 'clip', clip: 'gf-homes' },
            ask: 'Loggers take one giant tree out of a rainforest and leave the rest standing. What is lost with it?',
            options: ['Homes at every height, from roots to crown', 'Very little, for the animals can move next door', 'One whole species, for no two trees are alike', 'Only the animals on it at the time it fell'], answer: 0,
            wrong: { 1: 'Can an orchid move? And who already lives in the next tree?', 2: 'There are probably more of its kind farther off. What else lived on this one?', 3: 'Some animals were out looking for food. What will they find when they come back?' },
            hint: 'Look at where the living things are in the first scene.',
            why: 'The hornbill, the orchids, the ants and the frog each use a different part of the tree. Orchids cannot move at all, and the hornbill needs another trunk with a hole in it. One tree is many habitats.' },
          { type: 'widget', title: 'One tree, four labels',
            text: `In sunlight, leaves take in carbon dioxide and water and make food. This is ${term('photosynthesis')}, and it gives out oxygen. The carbon becomes part of the tree, and some ends up in the ground. Holding it there is ${term('carbon storage')}.`,
            ask: 'Give each number its label.',
            widget: { type: 'airflow', goal: { label: true } },
            why: 'This is a schematic diagram: it leaves out most of the detail, and shows with arrows and labels how the parts are linked. Gases go in and out at the leaves. The carbon stays, in the wood and in the mud.' },
          { type: 'choice', title: 'When the leaf falls',
            text: 'Carbon does not stay in a leaf for ever. Follow it into a tree, and then down to the ground in each of the two forests.',
            fig: { type: 'clip', clip: 'gf-carbon' },
            ask: 'Why does so much carbon build up in a mangrove’s mud?',
            options: ['Dead leaves and roots rot very slowly in it', 'Mangrove leaves take in no carbon dioxide', 'High tides carry the dead leaves out to sea', 'The mud makes new carbon as it dries out'], answer: 0,
            wrong: { 1: 'Watch the first scene again. That tree is a mangrove. What went into it?', 2: 'Some leaves do float away. Would that put more carbon into the mud, or less?', 3: 'Where had the carbon been before it reached the mud?' },
            hint: 'Compare what happens to the fallen leaves in the second scene and in the third.',
            why: 'Most of the living things that rot leaves need oxygen, and this mud has almost none. So the carbon stays buried, and more is added each year. Hectare for hectare, mangroves hold three to four times as much carbon as other tropical forests.' },
          { type: 'number', title: 'How much is that?',
            text: 'In 2014, researchers from the National University of Singapore reported that Singapore’s mangroves, 960 hectares of them, hold about 450,000 tonnes of carbon.',
            ask: 'On average, how many tonnes does each hectare hold? Give the nearest whole number.', answer: 469, tol: 1, unit: 'tonnes',
            hint: 'Share the carbon out equally among the hectares.', hint2: '450,000 ÷ 960.',
            why: '450,000 ÷ 960 = 468.75, so about 469 tonnes. The mangroves that hold it cover only a little more than 1% of Singapore’s land.' },
          { type: 'choice', title: 'The lungs of the Earth?',
            text: ['Here is a claim you will often meet: “The Amazon makes a quarter of the oxygen we breathe. Lose it, and we suffocate.”', 'Now add one fact. The plants, animals and decomposers of a forest all take in oxygen too, day and night, to stay alive.'],
            ask: 'Which is the best reply to the claim?',
            options: ['The forest uses about as much oxygen as it gives out', 'The forest gives out no oxygen, only carbon dioxide', 'The claim must be right, since so many people make it', 'The claim is false, so the forest is not worth keeping'], answer: 0,
            wrong: { 1: 'Look back at label 2 on the tree. What was leaving the leaves?', 2: 'Many people can repeat the same mistake. What does the added fact do to the sum?', 3: 'One bad reason has gone. What other reasons have you met in this lesson?' },
            hint: 'Do the sum: what the forest gives out, less what it takes in.',
            why: 'Forests do give out oxygen. Over a year they also use up about as much, so the Amazon adds almost none to the air as a whole. The reasons that hold are the life in it and the carbon it stores. When you argue for a forest, use those.' },
          { type: 'widget', title: 'The same storm, three times',
            text: `Heavy rain can wash the soil off a hillside. When water, wind or waves wear land away, it is called ${term('erosion')}. Here is one hill with three plots on it, and a stream at its foot.`,
            ask: 'Let it rain on all three. Compare the streams.',
            widget: { type: 'rainhill', goal: { all: true } },
            why: 'Trees with bare ground under them helped much less than you might expect. A drop that falls 8 m from a crown lands at full speed again. On a forest floor the dead leaves take the blow and let the water sink in, and roots hold the soil together.' },
          { type: 'choice', title: 'A very tidy orchard',
            text: 'A farmer grows fruit trees on a slope and has the ground beneath them swept clean every week. After each storm, the stream below runs brown.',
            ask: 'Which change would protect the soil best, and at the least cost?',
            options: ['Stop sweeping up the fallen leaves', 'Cut the lowest branches off the trees', 'Water the ground well before a storm', 'Change to trees with taller trunks'], answer: 0,
            wrong: { 1: 'That takes away cover. What will the rain land on?', 2: 'Wet soil can take in less water. Where will the rest of it go?', 3: 'How fast would the drops be going by the time they landed?' },
            hint: 'Which of the three plots does this orchard look like? What did the best plot have that it lacks?',
            why: 'The orchard already has crowns and roots. Its ground is bare. Fallen leaves cost nothing, and they do here what they do on a forest floor.' },
          { type: 'widget', title: 'How wide a belt?',
            text: 'Waves erode a coast as rain erodes a hill. The trunks and roots of a mangrove slow the water, and every row of trees takes some of its energy.',
            ask: 'This village can cope with 40% of the wave energy. Find the narrowest belt that brings it down to 40% or less.',
            widget: { type: 'belt', goal: { max: 40 } },
            why: 'About 140 m, in this model. Each 100 m takes out half of the energy that is left, so the first rows do the most. The slow water between the roots also drops its mud, and that builds the shore up.' },
          { type: 'choice', title: 'Safe from every wave?',
            text: 'In 2004 a tsunami struck the coast of Sri Lanka. Two villages there were compared later. In one, nearly 6,000 people died. In the other, which had dense mangrove and scrub forest beside it, two people died. Many said that the trees had saved it.',
            ask: 'What should a careful geographer ask before agreeing?',
            options: ['Were the two coasts, and the waves that reached them, alike?', 'How much would it cost to plant mangroves on every coast?', 'Which country in the world has the most mangroves today?', 'Did the two villages catch the same kinds of fish at sea?'], answer: 0,
            wrong: { 1: 'That matters later, for planning. Does it test whether the trees made the difference?', 2: 'Would the answer tell you anything about these two villages?', 3: 'Could fishing explain why one village lost so many more people?' },
            hint: 'To say that the trees made the difference, what else would have to be the same?',
            why: 'The Food and Agriculture Organization of the United Nations gave this warning. The height of the wave, the shape of the coast and the width of the forest all matter, and a tsunami can uproot trees. Mangroves do protect a coast. Two villages alone cannot show how much.' },
          { type: 'sort', title: 'Which job is it doing?',
            text: 'Five things that someone noticed in or near a forest.',
            ask: 'What is the forest doing in each?', bins: ['Giving a habitat', 'Storing carbon', 'Protecting soil', 'Protecting a coast'],
            items: [['Young prawns hide among prop roots', 0], ['A stream below the hill runs clear after a storm', 2], ['Old leaves lie deep in airless mud', 1], ['The water behind the trees is calm on a windy day', 3], ['A trunk grows a little thicker each year', 1]],
            hint: 'Ask what would change if the trees were not there: who would lose a home, or what would move?',
            why: 'The trunk is easy to miss. New wood is made from carbon that was in the air. One forest does all four of these jobs at the same time.' },
          { type: 'choice', title: 'Fifty for fifty',
            text: 'A new road needs the land under 50 old rainforest trees. The builders promise to plant 50 young trees along the road, all of one kind. “Fifty for fifty,” they say. “Nothing is lost.”',
            ask: 'What does “fifty for fifty” leave out?',
            options: ['The carbon and the homes in the old trees', 'The oxygen, which young trees cannot give out', 'The number of trees, which will go down', 'The light, which young trees do not need'], answer: 0,
            wrong: { 1: 'Do young trees have leaves? What do leaves do in sunlight?', 2: 'Count them again: fifty go, fifty come.', 3: 'A young tree makes food too. What does it need for that?' },
            hint: 'What does an old tree have that a sapling has hardly begun to make?',
            why: 'A count of trees hides what each tree does. A sapling holds little carbon and is home to very little, and one kind of tree suits only some animals. It would take many decades to make up the difference.' },
        ],
        takeaways: [
          'Rainforests and mangroves are habitats with a very high biodiversity. In a mangrove, young fish and crabs shelter among the roots.',
          'By photosynthesis, forests take in carbon dioxide, give out oxygen and store carbon. Mangrove mud holds a great deal, because dead leaves rot so slowly in it.',
          'Forests protect land from erosion. Dead leaves and roots protect the soil on a slope, and mangrove roots take energy from waves on a coast.',
        ],
        say: { prompt: 'Explain how a tropical rainforest protects the soil on a hillside from erosion.',
          ref: 'When rain falls on bare soil, the drops loosen it and the water running downhill carries it away. In a rainforest the leaves of the trees catch the rain first. More important, the ground is covered by dead leaves. They take the blow of the drops and soak up water, so more of it sinks in and less runs over the surface. The roots of the trees also hold the soil together. So little soil is washed into the rivers.' },
      },

      {
        id: 'people', title: 'People and the forest', mins: 11, ideas: ['lg-foruse'],
        goal: 'See the many ways in which people live from the two forests, hear from four people who want different things from one creek, and work out how much can be taken so that it lasts.',
        screens: [
          { type: 'widget', title: 'One land, seven uses',
            text: 'People have lived with these forests for a very long time. This is an imagined land, from the hills to the sea.',
            ask: 'Tap all seven numbers. Who is there, and what does the forest give them?',
            widget: { type: 'foruse', goal: { visit: true } },
            why: `The seven uses make four groups: places of ${term('habitation')}, where people live; ${term('raw materials')}; ${term('recreation')}; and food. Most of the seven leave the trees standing. The mine and the ponds do not.` },
          { type: 'sort', title: 'Four kinds of use',
            text: 'Raw materials are things taken from nature to be made into something else. Recreation is what people do to rest and enjoy themselves.',
            ask: 'Sort these six.', bins: ['A place to live', 'Raw materials', 'Recreation', 'Food'],
            items: [['Tree trunks sawn into planks', 1], ['A night in a tent with friends', 2], ['A family’s house on stilts over the mud', 0], ['Crabs caught at low tide', 3], ['Rattan woven into a chair', 1], ['Watching birds from a boardwalk', 2]],
            hint: 'Ask why the person came, and what they went away with.',
            why: 'A camper and a family both sleep in the forest. The camper goes home on Sunday. It is the purpose that decides the group.' },
          { type: 'choice', title: 'A village under one roof',
            text: `The Iban of Borneo have by tradition lived in ${term('longhouses')}. Watch how they built one, and how they divided the land around it.`,
            fig: { type: 'clip', clip: 'gf-house' },
            ask: 'Why keep a forest reserve that no single family owned?',
            options: ['So that there would be materials for all, year after year', 'So that each family could sell its share to an outsider', 'So that animals would stay away from the fields nearby', 'So that nobody would ever cut down a tree in Borneo'], answer: 0,
            wrong: { 1: 'If each family had a share to sell, would it still belong to everyone?', 2: 'Which part of the clip shows what the forest was used for?', 3: 'They built houses and boats of wood. Where did the wood come from?' },
            hint: 'What did the longhouse, the boats and the mats have in common?',
            why: 'Every family needed to repair a house or build a boat at some time. If one family could take whatever it liked, the best wood would soon be gone. The chief and the elders settled arguments, so the sharing had someone to look after it.' },
          { type: 'choice', title: 'The kitten and the floor',
            text: 'You met Marian Wells in the first lesson of this topic. She also wrote about the homes of the bakau cutters in Jurong.',
            fig: Object.assign({ static: true }, KITTEN),
            ask: 'What can you infer about how these homes were built?',
            options: ['The floor was raised, with open space under it', 'The floor was of hard earth, laid on the mud', 'The walls were of brick, brought from the town', 'The home had stood empty for several years'], answer: 0,
            wrong: { 1: 'What was under the kitten as it hung there?', 2: 'Does she say anything here about the walls?', 3: 'She calls them settlers. Who would keep a kitten in an empty house?' },
            hint: 'Picture the kitten. What is above it, and what is below it?',
            why: 'It fell through the floor and swung in space, so there was open space under the floor. She does not say so. You worked it out from a small detail, and that is inference. Raised floors keep a home clear of the tide and the mud.' },
          { type: 'choice', title: 'One creek, four people',
            text: 'Now an imagined creek with mangrove on its bank. Four people have plans for it. Hear all four.',
            fig: { type: 'tellers', tellers: USERS, label: 'Seen by', noun: 'view' },
            ask: 'Whose use of the creek would put an end to the other three?',
            options: ['The prawn farmer’s', 'The crab catcher’s', 'The stilt house family’s', 'The guide’s'], answer: 0, cols: 2,
            wrong: { 1: 'The small crabs go back. Are the trees still there for the others?', 2: 'They need some wood. Do they need all of it?', 3: 'What does the guide take away?' },
            hint: 'Which of them needs the ground that the trees stand on?',
            why: 'The other three need the mangrove to stay, and ponds need the ground it stands on. The farmer’s reasons are good ones all the same: school fees, and work for six neighbours. Both sides have a case, and they cannot both have this creek.' },
          { type: 'voice', title: 'Speak at the meeting', open: true, btn: 'Done',
            text: 'The village must decide whether half of the mangrove may be dug up for prawn ponds. Choose someone, and speak for them in three or four sentences.',
            event: 'A meeting in an imagined village. The question is whether half of the mangrove may be cleared for prawn ponds. Everyone may speak once.',
            topic: 'whether half of a mangrove should be cleared for prawn ponds',
            voices: [
              { name: 'The prawn farmer', note: 'You have borrowed money for the first pond. Six of your neighbours would have work.',
                model: 'I grew up on crabs, as you all did, and I do not want to lose them. But there are more of us now and no more crabs than before. With the ponds, six families would have pay every month. I am asking for half, on the landward side, and I would leave the front row for the storms.' },
              { name: 'The crab catcher', note: 'You put the small crabs back. Your best places are in the half that would go.',
                model: 'He says half, but the crabs do not know which half is theirs. They feed on the leaves of the whole place. Ponds pay the people who own them, and this creek has paid anyone with a trap and the patience to use it. If the ponds fail in ten years, will the trees be there to go back to?' },
              { name: 'A grandparent in a stilt house', note: 'You remember a storm that broke the jetty but not the houses behind the trees.',
                model: 'I have no crabs to sell and no money to lend. I have seen one big storm. It took the jetty, and it did not take the houses, because the trees stood in front of them. I would like to see the young ones earn more. Dig on dry land if you can, and leave me my trees.' },
            ],
            points: ['Says clearly what this person gains, or fears to lose', 'Gives a reason that the others could check', 'Shows that this person has heard someone else’s worry'],
            after: 'A telling in someone else’s voice is never marked. The village and its people are imagined.' },
          { type: 'widget', title: 'How many crabs?',
            text: 'Leave the ponds aside, and think about the crabs. This creek has 1,000 of them. They breed, so some can be caught each year and the creek fills up again. That works only up to a point.',
            ask: 'Try at least three numbers. Then leave it on the one that gives the most crabs in all over 20 years.',
            widget: { type: 'take', goal: { best: true } },
            why: `At 150 a year the creek gives 3,000 crabs in 20 years, with more than half its stock still there. At 300 a year it gives about half as many, because it is empty in year 6. Using a thing so that it lasts is using it ${term('sustainably')}.` },
          { type: 'choice', title: 'Never more than you need',
            text: `The Penan of Sarawak are one of the last peoples to live by hunting and gathering, though most have now settled. Their practice of ${term('molong')} is never to take more than is necessary. Their main food has been sago, from a palm.`,
            ask: 'A family finds a clump of sago palms, some tall and some small. What does molong ask of them?',
            options: ['To cut what they need now, and leave the rest', 'To cut all of it now, and store what is left over', 'To leave all of it, for no palm may be cut', 'To cut the small palms first, as they are easy'], answer: 0,
            wrong: { 1: 'What would they find when they next came this way?', 2: 'Molong speaks of what is necessary. Do they need to eat?', 3: 'What would become of the small palms if they were left alone for some years?' },
            hint: 'The practice sets a limit. Does it forbid all taking?',
            why: 'The palms that are left will be food when the family comes back. In the creek you found the limit with a graph. The Penan had a word for it.' },
          { type: 'multi', title: 'Will it be there again?',
            text: 'Some things grow back if enough is left. Others do not.',
            ask: 'Which of these could go on year after year, if people took only a little at a time?',
            options: ['Crabs from a creek', 'Rattan cut from wild plants', 'Bauxite dug from the ground', 'Fruit gathered in the forest'], answers: [0, 1, 3],
            wrong: { 2: 'Does an ore breed, or grow? What is left when it has been dug out?' },
            hint: 'Ask of each: is it alive?',
            why: 'Crabs, rattan and fruit trees make more of themselves. Bauxite does not, so even slow mining uses it up. Growing back takes time as well: wild rattan is running short in places, because it is cut faster than it grows and because its forest is cleared.' },
          { type: 'choice', title: 'Someone who has never been there',
            text: 'The Sundarbans, in Bangladesh and India, is one of the largest mangrove forests in the world. A villager goes into it to collect wild honey. A shopkeeper in the city of Kolkata, inland of the forest, has never seen it.',
            ask: 'What does the forest give the shopkeeper?',
            options: ['Some shelter from floods that storms bring', 'Nothing, since they never go there', 'Raw materials for building the shop', 'A place of habitation, like a stilt house'], answer: 0,
            wrong: { 1: 'Think back to the belt of mangrove and the village. Did the villagers have to go into the trees to be helped?', 2: 'Nothing in the story says so. What stands between Kolkata and the sea?', 3: 'Where does the shopkeeper live?' },
            hint: 'Storms come in from the sea. What do they meet before they reach the city?',
            why: 'The villager comes home with something in a jar. What the shopkeeper gets cannot be carried: trees that take some of the force out of a storm. Many people depend on a forest without knowing it, and they are easy to forget when its future is decided.' },
        ],
        takeaways: [
          'People use the two forests as places of habitation (longhouses, stilt houses), as sources of raw materials (wood, rattan, minerals), for recreation (trekking, camping) and for food (hunting and gathering, aquaculture).',
          'Some uses need the forest to stay standing. Others, such as mining and digging ponds, remove it, and so end the other uses.',
          'Living things grow back only if enough is left. Taking a little less each year can give more in the end.',
        ],
        say: { prompt: 'Describe how people depend on mangroves, with one example of each kind of use.',
          ref: 'People depend on mangroves in several ways. They live there, for example in stilt houses built over the mud, where the tide passes under the floor. They take raw materials, such as mangrove wood for posts and for fuel. They get food by catching crabs and fish among the roots, and by raising prawns in ponds, which is aquaculture. They also visit for recreation, such as walking on a boardwalk to watch birds. Some uses, like ponds, need the trees to be cleared, so they can end the others.' },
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
      { id: 'home', text: 'The two forests are <b>habitats</b> with a very high <b>biodiversity</b>. A rainforest gives homes at every height, and young fish and crabs shelter among mangrove roots.', say: 'Why can the loss of a few trees mean the loss of many kinds of living things?' },
      { id: 'carbon', text: 'By <b>photosynthesis</b>, forests take in carbon dioxide, give out oxygen and <b>store carbon</b> in wood, leaves and soil. In airless mangrove mud, dead leaves rot very slowly, so the carbon stays.', say: 'Follow the carbon from the air into a mangrove’s mud. Why does it stay there?' },
      { id: 'erosion', text: 'Forests protect land from <b>erosion</b>. Dead leaves take the blow of the rain and roots hold the soil. Mangrove trunks and roots take energy from waves, so the coast wears away less.', say: 'A hillside keeps its trees but loses its layer of dead leaves. What happens in the next storm, and why?' },
      { id: 'uses', text: 'People use the forests as places of <b>habitation</b>, for <b>raw materials</b>, for <b>recreation</b> and for <b>food</b>. Some uses leave the forest standing, and others, such as mines and ponds, remove it.', say: 'Give one example of each of the four ways in which people use the two forests.' },
      { id: 'last', text: 'Living things taken from a forest grow back only if enough are left. A smaller catch each year can give <b>more in the end</b> than a large one.', say: 'Why might catching fewer crabs each year give a village more crabs over 20 years?' },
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
      { term: 'habitat', def: 'The natural home of a plant or an animal.' },
      { term: 'biodiversity', def: 'The variety of living things in a place.' },
      { term: 'photosynthesis', def: 'How plants make food in sunlight from carbon dioxide and water, giving out oxygen.' },
      { term: 'carbon storage', def: 'Holding carbon taken from the air, in wood, leaves, roots and soil.' },
      { term: 'erosion', def: 'The wearing away of land by water, waves or wind.' },
      { term: 'habitation', def: 'Living in a place.' },
      { term: 'longhouse', def: 'A long building on posts in which many families live side by side under one roof.' },
      { term: 'stilt house', def: 'A house raised on posts above water, mud or ground that floods.' },
      { term: 'raw material', def: 'Something taken from nature to be made into something else, such as wood or an ore.' },
      { term: 'recreation', def: 'What people do to rest and enjoy themselves.' },
      { term: 'hunting and gathering', def: 'Living on wild animals and wild plants, without farming.' },
      { term: 'aquaculture', def: 'Raising fish, prawns, crabs or other water animals and plants for food.' },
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
      { lesson: 'do', type: 'order', ask: 'Follow some carbon into a mangrove’s mud. Put the steps in order.',
        items: ['Carbon dioxide enters a leaf', 'The carbon becomes part of the leaf', 'The leaf dies and falls', 'Mud covers it, and it hardly rots'],
        why: 'The carbon came from the air. In airless mud the leaf rots so slowly that its carbon stays there for a very long time.' },
      { lesson: 'do', type: 'choice', ask: 'Two slopes have the same trees. On one, villagers collect all the dead leaves for fuel. Which slope loses more soil in a storm?',
        options: ['The one with no dead leaves', 'The one with its dead leaves', 'Neither, for the crowns stop all the rain', 'Neither, for the roots are the same'], answer: 0,
        why: 'Drops that fall from high crowns land hard. Without dead leaves they hit bare soil and loosen it, and the water runs off with it.' },
      { lesson: 'do', type: 'choice', ask: 'A hotel clears a belt of mangrove to open up its view of the sea. What is most likely to happen to its shore?',
        options: ['Waves wear it away faster', 'Mud builds up on it faster', 'It becomes a rainforest', 'It gets less salty'], answer: 0,
        why: 'The trunks and roots used to take energy from the waves and hold the mud. Without them the waves reach the shore at full strength.' },
      { lesson: 'people', type: 'choice', ask: 'Which of these is aquaculture?',
        options: ['Raising prawns in ponds', 'Catching wild crabs in traps', 'Growing rice in wet fields', 'Fishing from a boat at sea'], answer: 0,
        why: 'In aquaculture the animals are raised by people, as on a farm. Trapping crabs and fishing at sea take wild animals.' },
      { lesson: 'people', type: 'multi', ask: 'Which of these uses leave a mangrove standing?',
        options: ['Catching crabs at low tide', 'Walking on a raised boardwalk', 'Digging ponds for prawns', 'Filling in the mud to build a port'], answers: [0, 1],
        why: 'The first two use the forest as it is. Ponds and ports need the ground it stands on, so the trees go.' },
      { lesson: 'people', type: 'choice', ask: 'A village’s catch of wild crabs is large for five years, and then falls to almost nothing. Which is the likeliest reason?',
        options: ['More were caught each year than grew back', 'Too few were caught, so the crabs grew old', 'The crabs learnt how to stay out of the traps', 'The mangrove’s mud had filled up with carbon'], answer: 0,
        why: 'Each year fewer crabs were left to breed, so fewer grew back. A smaller catch from the start could have gone on for much longer.' },
    ],

    explain: [
      { q: 'Describe the structure of a tropical rainforest, and explain why few plants grow on the forest floor.', marks: 4,
        points: ['It has distinct layers: undergrowth, canopy and emergent', 'The canopy is formed by the crowns of tall trees, which meet like a roof', 'A few emergent trees stand above the canopy', 'The canopy takes most of the sunlight, so very little reaches the floor for plants to make food'],
        model: 'A tropical rainforest has three distinct layers. The undergrowth, at the bottom, has ferns, shrubs and young trees. Above it is the canopy, where the crowns of tall trees meet and form a roof. A few emergent trees stand higher than the canopy. The canopy takes most of the sunlight, and only about 2% reaches the ground. Plants need light to make food by photosynthesis, so few can grow on the forest floor.' },
      { q: 'Explain how mangrove trees are adapted to the conditions of a tropical coast.', marks: 4,
        points: ['Problem: the mud is waterlogged and has almost no oxygen', 'Adaptation: aerial roots, such as pencil roots, take in oxygen from the air at low tide', 'Problem: the water is salty, or the mud is soft and moved by tides', 'Adaptation: salt secreting leaves or salt excluding roots, or prop roots that hold the tree in place'],
        model: 'The mud of a tropical coast is full of water and has almost no oxygen. Mangrove trees have aerial roots, such as pencil roots, that stand above the mud and take in oxygen from the air at low tide. The water is also salty, which would kill most trees. Some mangroves have salt excluding roots, which keep most of the salt out, and others have salt secreting leaves, which push it out. Prop roots spread wide and hold the tree up in the soft mud when tides and waves pull at it.' },
      { q: 'Explain how mangroves help the environment. Refer to the air and to the coast in your answer.', marks: 4,
        points: ['Mangroves take in carbon dioxide and give out oxygen by photosynthesis', 'They store the carbon in their wood, and in mud where dead leaves rot slowly', 'Their trunks and roots slow the waves and take away some of their energy', 'So less of the coast is eroded, or mud settles between the roots and builds it up'],
        model: 'Mangrove trees take in carbon dioxide from the air by photosynthesis and give out oxygen. The carbon is stored in their wood, and also in the mud, where dead leaves and roots rot very slowly because there is almost no oxygen. This keeps carbon out of the air. On the coast, the trunks and roots stand in the way of the waves and take away some of their energy. Weaker waves wear away less of the land, and mud settles in the quiet water between the roots, so the coast is protected from erosion.' },
      { q: 'Using examples, describe how people use tropical rainforests and mangroves.', marks: 4,
        points: ['As places to live, such as longhouses or stilt houses', 'For raw materials, such as wood, rattan or minerals', 'For recreation, such as trekking, camping or walking on a boardwalk', 'For food, by hunting and gathering or by aquaculture'],
        model: 'People live in and beside these forests. In Borneo, many families may share one longhouse in the rainforest, and on some coasts people live in stilt houses above the mud. The forests also give raw materials, such as wood for building and bauxite from under the ground. People visit them for recreation, for example to trek and camp in a rainforest. They are a source of food as well: some people hunt and gather in the rainforest, and others raise prawns in ponds on mangrove coasts, which is called aquaculture.' },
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
      { title: 'Rain on a hillside', intro: 'One storm and three plots. Let it rain on each, and watch the stream.', widget: { type: 'rainhill' },
        prompts: ['Which makes more difference in this model: the crowns, or the dead leaves on the ground?', 'If you could test a fourth plot, what would be on it? What do you expect it to show?'] },
      { title: 'A belt against the waves', intro: 'Widen the mangrove, and see how much of the wave energy still reaches the village.', widget: { type: 'belt', start: 100 },
        prompts: ['How much does the first 100 m take out? How much does the second 100 m take out?', 'Will any belt in this model stop the waves completely? Why do you think so?'] },
      { title: 'A creek of crabs', intro: 'Choose how many crabs to catch each year, and let 20 years go by.', widget: { type: 'take' },
        prompts: ['What is the largest catch that still leaves crabs in the creek after 20 years?', 'If your family needed 200 crabs this year, what would you tell them?'] },
    ],
  });
})();
