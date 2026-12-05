/* =========================================================
   Physics · Forces · Lower Secondary
   Unit: what a force can do, contact and noncontact forces,
   measuring a force in newtons, mass against weight on other
   worlds, and the turning effect of a force.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 9, "Application of Forces and Transfer of Energy": a
   force can be a contact force (friction) or a noncontact force
   (magnetic, gravitational); interactions change the state of
   rest or motion of an object, turning effects (spanners, levers
   to open tins), size and shape, and pressure; measure force in
   newtons; compare weight and mass. Pressure, work and the
   conservation of energy are the lessons still to come.
   Flagged, a little beyond the syllabus wording:
   - On Earth each kilogram weighs about 10 N (9.8 N rounded, as
     Lower Secondary books do). The pull on each kilogram is named
     gravitational field strength only in Upper Secondary, and is
     not named here.
   - The door opens when force × distance from the hinge reaches
     1400 N cm. That rule, the moment of a force, is Upper
     Secondary; the lessons ask only that a larger force, or one
     further from the pivot, turns more, and the one screen that
     predicts with it says so.
   - Turning the moving puck needs two pushes at right angles:
     the idea that a force changes the direction of motion, made
     concrete. Adding motions as arrows is not taught.
   Interactives are in widgets/forces.js.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const m = (s) => `<span class="m">${s}</span>`;
  const term = (s) => `<span class="term">${s}</span>`;

  /* ---------- small drawings ---------- */
  const NUT = (x, y) => { let p = ''; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; p += `${i ? 'L' : 'M'}${(x + 15 * Math.cos(a)).toFixed(1)} ${(y + 15 * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" style="fill:color-mix(in srgb,var(--ink) 40%,var(--paper));stroke:var(--ink);stroke-width:1.3"/><circle cx="${x}" cy="${y}" r="5.5" style="fill:var(--paper);stroke:var(--ink);stroke-width:1"/>`; };
  const SPANNER = (x, y, len) => `<path d="M${x + 16} ${y - 6}H${x + len}A6 6 0 0 1 ${x + len} ${y + 6}H${x + 16}Z" style="fill:color-mix(in srgb,var(--subj) 28%,var(--paper));stroke:var(--ink);stroke-width:1.3;stroke-linejoin:round"/><circle cx="${x}" cy="${y}" r="21" style="fill:color-mix(in srgb,var(--subj) 28%,var(--paper));stroke:var(--ink);stroke-width:1.3"/>`;
  const LBL = 'style="font:500 12.5px var(--text);fill:var(--ink2)"';
  const FIG_SPANNERS = `<svg viewBox="0 0 340 150" role="img" aria-label="Two spanners on the same tight nut. Spanner A has a handle 10 cm long. Spanner B has a handle 25 cm long.">
    ${SPANNER(40, 42, 112)}${NUT(40, 42)}<text x="168" y="46" ${LBL}>A: 10 cm handle</text>
    ${SPANNER(40, 108, 282)}${NUT(40, 108)}<text x="318" y="134" text-anchor="end" ${LBL}>B: 25 cm handle</text>
  </svg>`;
  const FIG_TIN = `<svg viewBox="0 0 340 168" role="img" aria-label="A tin of paint seen from the side. The tip of a long spoon handle is under the edge of the lid, and the handle rests on the rim of the tin. A push down at the far end of the handle lifts the lid.">
    <path d="M30 76V154H196V76" style="fill:color-mix(in srgb,var(--subj) 14%,var(--paper));stroke:var(--ink2);stroke-width:1.6"/>
    <rect x="26" y="68" width="166" height="8" rx="2" style="fill:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke:var(--ink);stroke-width:1.2"/>
    <line x1="180" y1="75" x2="318" y2="24" style="stroke:var(--ink);stroke-width:5;stroke-linecap:round"/>
    <circle cx="198" cy="69" r="4" style="fill:var(--shu)"/>
    <path d="M318 2V14" style="stroke:var(--shu);stroke-width:3"/><path d="M311 10L318 22L325 10Z" style="fill:var(--shu)"/>
    <text x="296" y="12" text-anchor="end" ${LBL}>push down</text>
    <text x="206" y="98" ${LBL}>the rim: the pivot</text>
    <text x="34" y="60" ${LBL}>lid</text>
    <text x="112" y="120" text-anchor="middle" ${LBL}>tin of paint</text>
  </svg>`;

  window.Studio.topic({
    id: 'p-dyn', subject: 'physics', floor: 1,
    unit: 'Lower Sec: forces, and the energy they transfer',
    blurb: 'A force is a push or a pull, and nothing changes its motion without one. This unit starts with a puck on ice, then measures forces in newtons, weighs one bag on four worlds to separate mass from weight, and finds why a door handle sits where it does.',
    coming: ['Pressure', 'Energy and work'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'push', title: 'Pushes and pulls', mins: 7, ideas: ['lp-force'],
        goal: 'Say what a force can do to an object, and tell a contact force from a noncontact force.',
        screens: [
          { type: 'widget', title: 'Stop the puck',
            text: 'A puck slides across smooth ice, seen from above. Each arrow gives it one short push in that direction.',
            ask: 'Stop the puck.',
            widget: { type: 'puck', v: [2, 0], goal: { stop: true } },
            hint: 'It is moving to the right. Which way must a push be to slow it down?',
            why: 'A push against its motion slowed the puck, and a second one stopped it. A force can change how fast an object moves, all the way to rest.' },
          { type: 'widget', title: 'Change its direction',
            text: 'The puck slides to the right again.',
            ask: 'Make it move straight up the screen, with no motion to the right at all.',
            widget: { type: 'puck', v: [2, 0], goal: { dir: 'up' } },
            hint: 'A push up starts a motion up, but the motion to the right is still there.',
            hint2: 'Push up to start it moving up. Then push to the left until its motion to the right is gone.',
            why: 'The pushes up gave it a motion up, and the pushes to the left took away its motion to the right. A force can change the direction an object moves in, not only its speed.' },
          { type: 'say', title: 'Forces',
            text: [`A ${term('force')} is a push or a pull. It can make an object start moving or stop, speed up or slow down, or change direction.`, 'A force can also change the shape or size of an object, as when you squeeze a sponge or stretch a spring.'] },
          { type: 'choice',
            text: 'A footballer heads the ball straight back towards the player who crossed it.',
            ask: 'What did the force from the head change?',
            options: ['The direction the ball moves in, and for a moment its shape', 'Only the speed of the ball', 'Nothing: the ball was already moving', 'The mass of the ball'], answer: 0,
            wrong: { 1: 'The ball goes back the way it came. What has changed besides its speed?', 2: 'It was moving, but it leaves the head a different way. A change in motion needs a force.', 3: 'The ball holds the same matter before and after. A force changes motion or shape, not mass.' },
            why: 'The ball leaves the head in a new direction, so the force changed its motion. While the head pushed it, the ball was squashed for an instant too.' },
          { type: 'choice',
            text: 'Now the puck is on a rough mat. Give it a push and watch, then try smooth ice.',
            fig: { type: 'puck', v: [0, 0], surface: 'mat', surfaces: true },
            ask: 'On the mat, the puck slows down and stops with no push from you. Why?',
            options: ['Friction from the mat pushes against its motion', 'The push you gave it runs out', 'The puck gets heavier as it slows', 'Gravity pulls it backwards'], answer: 0,
            wrong: { 1: 'On smooth ice the same push keeps it going. What is different about the mat?', 2: 'Its mass does not change. Something must act on it to slow it down.', 3: 'Gravity pulls down, towards the ground, not backwards along the mat.' },
            why: 'On ice the puck keeps going after the push, so a push is not something that runs out. On the mat, friction between the two surfaces acts against the motion and slows the puck to a stop.' },
          { type: 'say', title: 'Contact and noncontact forces',
            text: [`Friction acts only where two surfaces touch, so it is a ${term('contact force')}. So is the push of your hand.`, `The Earth pulls a falling apple without touching it, and a magnet pulls a steel pin across a gap. Gravitational and magnetic forces are ${term('noncontact forces')}.`] },
          { type: 'sort', ask: 'Sort each force.',
            bins: ['Contact force', 'Noncontact force'],
            items: [['Friction between a shoe and the floor', 0], ['The Earth pulling a falling apple', 1], ['A magnet pulling a paper clip through a sheet of paper', 1], ['Air resistance on a parachute', 0], ['A racket hitting a shuttlecock', 0], ['The Sun pulling the Earth around its orbit', 1]],
            why: 'Friction, air resistance and the racket all act where surfaces touch. Gravitational and magnetic forces act across a gap, even through paper or across space.' },
          { type: 'number', title: 'Measuring a force',
            text: `Forces are measured in ${term('newtons')} (N) with a newton meter, also called a spring balance. The larger the pull on its hook, the further its spring stretches.`,
            fig: { type: 'nmeter', items: ['shoe'], item: 'shoe', read: false, pick: false, static: true },
            ask: 'What force does the shoe pull down with?', answer: 3.4, tol: 0.05, unit: 'N',
            hint: 'Read the close up at the pointer. Each small division there is 0.1 N.',
            why: 'The pointer is 4 small divisions past 3 N, so the shoe pulls down with 3.4 N.' },
          { type: 'widget', title: 'Check the zero',
            text: 'Before you use a newton meter, look at it with nothing on its hook.',
            ask: 'This one has a zero error. Turn the zero screw until it reads 0 N with nothing on the hook.',
            widget: { type: 'nmeter', item: null, zero: 0.4, adjust: true, pick: false, goal: { zero: true } },
            hint: 'With nothing on the hook it should read 0 N. Which way must the pointer move?',
            why: 'Now a reading is the force alone. Left as it was, every reading would have been 0.4 N too large.' },
          { type: 'choice',
            text: 'The Moon travels around the Earth. Its direction of motion changes all the time, though nothing touches it and there is no air between them.',
            ask: 'What does this tell you?',
            options: ['A noncontact force acts on the Moon: the gravitational pull of the Earth', 'No force acts on the Moon, because nothing touches it', 'The Moon keeps turning by itself, because it has always been turning', 'Air around the Earth pushes the Moon round'], answer: 0,
            wrong: { 1: 'A change of direction needs a force. Can a force act without touching?', 2: 'The puck on ice kept going straight until a push turned it. What turns the Moon?', 3: 'There is no air between the Earth and the Moon.' },
            why: 'A change of direction needs a force. Nothing touches the Moon, so the force acts without contact: the gravitational pull of the Earth, the same pull that brings an apple down.' },
        ],
        takeaways: ['A force is a push or a pull. It can start, stop, speed up, slow down or turn a motion, or change an object’s shape or size.', 'Friction is a contact force that acts against motion; gravitational and magnetic forces act without contact.', 'Forces are measured in newtons (N) with a newton meter, once it reads zero with nothing on it.'],
        say: { prompt: 'In your own words: what can a force do to an object? Give one contact force and one noncontact force.', ref: 'A force can make an object start or stop moving, speed up, slow down or change direction, and it can change its shape or size. Friction is a contact force; the gravitational pull of the Earth is a noncontact force.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'weight', title: 'Mass and weight', mins: 7, ideas: ['lp-wm'],
        goal: 'Tell mass from weight, and work out a weight on Earth, the Moon or Mars.',
        screens: [
          { type: 'choice',
            text: 'A bag is weighed two ways: on a beam balance, against standard masses, and on a newton meter. Take it from Earth to the Moon.',
            fig: { type: 'worlds', mass: 2, worlds: ['earth', 'moon'] },
            ask: 'Which reading changes on the Moon?',
            options: ['The newton meter’s only', 'The beam balance’s only', 'Both readings', 'Neither reading'], answer: 0,
            wrong: { 1: 'On the Moon, does the bag still balance the same standard masses?', 2: 'One of them stays the same. Which one?', 3: 'Look again at the newton meter on the Moon.' },
            why: 'The bag balances 2 kg on both worlds. The newton meter measures the pull on the bag, and the Moon pulls it less: 3.2 N instead of 20 N.' },
          { type: 'say', title: 'Mass and weight',
            text: [`${term('Mass')} is the amount of matter in an object. It is measured in kilograms (kg), and it is the same everywhere.`, `${term('Weight')} is the gravitational force on an object. It is measured in newtons (N), and it changes from world to world.`] },
          { type: 'number',
            text: 'On Earth, each kilogram weighs about 10 N.',
            fig: { type: 'worlds', mass: 1, worlds: ['earth'], static: true },
            ask: 'What does a 3.5 kg bag of rice weigh on Earth?', answer: 35, tol: 0.01, unit: 'N',
            hint: 'Each kilogram weighs 10 N. How many kilograms are there?',
            why: `${m('3.5 × 10 = 35')}, so it weighs 35 N. Its mass is 3.5 kg; its weight is 35 N.` },
          { type: 'widget',
            text: 'On the Moon, each kilogram weighs about 1.6 N.',
            ask: 'Make the newton meter read 8 N on the Moon.',
            widget: { type: 'worlds', mass: 1, goal: { world: 'moon', weight: 8 } },
            hint: 'Go to the Moon first. How many lots of 1.6 N make 8 N?',
            hint2: 'On the Moon, 2 kg weighs 3.2 N and 3 kg weighs 4.8 N. Keep going.',
            why: `${m('5 × 1.6 = 8')}, so 5 kg weighs 8 N on the Moon. On Earth the same bag would weigh 50 N.` },
          { type: 'choice',
            text: 'On the Moon, the bag still balances the same standard masses on the beam balance.',
            ask: 'Why does the beam balance give the same reading on the Moon?',
            options: ['The Moon pulls the bag and the standard masses less, by the same proportion, so they still balance', 'A beam balance is not affected by gravity at all', 'The bag gets lighter, but the standard masses do not', 'A beam balance measures weight, which stays the same'], answer: 0,
            wrong: { 1: 'Without any pull, nothing would press on either pan. Gravity is what makes it work.', 2: 'Both are pulled by the same Moon. Why would only one change?', 3: 'Weight does change on the Moon: the newton meter showed that.' },
            why: 'A beam balance compares the pull on the bag with the pull on the standard masses. On the Moon both pulls are smaller in the same proportion, so the balance still compares masses, which do not change.' },
          { type: 'sort', ask: 'Mass or weight?',
            bins: ['Mass', 'Weight'],
            items: [['Measured in kilograms', 0], ['Measured in newtons', 1], ['The amount of matter in an object', 0], ['The gravitational force on an object', 1], ['Smaller on the Moon than on Earth', 1], ['Found with a beam balance', 0]],
            why: 'Mass is the amount of matter, in kilograms, found by comparing with standard masses. Weight is a force, in newtons, and it depends on the world you are on.' },
          { type: 'number',
            text: 'A student has a mass of 50 kg. On the Moon, each kilogram weighs about 1.6 N.',
            ask: 'What is the student’s weight on the Moon?', answer: 80, tol: 0.01, unit: 'N',
            hint: 'Weight on the Moon: the number of kilograms × 1.6 N.',
            why: `${m('50 × 1.6 = 80')}, so 80 N, against about 500 N on Earth. The mass is 50 kg on both.` },
          { type: 'choice',
            text: 'At home you stand on bathroom scales, and they show 50 kg.',
            ask: 'In science, which quantity is measured in kilograms?',
            options: ['Mass: the amount of matter in you', 'Weight: the pull of the Earth on you', 'Both mass and weight', 'Neither: kilograms measure a force'], answer: 0,
            wrong: { 1: 'Weight is a force. Which unit is used for force?', 2: 'Mass and weight have different units. Which one is the kilogram?', 3: 'Forces are measured in newtons.' },
            why: 'The kilogram is the unit of mass. Bathroom scales feel your weight and show the mass that would weigh that much on Earth, which is why they would show only about 8 kg on the Moon.' },
          { type: 'number',
            text: 'At the top of Jupiter’s clouds, a 2 kg rock would weigh about 50 N.',
            fig: { type: 'worlds', world: 'jupiter', worlds: ['jupiter'], mass: 2, static: true },
            ask: 'About how many newtons does each kilogram weigh there?', answer: 25, tol: 0.5, unit: 'N',
            hint: 'Share the weight between the kilograms.',
            why: `${m('50 ÷ 2 = 25')}, so each kilogram weighs about 25 N there: two and a half times its weight on Earth.` },
          { type: 'choice',
            text: 'Astronauts on the Moon could jump far higher than on Earth, in the same heavy suits.',
            ask: 'Which explains it?',
            options: ['Their weight was smaller, because the Moon pulls each kilogram less; their mass was the same', 'Their mass was smaller on the Moon', 'There is no gravity on the Moon', 'Their suits were lighter because there is no air on the Moon'], answer: 0,
            wrong: { 1: 'Mass is the amount of matter. Did any of the astronaut go missing on the way?', 2: 'With no gravity at all, they would never have come back down.', 3: 'The suits held the same matter. What changed is the pull on that matter.' },
            why: 'Same mass, smaller weight: the Moon pulls each kilogram with about 1.6 N, about a sixth of the pull on Earth, so the same legs lift them higher. They still came back down, because the Moon does pull.' },
        ],
        takeaways: ['Mass is the amount of matter in an object, measured in kilograms; it is the same everywhere.', 'Weight is the gravitational force on an object, measured in newtons; each kilogram weighs about 10 N on Earth and about 1.6 N on the Moon.', 'A beam balance compares masses, so it reads the same on any world; a newton meter measures weight.'],
        say: { prompt: 'In your own words: how is mass different from weight?', ref: 'Mass is the amount of matter in an object, measured in kilograms, and it is the same everywhere. Weight is the gravitational force on the object, measured in newtons, and it is smaller on the Moon than on Earth.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'turn', title: 'Turning forces', mins: 6, ideas: ['lp-turn'],
        goal: 'Say what makes the turning effect of a force larger, with a door, a spanner and a lever.',
        screens: [
          { type: 'widget', title: 'Open the door',
            text: 'A heavy door, seen from above. Choose where to push it and how hard, then press Push.',
            ask: 'Open the door with a push of 20 N or less.',
            widget: { type: 'door', at: 20, F: 20, goal: { open: true, maxF: 20 } },
            hint: '20 N near the hinge does nothing. Where else could you push?',
            why: 'Pushed 70 cm or more from the hinge, 20 N opens the door. The same push close to the hinge does not move it.' },
          { type: 'choice',
            text: 'Door handles are fixed on the edge furthest from the hinges.',
            ask: 'Why there?',
            options: ['Far from the hinge, a small push turns the door', 'The handle is easier to reach there', 'The door is lighter at that edge', 'A push near the hinge would break the door'], answer: 0,
            wrong: { 1: 'Reaching is not the point: you found something about the push itself.', 2: 'The door is the same all the way across.', 3: 'Near the hinge the door did not break; it did not move at all.' },
            why: 'The further from the hinge you push, the smaller the push needed to turn the door. The handle is put where the smallest push will do.' },
          { type: 'say', title: 'The turning effect',
            text: [`A force can make an object turn about a fixed point, called the ${term('pivot')}. A door turns about its hinge.`, `The ${term('turning effect')} of a force is larger when the force is larger, or when it acts further from the pivot.`] },
          { type: 'widget',
            text: 'Now you must push at 20 cm from the hinge.',
            ask: 'Find a push that opens the door from there.',
            widget: { type: 'door', at: 20, F: 20, vary: ['F'], goal: { open: true, at: 20 } },
            hint: 'Close to the hinge, the push must be much larger.',
            why: 'At 20 cm it takes 70 N: more than three times the push that opened it at 70 cm.' },
          { type: 'number',
            text: 'Your results so far: 20 N opened the door at 70 cm from the hinge, and 70 N at 20 cm. Half as far from the hinge, how much push will it take?',
            fig: { type: 'door', at: 35, F: 20, vary: ['F'] },
            ask: 'Predict the smallest push, to the nearest 10 N, that opens the door at 35 cm. Then test it on the door.', answer: 40, tol: 0, unit: 'N',
            hint: '35 cm is half of 70 cm. At 70 cm it took 20 N.',
            why: 'Half the distance from the hinge needs twice the push: 40 N at 35 cm against 20 N at 70 cm. The push × the distance stays about the same, a rule you will meet in Upper Secondary.' },
          { type: 'choice',
            text: 'A nut is stuck tight. You have two spanners that fit it.',
            fig: FIG_SPANNERS,
            ask: 'Which spanner should you use, and where should you hold it?',
            options: ['Spanner B, held at the end of its handle', 'Spanner B, held close to the nut', 'Spanner A, held at the end, because it is easier to control', 'Either: the nut needs the same push however you hold it'], answer: 0,
            wrong: { 1: 'Close to the nut, your hand is close to the pivot. Is that where the turning effect is largest?', 2: 'Control does not loosen a tight nut. What makes the turning effect larger?', 3: 'The push needed depends on how far it is from the nut, the pivot.' },
            why: 'The nut is the pivot. At the end of the long handle your push acts furthest from it, so the same push has the largest turning effect.' },
          { type: 'choice',
            text: 'A tin of paint has a tight lid. A long spoon handle, resting on the rim, lifts it easily; a coin in the same place barely moves it.',
            fig: FIG_TIN,
            ask: 'Why does the spoon handle work better?',
            options: ['Your push is much further from the rim, the pivot, so the same push has a larger turning effect', 'The spoon is made of metal', 'The spoon handle is thinner than a coin', 'A coin cannot be pushed down'], answer: 0,
            wrong: { 1: 'A coin is made of metal too.', 2: 'Both fit under the lid. What else is different about them?', 3: 'You can push a coin down, but only very close to the rim.' },
            why: 'The handle turns about the rim. Pushing down at its far end acts a long way from that pivot, so a small push lifts the lid. Used like this, the handle is a lever.' },
          { type: 'choice',
            text: 'A small child sits at one end of a seesaw. An adult, much heavier, wants to balance it.',
            ask: 'Where should the adult sit?',
            options: ['On the other side, close to the pivot', 'On the other side, at the far end', 'Next to the child', 'Anywhere on the other side: only weight matters'], answer: 0,
            wrong: { 1: 'At the far end, the adult’s larger weight would have the larger turning effect too. The seesaw would tip their way.', 2: 'Then both would turn the seesaw the same way.', 3: 'Where a force acts matters as well as how large it is.' },
            why: 'At the same distance, the adult’s larger weight would have the larger turning effect. Sitting closer to the pivot makes it smaller, until it matches the child’s, which acts further away.' },
          { type: 'choice',
            text: 'A bus has a much wider steering wheel than a go kart.',
            ask: 'Why?',
            options: ['The driver’s hands push further from the centre, so the same push has a larger turning effect', 'A wide wheel is easier to see', 'A wide wheel weighs more, which turns the bus', 'The bus needs a wheel the same size as its tyres'], answer: 0,
            wrong: { 1: 'Seeing it does not help to turn it. What about where the hands push?', 2: 'The steering wheel is turned by the driver’s push, not by its weight.', 3: 'The steering wheel is far smaller than a bus tyre.' },
            why: 'The steering wheel turns about its centre. Hands on a wide rim push further from that pivot, so a stiff wheel turns with the same push.' },
        ],
        takeaways: ['A force can make an object turn about a pivot, as a door turns about its hinge.', 'The turning effect is larger when the force is larger, or when it acts further from the pivot.', 'So a long handle, a long spanner or a lever lets a small push turn something stiff.'],
        say: { prompt: 'In your own words: why is a door handle placed far from the hinges?', ref: 'The hinge is the pivot. A push far from the pivot has a larger turning effect than the same push close to it, so the door opens with a smaller push at the handle.' },
      },
    ],

    keyIdeas: [
      { id: 'force', text: 'A <b>force</b> is a push or a pull. It can change an object’s state of rest or motion, its speed or its direction, and it can change its shape or size.', say: 'What is a force, and what can it do to an object?' },
      { id: 'contact', text: 'Friction is a <b>contact force</b>: it acts where surfaces touch, against the motion. Gravitational and magnetic forces are noncontact forces: they act across a gap.', say: 'What is the difference between a contact force and a noncontact force? Give an example of each.' },
      { id: 'newton', text: 'Forces are measured in <b>newtons</b> (N) with a newton meter. Check that it reads zero with nothing on its hook first.', say: 'How is a force measured, and what should you check first?' },
      { id: 'massweight', text: '<b>Mass</b> is the amount of matter in an object, measured in kilograms, and it is the same everywhere. Weight is the gravitational force on the object, measured in newtons.', say: 'How is mass different from weight?' },
      { id: 'perkg', text: 'On Earth, each kilogram <b>weighs</b> about 10 N; on the Moon, about 1.6 N. The mass is the same on both.', say: 'How much does each kilogram weigh on Earth, and on the Moon?' },
      { id: 'turning', text: 'A force can turn an object about a <b>pivot</b>. Its turning effect is larger when the force is larger, or when it acts further from the pivot.', say: 'What makes the turning effect of a force larger?' },
    ],

    glossary: [
      { term: 'force', def: 'A push or a pull. It can change the state of rest or motion of an object, or its shape or size.' },
      { term: 'newton (N)', def: 'The SI unit of force.' },
      { term: 'newton meter', def: 'An instrument that measures a force from how far it stretches a spring. Also called a spring balance.' },
      { term: 'friction', def: 'A contact force between two surfaces that acts against the motion of one over the other.' },
      { term: 'contact force', def: 'A force that acts only where two objects touch, such as friction or a push.' },
      { term: 'noncontact force', def: 'A force that acts across a gap, without touching, such as a gravitational or magnetic force.' },
      { term: 'mass', def: 'The amount of matter in an object, measured in kilograms. It is the same everywhere.' },
      { term: 'weight', def: 'The gravitational force on an object, measured in newtons. It is smaller on the Moon than on Earth.' },
      { term: 'pivot', def: 'The fixed point about which an object turns, such as the hinge of a door.' },
      { term: 'turning effect', def: 'How strongly a force turns an object about a pivot. It is larger for a larger force, or a force further from the pivot.' },
    ],

    quiz: [
      { lesson: 'push', type: 'choice', text: 'A cyclist squeezes the brakes, and the bicycle slows down on a straight road.', ask: 'What did the force from the brakes change?', options: ['The speed of the bicycle', 'The direction of the bicycle', 'The mass of the bicycle', 'Nothing, because the bicycle kept moving'], answer: 0,
        why: 'The bicycle kept going the same way but more slowly, so the force changed its speed. A force can change speed without changing direction.' },
      { lesson: 'push', type: 'choice', text: 'Four forces act in a kitchen.', ask: 'Which one is a noncontact force?', options: ['A fridge magnet pulling on a steel door', 'Friction on a box sliding across the floor', 'Air resistance on a falling leaf', 'A hand pushing a drawer shut'], answer: 0,
        why: 'A magnet pulls on steel across a gap, without touching it, so a magnetic force is a noncontact force. The other three act only where surfaces touch.' },
      { lesson: 'push', type: 'number', text: 'A football hangs from a newton meter.', fig: { type: 'nmeter', items: ['ball'], item: 'ball', read: false, pick: false, static: true }, ask: 'What force does the football pull down with?', answer: 4.3, tol: 0.05, unit: 'N',
        why: 'The pointer is 3 small divisions of 0.1 N past 4 N, so the reading is 4.3 N.' },
      { lesson: 'push', type: 'number', text: 'A newton meter reads 0.2 N with nothing on its hook. With an apple hanging from it, it reads 1.4 N.', ask: 'What is the true weight of the apple?', answer: 1.2, tol: 0.05, unit: 'N',
        why: 'The zero error of 0.2 N is added to every reading, so the apple pulls with 1.4 − 0.2 = 1.2 N.' },
      { lesson: 'weight', type: 'number', text: 'A bag of flour has a mass of 2 kg. On Earth, each kilogram weighs about 10 N.', ask: 'What does the bag weigh on Earth?', answer: 20, tol: 0.01, unit: 'N',
        why: 'Each kilogram weighs about 10 N, so 2 kg weighs 2 × 10 = 20 N.' },
      { lesson: 'weight', type: 'choice', text: 'An astronaut takes a 1 kg bag of sugar to the Moon, where each kilogram weighs about 1.6 N.', ask: 'Which is true on the Moon?', options: ['Its mass is still 1 kg, and it weighs about 1.6 N', 'Its mass drops to about 0.16 kg', 'It weighs 1 kg on Earth and on the Moon', 'It has no weight, because there is no air'], answer: 0,
        why: 'The sugar holds the same matter, so its mass is still 1 kg. The Moon pulls each kilogram with about 1.6 N, so it weighs about 1.6 N there.' },
      { lesson: 'weight', type: 'number', text: 'On Mars, each kilogram weighs about 3.7 N.', ask: 'What does a 10 kg wheel from a Mars rover weigh on Mars?', answer: 37, tol: 0.01, unit: 'N',
        why: 'Each kilogram weighs about 3.7 N, so 10 kg weighs 10 × 3.7 = 37 N on Mars, against about 100 N on Earth.' },
      { lesson: 'turn', type: 'choice', text: 'You push a door open at its handle, then try the same push close to its hinges.', ask: 'Why is it easier at the handle?', options: ['The handle is further from the pivot, so the same push has a larger turning effect', 'The door is lighter at the handle', 'There is less friction at the handle', 'Close to the hinges, the push is a noncontact force'], answer: 0,
        why: 'The hinges are the pivot. The further from the pivot a force acts, the larger its turning effect, so the push at the handle turns the door more easily.' },
      { lesson: 'turn', type: 'choice', text: 'A spanner will not undo a tight nut.', ask: 'Which change is most likely to help?', options: ['Use a longer spanner and push at the end of its handle', 'Push on the spanner close to the nut', 'Use a shorter spanner', 'Push along the handle, towards the nut'], answer: 0,
        why: 'A longer handle lets your push act further from the nut, the pivot, so the same push has a larger turning effect. A push close to the nut, or along the handle towards it, turns it less.' },
    ],

    simulate: [
      { title: 'Pushes on ice and on a mat', intro: 'Push the puck in any direction, on smooth ice or on a rough mat. The blue arrow shows how it is moving.',
        widget: { type: 'puck', v: [0, 0], surfaces: true },
        prompts: ['Starting from rest, which pushes make the puck move diagonally, up and to the right?', 'On the mat, what do you have to keep doing to keep the puck moving, and why?', 'On the ice, can you make the puck travel round a square and come back to where it started?'] },
      { title: 'Weigh it on another world', intro: 'One bag, four worlds. The beam balance gives its mass; the newton meter gives its weight.',
        widget: { type: 'worlds', mass: 1 },
        prompts: ['On which world does the same bag weigh most? How many times its weight on Earth?', 'Find a mass on Mars that weighs about the same as 1 kg on Earth.', 'Why does the beam balance never change, whichever world you choose?'] },
      { title: 'Open the door', intro: 'Choose where to push and how hard. Find what opens the door, and what does not.',
        widget: { type: 'door', at: 40, F: 20 },
        prompts: ['Find the smallest push that opens the door at each distance from 20 cm to 80 cm. What happens to the push as you move away from the hinge?', 'Multiply each smallest push by its distance from the hinge. What do you notice?', 'Why are door handles never put next to the hinges?'] },
    ],
  });
})();
