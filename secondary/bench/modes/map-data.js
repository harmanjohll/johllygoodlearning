/* =========================================================
   Secondary Studio test bench: map data (first draft)
   Subjects, topics, ideas, cross subject bridges and everyday
   observations. Topic lists follow the current G3 syllabuses as
   far as verified; anything unverified is marked in `draft`.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const topics = [], ideas = [];
  let cur = null;
  const T = (id, subject, name, full, note) => { cur = id; topics.push({ id, subject, name, full: full || name, note: note || '' }); };
  const I = (id, name, note) => { ideas.push({ id, topic: cur, name, note }); };

  /* ---------------- Mathematics: E Maths and Additional Mathematics ---------------- */
  T('m-num', 'maths', 'Number and indices', 'Numbers, indices and surds', 'Mathematics N1 and Additional Mathematics A3.');
  I('m-ind', 'Laws of indices', 'Multiplying powers of the same base adds the indices; dividing subtracts them; a power of a power multiplies them.');
  I('m-std', 'Standard form', 'Writing very large or very small numbers as A × 10ⁿ, where 1 ≤ A < 10.');
  I('m-surd', 'Surds', 'Exact irrational roots such as √2, simplified and rationalised rather than rounded. Additional Mathematics.');
  T('m-rat', 'maths', 'Ratio and proportion', 'Ratio, proportion and percentage', 'Mathematics N2 and N3.');
  I('m-ratio', 'Ratio', 'Comparing quantities by division; equivalent ratios scale every part by the same factor.');
  I('m-prop', 'Direct and inverse proportion', 'y = kx when y doubles as x doubles; y = k/x when y halves as x doubles.');
  I('m-pct', 'Percentage change', 'The change divided by the original value, multiplied by 100; reverse percentages work back to the original.');
  T('m-speed', 'maths', 'Rate and speed', 'Rate and speed', 'Mathematics N4, with gradients from N6.');
  I('m-avgspd', 'Average speed and rates', 'Total distance over total time, and rates with their units converted correctly.');
  I('m-dt', 'Graphs of distance against time', 'The gradient at any point is the speed at that moment; on a curve, draw a tangent to find it.');
  T('m-alg', 'maths', 'Algebra', 'Expressions, equations and polynomials', 'Mathematics N5 and N7; Additional Mathematics A4.');
  I('m-fact', 'Expansion and factorisation', 'Turning products into sums and back again; the key to solving and simplifying.');
  I('m-sim', 'Simultaneous equations', 'Two equations in two unknowns; the solution is where their graphs cross.');
  I('m-subj', 'Changing the subject', 'Rearranging a formula so that the quantity you want stands alone.');
  T('m-quad', 'maths', 'Quadratics', 'Quadratic functions, equations and inequalities', 'Mathematics N7; Additional Mathematics A1 and A2.');
  I('m-cts', 'Completing the square', 'Rewriting x² + bx + c as (x + p)² + q, which shows the turning point at once.');
  I('m-disc', 'The discriminant', 'b² − 4ac decides whether a quadratic equation has two, one or no real roots.');
  I('m-turn', 'Turning point of a parabola', 'The minimum or maximum point of a quadratic graph, on its line of symmetry.');
  T('m-func', 'maths', 'Functions and graphs', 'Functions, graphs and coordinate geometry', 'Mathematics N6 and G6; Additional Mathematics A6 and G2.');
  I('m-line', 'Straight line graphs', 'y = mx + c: m is the gradient and c is where the line crosses the y axis.');
  I('m-grad', 'Gradient as a rate of change', 'Rise over run: how fast one quantity changes as another increases.');
  I('m-exp', 'Exponential and logarithmic functions', 'Growth or decay by a constant factor in equal steps; logarithms undo it. Additional Mathematics.');
  T('m-geo', 'maths', 'Geometry', 'Angles, congruence, similarity and circles', 'Mathematics G1, G2 and G3; Additional Mathematics G3.');
  I('m-sim2', 'Similar triangles', 'Equal angles, sides in the same ratio; the basis of scale drawings and ray diagrams.');
  I('m-cprop', 'Circle properties', 'Angles in a semicircle, tangents and chords: rules that follow from equal radii.');
  T('m-trg', 'maths', 'Trigonometry', "Pythagoras' theorem and trigonometry", 'Mathematics G4; Additional Mathematics G1.');
  I('m-pyth', "Pythagoras' theorem", 'In a right angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides.');
  I('m-trig', 'Sine, cosine and tangent', 'Ratios of the sides of a right angled triangle, fixed by its angles.');
  I('m-sinr', 'Sine and cosine rules', 'Trigonometry for triangles that have no right angle.');
  I('m-tfun', 'Trigonometric graphs', 'Sine and cosine as functions with an amplitude and a period. Additional Mathematics.');
  T('m-mens', 'maths', 'Mensuration', 'Mensuration', 'Mathematics G5.');
  I('m-rad', 'Arc length and radians', 's = rθ with θ in radians; one radian cuts off an arc equal to the radius.');
  I('m-vol', 'Area and volume', 'Surface area and volume of prisms, cylinders, pyramids, cones and spheres.');
  T('m-vec', 'maths', 'Vectors', 'Vectors in two dimensions', 'Mathematics G7.');
  I('m-vsc', 'Vectors and scalars', 'A vector has size and direction; a scalar has size only.');
  I('m-vres', 'Adding vectors', 'Vectors add tip to tail; the resultant joins the start to the end.');
  I('m-vmag', 'Magnitude of a vector', 'The length of a vector, found with Pythagoras’ theorem.');
  T('m-calc', 'maths', 'Calculus', 'Differentiation and integration', 'Additional Mathematics C1.');
  I('m-diff', 'Differentiation', 'The gradient of a curve at any point, found as a function.');
  I('m-rate', 'Rates of change', 'How fast one quantity changes with another, read from the derivative.');
  I('m-stat', 'Stationary points', 'Where the gradient is zero: maxima and minima, and how to tell them apart.');
  I('m-int', 'Integration and area', 'The reverse of differentiation, and the area under a curve.');
  I('m-kin', 'Kinematics with calculus', 'Velocity is the rate of change of displacement; integrating velocity gives the distance, the area under the graph.');
  T('m-data', 'maths', 'Data and probability', 'Statistics and probability', 'Mathematics S1 and S2.');
  I('m-avg', 'Averages and spread', 'Mean, median and mode for the centre; range, interquartile range and standard deviation for the spread.');
  I('m-cf', 'Cumulative frequency', 'Reading medians and quartiles from a running total, and showing them as a box plot.');
  I('m-prob', 'Probability of combined events', 'Multiply along the branches of a tree diagram; add across the outcomes you want.');

  /* ---------------- Physics ---------------- */
  T('p-meas', 'physics', 'Measurement');
  I('p-si', 'Quantities and SI units', 'Every quantity is a number and a unit; base units include the metre, kilogram, second and ampere.');
  I('p-err', 'Precision and repeat readings', 'Repeating and averaging reduces random error; a zero error is systematic and averaging cannot remove it.');
  T('p-kin', 'physics', 'Kinematics');
  I('p-spd', 'Speed, velocity and acceleration', 'Speed is distance per unit time; velocity adds direction; acceleration is the rate of change of velocity.');
  I('p-gr', 'Graphs of motion', 'Distance and speed against time, read through their gradients and the areas beneath them.');
  I('p-ff', 'Free fall', 'Without air resistance, every object near the Earth falls with an acceleration of about 10 m/s².');
  T('p-dyn', 'physics', 'Forces', 'Dynamics: forces and their effects');
  I('p-n1', "Inertia and Newton's first law", 'An object stays at rest or keeps a constant velocity unless a resultant force acts on it.');
  I('p-fma', 'Resultant force and F = ma', 'The resultant force on an object equals its mass multiplied by its acceleration.');
  I('p-n3', "Newton's third law", 'Forces come in pairs: equal in size, opposite in direction, acting on different objects.');
  I('p-air', 'Friction and terminal velocity', 'Air resistance grows with speed until it balances the weight; then the velocity stays constant.');
  T('p-mom', 'physics', 'Moments', 'Turning effect of forces');
  I('p-moment', 'Moment of a force', 'Moment = force × perpendicular distance from the pivot.');
  I('p-pom', 'Principle of moments', 'In equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments.');
  I('p-cg', 'Centre of gravity and stability', 'An object topples when the line of action of its weight falls outside its base.');
  T('p-pres', 'physics', 'Pressure');
  I('p-p', 'Pressure', 'Force per unit area, measured in pascals.');
  I('p-pliq', 'Pressure in liquids', 'Pressure increases with depth and density: p = hρg.');
  I('p-patm', 'Atmospheric pressure', 'The weight of the air above us, measured with a barometer; a manometer compares gas pressures.');
  I('p-hyd', 'Hydraulic systems', 'Pressure is transmitted through a liquid, so a small force on a small piston lifts a large load.');
  T('p-en', 'physics', 'Energy, work and power');
  I('p-stores', 'Energy stores and transfers', 'Kinetic, gravitational potential, chemical, elastic and thermal stores, linked by forces, heating, currents and waves.');
  I('p-cons', 'Conservation of energy', 'Energy is never created or destroyed, only transferred; the total stays constant.');
  I('p-ke', 'Kinetic and potential energy', 'Kinetic energy = ½mv²; gravitational potential energy gained = mgh.');
  I('p-pow', 'Work, power and efficiency', 'Work is force × distance moved; power is the rate of doing work; efficiency is useful output over total input.');
  T('p-kpm', 'physics', 'Kinetic particle model', 'Kinetic particle model of matter');
  I('p-states', 'Particles in solids, liquids and gases', 'How particles are arranged and how they move explains shape, volume and compressibility.');
  I('p-gasp', 'Gas pressure', 'Gas particles hitting the walls exert a force; more frequent or harder collisions mean a higher pressure.');
  I('p-temp', 'Temperature and particle motion', 'A higher temperature means a higher average kinetic energy of the particles.');
  T('p-tp', 'physics', 'Heat transfer', 'Thermal processes: how heat travels');
  I('p-cond', 'Conduction', 'Energy passed along by vibrating particles and, in metals, by free electrons.');
  I('p-conv', 'Convection', 'Warmer fluid expands, becomes less dense and rises, setting up a convection current.');
  I('p-radn', 'Radiation', 'Infrared waves carry energy with no medium; dull black surfaces are the best emitters and absorbers.');
  T('p-tpm', 'physics', 'Thermal properties', 'Thermal properties of matter');
  I('p-ie', 'Internal energy', 'The total kinetic and potential energy of all the particles in a body.');
  I('p-shc', 'Specific heat capacity', 'The energy needed to raise the temperature of 1 kg of a substance by 1 °C.');
  I('p-lat', 'Latent heat', 'Energy taken in or given out during a change of state, with no change in temperature.');
  I('p-evap', 'Evaporation', 'The most energetic particles escape from the surface, so the liquid left behind cools.');
  T('p-wave', 'physics', 'Wave properties', 'General wave properties');
  I('p-tl', 'Transverse and longitudinal waves', 'Vibrations at right angles to, or along, the direction in which the wave travels.');
  I('p-veq', 'The wave equation', 'v = fλ: wave speed equals frequency multiplied by wavelength.');
  I('p-sound', 'Sound', 'A longitudinal wave that needs a medium; echoes and ultrasound measure distances.');
  T('p-ems', 'physics', 'Electromagnetic spectrum');
  I('p-emord', 'The electromagnetic spectrum', 'Radio waves to gamma rays, all travelling at 3.0 × 10⁸ m/s in a vacuum.');
  I('p-emuse', 'Uses and dangers', 'Microwaves cook and carry signals; ultraviolet damages skin cells; X rays image bones.');
  T('p-light', 'physics', 'Light');
  I('p-refl', 'Reflection', 'The angle of incidence equals the angle of reflection.');
  I('p-refr', 'Refraction', 'Light changes speed and bends at a boundary; refractive index n = sin i / sin r.');
  I('p-tir', 'Total internal reflection', 'Beyond the critical angle, light is wholly reflected inside the denser medium, as in optical fibres.');
  I('p-lens', 'Thin converging lenses', 'Rays parallel to the principal axis converge at the focal point, forming real or virtual images.');
  T('p-elec', 'physics', 'Electrical systems', 'Electrical systems', 'Lower Secondary Science topic 13. Its ideas open the Sec 3 and 4 electricity topics.');
  T('p-stat', 'physics', 'Static electricity');
  I('p-charge', 'Electric charge', 'Rubbing transfers electrons; like charges repel and unlike charges attract.');
  I('p-field', 'Electric fields', 'A region in which a charge feels a force, drawn with field lines.');
  T('p-cur', 'physics', 'Current of electricity');
  I('p-i', 'Current', 'The rate of flow of charge: I = Q/t.');
  I('p-emf', 'Potential difference and e.m.f.', 'Energy transferred per unit charge: by a source (e.m.f.) or across a component (p.d.).');
  I('p-ohm', 'Resistance', 'R = V/I; for an ohmic conductor at constant temperature, current is proportional to potential difference.');
  T('p-dc', 'physics', 'D.C. circuits');
  I('p-sp', 'Series and parallel circuits', 'Current is the same everywhere in series; potential difference is the same across parallel branches.');
  I('p-pdiv', 'Potential dividers and sensors', 'Two resistors share the supply voltage; a thermistor or LDR makes the share respond to temperature or light.');
  T('p-prac', 'physics', 'Practical electricity');
  I('p-power', 'Electrical power and energy', 'P = VI; energy used = power × time, billed in kilowatt hours.');
  I('p-safe', 'Fuses, earthing and safety', 'A fuse melts when the current is too large; earthing protects you from a live metal casing.');
  T('p-mag', 'physics', 'Magnetism');
  I('p-mfield', 'Magnetic fields', 'Field lines run from the north pole to the south pole of a magnet.');
  I('p-indmag', 'Induced magnetism', 'A magnet induces magnetism in iron and steel; soft iron makes a temporary magnet, steel a permanent one.');
  T('p-em', 'physics', 'Electromagnetism');
  I('p-curmag', 'Magnetic effect of a current', 'A current produces a magnetic field; a coil with an iron core is an electromagnet.');
  I('p-motor', 'Force on a current', 'A current in a magnetic field feels a force; a coil that keeps turning is a d.c. motor.');
  T('p-emi', 'physics', 'Induction', 'Electromagnetic induction');
  I('p-ind', 'Induced e.m.f.', 'Changing the magnetic field linking a coil induces an e.m.f. across it.');
  I('p-trans', 'Generators and transformers', 'A rotating coil generates alternating current; a transformer changes its voltage.');
  T('p-rad', 'physics', 'Radioactivity');
  I('p-nuc', 'The nuclear atom', 'A tiny, dense, positive nucleus of protons and neutrons, with electrons around it.');
  I('p-decay', 'Alpha, beta and gamma', 'Unstable nuclei emit radiation with different penetrating and ionising powers.');
  I('p-half', 'Half life', 'The time taken for half the radioactive nuclei in a sample to decay.');

  /* ---------------- Chemistry ---------------- */
  T('c-exp', 'chemistry', 'Experimental chemistry');
  I('c-sep', 'Separation techniques', 'Filtration, crystallisation, distillation and paper chromatography, each using a property that differs.');
  I('c-pur', 'Purity', 'A pure substance melts and boils at fixed temperatures; impurities lower and widen the range.');
  I('c-gas', 'Collecting gases', 'Over water, or by upward or downward delivery, depending on solubility and density.');
  T('c-part', 'chemistry', 'Particles and atoms', 'The particulate nature of matter');
  I('c-state', 'Changes of state', 'Melting, boiling, condensing and freezing as particles gain or lose energy.');
  I('c-diff', 'Diffusion', 'Net movement of particles from higher to lower concentration; lighter particles diffuse faster.');
  I('c-sub', 'Protons, neutrons and electrons', 'The proton number defines the element; the electrons decide how it reacts.');
  I('c-ec', 'Electronic configuration', 'Electrons fill shells 2, 8, 8; the outer shell matches the group.');
  I('c-iso', 'Isotopes', 'Atoms of the same element with different numbers of neutrons.');
  T('c-chg', 'chemistry', 'Chemical changes', 'Chemical changes', 'Lower Secondary Science topic 11. Its ideas open the Sec 3 and 4 reaction topics.');
  T('c-bond', 'chemistry', 'Bonding and structure', 'Chemical bonding and structure');
  I('c-ionic', 'Ionic bonding', 'Electrons transfer from metal to non metal; oppositely charged ions attract in a giant lattice.');
  I('c-cov', 'Covalent bonding', 'Non metal atoms share pairs of electrons.');
  I('c-met', 'Metallic bonding', 'Positive ions held in a sea of delocalised electrons.');
  I('c-alloy', 'Alloys', 'Atoms of a different size disrupt the regular layers, so an alloy is harder than the pure metal.');
  I('c-struct', 'Structure and properties', 'Giant structures have high melting points; simple molecular substances have low ones.');
  T('c-calc', 'chemistry', 'Chemical calculations');
  I('c-eq', 'Balancing equations', 'Atoms are neither created nor destroyed, so every element must balance on both sides.');
  I('c-mole', 'The mole', '6.02 × 10²³ particles; the mass of one mole in grams equals the relative formula mass.');
  I('c-rm', 'Reacting masses', 'Moles from mass, the mole ratio from the equation, then mass from moles; the limiting reactant runs out first.');
  I('c-gasv', 'Molar gas volume', 'One mole of any gas occupies 24 dm³ at room temperature and pressure.');
  I('c-conc', 'Concentration', 'The amount of solute per volume of solution, in mol/dm³ or g/dm³.');
  I('c-yield', 'Percentage yield and purity', 'Actual over theoretical, multiplied by 100.');
  T('c-acid', 'chemistry', 'Acids and bases', 'Acid and base chemistry');
  I('c-ph', 'pH and indicators', 'pH measures hydrogen ion concentration; below 7 is acidic, above 7 alkaline; strong acids ionise fully.');
  I('c-neut', 'Neutralisation', 'H⁺ + OH⁻ → H₂O: an acid and a base give a salt and water.');
  I('c-salt', 'Making salts', 'By titration, by an excess of insoluble base, or by precipitation, depending on solubility.');
  I('c-oxide', 'Types of oxides', 'Metal oxides are basic; many non metal oxides are acidic; some are amphoteric.');
  I('c-haber', 'Ammonia and the Haber process', 'Nitrogen and hydrogen react reversibly over an iron catalyst to make ammonia for fertilisers.');
  T('c-qa', 'chemistry', 'Qualitative analysis');
  I('c-cat', 'Tests for cations', 'Aqueous sodium hydroxide and aqueous ammonia give precipitates of telltale colours.');
  I('c-ani', 'Tests for anions and gases', 'Carbonates fizz with acid; carbon dioxide turns limewater milky.');
  T('c-redox', 'chemistry', 'Redox', 'Redox chemistry');
  I('c-ox', 'Oxidation and reduction', 'Oxidation is loss of electrons, gain of oxygen or an increase in oxidation state; reduction is the reverse.');
  I('c-agent', 'Oxidising and reducing agents', 'An oxidising agent is itself reduced as it oxidises something else.');
  I('c-electro', 'Electrolysis', 'A current decomposes an ionic compound, molten or in solution; ions are discharged at the electrodes.');
  I('c-cell', 'Simple cells', 'Two different metals in an electrolyte produce a voltage; the more reactive metal is the negative terminal.');
  T('c-pt', 'chemistry', 'Periodic Table', 'Patterns in the Periodic Table');
  I('c-grp', 'Trends down a group', 'Group 1 metals become more reactive down the group; halogens become less reactive.');
  I('c-tm', 'Transition elements', 'High density, coloured compounds, variable oxidation states, useful as catalysts.');
  I('c-react', 'Reactivity series', 'A more reactive metal displaces a less reactive one from its compounds.');
  I('c-iron', 'Extraction of iron', 'In the blast furnace, carbon monoxide reduces iron(III) oxide to iron.');
  I('c-rust', 'Rusting', 'Iron needs both water and oxygen to rust; salt speeds it up; coatings and sacrificial metals prevent it.');
  T('c-en', 'chemistry', 'Energetics', 'Chemical energetics');
  I('c-exo', 'Exothermic and endothermic', 'Exothermic reactions transfer energy to the surroundings; endothermic reactions take it in.');
  I('c-bonds', 'Bond breaking and making', 'Breaking bonds takes in energy and making bonds gives it out; the difference is the enthalpy change.');
  I('c-ea', 'Activation energy', 'The minimum energy colliding particles need in order to react, shown on an energy profile diagram.');
  T('c-rate', 'chemistry', 'Rate of reactions');
  I('c-coll', 'Collision theory', 'Particles must collide with at least the activation energy; more effective collisions per second mean a faster rate.');
  I('c-fact', 'Factors affecting rate', 'Concentration, pressure, surface area, temperature and catalysts.');
  I('c-cat2', 'Catalysts', 'Speed up a reaction by providing a route with a lower activation energy, and are unchanged at the end.');
  I('c-rgraph', 'Rate from a graph', 'The steeper the curve of product against time, the faster the reaction at that moment.');
  T('c-org', 'chemistry', 'Organic chemistry');
  I('c-hom', 'Homologous series', 'Same functional group, same general formula, gradually changing physical properties.');
  I('c-alk', 'Alkanes and alkenes', 'Saturated and unsaturated hydrocarbons; aqueous bromine tells them apart; cracking makes alkenes.');
  I('c-alc', 'Alcohols and carboxylic acids', 'Ethanol by fermentation or by hydration of ethene; oxidising ethanol gives ethanoic acid; acids and alcohols make esters.');
  I('c-poly', 'Polymers', 'Long chains of repeating units; addition polymers are made from alkenes, and plastics raise problems of disposal.');
  I('c-fuel', 'Fuels and crude oil', 'Fractional distillation separates crude oil by boiling point; fuels and biofuels release energy when burned.');
  T('c-air', 'chemistry', 'Air quality', 'Maintaining air quality');
  I('c-pollut', 'Air pollutants', 'Carbon monoxide, sulfur dioxide and oxides of nitrogen: where they come from, the harm they do, and catalytic converters.');
  I('c-ghe', 'Greenhouse gases and climate', 'Carbon dioxide and methane absorb infrared radiation and warm the Earth.');
  I('c-acr', 'Acid rain', 'Sulfur dioxide and oxides of nitrogen dissolve in rainwater to form acids.');

  /* ---------------- Biology ---------------- */
  T('b-cell', 'biology', 'Cells', 'Cell structure and organisation');
  I('b-org', 'Cell structures', 'Nucleus, cytoplasm, cell surface membrane, mitochondria; plant cells add a cell wall, chloroplasts and a large vacuole.');
  I('b-spec', 'Specialised cells', 'Structure suits function: root hair cells, red blood cells, muscle cells.');
  T('b-move', 'biology', 'Movement of substances');
  I('b-diff', 'Diffusion', 'Net movement of particles down a concentration gradient, needing no energy from respiration.');
  I('b-osm', 'Osmosis', 'Net movement of water from a region of higher to lower water potential through a partially permeable membrane.');
  I('b-at', 'Active transport', 'Moving substances against a concentration gradient, using energy from respiration.');
  T('b-mol', 'biology', 'Biological molecules');
  I('b-macro', 'Carbohydrates, fats and proteins', 'Large molecules built from small units: sugars, fatty acids and glycerol, amino acids.');
  I('b-ftest', 'Food tests', "Iodine for starch, Benedict's for reducing sugar, biuret for protein, the ethanol emulsion test for fats.");
  I('b-lk', 'How enzymes work', 'Biological catalysts; the substrate fits the active site, as in the lock and key model.');
  I('b-etemp', 'Enzymes, temperature and pH', 'Activity rises to an optimum, then falls as the active site changes shape and the enzyme is denatured.');
  T('b-nuth', 'biology', 'Human digestive system', 'Nutrition in humans', 'Lower Secondary Science topic 14. Its ideas open the Sec 3 and 4 nutrition and enzyme topics.');
  I('b-dig', 'Digestion', 'Enzymes break large insoluble molecules into small soluble ones that can be absorbed.');
  I('b-abs', 'Absorption', 'Villi give the small intestine a huge surface area for nutrients to pass into the blood.');
  T('b-trs', 'biology', 'Transport systems', 'Transport systems in living things', 'Lower Secondary Science topic 15. Its ideas open the Sec 3 and 4 transport topics.');
  T('b-th', 'biology', 'Transport in humans');
  I('b-heart', 'The heart and circulation', 'A double circulation: the heart pumps blood to the lungs and, separately, to the rest of the body.');
  I('b-vess', 'Blood vessels', 'Arteries carry blood at high pressure; veins at low pressure, with valves; capillaries exchange substances.');
  I('b-blood', 'Blood', 'Red blood cells carry oxygen as oxyhaemoglobin; white blood cells defend; plasma transports.');
  T('b-resp', 'biology', 'Respiration', 'Respiration in humans');
  I('b-aer', 'Aerobic respiration', 'Glucose and oxygen give carbon dioxide and water, releasing energy, in the mitochondria.');
  I('b-anaer', 'Anaerobic respiration', 'Without enough oxygen, muscle cells make lactic acid; yeast makes ethanol and carbon dioxide.');
  I('b-gex', 'Breathing and gas exchange', 'Alveoli are thin, moist, numerous and richly supplied with blood; breathing changes the volume of the chest.');
  T('b-exc', 'biology', 'Excretion', 'Excretion in humans');
  I('b-kid', 'The kidney', 'Nephrons filter the blood under pressure, then reabsorb what the body needs; the rest leaves as urine.');
  I('b-dial', 'Dialysis', 'A machine takes over from failed kidneys, letting wastes diffuse out of the blood across a partially permeable membrane.');
  T('b-coord', 'biology', 'Coordination', 'Homeostasis, coordination and response');
  I('b-homeo', 'Homeostasis', 'Keeping blood glucose and body temperature steady by negative feedback.');
  I('b-horm', 'Hormones', 'Chemical messengers carried in the blood, such as insulin, glucagon and ADH.');
  I('b-nerve', 'The nervous system', 'Receptors, neurones and effectors; a reflex arc acts before you are aware of it.');
  I('b-eye', 'The eye', 'The cornea and lens focus light on the retina; the iris controls how much light enters.');
  T('b-inf', 'biology', 'Infectious diseases', 'Infectious diseases in humans');
  I('b-path', 'Viruses and bacteria', 'Pathogens such as the influenza virus and pneumococcal bacteria, and how they spread.');
  I('b-vacc', 'Vaccines and antibiotics', 'Vaccines prepare the immune system; antibiotics kill bacteria but not viruses, and misuse breeds resistance.');
  T('b-plant', 'biology', 'Plants', 'Nutrition and transport in flowering plants');
  I('b-ps', 'Photosynthesis', 'Carbon dioxide and water make glucose and oxygen, using light energy absorbed by chlorophyll.');
  I('b-leaf', 'Leaf structure', 'Thin and broad, with stomata, air spaces and palisade cells packed with chloroplasts.');
  I('b-limit', 'Limiting factors', 'Light intensity, carbon dioxide concentration or temperature: whichever is in shortest supply sets the rate.');
  I('b-xp', 'Xylem and phloem', 'Xylem carries water and mineral salts up the plant; phloem carries sugars to where they are needed.');
  I('b-trans', 'Transpiration', 'Water evaporates from leaf cells and diffuses out through the stomata, pulling water up the xylem.');
  T('b-eco', 'biology', 'Ecology', 'Organisms and their environment');
  I('b-fw', 'Food chains and energy flow', 'Energy passes up the trophic levels, with large losses at every step.');
  I('b-cc', 'The carbon cycle', 'Carbon moves through photosynthesis, respiration, decomposition and combustion.');
  I('b-human', 'Human impact', 'Deforestation and pollution change ecosystems; conservation protects them.');
  T('b-mg', 'biology', 'Molecular genetics');
  I('b-dna', 'DNA and genes', 'A double helix whose sequence of bases codes for the polypeptides a cell makes.');
  I('b-ge', 'Genetic engineering', 'Moving a gene into another organism, as when bacteria are made to produce human insulin.');
  T('b-repro', 'biology', 'Reproduction', 'Reproduction', 'Lower Secondary Science topic 16, the human sexual reproductive system. Its ideas open the Sec 3 and 4 topics on coordination, infectious diseases and inheritance.');
  I('b-div', 'Mitosis and meiosis', 'Mitosis makes identical cells for growth and repair; meiosis halves the chromosome number to make gametes.');
  I('b-prep', 'Reproduction in plants', 'Pollination, then fertilisation, then the seed and the fruit.');
  I('b-hrep', 'Human reproduction', 'Gametes, fertilisation, the menstrual cycle, and the placenta that supports the fetus.');
  T('b-inh', 'biology', 'Inheritance');
  I('b-cross', 'Monohybrid crosses', 'Dominant and recessive alleles; genetic diagrams predict the ratios among offspring.');
  I('b-var', 'Variation and mutation', 'Continuous and discontinuous variation, caused by genes, the environment and mutation.');
  I('b-ns', 'Natural selection', 'Individuals better suited to their environment survive to reproduce and pass on their alleles.');

  /* ---------------- History: 2021 Lower Secondary History (G2/G3), Sec 1 and 2 ---------------- */
  T('h-temasek', 'history', 'From Temasek to Singapore', 'Unit 1: From Temasek to Singapore, 1299 to the early 1800s', 'Lower Secondary History, Unit 1, taught in Sec 1.');
  T('h-port', 'history', 'A port city under the British', 'Unit 2: Singapore’s development as a port city under the British, 1819 to 1942', 'Lower Secondary History, Unit 2, taught in Sec 1.');
  T('h-indep', 'history', 'The struggle for independence', 'Unit 3: Singapore’s struggle for independence, 1942 to 1965', 'Lower Secondary History, Unit 3, taught in Sec 2.');
  T('h-nation', 'history', 'Surviving as a nation', 'Unit 4: Surviving as an independent nation, 1965 to the late 1970s', 'Lower Secondary History, Unit 4, taught in Sec 2.');

  /* ---------------- Geography: 2021 Lower Secondary Geography (G2/G3), Sec 1 and 2 ---------------- */
  T('g-intro', 'geography', 'Introduction to Geography', 'Introduction to Geography', 'Lower Secondary Geography, taught first in Sec 1.');
  T('g-water', 'geography', 'Water', 'Topic 1.1: Water', 'Lower Secondary Geography, Thematic Question 1, taught in Sec 1.');
  T('g-forest', 'geography', 'Rainforests and mangroves', 'Topic 1.2: Tropical rainforests and mangroves', 'Lower Secondary Geography, Thematic Question 1, taught in Sec 1.');
  T('g-housing', 'geography', 'Housing', 'Topic 2.1: Housing', 'Lower Secondary Geography, Thematic Question 2, taught in Sec 2.');
  T('g-transport', 'geography', 'Transport systems', 'Topic 2.2: Transport systems', 'Lower Secondary Geography, Thematic Question 2, taught in Sec 2.');

  /* ---------------- Bridges between subjects ---------------- */
  const X = (a, b, why, q) => ({ a, b, why, q });
  const bridges = [
    X('m-grad', 'p-spd', 'Speed is the gradient of a graph of distance against time; acceleration is the gradient of speed against time.', 'On a graph of distance against time, what does a steeper line tell you about the runner, and how would you work it out?'),
    X('m-int', 'p-gr', 'The area under a graph of speed against time is the distance travelled; in calculus, that area is an integral.', 'Why does the area under a graph of speed against time give a distance? Look at the units on each axis.'),
    X('m-dt', 'p-gr', 'Travel graphs in Mathematics are the motion graphs of Physics; the gradient means speed in both.', 'A distance graph curves and gets flatter. What is happening to the speed, and how can you tell?'),
    X('m-ratio', 'c-rm', 'A balanced equation is a ratio statement: substances react in the mole ratio of the coefficients.', 'If 2 mol of hydrogen react with 1 mol of oxygen, how much oxygen do 5 mol of hydrogen need?'),
    X('m-std', 'c-mole', 'The Avogadro constant, 6.02 × 10²³, is only workable in standard form.', 'How many molecules are in 0.25 mol of water? Give your answer in standard form.'),
    X('m-vres', 'p-fma', 'Forces add as vectors, and only the resultant decides the acceleration.', 'Two forces act on a ball in different directions. Why can you not simply add their sizes to find the acceleration?'),
    X('m-vmag', 'p-fma', 'Two perpendicular forces combine like the sides of a right angled triangle.', 'A 3 N force and a 4 N force act at right angles. What is the size of the resultant, and which theorem did you use?'),
    X('m-trig', 'p-refr', 'Refractive index, n = sin i / sin r, is trigonometry applied to light.', 'If the angle of refraction is smaller than the angle of incidence, what does that tell you about the speed of light in the second medium?'),
    X('m-prop', 'p-ohm', 'For an ohmic conductor, current is directly proportional to potential difference: a straight line through the origin.', 'A filament lamp gives a curve, not a straight line. What changes inside the lamp to cause that?'),
    X('m-prop', 'p-gasp', 'At constant temperature, halving the volume of a fixed mass of gas doubles its pressure: inverse proportion.', 'Using particles, explain why squeezing a gas into half the space doubles its pressure.'),
    X('m-exp', 'p-half', 'Radioactive decay halves the remaining nuclei every half life: an exponential decay.', 'After three half lives, what fraction of the nuclei remain, and what kind of function describes that?'),
    X('m-rate', 'c-rgraph', 'The rate of reaction at an instant is the gradient of the tangent to the curve at that instant.', 'Why is a graph of gas volume against time steepest at the start?'),
    X('m-grad', 'c-rgraph', 'Reading a rate from a straight section of a graph is a gradient calculation, with units.', 'What are the units of the gradient of a graph of gas volume in cm³ against time in s, and what do they mean?'),
    X('m-avg', 'p-err', 'Averaging repeated readings reduces the effect of random error.', 'Why does averaging five readings help with random error, but not with a zero error?'),
    X('m-turn', 'p-ff', 'The height of a ball thrown upward is a quadratic in time; its turning point is the top of the flight, where the velocity is momentarily zero.', 'At the very top of a throw, what is the ball’s velocity, and what is its acceleration?'),
    X('m-pct', 'c-yield', 'Percentage yield and percentage purity are percentage calculations on masses.', 'You expected 8.0 g of product and made 6.0 g. What is the percentage yield, and name one reason it is below 100.'),
    X('m-prob', 'b-cross', 'A 3 : 1 ratio is a statement of probability: each offspring of two heterozygous parents has a 1 in 4 chance of being homozygous recessive.', 'Two heterozygous parents have four children. Must exactly one of them show the recessive trait?'),
    X('m-avg', 'b-var', 'Continuous variation, such as height, is summarised by a mean and a measure of spread.', 'Why would a histogram of heights in your class be smooth and humped, but blood groups not?'),
    X('m-sim2', 'p-lens', 'A ray diagram is a set of similar triangles: image height over object height equals image distance over object distance.', 'In a ray diagram, which two triangles are similar, and what does their ratio give you?'),
    X('p-states', 'c-state', 'One particle model explains changes of state in both subjects.', 'Why does the temperature stay constant while ice melts, in terms of particles?'),
    X('p-temp', 'c-coll', 'Higher temperature means faster particles, so collisions are more frequent and more energetic.', 'Warming a reaction by 10 °C can roughly double its rate. Is that only because collisions are more frequent?'),
    X('c-diff', 'b-diff', 'The same net movement down a concentration gradient, whether in a gas jar or across a cell membrane.', 'Why does a steeper concentration gradient make diffusion faster in both cases?'),
    X('b-osm', 'c-conc', 'Water potential falls as solute concentration rises; chemists measure that concentration in mol/dm³.', 'A sugar solution is made more concentrated. Does its water potential rise or fall, and which way will water move across a membrane?'),
    X('b-lk', 'c-cat2', 'Enzymes are biological catalysts: they lower the activation energy and are unchanged at the end.', 'What does an enzyme share with the iron catalyst in the Haber process, and what can happen to an enzyme that cannot happen to iron?'),
    X('b-etemp', 'c-coll', 'Warmth speeds enzyme reactions through more frequent, more energetic collisions, until the active site is denatured.', 'Why does an enzyme reaction slow down above its optimum temperature, when the particles are moving even faster?'),
    X('b-etemp', 'c-ph', 'Most enzymes work best near neutral pH, but pepsin in the stomach works best in acid.', 'Pepsin works at pH 2, amylase near pH 7. Why would pepsin stop working in the small intestine?'),
    X('b-aer', 'c-exo', 'Aerobic respiration is an exothermic reaction: glucose and oxygen react and release energy.', 'Respiration and burning glucose give the same products. What is different about how the energy is released?'),
    X('b-ps', 'c-exo', 'Photosynthesis is endothermic, taking in energy from light; respiration runs the other way and releases it.', 'Where does the energy stored in glucose come from in the first place?'),
    X('b-ps', 'p-emord', 'Chlorophyll absorbs visible light, one narrow band of the electromagnetic spectrum, mainly red and blue.', 'Leaves look green. What does that tell you about the light chlorophyll uses?'),
    X('b-eye', 'p-lens', 'The eye lens is a converging lens that forms a real, inverted image on the retina.', 'To focus on a near object the lens becomes fatter. Why does a fatter lens help?'),
    X('b-cc', 'c-ghe', 'Combustion returns carbon dioxide to the air faster than photosynthesis can remove it.', 'Which two processes in the carbon cycle add carbon dioxide to the air, and which one removes it?'),
    X('b-cc', 'c-fuel', 'Fossil fuels are carbon locked away by ancient photosynthesis; burning them releases it.', 'Why is burning wood sometimes called carbon neutral, while burning coal is not?'),
    X('b-vess', 'p-pliq', 'Blood pressure is a fluid pressure; arteries have thick, elastic walls to withstand it.', 'Why are the walls of arteries thicker than the walls of veins?'),
    X('b-trans', 'p-evap', 'Transpiration is evaporation: the most energetic water molecules escape and cool the leaf.', 'Why does a plant lose water faster on a hot, windy afternoon?'),
    X('b-homeo', 'p-evap', 'Sweating cools you because evaporation takes latent heat from the skin.', 'Why does sweat cool you less on a humid day in Singapore?'),
    X('b-ftest', 'c-cat', 'Both are qualitative tests: add a reagent and read the colour change.', 'What do Benedict’s test and the sodium hydroxide test for cations have in common as methods?'),
    X('b-dig', 'c-poly', 'Starch and proteins are natural polymers, long chains of repeating units; digestion breaks them back into the small molecules they were built from.', 'Starch is a polymer of glucose. What does amylase do to it, in terms of bonds?'),
    X('b-anaer', 'c-alc', 'Yeast ferments glucose into ethanol and carbon dioxide; the same reaction is one industrial route to ethanol.', 'Why must fermentation be kept free of air?'),
    X('c-electro', 'p-i', 'In electrolysis, the current is carried through the melt or solution by moving ions, not electrons.', 'In a copper wire, electrons carry the current. What carries it through molten lead(II) bromide?'),
    X('c-cell', 'p-emf', 'A simple cell converts chemical energy into electrical energy; its e.m.f. depends on the pair of metals.', 'Why does a zinc and copper cell give a bigger voltage than an iron and copper cell?'),
    X('c-sub', 'p-nuc', 'One atom, two views: chemists mostly study its electrons, physicists its nucleus.', 'Which part of the atom decides how an element reacts, and which part decides whether it is radioactive?'),
    X('c-iso', 'p-decay', 'Some isotopes have unstable nuclei and are radioactive.', 'Carbon 12 and carbon 14 react in the same way. Why is only one of them radioactive?'),
    X('c-met', 'p-cond', 'Delocalised electrons explain why metals conduct heat and electricity so well.', 'Why is a metal spoon a better conductor of heat than a plastic one, in terms of what moves?'),
    X('c-ea', 'p-cons', 'Energy is conserved in every reaction; it moves between chemical stores and the surroundings.', 'In an exothermic reaction, where has the energy gone, and where did it come from?'),
    X('c-fuel', 'p-pow', 'Power stations burn fuels to release chemical energy, but only a fraction ends up as electrical energy.', 'A power station is 35% efficient. Where does the other 65% go?'),
    X('b-fw', 'p-pow', 'Only about a tenth of the energy at one trophic level passes to the next: a low efficiency.', 'Why are food chains rarely longer than four or five links?'),
    X('b-gex', 'p-patm', 'Breathing in enlarges the chest, lowering the air pressure inside the lungs so air flows in.', 'When your diaphragm contracts, what happens to the pressure in your lungs, and why does air move?'),
    X('m-tfun', 'p-tl', 'The displacement of a wave traces a sine curve; amplitude and period mean the same thing in both subjects.', 'A wave has a period of 0.02 s. What is its frequency, and where would you read the period off a sine graph?'),
    X('m-kin', 'p-spd', 'Velocity is the rate of change of displacement, and acceleration the rate of change of velocity: a derivative in Additional Mathematics, a gradient in Physics.', 'If displacement is s = 5t², what is the velocity at t = 2 s, and how would Physics find the same number from a graph?'),
    X('b-dial', 'c-diff', 'Dialysis fluid is made up so that wastes diffuse out of the blood down a concentration gradient, while glucose and salts do not.', 'Why does dialysis fluid contain glucose at the same concentration as healthy blood?'),
    X('b-path', 'm-exp', 'Bacteria can divide every 20 minutes or so; unchecked, their numbers grow exponentially.', 'One bacterium divides every 20 minutes. How many are there after 3 hours, and what kind of growth is that?'),
    X('b-nerve', 'p-i', 'Nerve impulses are electrical signals, though carried by ions rather than electrons.', 'In what way is a nerve impulse like a current in a wire, and in what way is it different?'),
  ];

  /* ---------------- Everyday observations ---------------- */
  const P = (id, name, ids, explain, q) => ({ id, name, ideas: ids, explain, q });
  const phenomena = [
    P('w-pool', 'You shiver stepping out of a pool on a windy day', ['p-evap', 'p-lat', 'b-homeo', 'c-state'],
      'Water on your skin evaporates. The most energetic molecules escape and take latent heat from your skin. Wind carries the vapour away, so evaporation keeps going faster than your body can replace the heat.',
      'Which water molecules leave your skin first, and what do they take with them?'),
    P('w-phone', 'Your phone warms up while it charges', ['p-power', 'p-ohm', 'c-cell', 'p-cons'],
      'Current through the battery and circuits meets resistance, so some electrical energy is transferred to the thermal store. Charging drives a chemical reaction in the battery that is not perfectly efficient.',
      'Energy is conserved, so where does the energy that warms the phone come from?'),
    P('w-rust', 'Iron railings rust faster near the sea', ['c-rust', 'c-ox', 'c-electro'],
      'Rusting is the oxidation of iron by oxygen and water. Salt water contains ions, which let the reaction run faster.',
      'Rusting needs two things. Which two, and what extra job does the salt do?'),
    P('w-bread', 'Bread dough rises in a warm kitchen', ['b-anaer', 'b-etemp', 'c-coll', 'p-gasp'],
      'Yeast respires anaerobically and makes carbon dioxide. Warmth speeds up its enzymes, so more gas forms, and warmer gas pushes harder on the dough.',
      'What gas makes the dough rise, and which process makes it?'),
    P('w-apple', 'A cut apple turns brown, but slowly in the fridge', ['b-lk', 'b-etemp', 'c-ox', 'c-coll'],
      'An enzyme in the cut cells speeds up the oxidation of compounds in the apple. In the cold, particles collide less often and with less energy, so the reaction slows.',
      'Why does cold slow the browning, in terms of particles?'),
    P('w-cucumber', 'Salted cucumber slices go limp', ['b-osm', 'c-conc', 'b-org'],
      'Salt on the surface makes a solution with a lower water potential than the cell sap. Water leaves the cells by osmosis, the vacuoles shrink and the cells lose their turgor.',
      'Which way does water move, and what kind of membrane does it cross?'),
    P('w-sprint', 'You keep breathing hard after a sprint', ['b-anaer', 'b-aer', 'b-gex', 'c-exo'],
      'During the sprint your muscles respired anaerobically and built up lactic acid. Afterwards, extra oxygen is needed to break it down, so breathing stays deep and fast.',
      'What did your muscles make when oxygen ran short, and what does the extra oxygen do to it?'),
    P('w-straw', 'A straw looks bent in a glass of water', ['p-refr', 'm-trig'],
      'Light from the straw speeds up as it passes from water into air and bends away from the normal, so your eye traces it back to a point higher than the real straw.',
      'As the light leaves the water, does it bend towards or away from the normal, and why?'),
    P('w-pump', 'A bicycle pump gets warm as you pump', ['p-pow', 'p-cons', 'p-gasp', 'p-temp'],
      'You do work compressing the air. That energy goes to the gas particles, which move faster, so the air and the pump warm up.',
      'You do work on the air. Which energy store does that work end up in?'),
    P('w-rain', 'Rain is slightly acidic, even in clean air', ['c-ph', 'c-oxide', 'c-acr', 'c-ghe'],
      'Carbon dioxide dissolves in rainwater to form a weak acid, giving a pH of about 5.6. Sulfur dioxide and oxides of nitrogen from burning fuels make it more acidic.',
      'Carbon dioxide is a non metal oxide. What kind of oxide does that make it, and what does it form with water?'),
    P('w-sunburn', 'You can burn on a cloudy day', ['p-emuse', 'p-emord', 'b-dna'],
      'Ultraviolet waves pass through cloud more easily than you might expect. Their high energy damages skin cells and the DNA inside them.',
      'Where is ultraviolet on the electromagnetic spectrum compared with visible light, and why does that matter for your skin?'),
    P('w-dark', 'A potted plant in a dark cupboard loses mass', ['b-ps', 'b-aer', 'b-limit', 'c-exo'],
      'With no light, photosynthesis stops, but respiration carries on, using up stored glucose and releasing carbon dioxide and water.',
      'Which process stops in the dark, and which one carries on?'),
    P('w-balloon', 'A balloon left in the sun swells', ['p-gasp', 'p-temp', 'p-radn', 'm-prop'],
      'Infrared radiation warms the air inside. Faster particles hit the rubber harder and more often, raising the pressure, so the balloon stretches until the pressures balance.',
      'What do the air particles inside do differently when they are warmer?'),
    P('w-tracer', 'Hospital tracers have half lives of hours, not years', ['p-half', 'm-exp', 'c-iso', 'p-decay'],
      'A tracer must stay active long enough to be detected, then decay quickly to limit the dose. Activity falls exponentially, so a short half life clears most of it within days.',
      'What would go wrong with a tracer whose half life was a thousand years?'),
    P('w-ball', 'A ball kicked straight up seems to hang at the top', ['p-ff', 'm-turn', 'p-ke', 'm-kin'],
      'The ball slows by about 10 m/s every second on the way up. Near the top its speed is small, so it covers little distance each second; at the turning point its velocity is zero for an instant.',
      'At the top of its flight the ball stops for an instant. Is its acceleration zero there too?'),
    P('w-ice', 'Ice melts in a drink while the drink stays cold', ['p-lat', 'p-conv', 'p-cond', 'p-ie'],
      'Ice takes in latent heat to melt without warming up. That energy comes from the drink, which cools, while convection currents carry cooler water away from the ice.',
      'The ice takes in energy but does not get warmer while it melts. Where does that energy go?'),
  ];

  window.Bench.MAP = {
    subjects: [
      { id: 'maths', name: 'Mathematics', note: 'Mathematics (K310, formerly 4052) and Additional Mathematics (K341, formerly 4049) at G3. Additional Mathematics ideas are marked.' },
      { id: 'physics', name: 'Physics', note: 'Physics (K323, formerly 6091) at G3: twenty topics in six sections.' },
      { id: 'chemistry', name: 'Chemistry', note: 'Chemistry (K324, formerly 6092) at G3: twelve topics in three sections.' },
      { id: 'biology', name: 'Biology', note: 'Biology (K325, formerly 6093) at G3: fourteen topics in four sections.' },
      { id: 'history', name: 'History', note: 'The 2021 Lower Secondary History syllabus (G2/G3): four units in Singapore’s history, from 1299 to the late 1970s, taught in Sec 1 and 2.' },
      { id: 'geography', name: 'Geography', note: 'The 2021 Lower Secondary Geography syllabus (G2/G3): an introduction, then natural resources (Sec 1) and cities (Sec 2).' },
    ],
    topics, ideas, bridges, phenomena,
    modes: { 'm-dt': 'predict', 'm-kin': 'predict', 'p-gr': 'predict', 'p-ff': 'predict', 'c-eq': 'link', 'c-rm': 'link', 'c-mole': 'link', 'm-cts': 'fade', 'm-turn': 'fade', 'b-osm': 'coach' },
    draft: 'Topic structure follows the MOE teaching syllabuses (Sec 3 from 2023); exact SEAB examination wording still to be checked.',
  };
})();
