/* =========================================================
   Biology · Transport systems in living things · Lower Secondary
   Unit: why a large organism needs a transport system; the blood
   vessels and the heart; diffusion between the blood and the
   cells. Transport in plants and what happens when a part fails
   come in the later lessons.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 15, "Transport Systems in Living Things": the functions
   of the blood vessels (arteries carry blood away from the heart,
   veins carry blood towards the heart, capillaries are the site
   of exchange of substances; structures of the vessels and the
   heart are not required); (starred) the need for a transport
   system in multicellular organisms; how diffusion facilitates
   the transport of substances in humans (digested food and oxygen
   from blood to tissues) and in plants (gases and mineral salts
   into and out of plant cells); (starred) the xylem and the
   phloem; (starred) osmosis at the roots; (starred practice)
   inferring from investigation that the xylem transports water
   and mineral salts; and the values outcomes on drug abuse and on
   the ethics of heart transplants. From the theme: how the parts
   work together, and how the malfunction of one part affects the
   system.
   Notes on scope:
   The body of cells in `reach` is a model: oxygen is taken to
   reach about two cells deep in the time the cells need it, an
   illustrative rule that shows why a thick body needs vessels.
   The circulation is drawn as a plan, the heart as one box: its
   structure is not required. The plan sends blood from the heart
   to the body organs and back, then to the lungs and back, as
   Primary Science draws it; the double circulation is named only
   in Sec 3 and 4, and the blood's path through the heart twice
   is told, not explained. That the artery to the lungs carries
   blood poor in oxygen is used once, to show that a vessel is
   named by which way its blood flows. The capillary's dots of
   oxygen, digested food and carbon dioxide are illustrative.
   Digested food passing from the gut into the blood is called
   diffusion, as in the digestive system topic; that absorption
   also uses active transport is Sec 3 and 4. Red blood cells,
   plasma and haemoglobin are Sec 3 and 4 and are not named.
   In the plant lessons: the dye's rise in celery, 5 cm an hour, is
   illustrative. Xylem and phloem are named, but not the bundles
   they run in (Sec 3 and 4). The phloem of a tree is placed in its
   bark and the xylem in the wood, which is true of woody stems.
   Osmosis is described, as the syllabus asks, as water moving
   through a membrane from a dilute solution into a more
   concentrated one; water potential is Sec 3 and 4. Mineral salts
   are said to diffuse into root hair cells when there are more of
   them outside, as the syllabus words it; that roots also take
   them in by active transport is Sec 3 and 4. Leaves losing water
   to the air is told without naming transpiration (Sec 3 and 4).
   A fungus that blocks the xylem is real (it kills banana plants,
   for one), and the plant's faults are drawn larger than life.
   In When transport goes wrong: a blocked artery of the heart's
   own muscle is told as a heart attack, without the heart's
   structure, which is not required. The harms of drug abuse are
   given in general terms (a racing or uneven heartbeat, raised
   blood pressure, damaged vessels, infections from shared
   needles), as health education gives them; no drug is named. The
   Human Organ Transplant Act is described as it stands in 2026:
   adult citizens and permanent residents are presumed to consent
   to giving their kidneys, liver, heart and corneas after death
   unless they opt out, and those who opt out get lower priority if
   they later need one of these organs. Its details should be
   checked against the Ministry of Health if the law changes.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;

  window.Studio.topic({
    id: 'b-trs', subject: 'biology', floor: 1,
    unit: 'Lower Sec: transport in humans and plants',
    blurb: 'A large body needs a way to carry food and oxygen to cells far from its surface. This unit follows the blood from the heart round the body and back, watches diffusion at work where the blood passes the cells, traces water and food through a plant, and asks what happens when one part fails.',

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'need', title: 'Why a transport system?', mins: 7, ideas: ['lb-need'],
        goal: 'Explain why a large multicellular organism needs a transport system, while a single cell does not.',
        screens: [
          { type: 'widget', title: 'Oxygen from the water',
            text: 'A tiny flat worm lives in a pond. It has no blood vessels: every cell gets its oxygen by diffusion from the water, through its surface. Suppose a body like it were thicker.',
            ask: 'Make the body 10 cells thick and let the oxygen diffuse in.',
            widget: { type: 'reach', t: 2, tCtl: true, vesselCtl: false, goal: { t: 10 } },
            hint: 'Use the thickness stepper, then let the oxygen diffuse in.',
            why: 'In a body 10 cells thick, only 72 of its 120 cells got enough oxygen. The cells in the middle are too far from the surface: diffusion cannot reach them before the cells on the way use the oxygen up.' },
          { type: 'choice', title: 'Thicker and thicker',
            text: 'At 2 and 4 cells thick, every cell got enough oxygen. At 6 cells thick, 56 of 72 did; at 10 cells thick, 72 of 120.',
            ask: 'Why does a smaller share of the cells get enough oxygen as the body gets thicker?',
            options: ['More of the cells are far from the surface, too far for diffusion to reach them in time', 'A thicker body has less surface in all', 'Each cell of a thicker body needs more oxygen', 'Oxygen cannot diffuse through cells at all'], answer: 0,
            hint: 'Look at where the cells that are short of oxygen are.',
            wrong: { 1: 'A thicker body has more surface, not less. Where do its extra cells lie?', 2: 'Each cell is the same as before. What is different about where the new cells are?', 3: 'It can: cells one layer in still got oxygen, through the cells outside them.' },
            why: 'The surface grows, but the number of cells grows faster, and the new cells lie deep inside. Diffusion is quick over a short distance but far too slow over a long one, so the cells far from the surface go short.' },
          { type: 'say', title: 'A transport system',
            text: [`A ${term('multicellular')} organism is made of many cells. In a large one, most cells are far from the surface, so diffusion alone would be far too slow to supply them.`, `A ${term('transport system')} carries substances such as oxygen and digested food close to every cell, and carries wastes away.`] },
          { type: 'widget', title: 'Into the middle',
            text: 'Your body is millions of cells thick, yet every one of its cells gets oxygen.',
            ask: 'Get oxygen to every cell of this thick body.',
            widget: { type: 'reach', t: 10, tCtl: false, vesselCtl: true, goal: { all: true } },
            hint: 'Try it as it is first. What could carry oxygen deep inside?',
            hint2: 'Add blood vessels, then let the oxygen diffuse in.',
            why: 'Blood vessels carry oxygen deep into the body, so every cell is now close to the surface or to a vessel. From a vessel, the oxygen still diffuses the last short way into each cell.' },
          { type: 'choice', title: 'Still diffusion',
            ask: 'With blood vessels in place, how does oxygen get from a vessel into a cell?',
            options: ['By diffusion, over the short distance from the vessel to the cell', 'The vessel pumps it into each cell', 'It no longer has to move: the vessels run inside every cell', 'Each cell pulls it in through its membrane'], answer: 0,
            hint: 'The vessels carry oxygen close. What covers the last short way?',
            wrong: { 1: 'The heart pumps the blood along the vessels. What moves the oxygen out of the blood?', 2: 'The vessels run between the cells, not inside them.', 3: 'A membrane lets substances through; it does not pull them.' },
            why: 'The transport system covers the long distance, carrying oxygen close to every cell. Diffusion still covers the last short distance, from the blood into the cell.' },
          { type: 'multi', title: 'What travels',
            ask: 'Which of these does your transport system carry?',
            options: ['Oxygen, to the cells', 'Digested food, to the cells', 'Carbon dioxide, away from the cells', 'Undigested fibre, from the gut', 'Bubbles of air, from the lungs'], answers: [0, 1, 2],
            hint: 'Think of what every cell needs, and what every cell makes.',
            why: 'Every cell needs oxygen and digested food for respiration, and makes carbon dioxide, which must be carried away. Undigested fibre never enters the blood; it passes on through the gut. Oxygen is carried in the blood, not as bubbles of air.' },
          { type: 'choice', title: 'One cell',
            text: 'An amoeba is a living thing made of a single cell, about half a millimetre across, that lives in pond water.',
            ask: 'Why does it need no transport system?',
            options: ['Every part of it is close to its surface, so diffusion is fast enough', 'It does not need oxygen', 'It is too simple to have one', 'It takes in food but makes no waste'], answer: 0,
            hint: 'How far is any part of it from the water?',
            wrong: { 1: 'It respires, like every cell, so it needs oxygen.', 2: 'Being simple is not the reason. How far is any part of it from the water?', 3: 'It makes carbon dioxide in respiration, like every cell.' },
            why: 'In one small cell, nothing is far from the surface, so oxygen diffuses in and carbon dioxide diffuses out fast enough. It is large, multicellular organisms that need a transport system.' },
          { type: 'choice', title: 'A tall tree',
            text: 'A rain tree can grow 25 m tall. Its leaves need water from the soil, and its roots need food made in the leaves.',
            ask: 'What does this tell you about the tree?',
            options: ['It needs a transport system too, since diffusion over metres would be far too slow', 'Water and food diffuse up and down the trunk in time', 'A tree is not multicellular, so it needs no transport system', 'The leaves need no water, since they make their own food'], answer: 0,
            hint: 'Diffusion is quick only over tiny distances. How tall is the tree?',
            wrong: { 1: 'Diffusion is quick only over tiny distances. How long is the trunk?', 2: 'A tree is made of millions of cells.', 3: 'Leaves need water to make food.' },
            why: 'A tree is a large multicellular organism: its leaves are metres from its roots. It has its own transport system, tubes that carry water up from the roots and food from the leaves, which comes in a later lesson.' },
        ],
        takeaways: [
          'Diffusion is fast over a short distance but far too slow over a long one.',
          'In a large multicellular organism most cells are far from the surface, so it needs a transport system to carry substances close to every cell.',
          'From the transport system, substances still diffuse the last short way into each cell.',
        ],
        say: { prompt: 'In your own words: why does a large animal need a transport system, when a single cell does not?',
          ref: 'In a large multicellular animal most cells are far from the surface, so diffusion alone would be too slow to supply them. A single cell is small, so every part of it is close to its surface and diffusion is fast enough.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'vessels', title: 'Arteries, veins and capillaries', mins: 7, ideas: ['lb-vessels'],
        goal: 'Say what arteries, veins and capillaries each do, and name a vessel from the way its blood flows.',
        screens: [
          { type: 'widget', title: 'Once round',
            text: `Your ${term('heart')} pumps blood through tubes called blood vessels, to every organ and back. In this plan, the blood is about to leave the heart for the body organs.`,
            ask: 'Move the blood on until it is back at the heart.',
            widget: { type: 'bloodloop', mode: 'follow', goal: { lap: true } },
            hint: 'Keep pressing Move the blood on, and read what happens at each place.',
            why: 'The blood went from the heart to the body organs and back, then to the lungs and back. Wherever it left the heart, it was in an artery; wherever it returned, in a vein; inside the organs, it passed through capillaries.' },
          { type: 'say', title: 'Three kinds of vessel',
            text: [`${term('Arteries')} carry blood away from the heart.`, `${term('Veins')} carry blood towards the heart.`, `${term('Capillaries')} are tiny vessels between the cells of every organ, joining the arteries to the veins. Substances pass between the blood and the cells there.`] },
          { type: 'widget', title: 'Name them',
            text: 'The arrows show which way the blood flows in each vessel.',
            ask: 'Tap each lettered vessel and name it.',
            widget: { type: 'bloodloop', mode: 'name', goal: { name: true } },
            hint: 'For each vessel, ask: does its blood flow away from the heart, towards it, or through an organ?',
            hint2: 'P and S leave the heart; R and U return to it; Q and T run through the organs.',
            why: 'P and S carry blood away from the heart, so they are arteries. R and U carry it back, so they are veins. Q and T run through the organs, so they are capillaries.' },
          { type: 'choice', title: 'Poor in oxygen, but an artery',
            text: 'In the plan, S carries blood that is poor in oxygen from the heart to the lungs. A classmate says S must be a vein, because arteries carry blood rich in oxygen.',
            ask: 'Who is right?',
            options: ['S is an artery: a vessel is named by which way it carries blood, not by what the blood holds', 'The classmate: S is a vein, because its blood is poor in oxygen', 'Neither: S is a capillary, because it goes to the lungs', 'Both: S is an artery near the heart and a vein near the lungs'], answer: 0,
            hint: 'Go back to what artery and vein mean.',
            wrong: { 1: 'Which way does the blood in S flow, towards the heart or away from it?', 2: 'The capillaries run through the lungs; S carries blood to them.', 3: 'A vessel is one kind along its whole length.' },
            why: 'Arteries carry blood away from the heart and veins carry it towards the heart, whatever the blood holds. Most arteries carry blood rich in oxygen, but the one to the lungs does not: the direction decides.' },
          { type: 'sort', title: 'Which way?',
            ask: 'Sort these vessels by the way their blood flows.',
            bins: ['Away from the heart: artery', 'Towards the heart: vein'],
            items: [['From the heart to the brain', 0], ['From the legs to the heart', 1], ['From the heart to the lungs', 0], ['From the lungs to the heart', 1], ['From the heart to the gut', 0], ['From the arm to the heart', 1]],
            hint: 'Read each one for where its blood starts.',
            why: 'Every vessel that carries blood out of the heart is an artery, and every vessel that brings it back is a vein, wherever it goes.' },
          { type: 'choice', title: 'Where substances pass',
            text: 'Oxygen and digested food must get out of the blood and into the body’s cells.',
            ask: 'Where does this happen?',
            options: ['In the capillaries, which run between the cells of every organ', 'In the arteries, as soon as the blood leaves the heart', 'In the veins, on the way back to the heart', 'In the heart, which hands them to the cells'], answer: 0,
            hint: 'Which vessels come close to the cells?',
            wrong: { 1: 'Arteries carry blood to the organs; they do not reach close to each cell.', 2: 'By the time the blood is in a vein, it has already given up much of its oxygen. Where did that happen?', 3: 'The heart pumps the blood; it does not reach the cells of other organs.' },
            why: 'Capillaries run between the cells of every organ, so the blood comes close to every cell. That is where substances pass between the blood and the cells: the site of exchange.' },
          { type: 'choice', title: 'The pump',
            text: 'The heart is a pump: it keeps the blood flowing through the vessels.',
            ask: 'Suppose the heart stopped pumping. What would happen to the cells of the body?',
            options: ['They would soon run short of oxygen and digested food, since fresh blood would stop reaching the capillaries', 'Nothing, since the blood already in the capillaries holds enough for days', 'They would be fine as long as the person kept breathing', 'Only the cells of the heart itself would be harmed'], answer: 0,
            hint: 'What does the flowing blood bring to the capillaries?',
            wrong: { 1: 'Cells use oxygen all the time. How long would the blood in one capillary last?', 2: 'Breathing brings oxygen into the lungs. What carries it from there to the cells?', 3: 'Every organ depends on the blood the heart pumps.' },
            why: 'The heart is the pump of the transport system. If it stops, the blood stops moving, and fresh oxygen and digested food stop reaching the capillaries, so cells all over the body are soon harmed, those of the brain within minutes. One failing part affects the whole system.' },
          { type: 'choice', title: 'A drip in the hand',
            text: 'In hospital, a medicine may be dripped slowly into a vein in the back of the hand.',
            ask: 'How does it reach the rest of the body?',
            options: ['The vein carries it towards the heart, which pumps it out through arteries to every organ', 'The vein carries it straight to the organs that need it', 'It stays in the hand until it diffuses out through the skin', 'It travels down the arm to the fingers first'], answer: 0,
            hint: 'Follow the blood from the vein.',
            wrong: { 1: 'Which way does the blood in a vein flow?', 2: 'It is already inside a blood vessel. Where does that vessel lead?', 3: 'The blood in a vein flows towards the heart, not away from it.' },
            why: 'A vein carries blood towards the heart. The heart then pumps the blood, with the medicine in it, out through arteries to every organ, where it passes out of the capillaries into the cells.' },
        ],
        takeaways: [
          'Arteries carry blood away from the heart; veins carry blood towards the heart.',
          'Capillaries run between the cells of every organ, and substances pass between the blood and the cells there.',
          'The heart is the pump that keeps the blood flowing; a vessel is named by which way its blood flows, not by what the blood holds.',
        ],
        say: { prompt: 'In your own words: what do arteries, veins and capillaries each do?',
          ref: 'Arteries carry blood away from the heart and veins carry it back towards the heart. Capillaries run between the cells of every organ, and substances pass between the blood and the cells there.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'exchange', title: 'Diffusion at the capillaries', mins: 7, ideas: ['lb-difftr'],
        goal: 'Explain how diffusion moves oxygen, digested food and carbon dioxide between the blood and the cells, and why the blood must keep flowing.',
        screens: [
          { type: 'widget', title: 'Past the cells',
            text: 'Blood flows through a capillary beside some muscle cells. It arrives rich in oxygen and digested food.',
            ask: 'Watch for a minute.',
            widget: { type: 'capillary', goal: { run: true } },
            hint: 'Press Watch for a minute, then read the counts.',
            why: 'Oxygen and digested food passed out of the blood into the cells, and carbon dioxide passed from the cells into the blood. The blood left with 7 dots of oxygen, 3 fewer than it arrived with.' },
          { type: 'choice', title: 'Why that way?',
            ask: 'Why does oxygen move from the blood into the cells, and not from the cells into the blood?',
            options: ['There is more oxygen in the blood than in the cells, because the cells keep using it in respiration', 'The heart pushes the oxygen into the cells', 'The cells pull oxygen in through their membranes', 'Oxygen always moves downwards'], answer: 0,
            hint: 'Count the oxygen in the blood and in the cells.',
            wrong: { 1: 'The heart moves the blood along the vessels. What moves the oxygen out of the blood?', 2: 'A membrane lets substances through. What decides which way most of them go?', 3: 'The cells could just as well be above the capillary. Compare where there is more oxygen.' },
            why: 'Diffusion is the net movement of particles from where they are more concentrated to where they are less. Cells use oxygen in respiration, so it stays less concentrated in them than in the blood, and oxygen keeps diffusing in.' },
          { type: 'say', title: 'Diffusion and transport',
            text: ['The blood carries substances the long way, from the gut and the lungs to every organ.', `At the capillaries, ${term('diffusion')} carries them the last short way: digested food and oxygen diffuse from the blood into the cells, and carbon dioxide diffuses from the cells into the blood.`] },
          { type: 'widget', title: 'A working muscle',
            text: 'When you run, the cells of your leg muscles respire faster.',
            ask: 'Make more oxygen pass into the cells each minute.',
            widget: { type: 'capillary', ctl: ['act'], goal: { more: true } },
            hint: 'Look at the choices for the muscle.',
            why: 'Working cells use oxygen faster, so it stays lower inside them. The difference between the blood and the cells is greater, so 6 dots of oxygen diffused in each minute instead of 3.' },
          { type: 'choice', title: 'Carbon dioxide',
            ask: 'Why does carbon dioxide diffuse from the muscle cells into the blood?',
            options: ['The cells make it in respiration, so it is more concentrated in them than in the blood', 'The blood pulls it out of the cells', 'It is lighter than oxygen, so it rises into the capillary', 'The cells push it out to make room for food'], answer: 0,
            hint: 'Where is carbon dioxide made?',
            wrong: { 1: 'Blood does not pull. Compare where there is more carbon dioxide.', 2: 'Diffusion does not depend on up or down.', 3: 'Diffusion needs no pushing. What makes it go from the cells to the blood?' },
            why: 'Respiration makes carbon dioxide inside the cells, so it is more concentrated there than in the blood flowing past. It diffuses into the blood, which carries it away to the lungs.' },
          { type: 'widget', title: 'A blockage',
            text: 'Sometimes a blood vessel becomes blocked, so no fresh blood reaches the capillaries beyond it.',
            ask: 'Block the blood supply and watch for a minute.',
            widget: { type: 'capillary', ctl: ['flow'], goal: { stop: true } },
            hint: 'Choose Blocked for the blood.',
            why: 'At first oxygen still diffused in, from the blood already in the capillary. But no fresh blood arrived, so the oxygen in the capillary soon ran low, little was left to diffuse in, and the cells, still respiring, ran out.' },
          { type: 'choice', title: 'Why the flow matters',
            ask: 'Why must the blood keep flowing past the cells for diffusion to keep supplying them?',
            options: ['Fresh blood keeps the oxygen in the capillary more concentrated than in the cells, so the difference stays', 'Moving blood pushes the oxygen through the capillary wall', 'Diffusion only happens in a moving liquid', 'Flowing blood is warmer, and only warm oxygen diffuses'], answer: 0,
            hint: 'In the blocked capillary, what happened to the oxygen in the blood?',
            wrong: { 1: 'Diffusion needs no push. What does the flow keep the same?', 2: 'Dye diffuses through still water. What ran out in the blocked capillary?', 3: 'Temperature changes how fast diffusion goes; it does not stop it. What ran out?' },
            why: 'Oxygen diffuses into the cells only while there is more of it in the blood than in the cells. The flow keeps bringing fresh blood rich in oxygen, so the difference stays. A blockage stops that, and the cells beyond it starve: one failing part harms the whole system.' },
          { type: 'choice', title: 'Glucose both ways',
            text: 'After a meal, glucose passes from the small intestine into the blood. In a muscle, glucose passes out of the blood into the cells.',
            ask: 'How can diffusion move glucose into the blood in one place and out of it in another?',
            options: ['Each time, glucose moves from where it is more concentrated to where it is less', 'Diffusion changes direction at the heart', 'In the gut it is diffusion; in the muscle it must be pumping', 'Glucose always moves towards the muscles'], answer: 0,
            hint: 'Where is there more glucose: in the gut after a meal, or in the blood? In the blood, or in a working muscle cell?',
            wrong: { 1: 'The heart pumps the blood; it does not change which way diffusion goes.', 2: 'Both are diffusion. Compare where the glucose is more concentrated in each place.', 3: 'In the gut, glucose moves into the blood, away from any muscle.' },
            why: 'After a meal there is more glucose in the gut than in the blood, so it diffuses into the blood. In a muscle there is more in the blood than in the cells, which use it in respiration, so it diffuses out. The direction always follows the difference in concentration.' },
        ],
        takeaways: [
          'At the capillaries, oxygen and digested food diffuse from the blood into the cells, and carbon dioxide diffuses from the cells into the blood.',
          'Each substance diffuses from where it is more concentrated to where it is less; cells keep their oxygen low by using it in respiration.',
          'The blood must keep flowing to keep the difference: a blocked vessel starves the cells beyond it.',
        ],
        say: { prompt: 'In your own words: how does oxygen get from your blood into a muscle cell, and why does it go that way?',
          ref: 'Oxygen diffuses from the blood in the capillaries into the muscle cell, because it is more concentrated in the blood than in the cell. The cell keeps using oxygen in respiration, so the difference stays and oxygen keeps diffusing in.' },
      },
      /* ---------------- 4 ---------------- */
      {
        id: 'plants', title: 'Transport in plants', mins: 8, ideas: ['lb-xyl', 'lb-osmroot', 'lb-difftr'],
        goal: 'Say what the xylem and the phloem carry, and explain how water enters a root by osmosis.',
        screens: [
          { type: 'widget', title: 'Celery in red dye',
            text: 'A stalk of celery, cut from its plant, stands in water coloured with red dye. Water will travel up the stalk, carrying the dye with it.',
            ask: 'Leave the stalk in the dye, then cut across it where the dye has reached.',
            widget: { type: 'celery', t: 0, cuts: ['low', 'mid', 'top'], goal: { see: true } },
            hint: 'Give it a few hours in the dye first, then cut near the bottom.',
            why: 'The red shows only in small spots, in a ring near the edge, and the rest of the stalk stays pale. The water travelled up in particular tubes, not through every cell.' },
          { type: 'choice', title: 'Particular tubes',
            ask: 'What do the red spots tell you?',
            options: ['Water travels up the stalk in particular tubes, which carried the dye', 'Every cell of the stalk carries water upwards', 'The stalk makes red dye in some of its cells', 'Water travels down the stalk from the leaves'], answer: 0,
            hint: 'Is the red everywhere in the cut, or only in some places?',
            wrong: { 1: 'If every cell carried the water, the whole cut would be red. Where is the red?', 2: 'A stalk stood in plain water has no red spots, so the red came from the dye.', 3: 'The stalk stood with its base in the dye. Which way did the dye go?' },
            why: 'Only some places took up the dye, so water moves up the stalk in particular tubes. They are called the xylem.' },
          { type: 'say', title: 'Xylem and phloem',
            text: [`The tubes that carried the dye are the ${term('xylem')}. Xylem carries water and ${term('mineral salts')} from the roots to the other parts of the plant.`, `Beside the xylem runs the ${term('phloem')}. Phloem carries food made in the leaves to the other parts of the plant: the roots, the growing tips, the flowers and the fruits.`] },
          { type: 'widget', title: 'Up to the leaves',
            text: 'The water rising in the stalk is on its way somewhere.',
            ask: 'Find out whether the dye reaches the leaves.',
            widget: { type: 'celery', t: 1, goal: { leaf: true } },
            hint: 'Cut a leaf. If it is still green, give a fresh stalk longer in the dye.',
            hint2: 'Set 4 hours in the dye, then cut a leaf.',
            why: 'After about 4 hours the veins of the leaves turn red. The xylem runs up the stalk and on into every leaf, through its veins, carrying water to the cells that make food.' },
          { type: 'widget', title: 'Food for the roots',
            text: 'A young tree makes its food in its leaves, by photosynthesis. Its roots are underground in the dark and make none, yet they need food to stay alive and grow.',
            ask: 'Show the tubes that carry food to the roots.',
            widget: { type: 'plant', mode: 'flow', goal: { pick: 'phloem' } },
            hint: 'Which tubes start in the leaves?',
            why: 'The phloem carries food from the leaves to the parts that cannot make it: down to the roots, and up to the fruit and the growing tip. The xylem carries water and mineral salts only upwards, from the roots.' },
          { type: 'widget', title: 'A ring of bark',
            text: 'In a tree, the phloem lies in the bark and the xylem lies in the wood beneath. Gardeners have long known what happens when a ring of bark is cut from a trunk.',
            ask: 'Remove a ring of bark, then wait a few weeks.',
            widget: { type: 'plant', mode: 'fault', faults: ['none', 'ring'], goal: { fault: 'ring' } },
            hint: 'Choose Bark ringed, then wait.',
            why: 'The bark just above the ring swelled with food that the phloem carried down and could take no further, and the roots below were cut off from food. The leaves stayed fresh, because the xylem in the wood still carried water up.' },
          { type: 'choice', title: 'Months later',
            ask: 'What happens to the ringed tree over the following months?',
            options: ['Its roots starve and die, and then the whole tree dies', 'Nothing, since its leaves still get water', 'The ring grows back at once and the tree recovers', 'Only the leaves die, since the phloem carries water to them'], answer: 0,
            hint: 'What do the roots need that only the leaves can make?',
            wrong: { 1: 'The leaves are fine for now. What are the roots missing?', 2: 'Bark takes years to grow across a full ring, if it ever does. What happens to the roots meanwhile?', 3: 'The phloem carries food, not water. Which part is cut off from its food?' },
            why: 'Without food from the phloem, the roots cannot respire or grow, so they die. Then nothing takes in water, and the whole tree dies. Cutting one part harms the whole plant.' },
          { type: 'widget', title: 'Into the root',
            text: `Water enters a plant through its ${term('root hair cells')}, which grow out between the particles of soil. A field near the coast was flooded by the sea last week.`,
            ask: 'Find soil water from which water moves into the root hair cell.',
            widget: { type: 'roothair', soil: 'sea', goal: { into: true } },
            hint: 'Wait an hour and watch which way the water goes. Then try the other soil water.',
            why: 'After rain, the soil water is more dilute than the cell sap, so water moves into the root hair cell through its membrane. In soil flooded by the sea, the soil water is more concentrated than the sap, so water moves out.' },
          { type: 'say', title: 'Osmosis',
            text: [`${term('Osmosis')} is the movement of water through a membrane, from a dilute solution into a more concentrated one. It is how water enters the root hair cells from the soil.`, 'Other substances enter and leave plant cells by diffusion: mineral salts diffuse into the root hair cells when there are more of them in the soil water than in the cell, and gases diffuse into and out of the cells of a leaf.'] },
          { type: 'choice', title: 'Gases in a leaf',
            text: 'On a sunny day, the cells of a leaf photosynthesise, using carbon dioxide and making oxygen.',
            ask: 'Which way does carbon dioxide move between the air and the leaf’s cells, and why?',
            options: ['Into the cells, by diffusion, because they use it up, so it is less concentrated inside', 'Out of the cells, because they make it', 'Into the cells, carried there by the phloem', 'It does not move: the leaf makes its own'], answer: 0,
            hint: 'Photosynthesis uses carbon dioxide. Where is there less of it?',
            wrong: { 1: 'In sunlight a leaf uses carbon dioxide faster than it makes it. Where is it less concentrated?', 2: 'The phloem carries food from the leaves. How do gases get in?', 3: 'Photosynthesis uses carbon dioxide; it does not make it.' },
            why: 'Photosynthesis uses carbon dioxide, so it stays less concentrated in the leaf’s cells than in the air, and it diffuses in. Oxygen, which photosynthesis makes, diffuses out.' },
        ],
        takeaways: [
          'The xylem carries water and mineral salts from the roots to the other parts of the plant; the phloem carries food from the leaves to the other parts.',
          'Water enters the root hair cells by osmosis, from the dilute soil water into the more concentrated cell sap.',
          'Gases and mineral salts move into and out of plant cells by diffusion.',
        ],
        say: { prompt: 'In your own words: what do the xylem and the phloem each carry, and how does water get into a root?',
          ref: 'The xylem carries water and mineral salts from the roots to the rest of the plant, and the phloem carries food from the leaves to the rest of the plant. Water enters the root hair cells by osmosis, from the dilute soil water into the more concentrated cell sap.' },
      },

      /* ---------------- 5 ---------------- */
      {
        id: 'wrong', title: 'When transport goes wrong', mins: 8, ideas: ['lb-trsill'],
        goal: 'Explain how the failure of one part harms a whole transport system, and weigh the questions a heart transplant raises.',
        screens: [
          { type: 'widget', title: 'Wilting in wet soil',
            text: 'A gardener waters a young tree well with fresh water, yet within a few weeks its leaves wilt.',
            ask: 'Find the fault that makes the leaves wilt though the soil is wet with fresh water.',
            widget: { type: 'plant', mode: 'fault', goal: { fault: 'xylem' } },
            hint: 'Try each fault, waiting a few weeks each time. Read the soil as well as the leaves.',
            why: 'A fungus growing in the wood blocks the xylem, so water from the roots cannot reach the leaves. Their cells keep losing water to the air and get none back, so the leaves wilt. Banana plants can be killed this way, by a fungus that blocks their xylem.' },
          { type: 'choice', title: 'Water at the roots',
            ask: 'The roots of the tree with the fungus still take in plenty of water. Why do its leaves wilt?',
            options: ['The blocked xylem cannot carry the water up, while the leaves keep losing water to the air', 'The roots stop taking in water', 'The phloem stops carrying water to the leaves', 'The leaves take in too much water and burst'], answer: 0,
            hint: 'Where is the blockage, and which way must the water travel?',
            wrong: { 1: 'The soil is wet and the roots are healthy. Where does the water get stuck?', 2: 'The phloem carries food, not water.', 3: 'Wilting leaves are short of water, not full of it.' },
            why: 'The roots do their job, but the xylem between them and the leaves is blocked. The leaves lose water and get none back. One failing part harms parts far from it.' },
          { type: 'say', title: 'One part fails',
            text: ['A transport system works as a whole. In a plant, the roots take in water, the xylem carries it up, the leaves make food and the phloem carries it to every part.', 'In you, the heart pumps, the vessels carry the blood, and the capillaries exchange substances with every cell. When one part fails, parts far from it suffer.'] },
          { type: 'choice', title: 'The heart’s own supply',
            text: 'The muscle of the heart works all your life, so its cells need oxygen too. It gets its blood through small arteries of its own. Over many years, fatty deposits can narrow one of them, until it is blocked.',
            ask: 'What happens when it is blocked?',
            options: ['The heart muscle beyond the blockage runs short of oxygen, so the heart pumps less well and every organ may get less blood', 'Nothing, since the heart is always full of blood', 'Only that artery is harmed', 'The blood flows backwards round the blockage'], answer: 0,
            hint: 'Muscle cells beyond a blockage get no fresh blood. What does the heart do for the rest of the body?',
            wrong: { 1: 'The blood inside the heart is pumped through it; the muscle cells are fed by their own arteries. What happens to cells beyond a blockage?', 2: 'The muscle beyond the blockage depends on that artery. What does it run short of?', 3: 'Blood cannot pass a complete blockage. What happens to the cells beyond it?' },
            why: 'Beyond the blockage the muscle cells get no fresh blood, so they run short of oxygen and can stop working or die. This is a heart attack. A weakened heart pumps less blood to every organ, so one blocked vessel can affect the whole body.' },
          { type: 'multi', title: 'Drugs and the transport system',
            text: 'Abusing drugs harms many systems of the body, the transport system among them.',
            ask: 'Which of these are harmful effects of drug abuse on the transport system?',
            options: ['Some drugs make the heart beat too fast or unevenly', 'Some drugs raise blood pressure and damage the blood vessels', 'Sharing needles to inject drugs can carry infections into the blood', 'Drugs make the blood carry more oxygen to every cell', 'Drugs make new blood vessels grow to the muscles'], answers: [0, 1, 2],
            hint: 'Three are harms. The other two would be benefits, which drug abuse does not bring.',
            why: 'Some drugs make the heart race or beat unevenly, which can bring on a heart attack, and some raise blood pressure and damage the vessels, which can cause a stroke when a vessel in the brain is blocked or bursts. Shared needles carry infections straight into the blood, which takes them to every organ.' },
          { type: 'choice', title: 'Every organ',
            ask: 'Why can harm to the heart and blood vessels damage so many other organs?',
            options: ['Every organ depends on the blood to bring oxygen and digested food and take away carbon dioxide', 'The heart controls every organ by sending it messages', 'What the blood carries never leaves the vessels', 'Every organ is part of the heart'], answer: 0,
            hint: 'What does the blood bring to every cell?',
            wrong: { 1: 'The heart is a pump. What does the blood it pumps bring to every organ?', 2: 'Substances pass out of the capillaries into the cells of every organ. What do the cells depend on?', 3: 'The organs are separate, but each depends on what the heart pumps.' },
            why: 'Every cell, in every organ, depends on the blood for oxygen and digested food and to take away carbon dioxide. If the heart or the vessels fail, every organ suffers, the brain within minutes.' },
          { type: 'say', title: 'A new heart',
            text: [`When a heart fails beyond repair, a surgeon may give the patient a ${term('heart transplant')}: the healthy heart of a ${term('donor')} who has died is put in place of their own.`, 'In Singapore, under the Human Organ Transplant Act, adult citizens and permanent residents are counted as willing to give their kidneys, liver, heart and corneas after death, unless they have chosen to opt out.'] },
          { type: 'choice', title: 'Consent',
            text: 'Some countries take organs only from people who chose, while alive, to opt in. Singapore asks those who do not wish to give to opt out.',
            ask: 'Why does the law let a person opt out?',
            options: ['To respect each person’s right to decide what happens to their own body', 'Because organs from some people do not work', 'To make transplants cheaper', 'Because doctors cannot tell whether a heart is healthy'], answer: 0,
            hint: 'What do opting in and opting out both let a person do?',
            wrong: { 1: 'Whether an organ is suitable is decided by doctors at the time. What does opting out let the person decide?', 2: 'Cost is not the reason. What does the choice protect?', 3: 'Doctors test every organ. What does opting out protect?' },
            why: 'Both systems turn on consent: a person’s say over their own body. Opting in waits for a yes; opting out takes a yes unless the person says no, which gives more organs but asks each person to know the law and decide. People weigh this differently, and that is the ethical question.' },
          { type: 'multi', title: 'Who gets the heart?',
            text: 'There are far fewer donor hearts than patients waiting for one, so doctors must decide who receives each heart.',
            ask: 'Which of these are fair grounds for deciding?',
            options: ['How urgently the patient needs a new heart', 'How well the heart matches the patient’s body, such as blood group and size', 'How long the patient has been waiting', 'How rich the patient is', 'How famous the patient is'], answers: [0, 1, 2],
            hint: 'Three are about the patient’s need and the chance that the heart will work. Two are not.',
            why: 'Urgency, a good match and time on the waiting list give each heart the best chance of saving a life and treat patients equally; wealth and fame do not. In Singapore, a person who has opted out is given lower priority if they later need one of these organs. Some people think that fair, and others do not.' },
        ],
        takeaways: [
          'When one part of a transport system fails, parts far from it suffer: a blocked xylem wilts the leaves, and a blocked artery starves the heart muscle beyond it.',
          'Drug abuse harms the heart and the blood vessels, and so every organ that depends on the blood.',
          'Heart transplants raise questions of consent, and of who should receive the few hearts there are.',
        ],
        say: { prompt: 'In your own words: why can a problem in one part of a transport system harm the whole organism?',
          ref: 'The parts of a transport system depend on one another, and every cell depends on what it carries. If one part fails, such as a blocked xylem or a blocked artery, substances stop reaching the cells beyond it, so parts far from the fault are harmed too.' },
      },
    ],

    keyIdeas: [
      { id: 'need', text: 'In a large <b>multicellular organism</b> most cells are far from the surface, so diffusion alone would be too slow to supply them. A transport system carries substances close to every cell.', say: 'Why does a large multicellular organism need a transport system?' },
      { id: 'vessels', text: '<b>Arteries</b> carry blood away from the heart and veins carry blood towards the heart. A vessel is named by which way its blood flows, not by what the blood holds.', say: 'What do arteries and veins each do?' },
      { id: 'capex', text: '<b>Capillaries</b> run between the cells of every organ, joining arteries to veins. They are the site of exchange, where substances pass between the blood and the cells.', say: 'What happens in the capillaries?' },
      { id: 'diffuse', text: 'At the capillaries, digested food and oxygen <b>diffuse</b> from the blood into the cells, and carbon dioxide diffuses from the cells into the blood, each from where it is more concentrated to where it is less.', say: 'How do substances pass between the blood and the cells?' },
      { id: 'pump', text: 'The heart is a <b>pump</b> that keeps the blood flowing, so fresh blood keeps up the difference in concentration. If a vessel is blocked, the cells beyond it run short.', say: 'Why must the blood keep flowing, and what happens if a vessel is blocked?' },
      { id: 'xylem', text: 'The <b>xylem</b> carries water and mineral salts from the roots to the other parts of the plant. The phloem carries food from the leaves to the other parts.', say: 'What do the xylem and the phloem each carry?' },
      { id: 'osmosis', text: 'Water enters the root hair cells by <b>osmosis</b>: it moves through the membrane from the dilute soil water into the more concentrated cell sap.', say: 'How does water get into a root?' },
      { id: 'plantdiff', text: 'Gases and mineral salts move into and out of plant cells by <b>diffusion</b>: in sunlight, carbon dioxide diffuses into the cells of a leaf, and oxygen diffuses out.', say: 'How do gases and mineral salts get into and out of plant cells?' },
      { id: 'fail', text: 'When <b>one part fails</b>, parts far from it suffer: a blocked xylem wilts the leaves, a ringed trunk starves the roots, and a blocked artery starves the heart muscle beyond it.', say: 'Why does the failure of one part harm the whole system?' },
      { id: 'ethics', text: 'Drug abuse harms the heart and the blood vessels. A <b>heart transplant</b> raises questions of donor consent and of fair priority for the few hearts there are.', say: 'What questions does a heart transplant raise?' },
    ],

    glossary: [
      { term: 'multicellular', def: 'Made of many cells.' },
      { term: 'transport system', def: 'A system that carries substances, such as oxygen and digested food, to every part of an organism, and carries wastes away.' },
      { term: 'heart', def: 'The organ that pumps blood through the blood vessels.' },
      { term: 'blood vessel', def: 'A tube that carries blood: an artery, a vein or a capillary.' },
      { term: 'artery', def: 'A blood vessel that carries blood away from the heart.' },
      { term: 'vein', def: 'A blood vessel that carries blood towards the heart.' },
      { term: 'capillary', def: 'A tiny blood vessel between the cells of an organ, where substances pass between the blood and the cells.' },
      { term: 'diffusion', def: 'The net movement of particles from a region where they are more concentrated to a region where they are less concentrated.' },
      { term: 'xylem', def: 'Tubes in a plant that carry water and mineral salts from the roots to the other parts.' },
      { term: 'phloem', def: 'Tubes in a plant that carry food from the leaves to the other parts.' },
      { term: 'mineral salts', def: 'Substances dissolved in the soil water that a plant takes in through its roots and needs to grow.' },
      { term: 'root hair cell', def: 'A cell of a root that grows out between the soil particles, through which water enters the plant.' },
      { term: 'osmosis', def: 'The movement of water through a membrane from a dilute solution into a more concentrated one.' },
      { term: 'heart transplant', def: 'An operation that puts the healthy heart of a donor in place of a heart that has failed.' },
      { term: 'donor', def: 'A person who gives an organ or blood to help another.' },
    ],

    quiz: [
      { type: 'choice', lesson: 'need',
        text: 'A blue whale is the largest animal that has ever lived.',
        ask: 'Why could it not survive on diffusion alone?',
        options: ['Most of its cells are far from its surface, so diffusion would be far too slow to supply them', 'It lives in water, which holds no oxygen', 'Its cells are much larger than ours', 'It does not need oxygen while it swims'], answer: 0,
        why: 'In a large multicellular animal most cells are far from the surface, so diffusion alone would be far too slow. Its transport system carries oxygen and digested food close to every cell.' },
      { type: 'choice', lesson: 'need',
        ask: 'Which statement about a transport system is correct?',
        options: ['It carries substances close to every cell, and diffusion carries them the last short way', 'It carries substances right inside every cell, so no diffusion is needed', 'Only animals have one', 'Single celled organisms need one most'], answer: 0,
        why: 'The transport system covers the long distance; diffusion still covers the last short distance into each cell. Large plants have transport systems too, and single cells need none.' },
      { type: 'choice', lesson: 'need',
        text: 'Two blocks of cells sit in water rich in oxygen: one 4 cells thick and one 10 cells thick. Neither has a transport system.',
        ask: 'Which statement is correct?',
        options: ['A larger share of the thicker block’s cells is short of oxygen', 'Every cell of both blocks gets enough, since both blocks touch the water', 'The thinner block has more of its cells short of oxygen', 'Neither block can take in any oxygen'], answer: 0,
        why: 'In the thicker block more of the cells lie far from the surface, too far for diffusion to reach them in time. In a block 4 cells thick, every cell is close to the surface.' },
      { type: 'choice', lesson: 'vessels',
        ask: 'Which blood vessels carry blood away from the heart?',
        options: ['Arteries', 'Veins', 'Capillaries', 'All three'], answer: 0,
        why: 'Arteries carry blood away from the heart; veins carry it back towards the heart; capillaries run between the cells of the organs.' },
      { type: 'choice', lesson: 'vessels',
        text: 'A blood vessel carries blood from the kidneys back to the heart.',
        ask: 'What kind of vessel is it?',
        options: ['A vein', 'An artery', 'A capillary', 'It depends on how much oxygen the blood holds'], answer: 0,
        why: 'It carries blood towards the heart, so it is a vein. A vessel is named by which way its blood flows, not by what the blood holds.' },
      { type: 'choice', lesson: 'vessels',
        ask: 'Where do substances pass between the blood and the body’s cells?',
        options: ['In the capillaries', 'In the arteries', 'In the veins', 'In the heart'], answer: 0,
        why: 'Capillaries run between the cells of every organ, so the blood comes close to every cell there. They are the site of exchange.' },
      { type: 'choice', lesson: 'exchange',
        text: 'Blood flowing through the capillaries of a leg muscle gives up oxygen.',
        ask: 'Why does the oxygen diffuse into the muscle cells?',
        options: ['It is more concentrated in the blood than in the cells, which use it in respiration', 'The muscle cells are colder than the blood', 'The heart pumps it into the cells', 'Muscle cells make oxygen'], answer: 0,
        why: 'Oxygen diffuses from where it is more concentrated to where it is less. The cells keep using it in respiration, so it stays less concentrated in them than in the blood.' },
      { type: 'choice', lesson: 'exchange',
        ask: 'Which way does carbon dioxide diffuse at the capillaries of a muscle?',
        options: ['From the cells into the blood', 'From the blood into the cells', 'It does not move at all', 'Into the cells, then straight back out'], answer: 0,
        why: 'The cells make carbon dioxide in respiration, so it is more concentrated in them than in the blood, and it diffuses into the blood, which carries it away.' },
      { type: 'choice', lesson: 'exchange',
        text: 'A clot blocks a small artery leading to part of a muscle.',
        ask: 'What happens to the muscle cells beyond the clot?',
        options: ['They run short of oxygen and digested food, since no fresh blood reaches their capillaries', 'Nothing, since oxygen can still diffuse to them from the clot', 'They get more oxygen, since the blood stays beside them longer', 'Only the carbon dioxide in them is affected'], answer: 0,
        why: 'Without fresh blood, the oxygen in their capillaries soon runs low, so little is left to diffuse in. The cells beyond the blockage run short: one failing part affects the system.' },
      { type: 'choice', lesson: 'plants',
        text: 'A white carnation stands in water with blue ink for a day, and its petals turn blue.',
        ask: 'Which tubes carried the ink up the stem?',
        options: ['The xylem', 'The phloem', 'The xylem and the phloem equally', 'No tubes: each cell passed it to the next'], answer: 0,
        why: 'The xylem carries water, and what is dissolved in it, from the base of the stem up to the leaves and flowers.' },
      { type: 'choice', lesson: 'plants',
        ask: 'Which tubes carry sugars from a mango tree’s leaves to its fruits?',
        options: ['The phloem', 'The xylem', 'The root hair cells', 'The veins of the blood'], answer: 0,
        why: 'The phloem carries food made in the leaves to the other parts of the plant, including the fruits.' },
      { type: 'choice', lesson: 'plants',
        text: 'Rice seedlings in a field flooded by the sea wilt and die.',
        ask: 'Why?',
        options: ['The soil water is more concentrated than the cell sap, so water leaves the roots by osmosis', 'The salt blocks the phloem', 'Seawater holds too much water for the roots', 'The roots take in so much water that they burst'], answer: 0,
        why: 'Water moves by osmosis from a dilute solution into a more concentrated one. Salty soil water is more concentrated than the sap, so water leaves the root cells and the seedlings wilt.' },
      { type: 'choice', lesson: 'wrong',
        text: 'A fungus blocks the xylem in the stem of a tomato plant growing in wet soil.',
        ask: 'What happens to its leaves?',
        options: ['They wilt, though the soil is wet', 'They swell with food', 'They stay fresh, since the phloem brings them water', 'Nothing, since the roots take in more water'], answer: 0,
        why: 'With the xylem blocked, water from the roots cannot reach the leaves, which keep losing water to the air, so they wilt. One failing part harms parts far from it.' },
      { type: 'choice', lesson: 'wrong',
        text: 'A ring of bark is removed from a tree’s trunk. Weeks later, the bark just above the ring has swollen.',
        ask: 'Why?',
        options: ['Food carried down in the phloem collects there, since it cannot pass the ring', 'Water carried up in the xylem collects there', 'The tree grows faster there to heal the cut', 'Air enters the trunk through the cut'], answer: 0,
        why: 'The phloem lies in the bark. Food carried down from the leaves cannot pass the ring, so it collects above it, and the roots below go short.' },
      { type: 'choice', lesson: 'wrong',
        ask: 'Why can a drug that damages the heart harm the brain too?',
        options: ['The brain depends on blood pumped by the heart for its oxygen and digested food', 'The heart sends messages that control the brain', 'Drugs can harm only the organ they first reach', 'The brain pumps blood as the heart does'], answer: 0,
        why: 'Every organ, the brain among them, depends on the blood the heart pumps for oxygen and digested food. Harm to the heart harms every organ it supplies.' },
    ],

    simulate: [
      { title: 'Round the body', intro: 'Follow the blood from the heart to the body organs and the lungs, and back.',
        widget: { type: 'bloodloop', mode: 'follow' },
        prompts: ['Which vessels leave the heart, and which return to it?', 'Where does the blood take in oxygen, and where does it give it up?', 'Which artery carries blood poor in oxygen, and why is it still an artery?'] },
      { title: 'At the capillary', intro: 'Blood flows past muscle cells. Choose resting or working, flowing or blocked, and watch for a minute.',
        widget: { type: 'capillary' },
        prompts: ['How much oxygen passes into resting cells each minute, and into working ones? Why the difference?', 'Which way does carbon dioxide move, and why?', 'Why do the cells run short when the blood is blocked, though the blood held oxygen at first?'] },
      { title: 'A young tree', intro: 'Give a young tree a fault, or none, and wait a few weeks to see what fails.',
        widget: { type: 'plant', mode: 'fault' },
        prompts: ['Two faults make the leaves wilt. How are their causes different?', 'Why do the leaves of the ringed tree stay fresh, though the tree is dying?', 'Which part of the tree does each fault harm first, and which parts suffer later?'] },
    ],
  });
})();
