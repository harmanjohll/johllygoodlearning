/* =========================================================
   Secondary Studio: Geography, Topic 1.1, Water
   Scope: MOE Lower Secondary Geography syllabus (G2/G3, 2021),
   Thematic Question 1, How can we sustainably manage natural
   resources?, and Topic 1.1, Water, taught in Sec 1.
   This file holds lessons 1 to 3:
   1 Whose river? (TQ1, GQ1 and GQ2): natural resources, renewable and
     nonrenewable; the nature centred view (the physical environment
     is valuable in itself; preservation) and the human centred view
     (valuable because something can be obtained from it; extraction,
     depletion, environmental degradation); sustainable use, the 4R's
     and technology. The syllabus asks students to "respect the
     different views people have about natural resources", so the
     lesson sees one river through three people's eyes (the tellers
     figure, as "Seen by") and ends with a voice at a town meeting.
     The GI for this topic names stakeholders (authorities,
     businesses, the public) and their roles; the lesson uses the
     word stakeholder once, for people who use or are affected by a
     resource.
   2 Where water is found (Topic 1.1, GQ1): physical states; the stores
     and their distribution; river source and mouth, freshwater,
     groundwater, soil moisture, pore and bedrock.
   3 The water cycle (GQ2, the hydrological cycle): evaporation,
     transpiration, condensation, precipitation, infiltration,
     percolation, surface runoff and groundwater flow, and why the
     supply is continuous.
   Still to come: the water budget of a catchment; floods, droughts
   and river ecosystems; how people use water, and pollution; and the
   strategies for managing water in Singapore and other countries.
   Flagged:
   - The river, its valley and its people are imagined, not a real
     place, and the clips say so. The dam is a plan, so the lesson
     asks what each person would want to know, not what happened.
     Fish that swim upstream to lay their eggs, and dams that block
     them, are a general fact, shown in a general way.
   - The shares of water are estimates, rounded, from the Wikipedia
     articles Water distribution on Earth and Fresh water (read
     19 Dec 2026): about 97.5% salt and 2.5% fresh; of the freshwater
     about 69% ice and 30% groundwater; about 0.3% of the freshwater is
     liquid on the surface, of which lakes hold 87%, swamps 11% and
     rivers 2%. Sources give slightly different figures, so the
     screens say about.
   - Singapore's rainfall (about 2,400 mm a year against a world
     average of about 1,050 mm) and its lack of natural aquifers and
     large lakes are from the Wikipedia article Water supply and
     sanitation in Singapore (read 19 Dec 2026). Aquifer is not named
     on screen; the screen says large stores of groundwater.
   - A cloud is drawn as droplets of liquid water (or ice), never as
     water vapour, which cannot be seen. That the wind carries clouds
     inland and they cool as they rise over hills is narrative, not a
     syllabus process.
   - Transpiration is taught in Lower Secondary Science (transport in
     plants), and evaporation and condensation are the changes of
     state of the particle topic; the lessons say so where they meet.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;
  const CK = window.Studio.clipKit;
  /** Register a clip, if the clip engine (widgets/clip.js) is loaded. */
  const clip = (name, def) => { if (window.Studio.clip) window.Studio.clip(name, def); };
  const G = () => window.Studio.geo;
  const IMAGINED = 'An imagined valley and its people, drawn in the studio. The river is not a real place.';

  /* ---------- one river, three views: the clips ---------- */
  // The whole valley, with a ring where this person lives or works.
  function overview(t, p, K, at, lab, anchor = 'middle') {
    const [x, y] = at, r = 9 + 3 * Math.sin(t * 3);
    return G().land({ t, inset: false }) + `<circle cx="${x}" cy="${y}" r="${K.f(r)}" style="fill:none;stroke:var(--shu);stroke-width:2.2"/>`
      + K.text(anchor === 'start' ? x + 14 : anchor === 'end' ? x - 14 : x, y - 18, lab, 'lab', anchor, K.seg(p, 0.15, 0.4));
  }
  // The flat land downstream, seen from the side: the river in its channel on the left, a field, a hut.
  function lowland(t, K, o = {}) {
    let g = `<rect class="gg-sky" width="340" height="230"/>` + K.sun(300, 30, 11, t);
    g += '<path class="land" d="M-2 230V172H22Q30 196 56 196Q82 196 90 172H342V230Z"/>';
    g += '<path class="gg-lake" d="M24 176H88Q82 192 56 192Q30 192 24 176Z"/>';
    for (let i = 0; i < 3; i++) { const x = ((40 - t * 14 + i * 22) % 66 + 66) % 66 + 24; if (x > 30 && x < 80) g += `<path class="gg-wv" d="M${K.f(x)} 181q3 -2 6 0"/>`; }
    g += K.text(56, 214, 'the river', 'lab2');
    g += `<path class="ink" d="M90 172V168M110 172V168" style="stroke-width:1.3"/>`;
    if (o.flow) for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); g += K.drop(K.lerp(84, 116, u), 168, 0.6); }
    g += K.paddy(112, 290, 166, o.grow == null ? 1 : o.grow, o.gold || 0);
    g += K.hut(316, 172, 1);
    return g;
  }
  clip('river-farmer', {
    title: 'The river, seen by a rice farmer', h: 230, tag: IMAGINED,
    scenes: [
      { d: 5, cap: 'Downstream, where the valley is flat and wide, a farmer grows wet rice beside the river.',
        draw: (p, K, t) => overview(t, p, K, [112, 147], 'rice fields') },
      { d: 6.5, cap: 'Wet rice grows standing in water for months. So the farmer leads water from the river along small channels into the fields.',
        draw: (p, K, t) => lowland(t, K, { flow: true, grow: 0.15 + 0.85 * K.ease(K.seg(p, 0.2, 1)) }) + K.person(196, 170, 1.05, { arms: 'down', bow: true }) },
      { d: 6, cap: 'The river gives the farmer a living. In a dry year it runs low, and the harvest is poor.',
        draw: (p, K, t) => lowland(t, K, { gold: K.seg(p, 0.3, 0.5) }) + K.person(196, 170, 1.05, { arms: 'out' }) + K.text(200, 120, 'harvest', 'lab2', 'middle', K.seg(p, 0.35, 0.55)) },
      { d: 6.5, cap: 'Now a company plans a dam upstream. The farmer wants to know one thing first: will the river still bring water when the rice needs it?',
        draw: (p, K, t) => {
          const u = K.ease(K.seg(p, 0, 0.45));
          return lowland(t, K, { grow: 0.5 }) + K.person(196, 170, 1.05, { arms: u > 0.95 ? 'give' : 'down', face: -1 }) + K.letter(K.lerp(-10, 186, u), K.lerp(120, 152, u), 1.1)
            + K.text(196, 112, 'a dam upstream?', 'lab k', 'middle', K.seg(p, 0.5, 0.7));
        } },
    ],
  });
  // The upper valley from the side: the river bed climbs to the right.
  const BED = [[-2, 184], [60, 180], [120, 172], [170, 162], [210, 148], [250, 128], [290, 106], [342, 86]];
  const bedAt = (x) => { for (let i = 1; i < BED.length; i++) if (x <= BED[i][0]) { const [a, b] = [BED[i - 1], BED[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return BED[BED.length - 1][1]; };
  const bedX = (y) => { for (let i = 1; i < BED.length; i++) { const [a, b] = [BED[i - 1], BED[i]]; if (y <= a[1] && y >= b[1]) return a[0] + ((b[0] - a[0]) * (a[1] - y)) / (a[1] - b[1]); } return 342; };
  const TREES = [[226, 0.7], [244, 0.8], [262, 0.75], [282, 0.85], [304, 0.8], [326, 0.75], [100, 0.7], [138, 0.65]];
  function upper(t, K, o = {}) {
    let g = `<rect class="gg-sky" width="340" height="230"/>`;
    g += `<path class="land" d="M-2 232${BED.map(([x, y]) => `L${x} ${y}`).join('')}L342 232Z"/>`;
    // The river: a thin band of water along the bed, its ripples moving downhill.
    g += `<path class="gg-river" d="${BED.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y - 2}`).join('')}" style="stroke-width:4"/>`;
    for (let i = 0; i < 9; i++) { const x = ((i * 40 - t * 26) % 360 + 360) % 360 - 10; if (x > 0 && x < 340 && !(o.dam && x > 160 && x < 182)) { const y = bedAt(x) - 2; g += `<path class="gg-flow" d="M${K.f(x)} ${K.f(y - 2)}l-6 ${K.f((bedAt(x - 6) - bedAt(x)))}"/>`; } }
    const L = o.lake == null ? null : o.lake;
    TREES.forEach(([x, s]) => { const by = bedAt(x); const under = L != null && x > 172 && by > L + 6; g += `<g opacity="${under ? 0.25 : 1}">${K.tree(x, by + 1, s)}</g>`; });
    if (L != null && L < 160) {
      const xe = bedX(L);
      g += `<path class="gg-lake" d="M174 ${K.f(L)}H${K.f(xe)}${BED.filter(([x]) => x < xe && x > 174).reverse().map(([x, y]) => `L${x} ${y}`).join('')}L174 ${bedAt(174)}Z" style="opacity:.92"/>`;
      g += K.waves(t, L + 1, Math.min(L + 14, 160), 180, Math.min(xe - 6, 330)).replace(/class="wv"/g, 'class="gg-wv"');
    }
    if (o.dam != null) g += `<g opacity="${o.damOp == null ? 1 : o.damOp}">${K.dam(174, 162, 66, o.dam)}</g>`;
    return g;
  }
  clip('river-power', {
    title: 'The river, seen by an engineer', h: 230, tag: IMAGINED,
    scenes: [
      { d: 5, cap: 'Upstream, the river falls fast through a narrow valley between steep hills.',
        draw: (p, K, t) => overview(t, p, K, [240, 106], 'the upper valley', 'end') },
      { d: 6.5, cap: 'An engineer at a power company plans a dam across the valley here. Behind it, the river would fill up into a lake.',
        draw: (p, K, t) => {
          const d = K.ease(K.seg(p, 0.1, 0.5)), l = K.ease(K.seg(p, 0.5, 1));
          return upper(t, K, { dam: d, lake: l > 0 ? K.lerp(160, 104, l) : null }) + K.person(132, 171, 1.05, { arms: 'point' }) + K.text(174, 82, 'the dam, if built', 'lab2', 'middle', K.seg(p, 0.3, 0.5));
        } },
      { d: 6.5, cap: 'Water let through the dam would turn turbines and make electricity for the town below: hydropower, with no fuel burnt.',
        draw: (p, K, t) => {
          const lit = K.seg(p, 0.35, 0.8);
          let g = upper(t, K, { dam: 1, lake: 104 }) + K.turbine(158, 168, 8, t) + K.pylon(118, 172, 1) + K.pylon(74, 180, 1);
          g += `<path class="gg-wire" d="M170 100Q146 128 118 143Q96 152 74 151Q52 152 44 140"/>`;
          g += K.blocks(4, 184, 2, lit);
          for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); const [x, y] = K.along([[170, 100], [118, 143], [74, 151], [44, 140]], u); g += `<circle cx="${K.f(x)}" cy="${K.f(y)}" r="2.6" style="fill:#E0A93B;stroke:var(--ink);stroke-width:.6"/>`; }
          return g + K.text(30, 118, 'the town', 'lab2', 'middle', K.seg(p, 0.1, 0.3));
        } },
      { d: 6.5, cap: 'To the engineer, the river is valuable for the energy in its falling water. But the new lake would cover part of the forest.',
        draw: (p, K, t) => upper(t, K, { dam: 1, lake: K.lerp(130, 100, K.ease(K.seg(p, 0, 0.7))) }) + K.person(132, 171, 1.05, { arms: 'down' })
          + K.text(262, 42, 'forest under the lake', 'lab2', 'middle', K.seg(p, 0.5, 0.75)) },
    ],
  });
  clip('river-nature', {
    title: 'The river, seen by a naturalist', h: 230, tag: IMAGINED,
    scenes: [
      { d: 5, cap: 'In the forest of the upper valley, a naturalist has counted the birds and fish along the river for twenty years.',
        draw: (p, K, t) => overview(t, p, K, [214, 122], 'the forest', 'end') },
      { d: 6.5, cap: 'Each year some fish swim upstream, against the current, to lay their eggs in the shallow water near the river’s source.',
        draw: (p, K, t) => {
          let g = upper(t, K) + K.person(52, 181, 1.05, { arms: 'give' });
          for (let i = 0; i < 3; i++) { const u = (((p * 0.9 + i * 0.22) % 1) + 1) % 1; const [x, y] = K.along(BED.map(([a, b]) => [a, b - 4]), 0.25 + 0.7 * u); g += K.fish(x, y, 0.75, 1); }
          const dv = K.seg(p, 0.55, 0.75), back = K.seg(p, 0.75, 0.95);
          return g + K.bird(K.lerp(138, 150, dv), K.lerp(118, 156, dv) - 30 * back, 1, 1, dv * (1 - back));
        } },
      { d: 6.5, cap: 'The roots of the forest hold the soil together, so the river runs clear. To the naturalist, the river and its forest are valuable in themselves, whether or not anyone uses them.',
        draw: (p, K, t) => {
          let g = upper(t, K) + K.rain(200, 336, 0, 96, t, 10, K.seg(p, 0, 0.2) * (1 - K.seg(p, 0.75, 1)));
          TREES.slice(0, 6).forEach(([x]) => { const y = bedAt(x); g += `<path class="thin" d="M${x} ${y + 2}l-6 10M${x} ${y + 2}l5 11M${x} ${y + 2}v13"/>`; });
          return g + K.person(52, 181, 1.05, { arms: 'down' });
        } },
      { d: 6.5, cap: 'A dam would block the fish on their way upstream, and its lake would drown part of the forest.',
        draw: (p, K, t) => {
          let g = upper(t, K, { dam: 1, damOp: 0.55 + 0.45 * K.seg(p, 0, 0.3) }) + K.text(174, 82, 'the dam, if built', 'lab2', 'middle');
          for (let i = 0; i < 3; i++) { const u = K.ease(K.seg(p, 0.1 + i * 0.12, 0.6 + i * 0.12)); const x = K.lerp(96 + i * 12, 160 - i * 9, u); g += K.fish(x, bedAt(x) - 4, 0.75, p > 0.8 ? -1 : 1); }
          return g + K.person(52, 181, 1.05, { arms: 'point' });
        } },
    ],
  });
  const VIEWS = [
    { name: 'A rice farmer', clip: 'river-farmer', facts: [['Who', 'A farmer who grows wet rice on the flat land downstream'], ['Uses the river for', 'Water for the fields, led along channels'], ['Lives', 'Downstream, near the river mouth']] },
    { name: 'An engineer', clip: 'river-power', facts: [['Who', 'An engineer at a power company, a business'], ['Uses the river for', 'Hydropower, if the dam is built: electricity from falling water'], ['Lives', 'In the town below']] },
    { name: 'A naturalist', clip: 'river-nature', facts: [['Who', 'A naturalist who studies the birds and fish of the upper valley'], ['Uses the river for', 'Watching and counting what lives there'], ['Lives', 'Near the forest, upstream']] },
  ];

  /* ---------- a drop's journey: the hydrological cycle ---------- */
  const lab = (K, x, y, s, op, anchor = 'start') => K.text(x, y, s, 'lab k', anchor, op);
  clip('water-cycle', {
    title: 'A drop’s journey: the hydrological cycle', h: 230,
    tag: 'A schematic diagram, drawn in the studio. It is not to scale: a real journey can take days or thousands of years.',
    scenes: [
      { d: 6, cap: 'The Sun heats the sea. Liquid water changes into water vapour, a gas you cannot see, and rises into the air: <b>evaporation</b>.',
        draw: (p, K, t) => {
          const u = K.ease(K.seg(p, 0.15, 0.85));
          return G().land({ t, cloudA: false, cloudB: false }) + K.vapour(36, 146, 20 + 80 * u, t, K.seg(p, 0.05, 0.25)) + (u < 0.2 ? K.drop(36, 152 - 30 * u, 1.1 * (1 - u * 4)) : '') + lab(K, 52, 96, 'evaporation', K.seg(p, 0.3, 0.5));
        } },
      { d: 6, cap: 'High up, the air is cooler. The water vapour cools and changes back into tiny droplets of liquid water. Billions of droplets together make a cloud: <b>condensation</b>.',
        draw: (p, K, t) => {
          const u = K.ease(K.seg(p, 0, 0.7));
          return G().land({ t, cloudA: 0.25 + 0.75 * u, cloudAOp: 0.3 + 0.7 * u, cloudB: false }) + K.vapour(36, 140, 80, t, 1 - K.seg(p, 0.3, 0.8)) + lab(K, 140, 36, 'condensation', K.seg(p, 0.35, 0.55));
        } },
      { d: 5, cap: 'The wind carries the cloud over the land. As it rises over the hills, it cools further and grows darker with water.',
        draw: (p, K, t) => {
          const u = K.ease(p), [ax, ay] = G().CLOUD_A, [bx, by] = G().CLOUD_B;
          return G().land({ t, clouds: false }) + K.cloud(K.lerp(ax, bx, u), K.lerp(ay, by, u), K.lerp(1, 1.05, u), u > 0.6);
        } },
      { d: 6, cap: 'The droplets join and grow until they are heavy enough to fall. Rain falls on the hills: <b>precipitation</b>. On the coldest peaks it falls as snow, and builds up as ice.',
        draw: (p, K, t) => {
          const u = K.seg(p, 0.15, 0.75);
          return G().land({ t, cloudA: false }) + K.rain(236, 294, 42, 100, t, 8, K.seg(p, 0, 0.15)) + (u > 0 && u < 1 ? K.drop(250, K.lerp(48, 94, K.ease(u)), 1.1) : '') + lab(K, 228, 62, 'precipitation', K.seg(p, 0.3, 0.5), 'end');
        } },
      { d: 7, cap: 'Some of the rain flows over the surface of the land, downhill into the river and the lake, and on to the sea: <b>surface runoff</b>.',
        draw: (p, K, t) => {
          const g0 = G(), path = [[250, 96], ...g0.RIVER_UP.slice(2), [170, 142], ...g0.RIVER_LO];
          const [x, y] = K.along(path, K.ease(K.seg(p, 0.05, 0.95)));
          return g0.land({ t, cloudA: false }) + K.rain(236, 294, 42, 100, t, 8, 1 - K.seg(p, 0, 0.4)) + K.drop(x, y - 5, 1.1) + lab(K, 272, 120, 'surface runoff', K.seg(p, 0.15, 0.35), 'start').replace('x="272"', 'x="226"');
        } },
      { d: 7, cap: 'Some soaks into the soil: <b>infiltration</b>. Some sinks deeper, through the tiny spaces in the rock, to the groundwater below: <b>percolation</b>.',
        draw: (p, K, t) => {
          const a = K.ease(K.seg(p, 0, 0.3)), b = K.ease(K.seg(p, 0.35, 0.55)), c = K.ease(K.seg(p, 0.6, 0.95));
          const y = p < 0.3 ? K.lerp(112, 146, a) : p < 0.6 ? K.lerp(146, 158, b) : K.lerp(158, 186, c);
          return G().land({ t, cloudA: false, cloudBOp: 0.6 }) + K.drop(110, y, 1.1) + lab(K, 124, 156, 'infiltration', K.seg(p, 0.3, 0.45)) + lab(K, 124, 186, 'percolation', K.seg(p, 0.62, 0.78));
        } },
      { d: 6.5, cap: 'Underground, the groundwater moves slowly through the rock towards the rivers and the sea: <b>groundwater flow</b>.',
        draw: (p, K, t) => {
          const [x, y] = K.along([[110, 186], [80, 192], [52, 180], [40, 166]], K.ease(K.seg(p, 0.05, 0.9)));
          return G().land({ t, cloudA: false, cloudBOp: 0.4 }) + K.drop(x, y, 1.1) + lab(K, 120, 206, 'groundwater flow', K.seg(p, 0.1, 0.3));
        } },
      { d: 6.5, cap: 'Plants take up water from the soil through their roots. Water vapour leaves through their leaves into the air: <b>transpiration</b>.',
        draw: (p, K, t) => {
          const u = K.seg(p, 0, 0.5);
          return G().land({ t, cloudA: false, cloudBOp: 0.4 }) + (u < 1 ? K.drop(217, K.lerp(140, 104, K.ease(u)), 0.9) : '') + K.vapour(217, 98, 38, t, K.seg(p, 0.45, 0.65)) + lab(K, 200, 54, 'transpiration', K.seg(p, 0.55, 0.75), 'end');
        } },
      { d: 7, cap: 'Water keeps moving between the stores. None is made and none is lost, so the supply never runs out: water is a <b>renewable</b> resource.',
        draw: (p, K, t) => {
          const g0 = G();
          let g = g0.land({ t });
          g0.PORDER.forEach((pr, i) => { const A = g0.PARROW[pr]; g += `<g opacity="${K.f(K.seg(p, i * 0.07, i * 0.07 + 0.2) * 100) / 100}">${g0.arrowSVG(A.pts, A.v)}</g>`; });
          return g;
        } },
    ],
  });

  window.Studio.topic({
    id: 'g-water', subject: 'geography', floor: 1,
    unit: 'Sec 1: Thematic Question 1, Topic 1.1',
    blurb: 'Every glass of water you drink has been sea, cloud and river many times. Who decides how a river is used, where is the world’s water, and how does it keep moving? You will see one river through three people’s eyes, find the stores of water, and follow a drop round the cycle.',
    coming: ['The water budget', 'Floods and droughts', 'People and water', 'Managing water'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'views', title: 'Whose river?', mins: 9, ideas: ['lg-resource'],
        goal: 'Tell renewable from nonrenewable resources, see one river through different people’s eyes, and name nature centred and human centred views.',
        screens: [
          { type: 'choice', title: 'What makes it a resource?',
            text: `A ${term('natural resource')} is any physical material that people view as valuable in meeting their needs. It comes from the physical environment; people do not make it.`,
            ask: 'Which of these is not a natural resource?',
            options: ['A plastic bottle', 'River water', 'Soil', 'The trees of a forest'], answer: 0,
            wrong: { 1: 'People drink it, farm with it and make electricity from it. Is it made by people?', 2: 'Farmers grow food in it. Did people make it?', 3: 'People use the wood, and the forest itself. Did people make it?' },
            hint: 'Which one did people make?',
            why: 'A plastic bottle is made by people, from oil, which is a natural resource. River water, soil and trees come from the physical environment, and people value them.' },
          { type: 'sort', title: 'Renewable or not',
            text: `A ${term('renewable')} resource is replaced naturally, so it can be used again and again if it is used with care. A ${term('nonrenewable')} resource took millions of years to form, so once it is used up, it is gone.`,
            ask: 'Sort each resource.', bins: ['Renewable', 'Nonrenewable'],
            items: [['Water', 0], ['Sunlight', 0], ['Wind', 0], ['Trees', 0], ['Oil', 1], ['Coal', 1], ['Natural gas', 1], ['Tin', 1]],
            hint: 'Ask of each: is it replaced naturally, in a human lifetime?',
            why: 'Water is replaced naturally by the hydrological cycle, which the third lesson follows; sunlight and wind keep coming; trees grow again if a forest is managed. Oil, coal, natural gas and tin, the metal Temasek traded, formed over millions of years and are not replaced.' },
          { type: 'sort', title: 'One river, three views',
            text: 'Imagine a river that runs from forested hills, past rice fields, to the sea. A power company wants to dam it. Watch how three people see the same river.',
            fig: { type: 'tellers', tellers: VIEWS, label: 'Seen by', noun: 'view' },
            ask: 'Who would most likely say each of these? Switch between the views to check.', bins: ['The farmer', 'The engineer', 'The naturalist'],
            items: [['If the river runs low in the dry months, my crop fails', 0], ['I need the water in the planting season, not whenever the dam lets it out', 0], ['All that falling water is energy we could use', 1], ['The town needs more electricity every year', 1], ['The fish have swum up this river for longer than anyone remembers', 2], ['Some places should be left as they are', 2]],
            hint: 'Ask of each line: what does this person use the river for, or care about?',
            why: 'The same river means different things to different people: water for a crop, energy for a town, a home for wildlife. Hearing each view in its own words is the first step to weighing them.' },
          { type: 'say', title: 'Two ways of seeing',
            text: [`People value a resource in different ways. In a ${term('nature centred')} view, the physical environment is valuable in itself, whether or not anyone uses it. This view calls for ${term('preservation')}: keeping it as it is.`,
              `In a ${term('human centred')} view, the physical environment is valuable because something can be obtained from it: water, energy, food, wood. This view leads to ${term('extraction')}. Taken too far, extraction brings ${term('depletion')}, a resource used up faster than it is replaced, and ${term('environmental degradation')}, damage to the environment.`,
              'Most people hold some of both. The farmer and the engineer both want something from the river, but the farmer may also love the valley.'] },
          { type: 'sort', title: 'Which view?',
            ask: 'Sort each statement by the view it shows.', bins: ['Nature centred', 'Human centred'],
            items: [['The forest by the river has a right to be left alone', 0], ['A wetland is worth protecting even if no one ever visits it', 0], ['Some places should be left untouched by people', 0], ['The river is there to water our fields', 1], ['Its falling water should make electricity', 1], ['Pump out as much as we need; there is always more', 1]],
            hint: 'Is the river or wetland valued for itself, or for what people can get from it?',
            why: 'Nature centred statements value the environment in itself. Human centred ones value what can be obtained from it. The last one also shows what can go wrong: there is not always more, and taking too much leads to depletion.' },
          { type: 'choice', title: 'In the farmer’s shoes',
            text: 'At a town meeting, the power company says the dam will bring cheap electricity.',
            ask: 'Step into the farmer’s shoes. What would the farmer most need to know?',
            options: ['Whether the river will still bring water to the fields when the rice needs it', 'How many people the company employs', 'How the turbines work', 'Whether the town will get more electricity'], answer: 0,
            wrong: { 1: 'That matters to the company. What does the farmer’s living depend on?', 2: 'Interesting, but does it change the harvest?', 3: 'That is the company’s promise. What does the farmer need from the river?' },
            hint: 'What does the farmer use the river for, and when?',
            why: 'A dam controls when water flows downstream. The farmer’s crop needs water at the right time, so the question is not whether a dam is good or bad in general, but what it would do to each person who depends on the river.' },
          { type: 'choice', title: 'In the engineer’s shoes',
            text: 'The naturalist says the lake would drown the forest and block the fish.',
            ask: 'Step into the engineer’s shoes. Which reply puts the engineer’s view and still respects the naturalist’s?',
            options: ['The town needs electricity, and falling water makes it without burning fuel; could a smaller dam, with a way for fish to pass, protect some of the valley?', 'Forests grow back, so it does not matter', 'Nobody uses the forest, so it has no value', 'Only engineers understand rivers, so the naturalist’s view does not count'], answer: 0,
            wrong: { 1: 'A drowned forest does not grow back under a lake. Does this reply respect the naturalist’s view?', 2: 'To the naturalist, the forest is valuable whether or not anyone uses it. Does this reply respect that?', 3: 'Does dismissing a person respect their view?' },
            hint: 'A respectful reply states its own view and takes the other one seriously.',
            why: 'Respecting another view does not mean agreeing with it. It means stating your own reasons and taking the other person’s seriously, as the first reply does: it explains why the engineer values the river, and looks for a way to meet the naturalist’s concern.' },
          { type: 'multi', title: 'Whose voice is missing?',
            text: 'The meeting has heard the farmer, the engineer and the naturalist.',
            ask: 'Who else would the dam affect? Choose all that fit.',
            options: ['Families upstream, whose land the lake would cover', 'People in the town, who would use the electricity', 'The fish and birds of the valley, which cannot speak for themselves', 'Nobody else: three views cover everyone'], answers: [0, 1, 2],
            hint: 'Who lives, works or depends on the river, but has not spoken?',
            why: `People who use, or are affected by, a resource are its ${term('stakeholders')}. A good decision hears them all, including those who cannot come to the meeting: the wildlife, and the people of the future who will inherit the valley.` },
          { type: 'voice', title: 'Speak at the meeting', open: true, btn: 'Done',
            text: 'Choose one person, and say in three or four sentences what the river is worth to them and what they think of the dam.',
            as: 'Speak as', placeholder: 'I … (three or four sentences, as this person)', aria: 'What this person would say', cmp: 'What a strong answer does', tick: 'Tick each one your answer does', modelBtn: 'Read one answer', modelAs: 'One answer, as', noun: 'answer', eventLabel: 'The plan',
            event: 'A power company plans to dam a river for hydropower. The lake behind the dam would cover part of a forest and some farmland in the upper valley; downstream, farmers grow wet rice with the river’s water; a town would get the electricity.',
            coach: 'The student is speaking at a town meeting, in the voice of one person affected by a plan to dam a river (Lower Secondary Geography: how people view and use natural resources, nature centred and human centred views). You have the points a strong answer makes. Never write it for them. In one sentence, name one detail that fits this person: how they use or value the river. Then ask one question about the most important thing to improve: what the river is worth to this person and why, whether the view is nature centred or human centred, or how they could answer another person’s view with respect.',
            voices: [
              { name: 'The rice farmer', note: 'You grow wet rice downstream. Your fields need the river’s water in the planting season.',
                model: 'My family eats from these fields, and the rice must stand in water for months. If the dam holds the river back in the dry season, my crop fails, so I need a promise in writing about when the water is released. I understand that the town needs electricity, and I am not against the dam itself. But nobody should decide about the river without asking the people who live from it.' },
              { name: 'The engineer', note: 'You work for the power company that wants to build the dam.',
                model: 'The town’s need for electricity grows every year, and the falling water of this river could supply it without burning any fuel. To me the river is valuable for its energy. I have heard the farmers and the naturalist, and their concerns are fair: we could release water when the rice needs it, and build a channel so that fish can pass the dam. A smaller dam would make less electricity, but it might be worth it.' },
              { name: 'The naturalist', note: 'You have counted the birds and fish of the upper valley for twenty years.',
                model: 'The forest and the river are valuable in themselves, whether or not anyone uses them, and some things cannot be put back once they are drowned. Each year the fish swim upstream to lay their eggs; a wall would stop them for good. I know the town needs power, and the engineer is not my enemy. But I ask the meeting to look first at ways to save electricity, and at other places for a dam, before we lose this valley.' },
              { name: 'A family upstream', note: 'Your family farms land in the upper valley. The lake would cover it.',
                model: 'Our house and our fields are in the part of the valley that the lake would cover. The company calls it a small area, but it is all we have, and our grandparents are buried here. We are not against electricity for the town; we use it too. But if the dam is built, we must be given land as good as ours, and a say in where we go.' },
            ],
            points: ['Says what the river is worth to this person, and why', 'Shows whether the view is nature centred, human centred, or something of both', 'Answers another person’s view with respect, rather than dismissing it'],
            after: 'An answer in someone else’s voice is never marked. The test is whether that person could have said it: what they use the river for, what they value, and how they would answer the others.' },
          { type: 'multi', title: 'Using it sustainably',
            text: `${term('Sustainable use')} means using a resource so that it remains available for future generations. It sits between taking everything and touching nothing: ${term('conservation')}, the 4R’s (reduce, reuse, recycle, recover), and technology that wastes less.`,
            ask: 'Which of these are sustainable ways to use water? Choose all that fit.',
            options: ['Fitting a low flush toilet', 'Watering plants with the water used to rinse vegetables', 'Leaving the tap running while brushing your teeth', 'Collecting rain from the roof for the garden', 'Pumping groundwater faster than rain refills it'], answers: [0, 1, 3],
            hint: 'Which ones leave more water for later?',
            why: 'A low flush toilet is technology that wastes less; watering plants with rinse water is reuse; collecting rain reduces what is taken from rivers and taps. A running tap wastes water, and pumping groundwater faster than rain refills it is depletion: the wells run dry.' },
        ],
        takeaways: [
          'A natural resource is any physical material people value for meeting their needs. Water is renewable, replaced by the hydrological cycle; oil and tin are not.',
          'A nature centred view values the environment in itself and calls for preservation. A human centred view values what can be obtained from it, and extraction taken too far brings depletion and environmental degradation.',
          'People who use or are affected by a resource see it differently. Respecting a view means hearing its reasons, even when you disagree.',
        ],
        say: { prompt: 'Explain the difference between a nature centred and a human centred view of a river.',
          ref: 'A nature centred view holds that the river and its surroundings are valuable in themselves, whether or not anyone uses them, so it calls for preservation, keeping the river as it is. A human centred view holds that the river is valuable because something can be obtained from it, such as water for crops or hydropower, so it leads to extraction; taken too far, this can deplete the resource and degrade the environment, as a dam that floods a forest does.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'stores', title: 'Where water is found', mins: 8, ideas: ['lg-cycle'],
        goal: 'Name the three physical states of water, find its stores on a schematic diagram, and describe how unevenly it is shared out.',
        screens: [
          { type: 'sort', title: 'Three states',
            text: `Water on Earth is found in three ${term('physical states')}: ${term('solid')} as ice, ${term('liquid')} as water, and ${term('gaseous')} as water vapour. These are the states of matter of Lower Secondary Science.`,
            ask: 'Sort each by its physical state.', bins: ['Solid', 'Liquid', 'Gaseous'],
            items: [['A glacier', 0], ['Snow on a peak', 0], ['A lake', 1], ['Water in the pores of rock', 1], ['The droplets in a cloud', 1], ['Water vapour in the air', 2]],
            hint: 'One is a trap: can you see water vapour?',
            why: 'Ice and snow are solid; lakes and groundwater are liquid. The trap is the cloud: water vapour cannot be seen, so a cloud you can see is made of tiny droplets of liquid water (or ice crystals), formed when vapour condenses.' },
          { type: 'widget', title: 'Water stores',
            text: `A ${term('store')} is a place where water is held, for a few days or for thousands of years. This schematic diagram shows a landscape from the sea to a mountain, cut away to show what lies under the ground.`,
            ask: 'Tap each store as it is named.',
            widget: { type: 'land', goal: { finds: ['ocean', 'glacier', 'lake', 'river', 'soil', 'groundwater'] } },
            why: 'The ocean, the glacier on the peak, the lake, the river, the soil and the groundwater: six stores. Water also passes through the air as vapour, and through living things.' },
          { type: 'widget', title: 'From source to mouth',
            text: `A river begins at its ${term('river source')}, high in the hills, and ends at its ${term('river mouth')}, where it flows into the sea or a lake. Rivers and lakes hold ${term('freshwater')}: water with very little salt in it.`,
            ask: 'Tap the river source, then the river mouth.',
            widget: { type: 'land', goal: { finds: ['source', 'mouth'] } },
            why: 'This river begins on the mountain, where springs and melting ice gather, and ends where it meets the sea. Rivers always flow downhill, from source to mouth.' },
          { type: 'widget', title: 'Water under the ground',
            text: [`Under the soil lies the ${term('bedrock')}, the solid rock. Like a sponge, rock and soil are full of tiny spaces, called ${term('pores')}. Below a certain level, the water table, the pores are full of water: this is ${term('groundwater')}.`,
              `Nearer the surface, the soil holds ${term('soil moisture')}: water in the spaces between its particles, which plant roots take up.`],
            ask: 'Tap the magnified pores, then the soil, then the bedrock above the groundwater.',
            widget: { type: 'land', goal: { finds: ['pore', 'soil', 'bedrock'] } },
            why: 'The circle magnifies the rock: grains with water filling the pores between them. Above the dashed water table, the bedrock’s pores hold mostly air; below it, they are full of groundwater.' },
          { type: 'choice', title: 'Guess first',
            text: 'Earth is often called the blue planet. Imagine all the water on Earth poured into one tank of 100 litres.',
            ask: 'How much of it would be freshwater?',
            options: ['About 2.5 litres', 'About 25 litres', 'About 50 litres', 'About 75 litres'], answer: 0,
            wrong: { 1: 'Less than that. Most of Earth’s water is in one store. Which?', 2: 'Much less. Where is most of Earth’s water, and is it fresh?', 3: 'Much less. The oceans cover most of the Earth, and they are salty.' },
            hint: 'Most water is in the oceans, and the oceans are salty.',
            why: 'About 97.5 litres would be salt water from the oceans and seas, and only about 2.5 litres fresh. These are estimates; sources differ a little.' },
          { type: 'number', title: 'Share out the freshwater',
            text: 'Zoom into the freshwater to see where it is.',
            fig: { type: 'stores' },
            ask: 'Of the 2.5 litres of freshwater, about how many litres are frozen as ice?', answer: 1.7, tol: 0.1, unit: 'litres',
            hint: 'Zoom into the freshwater and read the largest part.',
            why: 'About 1.7 litres, nearly seven tenths of the freshwater, is ice: glaciers, ice sheets and snow. About 0.75 litres is groundwater. Lakes, swamps and rivers hold about 7.5 ml between them, and the rivers about three drops.' },
          { type: 'choice', title: 'So little to use',
            ask: 'Why can people use so little of Earth’s water easily?',
            options: ['Most is salty, and most freshwater is frozen or under the ground', 'Most of it is polluted', 'Rivers hold most freshwater, but it flows away too fast', 'Each time someone drinks water, it is used up'], answer: 0,
            wrong: { 1: 'Pollution matters, in a later lesson. But even clean, where is most water, and is it fresh?', 2: 'Look again at the zoom: rivers hold a tiny share.', 3: 'Water is not used up; it moves on through the cycle. Where is most of it held?' },
            hint: 'Look at the zoom. Where is most water, and in what state?',
            why: 'About 97% is salt water, and of the freshwater most is ice far from people, or groundwater that must be pumped up. Lakes and rivers, the easiest stores to reach, hold a tiny fraction. The distribution of water is very uneven.' },
          { type: 'choice', title: 'In Singapore’s shoes',
            text: 'Singapore gets about 2,400 mm of rain a year, more than twice the world average of about 1,050 mm. Yet Singapore has long had to work hard for its water.',
            ask: 'Why?',
            options: ['It has little land to collect and store the rain, and no large lakes or large stores of groundwater', 'Rain in Singapore is salty', 'All its rain falls into the sea', 'Singapore has no rivers'], answer: 0,
            wrong: { 1: 'Rain is freshwater: evaporation leaves the salt behind. What does Singapore lack?', 2: 'Much of it falls on the land. Where could it be kept?', 3: 'It has rivers, such as the Singapore River. What does a country need to keep rainwater?' },
            hint: 'Having rain is one thing. What do you need to keep it?',
            why: 'Water must be collected and stored to be used. Singapore is small, with no large lakes or large stores of groundwater, so heavy rain alone is not enough; a later lesson shows how it collects, recycles, desalinates and imports water.' },
        ],
        takeaways: [
          'Water is found as ice (solid), water (liquid) and water vapour (gaseous). A cloud is droplets, not vapour.',
          'Its stores are the oceans, glaciers, rivers, lakes, groundwater in the pores of the bedrock, and soil moisture. A river runs from its source to its mouth.',
          'About 97% of Earth’s water is salt. Of the freshwater, most is ice or groundwater; lakes and rivers hold a tiny share.',
        ],
        say: { prompt: 'Describe the distribution of Earth’s water among its stores.',
          ref: 'About 97% of Earth’s water is salt water in the oceans and seas, and only about 2.5% is freshwater. Of the freshwater, about two thirds is frozen in glaciers and ice sheets, and about a third is groundwater in the pores of rock. Lakes, rivers, soil moisture and the air hold only about 1% of the freshwater, so the water easiest to use is a tiny part of the whole.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'cycle', title: 'The water cycle', mins: 9, ideas: ['lg-cycle'],
        goal: 'Name the processes of the hydrological cycle on a schematic diagram, and explain how they keep the supply of water continuous.',
        screens: [
          { type: 'choice', title: 'A drop’s journey',
            text: `Water moves between its stores in a never ending loop: the ${term('hydrological cycle')}. Follow one drop.`,
            fig: { type: 'clip', clip: 'water-cycle' },
            ask: 'What gives the water the energy to evaporate from the sea?',
            options: ['Heat from the Sun', 'The wind', 'The Moon', 'Heat from inside the Earth'], answer: 0,
            wrong: { 1: 'Wind helps carry vapour away, but what heats the sea?', 2: 'The Moon pulls the tides. What heats the water?', 3: 'Not for the sea’s surface. What shines on it every day?' },
            hint: 'Evaporation needs heat. Where does it come from?',
            why: 'The Sun heats the water, and the particles at the surface gain enough energy to escape as vapour: evaporation, a change of state from Lower Secondary Science. The Sun drives the whole cycle.' },
          { type: 'choice', title: 'Up and back',
            text: 'The water vapour rises and cools.',
            ask: 'What happens to it?',
            options: ['It condenses into tiny droplets of liquid water, which make up clouds', 'It disappears', 'It turns into air', 'It becomes salt water'], answer: 0,
            wrong: { 1: 'Water is not lost. What happens when a gas cools?', 2: 'Water vapour is water, mixed into the air. What happens when it cools?', 3: 'The salt stayed in the sea. What happens when vapour cools?' },
            hint: 'Cooling a gas: which change of state?',
            why: 'Cooling makes water vapour condense into tiny droplets: condensation. A cloud is billions of them. When the droplets join and grow heavy, they fall as precipitation.' },
          { type: 'widget', title: 'Name four processes',
            text: 'Name the process on each numbered arrow. Tap a number, then its name.',
            widget: { type: 'land', goal: { name: ['evaporation', 'condensation', 'precipitation', 'runoff'],
              hints: { evaporation: 'Which arrow starts at the sea and rises as vapour?', condensation: 'Which number sits on the cloud forming over the sea?', precipitation: 'Which arrow falls from the rain cloud?', runoff: 'Which arrow runs over the surface, downhill?' } } },
            why: 'Evaporation rises from the sea, condensation makes the cloud, precipitation falls on the hills, and surface runoff carries water over the land back towards the sea.' },
          { type: 'order', title: 'Into the ground',
            text: `Not all rain runs off. Some soaks into the soil, ${term('infiltration')}; some sinks deeper into the rock, ${term('percolation')}; and groundwater moves slowly through the rock, ${term('groundwater flow')}.`,
            ask: 'Put the journey of a raindrop that soaks into the ground in order.',
            items: ['It falls on a field as rain', 'It soaks into the soil', 'It sinks through the soil into the rock below', 'It joins the groundwater below the water table', 'It moves slowly through the rock to the sea'],
            hint: 'Start in the sky. End back in the sea.',
            why: 'Precipitation, then infiltration into the soil, then percolation down through the pores of the rock to the groundwater, then groundwater flow towards rivers and the sea. Underground, water may move only a few metres a year.' },
          { type: 'choice', title: 'Through a tree',
            text: 'A tree on the hillside takes up water from the soil through its roots.',
            ask: 'How does that water return to the air?',
            options: ['As water vapour from its leaves: transpiration', 'As droplets dripping from its branches: precipitation', 'Down its roots into the groundwater: percolation', 'It stays in the tree for ever'], answer: 0,
            wrong: { 1: 'Precipitation falls from clouds. How do leaves lose water?', 2: 'That is down, not into the air. How do leaves lose water?', 3: 'A tree takes up water all its life. Where does it go?' },
            hint: 'You met this in Science, in transport in plants.',
            why: 'Water travels up the xylem to the leaves and evaporates from them as water vapour: transpiration, which you met in Lower Secondary Science. A forest returns a great deal of water to the air this way.' },
          { type: 'widget', title: 'All eight',
            text: 'Now every arrow. Tap a number, then its process.',
            widget: { type: 'land', goal: { name: ['evaporation', 'condensation', 'precipitation', 'transpiration', 'runoff', 'infiltration', 'percolation', 'gwflow'],
              hints: { evaporation: 'Which arrow rises from the sea?', condensation: 'Which number is on the cloud?', precipitation: 'Which arrow falls from the cloud?', transpiration: 'Which arrow rises from the trees?', runoff: 'Which arrow runs over the surface?', infiltration: 'Which arrow crosses the surface into the soil?', percolation: 'Which arrow goes from the soil down into the rock?', gwflow: 'Which arrow moves through the rock, towards the sea?' } } },
            why: 'Up: evaporation and transpiration. In the air: condensation. Down: precipitation. Over the land: surface runoff. Into the ground: infiltration, then percolation. Through the rock: groundwater flow.' },
          { type: 'choice', title: 'A continuous supply',
            ask: 'Why does the hydrological cycle make water a renewable resource?',
            options: ['Water moves between stores without being used up, so the stores keep being refilled', 'New water is made in clouds', 'Water never evaporates from rivers and lakes', 'The cycle only runs in the wet season'], answer: 0,
            wrong: { 1: 'Clouds form from water that evaporated; none is new. Why is the supply continuous?', 2: 'It does, all the time. Why does the supply not run out?', 3: 'The Sun drives it all year. Why does the supply not run out?' },
            hint: 'Is any water made or lost on the journey?',
            why: 'No water is made or lost. Driven by the Sun, the cycle moves water between stores again and again, so rivers and lakes are refilled: a continuous supply. That is why water is renewable, though a store can still be emptied faster than the cycle refills it.' },
          { type: 'voice', title: 'Tell it as a drop', open: true, btn: 'Done',
            text: 'Choose a drop, and tell its journey in its own voice, in three or four sentences, naming the processes it goes through.',
            as: 'Tell it as', placeholder: 'I began … (three or four sentences, as the drop)', aria: 'The drop’s journey', cmp: 'What a strong telling does', modelBtn: 'Read one telling', modelAs: 'One telling, as', eventLabel: 'The journey',
            event: 'One drop of water travelling through the hydrological cycle, from one store to another.',
            coach: 'The student is telling the journey of a drop of water through the hydrological cycle, in the drop’s own voice (Lower Secondary Geography, Topic 1.1). You have the points a strong telling makes. Never write it for them. In one sentence, name one process they used correctly. Then ask one question about the most important thing to improve: a process named wrongly or missing, a step that could not follow the one before it, or what makes the drop change state.',
            voices: [
              { name: 'A drop in the sea', note: 'You begin in the warm sea near the coast, on a sunny morning.',
                model: 'I was floating in the warm sea when the Sun heated me so much that I escaped as water vapour: evaporation. I rose until the air was cold enough for me to condense into a tiny droplet in a cloud. The wind carried us over the hills, where I joined other droplets and fell as rain: precipitation. I ran over the surface into a river, surface runoff, and the river carried me back to the sea, ready to begin again.' },
              { name: 'A drop of rain on a hill', note: 'You land on a forested hillside in a storm.',
                model: 'I fell on the hillside as rain and soaked into the soil: infiltration. A tree took me up through its roots, but I slipped past and sank deeper into the rock: percolation. For years I moved slowly through the pores of the rock as groundwater flow, until I came out in the sea. There the Sun warmed me, and I rose again as water vapour.' },
            ],
            points: ['Names at least four processes, each correctly', 'Goes in an order that could really happen, each step leading to the next', 'Says what makes the drop change state: the Sun’s heat to evaporate, cooling to condense', 'Ends in a store from which the journey could begin again'],
            after: 'A telling is never marked. The test is whether a drop could really travel that way: every step a real process, in an order that can happen.' },
          { type: 'choice', title: 'What if the trees go?',
            text: 'The trees on a hillside are cut down, and the ground is left bare.',
            ask: 'What happens to the rain that falls there?',
            options: ['More flows over the surface as runoff, and less soaks in or returns to the air through leaves', 'Less rain falls on it', 'More soaks into the soil', 'Nothing changes'], answer: 0,
            wrong: { 1: 'The rain still falls. What happens to it on the ground?', 2: 'Without roots and fallen leaves to slow it, does the water have more time to soak in, or less?', 3: 'Trees take up water and slow it down. What changes when they are gone?' },
            hint: 'Trees slow the water and take it up. Without them?',
            why: 'Without trees, nothing slows the rain or takes it up, so less infiltrates and less is transpired, and more runs off the surface, quickly, into the rivers. The next lessons show why that can mean floods downstream.' },
        ],
        takeaways: [
          'The Sun drives the hydrological cycle: evaporation and transpiration carry water up, condensation forms clouds, and precipitation brings it down.',
          'On the ground, water runs over the surface (surface runoff), soaks into the soil (infiltration), sinks into the rock (percolation), and moves through it (groundwater flow).',
          'No water is made or lost, so the cycle gives a continuous supply: water is renewable.',
        ],
        say: { prompt: 'Explain how the hydrological cycle ensures a continuous supply of water.',
          ref: 'Heat from the Sun evaporates water from the oceans, and plants transpire water vapour from their leaves. The vapour rises, cools and condenses into droplets that form clouds, and the droplets fall as precipitation. On land, the water flows over the surface into rivers as surface runoff, or infiltrates the soil and percolates into the rock, moving through it as groundwater flow, back to rivers and the sea. Because no water is made or lost, the stores are refilled again and again, so the supply is continuous.' },
      },
    ],

    keyIdeas: [
      { id: 'resource', text: 'A <b>natural resource</b> is any physical material that people view as valuable in meeting their needs. A <b>renewable</b> one, such as water, is replaced naturally; a <b>nonrenewable</b> one, such as oil or tin, is not, once used up.', say: 'What is a natural resource, and how do renewable and nonrenewable resources differ?' },
      { id: 'views', text: 'A <b>nature centred</b> view holds that the physical environment is valuable in itself, and calls for <b>preservation</b>. A <b>human centred</b> view values it for what can be obtained from it, which leads to <b>extraction</b>, and, taken too far, to <b>depletion</b> and <b>environmental degradation</b>.', say: 'How do nature centred and human centred views of a resource differ?' },
      { id: 'respect', text: 'People who use or are affected by a resource, its <b>stakeholders</b>, see it differently. Respecting a view means hearing what the resource is worth to that person, and why, even when you disagree.', say: 'What does it mean to respect someone else’s view of a resource?' },
      { id: 'sustain', text: '<b>Sustainable use</b> keeps a resource available for future generations: conservation, the 4R’s (reduce, reuse, recycle, recover), and technology such as low flush toilets.', say: 'What is sustainable use? Give two ways to use water sustainably.' },
      { id: 'states', text: 'Water is found as <b>ice</b> (solid), <b>water</b> (liquid) and <b>water vapour</b> (gaseous). A cloud is made of droplets, not vapour, which cannot be seen.', say: 'Name the three physical states of water, with an example of each.' },
      { id: 'stores', text: 'Water is held in <b>stores</b>: oceans, glaciers, rivers, lakes, groundwater and soil. About 97% is salt water; of the freshwater, most is ice or groundwater, and lakes and rivers hold a tiny share.', say: 'Describe how Earth’s water is distributed among its stores.' },
      { id: 'ground', text: '<b>Groundwater</b> fills the pores of the bedrock below the water table. <b>Soil moisture</b> is water held between the particles of the soil. A river runs from its <b>source</b> to its <b>mouth</b>.', say: 'What is groundwater, and where is it stored?' },
      { id: 'cycle', text: 'The <b>hydrological cycle</b>, driven by the Sun, moves water between stores: evaporation, transpiration, condensation, precipitation, surface runoff, infiltration, percolation and groundwater flow. No water is made or lost, so the supply is continuous.', say: 'Explain how the hydrological cycle ensures a continuous supply of water.' },
    ],

    glossary: [
      { term: 'natural resource', def: 'Any physical material that people view as valuable in meeting their needs.' },
      { term: 'renewable', def: 'Replaced naturally, so it can be used again and again if used with care, such as water and sunlight.' },
      { term: 'nonrenewable', def: 'Formed over millions of years and not replaced once used up, such as oil, coal and tin.' },
      { term: 'nature centred', def: 'A view that the physical environment is valuable in itself, whether or not anyone uses it.' },
      { term: 'preservation', def: 'Keeping the physical environment as it is, untouched by people.' },
      { term: 'human centred', def: 'A view that the physical environment is valuable because something can be obtained from it.' },
      { term: 'extraction', def: 'Taking a resource from the physical environment, such as pumping groundwater or mining tin.' },
      { term: 'depletion', def: 'Using up a resource faster than it is replaced.' },
      { term: 'environmental degradation', def: 'Damage to the physical environment, such as a polluted river or a cleared forest.' },
      { term: 'stakeholder', def: 'A person or group who uses, or is affected by, a resource or a decision about it.' },
      { term: 'sustainable use', def: 'Using a resource so that it remains available for future generations.' },
      { term: 'conservation', def: 'Careful use of a resource to reduce waste and the rate at which it is taken.' },
      { term: 'physical state', def: 'Solid, liquid or gaseous: for water, ice, water and water vapour.' },
      { term: 'store', def: 'A place where water is held, such as an ocean, a glacier or groundwater.' },
      { term: 'glacier', def: 'A mass of ice, built up from snow over many years, on cold peaks or near the Poles.' },
      { term: 'freshwater', def: 'Water with very little salt in it, as in most rivers, lakes, ice and groundwater.' },
      { term: 'river source', def: 'Where a river begins, usually high in the hills.' },
      { term: 'river mouth', def: 'Where a river ends, flowing into the sea or a lake.' },
      { term: 'groundwater', def: 'Water filling the pores and cracks of rock below the water table.' },
      { term: 'soil moisture', def: 'Water held in the spaces between the particles of the soil.' },
      { term: 'pore', def: 'A tiny space between the grains of a rock or soil.' },
      { term: 'bedrock', def: 'The solid rock under the soil.' },
      { term: 'hydrological cycle', def: 'The continuous movement of water between its stores, driven by the Sun.' },
      { term: 'evaporation', def: 'Liquid water changing into water vapour, heated by the Sun.' },
      { term: 'transpiration', def: 'Plants losing water vapour from their leaves.' },
      { term: 'condensation', def: 'Water vapour cooling and changing into tiny droplets of liquid water, as in a cloud.' },
      { term: 'precipitation', def: 'Water falling from clouds as rain, snow or hail.' },
      { term: 'surface runoff', def: 'Water flowing over the surface of the land into rivers, lakes and the sea.' },
      { term: 'infiltration', def: 'Water soaking into the soil from the surface.' },
      { term: 'percolation', def: 'Water sinking from the soil down into the rock below.' },
      { term: 'groundwater flow', def: 'Groundwater moving slowly through rock towards rivers, lakes and the sea.' },
    ],

    quiz: [
      { lesson: 'views', type: 'choice', ask: 'Which of these is a nonrenewable resource?',
        options: ['Tin', 'Water', 'Sunlight', 'Wind'], answer: 0,
        why: 'Tin formed in rocks over millions of years and is not replaced once mined. Water, sunlight and wind are renewed naturally.' },
      { lesson: 'views', type: 'choice', ask: 'A group says a wetland must be left untouched because it is valuable in itself. Which view is this?',
        options: ['Nature centred', 'Human centred', 'Extraction', 'Depletion'], answer: 0,
        why: 'Valuing the environment in itself, and calling for it to be left as it is, is a nature centred view, which leads to preservation.' },
      { lesson: 'views', type: 'choice', ask: 'Farmers pump groundwater faster than rain refills it, until the wells run dry. This is an example of:',
        options: ['Depletion', 'Preservation', 'Conservation', 'Transpiration'], answer: 0,
        why: 'Using a resource faster than it is replaced is depletion, a risk of extraction taken too far.' },
      { lesson: 'views', type: 'multi', ask: 'Which of these are sustainable ways to use water? Choose all that fit.',
        options: ['A low flush toilet', 'Reusing rinse water on plants', 'Leaving a tap running', 'Collecting rainwater for the garden'], answers: [0, 1, 3],
        why: 'Technology that wastes less, reuse and collecting rain all leave more water for later. A running tap wastes it.' },
      { lesson: 'stores', type: 'choice', ask: 'Where is most of Earth’s freshwater?',
        options: ['Frozen in glaciers and ice sheets', 'In rivers', 'In lakes', 'In the air'], answer: 0,
        why: 'About two thirds of the freshwater is ice, and about a third is groundwater. Rivers and lakes hold a tiny share.' },
      { lesson: 'stores', type: 'number', ask: 'If all of Earth’s water filled a tank of 100 litres, about how many litres would be freshwater?', answer: 2.5, tol: 0.5, unit: 'litres',
        why: 'About 2.5 litres. The other 97.5 litres would be salt water from the oceans and seas.' },
      { lesson: 'stores', type: 'choice', ask: 'Water held in the pores of the bedrock below the water table is called:',
        options: ['Groundwater', 'Soil moisture', 'Surface runoff', 'A glacier'], answer: 0,
        why: 'Groundwater fills the pores and cracks of rock below the water table. Soil moisture is held nearer the surface, in the soil.' },
      { lesson: 'stores', type: 'choice', ask: 'The place where a river flows into the sea is its:',
        options: ['Mouth', 'Source', 'Pore', 'Bedrock'], answer: 0,
        why: 'A river runs from its source, high in the hills, to its mouth, where it meets the sea or a lake.' },
      { lesson: 'cycle', type: 'choice', ask: 'Which process turns water vapour into the tiny droplets of a cloud?',
        options: ['Condensation', 'Evaporation', 'Precipitation', 'Infiltration'], answer: 0,
        why: 'As water vapour rises and cools, it condenses into droplets of liquid water. Billions of them make a cloud.' },
      { lesson: 'cycle', type: 'choice', ask: 'Rain soaks into the soil from the surface. This is:',
        options: ['Infiltration', 'Percolation', 'Transpiration', 'Surface runoff'], answer: 0,
        why: 'Infiltration is water soaking into the soil. Percolation is the next step, sinking from the soil into the rock below.' },
      { lesson: 'cycle', type: 'order', ask: 'Put the journey of water underground in order.',
        items: ['Rain falls on the ground', 'It soaks into the soil', 'It sinks into the rock below', 'It moves slowly through the rock to the sea'],
        why: 'Precipitation, infiltration, percolation, then groundwater flow.' },
      { lesson: 'cycle', type: 'choice', ask: 'Why is water called a renewable resource?',
        options: ['The hydrological cycle moves it between stores without using it up, so they are refilled', 'Factories make new water', 'It never evaporates', 'Clouds make new water from air'], answer: 0,
        why: 'No water is made or lost: the Sun drives the cycle, which refills rivers, lakes and groundwater again and again.' },
    ],

    explain: [
      { q: 'A power company wants to dam a river to make electricity; a naturalist wants the valley left as it is. Explain how their views of the river differ.', marks: 4,
        points: ['The company takes a human centred view: the river is valuable because something can be obtained from it, electricity from its falling water', 'The naturalist takes a nature centred view: the river and its forest are valuable in themselves, whether or not anyone uses them', 'The nature centred view calls for preservation; the human centred view leads to extraction', 'Extraction can bring environmental degradation, such as a forest drowned by the lake or fish blocked by the dam'],
        model: 'The power company takes a human centred view: to it the river is valuable because something can be obtained from it, here electricity from its falling water, which leads to extraction. The naturalist takes a nature centred view: the river and its forest are valuable in themselves, whether or not anyone uses them, so the naturalist calls for preservation. The naturalist fears environmental degradation, since the lake would drown part of the forest and the dam would block fish swimming upstream.' },
      { q: 'Explain why only a small part of Earth’s water is easy for people to use.', marks: 3,
        points: ['About 97% of Earth’s water is salt water in the oceans and seas', 'Of the freshwater, most is frozen in glaciers and ice sheets, or is groundwater under the ground', 'Lakes and rivers, the easiest stores to use, hold only a tiny share of the freshwater'],
        model: 'About 97% of Earth’s water is salt water in the oceans and seas, which people cannot drink or farm with without treating it. Of the 2.5% that is fresh, about two thirds is frozen in glaciers and ice sheets, and most of the rest is groundwater that must be pumped from under the ground. Lakes and rivers, the easiest stores to use, hold well under 1% of the freshwater.' },
      { q: 'Using the hydrological cycle, explain how water that evaporates from the sea can end up in a river on land.', marks: 4,
        points: ['The Sun heats the sea and water evaporates as water vapour', 'The vapour rises, cools and condenses into droplets that form clouds', 'The clouds move over the land and the droplets fall as precipitation', 'The water flows over the surface into the river as surface runoff, or infiltrates and reaches it as groundwater flow'],
        model: 'The Sun heats the sea, and water evaporates as water vapour. The vapour rises, cools and condenses into tiny droplets, which form clouds. The wind carries the clouds over the land, where the droplets join and fall as precipitation. Some of the rain flows over the surface into the river as surface runoff; some infiltrates the soil, percolates into the rock and reaches the river by groundwater flow.' },
    ],

    simulate: [
      { title: 'One river, three views', intro: 'The same imagined river, seen by a rice farmer, an engineer and a naturalist. Switch between them.', widget: { type: 'tellers', tellers: VIEWS, label: 'Seen by', noun: 'view' },
        prompts: ['What does each person use the river for? Which of them takes nothing from it?', 'Which view is nature centred, and which human centred? Is any of them both?', 'Who is affected by the dam but has no clip? What would they say?'] },
      { title: 'Water on the land', intro: 'A schematic diagram of the stores of water and the processes that move it. Tap anything.', widget: { type: 'land', show: 'both' },
        prompts: ['Which stores hold freshwater, and which salt water?', 'Follow a drop from the glacier to the sea. Which processes could carry it?', 'Where would you dig a well, and how deep?'] },
      { title: 'Earth’s water', intro: 'All the water on Earth as a tank of 100 litres. Zoom in.', widget: { type: 'stores' },
        prompts: ['How many drops of every 100 litres are in rivers?', 'Why is so much freshwater hard to use?'] },
      { title: 'A drop’s journey', intro: 'The hydrological cycle, followed by one drop.', widget: { type: 'clip', clip: 'water-cycle' },
        prompts: ['Pause at each process. What changes: the drop’s state, or its place?', 'Which processes need the Sun’s heat, and which need cooling?'] },
    ],

    mindmap: {
      root: 'Water',
      nodes: ['Natural resource', 'Renewable', 'Nature centred', 'Human centred', 'Sustainable use', 'Stores', 'Oceans', 'Ice', 'Groundwater', 'Rivers and lakes', 'Hydrological cycle', 'Evaporation', 'Condensation', 'Precipitation'],
      links: [['Water', 'Natural resource', 'is a'], ['Water', 'Stores', 'is held in']],
      required: ['Natural resource', 'Renewable', 'Nature centred', 'Human centred', 'Sustainable use', 'Stores', 'Oceans', 'Ice', 'Groundwater', 'Rivers and lakes', 'Hydrological cycle', 'Evaporation', 'Condensation', 'Precipitation'],
      model: [
        ['Natural resource', 'Renewable', 'is, for water,'], ['Hydrological cycle', 'Renewable', 'makes water'],
        ['Natural resource', 'Nature centred', 'is valued in itself in a'], ['Natural resource', 'Human centred', 'is valued for what it gives in a'],
        ['Human centred', 'Sustainable use', 'should be balanced by'], ['Nature centred', 'Sustainable use', 'and human centred views meet in'],
        ['Stores', 'Oceans', 'are mostly'], ['Stores', 'Ice', 'hold most freshwater as'], ['Stores', 'Groundwater', 'include, below the ground,'], ['Stores', 'Rivers and lakes', 'include a tiny share in'],
        ['Hydrological cycle', 'Stores', 'moves water between'], ['Oceans', 'Evaporation', 'lose water by'], ['Evaporation', 'Condensation', 'is followed, as vapour cools, by'],
        ['Condensation', 'Precipitation', 'forms clouds that bring'], ['Precipitation', 'Rivers and lakes', 'refills, by runoff,'], ['Precipitation', 'Groundwater', 'refills, by infiltration and percolation,'],
      ],
    },
  });
})();
