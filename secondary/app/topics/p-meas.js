/* =========================================================
   Physics · Measurement and density · Lower Secondary
   Unit: measuring length, mass and volume well (instruments,
   units, the meniscus, accuracy and precision, zero error and
   parallax error), the volume of a solid by displacement, then
   density and whether a thing sinks or floats.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 1, "The Scientific Endeavour" (measurement, accuracy,
   precision, zero error, parallax error, consistent and
   unpredictable errors), and topic 2, "Exploring Diversity of
   Matter by its Physical Properties" (estimating and measuring
   length, mass and volume with a measuring tape, metre rule,
   digital calipers, measuring cylinder and electronic balance;
   volume by displacement; density = mass ÷ volume in g/cm³ or
   kg/m³; sink or float by comparing densities).
   Left out on purpose: vernier calipers and the micrometer
   screw gauge (Sec 3 and 4 Physics), the volume of a gas, and
   pressure. The physical properties other than density
   (conductivity, melting point, strength, hardness and
   flexibility) are left for a Chemistry unit.
   Interactives are in widgets/measure.js.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const m = (s) => `<span class="m">${s}</span>`;
  const term = (s) => `<span class="term">${s}</span>`;

  /* ---------- small drawings ---------- */
  const FIG_UNITS = `<svg class="ms-svg" viewBox="0 0 340 132" role="img" aria-label="A table. Length: the SI unit is the metre, and in the laboratory centimetres and millimetres. Mass: the kilogram, and grams. Volume: the cubic metre, and cubic centimetres, where one cubic centimetre is one millilitre.">
    <text class="key" x="10" y="20">quantity</text><text class="key" x="100" y="20">SI unit</text><text class="key" x="226" y="20">in the lab</text>
    <line class="line" x1="8" y1="30" x2="332" y2="30"/>
    <text x="10" y="54">length</text><text x="100" y="54">metre, m</text><text x="226" y="54">cm, mm</text>
    <text x="10" y="84">mass</text><text x="100" y="84">kilogram, kg</text><text x="226" y="84">g</text>
    <text x="10" y="114">volume</text><text x="100" y="114">cubic metre, m³</text><text x="226" y="114">cm³ = ml</text></svg>`;

  /** Four targets: the centre is the true value, each dot one reading. */
  const target = (cx, cy, dots, cap) => `<circle cx="${cx}" cy="${cy}" r="42" style="fill:var(--paper);stroke:var(--ink3);stroke-width:1.2"/><circle cx="${cx}" cy="${cy}" r="27" style="fill:none;stroke:var(--ink3);stroke-width:1.2"/><circle cx="${cx}" cy="${cy}" r="11" style="fill:var(--soft);stroke:var(--ink3);stroke-width:1.2"/>${dots.map(([x, y]) => `<circle class="dot" cx="${cx + x}" cy="${cy + y}" r="5"/>`).join('')}<text x="${cx}" y="${cy + 62}" text-anchor="middle">${cap}</text>`;
  const FIG_TARGETS = `<svg class="ms-svg" viewBox="0 0 340 262" role="img" aria-label="Four targets, each with five readings as dots. Precise and accurate: tightly grouped on the centre. Precise, not accurate: tightly grouped away from the centre. Not precise, accurate on average: spread around the centre. Neither: spread and away from the centre.">
    ${target(85, 52, [[2, -3], [-3, 1], [1, 3], [-2, -2], [3, 1]], 'precise and accurate')}
    ${target(255, 52, [[18, -17], [21, -15], [17, -13], [20, -19], [23, -16]], 'precise, not accurate')}
    ${target(85, 182, [[-22, 8], [16, 20], [20, -18], [-14, -22], [0, 4]], 'accurate on average only')}
    ${target(255, 182, [[14, 20], [-10, 28], [24, 30], [-2, 8], [30, 6]], 'neither')}</svg>`;

  const FIG_BLOCK = `<svg class="ms-svg" viewBox="0 0 340 170" role="img" aria-label="A rectangular block 5 cm long, 3 cm deep and 2 cm high">
    <path class="blockt" d="M90 60L130 30H270L230 60Z"/><path class="block" d="M230 60L270 30V100L230 130Z" style="opacity:.75"/><rect class="block" x="90" y="60" width="140" height="70"/>
    <text class="key" x="160" y="152" text-anchor="middle">5 cm</text><text class="key" x="262" y="128">3 cm</text><text class="key" x="78" y="100" text-anchor="end">2 cm</text></svg>`;

  window.Studio.topic({
    id: 'p-meas', subject: 'physics', floor: 1,
    unit: 'Lower Sec: measuring matter, and density',
    blurb: 'Every number in science comes from a measurement, and a measurement is only as good as the way it was taken. This unit takes you from reading rulers, cylinders and balances well to finding the volume of any solid, and then to density: why some things float and others sink.',
    coming: ['Density', 'Sink or float'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'measure', title: 'Measure it', mins: 7, ideas: ['lp-meas'],
        goal: 'Choose the instrument and the unit for a length, a mass or a volume, and read its scale.',
        screens: [
          { type: 'widget', title: 'Where does it start?',
            text: 'A pencil lies along a ruler, but it does not start at the zero mark.',
            ask: 'Slide the ruler until you can read the length of the pencil straight off it.',
            widget: { type: 'ruler', from: 1.4, to: 8.6, align: true },
            hint: 'Look at which mark of the ruler sits under the flat end of the pencil.',
            hint2: 'Slide the ruler right until its zero mark is under the flat end.',
            why: 'With the zero mark at one end, the reading at the other end is the length: 7.2 cm. Lining up the zero is one way; reading both ends and subtracting is the other.' },
          { type: 'number', title: 'A broken ruler',
            text: 'This ruler has lost its first centimetre, so nothing can be lined up with zero.',
            fig: { type: 'ruler', from: 2, to: 7.3, obj: 'key', broken: true, static: true },
            ask: 'How long is the key?', answer: 5.3, tol: 0.05, unit: 'cm',
            hint: 'Read where the key starts and where it ends, then find the difference.',
            hint2: 'The key starts at the 2 cm mark. Count the millimetre marks past 7 at its other end.',
            why: 'The key runs from 2.0 cm to 7.3 cm, so it is 7.3 − 2.0 = 5.3 cm long. Any mark can serve as the start, as long as you subtract it.' },
          { type: 'fill', ask: 'Choose the instrument for each measurement.',
            template: 'The length of a running track: {0}. The width of a door: {1}. The thickness of a coin: {2}. The volume of water in a glass: {3}.',
            bank: ['measuring tape', 'metre rule', 'digital calipers', 'measuring cylinder', 'electronic balance', 'thermometer'],
            answers: ['measuring tape', 'metre rule', 'digital calipers', 'measuring cylinder'],
            hint: 'Match each length to an instrument that is longer than it, but not much longer. Digital calipers grip a small object between two jaws.',
            why: 'A measuring tape rolls out for long lengths, a metre rule covers up to a metre, and digital calipers grip a small object and show its size to 0.01 mm. A measuring cylinder measures the volume of a liquid.' },
          { type: 'say', title: 'A number and a unit', fig: FIG_UNITS,
            text: ['Every measurement is a number and a unit: "12" means nothing, "12 cm" means something.', 'The SI units are the metre, the kilogram and the cubic metre. In the laboratory, smaller units are handier, and 1 cm³ is the same as 1 ml.'] },
          { type: 'widget', title: 'Read it at eye level',
            text: `Water climbs a little way up the glass, so its surface curves. The curved surface is called the ${term('meniscus')}.`,
            ask: 'Move your eye until the reading is right.',
            widget: { type: 'cylinder', level: 46, eye: 'above', goal: 'level' },
            hint: 'Watch where the dashed line from your eye meets the scale as you move.',
            hint2: 'The line of sight should not slope at all.',
            why: 'With your eye level with the bottom of the meniscus, the line of sight is horizontal and meets the scale at the true volume, 46 cm³.' },
          { type: 'number', title: 'Read the scale',
            text: 'Before reading any scale, work out what one small division is worth.',
            fig: { type: 'cylinder', level: 38, static: true },
            ask: 'What volume of water is in the cylinder?', answer: 38, tol: 0.4, unit: 'cm³',
            hint: 'There are five small divisions between 30 and 40. What is each one worth?',
            hint2: 'Read at the bottom of the curved surface, not where it meets the glass.',
            why: 'Five divisions span 10 cm³, so each is 2 cm³. The bottom of the meniscus is four divisions above 30: 30 + 8 = 38 cm³.' },
          { type: 'widget', title: 'Weigh only the water',
            text: 'An electronic balance has a Zero button. Pressing it makes the display read 0.0 g, whatever is on the pan at that moment.',
            ask: 'Find the mass of the water alone. The water has to go in the beaker.',
            widget: { type: 'ebalance', items: [{ id: 'beaker', name: 'the empty beaker', m: 62.4 }, { id: 'water', name: 'the water', m: 50, needs: 'beaker' }], goal: { val: 50, on: ['beaker', 'water'], of: ['water'] } },
            hint: 'Press Zero at the moment when the only thing on the pan is something you do not want to weigh.',
            hint2: 'Put the empty beaker on, press Zero, then pour in the water.',
            why: 'Zeroed with the empty beaker on, the balance shows only what is added: the water, 50.0 g. Weighing both and subtracting 62.4 g gives the same answer.' },
          { type: 'choice', title: 'Estimate first',
            text: 'A good estimate tells you when a measurement has gone wrong.',
            ask: 'Which is the best estimate of the volume of drink in a can?',
            options: ['33 cm³', '330 cm³', '3300 cm³', '33 000 cm³'], answer: 1, cols: true,
            hint: 'A cube 1 cm on each side holds 1 cm³. A can is about 6.5 cm across and 12 cm tall.',
            wrong: { 0: '33 cm³ is about two tablespoons of drink.', 2: '3300 cm³ is more than three 1 litre cartons.', 3: '33 000 cm³ would fill a bucket several times over.' },
            why: 'A can is about 6.5 cm across and 12 cm tall, so it holds a few hundred cubic centimetres: 330 cm³, which is 330 ml.' },
          { type: 'choice', title: 'The right cylinder',
            text: 'A nurse must measure out 7.5 cm³ of medicine.',
            ask: 'Which measuring cylinder should she use?',
            options: ['A 10 cm³ cylinder marked every 0.2 cm³', 'A 100 cm³ cylinder marked every 2 cm³', 'A 250 cm³ cylinder marked every 5 cm³', 'Any of them: they all measure in cm³'], answer: 0,
            hint: 'On which scale does 7.5 cm³ fall closest to a mark?',
            wrong: { 1: 'On this scale, 7.5 cm³ falls between the 6 and 8 marks, so she would have to guess.', 2: 'On this scale the first mark is at 5 cm³ and the next at 10 cm³: 7.5 cm³ is a guess between them.', 3: 'They use the same unit, but their marks are not equally close together.' },
            why: 'The smallest cylinder has the finest divisions, and 7.5 cm³ falls close to one of its marks. Choose the smallest instrument that holds what you measure.' },
        ],
        takeaways: ['Line up the start with zero, or read both ends and subtract.', 'Choose the instrument for the size of what you measure, and give every reading its unit.', 'Read a measuring cylinder with your eye level with the bottom of the meniscus.'],
        say: { prompt: 'In your own words: how do you read the volume of water in a measuring cylinder?', ref: 'I stand the cylinder on a level bench and put my eye level with the liquid surface. I read the scale at the bottom of the curved surface, the meniscus, and give the volume in cm³.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'errors', title: 'Good measurements', mins: 7, ideas: ['lp-acc', 'lp-errs'],
        goal: 'Tell accuracy from precision, and find and correct a zero error and a parallax error.',
        screens: [
          { type: 'choice', title: 'Five times each',
            text: 'A block known to have a mass of exactly 50.0 g is weighed five times on each of two balances.',
            fig: { type: 'readings', truth: 50, unit: 'g', sets: [{ name: 'Balance A', vals: [52.1, 52.0, 52.1, 52.2, 52.1] }, { name: 'Balance B', vals: [49.2, 50.9, 50.3, 49.6, 50.0] }] },
            ask: 'Measure until each balance has five readings. Which balance gives readings that agree closely with one another, but not with the true value?',
            options: ['Balance A', 'Balance B', 'Both', 'Neither'], answer: 0, cols: true,
            hint: 'Look at how tightly each set of dots is bunched, then at where the bunch sits compared with the green line.',
            wrong: { 1: 'Balance B’s readings spread from 49.2 g to 50.9 g, so they do not agree closely with one another.', 2: 'Balance B’s readings are spread out over almost 2 g.', 3: 'One of the sets is tightly bunched. Find it.' },
            why: 'Balance A’s readings lie within 0.2 g of one another, but every one is about 2 g above the true value. Balance B’s readings spread out, yet their mean is 50.0 g.' },
          { type: 'say', title: 'Accuracy and precision', fig: FIG_TARGETS,
            text: [`${term('Accuracy')} is how close a measured value is to the true value. ${term('Precision')} is how close repeated measurements are to one another.`, 'Balance A was precise but not accurate.'] },
          { type: 'choice', text: 'A thermometer is put three times into pure water boiling at 100 °C.',
            ask: 'Which set of readings is both accurate and precise?',
            options: ['99.9 °C, 100.1 °C, 100.0 °C', '96.0 °C, 96.1 °C, 96.0 °C', '95 °C, 100 °C, 105 °C', '91 °C, 97 °C, 104 °C'], answer: 0,
            hint: 'Two questions for each set: are the readings close to each other, and are they close to 100 °C?',
            wrong: { 1: 'These agree closely with one another, so they are precise, but every one is 4 °C below the true value.', 2: 'Their mean is 100 °C, but they spread over 10 °C, so they are not precise.', 3: 'These spread over 13 °C and their mean is below 100 °C.' },
            why: 'The readings differ by only 0.2 °C from one another, and all lie within 0.1 °C of the true value, 100 °C.' },
          { type: 'widget', title: 'Nothing on it, yet it reads',
            text: 'This balance shows a reading before anything is put on it.',
            ask: 'Find the true mass of the block.',
            widget: { type: 'ebalance', items: [{ id: 'block', name: 'the block', m: 24.6 }], zero: 2.1, goal: { val: 24.6, on: ['block'], of: ['block'] } },
            hint: 'What should a balance read when nothing is on it?',
            hint2: 'Zero it while the pan is empty, then put the block on.',
            why: `With nothing on the pan the balance read 2.1 g: a ${term('zero error')}. Pressing Zero first removes it, so the block reads its true mass, 24.6 g.` },
          { type: 'number', title: 'Correct it',
            text: 'An old balance with a broken Zero button reads −0.3 g with nothing on it. With a stone on it, it reads 24.6 g.',
            ask: 'What is the true mass of the stone?', answer: 24.9, tol: 0.05, unit: 'g',
            hint: 'With nothing on it, the balance reads 0.3 g less than it should. Does it read too much or too little all the time?',
            hint2: 'Every reading is 0.3 g too small, so add 0.3 g back.',
            why: 'A zero error of −0.3 g makes every reading 0.3 g too small. True mass = 24.6 − (−0.3) = 24.9 g.' },
          { type: 'choice', title: 'Parallax',
            text: `Reading a scale from the side instead of straight on gives a ${term('parallax error')}.`,
            fig: { type: 'cylinder', level: 50, eye: 'above', eyeCtl: true, read: true },
            ask: 'Move your eye. With your eye above the liquid surface, how does the reading compare with the true volume?',
            options: ['It is larger than the true volume', 'It is smaller than the true volume', 'It is the same: the water has not changed'], answer: 0,
            hint: 'Follow the dashed line from your eye to the bottom of the meniscus, and see where it crosses the scale on the near side of the glass.',
            wrong: { 1: 'That happens with your eye below the surface. Move your eye up and watch the reading.', 2: 'The water has not changed, but the mark your line of sight passes through has.' },
            why: 'From above, the line of sight crosses the scale on the near side higher up before it reaches the bottom of the meniscus, so the reading is too large. From below it is too small. Only at eye level is it right.' },
          { type: 'choice', title: 'Same every time',
            text: 'A ruler has a worn end, so every length measured with it comes out 0.2 cm too long.',
            ask: 'What kind of error is this, and does taking the mean of repeated readings remove it?',
            options: ['A consistent error: the mean is still 0.2 cm too long', 'An unpredictable error: the mean removes it', 'A consistent error: the mean removes it', 'A parallax error: reading at eye level removes it'], answer: 0,
            hint: 'Does the error change from one reading to the next, or is it the same every time?',
            wrong: { 1: 'An unpredictable error changes from reading to reading. This one is 0.2 cm every time.', 2: 'Averaging cancels errors that go up and down. If every reading is 0.2 cm too long, so is their mean.', 3: 'Parallax comes from where the eye is. The worn end would still add 0.2 cm at eye level.' },
            why: 'A worn end shifts every reading by the same amount, like a zero error: a consistent error. The mean only cancels errors that go up and down at random. Measure from another mark and subtract instead.' },
          { type: 'number', title: 'Take the mean',
            text: 'Five people time the same ball rolling down a ramp: 2.4 s, 2.6 s, 2.5 s, 2.3 s and 2.7 s.',
            ask: 'What is the mean time?', answer: 2.5, tol: 0.01, unit: 's',
            hint: 'Add the five times, then divide by how many there are.',
            why: 'The total is 12.5 s, and 12.5 ÷ 5 = 2.5 s. Each person starts and stops the stopwatch a little early or late, an unpredictable error, and in the mean the early and late readings partly cancel.' },
          { type: 'choice', title: 'What went wrong?',
            text: 'Two students measure the height of a bench that is really 75.0 cm tall. Ann gets 74.9 cm, 75.1 cm and 75.0 cm. Ben gets 77.0 cm, 77.1 cm and 77.0 cm.',
            ask: 'What most likely went wrong for Ben?',
            options: ['His tape had a zero error: its end had been cut off at the 2 cm mark', 'He was careless, so his readings have unpredictable errors', 'He measured too few times', 'He read the tape too precisely'], answer: 0,
            hint: 'Ben’s readings agree closely with one another. What kind of error makes every reading wrong by the same amount?',
            wrong: { 1: 'Careless readings would scatter. Ben’s agree to within 0.1 cm.', 2: 'He took three readings, as Ann did. More of the same readings would still be 2 cm too high.', 3: 'Precise readings are good. His problem is that they are all off by the same amount.' },
            why: 'Ben was precise but not accurate: every reading is 2 cm too high. A tape that starts at the 2 cm mark adds 2 cm to everything, a consistent error. Ann’s readings are both accurate and precise.' },
        ],
        takeaways: ['Accuracy is closeness to the true value; precision is closeness of repeated readings to one another.', 'A zero error shifts every reading by the same amount: zero the instrument first, or correct every reading.', 'Read a scale at eye level to avoid parallax error, and take the mean of repeated readings to reduce unpredictable errors.'],
        say: { prompt: 'In your own words: what is the difference between accuracy and precision?', ref: 'Accuracy is how close a measurement is to the true value. Precision is how close repeated measurements are to one another, so readings can be precise but not accurate if every one is off by the same amount.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'volume', title: 'Volume by displacement', mins: 7, ideas: ['lp-displ'],
        goal: 'Find the volume of a regular solid by measuring it, and of an irregular one by displacement.',
        screens: [
          { type: 'number', title: 'A stone has no edges',
            text: 'You cannot measure a stone with a ruler: it has no straight edges.',
            fig: { type: 'cylinder', level: 50, drop: { vol: 13, name: 'the stone' } },
            ask: 'Read the level, lower the stone in, and read it again. What is the volume of the stone?', answer: 13, tol: 0.4, unit: 'cm³',
            hint: 'Read the scale before and after. The stone now fills the space the water was pushed out of.',
            hint2: 'Before, the level is at 50 cm³. Each small division is 2 cm³.',
            why: 'The level rises from 50 cm³ to 63 cm³. The stone pushed aside its own volume of water, so its volume is 63 − 50 = 13 cm³.' },
          { type: 'say', title: 'Displacement',
            fig: { type: 'cylinder', level: 50, drop: { vol: 13, name: 'the stone' }, inside: true, static: true },
            text: [`A solid that sinks pushes aside, or ${term('displaces')}, its own volume of water.`, 'Volume of the solid = final reading − initial reading.', 'It works only if the solid sinks below the surface, and does not dissolve or soak up water.'] },
          { type: 'number', title: 'Straight edges',
            text: 'A block has straight edges, so a ruler is enough.',
            fig: FIG_BLOCK,
            ask: 'What is the volume of the block?', answer: 30, tol: 0.01, unit: 'cm³',
            hint: 'Volume of a cuboid = length × breadth × height.',
            why: '5 cm × 3 cm × 2 cm = 30 cm³. Displacement would give the same answer, as long as the block sinks.' },
          { type: 'choice', title: 'A cork',
            text: 'A cork is dropped into a measuring cylinder of water. The level rises from 40 cm³ to 44 cm³, but the cork’s volume is really 20 cm³.',
            ask: 'Why is the rise so small?',
            options: ['The cork floats, so only the part under the water displaces water', 'Cork soaks up water', 'The cork is light, so it takes up less space in water', 'The reading was taken with the eye above the surface'], answer: 0,
            hint: 'Where is most of the cork once it has been dropped in?',
            wrong: { 1: 'Cork soaks up very little water; that is why it is used to seal bottles.', 2: 'Being light does not change its volume; it changes how much of it sits under the surface.', 3: 'A parallax error moves a reading by a fraction of a division, not by 16 cm³.' },
            why: 'Only the part of the cork below the surface pushes water aside. To measure all of it, push it right under with a thin pin first.' },
          { type: 'number', title: 'Too big for the cylinder',
            text: `Some solids are too big for a measuring cylinder. A ${term('displacement can')} catches the water they push out.`,
            fig: { type: 'eureka', vol: 36, name: 'the stone' },
            ask: 'Lower the stone into the can. What is the volume of the stone?', answer: 36, tol: 0.2, unit: 'cm³',
            hint: 'Read the water collected in the measuring cylinder, at the bottom of its meniscus.',
            hint2: 'Each small division on this cylinder is 1 cm³.',
            why: 'The water that ran out of the spout was pushed out by the stone, so the stone’s volume is the volume of water collected: 36 cm³.' },
          { type: 'choice', title: 'Half full',
            text: 'Before lowering a stone in, Sam fills the displacement can only halfway.',
            ask: 'What happens to his result?',
            options: ['It is too small: no water runs out until the level reaches the spout', 'It is too large: the extra space fills with air', 'It is right: the stone still pushes aside its own volume', 'Nothing runs out, so the stone has no volume'], answer: 0,
            hint: 'Where does the water the stone pushes aside go first, before any of it reaches the spout?',
            wrong: { 1: 'Air does not get collected in the cylinder. Think about the water level inside the can.', 2: 'The stone does push aside its own volume, but only the part of that water above the spout runs out.', 3: 'The stone does have a volume. Its first few cubic centimetres just raise the level towards the spout.' },
            why: 'The stone first raises the water up to the spout, and only the water above the spout runs out. The can must be filled until water runs out of the spout and stops, before the solid goes in.' },
          { type: 'number', title: 'Many at once',
            text: 'One marble raises the level by less than one small division, too little to read well. So Mei lowers 20 identical marbles into the water, and the level rises from 40 cm³ to 64 cm³.',
            ask: 'What is the volume of one marble?', answer: 1.2, tol: 0.01, unit: 'cm³',
            hint: 'Find the volume of all 20 marbles first.',
            why: '20 marbles displace 64 − 40 = 24 cm³, so one has a volume of 24 ÷ 20 = 1.2 cm³. Measuring many and dividing makes a small quantity easier to measure precisely.' },
          { type: 'multi', title: 'Will it work?',
            text: 'Displacement in water works for some solids and not for others.',
            ask: 'For which of these would displacement in water give the whole volume? Choose every one.',
            options: ['A stone', 'A steel key', 'A sugar cube', 'A dry sponge', 'A cork pushed under with a thin pin'], answers: [0, 1, 4],
            hint: 'For each one, ask two questions: does it end up completely under the water, and does it stay as it is in water?',
            why: 'A sugar cube dissolves and a sponge soaks up water, so the level does not rise by their volume. A cork floats, but pushed under with a thin pin it displaces its whole volume.' },
          { type: 'number', title: 'A full bath',
            text: 'A bath is filled to the brim. When Jun lowers himself in until only his head is above the water, 52 litres of water spill over the edge.',
            ask: 'What is the volume of Jun’s body below the neck, in cm³?', answer: 52000, tol: 1, unit: 'cm³',
            hint: '1 litre is 1000 ml, and 1 ml is 1 cm³.',
            why: 'His body displaced the water that spilled: 52 litres = 52 000 ml = 52 000 cm³. The bath is a displacement can the size of a person.' },
        ],
        takeaways: ['A solid that sinks displaces its own volume of water.', 'Its volume is the final reading minus the initial reading, or the water it pushes out of a full displacement can.', 'Measure many identical small things together, then divide.'],
        say: { prompt: 'In your own words: how do you find the volume of a stone?', ref: 'I read the level of water in a measuring cylinder, lower the stone in until it is under the water, and read the level again. The stone displaces its own volume of water, so its volume is the difference between the two readings.' },
      },
    ],

    keyIdeas: [
      { id: 'measure', text: 'Every measurement is a number and a <b>unit</b>. Choose the instrument for the size of what you measure: a measuring tape, metre rule or digital calipers for length, an electronic balance for mass, a measuring cylinder for the volume of a liquid.', say: 'How do you choose the instrument for a measurement?' },
      { id: 'meniscus', text: 'Read a measuring cylinder with your eye level with the bottom of the <b>meniscus</b>, the curved surface of the liquid.', say: 'How should you read a measuring cylinder?' },
      { id: 'accprec', text: '<b>Accuracy</b> is how close a measured value is to the true value. Precision is how close repeated measurements are to one another.', say: 'What is the difference between accuracy and precision?' },
      { id: 'errors', text: 'A <b>zero error</b> is a reading an instrument shows when there should be none, and it shifts every reading by the same amount. A parallax error comes from reading a scale from the side instead of straight on.', say: 'What are a zero error and a parallax error, and how do you avoid each?' },
      { id: 'mean', text: 'Errors can be unpredictable, such as reaction time, or <b>consistent</b>, such as a zero error. The mean of repeated readings reduces unpredictable errors but cannot remove a consistent one.', say: 'Which kind of error does taking a mean reduce, and which does it not?' },
      { id: 'displace', text: 'A solid that sinks <b>displaces</b> its own volume of water: its volume is the final reading minus the initial reading, or the water it pushes out of a full displacement can.', say: 'How do you find the volume of an irregular solid?' },
    ],

    glossary: [
      { term: 'meniscus', def: 'The curved surface of a liquid in a narrow tube. Read water at the bottom of its meniscus.' },
      { term: 'accuracy', def: 'How close a measured value is to the true value.' },
      { term: 'precision', def: 'How close repeated measurements of the same quantity are to one another.' },
      { term: 'zero error', def: 'A reading an instrument shows when there should be no reading, which shifts every reading by the same amount.' },
      { term: 'parallax error', def: 'An error in reading a scale that comes from looking at it from the side instead of straight on.' },
      { term: 'consistent error', def: 'An error that is the same in every reading, such as a zero error. Taking a mean does not remove it.' },
      { term: 'unpredictable error', def: 'An error that changes from one reading to the next, such as a reaction time. Taking the mean of repeated readings reduces it.' },
      { term: 'displacement', def: 'The pushing aside of water by a solid put into it. A solid that sinks displaces its own volume.' },
      { term: 'displacement can', def: 'A can with a spout, filled until water runs out of the spout. A solid lowered in pushes out its own volume of water, which is collected and measured.' },
    ],

    quiz: [
      { lesson: 'measure', type: 'number', text: 'A leaf lies along a ruler from the 1.5 cm mark to the 7.9 cm mark.', ask: 'How long is the leaf?', answer: 6.4, tol: 0.05, unit: 'cm',
        why: 'Its length is the difference between the two readings: 7.9 − 1.5 = 6.4 cm.' },
      { lesson: 'measure', type: 'choice', text: 'You need the diameter of a thin copper wire.', ask: 'Which instrument should you use?', options: ['Digital calipers', 'A metre rule', 'A measuring tape', 'A measuring cylinder'], answer: 0,
        why: 'Digital calipers grip a small object between their jaws and show its size to 0.01 mm. A metre rule only reads to 1 mm, which is thicker than many wires.' },
      { lesson: 'measure', type: 'number', text: 'The water in a measuring cylinder is shown below. Each small division is 2 cm³.', fig: { type: 'cylinder', level: 64, static: true }, ask: 'What volume of water is in the cylinder?', answer: 64, tol: 0.4, unit: 'cm³',
        why: 'The bottom of the meniscus is two divisions above 60, and each division is 2 cm³: 60 + 4 = 64 cm³.' },
      { lesson: 'measure', type: 'choice', text: 'You are reading the volume of water in a measuring cylinder.', ask: 'Where should your eye be?', options: ['Level with the bottom of the meniscus', 'Level with the edge of the meniscus where it meets the glass', 'Above the cylinder, looking down into it', 'Below the liquid surface, looking up'], answer: 0,
        why: 'At eye level with the bottom of the meniscus, the line of sight meets the scale at the true volume. From above or below, the reading is too large or too small.' },
      { lesson: 'errors', type: 'choice', text: 'A strip of card is exactly 20.0 cm long. Four readings of its length are 21.5 cm, 21.4 cm, 21.5 cm and 21.6 cm.', ask: 'These readings are:', options: ['precise but not accurate', 'accurate but not precise', 'both accurate and precise', 'neither accurate nor precise'], answer: 0,
        why: 'They agree with one another to within 0.2 cm, so they are precise, but every one is about 1.5 cm too long, so they are not accurate.' },
      { lesson: 'errors', type: 'number', text: 'A balance reads 0.8 g with nothing on its pan. With a coin on it, it reads 6.5 g.', ask: 'What is the true mass of the coin?', answer: 5.7, tol: 0.05, unit: 'g',
        why: 'The zero error is 0.8 g, and it adds 0.8 g to every reading: 6.5 − 0.8 = 5.7 g.' },
      { lesson: 'errors', type: 'choice', text: 'A student repeats a measurement five times and takes the mean.', ask: 'Which error does taking the mean reduce?', options: ['The unpredictable error of starting and stopping a stopwatch a little early or late', 'The zero error of a balance', 'The error from a ruler with a worn end', 'A thermometer that always reads 2 °C too high'], answer: 0,
        why: 'Reaction times make some readings too early and some too late, and these partly cancel in the mean. The other three are consistent errors: the same every time, so they stay in the mean.' },
      { lesson: 'volume', type: 'number', text: 'The water in a measuring cylinder is at 35 cm³. A stone is lowered in and sinks, and the level rises to 52 cm³.', ask: 'What is the volume of the stone?', answer: 17, tol: 0.01, unit: 'cm³',
        why: 'The stone displaces its own volume of water: 52 − 35 = 17 cm³.' },
      { lesson: 'volume', type: 'choice', text: 'A student wants the volume of a sugar cube.', ask: 'Why will displacement in water not work?', options: ['The sugar dissolves in the water', 'A sugar cube floats', 'It is too small to measure at all', 'It is a regular shape'], answer: 0,
        why: 'Dissolving sugar goes into the water instead of pushing it aside, so the level does not rise by the cube’s volume. Since it is a cube, a ruler works instead.' },
      { lesson: 'volume', type: 'number', text: '25 identical steel balls are lowered into a measuring cylinder of water. The level rises from 30 cm³ to 50 cm³.', ask: 'What is the volume of one ball?', answer: 0.8, tol: 0.01, unit: 'cm³',
        why: 'All 25 balls displace 50 − 30 = 20 cm³, so one ball has a volume of 20 ÷ 25 = 0.8 cm³.' },
    ],

    simulate: [
      { title: 'Reading a measuring cylinder', intro: 'Move your eye up and down, and lower the stone in and out. Watch where the line of sight meets the scale.',
        widget: { type: 'cylinder', level: 46, eye: 'above', drop: { vol: 13, name: 'the stone' } },
        prompts: ['How far above the surface must your eye be for the reading to be one small division too high?', 'Lower the stone in. If you read the scale from too high both before and after, is the volume of the stone still too large?', 'Why is the scale printed on the side of the cylinder nearest to you?'] },
      { title: 'A balance with a zero error', intro: 'This balance reads 1.6 g with nothing on it. Put things on, take them off and zero it.',
        widget: { type: 'ebalance', items: [{ id: 'beaker', name: 'the empty beaker', m: 48.3 }, { id: 'water', name: 'the water', m: 75, needs: 'beaker' }], zero: 1.6 },
        prompts: ['Find the mass of the water alone in two different ways.', 'Press Zero with the beaker and the water on, then take them both off. What does the display show, and why?', 'Why do scientists zero a balance before each use?'] },
      { title: 'Readings that spread', intro: 'Two rulers measure a strip of card that is exactly 20.0 cm long. Ruler A has a worn end.',
        widget: { type: 'readings', truth: 20, unit: 'cm', sets: [{ name: 'Ruler A', vals: [20.3, 20.2, 20.3, 20.3, 20.2] }, { name: 'Ruler B', vals: [19.6, 20.5, 20.1, 19.8, 20] }], range: [19, 21] },
        prompts: ['Which ruler is more precise, and which is more accurate?', 'Work out the mean of each set. Why does taking the mean help ruler B but not ruler A?', 'How could you still measure accurately with ruler A?'] },
    ],
  });
})();
