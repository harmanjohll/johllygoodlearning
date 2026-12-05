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
   newtons; compare weight and mass; investigate pressure with
   pressure = force/area, atmospheric pressure (suction cups,
   straws) and pressure in a liquid (submarine depth limits).
   Work, energy and its conservation, and energy sources.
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

  const ARR = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 7 * Math.cos(a), by = y2 - 7 * Math.sin(a), r = (v) => v.toFixed(1); return `<line x1="${x1}" y1="${y1}" x2="${r(bx)}" y2="${r(by)}" style="stroke:var(--subj);stroke-width:2.6;stroke-linecap:round"/><path d="M${r(x2)} ${r(y2)}L${r(bx + 6 * Math.cos(a + 1.75))} ${r(by + 6 * Math.sin(a + 1.75))}L${r(bx + 6 * Math.cos(a - 1.75))} ${r(by + 6 * Math.sin(a - 1.75))}Z" style="fill:var(--subj)"/>`; };
  const FIG_PIN = `<svg viewBox="0 0 340 120" role="img" aria-label="A thumb pushes on the flat head of a drawing pin with a force of 20 N. The head has an area of 1 square centimetre; the point, pressing into a board, has an area of 0.01 square centimetres.">
    <rect x="252" y="14" width="22" height="96" style="fill:color-mix(in srgb,var(--shu) 22%,var(--paper));stroke:var(--ink2);stroke-width:1.3"/>
    <rect x="128" y="36" width="9" height="50" rx="2" style="fill:color-mix(in srgb,var(--ink) 40%,var(--paper));stroke:var(--ink);stroke-width:1.2"/>
    <path d="M137 59H236L262 61L236 63H137Z" style="fill:color-mix(in srgb,var(--ink) 40%,var(--paper));stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round"/>
    <line x1="56" y1="61" x2="114" y2="61" style="stroke:var(--shu);stroke-width:4;stroke-linecap:round"/><path d="M126 61L112 54V68Z" style="fill:var(--shu)"/>
    <text x="70" y="50" style="font:600 13px var(--text);fill:var(--ink)">20 N</text>
    <text x="132" y="26" text-anchor="middle" style="font:500 12.5px var(--text);fill:var(--ink2)">head: 1 cm²</text>
    <text x="246" y="94" text-anchor="end" style="font:500 12.5px var(--text);fill:var(--ink2)">point: 0.01 cm²</text>
    <text x="263" y="10" text-anchor="middle" style="font:500 12.5px var(--text);fill:var(--ink2)">board</text>
  </svg>`;
  const FIG_CUP = `<svg viewBox="0 0 340 162" role="img" aria-label="A rubber suction cup pressed flat against a smooth tile. Very little air is left under it. The air outside presses on the cup from all round.">
    <rect x="236" y="8" width="18" height="134" style="fill:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke:var(--ink2);stroke-width:1.3"/>
    <path d="M236 30Q206 34 196 75Q206 116 236 120Z" style="fill:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round"/>
    <rect x="170" y="68" width="28" height="14" rx="5" style="fill:color-mix(in srgb,var(--subj) 40%,var(--paper));stroke:var(--ink);stroke-width:1.3"/>
    ${ARR(150, 36, 205, 50)}${ARR(130, 75, 165, 75)}${ARR(150, 114, 205, 100)}
    <text x="20" y="22" style="font:500 12.5px var(--text);fill:var(--ink2)">the air outside presses</text>
    <text x="245" y="157" text-anchor="middle" style="font:500 12.5px var(--text);fill:var(--ink2)">tile</text>
    <path d="M226 52V98" style="stroke:var(--ink3);stroke-width:1;stroke-dasharray:2 3"/>
    <text x="260" y="62" style="font:500 12.5px var(--text);fill:var(--ink2)">very little</text><text x="260" y="77" style="font:500 12.5px var(--text);fill:var(--ink2)">air under</text><text x="260" y="92" style="font:500 12.5px var(--text);fill:var(--ink2)">the cup</text>
  </svg>`;
  const FIG_DAM = `<svg viewBox="0 0 340 170" role="img" aria-label="A dam seen in cross section. Deep water presses on its upright face. The arrows showing the push of the water grow longer with depth. The dam is narrow at the top and wide at the bottom.">
    <rect x="14" y="34" width="186" height="118" style="fill:color-mix(in srgb,var(--physics) 26%,var(--paper))"/>
    <path d="M200 20H218L290 152H200Z" style="fill:color-mix(in srgb,var(--ink) 18%,var(--paper));stroke:var(--ink);stroke-width:1.4;stroke-linejoin:round"/>
    <line x1="8" y1="152" x2="332" y2="152" style="stroke:var(--ink2);stroke-width:1.4"/>
    ${ARR(184, 52, 197, 52)}${ARR(168, 80, 197, 80)}${ARR(150, 108, 197, 108)}${ARR(132, 136, 197, 136)}
    <text x="24" y="54" style="font:500 12.5px var(--text);fill:var(--ink2)">water</text>
    <text x="236" y="120" style="font:500 12.5px var(--text);fill:var(--ink)">dam</text>
  </svg>`;

  window.Studio.topic({
    id: 'p-dyn', subject: 'physics', floor: 1,
    unit: 'Lower Sec: forces, and the energy they transfer',
    blurb: 'A force is a push or a pull, and nothing changes its motion without one. This unit starts with a puck on ice, measures forces in newtons, weighs one bag on four worlds, finds why a door handle sits where it does, and why a knife cuts while a snowshoe holds you up.',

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

      /* ---------------- 4 ---------------- */
      {
        id: 'press', title: 'Pressure', mins: 8, ideas: ['lp-press'],
        goal: 'Work out a pressure as force ÷ area, and explain why a knife cuts and a snowshoe does not sink.',
        screens: [
          { type: 'widget', title: 'Make a dent',
            text: 'A brick weighing 20 N rests on soft foam. You can stand it three ways.',
            ask: 'Make the deepest dent you can with the brick alone.',
            widget: { type: 'pressblock', face: 'flat', maxMasses: 0, goal: { maxP: true } },
            hint: 'The force on the foam is the brick’s weight, 20 N, whichever way up it stands. What changes when you turn it?',
            why: 'On its end the brick touches only 50 cm² of foam, a quarter of the area it touches lying flat. The same 20 N on a quarter of the area makes a much deeper dent.' },
          { type: 'choice',
            text: 'The readout said 20 N whichever way up the brick stood.',
            ask: 'Why was the dent deepest with the brick on its end?',
            options: ['The same force pressed on a smaller area', 'The brick is heavier on its end', 'The brick is taller on its end, so it pushes harder', 'The foam is softer under the end'], answer: 0,
            wrong: { 1: 'Its weight stayed 20 N: the force on the foam never changed.', 2: 'Standing taller adds no force: it stayed 20 N.', 3: 'The foam is the same all over, and the brick sat in the same place.' },
            why: 'The force stayed 20 N, but on its end that force was spread over less foam. Each square centimetre carried more of the force, so the foam sank further.' },
          { type: 'say', title: 'Pressure',
            text: [`${term('Pressure')} is the force acting on each unit of area.`, m('pressure = force ÷ area'), 'With the force in newtons and the area in square centimetres, the pressure is in newtons per square centimetre, N/cm². With the area in square metres, it is in N/m².', 'The same force on a smaller area gives a larger pressure.'] },
          { type: 'number',
            text: 'The brick stands on its side, with two masses of 10 N on top.',
            fig: { type: 'pressblock', face: 'side', masses: 2, show: false, static: true },
            ask: 'What pressure does it put on the foam?', answer: 0.4, tol: 0.001, unit: 'N/cm²',
            hint: 'The force is 20 N + 20 N. The face touching the foam is 20 cm long and 5 cm deep.',
            why: 'The force is 40 N and the area is 20 × 5 = 100 cm², so the pressure is 40 ÷ 100 = 0.4 N/cm².' },
          { type: 'widget', title: 'Exactly 0.6 N/cm²',
            text: 'This time the readout will not show you the pressure.',
            ask: 'Make the pressure on the foam exactly 0.6 N/cm². Work it out first, then build it.',
            widget: { type: 'pressblock', face: 'flat', show: false, goal: { p: 0.6 } },
            hint: 'Force = pressure × area. Lying flat, 0.6 N/cm² on 200 cm² would need 120 N, more than you have. Try a smaller face.',
            hint2: 'On its end the area is 50 cm², so the force must be 0.6 × 50 = 30 N: the brick and one mass.',
            why: 'Two set ups give 0.6 N/cm²: 30 N on 50 cm² (on its end with one mass), or 60 N on 100 cm² (on its side with four masses).' },
          { type: 'choice',
            text: 'A chef presses down on a knife with the same force each time. A sharp knife slices a tomato; a blunt one squashes it.',
            ask: 'Why does the sharp knife cut?',
            options: ['Its thin edge has a tiny area, so the same force gives a very large pressure', 'A sharp knife is heavier', 'A sharp knife pushes with more force', 'A blunt edge has a smaller area'], answer: 0,
            wrong: { 1: 'Its weight is not the difference: the chef’s push is the same.', 2: 'The force is the same each time. What is different about the edge?', 3: 'A blunt edge is wider, so its area is larger, not smaller.' },
            why: 'A sharp edge touches the tomato along a very thin line. The same force on that tiny area gives a pressure large enough to break the skin.' },
          { type: 'number',
            text: 'A thumb pushes a drawing pin into a board with a force of 20 N.',
            fig: FIG_PIN,
            ask: 'What pressure does the point put on the board?', answer: 2000, tol: 0.5, unit: 'N/cm²',
            hint: 'Pressure = force ÷ area = 20 ÷ 0.01.',
            why: '20 ÷ 0.01 = 2000 N/cm² on the board. The same 20 N on the 1 cm² head is only 20 N/cm² on the thumb, a hundred times less, so the pin goes into the board and not into the thumb.' },
          { type: 'choice',
            text: 'A woman crosses a soft lawn, first in flat shoes, then in high heels with narrow tips.',
            ask: 'Why do the high heels sink into the grass?',
            options: ['Her weight presses on a much smaller area, so the pressure is larger', 'She is heavier in high heels', 'Taller shoes push harder', 'High heels push sideways on the grass'], answer: 0,
            wrong: { 1: 'Shoes change her weight by very little. What else changes?', 2: 'Height adds no force, as the brick on its end showed.', 3: 'Her weight pushes straight down in both pairs.' },
            why: 'Her weight is about the same in both pairs. On narrow heels it presses on a much smaller area, so the pressure is much larger and the heels sink in.' },
          { type: 'choice',
            text: 'People who walk on deep snow strap wide, flat snowshoes to their boots.',
            ask: 'How do snowshoes stop them sinking?',
            options: ['They spread the same weight over a larger area, so the pressure is smaller', 'They make the walker lighter', 'They make the snow harder', 'They grip the snow with friction'], answer: 0,
            wrong: { 1: 'A snowshoe adds a little weight, if anything.', 2: 'The snow is the same snow. What changes is how the weight meets it.', 3: 'Grip stops slipping, not sinking.' },
            why: 'A snowshoe does not change the walker’s weight. It spreads that force over a much larger area, so the pressure on the snow is small enough for it to hold them up.' },
          { type: 'sort', ask: 'Each design changes the pressure on purpose. Sort them.',
            bins: ['Makes the pressure larger', 'Makes the pressure smaller'],
            items: [['The point of a nail', 0], ['Wide tyres on a tractor', 1], ['The blade of an ice skate', 0], ['Wide straps on a school bag', 1], ['The teeth of a saw', 0], ['A camel’s broad feet', 1]],
            why: 'A nail, a skate blade and a saw’s teeth put a force on a tiny area, so the pressure is large. Wide tyres, wide straps and broad feet spread a force over a large area, so the pressure is small.' },
        ],
        takeaways: ['Pressure is the force on each unit of area: pressure = force ÷ area, in N/cm² or N/m².', 'The same force on a smaller area gives a larger pressure; on a larger area, a smaller pressure.', 'Knives, nails and pins put a force on a tiny area; snowshoes, wide tyres and wide straps spread it out.'],
        say: { prompt: 'In your own words: why does a sharp knife cut better than a blunt one?', ref: 'The edge of a sharp knife has a much smaller area. The same force on a smaller area gives a larger pressure, large enough to cut.' },
      },

      /* ---------------- 5 ---------------- */
      {
        id: 'fluid', title: 'Air and water press', mins: 8, ideas: ['lp-press'],
        goal: 'Explain how the air pushes a drink up a straw and holds a suction cup, and why water pressure rises with depth.',
        screens: [
          { type: 'choice',
            text: 'Try the straw: suck gently, then harder, then stop.',
            fig: { type: 'straw', lid: 'open' },
            ask: 'What actually pushes the drink up the straw?',
            options: ['The air outside, pressing down on the drink in the glass', 'Your mouth, pulling the drink up', 'The straw, squeezing the drink', 'Nothing: the drink rises by itself'], answer: 0,
            wrong: { 1: 'Sucking takes air out of the straw. Then what is left to push on the drink?', 2: 'The straw keeps the same shape.', 3: 'When you stop sucking, the drink falls back.' },
            why: 'Sucking lowers the air pressure in the straw. The air outside presses down on the drink in the glass with a larger pressure, and pushes it up the straw.' },
          { type: 'widget', title: 'A sealed bottle',
            text: 'Now the drink is in a full bottle with an airtight lid. The straw passes through a tight hole in the lid.',
            ask: 'Get a drink.',
            widget: { type: 'straw', lid: 'sealed', lids: true, goal: { drink: true } },
            hint: 'In the sealed bottle the drink rose a little, then stopped. What did the open glass have that the bottle does not?',
            hint2: 'The air outside cannot reach the drink through the lid. Open it.',
            why: 'Only when the air outside could press on the drink did it rise to your mouth. Sucking does not pull a drink up; the atmosphere pushes it.' },
          { type: 'say', title: 'Atmospheric pressure',
            text: [`The air around us presses on every surface it touches. This is ${term('atmospheric pressure')}.`, 'We do not feel it, because it presses on us from every side, and the air inside us presses back.', 'Lower the air pressure on one side of something, and the atmosphere on the other side pushes it.'] },
          { type: 'choice',
            text: 'You press a rubber suction cup flat onto a smooth tile. It sticks, and is hard to pull off.',
            fig: FIG_CUP,
            ask: 'What holds it on?',
            options: ['Pressing it flat pushed out the air under it, and the air outside presses it onto the tile', 'The rubber is sticky', 'The cup pulls on the tile', 'Friction between the rubber and the tile'], answer: 0,
            wrong: { 1: 'A clean suction cup is not sticky to touch.', 2: 'The cup is pushed, not pulled. By what?', 3: 'Friction stops it sliding, but what presses it on in the first place?' },
            why: 'Pressing the cup flat pushed most of the air out from under it, so the pressure there is low. The atmosphere outside presses the cup onto the tile with a much larger pressure.' },
          { type: 'choice',
            text: 'The same suction cup falls off a rough brick wall within seconds.',
            ask: 'Why?',
            options: ['Air leaks in through the gaps, until the pressure under the cup matches the air outside', 'A brick wall is heavier than a tile', 'There is no air next to a brick wall', 'The cup is too small for the wall'], answer: 0,
            wrong: { 1: 'The weight of the wall does not act on the cup.', 2: 'The air presses on every surface, rough or smooth.', 3: 'The same cup held on the tile.' },
            why: 'On a rough wall, air seeps in through the gaps under the rim. Once the pressure under the cup matches the air outside, nothing presses it on, and it falls.' },
          { type: 'choice',
            text: 'A tank of water stands on a stand, with three plugged holes in its side. A tap keeps the water level steady. Open the holes.',
            fig: { type: 'tank', level: 50, open: ['A'] },
            ask: 'From which hole does the water spurt out fastest?',
            options: ['Hole C, the deepest below the surface', 'Hole A, nearest the surface', 'All three the same, as it is the same water', 'Hole B, in the middle'], answer: 0,
            wrong: { 1: 'Open all three and compare where the jets land.', 2: 'Open all three: do the jets land in the same place?', 3: 'Open all three and compare where the jets land.' },
            why: 'The deeper a hole is below the surface, the greater the water pressure there, so the faster the water is pushed out. Hole C’s jet lands furthest.' },
          { type: 'say', title: 'Pressure in a liquid',
            text: ['A liquid presses on everything in it and on the walls of its container.', `${term('Pressure in a liquid')} increases with depth: the deeper you go, the more liquid there is above, pressing down.`] },
          { type: 'widget', title: 'Reach 80 cm',
            text: 'The water is 50 cm deep, and hole A is open.',
            ask: 'Make the jet from hole A land at least 80 cm from the tank.',
            widget: { type: 'tank', level: 50, open: ['A'], vary: ['level'], goal: { reach: { hole: 'A', cm: 80 } } },
            hint: 'What makes water spurt from a hole faster?',
            hint2: 'Make hole A deeper below the surface: raise the water level.',
            why: 'Raising the level put hole A deeper below the surface, where the water pressure is greater, so the water spurted out faster and further.' },
          { type: 'choice',
            text: 'The wall of a dam is much thicker at the bottom than at the top.',
            fig: FIG_DAM,
            ask: 'Why is it built like that?',
            options: ['The water pressure is greatest at the bottom, where the water is deepest', 'Concrete is cheaper at the bottom', 'The water is colder at the bottom', 'Fish push on the bottom of the wall'], answer: 0,
            wrong: { 1: 'Concrete costs the same at any height.', 2: 'Temperature is not what the wall must hold back.', 3: 'Fish are not what the wall must hold back.' },
            why: 'Pressure in water increases with depth, so the water pushes hardest on the bottom of the wall. The wall is thickest where the push is greatest.' },
          { type: 'choice',
            text: 'Every submarine has a depth limit, below which it must not dive.',
            ask: 'Why?',
            options: ['Deeper down, the water pressure on its hull is greater, and could crush it', 'Deep water is too cold for its engines', 'There is no light deep down', 'The water is saltier deep down'], answer: 0,
            wrong: { 1: 'Cold is not what limits the depth.', 2: 'A submarine does not need daylight to dive.', 3: 'Salt is not what limits the depth.' },
            why: 'Water pressure increases with depth. Below its limit, the pressure on the hull would be more than it is built to withstand.' },
        ],
        takeaways: ['The air around us presses on every surface: atmospheric pressure.', 'A straw and a suction cup lower the pressure on one side, so the atmosphere pushes from the other.', 'Pressure in a liquid increases with depth, so a jet from a deeper hole spurts faster, and a dam is thickest at the bottom.'],
        say: { prompt: 'In your own words: how does a drink get up a straw?', ref: 'Sucking lowers the air pressure inside the straw. The atmosphere presses on the drink outside with a greater pressure, and pushes the drink up the straw.' },
      },

      /* ---------------- 6 ---------------- */
      {
        id: 'energy', title: 'Work and energy', mins: 9, ideas: ['lp-work', 'lp-conv'],
        goal: 'Follow energy as it changes form and passes from one object to another, and say when a force does work.',
        screens: [
          { type: 'choice', title: 'Let it go',
            text: 'A ball is held on a smooth curved track. Let it go, and watch how high it rises on the far side.',
            fig: { type: 'track', height: 1.2 },
            ask: 'How high does it rise on the far side?',
            options: ['To the height it started from', 'Higher than it started', 'Only about halfway up', 'It stops at the bottom'], answer: 0,
            wrong: { 1: 'Watch the dashed line across the track. Does the ball pass above it?', 2: 'Let it go again and watch the dashed line.', 3: 'At the bottom it is moving fastest. What carries it up the other side?' },
            why: 'On a smooth track it rises to the height it started from, then swings back, again and again. Its energy changes form, but none of it is lost.' },
          { type: 'say', title: 'Energy',
            text: [`${term('Energy')} is what makes things happen. It is measured in ${term('joules')} (J).`, 'It comes in many forms: kinetic energy in anything moving; gravitational potential energy in anything raised up; elastic potential energy in anything stretched or squashed; chemical energy in food, fuel and batteries; and electrical energy, light, sound and heat.'] },
          { type: 'choice',
            text: 'Watch the bars as the ball swings on the smooth track.',
            fig: { type: 'track', height: 1.2 },
            ask: 'Where does the ball have the most kinetic energy?',
            options: ['At the bottom of the track', 'At the start, before it is let go', 'At its highest point on the far side', 'It has the same kinetic energy all the way'], answer: 0,
            wrong: { 1: 'Before it is let go, it is not moving at all.', 2: 'At its highest point it stops for an instant before swinging back.', 3: 'Watch the kinetic bar: does it stay still?' },
            why: 'Going down, gravitational potential energy is converted into kinetic energy, so the ball is fastest at the bottom. Going up the other side, the kinetic energy is converted back.' },
          { type: 'choice',
            text: 'Now try the rough track.',
            fig: { type: 'track', height: 1.2, rough: true, tracks: true },
            ask: 'Why does the ball rise less high each time, until it stops?',
            options: ['Friction converts some of its energy into heat on every swing', 'Its energy is used up and disappears', 'The rough track makes the ball heavier', 'Gravity is stronger on the rough track'], answer: 0,
            wrong: { 1: 'Watch the total bar. Does it ever fall?', 2: 'Its mass does not change.', 3: 'Gravity pulls the same on both tracks.' },
            why: 'Friction between the ball and the rough track converts some of its energy into heat on every swing. The total stays 6 J, but less is left to lift the ball each time, until it is all heat.' },
          { type: 'number',
            text: 'On the rough track the ball starts with 6 J. At one moment it has 2 J of kinetic energy, and 1.5 J has become heat.',
            ask: 'How much gravitational potential energy does it have at that moment?', answer: 2.5, tol: 0.01, unit: 'J',
            hint: 'The total is still 6 J.',
            why: 'Energy is conserved, so 6 = 2 + 1.5 + the gravitational potential energy, which is therefore 6 − 3.5 = 2.5 J.' },
          { type: 'say', title: 'Energy is conserved',
            text: ['Energy cannot be created or destroyed.', `It can be ${term('transferred')} from one object to another, or ${term('converted')} from one form to another, but the total stays the same.`, 'Energy that seems to be lost has usually become heat, spread out where it is hard to use again.'] },
          { type: 'fill',
            text: 'A torch is switched on.',
            ask: 'Complete the energy chain.',
            template: 'The {0} energy in the battery becomes {1} energy in the wires, which the bulb converts into {2} and heat.',
            bank: ['chemical', 'electrical', 'light', 'kinetic', 'sound'],
            answers: ['chemical', 'electrical', 'light'],
            why: 'The battery stores chemical energy. Switched on, it drives electrical energy round the circuit, and the bulb converts that into light, and some heat.' },
          { type: 'say', title: 'Work done',
            text: [`When a force moves an object in the direction of the force, the force does ${term('work')}.`, 'Doing work transfers energy. Lifting a bag onto a shelf transfers chemical energy from your muscles to the bag, as gravitational potential energy.', 'Work is measured in joules, like energy.'] },
          { type: 'sort', ask: 'Is work done on the object?',
            bins: ['Work is done', 'No work is done'],
            items: [['Lifting a box onto a shelf', 0], ['Pushing hard on a wall that does not move', 1], ['Pulling a suitcase along the floor', 0], ['Holding a heavy bag still', 1], ['A crane raising a steel beam', 0], ['A book resting on a table', 1]],
            why: 'Work is done only when the object moves in the direction of the force. The wall, the held bag and the book do not move, so however tiring it feels, no work is done on them.' },
          { type: 'choice',
            text: 'A goalkeeper kicks a ball from the ground high into the air.',
            ask: 'Which energy chain is right?',
            options: ['Chemical energy in the goalkeeper’s muscles → kinetic energy of the ball → gravitational potential energy as it rises', 'Kinetic energy of the ball → chemical energy → heat', 'Gravitational potential energy → chemical energy in the ball', 'Heat → kinetic energy → chemical energy'], answer: 0,
            wrong: { 1: 'Where did the ball’s energy come from in the first place?', 2: 'The ball starts on the ground. Where does its energy come from?', 3: 'Heat is not where the kick starts.' },
            why: 'The kick does work on the ball, transferring chemical energy from the muscles into kinetic energy. As the ball rises, kinetic energy is converted into gravitational potential energy.' },
          { type: 'sort', text: 'Electricity can be generated from many sources.', ask: 'Sort them: renewable or nonrenewable?',
            bins: ['Renewable', 'Nonrenewable'],
            items: [['Solar energy', 0], ['Natural gas', 1], ['Wind energy', 0], ['Coal', 1], ['Hydroelectric energy', 0], ['Nuclear energy', 1]],
            why: 'Sunlight, wind and flowing water are replaced naturally, so they will not run out. Natural gas and coal took millions of years to form, and the uranium for nuclear energy is mined; all of them will run out.' },
          { type: 'choice',
            text: 'Most of Singapore’s electricity is generated by burning natural gas.',
            ask: 'What is one cost to the environment?',
            options: ['Burning it releases carbon dioxide, which adds to global warming', 'It blocks sunlight from solar panels', 'It floods valleys, as a dam does', 'There is none, because the gas cannot be seen'], answer: 0,
            wrong: { 1: 'Burning gas does not shade anything.', 2: 'Flooding is a cost of hydroelectric dams.', 3: 'Being invisible does not make a gas harmless.' },
            why: 'Burning natural gas, like any fossil fuel, releases carbon dioxide, a greenhouse gas. That is one reason solar panels now cover many of Singapore’s rooftops, and even a reservoir.' },
        ],
        takeaways: ['Energy is measured in joules (J). It can be transferred from one object to another and converted from one form to another.', 'Energy cannot be created or destroyed: the total stays the same, though some usually becomes heat.', 'A force does work when it moves an object in its direction; doing work transfers energy.'],
        say: { prompt: 'In your own words: a ball swings on a rough track and comes to rest. Has its energy been destroyed?', ref: 'No. Energy cannot be created or destroyed. Friction converted the ball’s energy into heat in the ball and the track, so the total is the same, but it is spread out as heat.' },
      },
    ],

    keyIdeas: [
      { id: 'force', text: 'A <b>force</b> is a push or a pull. It can change an object’s state of rest or motion, its speed or its direction, and it can change its shape or size.', say: 'What is a force, and what can it do to an object?' },
      { id: 'contact', text: 'Friction is a <b>contact force</b>: it acts where surfaces touch, against the motion. Gravitational and magnetic forces are noncontact forces: they act across a gap.', say: 'What is the difference between a contact force and a noncontact force? Give an example of each.' },
      { id: 'newton', text: 'Forces are measured in <b>newtons</b> (N) with a newton meter. Check that it reads zero with nothing on its hook first.', say: 'How is a force measured, and what should you check first?' },
      { id: 'massweight', text: '<b>Mass</b> is the amount of matter in an object, measured in kilograms, and it is the same everywhere. Weight is the gravitational force on the object, measured in newtons.', say: 'How is mass different from weight?' },
      { id: 'perkg', text: 'On Earth, each kilogram <b>weighs</b> about 10 N; on the Moon, about 1.6 N. The mass is the same on both.', say: 'How much does each kilogram weigh on Earth, and on the Moon?' },
      { id: 'turning', text: 'A force can turn an object about a <b>pivot</b>. Its turning effect is larger when the force is larger, or when it acts further from the pivot.', say: 'What makes the turning effect of a force larger?' },
      { id: 'pressure', text: '<b>Pressure</b> is the force on each unit of area: pressure = force ÷ area. The same force on a smaller area gives a larger pressure.', say: 'What is pressure, and how does the area change it?' },
      { id: 'atmos', text: 'The air presses on every surface: <b>atmospheric pressure</b>. A straw or a suction cup lowers the pressure on one side, and the atmosphere pushes from the other.', say: 'How does atmospheric pressure get a drink up a straw?' },
      { id: 'depth', text: 'Pressure in a liquid <b>increases with depth</b>, which is why a dam is thickest at the bottom and a submarine has a depth limit.', say: 'How does the pressure in water change as you go deeper? Give one example.' },
      { id: 'conserve', text: 'Energy is measured in <b>joules</b> (J). It cannot be created or destroyed: it is transferred from one object to another, or converted from one form to another, and the total stays the same.', say: 'What happens to the total energy when energy changes form?' },
      { id: 'work', text: 'A force does <b>work</b> when it moves an object in the direction of the force. Doing work transfers energy, and work is measured in joules.', say: 'When does a force do work, and what does doing work do?' },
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
      { term: 'pressure', def: 'The force acting on each unit of area: pressure = force ÷ area. Measured in N/cm² or N/m².' },
      { term: 'atmospheric pressure', def: 'The pressure of the air around us, which presses on every surface it touches.' },
      { term: 'pressure in a liquid', def: 'The push of a liquid on everything in it and on the walls of its container. It increases with depth.' },
      { term: 'energy', def: 'What makes things happen. Measured in joules (J). It comes in forms such as kinetic, gravitational potential, chemical, electrical, light, sound and heat.' },
      { term: 'joule (J)', def: 'The SI unit of energy and of work.' },
      { term: 'kinetic energy', def: 'The energy an object has because it is moving.' },
      { term: 'gravitational potential energy', def: 'The energy an object has because it is raised up.' },
      { term: 'conservation of energy', def: 'Energy cannot be created or destroyed. It is transferred or converted, and the total stays the same.' },
      { term: 'work', def: 'Done when a force moves an object in the direction of the force. Doing work transfers energy.' },
      { term: 'renewable', def: 'Of an energy source: replaced naturally, so it will not run out, such as solar, wind and hydroelectric energy.' },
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
      { lesson: 'press', type: 'number', text: 'A crate weighing 600 N rests on the floor on a base of 3000 cm².', ask: 'What pressure does it put on the floor?', answer: 0.2, tol: 0.001, unit: 'N/cm²',
        why: 'Pressure = force ÷ area = 600 ÷ 3000 = 0.2 N/cm².' },
      { lesson: 'press', type: 'choice', text: 'Tractors that work on soft, muddy fields have very wide tyres.', ask: 'Why?', options: ['The tractor’s weight is spread over a larger area, so the pressure on the mud is smaller', 'Wide tyres make the tractor lighter', 'Wide tyres push harder on the mud', 'Wide tyres make the mud harder'], answer: 0,
        why: 'The weight of the tractor is the same either way. Wide tyres spread it over a larger area, so the pressure is smaller and the tractor does not sink in.' },
      { lesson: 'press', type: 'number', text: 'A pressure of 4 N/cm² acts on an area of 25 cm².', ask: 'What is the force on that area?', answer: 100, tol: 0.01, unit: 'N',
        why: 'Pressure = force ÷ area, so force = pressure × area = 4 × 25 = 100 N.' },
      { lesson: 'fluid', type: 'choice', text: 'A full carton of juice has its straw pushed through a tight hole, and you seal round the straw with your lips and the hole with tape. Sucking hard, you get only a sip.', ask: 'Why so little?', options: ['The outside air cannot press on the juice, so nothing pushes it up', 'The straw is too long', 'Juice is too thick to suck', 'Sucking pulls the juice down'], answer: 0,
        why: 'A drink is pushed up a straw by the atmosphere pressing on it. Sealed in, the juice has only a little trapped air above it, whose pressure falls as soon as some juice leaves.' },
      { lesson: 'fluid', type: 'choice', text: 'Three holes are made down the side of a tall bottle of water, one above the other.', ask: 'Which hole’s water spurts out fastest?', options: ['The lowest hole', 'The highest hole', 'All three the same', 'The middle hole'], answer: 0,
        why: 'The lowest hole is deepest below the surface, where the water pressure is greatest, so its water is pushed out fastest.' },
      { lesson: 'fluid', type: 'choice', text: 'A diver feels a growing push on the ears while swimming down to the bottom of a deep pool.', ask: 'Why does the push grow?', options: ['Water pressure increases with depth', 'The water gets colder', 'The diver gets heavier', 'There is less light'], answer: 0,
        why: 'The deeper the diver goes, the more water there is above, pressing down, so the pressure on the ears grows.' },
      { lesson: 'energy', type: 'choice', text: 'A pendulum swings back and forth.', ask: 'Where is its kinetic energy greatest?', options: ['At the lowest point of its swing', 'At either end of its swing', 'Halfway up, on the way out', 'It is the same everywhere'], answer: 0,
        why: 'Swinging down, gravitational potential energy is converted into kinetic energy, so the bob moves fastest at the lowest point. At each end it stops for an instant.' },
      { lesson: 'energy', type: 'number', text: 'A ball dropped from a window has 12 J of energy. Just before it lands, 11 J is kinetic energy.', ask: 'How much energy has become heat and sound on the way down, through air resistance?', answer: 1, tol: 0.01, unit: 'J',
        why: 'Just before it lands the ball is at the bottom, so it has almost no gravitational potential energy left. Energy is conserved: 12 − 11 = 1 J has become heat and sound.' },
      { lesson: 'energy', type: 'choice', text: 'A boy pushes against a parked car with all his strength. The car does not move.', ask: 'How much work does his push do on the car?', options: ['None, because the car does not move', 'A lot, because he pushes hard', 'Some, because he gets tired', 'It depends on how long he pushes'], answer: 0,
        why: 'Work is done only when the object moves in the direction of the force. The car does not move, so no work is done on it, however tired he gets.' },
    ],

    explain: [
      { q: 'Explain why a person in narrow high heels can dent a wooden floor that flat shoes would not dent.', marks: 2,
        points: ['The person’s weight, the force on the floor, is about the same in both pairs of shoes',
          'Narrow heels put that force on a much smaller area, so the pressure (force ÷ area) is much larger, enough to dent the wood'],
        model: 'The force on the floor is the person’s weight, which is about the same in both pairs of shoes. Narrow heels put that force on a much smaller area, so the pressure, force ÷ area, is much larger, large enough to dent the wood.' },
      { q: 'An astronaut has a mass of 70 kg on Earth. Explain whether the astronaut’s mass and weight change on the Moon.', marks: 2,
        points: ['The mass stays 70 kg, because the astronaut is made of the same amount of matter',
          'The weight is smaller, because the Moon’s gravitational pull on each kilogram is smaller than the Earth’s'],
        model: 'The astronaut’s mass stays 70 kg, because mass is the amount of matter, which does not change. The weight, the gravitational force on the astronaut, is smaller on the Moon, because the Moon pulls each kilogram with about 1.6 N instead of about 10 N.' },
      { q: 'Explain how a drink is pushed up a straw when you suck on it.', marks: 2,
        points: ['Sucking lowers the air pressure inside the straw',
          'The atmospheric pressure on the surface of the drink outside is now greater, so it pushes the drink up the straw'],
        model: 'Sucking removes air from the straw and lowers the pressure inside it. The atmosphere presses on the surface of the drink outside with a greater pressure, so it pushes the drink up the straw.' },
      { q: 'A ball is dropped onto a hard floor. It bounces lower each time, then stops. Explain this in terms of energy.', marks: 3,
        points: ['As it falls, gravitational potential energy is converted into kinetic energy, and back again as it rises',
          'At each bounce, and through air resistance, some energy is converted into heat and sound',
          'Energy is not destroyed: the total stays the same, but less is left to lift the ball each time, until it is all heat and sound'],
        model: 'As the ball falls, gravitational potential energy is converted into kinetic energy; as it rises again, kinetic energy is converted back. At each bounce, and through air resistance, some of the energy is converted into heat and sound. The energy is not destroyed, and the total stays the same, but less is left each time to lift the ball, so it bounces lower until all of it has become heat and sound.' },
      { q: 'Explain why a long spanner makes a tight nut easier to undo than a short one.', marks: 2,
        points: ['The nut is the pivot about which the spanner turns',
          'With a long spanner the push acts further from the pivot, so the same push has a larger turning effect'],
        model: 'The spanner turns about the nut, which is the pivot. With a long spanner, your push acts further from the pivot, and the further from the pivot a force acts, the larger its turning effect, so the same push undoes the nut more easily.' },
    ],

    mindmap: {
      root: 'Forces',
      nodes: ['Force', 'Newton', 'Friction', 'Weight', 'Mass', 'Pivot', 'Turning effect', 'Area', 'Pressure', 'Atmospheric pressure', 'Depth', 'Work', 'Energy', 'Heat'],
      links: [['Forces', 'Force', 'are about'], ['Forces', 'Energy', 'transfer']],
      required: ['Force', 'Newton', 'Friction', 'Weight', 'Mass', 'Pivot', 'Turning effect', 'Area', 'Pressure', 'Atmospheric pressure', 'Depth', 'Work', 'Energy', 'Heat'],
      model: [
        ['Force', 'Newton', 'is measured in the'], ['Friction', 'Force', 'is a contact'], ['Weight', 'Force', 'is the gravitational'],
        ['Weight', 'Mass', 'depends on the'], ['Force', 'Turning effect', 'far from a pivot has a larger'], ['Turning effect', 'Pivot', 'is about a'],
        ['Force', 'Pressure', 'divided by area gives'], ['Area', 'Pressure', 'made smaller raises the'], ['Atmospheric pressure', 'Pressure', 'is the air’s'],
        ['Pressure', 'Depth', 'in a liquid increases with'], ['Force', 'Work', 'moving an object does'], ['Work', 'Energy', 'done transfers'],
        ['Friction', 'Heat', 'converts energy into'], ['Energy', 'Heat', 'that seems lost has become'],
      ],
    },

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
      { title: 'A brick on foam', intro: 'Stand the brick three ways and add masses on top. Watch the force, the area and the dent.',
        widget: { type: 'pressblock', face: 'flat' },
        prompts: ['With no masses, find the pressure for each way up. How do the three compare, and why?', 'Find two different set ups that give the same pressure.', 'Lying flat with four masses, or on its end with none: which dents more? Predict, then test.'] },
      { title: 'A drinking straw', intro: 'Drink from an open glass or a sealed bottle. Watch what pushes on the drink.',
        widget: { type: 'straw', lid: 'open', lids: true },
        prompts: ['In the open glass, what happens to the drink when you stop sucking? Why?', 'Why does the drink in the sealed bottle rise only a little, however hard you suck?', 'Where else does the air push something into a space with lower pressure?'] },
      { title: 'A tank with holes', intro: 'Open the holes and change the depth of the water. A tap keeps the level steady.',
        widget: { type: 'tank', level: 50 },
        prompts: ['Open all three holes. Which jet lands furthest, and why?', 'Lower the water until hole A stops. How deep is the water then?', 'Raise and lower the water. How does the jet from hole C change, and why?'] },
      { title: 'A ball on a track', intro: 'Let the ball go from a height, on a smooth track or a rough one. Watch the bars: the total never changes.',
        widget: { type: 'track', height: 1.2, tracks: true },
        prompts: ['On the smooth track, how high does the ball rise on the far side? Try three different starting heights.', 'Where is the kinetic energy greatest, and where is it zero?', 'On the rough track, where does the energy go? How many swings before it stops, from 1.2 m and from 0.6 m?'] },
    ],
  });
})();
