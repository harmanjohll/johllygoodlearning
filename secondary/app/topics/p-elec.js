/* =========================================================
   Physics · Electrical systems · Lower Secondary
   Unit: circuits and their symbols; current and potential
   difference; resistance, fixed and variable, and resistors in
   series and in parallel.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 13, "Electrical Systems": describe current, potential
   difference and resistance, stating their SI units; draw and
   interpret circuit diagrams and set up circuits with electrical
   sources, switches, lamps, resistors (fixed and variable),
   ammeters and voltmeters; (starred) investigate how the series
   or parallel arrangement of fixed resistors affects the current;
   (starred) investigate the effect of varying resistance on the
   current with fixed or variable resistors, without V = IR; the
   chemical, heating and magnetic effects of a current and their
   uses; hazards and precautions; power and its SI unit; (starred)
   the cost of using appliances in kilowatt hours; ways to reduce
   the use of electrical energy at home.
   Notes on scope:
   The circuit widget gives each cell 1.5 V and no resistance of
   its own, and treats a lamp as a fixed 6 Ω; a real filament's
   resistance rises as it heats. A voltmeter is 1 000 000 Ω.
   Potential difference is defined in words, as the electrical
   energy converted into other forms for each unit of charge; the
   coulomb, the joule per coulomb and electromotive force are Sec 3
   and 4 and are not named. V = IR is not used, as the syllabus
   says; the screens compare currents, and one why notes that three
   times the resistance gave a third of the current, as seen. That
   the current divides at a junction and that the p.d.s across
   parts in series add up to the battery's are seen on the
   apparatus, a little beyond the syllabus wording, and are used
   only with the numbers shown. The direction of current is the
   conventional one, from the positive terminal round to the
   negative; that electrons move the other way is left for Sec 3
   and 4.
   Interactives are in widgets/circuits.js.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;

  window.Studio.topic({
    id: 'p-elec', subject: 'physics', floor: 1,
    unit: 'Lower Sec: circuits, current, potential difference and resistance',
    blurb: 'Every electrical device is a system of parts that work only together, in a closed circuit. This unit reads and builds circuit diagrams, measures current and potential difference with real meter readings, and finds what resistance does to the current.',
    coming: ['Three effects of a current', 'Using electricity safely', 'Power and the bill'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'circuit', title: 'Circuits and symbols', mins: 7, ideas: ['lp-ivr'],
        goal: 'Explain why current needs a closed circuit, read the standard circuit symbols, and tell series circuits from parallel ones.',
        screens: [
          { type: 'widget', title: 'Make it light',
            text: 'A battery, a lamp and two gaps. Tap a dashed box, then choose what goes in it.',
            ask: 'Make the lamp light, with a switch that can turn it off again.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', tl: 'gap', br: 'gap' }, edit: ['tl', 'br'], choices: ['wire', 'sw', 'gap'], goal: { need: { sw: 1 }, on: ['r'] }, solution: { parts: { tl: 'swc', br: 'wire' } } },
            hint: 'Current flows only round an unbroken loop. A switch lets it through only when it is closed: tap the switch.',
            why: 'The lamp lights only when there is an unbroken loop from one end of the battery, through the lamp, back to the other end. Opening the switch breaks the loop, and the lamp goes off.' },

          { type: 'say', title: 'A closed circuit',
            text: [`Current flows only round a ${term('closed circuit')}: an unbroken loop from one terminal of the battery, through the parts, back to the other.`, `A gap anywhere, or an open switch, makes it an ${term('open circuit')}, and then no current flows anywhere in it.`] },

          { type: 'choice', title: 'Circuit symbols',
            text: 'Circuit diagrams draw each part with a standard symbol, joined by straight lines for the wires.',
            fig: { type: 'symbols', items: ['cell', 'battery', 'sw', 'swc', 'lamp', 'res', 'var', 'amm', 'volt'] },
            ask: 'In the symbol for a cell, which line is the positive terminal?',
            options: ['The longer, thinner line', 'The shorter, thicker line', 'Either: a cell works both ways round', 'Neither: the terminals are the wires at each side'], answer: 0,
            wrong: { 1: 'Look at the + beside the cell. Which line is it next to?', 2: 'A cell has a positive and a negative terminal, and the symbol shows which is which.', 3: 'The wires join the terminals; the two lines are the terminals themselves.' },
            why: 'The longer, thinner line is the positive terminal, and the shorter, thicker line the negative. Two or more cells joined together make a battery.' },

          { type: 'fill', title: 'Name the parts',
            fig: { type: 'symbols', items: ['var', 'amm', 'sw', 'volt'], letters: true },
            ask: 'Name each symbol.',
            template: 'P: {0}. Q: {1}. R: {2}. S: {3}.',
            bank: ['variable resistor', 'ammeter', 'open switch', 'voltmeter', 'fixed resistor', 'lamp', 'closed switch'],
            answers: ['variable resistor', 'ammeter', 'open switch', 'voltmeter'],
            hint: 'A meter is a circle with a letter: the letter is the unit of what it measures. An arrow through a resistor means it can be changed.',
            why: 'The arrow through the rectangle makes P a variable resistor. A is for amperes, the unit of current, so Q is an ammeter; the lever of R is lifted, so it is an open switch; V is for volts, so S is a voltmeter.' },

          { type: 'widget', title: 'Two branches',
            text: 'Lamps P and Q are on separate branches. Switch S1 is beside the battery; switch S2 is in the lower branch, with Q.',
            ask: 'Turn off lamp Q only, and leave P lit.',
            widget: { type: 'circuit', layout: 'parallel', cells: 2, parts: { m: 'swc', a1: 'lamp', b1: 'lamp', b2: 'swc' }, names: { m: 'S1', a1: 'P', b1: 'Q', b2: 'S2' }, goal: { on: ['a1'], off: ['b1'] }, solution: { parts: { b2: 'sw' } } },
            hint: 'Which switch is in Q’s path but not in P’s?',
            why: 'S2 is in the lower branch only, so opening it breaks the path through Q while current still flows through P. S1 is in the part of the circuit that carries the current for both lamps, so it turns both off.' },

          { type: 'say', title: 'Series and parallel',
            text: [`In a ${term('series circuit')} the parts are joined one after another in a single loop, so the same current passes through each.`, `In a ${term('parallel circuit')} the parts are on separate branches, and each branch has its own path to the battery.`] },

          { type: 'choice', title: 'A broken lamp',
            text: 'The filament inside lamp Q has broken.',
            fig: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'blown' }, names: { r: 'P', bl: 'Q' }, static: true },
            ask: 'Why is lamp P off too?',
            options: ['P and Q are in series, so the break in Q breaks the only loop', 'Q used up all the current before it broke', 'The battery went flat when Q broke', 'P needs Q’s light to work'], answer: 0,
            wrong: { 1: 'Current is not used up by a lamp. What does a break do to a single loop?', 2: 'The battery is still 3.0 V. Is there a path for the current?', 3: 'Lamps do not light each other. Follow the loop from the battery round to the other end.' },
            why: 'A series circuit has only one path, so a break anywhere in it stops the current everywhere, and P goes off too. On its own branch of a parallel circuit, P would have stayed lit.' },

          { type: 'choice', title: 'Lights at home',
            text: 'The lamps in a home are connected in parallel, each with its own switch.',
            ask: 'Why are they in parallel and not in series?',
            options: ['Each lamp can be switched on and off on its own, and the rest stay lit if one breaks', 'Parallel circuits need no switches', 'Lamps in parallel use no energy until switched on', 'A series circuit cannot carry the current a lamp needs'], answer: 0,
            wrong: { 1: 'Each lamp at home still has a switch. Where is it?', 2: 'In series, a lamp switched off uses no energy either. What else would series change?', 3: 'A series circuit can light lamps. What happens to the others in series when one is switched off?' },
            why: 'On its own branch, each lamp has its own path to the supply, so its switch or a broken filament affects only that lamp. In series, one switch or one broken lamp would turn every lamp off.' },

          { type: 'widget', title: 'Set it up',
            text: 'Set up this circuit: two lamps in series with one switch that controls both.',
            ask: 'Build it in the dashed boxes, then close the switch.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { tl: 'gap', r: 'gap', br: 'gap', bl: 'gap' }, edit: ['tl', 'r', 'br', 'bl'], choices: ['wire', 'lamp', 'sw', 'gap'], goal: { need: { lamp: 2, sw: 1 }, allOn: true, closed: true }, solution: { parts: { tl: 'swc', r: 'lamp', br: 'lamp', bl: 'wire' } } },
            hint: 'In series there is one loop, so every part goes in it, one after another. What must the last box hold?',
            why: 'With the switch and both lamps in one loop, the switch completes or breaks the only path, so it controls both lamps at once. Two lamps in series take less current than one would alone, so both glow dimly.' },
        ],
        takeaways: [
          'Current flows only round a closed circuit: a gap or an open switch in a series circuit stops it everywhere.',
          'Circuit diagrams use standard symbols; the longer line of a cell is its positive terminal.',
          'In series, parts share one loop; in parallel, each branch has its own path, so it can be switched off on its own.',
        ],
        say: { prompt: 'In your own words: why do the other lamps in a home stay on when one of them breaks?', ref: 'The lamps are connected in parallel, each on its own branch. A break in one branch stops the current only in that branch, so the others still have a complete path to the supply.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'current', title: 'Current and potential difference', mins: 8, ideas: ['lp-ivr'],
        goal: 'Describe current and potential difference with their SI units, and connect an ammeter and a voltmeter correctly.',
        screens: [
          { type: 'widget', title: 'More cells',
            text: 'The dots stand for charge moving round the circuit. The ammeter measures the current.',
            ask: 'Make the lamp brighter than it is now.',
            widget: { type: 'circuit', layout: 'series', cells: 1, cellsCtl: [1, 3], parts: { r: 'lamp', bl: 'amm' }, flow: true, goal: { amps: { gt: 0.25 } }, solution: { cells: 2 } },
            hint: 'The battery drives the charge round the circuit. What could make it drive more?',
            why: 'More cells in series drive a larger current: more charge flows round each second, from 0.25 A with one cell to 0.50 A with two, and the lamp glows brighter.' },

          { type: 'say', title: 'Current',
            text: [`${term('Electric current')} is the rate of flow of electric charge: how much charge passes a point each second. Its SI unit is the ${term('ampere')} (A).`, 'It is measured with an ammeter connected in series, so that all the current passes through it.'] },

          { type: 'widget', title: 'Move the ammeter',
            text: 'Two lamps in series. Tap a small circle on the wire to move the ammeter there.',
            ask: 'Measure the current in three different places.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { tl: 'amm', r: 'lamp', bl: 'lamp' }, names: { r: 'P', bl: 'Q' }, moveA: true, flow: true, goal: { seenA: 3 }, solution: { parts: { tl: 'wire', l: 'amm' }, seenA: ['tl', 'br', 'l'] } },
            hint: 'Move it before lamp P, between the lamps, and after lamp Q.',
            why: 'The ammeter reads 0.25 A wherever it is. The same charge flows through every part of a series circuit each second, so the current is the same everywhere in it.' },

          { type: 'choice', title: 'Used up?',
            text: 'Mei says the first lamp uses up some of the current, so less reaches the second lamp.',
            ask: 'Is she right?',
            options: ['No: the current is the same all round a series circuit; the lamps convert energy, not charge', 'Yes: the second lamp is always dimmer', 'Yes: the lamps use up the current, and none returns to the battery', 'No: current flows only in the wires, not through the lamps'], answer: 0,
            wrong: { 1: 'Both lamps are the same and carry the same current, so both glow the same.', 2: 'The ammeter read 0.25 A after the second lamp too, on the way back to the battery.', 3: 'The current passes through each lamp’s filament; that is what lights it.' },
            why: 'The ammeter read the same before and after each lamp. What the lamps take is energy, converted to light and heat; the charge carries on round, so the current is the same everywhere in series.' },

          { type: 'number', title: 'Where the current divides',
            text: 'In a parallel circuit the current from the battery divides between the branches. Ammeter A1 reads 0.80 A and A2 reads 0.50 A.',
            fig: { type: 'circuit', layout: 'parallel', cells: 2, parts: { m: 'amm', a1: 'lamp', a2: 'amm', b1: 'res:10', b2: 'amm' }, names: { m: 'A1', a2: 'A2', b2: 'A3' }, hideA: ['b2'], static: true },
            ask: 'What does ammeter A3 read?', answer: 0.3, tol: 0.001, unit: 'A',
            hint: 'The current leaving the battery splits at the junction. None of it is lost.',
            why: 'The 0.80 A from the battery splits at the junction and joins again: 0.80 − 0.50 = 0.30 A goes through the lower branch. No charge is lost, so the currents in the branches add up to the current in the main wire.' },

          { type: 'say', title: 'Potential difference',
            text: [`The ${term('potential difference')} (p.d.) across a part is the electrical energy converted into other forms, such as light and heat, for each unit of charge that passes through it. Its SI unit is the ${term('volt')} (V).`, 'It is measured with a voltmeter connected across the part, in parallel with it.'] },

          { type: 'widget', title: 'Place the voltmeter',
            text: 'Tap a part to connect the voltmeter across it.',
            ask: 'Measure the p.d. across a lamp, then across the battery.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'lamp' }, names: { r: 'P', bl: 'Q' }, moveV: true, goal: { seenV: ['lamp', 'cell'] }, solution: { seenV: ['r', 'cell'] } },
            hint: 'Tap one of the lamps, then tap the battery at the top.',
            why: 'Each lamp has 1.50 V across it and the battery 3.00 V: the p.d.s across the two lamps add up to the p.d. of the battery. Each cell gives 1.5 V, so two in series give 3.0 V.' },

          { type: 'choice', title: 'A voltmeter in series',
            text: 'A student connects a voltmeter in series with a lamp, in place of a wire.',
            fig: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'volt' }, static: true },
            ask: 'Why does the lamp not light?',
            options: ['The voltmeter has a very large resistance, so almost no current flows', 'The voltmeter uses up all the current', 'The voltmeter is connected the wrong way round', 'A voltmeter works only across two lamps'], answer: 0,
            wrong: { 1: 'Meters do not use up current. What is a voltmeter built to let through?', 2: 'Reversing a meter changes the sign of its reading, not whether the lamp lights.', 3: 'A voltmeter works across a single part. The trouble is where it has been put.' },
            why: 'A voltmeter is made with a very large resistance, so that it takes almost no current when connected across a part. Put in series, that resistance stops almost all the current. It reads about 3 V because nearly the whole p.d. of the battery is across it.' },

          { type: 'number', title: 'A torch',
            text: 'A torch needs a battery with a p.d. of 6.0 V. It uses 1.5 V cells joined in series.',
            ask: 'How many cells does it need?', answer: 4, unit: 'cells',
            hint: 'Each cell in series adds its p.d. to the battery’s.',
            why: 'Cells in series add their p.d.s: 4 × 1.5 V = 6.0 V.' },
        ],
        takeaways: [
          'Current is the rate of flow of charge, in amperes (A), measured by an ammeter in series; it is the same all round a series circuit.',
          'At a junction the current divides, and the currents in the branches add up to the current from the battery.',
          'The p.d. across a part, in volts (V), is measured by a voltmeter connected across it, in parallel.',
        ],
        say: { prompt: 'In your own words: how do you connect an ammeter and a voltmeter to measure the current through a lamp and the p.d. across it?', ref: 'The ammeter goes in series with the lamp, so that all the current through the lamp passes through it. The voltmeter goes across the lamp, in parallel with it, with one lead on each side of the lamp.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'resist', title: 'Resistance', mins: 8, ideas: ['lp-ivr', 'lp-sp0'],
        goal: 'Describe resistance and its SI unit, and predict how changing a resistance, or adding a resistor in series or in parallel, changes the current.',
        screens: [
          { type: 'widget', title: 'Swap the resistor',
            text: 'The same battery, with a resistor and an ammeter in the loop. Swap the resistor for another.',
            ask: 'Find the resistor that lets the smallest current flow.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'res:10', bl: 'amm' }, edit: ['r'], choices: ['res:5', 'res:10', 'res:20'], goal: { amps: { min: 0.15 } }, solution: { parts: { r: 'res:20' } } },
            hint: 'Try each one and watch the ammeter.',
            why: 'The 20 Ω resistor gives 0.15 A, the 10 Ω resistor 0.30 A and the 5 Ω resistor 0.60 A. With the same battery, the larger the resistance, the smaller the current.' },

          { type: 'say', title: 'Resistance',
            text: [`${term('Resistance')} is a measure of how much a part opposes the flow of current. Its SI unit is the ${term('ohm')} (Ω).`, 'With the same p.d. across it, a part with a larger resistance lets a smaller current through.'] },

          { type: 'choice', title: 'More resistance',
            text: 'A 5 Ω resistor in a circuit gives a current of 0.60 A. It is swapped for a 15 Ω resistor, with the same battery.',
            ask: 'What happens to the current?',
            options: ['It becomes smaller', 'It becomes larger', 'It stays at 0.60 A, since the battery is the same', 'It stops: a larger resistance breaks the circuit'], answer: 0,
            wrong: { 1: 'A larger resistance opposes the current more.', 2: 'The battery is the same, but the circuit now opposes the current more.', 3: 'The circuit is still closed; the resistor only opposes the current more.' },
            why: 'A larger resistance opposes the current more, so less charge flows each second: in fact it falls to 0.20 A, a third of the current for three times the resistance, as the readings on the last screen suggested.' },

          { type: 'widget', title: 'Dim the lamp',
            text: 'A variable resistor is a resistor whose resistance can be changed. Use it to dim the lamp.',
            ask: 'Set the variable resistor so that the ammeter reads 0.20 A.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'var', tl: 'amm' }, var: 0, varMax: 30, goal: { amps: { value: 0.2, tol: 0.004 } }, solution: { var: 9 } },
            hint: 'Turn the resistance up a little at a time and watch the ammeter.',
            why: 'At 9 Ω the ammeter reads 0.20 A. Turning up the resistance lowers the current, and the lamp dims.' },

          { type: 'choice', title: 'The fan’s knob',
            text: 'A table fan’s speed is set by a knob that turns a variable resistor in series with its motor.',
            ask: 'The knob is turned to increase the resistance. What happens?',
            options: ['The current falls, so the fan slows down', 'The current rises, so the fan speeds up', 'The current stays the same, but the fan slows', 'Nothing: resistance affects only lamps'], answer: 0,
            wrong: { 1: 'More resistance opposes the current more.', 2: 'The motor turns because of the current through it. What did more resistance do to the lamp’s current?', 3: 'A motor’s current is opposed by resistance just as a lamp’s is.' },
            why: 'More resistance in series lets less current through the motor, so it turns more slowly, as the lamp dimmed. Variable resistors also set the brightness of some lamps and the volume of some speakers.' },

          { type: 'widget', title: 'One more in series',
            text: 'A 10 Ω resistor and an ammeter in a loop. The dashed box can hold a wire or another 10 Ω resistor.',
            ask: 'Add a second 10 Ω resistor in series, and watch the current.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'res:10', tl: 'amm', bl: 'wire' }, edit: ['bl'], choices: ['wire', 'res:10'], goal: { need: { res: 2 }, amps: { lt: 0.3 } }, solution: { parts: { bl: 'res:10' } } },
            hint: 'Put the resistor in the dashed box.',
            why: 'The current falls from 0.30 A to 0.15 A. In series the current has to pass through both resistors, one after the other, so the circuit opposes it more.' },

          { type: 'widget', title: 'One more in parallel',
            text: 'Now the 10 Ω resistor sits on one branch, with the ammeter beside the battery. The other branch has a gap.',
            ask: 'Add a second 10 Ω resistor on the other branch, and watch the current from the battery.',
            widget: { type: 'circuit', layout: 'parallel', cells: 2, parts: { m: 'amm', a1: 'res:10', b1: 'gap' }, edit: ['b1'], choices: ['gap', 'res:10'], goal: { need: { res: 2 }, amps: { gt: 0.3 } }, solution: { parts: { b1: 'res:10' } } },
            hint: 'Put the resistor in the dashed box on the lower branch.',
            why: 'The current from the battery rises from 0.30 A to 0.60 A. The second resistor gives the current another path, so more charge flows from the battery each second, while each branch still carries 0.30 A.' },

          { type: 'choice', title: 'Brighter in parallel',
            text: 'Two identical lamps are joined to the same battery, first in series, then in parallel.',
            ask: 'In which arrangement do the lamps glow brighter?',
            options: ['In parallel: each lamp has its own path, with the full p.d. of the battery across it', 'In series: the current passes through both lamps', 'The same in both: the battery is the same', 'In series: the lamps are closer to the battery'], answer: 0,
            wrong: { 1: 'In series the current must pass through both lamps, one after the other. Is that more resistance or less?', 2: 'The battery is the same, but the paths are not.', 3: 'Distance along the wire makes no difference here. What does each arrangement do to the current?' },
            why: 'In parallel each lamp is on its own branch with the full 3.0 V across it, and takes 0.50 A, as it would alone. In series the lamps share the 3.0 V and the current is only 0.25 A, so both glow dimly.' },

          { type: 'choice', title: 'Switching on at home',
            text: 'In a home, appliances are connected in parallel to the mains supply.',
            ask: 'As more appliances are switched on, what happens to the current in the main cable?',
            options: ['It increases, since each appliance adds another path', 'It decreases, since the current is shared among more appliances', 'It stays the same, since the supply is the same', 'It increases only if the appliances are in series'], answer: 0,
            wrong: { 1: 'Each appliance still takes its own current. Where does all that current come from?', 2: 'The supply’s p.d. is the same, but there are more paths.', 3: 'Adding parts in series lowers the current. Which arrangement raised it on the apparatus?' },
            why: 'Each appliance switched on adds another branch, so more current flows in the main cable. Too many at once can make that current dangerously large; that is overloading, which returns under safety.' },
        ],
        takeaways: [
          'Resistance, in ohms (Ω), measures how much a part opposes the current; with the same battery, more resistance means less current.',
          'A variable resistor changes the current, as in a fan’s speed control.',
          'Adding a resistor in series lowers the current; adding one in parallel gives another path and raises the current from the battery.',
        ],
        say: { prompt: 'In your own words: why does adding a resistor in parallel increase the current from the battery, when adding it in series decreases it?', ref: 'In series the current must pass through both resistors, so the circuit opposes it more and the current falls. In parallel the new resistor is another path, so more charge flows from the battery each second and the current rises.' },
      },
    ],

    keyIdeas: [
      { id: 'closed', text: 'Current flows only round a <b>closed circuit</b>, an unbroken loop from one terminal of the battery to the other. A break anywhere in a series circuit stops the current everywhere in it.', say: 'When does current flow in a circuit, and what happens when a series circuit is broken?' },
      { id: 'parallel', text: 'In a <b>parallel circuit</b> each branch has its own path to the battery, so one branch can be switched off or broken while the others still work.', say: 'Why are the lamps in a home connected in parallel?' },
      { id: 'current', text: '<b>Electric current</b> is the rate of flow of electric charge. Its SI unit is the ampere (A), and it is measured with an ammeter connected in series.', say: 'What is electric current, what is its SI unit, and how is it measured?' },
      { id: 'pd', text: 'The <b>potential difference</b> across a part is the electrical energy converted into other forms for each unit of charge that passes through it. Its SI unit is the volt (V), and it is measured with a voltmeter connected across the part.', say: 'What is potential difference, what is its SI unit, and how is it measured?' },
      { id: 'resistance', text: '<b>Resistance</b> is a measure of how much a part opposes the current. Its SI unit is the ohm (Ω); with the same p.d., a larger resistance gives a smaller current.', say: 'What is resistance, and what does more resistance do to the current from the same battery?' },
      { id: 'sp', text: 'Adding a resistor <b>in series</b> lowers the current; adding one in parallel gives the current another path and raises the current from the battery.', say: 'How does adding a resistor in series, or in parallel, change the current from the battery?' },
    ],

    glossary: [
      { term: 'closed circuit', def: 'An unbroken loop from one terminal of a battery, through the parts, back to the other, round which current flows.' },
      { term: 'open circuit', def: 'A circuit with a break in it, such as a gap or an open switch, so that no current flows.' },
      { term: 'battery', def: 'Two or more cells joined together. Cells in series add their potential differences.' },
      { term: 'series circuit', def: 'A circuit in which the parts are joined one after another in a single loop, so the same current passes through each.' },
      { term: 'parallel circuit', def: 'A circuit in which the parts are on separate branches, each with its own path to the battery.' },
      { term: 'electric current', def: 'The rate of flow of electric charge. Its SI unit is the ampere (A).' },
      { term: 'ammeter', def: 'A meter that measures current, connected in series.' },
      { term: 'potential difference', def: 'The electrical energy converted into other forms for each unit of charge passing through a part. Its SI unit is the volt (V).' },
      { term: 'voltmeter', def: 'A meter that measures potential difference, connected across a part, in parallel with it.' },
      { term: 'resistance', def: 'A measure of how much a part opposes the flow of current. Its SI unit is the ohm (Ω).' },
      { term: 'variable resistor', def: 'A resistor whose resistance can be changed, used to control the current in a circuit.' },
    ],

    quiz: [
      { type: 'choice', lesson: 'circuit',
        text: 'Both wires from a lamp are joined to the positive terminal of a cell.',
        ask: 'Does the lamp light?',
        options: ['No: there is no closed loop from one terminal to the other', 'Yes: the positive terminal supplies the current', 'Yes, but dimly, since only one terminal is used', 'Only if a switch is added'], answer: 0,
        why: 'Current flows only round a closed circuit, from one terminal of the cell, through the lamp, to the other terminal. With both wires on the same terminal there is no such loop.' },
      { type: 'choice', lesson: 'circuit',
        text: 'Lamps P and Q are on separate branches. Switch S1 is beside the battery and switch S2 is in the branch with Q.',
        fig: { type: 'circuit', layout: 'parallel', cells: 2, parts: { m: 'swc', a1: 'lamp', b1: 'lamp', b2: 'swc' }, names: { m: 'S1', a1: 'P', b1: 'Q', b2: 'S2' }, static: true },
        ask: 'Which switch, opened on its own, turns off both lamps?',
        options: ['S1', 'S2', 'Either switch', 'Neither: lamps in parallel cannot both be switched off'], answer: 0,
        why: 'S1 is in the part of the circuit that carries the current for both branches, so opening it turns off both lamps. S2 breaks only the branch with Q.' },
      { type: 'choice', lesson: 'circuit',
        text: 'A string of fairy lights all go out when one bulb is taken out.',
        ask: 'How are the bulbs connected?',
        options: ['In series', 'In parallel', 'Half in series and half in parallel', 'It depends on the battery'], answer: 0,
        why: 'Taking out one bulb breaks the circuit, and every bulb goes out, so they share a single loop: they are in series. In parallel the other bulbs would stay lit.' },
      { type: 'choice', lesson: 'current',
        text: 'A student wants to measure the current through a lamp.',
        ask: 'How should the ammeter be connected?',
        options: ['In series with the lamp, so all its current passes through the ammeter', 'Across the lamp, in parallel with it', 'Either way gives the same reading', 'Across the battery'], answer: 0,
        why: 'An ammeter measures the current that passes through it, so it goes in series with the lamp. A voltmeter is the meter connected across a part.' },
      { type: 'number', lesson: 'current',
        text: 'In a parallel circuit with two branches, the current from the battery is 1.20 A. One branch carries 0.45 A.',
        ask: 'What current flows in the other branch?', answer: 0.75, tol: 0.001, unit: 'A',
        why: 'The current divides at the junction, and the branches add up to the current from the battery: 1.20 − 0.45 = 0.75 A.' },
      { type: 'number', lesson: 'current',
        text: 'A battery is made of three 1.5 V cells joined in series.',
        ask: 'What is the p.d. of the battery?', answer: 4.5, tol: 0.01, unit: 'V',
        why: 'Cells in series add their p.d.s: 3 × 1.5 V = 4.5 V.' },
      { type: 'choice', lesson: 'resist',
        text: 'The same battery is used first with a 4 Ω resistor, then with a 12 Ω resistor.',
        ask: 'Which gives the larger current, and why?',
        options: ['The 4 Ω resistor: it opposes the current less', 'The 12 Ω resistor: it has more ohms to carry the current', 'Both the same: the battery decides the current', 'Neither: a resistor stops the current'], answer: 0,
        why: 'Resistance opposes the current, so with the same battery the smaller resistance, 4 Ω, lets the larger current through.' },
      { type: 'choice', lesson: 'resist',
        text: 'A variable resistor in series with a lamp is turned up from 2 Ω to 8 Ω.',
        ask: 'What happens?',
        options: ['The current falls and the lamp dims', 'The current rises and the lamp brightens', 'The current stays the same', 'The lamp goes out at once'], answer: 0,
        why: 'More resistance in series opposes the current more, so less current flows and the lamp glows less brightly. It still lights, though less brightly.' },
      { type: 'choice', lesson: 'resist',
        text: 'A 10 Ω resistor on its own gives a current of 0.30 A. A second 10 Ω resistor is added in parallel with it, with the same battery.',
        ask: 'What happens to the current from the battery?',
        options: ['It becomes larger than 0.30 A', 'It becomes smaller than 0.30 A', 'It stays at 0.30 A', 'It falls to zero'], answer: 0,
        why: 'The second resistor gives the current another path, so more charge flows from the battery each second: the current doubles, to 0.60 A. Added in series instead, it would have fallen.' },
    ],

    simulate: [
      { title: 'A circuit of your own', intro: 'Tap a dashed box to change what is in it, add cells, and turn a variable resistor if you add one.',
        widget: { type: 'circuit', layout: 'series', cells: 2, cellsCtl: [1, 4], parts: { tl: 'sw', r: 'lamp', br: 'amm' }, edit: ['tl', 'r', 'br', 'bl', 'l'], choices: ['wire', 'gap', 'lamp', 'sw', 'res:10', 'var', 'amm', 'volt'], flow: true },
        prompts: ['Add a second lamp in series. What happens to the current, and to each lamp?', 'Put the voltmeter in place of a wire. Why does nothing work?', 'Make a circuit of wires and the ammeter only. Why is a short circuit dangerous?'] },
      { title: 'Two branches', intro: 'A battery with a main wire and two branches. Change any part.',
        widget: { type: 'circuit', layout: 'parallel', cells: 2, cellsCtl: [1, 4], parts: { m: 'amm', a1: 'lamp', a2: 'swc', b1: 'lamp', b2: 'swc' }, edit: ['m', 'a1', 'a2', 'b1', 'b2'], choices: ['wire', 'gap', 'lamp', 'sw', 'res:10', 'amm'], flow: true },
        prompts: ['Open each switch in turn. Which lamps go out?', 'Put an ammeter in each branch. How do their readings compare with the one beside the battery?', 'Swap a lamp for a wire. Why do both lamps go out?'] },
      { title: 'Measure the p.d.', intro: 'Tap any part to connect the voltmeter across it.',
        widget: { type: 'circuit', layout: 'series', cells: 2, cellsCtl: [1, 4], parts: { r: 'lamp', bl: 'res:10', tl: 'amm' }, moveV: true, v: 'r', flow: true },
        prompts: ['How do the p.d.s across the lamp and the resistor compare with the battery’s?', 'Add a cell. What happens to each reading?', 'Which part has the larger p.d. across it? Which has the larger resistance?'] },
    ],
  });
})();
