/* =========================================================
   Physics · Electrical systems · Lower Secondary
   Unit: circuits and their symbols; current and potential
   difference; resistance, fixed and variable, and resistors in
   series and in parallel; the heating, magnetic and chemical
   effects of a current; using electricity safely; power, the
   kilowatt hour and the bill.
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
   The effects of a current and safety: the heater, electromagnet and
   fuse widgets (widgets/elec.js) use modelled numbers: a 2 Ω coil in
   100 g of water with no heat lost in 2 minutes; 3 clips held for each
   ampere for each 20 turns, illustrative; appliance currents for
   typical powers on the 230 V mains, rounded, and a fuse that melts as
   soon as the current passes its rating (a real one takes a little
   more, for a short time). That more turns or more current make an
   electromagnet stronger goes a little beyond the syllabus wording,
   which asks for the applications of the effect. Choosing a fuse just
   above the normal current is Sec 3 and 4 (practical electricity) and
   is used once, with the numbers shown; live, neutral and earth wires
   and earthing are Sec 3 and 4 and are not named. Nichrome is named as
   the usual wire of a heating element. The chemical effect reuses the
   electroplating apparatus from Chemical changes, where the terminals
   are not named.
   Power and the bill: power is the energy converted each second, in
   watts, and is related to output (heat each second, light from a lamp
   of the same kind); P = VI is Sec 3 and 4 and is not used. The kettle
   widget warms 1 litre of water by 70 °C with no heat lost (294 000 J);
   the bill uses typical powers, rounded, a fridge's 50 W as an average
   because it switches itself on and off, LED and filament lamps of 9 W
   and 60 W taken to give the same light, and a supposed price of 30
   cents a kWh (the real price changes every three months). The cost in
   kilowatt hours is starred (optional for G2), taught here for G3. The
   energy label's ticks and setting an air conditioner to 25 °C are named
   as ways to use less, under the values outcome.
   Investigations: A longer wire (wirerig) and Side by side, or end to
   end? (resrig) serve the two starred practices, varying resistance and
   the series or parallel arrangement of fixed resistors, without V = IR.
   Both rigs are modelled, not measured, on the circuit lessons' cells of
   1.5 V with no resistance of their own: a nichrome wire of 10 Ω for each
   metre (current = 30 ÷ length in cm) and 10 Ω resistors, each reading
   with a small fixed error. That a wire's resistance is in proportion to
   its length, and the inverse and direct proportions themselves, go
   beyond the syllabus wording; they come from his own readings, and the
   one screen that works out a wire's ohms says so. A real wire warms and
   its resistance rises, which is left out; the clip is kept to 20 cm or
   more, and the switch opened between readings, as in a school lab.
   How strong is an electromagnet? (magrig) and Warm it with a current
   (coilrig) put two of the effects to work. The clips are modelled as
   0.15 for each ampere for each turn, the electromagnet widget's rule,
   with the scatter of real counts; a real nail stops getting stronger
   once strongly magnetised, which is left out. That more turns or more
   current make an electromagnet stronger goes a little beyond the
   syllabus wording, as in the lesson. The coil is the heater widget's 2 Ω
   coil on three cells (about 10 W) in a covered polystyrene cup, with no
   heat lost; a real line bends a little as the water grows warmer than
   the room. That twice the water warms half as fast is shown, not named
   as heat capacity, which is Sec 3 and 4.
   Interactives are in widgets/circuits.js and widgets/elec.js; the rigs
   are in widgets/rigs.js.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;
  const m = (s) => `<span class="m">${s}</span>`;
  const sn = (v, dp = 1) => { const r = +v.toFixed(dp); return (r < 0 ? '−' : '') + Math.abs(r).toFixed(dp); };
  const fitOf = (lab, k) => (lab && lab.fit ? lab.fit : { m: k, c: 0 });

  window.Studio.topic({
    id: 'p-elec', subject: 'physics', floor: 1,
    unit: 'Lower Sec: circuits, current, potential difference, resistance, the effects of a current, safety, and power',
    blurb: 'Every electrical device is a system of parts that work only together, in a closed circuit. This unit reads and builds circuit diagrams, measures current and potential difference with real meter readings, finds what resistance does to the current, puts its three effects to work, keeps it safe at home, and works out what it costs.',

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
            options: ['They are in series, so the break opens the only loop', 'Q used up all of the current in the circuit before it broke', 'The battery went flat at the moment when Q broke', 'P needs the light from Q in order to work'], answer: 0,
            wrong: { 1: 'Current is not used up by a lamp. What does a break do to a single loop?', 2: 'The battery is still 3.0 V. Is there a path for the current?', 3: 'Lamps do not light each other. Follow the loop from the battery round to the other end.' },
            why: 'A series circuit has only one path, so a break anywhere in it stops the current everywhere, and P goes off too. On its own branch of a parallel circuit, P would have stayed lit.' },

          { type: 'choice', title: 'Lights at home',
            text: 'The lamps in a home are connected in parallel, each with its own switch.',
            ask: 'Why are they in parallel and not in series?',
            options: ['Each can be switched on and off without the others', 'Parallel circuits need no switches at all', 'Lamps in parallel use no energy until switched on', 'A series circuit cannot carry the current a lamp needs'], answer: 0,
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
            options: ['No: the current is the same all round a series circuit', 'Yes: the second lamp is always dimmer', 'Yes: the lamps use up the current, and none returns to the battery', 'No: current flows only in the wires, not through the lamps'], answer: 0,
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
            nocheck: true, text: 'Tap a part to connect the voltmeter across it.',
            ask: 'Measure the p.d. across a lamp, then across the battery.',
            widget: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'lamp' }, names: { r: 'P', bl: 'Q' }, moveV: true, goal: { seenV: ['lamp', 'cell'] }, solution: { seenV: ['r', 'cell'] } },
            hint: 'Tap one of the lamps, then tap the battery at the top.',
            why: 'Each lamp has 1.50 V across it and the battery 3.00 V: the p.d.s across the two lamps add up to the p.d. of the battery. Each cell gives 1.5 V, so two in series give 3.0 V.' },

          { type: 'choice', title: 'A voltmeter in series', guess: true,
            text: 'A student connects a voltmeter in series with a lamp, in place of a wire. The lamp does not light. Part of the reason comes in the next lesson, so this one is a guess.',
            fig: { type: 'circuit', layout: 'series', cells: 2, parts: { r: 'lamp', bl: 'volt' }, static: true },
            ask: 'Why do you think the lamp does not light?',
            options: ['The voltmeter has a very large resistance, so almost no current flows', 'The voltmeter uses up all the current', 'The voltmeter is connected the wrong way round', 'A voltmeter works only across two lamps'], answer: 0,
            wrong: { 1: 'Meters do not use up current. What is a voltmeter built to let through?', 2: 'Reversing a meter changes the sign of its reading, not whether the lamp lights.', 3: 'A voltmeter works across a single part. The trouble is where it has been put.' },
            why: 'Resistance, the idea of the next lesson, measures how much a part opposes the current. A voltmeter is made with a very large resistance, so that it takes almost no current when connected across a part. Put in series, that resistance stops almost all the current. It reads about 3 V because nearly the whole p.d. of the battery is across it.' },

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
            options: ['In parallel: each has the battery’s full p.d. across it', 'In series: the same current has to pass through both lamps', 'The same in both: the battery is the same', 'In series: the lamps are closer to the battery'], answer: 0,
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
      /* ---------------- 4 ---------------- */
      {
        id: 'effects', title: 'Three effects of a current', mins: 7, ideas: ['lp-heat', 'lp-magfx'],
        goal: 'Describe the heating, magnetic and chemical effects of an electric current, and name a use of each.',
        screens: [
          { type: 'widget', title: 'Warm the water',
            text: 'A coil of wire sits in 100 g of water at 30.0 °C, joined to a battery and a switch. Switch on for 2 minutes and read the thermometer.',
            ask: 'Warm the water by at least 2 °C in the 2 minutes.',
            widget: { type: 'heater', cells: 1, goal: { rise: 2 }, solution: 3 },
            hint: 'A larger current heats the coil more. What makes the current in the coil larger?',
            why: 'With three or four cells the current is larger, and the water warms by 2.9 °C or 5.1 °C in the same 2 minutes. A current heats the wire it passes through, and the wire heats the water.' },
          { type: 'say', title: 'The heating effect',
            text: [`A current heats any wire it passes through. This is the ${term('heating effect')} of a current.`, 'The heating elements in kettles, irons, rice cookers, toasters and hair dryers are coils of wire, often of nichrome, an alloy of nickel and chromium. It is chosen because it has a high resistance and does not melt or burn away when red hot.', 'A filament lamp works the same way: its thin coil of wire becomes white hot and gives out light.'] },
          { type: 'choice', title: 'Not for heat',
            text: 'Each of these appliances uses an electric current.',
            ask: 'In which one is heating not the main job of the current?',
            options: ['An electric fan', 'An electric kettle', 'A clothes iron', 'A toaster'], answer: 0,
            wrong: { 1: 'A kettle’s element is a coil of wire that heats the water. Which appliance turns the current into movement?', 2: 'An iron’s plate is heated by a coil of wire inside it. Which appliance would do its job just as well if its wires stayed cool?', 3: 'A toaster’s glowing wires brown the bread. Which appliance moves air?' },
            why: 'A fan’s motor converts the electrical energy mainly into kinetic energy. Its wires still warm a little, since every current heats the wire it passes through, but that heat is wasted.' },
          { type: 'widget', title: 'Pick up the clips',
            text: 'An iron nail with a coil of insulated wire round it hangs over a dish of paper clips.',
            ask: 'Make it hold at least 9 clips, then switch off.',
            widget: { type: 'emagnet', cells: 1, turns: 20, turnsCtl: true, cellsCtl: [1, 3], goal: { clips: 9, drop: true }, solution: { cells: 3 } },
            hint: 'A larger current in the coil, or more turns of wire, makes a stronger magnet.',
            why: 'With a larger current or more turns the nail holds more clips, and when the current stops the clips fall. The coil and nail make a magnet only while the current flows.' },
          { type: 'choice', title: 'The scrapyard crane',
            text: 'A crane in a scrapyard lifts old cars with a large electromagnet instead of a hook.',
            ask: 'Why is an electromagnet better than a permanent magnet here?',
            options: ['It can be switched off to drop the load where it is wanted', 'It is always stronger than any permanent magnet', 'It attracts aluminium as well as iron', 'It needs no electricity once it has picked up the load'], answer: 0,
            wrong: { 1: 'Some permanent magnets are very strong. What can an electromagnet do that a permanent magnet cannot?', 2: 'Aluminium is not attracted by either kind of magnet. What happened to the clips when you opened the switch?', 3: 'The clips fell as soon as the current stopped. What does that tell you?' },
            why: 'An electromagnet is magnetic only while the current flows. The operator switches it on to lift the scrap, and off to drop it in the right place.' },
          { type: 'say', title: 'The magnetic effect',
            text: [`A current in a coil of wire makes it a magnet. With an iron core inside, it is an ${term('electromagnet')}: magnetic while the current flows, and not when it stops. This is the ${term('magnetic effect')} of a current.`, 'A larger current, or more turns in the coil, makes it stronger.', 'Electromagnets work scrapyard cranes, electric bells and magnetic door locks, and the same effect turns the motors in fans and washing machines.'] },
          { type: 'widget', title: 'Coat the key',
            nocheck: true, text: 'An iron key and a copper strip stand in copper sulfate solution, joined to a cell. You met this in Chemical changes.',
            ask: 'Switch on, and leave the current on until the key is coated.',
            widget: { type: 'plate', goal: { coat: true } },
            hint: 'Switch on, and wait until the key has changed colour all over.',
            why: 'Copper leaves the strip and coats the key. The current has caused a chemical change.' },
          { type: 'say', title: 'The chemical effect',
            text: [`A current passed through some liquids causes a chemical change. This is the ${term('chemical effect')} of a current.`, `${term('Electroplating')} uses it to coat an object with a thin layer of another metal: chromium on taps and bicycle handlebars, which stays shiny and does not rust, or gold on jewellery.`, 'A current also breaks water down into hydrogen and oxygen, as Experimental chemistry showed.'] },
          { type: 'sort', title: 'Which effect?',
            ask: 'Sort each use by the effect of a current it depends on.',
            bins: ['Heating', 'Magnetic', 'Chemical'],
            items: [['A rice cooker', 0], ['An electric bell', 1], ['A gold plated ring', 2], ['A scrapyard crane', 1], ['A toaster', 0], ['A chromium plated tap', 2]],
            hint: 'Ask what the current does: makes something hot, makes a magnet, or causes a chemical change.',
            why: 'A rice cooker and a toaster heat food with coils of wire. A bell and a crane use electromagnets. Gold and chromium are put on by electroplating, a chemical change.' },
        ],
        takeaways: [
          'A current heats the wire it passes through: the heating effect, used in kettles, irons and rice cookers.',
          'A current in a coil makes a magnet that can be switched on and off: the magnetic effect, used in cranes, bells and motors.',
          'A current through some liquids causes a chemical change: the chemical effect, used in electroplating.',
        ],
        say: { prompt: 'In your own words: name the three effects of an electric current, with one use of each.', ref: 'A current heats the wire it passes through, which is used in a kettle’s heating element. A current in a coil makes an electromagnet, which a scrapyard crane uses because it can be switched off to drop its load. A current through a solution can cause a chemical change, which is used to electroplate a key with copper.' },
      },
      /* ---------------- 5 ---------------- */
      {
        id: 'safety', title: 'Using electricity safely', mins: 7, ideas: ['lp-heat'],
        goal: 'State how changes to an electrical system can cause hazards, and the precautions that keep electricity at home safe.',
        screens: [
          { type: 'widget', title: 'One cord, many plugs',
            text: 'An extension cord has three sockets and a 13 A fuse in its plug. Plug appliances in and watch the current in the cable.',
            ask: 'What happens when the appliances take more than 13 A? Find out.',
            widget: { type: 'fuse', offer: ['kettle', 'dryer', 'cooker', 'tv', 'fan'], fuse: 13, goal: { blow: true }, solution: { plugged: ['kettle', 'dryer'] } },
            hint: 'Each appliance adds its own current. Which two together take more than 13 A?',
            why: 'The kettle and the hair dryer together take 16.1 A. The fuse’s thin wire heats up and melts, breaking the circuit before the cable can overheat.' },
          { type: 'say', title: 'Overloading and the fuse',
            text: [`Each appliance plugged in is another branch in parallel, so the current in the cable is their total. Too many at once is ${term('overloading')}: the large current heats the cable, and it could start a fire.`, `A ${term('fuse')} is a short, thin wire in the plug. If the current rises above the fuse’s rating, the wire melts and breaks the circuit. (A real fuse can carry a little more than its rating for a while; the fuses here melt at once.)`, `A ${term('circuit breaker')} does the same job: it is a switch that turns itself off, and it can be reset instead of replaced. Homes have them in a box called the distribution board.`] },
          { type: 'choice', title: 'A wire for a fuse',
            text: 'The fuse in this plug kept melting, so someone replaced it with a piece of thick wire.',
            fig: { type: 'fuse', plugged: ['kettle', 'dryer', 'tv'], fuse: 'wire', static: true },
            ask: 'What is the hazard now?',
            options: ['Nothing breaks the circuit, so it can start a fire', 'The appliances stop working as soon as they are switched on', 'The current falls, so the appliances run slowly', 'There is no hazard: a thicker wire is stronger'], answer: 0,
            wrong: { 1: 'The appliances still work. Look at the current in the cable: what is the cable made for?', 2: 'The current is the total for the three appliances, 16.5 A. What does that do to a cable made for 13 A?', 3: 'A thick wire does not melt. So what stops the current when it is too large?' },
            why: 'With a thick wire in place of the fuse, 16.5 A flows in a cable made for 13 A, and nothing breaks the circuit, so the cable overheats. A fuse that keeps melting is a warning to find the cause, not a reason to remove the fuse.' },
          { type: 'widget', title: 'The right fuse',
            text: 'A thin extension cord, made for 5 A, powers a rice cooker and a fan.',
            ask: 'Fit the fuse that keeps the cord safe and still lets both work.',
            widget: { type: 'fuse', plugged: ['cooker', 'fan'], offer: false, fuses: [3, 5, 13], fuse: null, cord: 5, goal: { fuse: 5 }, solution: { fuse: 5 } },
            hint: 'The fuse must not melt in normal use, but it should melt before the current is too large for the cord.',
            why: 'The appliances take 3.3 A, so a 3 A fuse melts in normal use. A 13 A fuse would let up to 13 A through a cord made for 5 A. The 5 A fuse is just above the normal current, so it protects the cord.' },
          { type: 'choice', title: 'Wet hands',
            text: 'Ravi has just washed his hands and reaches for a light switch.',
            ask: 'Why should he dry his hands first?',
            options: ['Tap water conducts, so he could get a shock', 'Water makes the switch rust at once', 'Wet hands make the lamp flicker', 'Water stops the current, so the switch will not work'], answer: 0,
            wrong: { 1: 'Rusting takes days. What could the water do to him straight away?', 2: 'The lamp is not the danger. What can tap water carry?', 3: 'Tap water has substances dissolved in it. Does that make it a conductor or an insulator?' },
            why: 'Tap water has substances dissolved in it, so it conducts electricity. If water gets into the switch, a current could pass through his body: an electric shock.' },
          { type: 'multi', title: 'A worn cord',
            text: 'The plastic covering on an iron’s cord has worn through, and the metal wires inside show. If the two bare wires touch, the current can take a path with almost no resistance: a short circuit.',
            ask: 'Which hazards does this cause? Choose every one.',
            options: ['Touching a bare wire could give an electric shock', 'A short circuit could make a very large current and start a fire', 'The iron uses less electricity than it did when it was new', 'The fuse can no longer melt, however large the current'], answers: [0, 1],
            hint: 'The plastic is an insulator. What does it stop, and what could happen without it?',
            why: 'The plastic insulation keeps the current inside the wires. Without it, a hand could complete a path through the body, or the two wires could touch and make a short circuit. The cord should be replaced, not taped.' },
          { type: 'multi', title: 'Safe at home',
            ask: 'Which of these keep electricity at home safe? Choose every one.',
            options: ['Switch off and unplug an appliance before cleaning it', 'Keep appliances and cords away from water', 'Replace a cord whose covering is damaged', 'Plug a kettle, an iron and a heater into one adaptor', 'Pull a plug out by its cord'], answers: [0, 1, 2],
            hint: 'For each one, ask: could it cause a shock, overheating or damage to the insulation?',
            why: 'Unplugging before cleaning, keeping water away and replacing damaged cords prevent shocks. Three high power appliances on one adaptor overload it, and pulling by the cord can loosen the wires inside the plug.' },
          { type: 'choice', title: 'The lights go off',
            text: 'The oven, the kettle and a heater are on together, and the lights and sockets in the kitchen go off. At the distribution board, one switch has flipped down.',
            ask: 'What happened, and what should be done?',
            options: ['It was overloaded; switch some appliances off, then reset it', 'The lamps all broke at once; replace every one of them', 'The supply to the whole street was cut; wait for it to return', 'The circuit breaker is faulty; tape it in the on position'], answer: 0,
            wrong: { 1: 'The sockets went off too, not only the lamps. What turns a whole circuit off at once?', 2: 'Only the kitchen went off. What in the home switches off one circuit?', 3: 'Taping it on would stop it protecting the wiring. Why did it switch off?' },
            why: 'Three high power appliances together took too large a current, so the circuit breaker switched off, as a fuse would melt. Switching some off first and then resetting the breaker is safe.' },
        ],
        takeaways: [
          'Overloading a socket or cable makes a large current that heats the cable and can start a fire.',
          'A fuse melts, and a circuit breaker switches off, when the current is too large, breaking the circuit.',
          'Water, damaged insulation and a wire in place of a fuse are hazards; dry hands, sound cords, the right fuse and not overloading keep electricity safe.',
        ],
        say: { prompt: 'In your own words: how does a fuse protect a cable from overheating?', ref: 'If too many appliances are plugged in, or there is a fault, the current becomes larger than the fuse’s rating. The fuse’s thin wire heats up and melts, which breaks the circuit, so the current stops before the cable can overheat and start a fire.' },
      },
      {
        id: 'power', title: 'Power and the bill', mins: 8, ideas: ['lp-kwh'],
        goal: 'Explain what power is and relate it to an appliance’s output, state its SI unit, work out the cost of using appliances in kilowatt hours, and name ways to use less.',
        screens: [
          { type: 'widget', title: 'Which kettle boils first?',
            text: 'Three kettles each boil 1 litre of water from 30 °C. They differ only in their power, printed on the base in watts (W).',
            ask: 'Find the kettle that boils the water within 2.5 minutes.',
            widget: { type: 'boil', powers: [1000, 1500, 2200], power: 1000, goal: { within: 150 }, solution: 2200 },
            hint: 'Every kettle must convert the same energy to boil this water. Which one converts it fastest?',
            why: 'The 2200 W kettle boils it in 2 min 14 s. Each kettle converts about 294 000 J into heat to boil this water; the one with more power converts it faster.' },
          { type: 'say', title: 'Power',
            text: [`${term('Power')} is the rate at which energy is converted: the energy converted each second. Its SI unit is the ${term('watt')} (W). One watt is one joule converted each second.`, 'A 2200 W kettle converts 2200 J of electrical energy into heat every second; a 1000 W kettle converts 1000 J. Both must convert the same energy to boil the same water, so the 1000 W kettle takes longer.', `So power tells you an appliance’s output each second: more heat from a heater, more light from a lamp of the same kind, a faster motor. A ${term('kilowatt')} (kW) is 1000 W.`] },
          { type: 'number', title: 'Each second',
            text: 'A lamp converts 1200 J of electrical energy in 20 s.',
            ask: 'What is its power?', answer: 60, tol: 0.01, unit: 'W',
            hint: 'Power is the energy converted each second. How many joules does it convert in one second?',
            why: 'Power is the energy converted each second: 1200 J ÷ 20 s = 60 J each second, so the power is 60 W.' },
          { type: 'choice', title: 'Two hair dryers',
            text: 'Two hair dryers are the same in every way except their power: one is 1000 W, the other 2000 W.',
            ask: 'Which statement is right?',
            options: ['The 2000 W dryer gives out twice as much heat each second', 'The 2000 W dryer takes twice as long to dry the same hair', 'Both give out the same heat each second; the power is only a label', 'The 1000 W dryer is hotter, because it converts its energy more slowly'], answer: 0,
            wrong: { 1: 'It converts 2000 J each second, against 1000 J. Would that dry the hair faster or slower?', 2: 'A watt is a joule converted each second. What does twice the watts mean for the heat each second?', 3: 'Converting energy more slowly means less heat each second, not more. Which dryer converts more each second?' },
            why: 'Power is the energy converted each second, so the 2000 W dryer converts twice as much electrical energy into heat each second, and dries the same hair in about half the time.' },
          { type: 'say', title: 'The kilowatt hour',
            text: [`Electricity is sold by the ${term('kilowatt hour')} (kWh): the energy a 1 kW appliance converts in 1 hour.`, 'Energy in kWh = power in kW × time in hours. A 1000 W air conditioner is 1 kW, so 3 hours of it uses 1 × 3 = 3 kWh.', 'The bill charges for each kWh: cost = energy in kWh × the price of 1 kWh.', 'One kWh is a lot of joules: 1000 J each second for 3600 seconds, 3 600 000 J. That is why a bill does not count in joules.'] },
          { type: 'number', title: 'Fifteen minutes a day',
            text: 'A 2200 W kettle is used for 15 minutes each day.',
            ask: 'How much energy does it use each day, in kWh?', answer: 0.55, tol: 0.001, unit: 'kWh',
            hint: 'Write the power in kilowatts and the time in hours first. What fraction of an hour is 15 minutes?',
            why: '2200 W is 2.2 kW, and 15 minutes is 0.25 hours: 2.2 × 0.25 = 0.55 kWh a day.' },
          { type: 'number', title: 'One night’s cooling',
            text: 'A 1000 W air conditioner runs for 8 hours a night. Take the price of 1 kWh as 30 cents.',
            ask: 'What does one night cost?', answer: 240, tol: 0.01, unit: 'cents',
            hint: 'Find the energy in kWh first, then multiply by the price of 1 kWh.',
            why: '1000 W is 1 kW, so 8 hours use 1 × 8 = 8 kWh. At 30 cents a kWh that is 8 × 30 = 240 cents, or $2.40, every night.' },
          { type: 'widget', title: 'The monthly bill',
            text: 'A family’s main appliances, and how long each is used a day. The fridge stays on all day (it switches itself on and off, so 50 W is its average), and the kettle is used for 15 minutes.',
            ask: 'Bring the bill for 30 days under $75, taking 1 kWh as 30 cents.',
            widget: { type: 'bill', goal: { under: 75 }, solution: { hours: { ac: 5 }, lamp: 'led' } },
            hint: 'Which appliance uses the most energy each day? Could anything do the same job with less power?',
            why: 'The air conditioner uses the most energy, because of its power and its long hours. Fewer hours with it, and LED lamps that give the same light with 9 W in place of 60 W, bring the bill down without switching off the fridge.' },
          { type: 'choice', title: 'Power is not energy',
            text: 'A 2000 W kettle boils water for 3 minutes. A 10 W LED lamp is left on for 10 hours.',
            ask: 'Which converts more electrical energy?',
            options: ['Both the same: 0.1 kWh each', 'The kettle: its power is 200 times larger', 'The lamp: it is on for much longer', 'Neither: a lamp converts no energy'], answer: 0,
            wrong: { 1: 'Power is how fast. How long is the kettle on? Work out kW × hours for each.', 2: 'Time matters, but so does power. Work out kW × hours for each.', 3: 'A lamp converts electrical energy into light and heat. Work out kW × hours for each.' },
            why: 'The kettle: 2 kW × 0.05 h = 0.1 kWh. The lamp: 0.01 kW × 10 h = 0.1 kWh. The energy used depends on the power and on how long the appliance is on.' },
          { type: 'multi', title: 'Use less at home',
            text: 'Most of Singapore’s electricity is made by burning natural gas, which gives out carbon dioxide.',
            ask: 'Which of these reduce the electrical energy a home uses? Choose all that are right.',
            options: ['Switching appliances off at the wall instead of leaving them on standby', 'Setting the air conditioner to 25 °C, with a fan to move the air', 'Choosing appliances with more ticks on the energy label', 'Leaving the fridge door open to cool the kitchen', 'Boiling a full kettle when only one cup is needed'], answers: [0, 1, 2],
            why: 'Standby still uses energy, a warmer setting makes the air conditioner run less, and more ticks on the energy label mean less energy for the same job. An open fridge door makes its motor run much more, and boiling water that is not needed wastes the energy that heated it.' },
        ],
        takeaways: [
          'Power is the energy converted each second, in watts (W): an appliance of higher power gives more output each second.',
          'Energy in kWh = power in kW × time in hours, and the cost = kWh used × the price of 1 kWh.',
          'Fewer hours, lower power and more efficient appliances, such as LED lamps, use less energy and cost less.',
        ],
        say: { prompt: 'In your own words: what does it mean that a kettle’s power is 2200 W, and how would you work out what it costs to run?', ref: 'A power of 2200 W means the kettle converts 2200 J of electrical energy into heat every second. To find the cost, write the power as 2.2 kW, multiply by the hours it is used to get the energy in kWh, and multiply that by the price of 1 kWh.' },
      },
    ],

    keyIdeas: [
      { id: 'closed', text: 'Current flows only round a <b>closed circuit</b>, an unbroken loop from one terminal of the battery to the other. A break anywhere in a series circuit stops the current everywhere in it.', say: 'When does current flow in a circuit, and what happens when a series circuit is broken?' },
      { id: 'parallel', text: 'In a <b>parallel circuit</b> each branch has its own path to the battery, so one branch can be switched off or broken while the others still work.', say: 'Why are the lamps in a home connected in parallel?' },
      { id: 'current', text: '<b>Electric current</b> is the rate of flow of electric charge. Its SI unit is the ampere (A), and it is measured with an ammeter connected in series.', say: 'What is electric current, what is its SI unit, and how is it measured?' },
      { id: 'pd', text: 'The <b>potential difference</b> across a part is the electrical energy converted into other forms for each unit of charge that passes through it. Its SI unit is the volt (V), and it is measured with a voltmeter connected across the part.', say: 'What is potential difference, what is its SI unit, and how is it measured?' },
      { id: 'resistance', text: '<b>Resistance</b> is a measure of how much a part opposes the current. Its SI unit is the ohm (Ω); with the same p.d., a larger resistance gives a smaller current.', say: 'What is resistance, and what does more resistance do to the current from the same battery?' },
      { id: 'sp', text: 'Adding a resistor <b>in series</b> lowers the current; adding one in parallel gives the current another path and raises the current from the battery.', say: 'How does adding a resistor in series, or in parallel, change the current from the battery?' },
      { id: 'effects', text: 'An electric current has three effects: the <b>heating effect</b> (kettles, irons, rice cookers), the <b>magnetic effect</b> (electromagnets, bells, motors) and the <b>chemical effect</b> (electroplating).', say: 'Name the three effects of an electric current, with a use of each.' },
      { id: 'emag', text: 'An <b>electromagnet</b> is magnetic only while a current flows in its coil, so it can be switched on and off; a larger current or more turns make it stronger.', say: 'Why can a scrapyard crane drop its load, and what would make its electromagnet stronger?' },
      { id: 'safety', text: '<b>Overloading</b>, damaged insulation, water and a wire in place of a fuse are hazards. A <b>fuse</b> melts, and a circuit breaker switches off, when the current is too large, breaking the circuit.', say: 'Name two electrical hazards at home, and explain how a fuse protects against overloading.' },
      { id: 'power', text: '<b>Power</b> is the rate at which energy is converted, the energy converted each second. Its SI unit is the watt (W): an appliance of higher power gives more output each second, such as more heat.', say: 'What is power, what is its SI unit, and what does a higher power mean for an appliance?' },
      { id: 'kwh', text: 'Energy used in <b>kilowatt hours</b> = power in kilowatts × time in hours, and the cost = kWh used × the price of 1 kWh. Fewer hours, lower power and more efficient appliances use less.', say: 'How do you work out the cost of using an appliance, and how can a home use less electrical energy?' },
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
      { term: 'heating effect', def: 'A current heats the wire it passes through. Heating elements in kettles, irons and rice cookers use it.' },
      { term: 'magnetic effect', def: 'A current in a coil of wire makes it a magnet. Electromagnets, electric bells and motors use it.' },
      { term: 'electromagnet', def: 'A coil of wire, usually round an iron core, that is a magnet only while a current flows in it.' },
      { term: 'chemical effect', def: 'A current passed through some liquids causes a chemical change, as in electroplating.' },
      { term: 'electroplating', def: 'Coating an object with a thin layer of a metal by passing a current through a solution.' },
      { term: 'overloading', def: 'Too many appliances on one socket or cable, so that the total current is large enough to overheat it.' },
      { term: 'fuse', def: 'A short, thin wire that melts and breaks the circuit when the current rises above its rating.' },
      { term: 'circuit breaker', def: 'A switch that turns itself off when the current is too large, and can be reset.' },
      { term: 'short circuit', def: 'A path of very low resistance, such as two bare wires touching, so that a very large current flows.' },
      { term: 'insulation', def: 'The plastic or rubber covering on a wire, which stops the current leaving the wire.' },
      { term: 'power', def: 'The rate at which energy is converted: the energy converted each second. Its SI unit is the watt (W).' },
      { term: 'watt (W)', def: 'The SI unit of power: one joule of energy converted each second. A kilowatt (kW) is 1000 W.' },
      { term: 'kilowatt hour (kWh)', def: 'The energy a 1 kW appliance converts in 1 hour; the unit an electricity bill charges for. Energy in kWh = power in kW × time in hours.' },
      { term: 'standby', def: 'An appliance left switched on but not in use, ready to start; it still uses some electrical energy.' },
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
        options: ['In series with the lamp, on either side', 'Across the lamp, in parallel with it', 'Either way, as both give the same reading', 'Across the battery, in parallel with it'], answer: 0,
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
      { type: 'choice', lesson: 'effects',
        text: 'A hair dryer blows warm air.',
        ask: 'Which effects of a current does it use?',
        options: ['Heating and magnetic', 'Heating and chemical', 'Magnetic and chemical', 'Heating only'], answer: 0,
        why: 'A coil of wire heats the air (the heating effect), and a motor turns the fan (the magnetic effect).' },
      { type: 'choice', lesson: 'effects',
        text: 'An electromagnet made of 20 turns of wire round an iron nail holds 6 paper clips.',
        ask: 'Which change makes it hold more?',
        options: ['Adding a cell to the circuit', 'Opening the switch', 'Taking away a cell', 'Using 10 turns instead of 20'], answer: 0,
        why: 'A larger current in the coil makes a stronger electromagnet. Fewer turns or less current make it weaker, and with the switch open it is not a magnet at all.' },
      { type: 'choice', lesson: 'effects',
        text: 'A ring made of a cheap metal is given a thin coat of gold.',
        ask: 'Which effect of a current is used?',
        options: ['The chemical effect', 'The heating effect', 'The magnetic effect', 'None: the gold is painted on'], answer: 0,
        why: 'Electroplating passes a current through a solution, causing a chemical change that coats the ring with gold. It uses the chemical effect.' },
      { type: 'choice', lesson: 'safety',
        text: 'A kettle (9.6 A) and an iron (4.3 A) are plugged into an extension cord with a 13 A fuse.',
        ask: 'What happens?',
        options: ['The fuse melts: together they take 13.9 A', 'Both work: each takes less than 13 A', 'Only the kettle works', 'The current is shared, so each gets 6.5 A'], answer: 0,
        why: 'Each appliance is a branch in parallel, so the cable carries their total, 9.6 + 4.3 = 13.9 A. That is more than 13 A, so the fuse melts.' },
      { type: 'choice', lesson: 'safety',
        text: 'A fuse is a short piece of thin wire.',
        ask: 'Why is it thin?',
        options: ['So that it melts when the current is too large', 'So that it never heats up, whatever the current', 'So that it uses less electricity', 'So that it stores charge for later'], answer: 0,
        why: 'A thin wire heats up quickly, so when the current rises above its rating it melts and breaks the circuit, before the cable can overheat.' },
      { type: 'choice', lesson: 'safety',
        text: 'Homes use circuit breakers in place of many of the fuses they once had.',
        ask: 'What is one advantage of a circuit breaker?',
        options: ['It can be reset, instead of being replaced', 'It lets a larger current through safely', 'It never switches off, even when there is a fault', 'It makes appliances use less electricity'], answer: 0,
        why: 'A circuit breaker switches off when the current is too large, as a fuse melts; but it can simply be switched back on once the cause is fixed.' },
      { type: 'number', lesson: 'power',
        text: 'An iron converts 54 000 J of electrical energy into heat in 1 minute.',
        ask: 'What is its power?', answer: 900, tol: 0.5, unit: 'W',
        why: 'Power is the energy converted each second. One minute is 60 s, so 54 000 J ÷ 60 s = 900 J each second, which is 900 W.' },
      { type: 'number', lesson: 'power',
        text: 'A 1500 W hair dryer is used for 20 minutes.',
        ask: 'How much energy does it use, in kWh?', answer: 0.5, tol: 0.001, unit: 'kWh',
        why: '1500 W is 1.5 kW, and 20 minutes is one third of an hour: 1.5 × 1/3 = 0.5 kWh.' },
      { type: 'choice', lesson: 'power',
        text: 'A family wants a smaller electricity bill.',
        ask: 'Which single change saves the most energy each day?',
        options: ['Running a 1000 W air conditioner 2 hours less', 'Switching off a 9 W LED lamp 2 hours earlier', 'Unplugging a 5 W phone charger for 2 hours', 'Using a 2200 W kettle for 1 minute less'], answer: 0,
        why: 'Energy is power × time. The air conditioner saves 1 kW × 2 h = 2 kWh; the lamp saves 0.018 kWh, the charger 0.01 kWh and the kettle about 0.04 kWh. Cutting the long use of a high power appliance saves the most.' },
    ],

    /* A question in parts (app/paper.js). The price of 1 kWh is a round figure for the question, not the current tariff. */
    paper: [
      { id: 'bill', title: 'Which one costs the most?', uses: ['power'],
        stem: 'A family lists four appliances at home, with the power of each and how long it is used each day. Take the price of 1 kWh as $0.30.',
        fig: { type: 'datatable', cols: ['Appliance', 'Power / W', 'Hours a day'], rows: [['Fan', '50', '8'], ['LED lamp', '10', '6'], ['Air conditioner', '1200', '5'], ['Kettle', '2000', '0.25']] },
        parts: [
          { kind: 'read', marks: 1, type: 'choice', lesson: 'power', ask: 'Which appliance converts the most energy each second while it is on?', options: ['Fan', 'LED lamp', 'Air conditioner', 'Kettle'], answer: 3, cols: true, keepOrder: true,
            why: 'Power is the energy converted each second, and the kettle has the greatest power, 2000 W.' },
          { kind: 'work', marks: 2, type: 'number', lesson: 'power', unit: 'kWh', ask: 'How much energy does the air conditioner use in one day?', answer: 6, slips: [{ v: 6000, marks: 1, say: 'Power × time is right, but for kWh the power must be in kilowatts: 1200 W is 1.2 kW.' }, { v: 1.2, say: '1.2 kW is its power. It runs for 5 hours.' }],
            why: `1200 W is 1.2 kW, and ${m('1.2 × 5 = 6')} kWh.` },
          { kind: 'work', marks: 2, type: 'number', lesson: 'power', unit: 'dollars', ask: 'How much does it cost to run the air conditioner for 30 days?', answer: 54, slips: [{ v: 1.8, marks: 1, say: '$1.80 is the cost of one day.' }, { v: 180, marks: 1, say: '180 kWh is the energy used in 30 days. Each kWh costs $0.30.' }],
            why: `In 30 days it uses ${m('6 × 30 = 180')} kWh, which costs ${m('180 × $0.30 = $54')}.` },
          { kind: 'judge', marks: 2, type: 'write', lesson: 'power', ask: 'Someone in the family says, “The kettle has the highest power, so using it less will save the most money.” Use figures to say whether this is right.',
            points: ['The kettle uses only 2 × 0.25 = 0.5 kWh a day, against 6 kWh for the air conditioner', 'Energy depends on the time as well as the power, so using the air conditioner less saves more'],
            model: 'This is not right. The kettle has the highest power, but it is on for only a quarter of an hour, so it uses 2 × 0.25 = 0.5 kWh a day. The air conditioner uses 1.2 × 5 = 6 kWh. The energy used depends on the time as well as the power, so using the air conditioner less would save far more.' },
        ] },
    ],
    explain: [
      { q: 'The lamps in a shop window must each have their own switch, and the rest must stay lit when one lamp breaks. Explain how the lamps should be connected, and why.', marks: 3,
        points: ['The lamps should be connected in parallel, each in its own branch',
          'Each branch is its own path to the battery, so a broken lamp breaks only its own branch and the others stay lit',
          'A switch in a lamp’s branch turns off only that lamp'],
        model: 'The lamps should be connected in parallel, each in its own branch. Each branch is a separate path to the battery, so if one lamp breaks, only its own branch is broken and current still flows through the others, which stay lit. A switch placed in a lamp’s branch opens only that branch, so it turns off that lamp alone.' },
      { q: 'An ammeter between the battery and a lamp in a series circuit reads 0.40 A. A classmate says an ammeter on the other side of the lamp will read less, because the lamp uses up some of the current. Explain why the classmate is wrong, and what the lamp does use.', marks: 3,
        points: ['Current is the rate of flow of charge, and charge is not used up in the lamp',
          'In a series circuit the current is the same everywhere, so the second ammeter also reads 0.40 A',
          'The lamp converts electrical energy into light and heat; the p.d. across it is the energy converted for each unit of charge'],
        model: 'Current is the rate of flow of electric charge, and the charge is not used up as it passes through the lamp. In a series circuit there is only one path, so the same current flows everywhere and the second ammeter also reads 0.40 A. What the lamp uses is energy: it converts the electrical energy carried by the charge into light and heat, and the p.d. across it is the energy converted for each unit of charge.' },
      { q: 'A lamp, a variable resistor and a battery are connected in series. Explain what happens to the lamp when the resistance of the variable resistor is increased.', marks: 3,
        points: ['A larger resistance opposes the current more',
          'So the current in the circuit becomes smaller, and it is the same smaller current through the lamp',
          'With less current, the lamp glows less brightly'],
        model: 'Increasing the resistance of the variable resistor means it opposes the current more. With the same battery, a smaller current flows, and since the parts are in series the same smaller current passes through the lamp. With less current, the lamp glows less brightly.' },
      { q: 'A scrapyard crane uses an electromagnet, not an ordinary magnet, to move old cars. Explain why, and suggest one way to make the electromagnet lift heavier cars.', marks: 3,
        points: ['An electromagnet is a magnet only while a current flows in its coil',
          'So the crane can switch off the current to drop a car where it is wanted, which an ordinary magnet could not do',
          'A larger current, or more turns of wire in the coil, makes it stronger'],
        model: 'An electromagnet is a coil of wire round an iron core that is a magnet only while a current flows in the coil. The crane switches the current on to pick up a car and off to drop it where it is wanted; an ordinary magnet could not let go. A larger current in the coil, or more turns of wire, would make the electromagnet stronger, so it could lift heavier cars.' },
      { q: 'A kettle that takes 9.6 A and an iron that takes 4.3 A are plugged into an extension cord with a 13 A fuse in its plug. Explain what happens, and how this keeps the home safe.', marks: 3,
        points: ['The appliances are in parallel, so the current in the cord is their total, 13.9 A',
          'This is more than 13 A, so the thin wire of the fuse heats up and melts, breaking the circuit',
          'The current stops before the cord can overheat and start a fire'],
        model: 'Each appliance is a branch in parallel, so the current in the cord is the total of their currents, 9.6 + 4.3 = 13.9 A. This is more than the fuse’s rating of 13 A, so the fuse’s thin wire heats up and melts, which breaks the circuit. The current stops, so the cord cannot overheat and start a fire.' },
      { q: 'A 1000 W kettle and a 2000 W kettle each boil 1 litre of water from the same starting temperature. Explain which boils the water faster, and compare the electrical energy each one uses.', marks: 3,
        points: ['The 2000 W kettle boils the water faster',
          'Power is the energy converted each second, so it converts electrical energy into heat twice as fast as the 1000 W kettle',
          'Both convert about the same energy to boil the same water, so the 2000 W kettle takes about half the time'],
        model: 'The 2000 W kettle boils the water faster. Power is the rate at which energy is converted, so the 2000 W kettle converts 2000 J of electrical energy into heat every second, twice as much as the 1000 W kettle. Boiling the same water from the same temperature needs about the same energy either way, so both use about the same energy, but the 2000 W kettle supplies it in about half the time.' },
    ],

    mindmap: {
      root: 'Electrical systems',
      nodes: ['Closed circuit', 'Current', 'Charge', 'Potential difference', 'Energy', 'Resistance', 'Ammeter', 'Voltmeter', 'Parallel', 'Heating effect', 'Magnetic effect', 'Fuse', 'Power', 'Kilowatt hour'],
      links: [['Electrical systems', 'Closed circuit', 'need a'], ['Closed circuit', 'Current', 'lets flow a']],
      required: ['Closed circuit', 'Current', 'Charge', 'Potential difference', 'Energy', 'Resistance', 'Ammeter', 'Voltmeter', 'Parallel', 'Heating effect', 'Magnetic effect', 'Fuse', 'Power', 'Kilowatt hour'],
      model: [
        ['Current', 'Charge', 'is the rate of flow of'], ['Ammeter', 'Current', 'in series measures the'], ['Voltmeter', 'Potential difference', 'across a part measures the'],
        ['Potential difference', 'Charge', 'is the energy converted for each unit of'], ['Resistance', 'Current', 'opposes the'], ['Parallel', 'Closed circuit', 'gives each branch its own'],
        ['Parallel', 'Current', 'adds a path, raising the total'], ['Current', 'Heating effect', 'in a wire has a'], ['Current', 'Magnetic effect', 'in a coil has a'],
        ['Heating effect', 'Fuse', 'melts the thin wire of a'], ['Fuse', 'Closed circuit', 'when it melts breaks the'], ['Power', 'Energy', 'is the rate of converting'],
        ['Power', 'Kilowatt hour', 'times hours gives energy in'], ['Kilowatt hour', 'Energy', 'is a unit of'], ['Potential difference', 'Energy', 'for each unit of charge, measures the converted'],
      ],
    },

    investigations: [
      /* a longer wire, a smaller current: varying resistance (starred practice, LSS 13); modelled, not measured */
      { id: 'wire', shape: 'inverse', title: 'A longer wire', mins: 14,
        question: 'How does the current in a circuit depend on the length of resistance wire it passes through?',
        finding: 'The longer the wire in the circuit, the smaller the current: double the length and the current halves. Length × current stayed at about 30 A cm for every reading, so the current is inversely proportional to the length. Each extra length of wire adds resistance, as resistors added end to end do: a wire twice as long has twice the resistance. A variable resistor works this way, with a slider that chooses how much wire the current passes through.',
        vars: {
          x: { label: 'length of wire', unit: 'cm', min: 0, max: 100, major: 20, minor: 5, dp: 0 },
          y: { label: 'current', unit: 'A', min: 0, max: 1.6, major: 0.2, minor: 0.05, dp: 2, tdp: 1 },
        },
        model: (L) => 30 / L,
        links: [
          { to: 'lp-ivr', text: 'With the same supply, a larger resistance lets a smaller current flow: more wire, more resistance, less current.' },
          { to: 'lp-sp0', text: 'A wire twice as long is like two equal resistors end to end, in series: twice the resistance, half the current.' },
          { to: 'm-prop', text: 'Length × current stays the same: inverse proportion, the shape of the door pulled open, the shadow and the squashed air.' },
          { to: 'lp-heat', text: 'Nichrome is the wire of a heating element, chosen for its resistance: the same wire is in this circuit.' },
        ],
        screens: [
          { type: 'choice', title: 'Wonder',
            text: 'Inside a variable resistor is a long coil of thin wire, with a slider that chooses how much of it the current passes through. Here the wire is laid out straight instead: a nichrome wire along a metre rule, in a circuit with two cells, a switch and an ammeter. A crocodile clip can bite the wire anywhere.',
            ask: 'What changes when the clip is moved further along the wire?',
            options: ['The length of wire the current passes through', 'The potential difference of the cells', 'The kind of wire in the circuit', 'Where the ammeter is in the circuit'],
            answer: 0,
            wrong: { 1: 'The same two cells stay in the circuit. What does the clip decide?', 2: 'It is the same nichrome wire wherever the clip is. What about it changes?', 3: 'The ammeter stays where it is, in the main wire. What does the clip change?' },
            why: 'The current passes only through the wire between its end and the clip. Moving the clip changes that length and nothing else: a variable resistor laid out straight.' },

          { type: 'sort', title: 'Plan a fair test',
            ask: 'Sort each variable.',
            bins: ['I change it', 'I measure it', 'I keep it the same'],
            items: [['Length of wire between the end and the clip', 0], ['Current on the ammeter', 1], ['The cells', 2], ['The same nichrome wire', 2], ['Opening the switch between readings, so the wire stays cool', 2]],
            hint: 'One thing you choose, where the clip goes; one thing you read. Everything else stays as it is.',
            why: 'Change the length, read the current, and keep the same cells and the same wire. A wire left with a current in it grows warm, and a warm wire would not behave quite the same, so the switch is opened between readings.' },

          { type: 'predict', title: 'Predict',
            ask: 'If you double the length of wire in the circuit, the current will:',
            options: ['Halve', 'Double', 'Stay the same: the current is the same all round a circuit', 'Fall a little'] },

          { type: 'run', title: 'Move the clip',
            ask: 'Put the clip on the wire, close the switch, and record the current. Take at least six readings, from 20 cm to the far end.',
            rig: { type: 'wirerig', L: 50 }, need: 6, max: 9, spread: 60,
            start: 'Close the switch with the clip at 50 cm, then record.', more: 'Move the clip, close the switch again, and record.',
            auto: [20, 30, 40, 50, 60, 80, 100],
            hint: 'Include 20 cm and 100 cm.',
            why: 'Six or more lengths, from short to the whole metre: enough to see the shape of the pattern.' },

          { type: 'plot', title: 'Plot your graph',
            ask: 'Plot each reading as a cross: across to the length, then up to the current.' },

          { type: 'trend', title: 'Find the pattern',
            ask: 'Which description fits your graph?',
            options: ['A straight line sloping down', 'A curve: steep for short wires, flattening out for long ones', 'A straight line through the origin', 'No clear pattern'],
            answer: 1,
            wrong: { 0: 'Check the steps: from 20 cm to 40 cm the current falls by about 0.75 A, but from 80 cm to 100 cm by only about 0.07 A. Equal steps, unequal changes: is that a straight line?', 2: 'A line through the origin would need more current with more wire. Which way do your crosses go?', 3: 'Cover any one cross. Do the rest follow a smooth path?' },
            why: 'Adding 20 cm to a 20 cm wire cuts the current by about 0.75 A; adding 20 cm to an 80 cm wire cuts it by only about 0.07 A. Equal steps, shrinking changes: a curve, steep for short wires.' },

          { type: 'verdict', ask: 'Do your readings support your prediction?', truth: [0],
            no: 'Find two of your readings where one length is twice the other, such as 30 cm and 60 cm, or 50 cm and 100 cm. What happened to the current?' },

          { type: 'number', title: 'Look for a hidden rule',
            fig: { type: 'iqtable' },
            ask: (lab) => { const r = Studio.inq.mid(lab); return `Take your reading at ${r.x} cm. Multiply the length by the current.`; },
            answer: (lab) => { const r = Studio.inq.mid(lab); return +(r.x * r.y).toFixed(2); }, tol: 0.1, unit: 'A cm',
            hint: 'Length × current, using the two numbers in that row of your table.',
            why: (lab) => { const r = Studio.inq.mid(lab); return `${r.x} × ${r.y.toFixed(2)} = ${+(r.x * r.y).toFixed(2)} A cm.`; } },

          { type: 'choice',
            fig: { type: 'iqtable', extra: { label: 'length × current', dp: 1, fn: (r) => r.x * r.y } },
            ask: 'The last column is length × current for every reading. What do you notice?',
            options: ['It is about 30 every time: the current is inversely proportional to the length', 'It grows as the length grows', 'It falls as the length grows', 'It changes with no pattern'],
            answer: 0,
            wrong: { 1: 'Read down the last column. Do the numbers grow, or do they stay close to one value?', 2: 'Read down the last column. Do the numbers fall, or do they stay close to one value?', 3: 'Read down the last column. Which number do they all stay close to?' },
            why: `The product stays close to 30 A cm; the small differences come from reading the ammeter to 0.01 A. So doubling the length halves the current: inverse proportion, ${m('xy = k')}, the same shape as the door pulled open, the shadow and the squashed air.` },

          { type: 'choice', title: 'Explain it',
            ask: 'Why does a longer wire give a smaller current?',
            options: ['Each length of wire has resistance, so a longer wire has more: twice the length is like two equal resistors end to end, so twice the resistance and half the current', 'The current is used up as it travels along the wire, so less is left after a long wire', 'A longer wire stores some of the current inside it', 'The cells give out a smaller potential difference to a long wire'],
            answer: 0,
            wrong: { 1: 'In the current lesson, the ammeter read the same in every part of a loop. Is current ever used up?', 2: 'Charge flows through the wire; none of it is stored. What does the wire do to the flow?', 3: 'The same two cells give the same 3.0 V. What about the wire changes the current?' },
            why: 'Resistance opposes the current. Every centimetre of wire adds some, so 40 cm of wire is like two 20 cm pieces end to end, in series: twice the resistance. In the Resistance lesson, a second equal resistor in series halved the current; a wire twice as long does the same. Current is never used up: the ammeter would read the same anywhere in this loop.' },

          { type: 'aim', title: 'Use it, then test it',
            text: 'Your rule: length × current stays at about 30 A cm.',
            ask: 'What length of wire gives a current of 0.40 A? Work it out, then the clip is put there and the switch closed.',
            rig: { type: 'wirerig', L: 50 }, range: [15, 100], unit: 'cm',
            outside: (v) => `The wire is 100 cm long and the clip goes no nearer than 15 cm, so ${v} cm will not do. Check your working.`,
            answer: 75,
            goal: (r) => (Math.abs(r.y - 0.4) <= 0.01 ? '' : `With ${r.x} cm of wire the current is ${r.y.toFixed(2)} A: ${r.y > 0.4 ? 'too large. More wire is needed.' : 'too small. Less wire is needed.'}`),
            hint: 'Length × 0.40 = 30. What length makes that true?',
            hint2: 'Divide 30 by 0.40.',
            why: '30 ÷ 0.40 = 75, so 75 cm of wire. Any shorter and the current is larger; any longer and it is smaller.' },

          { type: 'number', title: 'Use it: the wire in ohms',
            text: 'With the whole metre in the circuit, the current was 0.30 A: the same current as the 10 Ω resistor in the Resistance lesson gave with the same cells. So 100 cm of this wire has a resistance of 10 Ω.',
            ask: 'What is the resistance of 40 cm of the same wire?', answer: 4, tol: 0, unit: 'Ω',
            hint: 'Each centimetre of wire has the same resistance. What fraction of a metre is 40 cm?',
            why: 'Each 10 cm of the wire has 1 Ω, so 40 cm has 4 Ω. That a wire’s resistance is in proportion to its length goes beyond Lower Secondary; here it comes from your own readings.' },

          { type: 'write', title: 'Write your conclusion',
            ask: 'Claim, evidence from your own readings, then the reason.',
            starters: ['The longer the wire in the circuit, the', 'For example, at', 'Length × current stayed', 'This is because each length of wire'],
            points: ['Claim: the longer the wire in the circuit, the smaller the current.', 'Evidence: two readings where one length is about twice the other, with units.', 'Pattern: length × current stays at about 30 A cm, so the current is inversely proportional to the length.', 'Reason: a longer wire has more resistance, like resistors added in series; current is not used up.'],
            model: (lab) => { const d = Studio.inq.sorted(lab); const a = d[0], b = d[d.length - 1]; return `The longer the wire in the circuit, the smaller the current. ${a && b ? `With ${a.x} cm of wire the current was ${a.y.toFixed(2)} A; with ${b.x} cm it was only ${b.y.toFixed(2)} A. ` : ''}Length × current stayed at about 30 A cm, so the current is inversely proportional to the length: doubling the length halves the current. This is because each length of wire has resistance, so a longer wire has more resistance, as equal resistors added in series do, and with the same cells a larger resistance lets a smaller current flow. The current is not used up: it is the same all round the circuit.`; } },

          { type: 'next', title: 'Your next question',
            ask: 'What would you investigate next?',
            ideas: ['Does a thicker nichrome wire of the same length give a larger current?', 'Would a copper wire of the same length give a different current from nichrome?', 'What happens to the current if the wire is left with the switch closed and grows warm?', 'With four cells in place of two, would length × current still stay the same, and at what number?'] },
        ] },

      /* the same resistors side by side, then end to end: the starred series or parallel practice (LSS 13); modelled */
      { id: 'arrange', shape: 'direct', title: 'Side by side, or end to end?', mins: 16,
        question: 'How does the current from a battery depend on the number of identical resistors, joined side by side or end to end?',
        finding: 'Side by side, in parallel, each 10 Ω resistor added another 0.30 A: the current from the battery is directly proportional to the number of resistors, a straight line through the origin, because each one adds another path for the current. End to end, in series, the current fell: two resistors gave half of 0.30 A, three a third, so resistors × current stayed at about 0.30 A and the current is inversely proportional to the number of resistors, because each one adds resistance to the only path there is.',
        sets: { data: 'side by side', data2: 'end to end' },
        vars: {
          x: { label: 'number of resistors', unit: '', min: 0, max: 6, major: 1, minor: 1, dp: 0 },
          y: { label: 'current from the battery', unit: 'A', min: 0, max: 2, major: 0.5, minor: 0.1, dp: 2, tdp: 1 },
          key: 'tl',
        },
        model: (n) => 0.3 * n, model2: (n) => (n >= 1 ? 0.3 / n : NaN),
        links: [
          { to: 'lp-sp0', text: 'A resistor added in parallel gives the current another path, so the total current rises; one added in series makes the only path harder, so it falls.' },
          { to: 'lp-ivr', text: 'The ammeter in the main wire reads the whole current from the battery, in amperes.' },
          { to: 'm-prop', text: 'Side by side, the current is directly proportional to the number of resistors; end to end, inversely proportional.' },
          { to: 'lp-heat', text: 'Each appliance switched on at home is another branch in parallel, so the current in the cable rises: why too many on one cord melts its fuse.' },
        ],
        screens: [
          { type: 'predict', title: 'Wonder',
            text: 'In the Resistance lesson, one 10 Ω resistor with two cells gave a current of 0.30 A. Now you will add identical resistors one at a time, first side by side, in parallel, with the ammeter in the main wire beside the battery.',
            ask: 'As you add resistors side by side, the current from the battery will:',
            options: ['Rise in equal steps: two resistors give twice the current, three give three times', 'Rise, but by less each time', 'Fall, because there is more resistance in the circuit', 'Stay the same'],
            after: 'Your prediction is saved. First, plan a fair test.' },

          { type: 'sort', title: 'Plan a fair test',
            text: 'Later you will join the same resistors end to end, in series.',
            ask: 'Sort each variable.',
            bins: ['I change it', 'I measure it', 'I keep it the same'],
            items: [['The number of resistors', 0], ['The current from the battery', 1], ['The two cells', 2], ['Each resistor: 10 Ω', 2], ['The ammeter, in the main wire beside the battery', 2]],
            hint: 'One thing you choose, one thing you read. Everything else stays as it is.',
            why: 'Change the number of resistors, read the current, and keep the same cells, the same kind of resistor and the ammeter in the same place, so only the number of resistors can explain a change.' },

          { type: 'run', title: 'Side by side',
            ask: 'Choose how many resistors, close the switch, and record the current. Take at least five readings, from one resistor to six.',
            rig: { type: 'resrig', arr: 'parallel', n: 1 }, need: 5, max: 6, spread: 4,
            start: 'Close the switch with one resistor, then record.', more: 'Add a resistor, close the switch again, and record.',
            auto: [1, 2, 3, 4, 5, 6],
            hint: 'Go from one resistor to six.',
            why: 'From one resistor to six: enough to see the pattern.' },

          { type: 'plot', title: 'Plot your readings',
            ask: 'Plot each reading as a cross: across to the number of resistors, then up to the current.' },

          { type: 'fitline', title: 'Draw the line of best fit',
            ask: 'Drag the two ends of the line until it runs through the middle of your crosses.',
            why: 'The ammeter is read to 0.01 A, so the crosses sit a little either side of the line. The line shows the trend.' },

          { type: 'trend', title: 'The pattern',
            ask: 'Which description fits your graph?',
            options: ['A straight line through the origin', 'A straight line that misses the origin', 'A curve that levels off', 'No clear pattern'],
            answer: 0,
            wrong: { 1: 'Follow your line back to no resistors at all. With no resistor between the wires, there is a gap. What current flows across a gap?', 2: 'Lay a ruler along your crosses. Do they bend away from it?', 3: 'Cover any one cross. Do the rest lie close to one straight line?' },
            why: 'Each resistor added side by side adds about the same current, and with no resistor there is a gap and no current, so the line passes through the origin. The current is directly proportional to the number of resistors.' },

          { type: 'verdict', ask: 'Does your evidence support your prediction?', truth: [0],
            yes: 'Your evidence supports it: each resistor side by side added about 0.30 A.',
            no: 'Your evidence overturned it. Each resistor added side by side raised the current by about 0.30 A, though the circuit had more resistors in it.' },

          { type: 'number', title: 'The gradient',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Find the gradient of your line: the current each resistor adds.',
            answer: (lab) => +fitOf(lab, 0.3).m.toFixed(2), tol: 0.03, unit: 'A',
            hint: 'Read the current on your line at 6 resistors, and divide by 6.',
            why: (lab) => `Your line rises about ${sn(fitOf(lab, 0.3).m, 2)} A for each resistor: the 0.30 A that one resistor alone gave.` },

          { type: 'choice', title: 'Explain it',
            ask: 'Why does each resistor added side by side raise the current from the battery?',
            options: ['Each one is another path from the battery and back, carrying as much as one resistor alone, and the main wire carries the currents of every path together', 'Resistors side by side have no resistance', 'The battery makes more current when it has more resistors to fill', 'The resistors pass current to each other'],
            answer: 0,
            wrong: { 1: 'Each resistor is still 10 Ω. What does a new branch give the current?', 2: 'The battery is the same two cells. What did the new resistor add to the circuit?', 3: 'Each branch goes from one side of the battery to the other. What does a new branch add?' },
            why: 'Side by side, every resistor sits on its own branch from one side of the battery to the other, as the single resistor did, so each carries about 0.30 A. The main wire, where the ammeter is, carries all the branches’ currents at once. More paths, a smaller total resistance, a larger current.' },

          { type: 'run', set: 'data2', title: 'Now end to end',
            ask: 'The same resistors, joined end to end in a row. Choose how many, close the switch, and record the current, from one resistor to six.',
            rig: { type: 'resrig', arr: 'series', n: 1 }, need: 5, max: 6, spread: 4,
            start: 'Close the switch with one resistor, then record.', more: 'Add a resistor, close the switch again, and record.',
            auto: [1, 2, 3, 4, 5, 6],
            hint: 'Go from one resistor to six.',
            why: 'The same numbers of resistors as before, so the two sets can be compared.' },

          { type: 'plot', set: 'data2', title: 'Plot them on the same graph',
            ask: 'Plot each new reading as a ring, beside your crosses.' },

          { type: 'choice', title: 'Look for a hidden rule',
            fig: { type: 'iqtable', set: 'data2', extra: { label: 'resistors × current', dp: 2, fn: (r) => r.x * r.y } },
            ask: 'End to end, the last column is the number of resistors × the current. What do you notice?',
            options: ['It stays at about 0.30: the current is inversely proportional to the number of resistors', 'It grows by 0.30 for each resistor', 'It falls to zero', 'It changes with no pattern'],
            answer: 0,
            wrong: { 1: 'That was side by side. Read down this last column: do the numbers grow?', 2: 'Read down the last column. Do the numbers fall, or stay close to one value?', 3: 'Read down the last column. Which number do they all stay close to?' },
            why: 'Two resistors end to end give half of 0.30 A, three give a third, six a sixth: resistors × current stays at about 0.30 A, the odd 0.33 or 0.32 coming from reading to 0.01 A. Inverse proportion, the same rule as the longer wire.' },

          { type: 'multi', title: 'Compare the two',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Which of these do your two sets show? Choose every one that is true.',
            options: ['With one resistor, both arrangements give the same current', 'Side by side, each resistor raises the current', 'End to end, each resistor lowers the current', 'End to end, the current falls by the same amount for each resistor', 'Side by side, the resistors use up less current'],
            answers: [0, 1, 2],
            hint: 'Look at where the crosses and the rings start, which way each set goes, and whether the rings fall by equal steps.',
            why: 'Both start at 0.30 A with one resistor, since one resistor is the same circuit either way. Side by side the current climbs in equal steps; end to end it falls, by less each time: from 0.30 to 0.15 A is a fall of 0.15 A, but from 0.06 to 0.05 A only 0.01 A. Current is never used up in either.' },

          { type: 'number', title: 'Use it: the classroom lights',
            text: 'The ceiling lights of a classroom are six lamps side by side, in parallel, each with its own branch. Each lamp takes a current of 0.25 A from the mains.',
            ask: 'What is the current in the main wire to the lights when all six are on?', answer: 1.5, tol: 0.01, unit: 'A',
            hint: 'The main wire carries the currents of every branch together.',
            why: 'Six branches of 0.25 A each: 6 × 0.25 = 1.5 A in the main wire. Every lamp switched on adds a branch and raises the current in the main wire, which is why too many appliances on one cord can overload it.' },

          { type: 'choice', title: 'Explain it: end to end',
            ask: 'Why does each resistor added end to end lower the current?',
            options: ['There is only one path, and each resistor in it adds resistance, so with the same cells a smaller current flows all round the circuit', 'Each resistor uses up some of the current, so less reaches the next one', 'The resistors at the end of the row get no current', 'The cells give out less potential difference to more resistors'],
            answer: 0,
            wrong: { 1: 'In series, the ammeter reads the same in every part of the loop. Is any current used up?', 2: 'Every resistor in a series circuit is on the one path. Does the current reach them all?', 3: 'The same two cells give the same 3.0 V. What about the circuit has changed?' },
            why: 'End to end, there is one path, and the charge must pass through every resistor on it. Each one adds resistance, so with the same cells the current falls, and it is the same smaller current everywhere in the loop: two resistors, half the current; three, a third. A longer wire behaves the same way.' },

          { type: 'write', title: 'Write your conclusion',
            ask: 'Compare the two arrangements, with evidence from your own readings, and explain each.',
            starters: ['Side by side, each resistor', 'For example, with', 'End to end, the current', 'This is because'],
            points: ['Side by side (in parallel), the current is directly proportional to the number of resistors: about 0.30 A more for each.', 'End to end (in series), the current falls: resistors × current stays at about 0.30 A.', 'Evidence: readings from both sets, with units.', 'Reason: in parallel each resistor adds a path; in series each adds resistance to the one path. Current is not used up.'],
            model: (lab) => { const d = Studio.inq.sorted(lab), e = Studio.inq.sorted(lab, 'data2'); const a = d[d.length - 1], b = e[e.length - 1]; return `Side by side, in parallel, each 10 Ω resistor raised the current by about ${sn(fitOf(lab, 0.3).m, 2)} A: the current from the battery is directly proportional to the number of resistors.${a ? ` With ${a.x} resistors side by side, the current was ${a.y.toFixed(2)} A.` : ''} End to end, in series, the current fell${b ? `, to ${b.y.toFixed(2)} A with ${b.x} resistors` : ''}: resistors × current stayed at about 0.30 A, so the current is inversely proportional to the number of resistors. This is because in parallel each resistor adds another path from the battery and back, so the total resistance falls and the current rises, while in series each resistor adds resistance to the only path, so the current falls. The current is never used up in either.`; } },

          { type: 'next', title: 'Your next question',
            ask: 'What would you investigate next?',
            ideas: ['With two resistors side by side and one end to end with them, what current flows?', 'Does a resistor of 20 Ω side by side add half as much current as a 10 Ω one?', 'How bright is each lamp when lamps are added side by side, and end to end?', 'Why are the lamps in a string of fairy lights often joined end to end?'] },
        ] },
      /* an electromagnet's clips against its turns, with the current kept the same; modelled, not measured */
      { id: 'emag', shape: 'direct', title: 'How strong is an electromagnet?', mins: 15,
        question: 'How does the number of paper clips an electromagnet holds depend on the number of turns in its coil?',
        finding: 'With the current kept at 2.0 A, the clips held were directly proportional to the turns: a straight line through the origin, about 3 more clips for every 10 more turns. The current in every turn has a magnetic effect, and the turns all wrap the same iron nail, so their effects add up. With half the current, the line was about half as steep: more turns and a larger current both make an electromagnet stronger.',
        sets: { data: '2.0 A', data2: '1.0 A' },
        vars: {
          x: { label: 'turns on the nail', unit: '', min: 0, max: 100, major: 20, minor: 10, dp: 0 },
          y: { label: 'paper clips held', unit: '', min: 0, max: 35, major: 5, minor: 1, dp: 0 },
          key: 'tl',
        },
        model: (t) => 0.3 * t, model2: (t) => 0.15 * t,
        links: [
          { to: 'lp-magfx', text: 'A current in a coil has a magnetic effect, and the iron nail inside it becomes an electromagnet that can be switched off.' },
          { to: 'm-prop', text: 'The clips held are directly proportional to the turns: y = kx, and half the current halves k.' },
          { to: 'lp-ivr', text: 'A longer coil has more resistance, so a variable resistor keeps the current the same, checked on the ammeter.' },
        ],
        screens: [
          { type: 'predict', title: 'Wonder',
            text: 'In Three effects of a current, an iron nail with 40 turns of wire held more paper clips than one with 20. Now you will count the clips for coils from 10 turns to 100, with the same current each time.',
            ask: 'How do you think the number of clips will depend on the number of turns?',
            options: ['In proportion: twice the turns, twice the clips', 'More turns, more clips, but fewer extra clips each time', 'The turns make no difference once the nail is a magnet', 'Fewer clips with more turns'],
            after: 'Your prediction is saved. First, plan a fair test.' },

          { type: 'sort', title: 'Plan a fair test',
            text: 'More turns need a longer wire, and a longer wire has more resistance.',
            ask: 'Sort each variable.',
            bins: ['I change it', 'I measure it', 'I keep it the same'],
            items: [['The number of turns on the nail', 0], ['The number of paper clips held', 1], ['The current, set with the variable resistor and checked on the ammeter', 2], ['The same iron nail', 2], ['The same kind of paper clips', 2]],
            hint: 'One thing you choose, one thing you count. What would change by itself if you did nothing about it?',
            why: 'Change the turns, count the clips, and keep the nail and the clips the same. A longer coil has more resistance, so with nothing done the current would fall; turning the variable resistor until the ammeter reads the same keeps the current the same.' },

          { type: 'run', title: 'Count the clips',
            ask: 'Choose the turns, close the switch, and record how many clips the nail lifts. Take at least five readings, from 10 turns to 100.',
            rig: { type: 'magrig', I: 2, t: 20 }, need: 5, max: 10, spread: 60,
            start: 'Close the switch with 20 turns, then record.', more: 'Change the turns, close the switch again, and record.',
            auto: [10, 20, 30, 40, 60, 80, 100],
            hint: 'Include 10 turns and 100 turns.',
            why: 'From 10 turns to 100: wide enough to see the pattern through the scatter of the counts.' },

          { type: 'plot', title: 'Plot your readings',
            ask: 'Plot each reading as a cross: across to the turns, then up to the clips.' },

          { type: 'fitline', title: 'Draw the line of best fit',
            ask: 'Drag the two ends of the line until it runs through the middle of your crosses.',
            why: 'Clips come in whole numbers and hang a little differently each time, so the crosses scatter either side of the line. The line shows the trend.' },

          { type: 'trend', title: 'The pattern',
            ask: 'Which description fits your graph?',
            options: ['A straight line through the origin', 'A straight line that misses the origin', 'A curve that levels off', 'No clear pattern'],
            answer: 0,
            wrong: { 1: 'Follow your line back to no turns at all. With no coil, would the nail hold any clips?', 2: 'Lay a ruler along your crosses. Do they bend away from it?', 3: 'Cover any one cross. Do the rest lie close to one straight line?' },
            why: 'Each 10 extra turns added about the same number of clips, and with no turns there is no electromagnet and no clips, so the line passes through the origin. The clips held are directly proportional to the turns.' },

          { type: 'verdict', ask: 'Does your evidence support your prediction?', truth: [0],
            yes: 'Your evidence supports it: twice the turns held about twice the clips.',
            no: 'Your evidence overturned it. Find two readings where one coil has twice the turns of the other, such as 20 and 40, or 40 and 80. What happened to the clips?' },

          { type: 'number', title: 'The gradient',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Find the gradient of your line: the extra clips held for each extra turn.',
            answer: (lab) => +fitOf(lab, 0.3).m.toFixed(2), tol: 0.03, unit: '',
            hint: 'Read the clips on your line at 100 turns, and divide by 100.',
            why: (lab) => `Your line rises about ${sn(fitOf(lab, 0.3).m, 2)} clips for each turn: about ${Math.round(fitOf(lab, 0.3).m * 10)} more clips for every 10 more turns.` },

          { type: 'choice', title: 'Explain it',
            ask: 'Why does a coil with more turns hold more clips, when the current is the same?',
            options: ['The current in every turn has a magnetic effect, and all the turns wrap the same nail, so their effects add up', 'More turns let more current flow', 'A longer wire is heavier, so it pulls the clips harder', 'The extra turns heat the nail, and a hot nail is a stronger magnet'],
            answer: 0,
            wrong: { 1: 'The ammeter read the same for every coil. What else changed?', 2: 'Weight pulls the coil downwards, not the clips upwards. What does each turn of wire carry?', 3: 'Heating is a different effect of a current. Which effect holds the clips?' },
            why: 'Each turn carries the current once around the nail, and a current has a magnetic effect. Twice the turns carry the same current around the same nail twice as often, so the magnetic effects add up to about twice as much, and the nail holds about twice the clips.' },

          { type: 'run', set: 'data2', title: 'Now with half the current',
            ask: 'The variable resistor is turned until the ammeter reads 1.0 A for every coil. Count the clips again, from 10 turns to 100.',
            rig: { type: 'magrig', I: 1, t: 20 }, need: 5, max: 10, spread: 60,
            start: 'Close the switch with 20 turns, then record.', more: 'Change the turns, close the switch again, and record.',
            auto: [10, 20, 30, 40, 60, 80, 100],
            hint: 'Include 10 turns and 100 turns.',
            why: 'The same turns as before, so the two currents can be compared.' },

          { type: 'plot', set: 'data2', title: 'Plot them on the same graph',
            ask: 'Plot each new reading as a ring, beside your crosses.' },

          { type: 'multi', title: 'Compare the two currents',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Which of these do your two sets show? Choose every one that is true.',
            options: ['Both sets lie close to straight lines through the origin', 'With half the current the line is about half as steep', 'With 1.0 A, it takes about twice the turns to hold the same clips', 'With 1.0 A the nail holds no clips at all', 'The current makes no difference to the clips held'],
            answers: [0, 1, 2],
            hint: 'Compare the clips held at 100 turns with each current.',
            why: 'At 100 turns the nail held about 30 clips with 2.0 A but only about 15 with 1.0 A. Both are straight lines through the origin, the second about half as steep, so 1.0 A needs about twice the turns for the same clips. More turns and a larger current both make an electromagnet stronger.' },

          { type: 'aim', title: 'Use it, then test it',
            text: 'Your rule, with 2.0 A: the clips held are about 0.3 × the turns.',
            ask: 'How many turns does the nail need to hold 15 clips? Work it out, then the coil is wound and the switch closed.',
            rig: { type: 'magrig', I: 2, t: 20 }, range: [5, 120], whole: true, notWhole: 'Give a whole number of turns.', unit: 'turns',
            outside: (v) => `The nail has room for 5 to 120 turns, and ${v} is outside that.`,
            answer: 50,
            goal: (r) => (r.y === 15 ? '' : r.y < 15 ? `With ${r.x} turns it holds only ${r.y} clips: more turns are needed.` : `With ${r.x} turns it holds ${r.y} clips: fewer turns would do.`),
            hint: '0.3 × turns = 15. What number of turns makes that true?',
            hint2: 'Divide 15 by 0.3.',
            why: '15 ÷ 0.3 = 50 turns. Your line, read backwards: from the clips to the coil.' },

          { type: 'multi', title: 'Use it: the scrapyard crane',
            text: 'A scrapyard crane lifts old cars with an electromagnet, and drops them by switching off the current.',
            ask: 'The crane must lift a heavier car. Which changes would make its electromagnet stronger?',
            options: ['More turns in its coil', 'A larger current in its coil', 'Switching it off and on again', 'A plastic rod in place of the iron inside the coil'],
            answers: [0, 1],
            hint: 'Which two things did you change on your apparatus?',
            why: 'More turns and a larger current each made your electromagnet stronger, and they would make the crane’s stronger too. The iron inside the coil matters as well: it is the iron that becomes magnetised, so a plastic rod would make the crane far weaker.' },

          { type: 'write', title: 'Write your conclusion',
            ask: 'Say how the clips held depend on the turns, with evidence, compare the two currents, and explain.',
            starters: ['With the current kept the same, the clips held', 'For example,', 'With half the current', 'This is because the current in every turn'],
            points: ['The clips held are directly proportional to the turns: a straight line through the origin.', 'Evidence: two readings, or about 3 more clips for every 10 more turns at 2.0 A.', 'With 1.0 A the line is about half as steep: a larger current makes it stronger too.', 'Reason: the magnetic effect of the current in each turn adds up around the same nail.'],
            model: (lab) => { const d = Studio.inq.sorted(lab); const a = d[0], b = d[d.length - 1]; return `With the current kept at 2.0 A, the clips held were directly proportional to the turns: the graph is a straight line through the origin.${a && b ? ` With ${a.x} turns the nail held ${a.y} clips; with ${b.x} turns it held ${b.y}.` : ''} My line gives about ${Math.round(fitOf(lab, 0.3).m * 10)} more clips for every 10 more turns. With half the current, 1.0 A, the line was about half as steep, so a larger current also makes the electromagnet stronger. This is because the current in every turn has a magnetic effect, and the turns all wrap the same iron nail, so their effects add up.`; } },

          { type: 'next', title: 'Your next question',
            ask: 'What would you investigate next?',
            ideas: ['Does a thicker iron nail hold more clips with the same coil?', 'Does a steel nail stay magnetised after the current is switched off?', 'What happens to the clips if the current is reversed?', 'Do the turns have to be wound close together, or does spreading them out change anything?'] },
        ] },

      /* water warmed by a heating coil, read every minute; the line misses the origin; modelled, not measured */
      { id: 'coil', shape: 'linear', title: 'Warm it with a current', mins: 15,
        question: 'How does the temperature of water warmed by a heating coil change over ten minutes, and what difference does more water make?',
        finding: 'The temperature rose by about the same amount every minute: a straight line that starts at 30 °C, where the water began, and so misses the origin. 100 g of water rose about 1.45 °C each minute; 200 g rose about half as fast. The current converts electrical energy into heat in the coil at a steady rate, and twice the water needs twice the energy for the same rise.',
        sets: { data: '100 g of water', data2: '200 g of water' },
        vars: {
          x: { label: 'time', unit: 'min', min: 0, max: 10, major: 2, minor: 1, dp: 0 },
          y: { label: 'temperature', unit: '°C', min: 25, max: 50, major: 5, minor: 1, dp: 1 },
          key: 'tl',
        },
        model: (t) => 30 + 1.446 * t, model2: (t) => 30 + 0.723 * t,
        links: [
          { to: 'lp-heat', text: 'The heating effect of a current: the coil converts electrical energy into heat, which warms the water.' },
          { to: 'lp-kwh', text: 'Power is the energy converted each second: the coil’s steady power gives a steady rise.' },
          { to: 'lm-linf', text: 'Temperature = 30 + 1.45 × time: a linear function whose line meets the axis at the starting temperature.' },
          { to: 'lp-conv', text: 'Twice the water needs twice the energy for the same rise: no energy is lost, it is shared by more water.' },
        ],
        screens: [
          { type: 'predict', title: 'Wonder',
            text: 'In Three effects of a current, a coil warmed water for 2 minutes. Now the current stays on for 10 minutes, and the water is stirred and read every minute.',
            ask: 'How do you think the temperature of the water will rise?',
            options: ['By about the same amount every minute', 'Faster and faster', 'Quickly at first, then more and more slowly', 'Not at all until the water is hot'],
            after: 'Your prediction is saved. First, plan a fair test.' },

          { type: 'sort', title: 'Plan a fair test',
            text: 'This is the plan for one run, with 100 g of water in the cup from start to finish.',
            ask: 'Sort each variable.',
            bins: ['I change it', 'I measure it', 'I keep it the same'],
            items: [['The time since the switch was closed', 0], ['The temperature of the water', 1], ['The three cells and the coil', 2], ['The mass of water, 100 g', 2], ['The cup and its lid', 2], ['Stirring before each reading', 2]],
            hint: 'Here time is the thing that changes, and you read the thermometer each minute.',
            why: 'Time goes on by itself, so you choose when to read; the thermometer gives the temperature. The same cells, coil, water, cup and lid keep the heating the same, and stirring makes the reading the temperature of all the water, not just the water by the coil.' },

          { type: 'run', title: 'Read it every minute',
            ask: 'Record the temperature, wait a minute, and record again, for ten minutes.',
            rig: { type: 'coilrig', mass: 100 }, need: 6, max: 11, spread: 8,
            start: 'Record the temperature at 0 minutes, then wait.', more: 'Wait a minute, then record again.',
            auto: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            hint: 'Read it every minute, for the full ten minutes.',
            why: 'A reading every minute for ten minutes: enough to see whether the rise is steady.' },

          { type: 'plot', title: 'Plot your readings',
            ask: 'Plot each reading as a cross: across to the time, then up to the temperature.' },

          { type: 'fitline', title: 'Draw the line of best fit',
            ask: 'Drag the two ends of the line until it runs through the middle of your crosses.',
            why: 'Each reading carries a small error, so the crosses sit a little either side of the line. The line shows the trend.' },

          { type: 'trend', title: 'The pattern',
            ask: 'Which description fits your graph?',
            options: ['A straight line that misses the origin', 'A straight line through the origin', 'A curve that gets steeper', 'A curve that levels off'],
            answer: 0,
            wrong: { 1: 'Where does your line meet the temperature axis? Is it at 0 °C?', 2: 'Lay a ruler along your crosses. Do they bend upwards, away from it?', 3: 'Lay a ruler along your crosses. Do they bend away from it?' },
            why: 'The temperature rose by about the same amount every minute, so the crosses lie close to a straight line. It starts at 30 °C, the temperature of the water when the switch was closed, not at 0, so it misses the origin.' },

          { type: 'verdict', ask: 'Does your evidence support your prediction?', truth: [0],
            yes: 'Your evidence supports it: about the same rise every minute.',
            no: 'Your evidence overturned it. Look at the rise from 0 to 1 minute, then from 9 to 10 minutes. Are they very different?' },

          { type: 'number', title: 'The gradient',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Find the gradient of your line: the rise in temperature each minute.',
            answer: (lab) => +fitOf(lab, 1.45).m.toFixed(2), tol: 0.08, unit: '°C',
            hint: 'Read the temperature on your line at 10 minutes, take away 30, and divide by 10.',
            why: (lab) => `Your line rises about ${sn(fitOf(lab, 1.45).m, 2)} °C each minute.` },

          { type: 'choice', title: 'Where it starts',
            ask: 'Your line meets the temperature axis at about 30 °C. What does that number stand for?',
            options: ['The temperature of the water when the switch was closed', 'The rise in temperature each minute', 'The temperature at which the water stops warming', 'The temperature of the coil'],
            answer: 0,
            wrong: { 1: 'The rise each minute is the gradient, how steep the line is. Where the line starts is something else.', 2: 'Your line is still rising at 10 minutes. Where on the graph is 30 °C?', 3: 'The thermometer is in the water. At 0 minutes, what was it reading?' },
            why: 'At 0 minutes no time has passed, so the line starts at the water’s temperature when the switch was closed: 30.0 °C, the temperature of the room. In y = ax + b, b is that start and a is the rise each minute.' },

          { type: 'choice', title: 'Explain it',
            ask: 'Why does the water warm by about the same amount every minute?',
            options: ['The current in the coil converts electrical energy into heat at a steady rate, so each minute the same energy goes into the same water', 'The coil warms up more each minute as it gets used to the current', 'The current is used up a little more each minute', 'The water takes in heat only while it is cold'],
            answer: 0,
            wrong: { 1: 'The current and the coil stay the same all the way through. What does that say about the heat each minute?', 2: 'Current is never used up. What does the coil do to the electrical energy?', 3: 'Your line kept rising at the same rate as the water got warmer. What does that tell you?' },
            why: 'The cells and the coil stay the same, so the coil converts electrical energy into heat at a steady rate, a power of about 10 W, 10 J each second. The lid and the polystyrene keep nearly all of it in the water, so each minute brings the same rise. Hot water loses heat faster, so with no lid the line would begin to bend.' },

          { type: 'run', set: 'data2', title: 'Now with 200 g of water',
            ask: 'The same coil and cells, with 200 g of water at 30.0 °C. Read it every minute again, for ten minutes.',
            rig: { type: 'coilrig', mass: 200 }, need: 6, max: 11, spread: 8,
            start: 'Record the temperature at 0 minutes, then wait.', more: 'Wait a minute, then record again.',
            auto: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            hint: 'Read it every minute, for the full ten minutes.',
            why: 'The same times as before, so the two sets can be compared.' },

          { type: 'plot', set: 'data2', title: 'Plot them on the same graph',
            ask: 'Plot each new reading as a ring, beside your crosses.' },

          { type: 'multi', title: 'Compare the two',
            fig: { type: 'iqgraph', fit: true },
            ask: 'Which of these do your two sets show? Choose every one that is true.',
            options: ['Both lines start at about 30 °C', 'The 200 g line is about half as steep', 'The coil gives out the same heat each minute, so twice the water warms about half as much', 'The coil gives out less heat to 200 g of water', 'The 200 g line passes through the origin'],
            answers: [0, 1, 2],
            hint: 'Compare where the two lines start, and how far each has risen at 10 minutes.',
            why: 'Both start at 30 °C. In 10 minutes, 100 g rose about 14.5 °C and 200 g only about 7.2 °C: half as steep. The coil converts the same energy each minute either way; shared by twice the water, it warms each gram half as much.' },

          { type: 'aim', title: 'Use it, then test it',
            text: 'Your rule, for 100 g: the water starts at 30.0 °C and rises about 1.45 °C each minute.',
            ask: 'At what time, to the nearest tenth of a minute, does the thermometer reach 40.0 °C? Work it out; then the clock is stopped there and the thermometer read.',
            rig: { type: 'coilrig', mass: 100 }, range: [0, 10], unit: 'min',
            outside: (v) => `The current is on for 10 minutes, and ${v} minutes is outside that.`,
            answer: 6.9,
            goal: (r) => (Math.abs(r.y - 40) <= 0.15 ? '' : r.y < 40 ? `At ${r.x} minutes it reads ${r.y.toFixed(1)} °C: not yet 40.0 °C. Later.` : `At ${r.x} minutes it reads ${r.y.toFixed(1)} °C: past 40.0 °C. Sooner.`),
            hint: '30 + 1.45 × time = 40. What time makes that true?',
            hint2: 'The water must rise 10.0 °C. Divide 10 by 1.45.',
            why: 'It must rise 40.0 − 30.0 = 10.0 °C at about 1.45 °C a minute: 10 ÷ 1.45 is about 6.9 minutes, a little under 7. Your line, read backwards: from a temperature to a time.' },

          { type: 'choice', title: 'Use it: the kettle',
            text: 'A kettle boils 1 litre of water in 3 minutes.',
            ask: 'About how long will the same kettle take to boil 2 litres from the same starting temperature?',
            options: ['About 6 minutes: twice the water needs twice the energy, and the kettle converts the same energy each second', 'About 3 minutes: the kettle has the same power', 'About 1.5 minutes', 'About 12 minutes'],
            answer: 0,
            wrong: { 1: 'The same power means the same energy each second. Does 2 litres need the same energy as 1 litre?', 2: 'Would more water boil sooner? Think of your 200 g line.', 3: 'Twice the water needs twice the energy, not four times.' },
            why: 'The kettle’s power, the energy it converts each second, stays the same. Twice the water needs twice the energy for the same rise, so about twice the time: about 6 minutes, a little more in practice, since a kettle loses some heat. Boiling only the water you need saves energy.' },

          { type: 'write', title: 'Write your conclusion',
            ask: 'Say how the temperature changed, with evidence, compare the two masses of water, and explain.',
            starters: ['The temperature of the water rose', 'For example, in', 'With 200 g of water', 'This is because the current'],
            points: ['The temperature rose steadily: a straight line starting at 30 °C, which misses the origin.', 'Evidence: the rise each minute from your line, about 1.45 °C for 100 g, with units.', 'With 200 g, the line was about half as steep.', 'Reason: the coil converts electrical energy into heat at a steady rate; twice the water needs twice the energy for the same rise.'],
            model: (lab) => { const d = Studio.inq.sorted(lab); const a = d[0], b = d[d.length - 1]; return `The temperature of the water rose by about the same amount every minute: the graph is a straight line that starts at 30 °C and misses the origin.${a && b ? ` It read ${a.y.toFixed(1)} °C at ${a.x} minutes and ${b.y.toFixed(1)} °C at ${b.x} minutes.` : ''} My line rises about ${sn(fitOf(lab, 1.45).m, 2)} °C each minute for 100 g of water. With 200 g the line was about half as steep. This is because the current in the coil converts electrical energy into heat at a steady rate, so the same energy goes into the water each minute, and twice the water needs twice the energy for the same rise.`; } },

          { type: 'next', title: 'Your next question',
            ask: 'What would you investigate next?',
            ideas: ['With four cells in place of three, how much faster does the water warm?', 'Without the lid, does the line begin to bend as the water grows warmer?', 'Does cooking oil warm faster than water with the same coil?', 'How long would the coil take to boil the water, and would the line stay straight?'] },
        ] },
    ],

    simulate: [
      { title: 'A circuit of your own', intro: 'Tap a dashed box to change what is in it, add cells, and turn a variable resistor if you add one.',
        widget: { type: 'circuit', layout: 'series', cells: 2, cellsCtl: [1, 4], parts: { tl: 'sw', r: 'lamp', br: 'amm' }, edit: ['tl', 'r', 'br', 'bl', 'l'], choices: ['wire', 'gap', 'lamp', 'sw', 'res:10', 'var', 'amm', 'volt'], flow: true },
        prompts: ['Add a second lamp in series. What happens to the current, and to each lamp?', 'Put the voltmeter in place of a wire. Why does nothing work?', 'Make a circuit of wires and the ammeter only. Why is a short circuit dangerous?'] },
      { title: 'One cord, many plugs', intro: 'Plug appliances in, and choose the fuse.',
        widget: { type: 'fuse', offer: ['kettle', 'dryer', 'iron', 'cooker', 'tv', 'fan', 'charger'], fuses: [3, 5, 13, 'wire'], fuse: 13 },
        prompts: ['Which pairs of appliances can share this cord without melting the 13 A fuse?', 'Fit a 3 A fuse. Which appliance can still run on its own?', 'Put a thick wire in place of the fuse and overload the cord. Why is this so dangerous?'] },
      { title: 'The monthly bill', intro: 'Change how long each appliance is used, and the kind of lamps, and watch the bill.',
        widget: { type: 'bill' },
        prompts: ['Which appliance uses the most energy each day, and why: its power, its hours, or both?', 'Switch to LED lamps. How much does that save in 30 days?', 'Find two different ways to bring the bill under $60.'] },
    ],
  });
})();
