/* =========================================================
   Secondary Studio: bridges
   Questions that join two subjects. Each joins the daily mix once
   everything it needs is done: lessons ('topic/lesson') and
   investigations ('topic/inv:id'), the day after the last of them.
   They are quiz screens with `needs`, `subjects` and a short `name`.
   Write them like quiz questions (AUTHORING.md section 3): each must
   stand alone, and the why names both halves of the bridge.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const m = (s) => `<span class="m">${s}</span>`;

  S.BRIDGES = [
    { id: 'cube-cell', name: 'Why cells stay small', subjects: ['maths', 'biology'], needs: ['m-num/roots', 'b-cell/unit'],
      type: 'choice',
      text: `A cube 1 cm on each side has a volume of ${m('1<sup>3</sup> = 1 cm<sup>3</sup>')} and a surface area of ${m('6 × 1<sup>2</sup> = 6 cm<sup>2</sup>')}. A cube 2 cm on each side has a volume of ${m('2<sup>3</sup> = 8 cm<sup>3</sup>')} and a surface area of ${m('6 × 2<sup>2</sup> = 24 cm<sup>2</sup>')}.`,
      ask: 'When the side of the cube doubles, what happens to the surface area for each cm³ of volume?',
      options: ['It doubles', 'It stays the same', 'It halves', 'It becomes four times as much'], answer: 2,
      why: `The small cube has ${m('6 ÷ 1 = 6 cm<sup>2</sup>')} of surface for each cm³; the big one has ${m('24 ÷ 8 = 3 cm<sup>2</sup>')}. Surface area grows with the square of the side, volume with the cube, so a bigger cube has less surface for each cm³ inside it. A cell takes in what it needs through the membrane at its surface, which is one reason cells stay small.` },

    { id: 'hinge-factors', name: 'Hinged mirrors and the factors of 360', subjects: ['maths', 'physics'], needs: ['m-num/primes', 'p-light/inv:hinge'],
      type: 'choice',
      text: 'Between two hinged mirrors, the angle between the mirrors × the number of candles you see = 360°. So 90° shows 4 candles, and 60° shows 6.',
      ask: 'At which of these angles can the rule not give a whole number of candles?',
      options: ['30°', '45°', '50°', '72°'], answer: 2,
      why: `${m('360 ÷ 50 = 7.2')}, which is not a whole number: 50 is not a factor of 360. The rule gives a whole number only at angles that are factors of ${m('360 = 2<sup>3</sup> × 3<sup>2</sup> × 5')}, such as 30°, 40°, 45°, 60°, 72°, 90° and 120°. That is why the hinge on the apparatus clicked only at those angles.` },

    { id: 'inverse-pair', name: 'One rule in two subjects', subjects: ['chemistry', 'physics'], needs: ['c-part/inv:squash', 'p-light/inv:hinge'],
      type: 'choice',
      text: 'Squashing the air in a sealed syringe into half the volume doubled its pressure: volume × pressure stayed at about 5000.',
      ask: 'Which of these follows the same rule, so that halving one quantity doubles the other?',
      options: ['The number of candles seen between two hinged mirrors, as the angle between them is halved', 'The angle of reflection, as the angle of incidence is halved', 'The distance from a plane mirror to the image, as the object moves to half its distance', 'The height of the liquid in a thermometer, as the temperature in °C is halved'], answer: 0,
      why: 'Angle × number of candles stays at 360°, as volume × pressure stays at about 5000, so halving the angle doubles the number of candles: inverse proportion, in Physics and in Chemistry. In the other three, both quantities fall together: halve the angle of incidence and the angle of reflection halves too.' },

    { id: 'oxygen-in', name: 'How oxygen gets into a cell', subjects: ['chemistry', 'biology'], needs: ['c-part/diffusion', 'b-cell/parts'],
      type: 'choice',
      text: 'Oxygen is at a higher concentration in the fluid around an animal cell than in its cytoplasm.',
      ask: 'Which describes how oxygen gets into the cell?',
      options: ['Oxygen particles move at random in all directions; more cross the membrane inwards than outwards, so there is a net movement in', 'Oxygen particles move only inwards, towards the lower concentration, and stop once they are inside', 'The nucleus pulls the oxygen particles into the cell', 'The cell wall pumps the oxygen particles in'], answer: 0,
      why: 'This is diffusion: the net movement of particles from a region of higher concentration to a region of lower concentration. The particles never move only one way; they keep moving in every direction, and more cross inwards because there are more outside. The cell membrane controls which substances enter and leave, and it lets oxygen through. An animal cell has no cell wall.' },

    { id: 'lens-cells', name: 'The lens that found the cell', subjects: ['physics', 'biology'], needs: ['p-light/refract', 'b-cell/unit'],
      type: 'choice',
      text: 'Cells were discovered only once microscopes had been made. A microscope uses curved pieces of glass called lenses.',
      ask: 'What does a lens do to the light passing through it?',
      options: ['It refracts the light: the light changes speed entering and leaving the glass, so the rays bend', 'It reflects the light back towards your eye', 'It splits the light into colours, and that is how it magnifies', 'It adds light of its own to the specimen'], answer: 0,
      why: 'Light slows down as it enters glass and speeds up as it leaves, so each ray bends: refraction. A lens is curved so that the rays bend by just the right amounts to form a magnified image. Without refraction there would be no microscope, and no cells to see. How a lens forms an image is a topic of its own in Physics.' },

    { id: 'line-origin', name: 'A straight line, through the origin or not', subjects: ['physics', 'chemistry'], needs: ['p-light/inv:turn', 'c-part/inv:thermo'],
      type: 'choice',
      text: 'Two of your investigations gave straight line graphs: the angle the reflected ray turned through against the angle the mirror turned through, and the height of the liquid in your thermometer against the temperature.',
      ask: 'Only one of these lines passes through the origin. Which, and why?',
      options: ['The mirror: turn it through 0° and the ray turns through 0°, and the ray always turns through twice the mirror\'s angle', 'The thermometer: at 0 °C there is no liquid in the tube', 'Neither: a straight line never passes through the origin', 'The mirror, because every graph of angles passes through the origin'], answer: 0,
      why: 'Turn the mirror 10° and the ray turns 20°; turn it 0° and the ray does not turn. A straight line through the origin is direct proportion: double one and the other doubles. The thermometer\'s line is straight but misses the origin, because there is liquid in the tube even at 0 °C. Its height rises by the same amount for each degree, but doubling the temperature does not double the height.' },

    { id: 'warm-agar', name: 'Warm dye, faster diffusion', subjects: ['chemistry', 'biology'], needs: ['c-part/diffusion', 'c-part/heat', 'b-cell/inv:agar'],
      type: 'choice',
      text: 'In Why are cells so small?, dye spread into cubes of agar jelly for 10 minutes.',
      ask: 'If the agar and the dye were warmer, the dye would reach further into each cube in those 10 minutes. Why?',
      options: ['The dye particles have more energy and move faster, so they diffuse further in the same time', 'Warm agar shrinks, so the dye has less far to go', 'The dye particles expand and fill more of the space', 'The heat pushes the dye in from outside'], answer: 0,
      why: 'Heating gives the particles more energy, so they move faster and diffuse further in the same time. The particles themselves do not change size. The same holds for substances diffusing into and out of real cells.' },

    { id: 'doubling-cells', name: 'One cell becomes many', subjects: ['maths', 'biology'], needs: ['m-num/factorise', 'b-cell/unit'],
      type: 'number',
      text: 'A bacterium is a single cell. In good conditions it can divide into two every 20 minutes, and each new cell does the same.',
      ask: 'Starting from one bacterium, how many cells are there after 3 hours?', answer: 512, unit: 'cells',
      why: `3 hours is 9 lots of 20 minutes, so the number of cells doubles 9 times: ${m('2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 × 2 = 2<sup>9</sup> = 512')}. Repeated doubling, written in index notation, is the same growth as folding a sheet of paper again and again.` },

    { id: 'osmosis-diffusion', name: 'Diffusion and osmosis', subjects: ['chemistry', 'biology'], needs: ['c-part/diffusion', 'b-cell/inv:potato'],
      type: 'choice',
      text: 'A piece of potato left in pure water gains mass. A piece left in strong salt solution loses mass.',
      ask: 'What is it about osmosis that makes it more than diffusion in general?',
      options: ['It is the movement of water through a membrane, from the more dilute solution to the more concentrated one', 'It is the movement of salt into the cells, which makes them heavier', 'It happens only in plants', 'In osmosis, particles stop moving at random'], answer: 0,
      why: 'Diffusion is the net movement of any particles from a higher concentration to a lower one. Osmosis is about water, crossing a membrane such as the membranes of the potato cells: in pure water, water moved into the cells; in strong salt solution, out of them. The particles still move at random throughout. The exact definition comes in upper secondary Biology.' },
  ];
})();
