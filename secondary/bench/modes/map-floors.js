/* =========================================================
   Secondary Studio test bench: map floors
   Runs after map-data.js. Turns every topic into a building:
   floor 1 is Lower Secondary (Sec 1 and 2 Mathematics, or Lower
   Secondary Science), floor 2 is Sec 3 and 4, floor 3 is
   Additional Mathematics. Adds the ground floor ideas, retags
   the existing maths ideas by level, and says which topics open
   from another topic's floor below (`needs`).
   Sources: MOE G2/G3 Lower Secondary Science (2021), MOE G3
   Mathematics (Sec 1 to 4), MOE G3 Additional Mathematics.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const M = window.Bench && window.Bench.MAP; if (!M) return;

  M.floors = {
    maths: [{ n: 1, name: 'Sec 1 and 2' }, { n: 2, name: 'Sec 3 and 4' }, { n: 3, name: 'Additional Mathematics' }],
    physics: [{ n: 1, name: 'Lower Sec Science' }, { n: 2, name: 'Sec 3 and 4 Physics' }],
    chemistry: [{ n: 1, name: 'Lower Sec Science' }, { n: 2, name: 'Sec 3 and 4 Chemistry' }],
    biology: [{ n: 1, name: 'Lower Sec Science' }, { n: 2, name: 'Sec 3 and 4 Biology' }],
    // History and Geography: only the Lower Secondary floor. Upper Secondary Humanities is an elective course whose syllabus has not been read, so no floor above is drawn.
    history: [{ n: 1, name: 'Lower Sec History' }],
    geography: [{ n: 1, name: 'Lower Sec Geography' }],
  };

  /* ---------- 1. Retag existing maths ideas by level (default 2) ---------- */
  const retag = {
    // Sec 1 and 2 (G3 Mathematics, Secondary One and Two)
    'm-ratio': 1, // N2, Sec 1
    'm-prop': 1, // N2.5, Sec 2
    'm-pct': 1, // N3, Sec 1
    'm-avgspd': 1, // N4, Sec 1
    'm-fact': 1, // N5.9 to 5.14, Sec 2
    'm-subj': 1, // N5.10, Sec 2
    'm-sim': 1, // N7.8, Sec 2
    'm-turn': 1, // N6.7, Sec 2
    'm-grad': 1, // N6.5, Sec 1
    'm-sim2': 1, // G2.2 and 2.3, Sec 2
    'm-pyth': 1, // G4.1, Sec 2
    'm-trig': 1, // G4.3, Sec 2
    'm-vol': 1, // G5.3 and 5.6, Sec 1 and 2
    // Additional Mathematics
    'm-surd': 3, // A3
    'm-disc': 3, // A2.1
    'm-exp': 3, // A6
    'm-tfun': 3, // G1
    'm-diff': 3, 'm-rate': 3, 'm-stat': 3, 'm-int': 3, 'm-kin': 3, // C1
  };
  M.ideas.forEach((i) => { i.floor = retag[i.id] || i.floor || 2; });

  /* ---------- 2. Ground floor ideas, added into existing topics ---------- */
  const add = (topic, list) => list.forEach(([id, name, note, src]) => M.ideas.push({ id, topic, name, note, src, floor: 1 }));

  /* Mathematics: Sec 1 and 2 */
  add('m-num', [
    ['lm-prime', 'Prime factorisation', 'Every whole number greater than 1 is a product of primes, such as 60 = 2² × 3 × 5. The prime factors give the HCF and the LCM, and square and cube roots.', 'Maths N1, Sec 1'],
    ['lm-int', 'Negative numbers and integers', 'On the number line numbers increase to the right, so −8 < −3. A +1 and a −1 make a zero pair, worth 0: adding a negative is taking away, and taking away a negative is adding, so 2 − (−3) = 5. Multiplying or dividing two negatives gives a positive: (−3) × (−2) = 6.', 'Maths N1, Sec 1'],
    ['lm-real', 'The real numbers', 'Integers, other rational numbers such as ¾, and irrational numbers such as √2 and π each have a place on the number line; together they make up the real numbers. Compare them with <, >, ≤ and ≥.', 'Maths N1, Sec 1'],
    ['lm-sf', 'Rounding and estimation', 'Round to a stated number of decimal places or significant figures, and estimate an answer first to check that a calculator result is sensible.', 'Maths N1, Sec 1'],
  ]);
  add('m-rat', [
    ['lm-pctof', 'Percentages', 'Per cent means out of a hundred. To express a as a percentage of b, work out a ÷ b × 100%: 18 out of 24 is 75%. Percentages put quantities with different wholes on one scale, and can be more than 100%.', 'Maths N3, Sec 1'],
    ['lm-scale', 'Map scales', 'On a 1 : 50 000 map, 1 cm stands for 50 000 cm, which is 0.5 km. Areas scale by the square of the length scale, so 1 cm² stands for 0.25 km².', 'Maths N2, Sec 2'],
  ]);
  add('m-speed', [
    ['lm-conv', 'Converting units of speed', 'To change km/h to m/s, multiply by 1000 and divide by 3600, so 72 km/h is 20 m/s.', 'Maths N4, Sec 1'],
    ['lm-travel', 'Reading a travel graph', 'On a graph of distance against time made of straight segments, the gradient of each segment is the constant speed for that stage. A horizontal segment means the object is at rest.', 'Maths N6, Sec 1'],
  ]);
  add('m-alg', [
    ['lm-expr', 'Simplifying expressions', 'Letters stand for numbers, and 3(x + y) means 3 × (x + y). Expand the brackets and collect like terms: −2(3x − 5) + 4x simplifies to 10 − 2x.', 'Maths N5, Sec 1'],
    ['lm-nth', 'The nth term', 'The sequence 5, 8, 11, 14, … goes up by 3 each time and starts at 5, so its nth term is 3n + 2.', 'Maths N5, Sec 1'],
    ['lm-lineq', 'Solving linear equations', 'Do the same to both sides, keeping the balance, until the unknown stands alone. A word problem becomes an equation once a letter stands for the unknown.', 'Maths N7, Sec 1'],
    ['lm-ineq', 'Linear inequalities', 'Solve 2x + 3 > 9 as you would an equation to get x > 3, and show it on a number line. Multiplying or dividing both sides by a negative number reverses the inequality sign.', 'Maths N7, Sec 2'],
  ]);
  add('m-quad', [
    ['lm-qfac', 'Solving by factorisation', 'If (x − 2)(x + 5) = 0, then one of the factors must be zero, so x = 2 or x = −5.', 'Maths N7, Sec 2'],
    ['lm-para', 'The shape of a parabola', 'The graph of y = ax² + bx + c opens upwards, with a minimum point, when a is positive, and downwards, with a maximum point, when a is negative.', 'Maths N6, Sec 2'],
  ]);
  add('m-func', [
    ['lm-coord', 'Coordinates', 'A point (x, y) is an ordered pair: x across, then y up. Plotting the pairs from a table shows the relationship between two variables as a graph.', 'Maths N6, Sec 1'],
    ['lm-linf', 'Linear functions', 'In y = ax + b, y changes by the same amount, a, each time x increases by 1, so the graph is a straight line.', 'Maths N6, Sec 1'],
  ]);
  add('m-geo', [
    ['lm-par', 'Angles and parallel lines', 'Where a line crosses two parallel lines, corresponding angles are equal, alternate angles are equal and interior angles add up to 180°.', 'Maths G1, Sec 1'],
    ['lm-poly', 'Angles in polygons', 'The interior angles of an n sided polygon add up to (n − 2) × 180°. The exterior angles of any convex polygon add up to 360°.', 'Maths G1, Sec 1'],
    ['lm-cong', 'Congruence and enlargement', 'Congruent figures have exactly the same shape and size. An enlargement with scale factor k multiplies every length by k and leaves every angle unchanged.', 'Maths G2, Sec 2'],
  ]);
  add('m-trg', [
    ['lm-rtest', 'Testing for a right angle', 'If the sides satisfy a² + b² = c², where c is the longest side, the triangle is right angled; 3, 4 and 5 is one example.', 'Maths G4, Sec 2'],
  ]);
  add('m-mens', [
    ['lm-area', 'Parallelogram and trapezium', 'A parallelogram has area base × perpendicular height. A trapezium has area ½ × (sum of the parallel sides) × height.', 'Maths G5, Sec 1'],
    ['lm-comp', 'Composite figures', 'The area of a composite figure is found by adding simpler shapes or taking away the part that is missing. Its perimeter is the length of its outside edge only.', 'Maths G5, Sec 1'],
    ['lm-units', 'Units of area and volume', 'Since 1 m = 100 cm, 1 m² = 10 000 cm² and 1 m³ = 1 000 000 cm³.', 'Maths G5, Sec 1'],
  ]);
  add('m-data', [
    ['lm-table', 'From data to a table', 'Data are collected by asking, measuring, counting or looking them up, then sorted into groups with no gaps and no overlaps. A frequency table gives the number in each group.', 'Maths S1, Sec 1'],
    ['lm-graphs', 'Bar graphs, pictograms and line graphs', 'A bar graph compares amounts by height, a pictogram counts with pictures and a key, and a line graph shows change over time: its points are measured, and the lines between them are estimates.', 'Maths S1, Sec 1'],
    ['lm-pie', 'Pie charts', 'A pie chart shows how one whole is shared. The angle of a sector is its share of 360°, so 12 out of 40 has an angle of 108°. It shows shares and not amounts.', 'Maths S1, Sec 1'],
    ['lm-charts', 'Choosing a statistical diagram', 'Bar graphs, pictograms, pie charts, line graphs, dot diagrams, histograms and stem and leaf diagrams each suit some kinds of data better than others.', 'Maths S1, Sec 1 and 2'],
    ['lm-mislead', 'Misleading diagrams', 'A vertical axis that does not start at zero, or pictures enlarged in two dimensions, can make a small difference look large.', 'Maths S1, Sec 1'],
    ['lm-centre', 'Mean, median or mode?', 'The mean uses every value but is pulled by extreme values; the median, the middle value, is not. The mode is the most common value.', 'Maths S1, Sec 2'],
    ['lm-chance', 'Probability of an event', 'When the outcomes are equally likely, P(event) = number of favourable outcomes ÷ total number of outcomes. It runs from 0, impossible, to 1, certain.', 'Maths S2, Sec 2'],
  ]);

  /* Physics: Lower Secondary Science */
  add('p-meas', [
    ['lp-meas', 'Measuring length, mass and volume', 'Choose the instrument for the size of what you measure: a measuring tape, metre rule or digital calipers for length, an electronic balance for mass, a measuring cylinder for the volume of a liquid. Read a liquid at the bottom of its meniscus.', 'LSS 1 and 2'],
    ['lp-acc', 'Accuracy and precision', 'Accuracy is how close a measurement is to the true value. Precision is how close repeated measurements of the same quantity are to one another.', 'LSS 1'],
    ['lp-errs', 'Zero error and parallax error', 'A zero error is a reading the instrument shows when there should be none, so every reading is off by the same amount. Parallax error comes from reading a scale at an angle instead of straight on, at eye level.', 'LSS 1'],
    ['lp-displ', 'Volume by displacement', 'A solid that sinks pushes aside its own volume of water. Its volume is the rise in the level in a measuring cylinder, or the water it pushes out of a displacement can.', 'LSS 2'],
    ['lp-dens', 'Density', 'Density is mass per unit volume, ρ = m/V, in g/cm³ or kg/m³. An object sinks if it is denser than the liquid or gas around it, and floats if it is less dense.', 'LSS 2'],
  ]);
  add('p-dyn', [
    ['lp-force', 'Forces and their effects', 'A force can change an object’s state of rest or motion, or change its shape or size. Friction is a contact force; gravitational and magnetic forces act without contact.', 'LSS 9'],
    ['lp-wm', 'Mass and weight', 'Mass is the amount of matter in an object, measured in kilograms, and is the same everywhere. Weight is the gravitational force on it, measured in newtons, so it is smaller on the Moon.', 'LSS 9'],
    ['lp-turn', 'The turning effect of a force', 'A force can make an object turn about a pivot, as when a spanner turns a nut or a lever prises open the lid of a tin. A larger force, or one further from the pivot, turns it more.', 'LSS 9'],
    ['lp-press', 'Pressure in everyday life', 'Pressure = force ÷ area, so the same force on a smaller area gives a larger pressure, which is why a sharp knife cuts. Air and water press too: atmospheric pressure works a drinking straw, and water pressure rises with depth.', 'LSS 9'],
    ['lp-work', 'Work done', 'Work is done when a force moves an object in the direction of the force, and doing work transfers energy. Work and energy are both measured in joules.', 'LSS 9'],
    ['lp-conv', 'Energy is conserved', 'Energy can be converted from one form to another and transferred from one object to another, but it is never created or destroyed.', 'LSS 9'],
  ]);
  add('p-kpm', [
    ['lp-arr', 'Particles in three states', 'In a solid, particles are closely packed in fixed positions and vibrate. In a liquid they are close together but slide past one another; in a gas they are far apart and move quickly and randomly.', 'LSS 7'],
    ['lp-expand', 'Expansion and contraction', 'On heating, particles move faster and further apart, so the substance expands; on cooling it contracts. No particles are added, so the mass stays the same, but the density falls as it expands.', 'LSS 7 and 10'],
  ]);
  add('p-tp', [
    ['lp-3ways', 'Three ways heat travels', 'Heat travels by conduction, mainly through solids; by convection, through liquids and gases; and by radiation, which needs no medium. Poor conductors such as air and plastic are used as insulators.', 'LSS 10'],
    ['lp-surf', 'Surfaces and radiation', 'A dull black surface emits and absorbs radiation faster than a shiny silver one, and a hotter surface emits radiation faster than a cooler one.', 'LSS 10'],
  ]);
  add('p-tpm', [
    ['lp-melt', 'Melting and boiling', 'On heating, the particles of a solid gain energy until they break free of their fixed positions, and it melts. With still more energy, particles throughout the liquid break away from one another to form a gas, and it boils.', 'LSS 7'],
  ]);
  add('p-light', [
    ['lp-ray', 'The ray model of light', 'A ray is a straight line with an arrow that shows the path light takes. A smooth surface reflects parallel rays in one direction; a rough surface scatters them in many directions.', 'LSS 5'],
    ['lp-mirror', 'Images in a plane mirror', 'The image is upright, the same size as the object and laterally inverted. It is as far behind the mirror as the object is in front, and it cannot be formed on a screen.', 'LSS 5'],
    ['lp-disp', 'Dispersion of white light', 'A prism refracts each colour in white light by a slightly different amount, spreading it into a spectrum from red to violet.', 'LSS 5'],
  ]);
  add('p-elec', [
    ['lp-ivr', 'Current, p.d. and resistance', 'Current is measured in amperes with an ammeter, potential difference in volts with a voltmeter, and resistance in ohms. With the same supply, a larger resistance lets a smaller current flow.', 'LSS 13'],
    ['lp-sp0', 'Resistors in series and parallel', 'Adding a resistor in series makes it harder for charge to flow, so the current falls. Adding a resistor in parallel gives the current another path, so the total current rises.', 'LSS 13'],
    ['lp-heat', 'Heating effect and safety', 'A current heats the wires and components it passes through, which is useful in kettles and irons. Damaged insulation, wet hands and overloaded sockets turn the same effect into a risk of shock or fire.', 'LSS 13'],
    ['lp-kwh', 'Power and electricity bills', 'Power is the rate at which an appliance uses energy, measured in watts. Energy in kilowatt hours = power in kilowatts × time in hours, and the bill charges for each kilowatt hour.', 'LSS 13'],
    ['lp-magfx', 'Magnetic effect of a current', 'A current in a coil of wire makes it a magnet that can be switched on and off: an electromagnet, as used in cranes that lift scrap iron.', 'LSS 13'],
  ]);
  add('p-rad', [
    ['lp-nucmass', 'The nucleus holds the mass', 'An atom is tiny: about ten million of them side by side would span one millimetre. Almost all of its mass is in the nucleus at its centre.', 'LSS 8'],
  ]);

  /* Chemistry: Lower Secondary Science */
  add('c-exp', [
    ['lc-elem', 'Elements', 'Elements are the basic building blocks of all matter, living and nonliving. The Periodic Table lists every element and separates the metals from the nonmetals.', 'LSS 3'],
    ['lc-cpd', 'Compounds', 'A compound is two or more elements chemically combined, and it behaves differently from them: sodium, a reactive metal, and chlorine, a poisonous gas, combine to form table salt.', 'LSS 3'],
    ['lc-mix', 'Mixtures', 'A mixture contains two or more substances that are not chemically combined, so each keeps its own properties. A solution, made when a solute dissolves in a solvent, is a mixture, and so is a suspension.', 'LSS 3'],
    ['lc-dissolve', 'Rate of dissolving', 'Stirring, warming the solvent and breaking the solute into smaller pieces all make it dissolve faster. Dissolving is a physical change, but temperature and particle size matter again for the speed of chemical reactions.', 'LSS 3'],
    ['lc-solub', 'Solubility', 'The solubility of a substance is the greatest mass of it that dissolves in 100 g of a solvent at a given temperature; the solution is then saturated. For most solids it rises as the temperature rises, though for salt only a little.', 'LSS 3'],
    ['lc-sep', 'Choosing a separation method', 'Each method uses a property that differs: a magnet pulls out iron, filtration holds back an insoluble solid, evaporation leaves a dissolved solid behind, and paper chromatography separates dyes.', 'LSS 4'],
    ['lc-dist', 'Distillation and clean water', 'Distillation boils a solution and condenses the vapour to collect the pure solvent. Desalination turns seawater into drinking water by distillation or by reverse osmosis, one source of Singapore’s water.', 'LSS 4'],
  ]);
  add('c-part', [
    ['lc-parts', 'The particle model', 'Matter is made of tiny, discrete particles in constant, random motion. It is a model: the particles cannot be seen, but the model explains what we observe.', 'LSS 7'],
    ['lc-diffu', 'How diffusion happens', 'Because particles move randomly, there is a net movement of particles from a region of higher concentration to a region of lower concentration. That is how a smell spreads across a room.', 'LSS 7'],
    ['lc-atom', 'Inside an atom', 'An atom is electrically neutral: a positively charged nucleus of protons and neutrons, with negatively charged electrons moving around it. Each element has its own number of protons.', 'LSS 8'],
    ['lc-mol', 'Molecules', 'A molecule is a group of two or more atoms chemically combined. A water molecule has two hydrogen atoms and one oxygen atom; an oxygen molecule has two oxygen atoms.', 'LSS 8'],
    ['lc-formula', 'Reading a chemical formula', 'A formula shows the types and numbers of atoms: CO₂ has one carbon atom and two oxygen atoms.', 'LSS 8'],
  ]);
  add('c-bond', [
    ['lc-props', 'Physical properties', 'Electrical and thermal conductivity, melting and boiling point, strength, hardness, flexibility and density can be observed or measured. Data on them tell you which material suits a job.', 'LSS 2'],
  ]);
  add('c-chg', [
    ['lc-chg', 'Chemical change', 'A chemical change forms one or more new substances. A word equation names the reactants and the products: magnesium + oxygen → magnesium oxide.', 'LSS 11'],
    ['lc-conserve', 'Conservation of mass', 'In a chemical reaction, atoms are rearranged but never created or destroyed. So the total mass stays the same, as long as no gas escapes.', 'LSS 11'],
    ['lc-ind', 'Indicators', 'Acids turn blue litmus red and alkalis turn red litmus blue. Universal Indicator shows how acidic or alkaline a solution is by its colour, and some plant extracts work as indicators too.', 'LSS 11'],
    ['lc-acids', 'How acids react', 'Acid + alkali → salt + water, which is neutralisation. Acid + metal → salt + hydrogen, and acid + carbonate → salt + water + carbon dioxide.', 'LSS 11'],
    ['lc-oxid', 'Oxidation in everyday life', 'Oxidation is a chemical change in which a substance combines with oxygen. Rusting and cellular respiration are both oxidation reactions.', 'LSS 11'],
    ['lc-plate', 'Electroplating', 'Passing an electric current through a suitable solution can coat an object with a thin layer of metal. It is a chemical change caused by electricity.', 'LSS 11'],
    ['lc-comb', 'Combustion', 'Combustion is burning: a substance reacts with oxygen and gives out heat and light. When natural gas burns, methane + oxygen → carbon dioxide + water.', 'LSS 11'],
    ['lc-decomp', 'Thermal decomposition', 'Heating breaks some compounds down into two or more simpler substances: calcium carbonate → calcium oxide + carbon dioxide.', 'LSS 11'],
  ]);

  /* Biology: Lower Secondary Science */
  add('b-cell', [
    ['lb-parts', 'Cell membrane and cytoplasm', 'The cell membrane controls which substances enter and leave the cell. The cytoplasm is where most of the cell’s chemical reactions take place.', 'LSS 6'],
    ['lb-pva', 'Plant cell or animal cell?', 'A plant cell also has a cell wall for support, chloroplasts that trap light for photosynthesis and a large vacuole of cell sap. An animal cell has no cell wall and no chloroplasts, which is how you tell them apart.', 'LSS 6'],
    ['lb-org', 'Cells, tissues, organs, systems', 'In a multicellular organism, cells are organised into tissues, tissues into organs and organs into systems. Each part does its own job, a division of labour that lets the whole organism work.', 'LSS 6'],
  ]);
  add('b-mg', [
    ['lb-dna', 'The nucleus and DNA', 'The nucleus controls the activities of the cell and contains DNA, the genetic material that is passed down to the next generation.', 'LSS 6'],
  ]);
  add('b-nuth', [
    ['lb-whydig', 'Why food is digested', 'Large food molecules, such as starch, proteins and fats, are broken down into small, soluble ones. Only these can pass through the gut wall into the blood, which carries them to every cell.', 'LSS 14'],
    ['lb-gut', 'The digestive system', 'The mouth, gullet, stomach, small intestine, large intestine, rectum and anus work together to break food down into substances small enough to be absorbed. These end products are used for respiration, growth and the repair of tissues.', 'LSS 14'],
    ['lb-enz', 'Digestive enzymes', 'Enzymes speed up digestion. Carbohydrases break down carbohydrates, proteases break down proteins and lipases break down fats.', 'LSS 14'],
    ['lb-gutbac', 'Bacteria in the gut', 'Bacteria living in the large intestine help to digest some food. Harmful bacteria in food or water can cause infections, such as food poisoning.', 'LSS 14'],
    ['lb-diab', 'Food choices and diabetes', 'In diabetes the body cannot keep the sugar in its blood at a healthy level. Sensible food choices and an active life lower the risk of the most common kind.', 'LSS 14'],
  ]);
  add('b-trs', [
    ['lb-need', 'Why we need a transport system', 'In a large multicellular organism most cells are far from the surface, so diffusion alone would be too slow to supply them. A transport system carries substances to every cell.', 'LSS 15'],
    ['lb-vessels', 'Arteries, veins, capillaries', 'Arteries carry blood away from the heart, veins carry it back to the heart, and capillaries are where substances pass between the blood and the body’s cells.', 'LSS 15'],
    ['lb-difftr', 'Diffusion in living things', 'Digested food and oxygen diffuse from the blood into the body’s cells. In a leaf, carbon dioxide and oxygen diffuse into and out of the cells.', 'LSS 15'],
    ['lb-osmroot', 'Osmosis at the roots', 'Water enters the root hair cells from the soil by osmosis, then travels on to the rest of the plant.', 'LSS 15'],
    ['lb-xyl', 'Evidence for the xylem', 'A cut stem stood in coloured water shows the dye in its xylem, so the xylem carries water and mineral salts up from the roots. The phloem carries food from the leaves to other parts of the plant.', 'LSS 15'],
    ['lb-trsill', 'When transport goes wrong', 'When one part of a transport system fails, parts far from it suffer: a blocked xylem wilts the leaves, a ringed trunk starves the roots, a blocked artery starves the muscle beyond it. Drug abuse harms the heart and blood vessels, and heart transplants raise questions of consent and fair allocation.', 'LSS 15'],
  ]);
  add('b-resp', [
    ['lb-cellresp', 'Cellular respiration', 'Cells release the energy stored in digested food by respiration. It is a chemical change that usually uses oxygen and gives out carbon dioxide and water.', 'LSS 11 and 14'],
  ]);
  add('b-plant', [
    ['lb-ps0', 'Plants make their own food', 'Green plants use light energy to make food from carbon dioxide and water, giving out oxygen. It is a chemical change that needs light.', 'LSS 11 and 12'],
  ]);
  add('b-eco', [
    ['lb-ecosys', 'Ecosystems', 'An ecosystem is a community of organisms interacting with its physical environment: air, water, light, temperature, minerals and pH. A change in any one part affects the rest, which is why conservation matters.', 'LSS 12'],
    ['lb-adapt', 'Adaptations and survival', 'Structural and behavioural adaptations help an organism survive in its environment. When conditions change, organisms without suitable traits may not survive.', 'LSS 12'],
    ['lb-rel', 'Relationships in a community', 'Predators eat their prey. In mutualism both partners benefit; in parasitism the parasite benefits and its host is harmed.', 'LSS 12'],
    ['lb-flow', 'Energy flow in food webs', 'Energy enters a food chain when plants photosynthesise, passes along as one organism eats another, and is released in every organism by respiration.', 'LSS 12'],
    ['lb-decomp', 'Decomposers', 'Decomposers such as bacteria and fungi break down dead organisms and waste, returning nutrients to the environment for plants to use again.', 'LSS 12'],
  ]);
  add('b-repro', [
    ['lb-repsys', 'The reproductive systems', 'The testes make sperm, which the sperm ducts carry to the urethra; the ovaries release eggs, which the oviducts carry towards the uterus, where a baby develops. Each part has its own job in reproduction.', 'LSS 16'],
    ['lb-fert', 'Fertilisation', 'A sperm from the testes and an egg released by an ovary meet in the oviduct, where their nuclei fuse to form a fertilised egg. It develops into a new individual in the uterus.', 'LSS 16'],
    ['lb-mens', 'The menstrual cycle', 'About once a month an ovary releases an egg and the lining of the uterus thickens. If the egg is not fertilised, the lining breaks down and leaves the body during menstruation.', 'LSS 16'],
    ['lb-puberty', 'Puberty and hormones', 'During puberty, hormones act on other systems of the body and bring physical changes, such as a growth spurt, a deeper voice in boys and the start of menstruation in girls.', 'LSS 16'],
    ['lb-hered', 'Heredity', 'Sexual reproduction passes genetic material from parents to offspring. Each child receives a unique combination from the mother, through the egg, and the father, through the sperm, so siblings differ.', 'LSS 16'],
    ['lb-birthctl', 'Birth control', 'Temporary methods, such as a condom or the contraceptive pill, and permanent ones, cutting and tying the sperm ducts or the oviducts, prevent conception: no egg is released, or a sperm and an egg cannot meet.', 'LSS 16'],
    ['lb-foetus', 'Substances and the foetus', 'A foetus gets its food and oxygen from its mother’s blood, so substances she takes, such as the chemicals in cigarette smoke, alcohol and drugs, can reach it and harm it.', 'LSS 16'],
    ['lb-pop', 'A growing population', 'The world’s population passed 8 billion in 2022, each billion since 1960 taking only about 12 to 14 years. More people need more food, water, energy and land.', 'LSS 16'],
    ['lb-sti', 'Bacteria, viruses, antibiotics', 'Some sexually transmitted infections, such as syphilis and gonorrhoea, are caused by bacteria and can be cured with antibiotics. Infections caused by viruses, such as HIV, which leads to AIDS, cannot be cured by antibiotics.', 'LSS 16'],
  ]);

  /* History: 2021 Lower Secondary History (G2/G3). One idea for each part of each unit's key knowledge. */
  add('h-temasek', [
    ['lh-chron', 'Chronology', 'Chronology is the listing of dates and events in the order that they occurred. The 1300s are the fourteenth century, and a cause must come before its effect.', 'History, Unit 1'],
    ['lh-evid', 'Sources and evidence', 'A source becomes evidence when it is used to support a claim about the past. Question each source for its origin, its nature, its purpose and its content, and check it against other sources.', 'History, Unit 1'],
    ['lh-trade', 'Trading networks', 'Before 1819, ships from China, India and the Southeast Asian region traded through the Strait of Melaka, sailing with the monsoon winds. Temasek was a port of call in this network.', 'History, Unit 1'],
    ['lh-rise', 'Why Temasek rose', 'Temasek rose in the 1300s for two kinds of reason: its geographical advantages (a sheltered harbour where the monsoon routes met, fresh water, a hill to see from) and an external circumstance, the fall of Srivijaya.', 'History, Unit 1'],
    ['lh-decline', 'Decline and Melaka', 'From the 1400s trade moved to Melaka, which stayed important under the Portuguese (from 1511) and the Dutch (from 1641), while Singapore came under the Johor Sultanate.', 'History, Unit 1'],
    ['lh-1819', 'A British trading post', 'Rivalry with the Dutch led the British to set up a trading post in Singapore in 1819, by a treaty with Hussein, whom the British recognised as Sultan of Johor, and the Temenggong; Raffles, Farquhar and Crawfurd each shaped its first years.', 'History, Unit 1'],
  ]);
  add('h-port', [
    ['lh-colony', 'From settlement to Crown Colony', 'Singapore began as a settlement of the East India Company and became a Crown Colony, ruled from London, in 1867. British rule brought law and order and a free port.', 'History, Unit 2'],
    ['lh-migrant', 'Migrants and communities', 'Migrants came to Singapore for work and trade, pushed by hardship at home; each community shaped its economy and society.', 'History, Unit 2'],
    ['lh-tradegrow', 'Trade and industry grow', 'The opening of the Suez Canal in 1869, the rubber and tin industries and the Great Depression each changed Singapore’s trade.', 'History, Unit 2'],
    ['lh-fall', 'The Fall of Singapore', 'Singapore’s strategic importance made it a target in the Second World War; it fell to Japan on 15 February 1942, and the military strategies of both sides explain why.', 'History, Unit 2'],
  ]);
  add('h-indep', [
    ['lh-occup', 'The Japanese Occupation', 'People’s experiences of the Occupation, 1942 to 1945: repression and resistance, economic hardship and resilience.', 'History, Unit 3'],
    ['lh-selfgov', 'Towards self government', 'After the war, the decline of colonial powers, the rivalry of the USA and the USSR, strikes and riots, and the elections of 1955 and 1959 moved Singapore towards self government.', 'History, Unit 3'],
    ['lh-merger', 'Merger and separation', 'Singapore joined Malaysia in 1963 and separated from it in 1965; each step had reasons for it and opposition to it.', 'History, Unit 3'],
  ]);
  add('h-nation', [
    ['lh-defence', 'Safeguarding sovereignty', 'Konfrontasi and the British military withdrawal threatened Singapore’s security; National Service began in 1967, and Singapore joined the UN and ASEAN.', 'History, Unit 4'],
    ['lh-lives', 'Transforming people’s lives', 'Unemployment and poor housing made Singapore’s survival uncertain; export oriented industrialisation, public housing and education met people’s needs and built a sense of belonging.', 'History, Unit 4'],
  ]);

  /* Geography: 2021 Lower Secondary Geography (G2/G3). */
  add('g-intro', [
    ['lg-what', 'What geography studies', 'Geography studies the world and the relationships between people and environments: the physical environment (atmosphere, biosphere, hydrosphere and lithosphere) and the built environment (such as housing and transport).', 'Geography, Introduction'],
    ['lg-concepts', 'Space, place, environment and scale', 'Four concepts are a geographer’s way of thinking: space (where things are, and their pattern), place (what makes a location distinct), environment, and scale (map, time and geographic scale).', 'Geography, Introduction'],
    ['lg-inquiry', 'Geographical inquiry', 'Pose a geographical question about a phenomenon, gather data in the field and from sources, analyse it, and reach a conclusion that is checked against the evidence.', 'Geography, Introduction'],
    ['lg-map', 'Reading maps', 'Find places on a map by grid reference (eastings first, then northings), by latitude and longitude, and by compass direction; measure straight line distance with the scale.', 'Geography, data skills'],
  ]);
  add('g-water', [
    ['lg-resource', 'Natural resources', 'A natural resource is any physical material people value for meeting their needs. It may be renewable or nonrenewable, and how people view it, nature centred or human centred, shapes how it is used.', 'Geography, Thematic Question 1'],
    ['lg-cycle', 'The hydrological cycle', 'Water moves between its stores (oceans, ice, rivers, lakes, groundwater and soil) by evaporation, transpiration, condensation, precipitation, infiltration, percolation, surface runoff and groundwater flow.', 'Geography, Topic 1.1'],
    ['lg-budget', 'The water budget', 'A catchment’s water budget compares what comes in as precipitation with what leaves; a long surplus can bring floods, a long deficit droughts.', 'Geography, Topic 1.1'],
    ['lg-riveco', 'River ecosystems', 'Water supports a river ecosystem: it carries dissolved oxygen and minerals, trees on its banks shade and feed it, and floods leave fertile silt on the floodplain and shallows where fish breed.', 'Geography, Topic 1.1'],
    ['lg-wuse', 'How people use water', 'People use water in four main ways: domestic (washing, cooking), recreational (water sports, fishing), agricultural (wet rice, livestock) and industrial (hydropower, cleaning in wafer fabrication).', 'Geography, Topic 1.1'],
    ['lg-wpoll', 'Water pollution', 'Human actions pollute water: sewage, waste from industry, fertiliser from farms and runoff from streets. Decomposers breaking the waste down use up the dissolved oxygen, which threatens river ecosystems, and less of the water is fit to use.', 'Geography, Topic 1.1'],
    ['lg-wman', 'Managing water', 'Water is managed by laws against pollution to improve its quality, conservation to use less, technologies such as desalination, and imports agreed with other countries.', 'Geography, Topic 1.1'],
  ]);
  add('g-forest', [
    ['lg-chars', 'What the two forests are like', 'Tropical rainforests and mangroves are evergreen, with many plant species; a rainforest grows in layers (undergrowth, canopy, emergent), and a mangrove changes from the sea to the land in zones.', 'Geography, Topic 1.2'],
    ['lg-tropic', 'Where rainforests and mangroves grow', 'Tropical rainforests grow between the Tropics of Cancer and Capricorn, where the rainfall and mean temperature are high all year, as a climograph shows; mangroves grow on sheltered tropical coasts and river mouths.', 'Geography, Topic 1.2'],
    ['lg-adapt', 'How their plants are adapted', 'Rainforest trees have drip tip leaves and buttress roots; mangroves have roots that take in air above the mud and leaves that secrete salt.', 'Geography, Topic 1.2'],
    ['lg-forfn', 'What forests do', 'Rainforests and mangroves are habitats, store carbon, give out oxygen and protect the soil and coast from erosion.', 'Geography, Topic 1.2'],
    ['lg-foruse', 'How people use forests', 'People use rainforests and mangroves as places to live (longhouses, stilt houses), for raw materials (wood, minerals), for recreation (trekking, camping) and for food (hunting and gathering, aquaculture).', 'Geography, Topic 1.2'],
    ['lg-defor', 'Deforestation', 'Clearing forests for timber, farms and towns leaves soil bare, takes away habitats and adds to the enhanced greenhouse effect: burnt or rotting trees give off carbon dioxide, and fewer are left to take it in.', 'Geography, Topic 1.2'],
    ['lg-forman', 'Managing forests', 'Forests are managed by protecting areas (national parks, biosphere reserves), regulating forestry (controlled logging), rehabilitating land (reforestation) and public education, each judged in the short term and the long term.', 'Geography, Topic 1.2'],
  ]);
  add('g-housing', [
    ['lg-city', 'Cities', 'Cities draw people from the countryside by pull factors (jobs, services) and push factors at home; they bring opportunities and challenges.', 'Geography, Thematic Question 2'],
    ['lg-house', 'Housing', 'Housing may be formal or informal; land use planning, land prices and finance decide where and how homes are built, and plans can make housing inclusive and sustainable.', 'Geography, Topic 2.1'],
  ]);
  add('g-transport', [
    ['lg-net', 'Transport networks', 'A transport network is made of nodes, routes and modes; good intermodal connections make places more accessible.', 'Geography, Topic 2.2'],
    ['lg-tissue', 'Transport and its problems', 'More vehicles bring congestion and a larger carbon footprint; integrated land use and transport planning and more mobility options reduce them.', 'Geography, Topic 2.2'],
  ]);

  /* ---------- 3. Topics with no idea of their own on a floor: which topics' floor below opens them ---------- */
  const needs = {
    'm-vec': ['m-trg', 'm-func'], // Pythagoras gives the magnitude; coordinates give the components
    'm-calc': ['m-speed', 'm-quad'], // floor 2: rates and turning points; floor 3: tangents to curves and completing the square
    'p-kin': ['m-speed'], // speed and travel graphs in Sec 1 maths
    'p-wave': ['p-light'],
    'p-ems': ['p-light'], // the visible spectrum from dispersion
    'p-stat': ['c-part'], // charges in the atom
    'p-mom': ['p-dyn'], // the turning effect of a force, at Lower Secondary in Forces
    'p-pres': ['p-dyn'], // pressure in everyday life, at Lower Secondary in Forces
    'p-en': ['p-dyn'], // work done and the conservation of energy, at Lower Secondary in Forces
    'p-cur': ['p-elec'], // current, p.d. and resistance, at Lower Secondary in Electrical systems
    'p-dc': ['p-elec'], // resistors in series and parallel
    'p-prac': ['p-elec'], // the heating effect, safety and the electricity bill
    'p-em': ['p-elec'], // the magnetic effect of a current
    'p-mag': ['p-dyn', 'p-em'], // magnetic force acts without contact; electromagnets
    'p-emi': ['p-em', 'p-en'], // magnetic effect of a current; energy conversion
    'c-calc': ['c-chg'], // atoms rearranged and mass conserved
    'c-acid': ['c-chg'], // indicators and how acids react
    'c-redox': ['c-chg'], // oxidation and electroplating
    'c-en': ['c-chg'], // combustion and thermal decomposition
    'c-qa': ['c-chg'], // indicators and gas forming reactions are the first tests
    'c-org': ['c-chg', 'c-bond'], // combustion of fuels; molecules
    'c-air': ['c-chg'], // products of combustion
    'b-exc': ['b-th', 'b-move'], // blood vessels and diffusion
    'b-th': ['b-trs'], // blood vessels and the need for transport, at Lower Secondary in Transport systems
    'b-move': ['b-trs', 'c-part'], // diffusion and osmosis in living things; diffusion in the particle model
    'b-plant': ['b-trs'], // the xylem and phloem, and osmosis at the roots, at Lower Secondary in Transport systems
    'b-mol': ['b-nuth'], // classes of digestive enzyme, at Lower Secondary in the digestive system
    'b-coord': ['b-repro'], // puberty and hormones, at Lower Secondary in Reproduction
    'b-inf': ['b-repro'], // sexually transmitted infections, bacteria and viruses
    'b-inh': ['b-repro'], // heredity: a unique combination from each parent
  };
  M.topics.forEach((t) => { if (needs[t.id]) t.needs = needs[t.id]; });

  /* ---------- 4. Bridges between ground floor ideas in different subjects ---------- */
  const X = (a, b, why, q) => M.bridges.push({ a, b, why, q });
  X('lp-dens', 'm-prop', 'For one material, mass is directly proportional to volume, and the density is the constant of proportionality.', 'A 10 cm³ block of a metal has a mass of 79 g. What is the mass of a 30 cm³ block of the same metal, and why?');
  X('lp-press', 'm-prop', 'For a fixed force, pressure is inversely proportional to area: halve the area and the pressure doubles.', 'Why does a sharp knife cut better than a blunt one pushed just as hard?');
  X('lm-sf', 'lp-acc', 'The number of significant figures you quote should match how precisely you measured.', 'A metre rule reads to the nearest 0.1 cm. Why is it wrong to give a length as 12.3456 cm?');
  X('lp-mirror', 'lm-cong', 'A plane mirror image is congruent to the object: the same shape and size, but reflected.', 'Your reflection is the same size and shape as you. In what way is it still not identical to you?');
  X('lb-difftr', 'lc-diffu', 'Oxygen passing from the blood into a cell spreads by the same net movement of particles as a smell crossing a room.', 'Why does oxygen move from the blood into a working muscle cell, and not the other way?');
  X('lb-ps0', 'lc-chg', 'Photosynthesis is a chemical change driven by light: carbon dioxide and water become new substances, food and oxygen.', 'What makes photosynthesis a chemical change and not a physical one?');
  X('lb-cellresp', 'lc-oxid', 'Cellular respiration and rusting are both oxidation: a substance combines with oxygen in a chemical change.', 'Respiration and rusting both use oxygen. What does respiration release that makes it useful to a cell?');
  X('lc-plate', 'lp-magfx', 'Electroplating and the electromagnet use two of the three effects of an electric current, the chemical and the magnetic; the third is heating.', 'Name the three effects of an electric current and one everyday use of each.');
  X('lb-flow', 'lp-conv', 'Energy in a food chain is transferred and converted from one organism to the next, never created or destroyed.', 'Where does the energy in a food chain come from in the first place, and where does it end up?');
  X('lb-whydig', 'lc-diffu', 'Digested food passes from the gut into the blood by the same net movement of particles as a smell crossing a room, from where there is more of it to where there is less.', 'After a meal there is more sugar in the small intestine than in the blood beside it. Which way does the sugar move, and why?');
  X('lb-enz', 'lc-chg', 'Chemical digestion is a chemical change: an enzyme breaks starch into sugar, a new substance, while chewing only makes smaller pieces of the same starch.', 'Chewing bread and saliva acting on it both happen in the mouth. Which is a chemical change, and how can you tell?');
  X('lb-gut', 'lc-dissolve', 'Chewing gives food a larger surface for the digestive juices, as crushing sugar gives it a larger surface to dissolve from.', 'Why does a crushed sugar cube dissolve faster than a whole one, and what does chewing do for digestion that is like it?');
  X('lb-need', 'm-vol', 'A bigger body has less surface for each cm³ inside it, as a bigger cube has less surface area for each cm³ of volume, so most of its cells are far from the surface and need a transport system.', 'Why can a single cell get all its oxygen by diffusion, while an elephant cannot?');
  X('lp-3ways', 'm-vol', 'Heat leaves a solid through its surface. Fins add a lot of surface area and very little volume, so a block with fins passes heat to the air faster.', 'Why does the metal block on a computer chip have thin fins, rather than being one thick lump?');
  X('lb-osmroot', 'lc-diffu', 'Osmosis at the roots is a net movement of water particles into the root hair cells from the dilute water in the soil, through the cell membrane, as diffusion is a net movement from where particles are more concentrated.', 'Why does a pot plant wilt if it is watered with very salty water?');
  X('lp-expand', 'lc-conserve', 'Mass is conserved when a substance expands and when it reacts, because no particles or atoms are created or destroyed.', 'A sealed flask is heated until its contents expand, then until they react. Does the mass change at either stage?');

  X('lm-units', 'lp-dens', 'A density of 1 g/cm³ is also 1000 kg/m³. A cubic metre holds a million cubic centimetres, and a million grams is 1000 kg.', 'Water has a density of 1 g/cm³. What is the mass, in kg, of the water in a tank that is a cube with edges of 1 m?');
  X('lm-comp', 'lb-gut', 'A notch cut into the side of a shape gives it a longer edge, though its area is smaller. Folds in the wall of the small intestine do the same for its surface, so more digested food is absorbed in the same length.', 'A notch 3 cm deep is cut into the middle of one side of a rectangle. By how much does the perimeter grow, and what does a fold do for the small intestine that is like it?');

  // History and Geography meet the sciences and Mathematics
  X('lh-chron', 'lm-int', 'A timeline is a number line for years: the years between two dates is the later minus the earlier, as the distance between two points on a number line.', 'Temasek is dated to 1299 and the British trading post to 1819. How many years apart are they, and how does a number line show it?');
  X('lg-cycle', 'lp-melt', 'Evaporation and condensation in the hydrological cycle are the changes of state of Lower Secondary Science: liquid water to water vapour, and back.', 'Why does the Sun, and not the Moon, drive the hydrological cycle?');
  X('lg-budget', 'lm-int', 'A net change in storage is an integer: positive for a surplus, negative for a deficit, and a run of months adds up as integers do.', 'A catchment gains 40 mm of storage in one month and loses 65 mm the next. What is its net change over the two months?');
  X('lg-riveco', 'lb-ecosys', 'A river is an ecosystem: its community of algae, plants, larvae, fish and birds interacts with the water, its dissolved oxygen and minerals, its light and its temperature.', 'In a long dry spell, which physical factors of a river change, and how does each affect the fish?');
  X('lg-wuse', 'lp-conv', 'Hydropower converts the energy of falling water into electrical energy; the water flows on, and no energy is created or destroyed.', 'Why does a lake that has fallen low behind its dam make less electricity from the same flow of water?');
  X('lg-wpoll', 'lb-decomp', 'Below a sewage pipe, decomposers such as bacteria break down the waste and use up the oxygen dissolved in the river as they respire, so the fish below it die or leave.', 'Why does a river recover its oxygen some kilometres below a sewage pipe, if no more sewage enters it?');
  X('lg-wman', 'lm-pctof', 'Singapore’s water use per person fell from 165 to 155 litres a day between 2003 and 2009, a fall of 10 ÷ 165 × 100, about 6.1%: a percentage change measures how well conservation works.', 'Why is the fall given as a percentage of 165, the use before, and not of 155?');
  X('lg-wman', 'lc-dist', 'Desalination makes fresh water from seawater, by distillation or reverse osmosis, the separation techniques of Lower Secondary Science.', 'Why does distillation leave the salt behind when seawater is turned into fresh water?');
  X('lg-adapt', 'lb-adapt', 'A mangrove’s roots and salt secreting leaves are structural adaptations, the same idea as a cactus’s spines.', 'Why would a rainforest tree with no special roots struggle to survive on a mangrove shore?');
  X('lg-forfn', 'lb-ps0', 'A forest stores carbon because its plants take in carbon dioxide to make food by photosynthesis.', 'Where does the carbon stored in a rainforest tree come from?');
  X('lg-forfn', 'lb-decomp', 'Most decomposers need oxygen to respire, so dead leaves rot very slowly in airless mangrove mud, and their carbon stays there.', 'Why do dead leaves vanish within months on a rainforest floor, and last for years in mangrove mud?');
  X('lg-defor', 'lc-comb', 'Burning a forest is combustion: the carbon in the wood joins with oxygen from the air and becomes carbon dioxide, a greenhouse gas.', 'When a tree is burnt, where does the carbon in its wood go, and what does it join with?');
  X('lg-defor', 'lp-3ways', 'Heat from the ground leaves the Earth by radiation, which needs no medium. Greenhouse gases take in some of that radiation and send part of it back.', 'Why can the Earth lose heat to space by radiation, but not by conduction or convection?');
  X('lg-forman', 'lb-ecosys', 'A forest reserve protects a whole ecosystem: the community and the shade, damp air and soil that it depends on, not one kind of animal alone.', 'Why does saving one kind of bird usually mean saving a whole forest?');
  X('lm-graphs', 'lg-tropic', 'A climograph is two graphs in one: bars for the rain that falls in each month, and a line for the temperature, which is always there and always changing.', 'On a climograph, why is the rain drawn as bars and the temperature as a line?');
  X('lm-pie', 'lm-pctof', 'A percentage is a share of 100 and a sector is a share of 360°, so 25% of the whole has an angle of 90°. Each per cent is 3.6° of the circle.', 'Why can three percentages that add up to 130% not be drawn as one pie chart?');
  X('lm-mislead', 'lm-units', 'A picture drawn twice as tall and twice as wide covers four times the area, for the same reason that 1 m² is 100 × 100 cm² and not 100 cm².', 'How much taller should a picture be drawn if it must cover twice the area?');
  X('lg-map', 'lm-coord', 'A grid reference gives the easting before the northing, as a coordinate gives x before y.', 'Why must a grid reference give the easting before the northing?');
  X('lh-rise', 'lg-concepts', 'Why Temasek rose is a question about place: what made that location distinct (its harbour, its water, its position where the monsoon routes met).', 'What made the site of Temasek a good place for a port, and which of those reasons is still true of Singapore today?');

  M.floorSource = 'Ground floors follow the MOE G2/G3 Lower Secondary Science syllabuses (2021) and the Sec 1 and 2 content of the MOE G3 Mathematics syllabus; floor 3 follows the MOE G3 Additional Mathematics syllabus.';
})();
