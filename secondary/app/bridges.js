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
  /** Algebra: the maths font, with the letters in italics. */
  const A = (s) => `<span class="m">${S.alg.it(s)}</span>`;
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;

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

    { id: 'sticks-thermo', name: 'The number you start with', subjects: ['maths', 'chemistry'], needs: ['m-alg/inv:sticks', 'c-part/inv:thermo'],
      type: 'choice',
      text: `A row of ${A('n')} squares takes ${A('3n + 1')} matchsticks. In your thermometer, the liquid stood about ${A('1 + 0.25<i>T</i>')} cm high when the water was at ${A('<i>T</i>')} °C.`,
      ask: 'In each rule, what does the 1 stand for?',
      options: ['The value before anything is added: the stick before any square is finished, and the height of the liquid at 0 °C', 'The first square, and the first degree', 'Nothing: it is there to make the numbers fit', 'How steep each graph is'], answer: 0,
      why: `Put ${A('n = 0')} into ${A('3n + 1')}: 1 matchstick, before any square is finished. Put ${A('<i>T</i> = 0')} into ${A('1 + 0.25<i>T</i>')}: 1 cm of liquid, already in the tube at 0 °C. In both graphs the 1 is where the straight line meets the vertical axis, which is why neither passes through the origin. The 3 and the 0.25 are what each square, and each degree, adds.` },

    { id: 'thermo-solve', name: 'Reading a thermometer backwards', subjects: ['maths', 'chemistry'], needs: ['m-alg/solve', 'c-part/inv:thermo'],
      type: 'number',
      text: `In your thermometer, the liquid stands about ${A('1 + 0.25<i>T</i>')} cm high when the water is at ${A('<i>T</i>')} °C.`,
      ask: 'The liquid stands 12 cm high. What is the temperature of the water?',
      answer: 44, unit: '°C',
      why: `${A('1 + 0.25<i>T</i> = 12')}, so ${A('0.25<i>T</i> = 11')} and ${A('<i>T</i> = 44')}. Solving the equation reads the thermometer backwards, from the height of the liquid to the temperature, which is what a marked scale does for you.` },

    { id: 'mirror-solve', name: 'How far to the mirror?', subjects: ['maths', 'physics'], needs: ['m-alg/words', 'p-light/mirrors'],
      type: 'number',
      text: 'Wei Ling stands in front of a plane mirror. The distance from her to her image is 7 m.',
      ask: 'How far is she from the mirror?',
      answer: 3.5, unit: 'm',
      why: `The image is as far behind the mirror as she is in front of it. Call her distance from the mirror ${A('x')} m: then ${A('2x = 7')}, so ${A('x = 3.5')}. The physics gives the equation; the algebra solves it.` },

    { id: 'syringe-frac', name: 'The syringe as an equation', subjects: ['maths', 'chemistry'], needs: ['m-alg/fractions', 'c-part/inv:squash'],
      type: 'number',
      text: `In Squash the air, volume × pressure stayed at about 5000. So when the volume was ${A('<i>V</i>')} cm³, the pressure was about ${A(`${fr('5000', '<i>V</i>')}`)} kPa.`,
      ask: 'At what volume was the pressure 125 kPa?',
      answer: 40, unit: 'cm³',
      why: `${A(`${fr('5000', '<i>V</i>')} = 125`)}. Multiply both sides by ${A('<i>V</i>')}: ${A('5000 = 125<i>V</i>')}, so ${A('<i>V</i> = 40')}. It is the same kind of equation as ${A(`${fr('3', 'x − 2')} = 6`)}, with the unknown below the line: clear the fraction first.` },

    { id: 'cells-row', name: 'Cells across the view', subjects: ['maths', 'biology'], needs: ['m-alg/words', 'b-cell/inv:cellsize'],
      type: 'number',
      text: 'Through a microscope at ×40, the view is 4.5 mm across. A row of leaf cells, each about 0.1 mm long, stretches right across it, end to end.',
      ask: 'About how many cells are in the row?',
      answer: 45,
      why: `Call the number of cells ${A('n')}. Then ${A('0.1n = 4.5')}, so ${A('n = 45')}. In How long is a cell? you ran the same equation the other way: you counted the cells, and found the length of one as 4.5 ÷ the number counted.` },
    { id: 'mirror-gradient', name: 'The gradient of a turning mirror', subjects: ['maths', 'physics'], needs: ['m-func/gradient', 'p-light/inv:turn'],
      type: 'number',
      text: 'In Turn the mirror, you plotted the angle the reflected ray turned through against the angle the mirror turned through. Turning the mirror 10° turned the ray 20°, and turning it 25° turned the ray 50°.',
      ask: 'What is the gradient of the graph?',
      answer: 2,
      why: `From the first reading to the second, the mirror turns 15° further and the ray 30° further: gradient = 30 ÷ 15 = 2. The line passes through the origin, so its rule is ${A('y = 2x')}: the 2 is the ${A('a')} of ${A('y = ax + b')}, and ${A('b')} is 0. In Physics the same 2 says that the ray always turns through twice the angle of the mirror.` },

    { id: 'thermo-gradient', name: 'A steeper thermometer', subjects: ['maths', 'chemistry'], needs: ['m-func/gradient', 'c-part/inv:thermo'],
      type: 'choice',
      text: `In your thermometer, the liquid stood about ${A('1 + 0.25<i>T</i>')} cm high at ${A('<i>T</i>')} °C, so its graph of height against temperature has a gradient of 0.25. A second thermometer has a narrower tube, and its liquid rises 0.5 cm for each degree.`,
      ask: 'How does the graph for the second thermometer compare, and what does that mean?',
      options: ['Its line is twice as steep: a change of one degree moves the liquid twice as far, so small changes are easier to read', 'Its line is less steep, because a narrower tube holds less liquid', 'The two lines are parallel, because the liquid expands in the same way in both', 'Its line passes through the origin, because the tube is narrower'], answer: 0,
      why: 'The gradient is the rise in height for each degree: 0.5 cm against 0.25 cm, so the second line is twice as steep. The liquid expands by the same volume for each degree, and in a narrower tube that volume stands taller. A steeper graph means a more sensitive thermometer: a small change in temperature shows as a bigger change in height.' },

    { id: 'level-gradient', name: 'A gradient of zero', subjects: ['maths', 'chemistry'], needs: ['m-func/work', 'c-part/inv:cool'],
      type: 'choice',
      text: 'In The wax that stops cooling, the temperature of the stearic acid fell, then stayed at 69 °C for about five minutes while it froze, then fell again.',
      ask: 'What is the gradient of the level part of the graph of temperature against time, and what does it tell you?',
      options: ['0: the temperature did not change while the stearic acid froze', '69: the temperature at which it froze', 'Negative: the stearic acid was still cooling', '5: the number of minutes it took to freeze'], answer: 0,
      why: 'A level line goes 0 up for any distance across, so its gradient is 0: the temperature changed by 0 °C each minute. A gradient is a rate of change, and a rate of 0 means no change at all. Before and after the level part the gradient is negative, because the temperature was falling. The 69 °C is a height on the graph, not a gradient.' },

    { id: 'potato-axis', name: 'Below the axis', subjects: ['maths', 'biology'], needs: ['m-func/coords', 'b-cell/inv:potato'],
      type: 'choice',
      text: 'In Potato in salty water, you plotted the change in mass of each piece of potato against the salt in 100 cm³ of the solution it soaked in. Some points were above the horizontal axis and some below it.',
      ask: 'What does a point below the horizontal axis show?',
      options: ['A piece that lost mass: its change in mass was negative, because water left its cells by osmosis', 'A piece that gained mass', 'A mistake, because a mass cannot be negative', 'A piece soaked in a solution with less than no salt'], answer: 0,
      why: 'Below the horizontal axis the second coordinate is negative, so the change in mass was negative: the piece lost mass, as water moved out of its cells into the stronger solution by osmosis. The mass itself was never negative, only the change in it. Where the curve crosses the axis, at about 0.9 g, the change is 0: there the solution is as concentrated as the sap in the cells.' },

    { id: 'beaker-line', name: 'A line that starts at the beaker', subjects: ['maths', 'physics'], needs: ['m-func/work', 'p-meas/density'],
      type: 'choice',
      text: `An empty beaker stands on a balance that was not zeroed. Cooking oil is poured in, and the reading is taken after each 10 cm³. The graph of the reading against the volume of oil is a straight line: ${A('m = 0.92<i>V</i> + 50')}, with the mass in g and the volume in cm³.`,
      ask: 'What is the density of the oil, and what does the 50 stand for?',
      options: ['0.92 g/cm³; the 50 g is the mass of the empty beaker', '50 g/cm³; the 0.92 is the beaker', '50.92 g/cm³, adding the two numbers', '0.92 g/cm³; the 50 is the volume of oil'], answer: 0,
      why: `The gradient, 0.92, is the extra mass for each 1 cm³ of oil: its density, 0.92 g/cm³. The intercept, 50, is the reading with no oil at all: the empty beaker. Zeroing the balance with the beaker on would move the line down to ${A('m = 0.92<i>V</i>')}, through the origin, without changing its gradient. In ${A('y = ax + b')}, ${A('a')} is the rate and ${A('b')} is where you start.` },

    { id: 'marbles-sticks', name: 'What is there before the first step', subjects: ['maths', 'physics'], needs: ['m-alg/inv:sticks', 'p-meas/inv:marbles'],
      type: 'choice',
      text: `A row of ${A('n')} matchstick squares uses ${A('3n + 1')} matchsticks. With ${A('n')} marbles in the measuring cylinder, the water level is ${A('1.2n + 50')} cm³.`,
      ask: 'In both rules, what does the number added on its own, 1 and 50, stand for?',
      options: ['What is there before the first step: the first matchstick on the left, and the water before any marble', 'The size of each step', 'The last square, and the last marble', 'Nothing: it only makes the numbers fit'], answer: 0,
      why: `Put ${A('n = 0')}: no squares still leave the 1 matchstick that every row starts with, and no marbles still leave 50 cm³ of water. The number multiplying ${A('n')}, 3 or 1.2, is the size of each step: three matchsticks for each new square, 1.2 cm³ for each new marble. So neither total is proportional to ${A('n')}: both graphs are straight lines that miss the origin.` },

    { id: 'hot-density', name: 'Hot things are less dense', subjects: ['chemistry', 'physics'], needs: ['c-part/heat', 'p-meas/density'],
      type: 'choice',
      text: 'A steel ball is heated in a flame. It expands a little, and its mass stays the same.',
      ask: 'What happens to the density of the steel?',
      options: ['It decreases: the same mass now fills a bigger volume', 'It increases, because the particles move faster', 'It stays the same, because the mass does not change', 'It increases, because the ball gets bigger'], answer: 0,
      why: 'Heated, the particles of steel move more vigorously and slightly further apart, so the ball expands while its mass stays the same. Density is mass ÷ volume, so it falls. The same reasoning explains why hot air rises above cold air, and why warm water floats on cold water.' },

    { id: 'squash-density', name: 'Squashing the air', subjects: ['chemistry', 'physics'], needs: ['c-part/inv:squash', 'p-meas/density'],
      type: 'number',
      text: 'The air sealed in a syringe has a mass of 0.06 g. At 50 cm³ its density is 0.06 ÷ 50 = 0.0012 g/cm³. It is then squashed to 25 cm³, and none escapes.',
      ask: 'What is its density now?',
      answer: 0.0024, tol: 0.00005, unit: 'g/cm³',
      why: 'The mass stays at 0.06 g, because no particles escape, but the volume halves: 0.06 ÷ 25 = 0.0024 g/cm³, twice as dense. The particles are packed closer together, so each cubic centimetre holds twice as many of them. That is also why the pressure doubled: twice as many particles hit each part of the wall every second.' },

    { id: 'ream-fold', name: 'Measure many, then divide', subjects: ['maths', 'physics'], needs: ['m-num/inv:fold', 'p-meas/volume'],
      type: 'number',
      text: 'A ruler cannot measure one sheet of paper well, so measure many: a pack of 500 sheets is 5.0 cm thick.',
      ask: 'How thick is one sheet, in millimetres?',
      answer: 0.1, tol: 0.001, unit: 'mm',
      why: `5.0 cm is 50 mm, and 50 ÷ 500 = 0.1 mm: the thickness used in Fold it to the Moon. It is the same trick as dropping twenty marbles in and dividing the rise by twenty. Folded 10 times, a sheet makes ${m('2<sup>10</sup> = 1024')} layers, about 10 cm thick.` },

    { id: 'sugar-agar', name: 'Cut it smaller, in two subjects', subjects: ['chemistry', 'biology'], needs: ['c-exp/inv:pieces', 'b-cell/inv:agar'],
      type: 'choice',
      text: `A cube 2 cm on each side is cut into 8 cubes 1 cm on each side. The volume stays at ${m('8 cm<sup>3</sup>')}, but the surface area doubles, from ${m('6 × 2<sup>2</sup> = 24 cm<sup>2</sup>')} to ${m('8 × 6 × 1<sup>2</sup> = 48 cm<sup>2</sup>')}.`,
      ask: 'Which two results does this one fact explain?',
      options: ['Cut sugar dissolves faster, and small agar cubes are coloured right through sooner', 'Cut sugar dissolves faster, and small agar cubes take in less dye', 'Sugar dissolves faster in warm water, and dye spreads faster in warm agar', 'Small cubes weigh less, so they sink more slowly'], answer: 0,
      why: 'More surface for the same volume puts more of the solid in contact with the water at once, so cut sugar dissolves sooner (Cut it smaller); and each small piece is thinner, so dye soaking in from every face reaches the middle sooner (Why are cells so small?). The same arithmetic of cubes, in Chemistry and in Biology.' },

    { id: 'egg-salt', name: 'Why the egg floats', subjects: ['chemistry', 'physics'], needs: ['c-exp/solutions', 'p-meas/float'],
      type: 'choice',
      text: 'An egg of 60 g and 58 cm³ sinks in a glass of tap water. Salt is stirred in until it dissolves: the volume of the liquid hardly changes, but its mass goes up.',
      ask: 'Why does the egg float once enough salt has dissolved?',
      options: ['The salty water now has a greater density than the egg: more mass in almost the same volume', 'The salt makes the egg lighter', 'The dissolved salt pushes the egg up from the bottom', 'The egg takes in salt and becomes less dense'], answer: 0,
      why: `Dissolving adds the salt’s mass but barely any volume (Solutions and dissolving), so the density of the liquid rises. Once it is greater than the egg’s, ${m('60 ÷ 58 ≈ 1.03 g/cm<sup>3</sup>')}, the egg floats (Sink or float).` },

    { id: 'curve-gradient', name: 'A curve has no single gradient', subjects: ['maths', 'chemistry'], needs: ['c-exp/inv:solcurve', 'm-func/gradient'],
      type: 'choice',
      text: 'The solubility of potassium nitrate rises by about 18 g from 0 °C to 20 °C, but by about 59 g from 60 °C to 80 °C.',
      ask: `Why can no linear function, ${A('y = ax + b')}, describe this curve?`,
      options: ['Its gradient keeps increasing, but a straight line has the same gradient everywhere', 'It does not pass through the origin', 'Its values are not whole numbers', 'It has two variables'], answer: 0,
      why: `A linear function climbs by ${A('a')} for every step of 1 in ${A('x')}, the same everywhere along the line (Gradient). The solubility climbs faster and faster, so its gradient keeps changing, and it is read from the curve instead (Two salts, two curves). Missing the origin is no problem for ${A('y = ax + b')}: that is what ${A('b')} is for.` },

    { id: 'sea-equation', name: 'Seawater as an equation', subjects: ['maths', 'chemistry'], needs: ['c-exp/inv:seasalt', 'm-alg/solve'],
      type: 'number',
      text: `The mass of solid left when ${A('V')} cm³ of seawater is evaporated is ${A('m = 0.035V')} grams.`,
      ask: 'What volume of seawater leaves exactly 7 g of solid?', answer: 200, unit: 'cm³',
      why: `Solve ${A('0.035V = 7')} by doing the same to both sides: divide by 0.035, so ${A('V = 7 ÷ 0.035 = 200')} (Solving linear equations). It is Salt from the sea read backwards, from a mass to a volume, with algebra instead of the graph.` },

    { id: 'spots-gradient', name: 'Steeper line, further dye', subjects: ['maths', 'chemistry'], needs: ['c-exp/inv:spots', 'm-func/gradient'],
      type: 'choice',
      text: `On one graph of the distance a dye moves against the distance the solvent moves, dye P follows ${A('y = 0.52x')} and dye Q follows ${A('y = 0.84x')}.`,
      ask: 'Which dye is more soluble in the solvent?',
      options: ['Q, because its line is steeper: it moves further for every centimetre the solvent moves', 'P, because its line is less steep', 'Both the same, because both lines pass through the origin', 'It cannot be told from the lines'], answer: 0,
      why: `The gradient is the fraction of the solvent’s distance the dye moves: 0.84 for Q against 0.52 for P (Gradient). The dye that is more soluble in the solvent is carried further, so the steeper line belongs to it (How far does each dye go?).` },

    { id: 'chains-nth', name: 'A chain as a sequence', subjects: ['maths', 'chemistry'], needs: ['c-part/inv:chains', 'm-alg/nth'],
      type: 'number',
      text: 'Chains of 1, 2, 3 and 4 carbon atoms hold 4, 6, 8 and 10 hydrogen atoms: a sequence.',
      ask: 'Find its nth term. How many hydrogen atoms does the 50th chain hold?', answer: 102,
      why: `The sequence goes up by 2 each time and starts at 4, so its nth term is ${A('2n + 2')} (The nth term), the same rule you found by counting (Count the hydrogen). The 50th term is ${A('2 × 50 + 2 = 102')}.` },

    { id: 'foil-gradient', name: 'What the gradient counts', subjects: ['maths', 'chemistry'], needs: ['c-part/inv:foil', 'm-func/gradient'],
      type: 'choice',
      text: `The number of particles bounced back per million follows ${A('y = 0.09x')}, where ${A('x')} is the thickness of the gold foil in atoms.`,
      ask: 'What does the gradient, 0.09, tell you?',
      options: ['Each extra atom of thickness adds 0.09 bounce backs per million: 90 for every 1000 atoms', 'Only 0.09 of the particles bounce back', 'The thinnest foil is 0.09 atoms thick', 'The line meets the axis at 0.09'], answer: 0,
      why: `The gradient is the change in ${A('y')} for each step of 1 in ${A('x')} (Gradient): 0.09 more bounce backs for every extra atom of thickness, so 90 for every 1000. The line passes through the origin, so it meets the axis at 0 (Through the gold foil).` },

    { id: 'cell-atoms', name: 'How many atoms across a cell?', subjects: ['biology', 'chemistry'], needs: ['b-cell/unit', 'c-part/atom'],
      type: 'number',
      text: 'A small cell is about 0.01 mm across. An atom is about 0.000 000 1 mm across.',
      ask: 'About how many atoms, side by side, would span the cell?', answer: 100000,
      why: 'From 0.01 mm to 0.000 000 1 mm is five steps of ten times smaller, so 10 × 10 × 10 × 10 × 10 = 100 000 atoms. The cell is the smallest unit of life (Cells, the basic unit of life), and it is built from atoms in their billions (Inside an atom).' },

    { id: 'gold-density', name: 'Why gold is so dense', subjects: ['physics', 'chemistry'], needs: ['p-meas/density', 'c-part/atom'],
      type: 'choice',
      text: 'An aluminium atom has 13 protons and 14 neutrons. A gold atom has 79 protons and 118 neutrons, yet it is almost exactly the same size. Gold is about 7 times as dense as aluminium.',
      ask: 'Which fact about atoms explains most of the difference?',
      options: ['Almost all the mass of an atom is in its nucleus, and a gold nucleus holds about 7 times as much', 'Gold atoms have more electrons, and the electrons carry most of the mass', 'Gold atoms are much bigger than aluminium atoms', 'Gold is made of a heavier kind of proton'], answer: 0,
      why: `Density is mass per unit volume (Density). Atoms of the same size take up the same volume, and almost all of each atom’s mass is in its nucleus (Inside an atom): ${m('79 + 118 = 197')} units for gold against ${m('13 + 14 = 27')} for aluminium, about 7 times as much. So gold packs about 7 times the mass into the same space.` },

    { id: 'atoms-terms', name: 'Atoms as like terms', subjects: ['maths', 'chemistry'], needs: ['m-alg/brackets', 'c-part/molecules'],
      type: 'choice',
      text: `Write each molecule as a sum of its atoms: CO<sub>2</sub> is ${m('C + 2O')} and H<sub>2</sub>O is ${m('2H + O')}.`,
      ask: 'Two molecules of carbon dioxide and one molecule of water: which atoms do they hold altogether?',
      options: [m('2C + 2H + 5O'), m('2C + 2H + 3O'), m('C + 2H + 3O'), m('4C + 2H + 5O')], answer: 0,
      why: `Expand the bracket, then collect like terms (Expanding and factorising): ${m('2(C + 2O) + (2H + O)')} ${m('= 2C + 4O + 2H + O')} ${m('= 2C + 2H + 5O')}. Atoms of one element are like terms: oxygen adds to oxygen, never to carbon (Atoms and molecules).` },

    { id: 'camel-roots', name: 'Feet for soft sand', subjects: ['maths', 'physics'], needs: ['p-dyn/press', 'm-num/roots'],
      type: 'number',
      text: 'A camel weighs 6400 N, spread evenly over its four feet. Suppose soft sand holds it up only while the pressure is no more than 4 N/cm².',
      ask: 'Each foot is a square pad. At least how long must each side be?', answer: 20, unit: 'cm',
      why: `Pressure = force ÷ area, so the four feet need at least ${m('6400 ÷ 4 = 1600 cm<sup>2</sup>')}, which is ${m('400 cm<sup>2</sup>')} for each foot (Pressure). A square of 400 cm² has sides of ${m('√400 = 20 cm')}: ${m('400 = (2 × 2 × 5) × (2 × 2 × 5)')} (Squares, cubes and roots). Wide feet spread the weight over a large area, which is why a camel does not sink.` },

    { id: 'spring-scale', name: 'Steeper spring, finer scale', subjects: ['maths', 'physics'], needs: ['p-dyn/inv:spring', 'm-func/gradient'],
      type: 'choice',
      text: `Two springs are tested as you tested yours. Spring A follows ${A('e = 1.5<i>L</i>')} and spring B follows ${A('e = 0.5<i>L</i>')}, where ${A('e')} is the extension in cm and ${A('<i>L</i>')} is the load in N.`,
      ask: 'Each is made into a newton meter. Which shows a change of 0.2 N more clearly?',
      options: ['A, because its line is steeper: each newton stretches it 1.5 cm, so the marks on its scale are further apart', 'B, because its line is less steep', 'Both the same, because both lines pass through the origin', 'B, because a stiffer spring is always more accurate'], answer: 0,
      why: `The gradient is the extension for each newton (Gradient): 1.5 cm for A, 0.5 cm for B. On A, 0.2 N moves the pointer ${m('0.2 × 1.5 = 0.3 cm')}; on B, only ${m('0.2 × 0.5 = 0.1 cm')}, a single millimetre. The steeper spring spreads its scale out, as yours did (Make a newton meter). Newton meters for large forces use stiffer springs, like B, so that the pointer stays on the scale.` },

    { id: 'bounce-warm', name: 'Where the bounce goes', subjects: ['physics', 'chemistry'], needs: ['p-dyn/inv:bounce', 'c-part/heat'],
      type: 'choice',
      text: 'A ball is dropped and left to bounce. Each bounce is lower than the last, until the ball lies still on the floor. A very sensitive thermometer shows that the ball and the floor beneath it are slightly warmer.',
      ask: 'What has happened to the particles of the ball and the floor?',
      options: ['They vibrate a little more vigorously: the ball’s energy is now spread among them', 'They have grown slightly bigger', 'Some of them have been destroyed, along with the ball’s energy', 'They have stopped moving, now that the ball is still'], answer: 0,
      why: 'At each bounce some of the ball’s energy is converted into heat and sound (How high does it bounce?). Heating gives particles energy, so they vibrate more vigorously; their size and number stay the same (Heating and cooling). The ball’s gravitational potential energy ends up spread among the particles of the ball, the floor and the air, far too thinly to lift anything again. None of it is destroyed.' },

    { id: 'air-hits', name: 'How the air presses', subjects: ['physics', 'chemistry'], needs: ['p-dyn/fluid', 'c-part/model'],
      type: 'choice',
      text: 'The air presses on every surface around you, about 10 N on each cm²: atmospheric pressure. Yet you cannot see or feel the air doing it.',
      ask: 'Which explains, with particles, how the air presses on a surface?',
      options: ['Air particles move at random and keep striking the surface; each hit is a tiny push, and an enormous number of hits on each cm² every second add up to the pressure', 'Air particles stick to the surface and pull on it', 'Air particles stand still, packed tightly against the surface', 'Air presses only when it moves, as a wind'], answer: 0,
      why: 'Air is made of particles in constant, random motion: the same hits that made the speck jiggle (Matter is made of particles). You do not feel atmospheric pressure because the hits on one side of a surface are balanced by hits on the other. Make one side weaker, as inside a straw when you suck, and the air outside pushes the drink up (Air and water press).' },

    { id: 'dive-squash', name: 'A bag of air goes diving', subjects: ['physics', 'chemistry'], needs: ['p-dyn/inv:depth', 'c-part/inv:squash'],
      type: 'choice',
      text: 'A soft, sealed bag holds 2000 cm³ of air at the surface of a lake, where the atmosphere presses with about 10 N/cm². A diver takes it down 10 m, where the water adds about 10 N/cm² more.',
      ask: 'About what volume does the air in the bag take up at 10 m?',
      options: ['About 1000 cm³: the total pressure is now about 20 N/cm², twice as much, so the volume halves', 'Still 2000 cm³: the bag is sealed, so it holds the same air', 'Almost nothing: the pressure has gone up from 0 to 10 N/cm²', 'About 4000 cm³: more pressure pushes more air into the bag'], answer: 0,
      why: `The sensor in Deeper and deeper was zeroed at the surface, so it read only the extra pressure; the bag already had the atmosphere pressing on it. At 10 m the total is about ${m('10 + 10 = 20 N/cm<sup>2</sup>')}, twice as much. In Squash the air, volume × pressure stayed the same, so doubling the pressure halves the volume: ${m('2000 × 10 = 1000 × 20')}. The air is all still there; its particles are more crowded.` },
  ];
})();
