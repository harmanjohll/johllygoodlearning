/* =========================================================
   Biology · Ecology · Lower Secondary
   Unit: an ecosystem and its physical factors, measured with a
   data logger; adaptations and survival; food chains and webs,
   with photosynthesis and respiration.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 12, "Interactions within Ecosystems": biotic and abiotic
   factors; the importance of physical factors (air, water,
   temperature, light, minerals, acidity and alkalinity) to
   survival; adaptive traits, structural and behavioural, and
   changes in environmental conditions affecting survival; an
   ecosystem as the interactions between a community and its
   physical environment; predator and prey, mutualism and
   parasitism; energy flowing through food chains and webs, with
   photosynthesis and respiration; (starred) nutrients recycled by
   decomposers; conservation; (starred) investigating an
   environment with a data logger and probes (pH, temperature,
   light intensity); the impact of human activities; (starred)
   cultures that practise sustainable living; climate change and
   biodiversity, from the topic's introduction.
   Notes on scope:
   The logger's readings are illustrative: typical of an open
   field, the shade of trees, a pond and the underside of a log at
   midday on a dry, sunny day, not measured. Humidity is measured
   as the water in the air, one of the syllabus's physical factors;
   the syllabus names pH, temperature and light intensity as
   examples, not a complete list.
   The moths on pale and sooty bark are the peppered moths of
   England's industrial cities; the numbers that survive a week of
   hunting are illustrative. That dark moths became common because
   more survived to breed leans on heredity (topic 16), and is told
   only as the young being mostly dark too. Natural selection is
   not named.
   The food web is a simple garden web, chosen to read clearly; the
   real one has many more links. That much energy is released in
   respiration and lost as heat at each step is stated, not
   measured; the fraction passed on is not given.
   Interactives are in widgets/eco.js.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;

  const cactus = `<svg viewBox="0 0 340 190" role="img" aria-label="A cactus in sand: a thick green stem with two arms, covered in spines in place of leaves">
    <rect x="0" y="160" width="340" height="30" style="fill:color-mix(in srgb,#c9a96a 30%,var(--paper))"/>
    <g style="fill:color-mix(in srgb,var(--subj) 70%,var(--paper));stroke:var(--ink2);stroke-width:1.4">
      <rect x="92" y="34" width="40" height="128" rx="20"/>
      <path d="M92 104h-16a10 10 0 0 1 -10 -10v-30a10 10 0 0 1 20 0v20h6z"/>
      <path d="M132 86h16a10 10 0 0 0 10 -10v-26a10 10 0 0 0 -20 0v16h-6z"/>
    </g>
    <g style="stroke:var(--ink2);stroke-width:1.1;stroke-linecap:round">
      ${[[96, 48], [128, 52], [96, 72], [128, 76], [96, 96], [128, 100], [96, 122], [128, 126], [96, 146], [128, 148], [70, 70], [82, 80], [142, 58], [154, 66], [112, 40]].map(([x, y]) => { const d = x < 112 ? -1 : 1; return `<path d="M${x} ${y}l${7 * d} -5M${x} ${y}l${8 * d} 0M${x} ${y}l${7 * d} 5"/>`; }).join('')}
    </g>
    <g style="font:500 13px var(--text);fill:var(--ink)">
      <path d="M160 60H196" style="stroke:var(--ink3);stroke-width:1"/><text x="200" y="56">spines in place</text><text x="200" y="72">of leaves</text>
      <path d="M134 120H196" style="stroke:var(--ink3);stroke-width:1"/><text x="200" y="116">thick stem that</text><text x="200" y="132">stores water</text>
    </g>
  </svg>`;

  window.Studio.topic({
    id: 'b-eco', subject: 'biology', floor: 1,
    unit: 'Lower Sec: ecosystems, adaptations and food webs',
    blurb: 'Every organism lives among other living things and in physical conditions it can survive. This unit measures those conditions with a data logger, shows how adaptations suit organisms to where they live, and follows the energy from the Sun through a food web.',
    coming: ['Living together', 'Decomposers and conservation'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'ecosystem', title: 'An ecosystem', mins: 7, ideas: ['lb-ecosys'],
        goal: 'Tell biotic from abiotic factors, measure physical factors fairly with a data logger, and explain why they decide what lives where.',
        screens: [
          { type: 'widget', title: 'Take the logger round',
            text: 'A data logger stores the readings from a probe. Take it to four places in a school garden.',
            ask: 'Measure the light intensity in all four places.',
            widget: { type: 'logger', probes: ['light', 'temp', 'hum', 'ph'], goal: { fill: ['light'] } },
            hint: 'Choose the Light probe, then each place in turn.',
            why: 'The open field is brightest, about 62 000 lux, and under a log it is almost dark, about 20 lux. Places a few metres apart can differ in light by thousands of times.' },
          { type: 'choice', title: 'Ferns in the shade',
            text: 'Ferns and mosses grow under the trees but not in the open field. Measure the other factors too.',
            fig: { type: 'logger', sites: ['field', 'shade'], probes: ['light', 'temp', 'hum', 'ph'], site: 'shade', probe: 'hum', cap: 'The open field and the shade of the trees.' },
            ask: 'Which readings best explain where the ferns grow?',
            options: ['Under the trees: dimmer light and more humid air, so they do not dry out', 'Under the trees: brighter light, which ferns need', 'Under the trees: a higher temperature, which ferns need', 'Under the trees: soil with a higher pH'], answer: 0,
            hint: 'Compare each reading in the two places. Which differ most?',
            wrong: { 1: 'Read the light under the trees. Is it higher or lower than in the field?', 2: 'Read the temperature in both places. Where is it warmer?', 3: 'Read the pH in both places. Which is higher?' },
            why: 'Under the trees the light is about 40 times dimmer and the air much more humid. Ferns and mosses lose water easily, so they survive where it is shaded and moist, and dry out in the open.' },
          { type: 'say', title: 'Living and nonliving',
            text: [`The living things in a place are its ${term('biotic factors')}. Its physical conditions, such as air, water, temperature, light, minerals and pH, are its ${term('abiotic factors')}.`, `All the organisms living in a place form a ${term('community')}. An ${term('ecosystem')} is the interactions between a community and its physical environment.`] },
          { type: 'sort', title: 'Biotic or abiotic?',
            ask: 'Sort these factors of the garden.',
            bins: ['Biotic', 'Abiotic'],
            items: [['Fungi on the log', 0], ['The pH of the soil', 1], ['Earthworms', 0], ['Sunlight', 1], ['The rainfall', 1], ['Bacteria in the soil', 0]],
            hint: 'For each one, ask: is it a living thing?',
            why: 'Fungi, earthworms and bacteria are living, so they are biotic. Sunlight, rain and the pH of the soil are physical conditions: abiotic.' },
          { type: 'choice', title: 'A lake turns acidic',
            text: 'Over many years, acid rain makes a lake more and more acidic. The water stays clear and holds plenty of oxygen, yet its fish begin to die.',
            fig: { type: 'logger', sites: ['pond'], probes: ['ph', 'temp'], site: 'pond', probe: 'ph', static: true, table: false, cap: 'A healthy pond: pH 7.0, neutral.' },
            ask: 'Why do the fish die?',
            options: ['Each organism survives only within a range of pH, and the water has gone outside it', 'Acidic water holds no oxygen', 'The fish are harmed by the rain falling on them, not by the lake', 'Only temperature matters to animals that live in water'], answer: 0,
            hint: 'Which physical factor changed? Which stayed the same?',
            wrong: { 1: 'The lake still holds plenty of oxygen. What did change?', 2: 'Fish live under the water. The rain matters because of what it does to the lake.', 3: 'Temperature matters, but it is not the only physical factor. Which one changed here?' },
            why: 'pH is a physical factor, like temperature and light. Each organism can survive only within a certain range of it, and when the water goes outside that range, the fish cannot survive there.' },
          { type: 'choice', title: 'Why a data logger?',
            text: 'A temperature probe in a pond can take a reading every 10 minutes for a week, day and night, with nobody there.',
            ask: 'What is the main advantage of a data logger over a person reading a thermometer?',
            options: ['It records many readings automatically, over a long time and when nobody is there', 'Its readings are always exactly right', 'It is the only way to measure temperature in water', 'It needs no probe to be put in the water'], answer: 0,
            hint: 'Think about the night, and the whole week.',
            wrong: { 1: 'A probe can have a zero error, or be put in the wrong place, like any instrument.', 2: 'A thermometer measures the temperature of water too. What could a person not easily do?', 3: 'The probe is the part that senses the water.' },
            why: 'A data logger takes readings at set times on its own and stores them, so it can record through the night, for weeks, and in places where a person cannot stay.' },
          { type: 'choice', title: 'A fair comparison',
            text: 'Mei measures the light in the open field at noon, and under the trees at 6 pm.',
            ask: 'Why can she not compare the two places from these readings?',
            options: ['The light changes through the day, so the time and not the place may cause the difference', 'Under trees the light is too dim for a probe to read', 'She should have used a different probe in each place', 'Nothing is wrong: it is always darker under trees'], answer: 0,
            hint: 'What else differs between the two readings, apart from the place?',
            wrong: { 1: 'The probe read about 20 lux even under a log.', 2: 'A different probe would add a second difference. What is already different?', 3: 'It is darker under trees at the same time. Were these taken at the same time?' },
            why: 'Light, temperature and humidity all change through the day. To compare places fairly, take the readings at about the same time, so that the place is the only thing that differs.' },
          { type: 'choice', title: 'Both ways',
            text: 'After rain, the soil under the trees stays damp for days, while the soil in the open field dries out.',
            ask: 'How could the trees themselves keep their soil damp?',
            options: ['Their leaves shade the soil, so it stays cooler and less water evaporates', 'They cannot: physical factors affect organisms, but never the other way round', 'Trees make rain fall only on their own patch of ground', 'Their roots pump water out into the soil'], answer: 0,
            hint: 'Read the light and temperature under the trees. What would they do to evaporation?',
            wrong: { 1: 'Organisms can change their surroundings too. What do the leaves do to the light?', 2: 'Rain falls on the field as well. What happens to it afterwards?', 3: 'Roots take water in from the soil.' },
            why: 'The leaves shade the soil, keeping it cooler, so less water evaporates. The physical environment affects the community, and the community changes the physical environment: that is why an ecosystem is a set of interactions.' },
          { type: 'choice', title: 'The trees are cut down',
            text: 'A patch of forest is cleared, and its floor is left open to the sky.',
            fig: { type: 'logger', sites: ['shade', 'field'], probes: ['light', 'temp', 'hum'], site: 'shade', probe: 'light', done: true, static: true, cap: 'Readings under the trees and in the open.' },
            ask: 'What is most likely to happen on the cleared forest floor?',
            options: ['It becomes brighter, hotter and drier, and the ferns and mosses die', 'It becomes darker and wetter, and the ferns grow better', 'Nothing changes, since the soil is still the same soil', 'Only the trees are affected, since only they were cut'], answer: 0,
            hint: 'Which place in the table will the cleared floor become more like?',
            wrong: { 1: 'The leaves that shaded it are gone. Which way does the light change?', 2: 'Read the table. Is the open field like the shade?', 3: 'Removing the trees changes the light, the temperature and the humidity for everything else.' },
            why: 'Without the trees, the floor gets the light, heat and dry air of the open field. Ferns and mosses, which need shade and moist air, cannot survive there: changing one part of an ecosystem changes the rest.' },
        ],
        takeaways: [
          'Biotic factors are the living things in a place; abiotic factors are physical conditions such as air, water, temperature, light, minerals and pH.',
          'An ecosystem is the interactions between a community and its physical environment.',
          'A data logger with probes measures physical factors; to compare places fairly, measure them at about the same time.',
        ],
        say: { prompt: 'In your own words: why do ferns grow under trees but not in an open field?',
          ref: 'Under the trees the light is much dimmer and the air more humid. Ferns lose water easily, so they survive where it is shaded and moist; in the open field the sun and the dry air would dry them out.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'adapt', title: 'Adapted to survive', mins: 7, ideas: ['lb-adapt'],
        goal: 'Explain how structural and behavioural adaptations help organisms survive, and how a change in conditions changes which traits help.',
        screens: [
          { type: 'widget', title: 'Moths on a tree',
            text: 'Birds hunt moths that rest on tree trunks by day. Ten pale moths and ten dark moths rest on this trunk.',
            ask: 'Find the bark on which more of the dark moths survive.',
            widget: { type: 'moths', goal: { more: 'dark' } },
            hint: 'Let the birds hunt on one bark, then start again on the other.',
            hint2: 'Which moths would stand out against black soot?',
            why: 'On dark, sooty bark the pale moths stand out, so the birds find and eat more of them. The dark moths are hard to see, and more of them survive.' },
          { type: 'choice', title: 'Hard to see',
            fig: { type: 'moths', bark: 'pale', at: 'end', static: true, cap: 'Pale bark after a week of hunting.' },
            ask: 'On pale bark, why do more of the pale moths survive?',
            options: ['Their colour matches the bark, so the birds find them less often', 'Pale moths are stronger, and fight the birds off', 'Birds prefer the taste of dark moths', 'Pale moths fly away faster'], answer: 0,
            hint: 'Look at which moths are easy to pick out against the bark.',
            wrong: { 1: 'The moths rest still on the trunk; they do not fight.', 2: 'On dark bark the birds ate more pale moths. Is it the taste, then?', 3: 'Both kinds rest still on the trunk all day.' },
            why: 'A pale moth on pale bark is camouflaged, so birds see it less often. Its colour is a trait that helps it survive where it lives.' },
          { type: 'say', title: 'Adaptations',
            text: [`An ${term('adaptation')} is a trait that helps an organism survive in its environment.`, `A ${term('structural adaptation')} is a part of its body, such as a moth's colour or a cactus's spines. A ${term('behavioural adaptation')} is something it does, such as an owl hunting at night.`] },
          { type: 'sort', title: 'Structural or behavioural?',
            ask: 'Sort these adaptations.',
            bins: ['Structural', 'Behavioural'],
            items: [['Thick fur on a polar bear', 0], ['Birds flying south for the winter', 1], ['Sharp, curved claws on an eagle', 0], ['A lizard lying in the morning sun', 1], ['Spines on a cactus', 0], ['A pangolin rolling into a ball when attacked', 1]],
            hint: 'Is it a part of the body, or something the organism does?',
            why: 'Fur, claws and spines are parts of the body: structural. Flying south, basking and rolling into a ball are things the animal does: behavioural.' },
          { type: 'choice', title: 'Spines, not leaves',
            text: 'Water evaporates from the surface of a plant\'s leaves.',
            fig: cactus,
            ask: 'How do spines in place of broad, flat leaves help a cactus survive in a desert?',
            options: ['Spines have a tiny surface, so far less water evaporates from them', 'Spines take in water from the dry air', 'Spines shade the roots, so the soil stays wet', 'Spines make food faster than leaves'], answer: 0,
            hint: 'What does a broad, flat leaf lose that a spine hardly does?',
            wrong: { 1: 'Desert air holds very little water. What would broad leaves lose?', 2: 'Thin spines make very little shade. Think about evaporation from the plant itself.', 3: 'Food is made in green parts in light; in a cactus the thick green stem does it.' },
            why: 'Spines have far less surface than leaves, so the cactus loses much less water by evaporation; its thick green stem stores water and makes the food instead. The spines also keep thirsty animals away.' },
          { type: 'choice', title: 'In the mangroves',
            text: 'Mudskippers are fish that live on the mudflats of Singapore\'s mangroves. Out of the water, they take in oxygen through their skin, which must stay wet.',
            ask: 'Which of these is a behavioural adaptation of the mudskipper?',
            options: ['Rolling in puddles to keep its skin wet', 'Eyes high on its head, to see above the mud', 'Strong front fins that it uses like arms', 'Skin through which it takes in oxygen'], answer: 0,
            hint: 'Three of these are parts of its body. Which is something it does?',
            wrong: { 1: 'Its eyes are part of its body: structural.', 2: 'Its fins are part of its body, even when it walks on them.', 3: 'Its skin is part of its body: structural.' },
            why: 'Rolling in puddles is something the mudskipper does, so it is behavioural. It works together with a structural adaptation: skin that takes in oxygen only while it is wet.' },
          { type: 'choice', title: 'The soot arrives',
            text: 'Two hundred years ago, smoke from factories blackened the tree bark around some English cities with soot. Try the moths on both barks.',
            fig: { type: 'moths', bark: 'dark', cap: 'Pale bark, or dark bark with soot.' },
            ask: 'Over many years, what most likely happened to the moths near those cities?',
            options: ['Dark moths became common, because more of them survived to breed', 'The pale moths turned dark to hide', 'Nothing: both kinds survived equally, since the moths had not changed', 'All the moths moved to cleaner woods'], answer: 0,
            hint: 'Which moths survive on sooty bark to have young?',
            wrong: { 1: 'A moth cannot change its colour. Which moths survive?', 2: 'The moths had not changed, but the bark had. Run the birds on the dark bark.', 3: 'Moths of both colours stayed. Which survived better?' },
            why: 'Once the bark was dark, pale moths stood out and more were eaten. More dark moths survived to breed, and their young were mostly dark too, so dark moths became common: a change in conditions changed which trait helped them survive.' },
          { type: 'choice', title: 'A dry season',
            text: 'A pond dries up for months each year. As the mud dries, some frogs dig deep into it and stay there, hardly moving, until the rain returns.',
            ask: 'What kind of adaptation is this, and how does it help?',
            options: ['Behavioural: deep in the damp mud, the frog loses little water until the rain returns', 'Structural: its body changes shape for the dry season', 'Behavioural: it hides from predators, so water has nothing to do with it', 'Structural: its skin stops all water loss in the dry season'], answer: 0,
            hint: 'Is digging in a part of its body or something it does? And what is scarce in the dry season?',
            wrong: { 1: 'Its body stays the same. Digging is something it does.', 2: 'The frog digs in just as the pond dries. What is it running short of?', 3: 'Digging is something the frog does, so it is behavioural.' },
            why: 'Digging in and staying still is something the frog does, so it is behavioural. Deep in the damp mud it loses far less water than in the dry air, so it survives a change in conditions that would kill it in the open.' },
          { type: 'choice', title: 'Leaves on the forest floor',
            text: 'Plants on a rainforest floor get only a tiny part of the light that reaches the treetops. Many of them have very large, thin leaves.',
            fig: { type: 'logger', sites: ['field', 'shade'], probes: ['light', 'hum'], site: 'shade', probe: 'light', done: true, static: true, cap: 'Light in the open and in the shade.' },
            ask: 'How do large leaves help these plants survive?',
            options: ['A large leaf traps more of the little light there is, to make food', 'Large leaves keep the plant warm', 'Large leaves lose less water', 'Large leaves make the light there brighter'], answer: 0,
            hint: 'What do plants need light for, and how much light is there?',
            wrong: { 1: 'It is warm on the forest floor. Which physical factor is scarce?', 2: 'A bigger leaf has more surface to lose water from. What does it gain?', 3: 'A leaf can only take in the light that reaches it.' },
            why: 'Plants need light to make their food. Where light is scarce, a large leaf traps more of what there is: a structural adaptation to a physical factor.' },
        ],
        takeaways: [
          'An adaptation is a trait that helps an organism survive in its environment.',
          'Structural adaptations are parts of the body, such as spines or camouflage; behavioural adaptations are things an organism does, such as hunting at night.',
          'When conditions change, organisms whose traits no longer suit them are less likely to survive.',
        ],
        say: { prompt: 'In your own words: why did dark moths become common near sooty cities?',
          ref: 'On dark, sooty bark the pale moths stood out and were eaten by birds, while the dark moths were camouflaged. More dark moths survived to breed, so over the years they became common: a change in the environment changed which trait helped them survive.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'foodweb', title: 'Food chains and webs', mins: 7, ideas: ['lb-flow'],
        goal: 'Read and build food chains and webs, trace the energy from the Sun through them, and explain how photosynthesis and respiration are involved.',
        screens: [
          { type: 'widget', title: 'Who eats whom',
            text: 'Each arrow in this garden food web points from a food to the animal that eats it.',
            ask: 'Build a food chain of four organisms, starting with a plant.',
            widget: { type: 'foodweb', goal: { chain: 4 } },
            hint: 'Start with the grass or the shrub, then follow an arrow to something that eats it.',
            why: 'A food chain starts with a plant, and each organism after it eats the one before. Grass → grasshopper → frog → snake is one of several in this web.' },
          { type: 'say', title: 'Producers and consumers',
            text: [`Green plants are ${term('producers')}: they make their own food by photosynthesis, using light energy. Animals are ${term('consumers')}: they get food by eating other organisms.`, `The arrows in a ${term('food chain')} show the direction in which energy passes. Food chains that link up form a ${term('food web')}.`] },
          { type: 'choice', title: 'Which way?',
            text: 'grass → grasshopper → frog',
            fig: { type: 'foodweb', chain: ['grass', 'grasshopper', 'frog'], static: true, cap: 'The chain in the web.' },
            ask: 'What does the arrow from the grasshopper to the frog show?',
            options: ['Energy passes from the grasshopper to the frog when the frog eats it', 'The grasshopper eats the frog', 'The frog gives energy to the grasshopper', 'The grasshopper is smaller than the frog'], answer: 0,
            hint: 'Which one is the food, and which one is the eater?',
            wrong: { 1: 'The arrow points to the eater. Which animal does it point to?', 2: 'That reads the arrow backwards: energy goes the way the arrow points.', 3: 'Size is not what the arrow shows.' },
            why: 'The arrow points the way the energy goes: from the grasshopper, the food, into the frog that eats it.' },
          { type: 'choice', title: 'Where it starts',
            text: 'In photosynthesis, a plant uses light energy to make glucose from carbon dioxide and water, and gives out oxygen.',
            ask: 'Where does the energy in every food chain in this garden come from in the first place?',
            options: ['Light from the Sun, trapped by plants in photosynthesis', 'The soil, which plants take in through their roots', 'Water, which plants take in from the soil', 'The animals, which make energy as they move'], answer: 0,
            hint: 'Follow any chain back to its start. What does that organism use to make its food?',
            wrong: { 1: 'Roots take in water and mineral salts, but these are not what the plant gets its energy from.', 2: 'Water is a raw material for photosynthesis. Where does the energy come from?', 3: 'Energy cannot be made. Where did the animals get theirs?' },
            why: 'Plants trap light energy from the Sun in photosynthesis and store it in the food they make. Every animal in the web gets its energy, in the end, from that food.' },
          { type: 'choice', title: 'Less at each step',
            text: 'In respiration, every organism releases energy from its food: glucose + oxygen → carbon dioxide + water.',
            fig: { type: 'foodweb', chain: ['grass', 'grasshopper', 'frog', 'snake'], static: true, cap: 'Grass to snake.' },
            ask: 'Only a small part of the energy the grass trapped ever reaches the snake. Where has the rest gone?',
            options: ['At each step, most was released in respiration, used to move and stay alive, and lost as heat', 'It was destroyed as it passed from one organism to the next', 'Energy is lost only when an animal dies', 'The snake makes new energy to make up the difference'], answer: 0,
            hint: 'What does every organism along the chain do with its food, all the time?',
            wrong: { 1: 'Energy is never destroyed. Where could it have gone instead?', 2: 'A living grasshopper uses energy every moment. How?', 3: 'Energy cannot be made, only transferred or converted.' },
            why: 'Energy is never destroyed. At each step, much of it is released in respiration, used for living and lost to the surroundings as heat, so less is left to pass on to the next organism.' },
          { type: 'choice', title: 'No more frogs',
            text: 'A disease kills every frog in the garden. Try it in the web.',
            fig: { type: 'foodweb', mode: 'remove' },
            ask: 'What is likely to happen to the spiders, at first?',
            options: ['They may increase, since fewer animals now eat them', 'They die out, since frogs were their food', 'They decrease, since they have lost one of their foods', 'Nothing, since spiders and frogs are not linked'], answer: 0,
            hint: 'Find the arrow between the spider and the frog. Which way does it point?',
            wrong: { 1: 'Follow the arrow: does the spider eat the frog, or the frog eat the spider?', 2: 'Spiders eat grasshoppers and caterpillars. Did they eat frogs?', 3: 'There is an arrow between them. Follow it.' },
            why: 'Frogs eat spiders, so with no frogs, fewer animals eat spiders, and their numbers may rise at first. Birds still eat them, so they do not rise without limit.' },
          { type: 'choice', title: 'Why a web holds',
            fig: { type: 'foodweb', static: true, cap: 'The garden food web.' },
            ask: 'If every frog died, the snakes would most likely survive. Why?',
            options: ['They also eat birds, so they still have food', 'Snakes can make their own food', 'They would eat spiders instead, as the web shows', 'Snakes can live for years without food'], answer: 0,
            hint: 'Count the arrows that point into the snake.',
            wrong: { 1: 'Only producers make their own food.', 2: 'Look again at the arrows into the snake. Does one come from the spider?', 3: 'Every consumer needs food to stay alive. What else does the snake eat?' },
            why: 'Snakes have two foods in this web, frogs and birds. With the frogs gone they still eat birds: with many links, a food web is more stable than a single food chain.' },
          { type: 'choice', title: 'Spray the caterpillars',
            text: 'In the garden web, caterpillars eat the shrub, and spiders and birds eat the caterpillars. A gardener sprays a pesticide that kills every caterpillar.',
            ask: 'Which is the most likely result?',
            options: ['More of the shrub\'s leaves survive, and the spiders and birds lose one of their foods', 'The shrub dies out, and the birds increase', 'Nothing else changes, since only the caterpillars were sprayed', 'The birds die out, since caterpillars were their only food'], answer: 0,
            hint: 'Think about what ate the caterpillars, and what the caterpillars ate.',
            wrong: { 1: 'The caterpillars ate the shrub. With them gone, does more of it get eaten, or less?', 2: 'Everything linked to the caterpillars by an arrow is affected.', 3: 'Birds also eat snails and spiders in this web.' },
            why: 'With no caterpillars, the shrub loses an animal that ate it, so more of its leaves survive. Spiders and birds lose one food but still have others: one change spreads through the web.' },
          { type: 'choice', title: 'A plant at night',
            text: 'A potted plant photosynthesises during the day.',
            ask: 'Which is true of the plant at night?',
            options: ['It still respires, releasing energy from its food, but it does not photosynthesise', 'It photosynthesises faster, since it is cooler', 'It neither respires nor photosynthesises, since it is resting', 'It respires only at night, and photosynthesises only by day'], answer: 0,
            hint: 'Which process needs light? Which goes on in every living cell?',
            wrong: { 1: 'Photosynthesis needs light energy. Is there any at night?', 2: 'Every living cell needs energy all the time. Which process releases it?', 3: 'Respiration does not stop when the light comes on.' },
            why: 'Photosynthesis needs light, so it stops at night. Respiration releases energy in every living cell, day and night, in plants just as in animals.' },
        ],
        takeaways: [
          'Producers, the green plants, make food by photosynthesis using light energy; consumers get food by eating other organisms.',
          'The arrows in a food chain or web show energy passing from the food to the eater.',
          'At each step much of the energy is released in respiration and lost as heat; a web with many links is more stable than a single chain.',
        ],
        say: { prompt: 'In your own words: how does energy from the Sun reach a snake?',
          ref: 'Plants trap light energy in photosynthesis and store it in the food they make. A grasshopper eats the grass, a frog eats the grasshopper and the snake eats the frog, so the energy passes along the chain, with much of it released in respiration at each step.' },
      },
    ],

    keyIdeas: [
      { id: 'factors', text: '<b>Biotic factors</b> are the living things in an environment; abiotic factors are its physical conditions, such as air, water, temperature, light, minerals and pH.', say: 'What is the difference between biotic and abiotic factors? Give two of each.' },
      { id: 'ecosys', text: 'An <b>ecosystem</b> is the interactions between a community and its physical environment.', say: 'What is an ecosystem?' },
      { id: 'survive', text: 'Each organism survives only within a range of each <b>physical factor</b>, such as light, temperature, water and pH, so the physical factors decide what can live where.', say: 'Why do physical factors matter to the organisms living in a place?' },
      { id: 'logger', text: 'A <b>data logger</b> with probes records physical factors such as light intensity, temperature and pH automatically, over long periods and where a person cannot stay. Places are compared at about the same time of day.', say: 'What can a data logger do that a person with a thermometer cannot easily do?' },
      { id: 'adapt', text: 'An <b>adaptation</b> is a trait that helps an organism survive: structural (a part of its body) or behavioural (something it does). When conditions change, organisms without suitable traits may not survive.', say: 'What is an adaptation? Give one structural and one behavioural example.' },
      { id: 'flow', text: '<b>Energy flows</b> through a food chain from producers, which trap light energy in photosynthesis, to consumers. At each step much of it is released in respiration and lost as heat.', say: 'Where does the energy in a food chain come from, and why is less passed on at each step?' },
    ],

    glossary: [
      { term: 'biotic factor', def: 'A living thing in an environment, such as a plant, an animal, a fungus or bacteria.' },
      { term: 'abiotic factor', def: 'A physical condition in an environment, such as air, water, temperature, light, minerals or pH.' },
      { term: 'community', def: 'All the organisms living in one place.' },
      { term: 'ecosystem', def: 'The interactions between a community and its physical environment.' },
      { term: 'data logger', def: 'An instrument that takes readings from probes automatically, at set times, and stores them.' },
      { term: 'probe', def: 'The part of a data logger that senses a physical factor, such as light intensity, temperature or pH.' },
      { term: 'adaptation', def: 'A trait that helps an organism survive in its environment.' },
      { term: 'structural adaptation', def: 'An adaptation that is a part of the body, such as thick fur or spines.' },
      { term: 'behavioural adaptation', def: 'An adaptation that is something an organism does, such as hunting at night.' },
      { term: 'camouflage', def: 'A colour or shape that makes an organism hard to see against its surroundings.' },
      { term: 'producer', def: 'An organism that makes its own food by photosynthesis, such as a green plant.' },
      { term: 'consumer', def: 'An organism that gets its food by eating other organisms.' },
      { term: 'food chain', def: 'A sequence of organisms, each eaten by the next, showing the direction in which energy passes.' },
      { term: 'food web', def: 'The food chains of a community, linked together.' },
      { term: 'photosynthesis', def: 'The process by which green plants use light energy to make glucose from carbon dioxide and water, giving out oxygen.' },
      { term: 'respiration', def: 'The process in every living cell that releases energy from food: glucose + oxygen → carbon dioxide + water.' },
    ],

    quiz: [
      { type: 'sort', lesson: 'ecosystem',
        ask: 'Sort these factors of a mangrove swamp: biotic or abiotic?',
        bins: ['Biotic', 'Abiotic'],
        items: [['Mangrove trees', 0], ['How salty the water is', 1], ['Crabs', 0], ['The rise and fall of the tide', 1], ['Mudskippers', 0], ['The temperature of the mud', 1]],
        why: 'Trees, crabs and mudskippers are living: biotic. Saltiness, tides and temperature are physical conditions: abiotic.' },
      { type: 'choice', lesson: 'ecosystem',
        text: 'A student wants to compare the light intensity on the sunny side and the shady side of the school building.',
        ask: 'Which method gives a fair comparison?',
        options: ['Use the same light probe on both sides, within a few minutes of each other', 'Measure the sunny side at 9 am and the shady side at 3 pm', 'Use a different probe on each side, at the same moment', 'Measure each side once, on two different days'], answer: 0,
        why: 'Light changes through the day and from day to day. The same probe, used at about the same time, leaves the side of the building as the only thing that differs.' },
      { type: 'choice', lesson: 'ecosystem',
        text: 'Four students describe an ecosystem.',
        ask: 'Which description is correct?',
        options: ['A community of organisms and its physical environment, interacting with each other', 'All the animals living in one place', 'The nonliving conditions in one place', 'One kind of organism living in one place'], answer: 0,
        why: 'An ecosystem has both parts: the community of all its organisms, and the physical environment they interact with. Animals alone leave out the plants and fungi; conditions alone leave out the living things.' },
      { type: 'choice', lesson: 'adapt',
        text: 'An owl hunts at night, when the mice it eats are active.',
        ask: 'What kind of adaptation is hunting at night?',
        options: ['Behavioural: it is something the owl does', 'Structural: it is a part of the owl\'s body', 'Structural: owls have large eyes', 'Not an adaptation: it is a habit, not a trait'], answer: 0,
        why: 'Hunting at night is something the owl does, so it is a behavioural adaptation. Its large eyes are a structural adaptation, but they are not what the question asks about.' },
      { type: 'choice', lesson: 'adapt',
        text: 'A stick insect is long, thin and brown, and stays still on a branch all day.',
        ask: 'How do these traits help it survive?',
        options: ['Birds that hunt by sight mistake it for a twig', 'It takes in water through its body, like a twig', 'Its colour frightens birds away', 'It makes its own food, like the branch'], answer: 0,
        why: 'Its shape and colour (structural) and keeping still (behavioural) make it look like a twig: camouflage, so birds that hunt by sight pass it by.' },
      { type: 'choice', lesson: 'adapt',
        text: 'A hare in a snowy region grows a white coat each winter. One year the snow comes very late, and the hares turn white while the ground is still brown.',
        ask: 'What is the likely result?',
        options: ['More hares are caught, because they stand out against the brown ground', 'Fewer hares are caught, because white is always hard to see', 'No change, because colour does not affect survival', 'The hares turn brown again within a day'], answer: 0,
        why: 'A white coat is camouflage only against snow. When conditions change and the ground stays brown, the same trait makes the hares stand out, so more are caught.' },
      { type: 'choice', lesson: 'foodweb',
        text: 'algae → water flea → small fish → heron',
        ask: 'Which statement about this food chain is true?',
        options: ['The algae trap light energy in photosynthesis; the others are consumers', 'The heron is the producer, since the chain ends with it', 'Energy passes from the heron back down to the algae', 'The water flea is a producer, since it eats the algae'], answer: 0,
        why: 'The chain starts with the producer, the algae, which photosynthesise. Every organism after it is a consumer, and energy passes the way the arrows point.' },
      { type: 'choice', lesson: 'foodweb',
        text: 'In a field, owls and snakes both eat mice, and snakes also eat frogs. Farmers poison the mice.',
        ask: 'What is likely to happen to the frogs?',
        options: ['They decrease, because the snakes eat more frogs with fewer mice to eat', 'They increase, because the mice ate the frogs', 'Nothing, because frogs do not eat mice', 'They die out, because they ate the poisoned mice'], answer: 0,
        why: 'With fewer mice, the snakes rely more on their other food, the frogs, so more frogs are eaten. A change to one population spreads through the web.' },
      { type: 'choice', lesson: 'foodweb',
        text: 'Plants give out oxygen in the light.',
        ask: 'Which process releases energy from food in both plants and animals, day and night?',
        options: ['Respiration', 'Photosynthesis', 'Digestion', 'Evaporation'], answer: 0, cols: true,
        why: 'Respiration releases energy from food in every living cell, all the time. Photosynthesis stores light energy in food, and happens only in green plants in the light.' },
    ],

    simulate: [
      { title: 'The data logger', intro: 'Take a data logger and four probes to four places in a school garden.',
        widget: { type: 'logger' },
        prompts: ['Which place differs most from the open field, and in which factors?', 'Which readings would you expect to change most at night?', 'Which organisms live where, and which factor do you think matters most to each?'] },
      { title: 'Moths on bark', intro: 'Let birds hunt pale and dark moths on pale or sooty bark.',
        widget: { type: 'moths' },
        prompts: ['On which bark do the pale moths survive better? Why?', 'What would happen over many years if the soot was cleaned away?', 'Which other animals use camouflage to survive?'] },
      { title: 'A garden food web', intro: 'Build food chains, or remove one kind of organism and see what follows.',
        widget: { type: 'foodweb', modes: true },
        prompts: ['How many food chains can you find that end with the snake?', 'Which organism, removed, affects the most others?', 'Remove the grass. Why do the frogs survive, though grasshoppers die out?'] },
    ],
  });
})();
