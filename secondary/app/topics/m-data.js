/* =========================================================
   Secondary Studio: Mathematics, Data (Sec 1)
   Scope: MOE G3 Mathematics syllabus, Secondary One, S1.1 to S1.4:
   simple concepts in collecting, classifying and tabulating data;
   analysis and interpretation of tables, bar graphs, pictograms, line
   graphs and pie charts; the purposes and uses, advantages and
   disadvantages of each; explaining why a given diagram misleads.
   Dot diagrams, histograms, stem and leaf diagrams, averages and
   probability are Secondary Two, and are left out.
   Interactives are in widgets/data.js.
   Lessons so far: From answers to a table, Bars and pictures, Line
   graphs. To come: pie charts, choosing a diagram, how one misleads.
   Flagged:
   - The thread of the topic: a question comes first, and it decides how
     the data are sorted and how they are drawn.
   - Sorting numbers into groups (journeys of 10 to 19 minutes) is used
     once, as classifying. Drawing such groups as a histogram is
     Secondary Two and is not mentioned.
   - Choosing whom to ask is met as common sense, without the words
     sample or bias, which the syllabus does not name.
   - Monthly rainfall in Singapore, and mean temperatures in Singapore
     and London (Heathrow), are climate means for 1991 to 2020 from the
     weather boxes on Wikipedia, the same figures as in g-forest.js. The
     twelve monthly rainfalls add up to 2113 mm.
   - The number of people in Singapore in 1821, 1824, 1826, 1849 and 1860
     is the series used, with its sources, in h-port.js. The count of
     29,980 in 1836 is from the census table in Wikipedia, Demographics
     of Singapore (read 22 Dec 2026); soldiers and convicts are not in it.
   - Every other set of data is made up, with sizes chosen to be
     believable: the surveys, the library, the bicycles, the paper, the
     trees, the field, the seedling and the water tank.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio, vary = S.vary, F = S.fresh; // quiz questions with new numbers each time (app/fresh.js)
  const it = S.alg.it, num = F.num;
  const term = (s) => `<span class="term">${s}</span>`;
  const M = (s) => `<span class="m">${it(s)}</span>`;
  const sum = (a) => a.reduce((x, y) => x + y, 0);

  /** A frequency table with its tallies already made. */
  const tallies = (groups, counts) => ({ type: 'tallyup', static: true, done: true, sorts: [{ name: '', groups }], items: counts.reduce((a, c, g) => a.concat(Array.from({ length: c }, () => ({ t: '', g: [g] }))), []) });
  const GO = ['Train', 'Bus', 'Walk', 'Car'], CAME = [15, 12, 8, 5];
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], DAY = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  /** Singapore, mean rainfall in each month (mm) and mean temperatures (°C), 1991 to 2020. */
  const RAIN = [221.6, 105.1, 151.7, 164.3, 164.3, 135.3, 146.6, 146.9, 124.9, 168.3, 252.3, 331.9];
  const SIN = [26.8, 27.3, 27.8, 28.2, 28.6, 28.5, 28.2, 28.1, 28.0, 27.9, 27.2, 26.8], LON = [5.6, 5.8, 7.9, 10.5, 13.7, 16.8, 19.0, 18.7, 15.9, 12.3, 8.4, 5.9];
  const YEARS = ['1821', '1824', '1826', '1849', '1860'], PEOPLE = [4.7, 10.7, 13.8, 52.9, 81.7];
  const FIELD = { type: 'chart', kind: 'line', cats: ['0800', '0900', '1000', '1100', '1200', '1300'], vals: [25, 26, 28, 32, 33, 33], unit: '°C', y: { label: 'Temperature / °C', from: 20, to: 36, step: 4, minor: 1 }, x: 'Time' };
  const TWO = { type: 'chart', kind: 'line', static: true, cats: MON, initials: true, sets: [{ name: 'Singapore', tag: [6, 31], vals: SIN }, { name: 'London', tag: [6, 14], vals: LON }], y: { label: 'Mean temperature / °C', to: 35, step: 5, minor: 1 } };
  const PAPER = { type: 'chart', kind: 'bar', static: true, cats: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], sets: [{ name: 'Class 1A', vals: [24, 30, 18, 22] }, { name: 'Class 1B', vals: [28, 26, 24, 20] }], y: { label: 'Paper / kg', to: 40, step: 10, minor: 2 } };

  S.topic({
    id: 'm-data', subject: 'maths', floor: 1,
    unit: 'Sec 1: tables, graphs and charts',
    blurb: 'A pile of answers says very little until somebody sorts it. Then a table can be read, and a good diagram can be read at a glance. You will turn twelve people’s own words into four numbers, build graphs by hand, and ask what each one is good for. Every diagram answers a question, so begin with the question.',

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'sort', title: 'From answers to a table', mins: 7, ideas: ['lm-table'],
        goal: 'Sort answers into groups, make a frequency table, and say whether the data can be trusted.',
        screens: [
          { type: 'widget', title: 'Twelve answers, twelve ways',
            text: 'A teacher asks twelve pupils how they came to school this morning. Everyone answers in their own words.',
            ask: 'Tap the group each answer belongs to.',
            widget: { type: 'tallyup', sorts: [{ name: 'How they came', groups: GO }], items: [
              { t: 'MRT', g: [0], no: 'The MRT is a train.' }, { t: 'bus 57', g: [1], no: 'Which group is that a kind of?' }, { t: 'on foot', g: [2], no: 'On foot is another way of saying walked.' },
              { t: 'my dad drove me', g: [3], no: 'What was this pupil sitting in?' }, { t: 'the train', g: [0], no: 'Look for the group with that name.' }, { t: 'I walked', g: [2], no: 'Look for the group with that name.' },
              { t: 'a taxi', g: [3], no: 'A taxi is a kind of car, and there is no group of its own for it here.' }, { t: 'two buses', g: [1], no: 'Two buses, but still one pupil and one way of travelling.' }, { t: 'Red Line from Bishan', g: [0], no: 'The Red Line is one of the MRT lines.' },
              { t: 'the school bus', g: [1], no: 'A school bus is a bus.' }, { t: 'walked with my sister', g: [2], no: 'Count the pupil who answered. How did that pupil come?' }, { t: 'train from Yishun', g: [0], no: 'Where the pupil came from does not matter here.' }] },
            hint: 'Read the answer with the ring round it, then ask which of the four it is a kind of.',
            why: 'Twelve different answers have become four numbers. The pupils’ own words are gone, but now you can see in one look which way is the most common.' },
          { type: 'say', title: 'A frequency table',
            text: [`The answers as they were given are the ${term('data')}. You kept a ${term('tally')}: one stroke for each answer, crossed off in fives so that they are quick to count.`,
              `The number of answers in a group is its ${term('frequency')}, and the whole thing is a ${term('frequency table')}. Here is a class of 40.`],
            fig: tallies(GO, CAME) },
          { type: 'number', title: 'One number has been rubbed out',
            text: 'Each of the 38 pupils in a class named one favourite subject.',
            fig: { type: 'datatable', cols: ['Subject', 'Frequency'], rows: [['Science', '11'], ['Mathematics', '9'], ['Art', '?'], ['English', '8'], ['History', '4']] },
            ask: 'How many pupils chose Art?', answer: 6,
            hint: 'Every pupil is counted once. What must all the frequencies add up to?',
            hint2: 'The four you can see add up to 32.',
            why: `The frequencies add up to the number of pupils, 38. The others make ${M('11 + 9 + 8 + 4 = 32')}, so Art has ${M('38 − 32 = 6')}. Adding them up is also the quickest check that nobody was missed.` },
          { type: 'choice', title: 'An answer that will not fit',
            text: 'One more pupil says, “I take the MRT, and then a bus.”',
            ask: 'Which rule keeps the table honest?',
            options: ['Count each pupil once, by the longest part of the journey', 'Put one stroke under Train and another one under Bus', 'Leave out everyone who uses two kinds of transport', 'Let whoever is counting decide, one pupil at a time'], answer: 0,
            wrong: { 1: 'Then the total would be larger than the number of pupils, and the table could not say how many pupils were asked.', 2: 'Then the table is silent about them, though many pupils may travel that way.', 3: 'Two people counting could then make two different tables from the same answers.' },
            hint: 'Each pupil should be counted once, in the same way whoever is counting.',
            why: 'Every answer needs one group, and only one. Another rule could work, or a new group called More than one. What matters is that the rule is the same for everyone and is written under the table.' },
          { type: 'choice', title: 'Sorting numbers',
            text: 'Next the class writes down how many minutes each journey took. Someone suggests these groups: 0 to 10, 10 to 20, 20 to 30.',
            ask: 'What goes wrong?',
            options: ['A journey of 10 minutes fits two groups', 'A journey of 15 minutes fits no group', 'The three groups are of different widths', 'Numbers cannot be put into groups'], answer: 0,
            wrong: { 1: '15 is between 10 and 20, so it has a group.', 2: 'Each group is 10 minutes wide.', 3: 'They can. The groups are ranges in place of names.' },
            hint: 'Try some journeys: 5 minutes, 10 minutes, 15 minutes.',
            why: 'Is a journey of 10 minutes in the first group or the second? One person says the first and another says the second. Groups must not overlap.' },
          { type: 'widget', title: 'Groups with clean edges',
            text: 'These groups do not overlap, and no whole number falls between them.',
            ask: 'Sort the ten journeys, all in minutes.',
            widget: { type: 'tallyup', sorts: [{ name: 'Minutes', groups: ['0 to 9', '10 to 19', '20 to 29', '30 to 39'] }], items: [12, 25, 10, 8, 19, 20, 31, 15, 5, 22].map((v) => ({ t: String(v), g: [Math.floor(v / 10)], no: { 10: 'The first group stops at 9. Which one begins at 10?', 19: '19 is less than 20, so it has not reached the next group yet.', 20: 'Which group begins at 20?' }[v] || `Find the two numbers that ${v} lies between.` })) },
            hint: 'The numbers at the edges are the ones to watch: 10, 19 and 20.',
            why: 'Equal groups with no gaps and no overlaps leave no doubt about where a number goes. The price is detail: the table no longer shows that one journey took exactly 19 minutes.' },
          { type: 'sort', title: 'How would you find out?', text: 'Data can be collected in different ways, and the question decides which.',
            ask: 'Match each question to the best way.',
            bins: ['Ask people', 'Measure', 'Watch and count', 'Look it up'],
            items: [['Which CCA do Sec 1 pupils like best?', 0], ['How fast does a bean plant grow?', 1], ['How many cars pass the gate in ten minutes?', 2], ['How much rain fell in Singapore in 1985?', 3], ['Why do some pupils skip breakfast?', 0], ['How often does a tossed coin land heads up?', 2]],
            hint: 'Who or what holds the answer: people, a ruler, your own eyes, or a record somebody kept?',
            why: `Asking people is a ${term('survey')}, and only a survey can find out what they think. Nobody can go back and measure the rain of 1985, but somebody kept a record.` },
          { type: 'choice', title: 'Ask it well',
            text: 'Some pupils want to know what others think of the food in the canteen.',
            ask: 'Which question would give the most useful data?',
            options: ['Is the food good, fair or poor?', 'You think the food could be better, don’t you?', 'How do you feel about the food and the queues?', 'Do you like eating?'], answer: 0,
            wrong: { 1: 'This one pushes people towards an answer.', 2: 'It asks two things at once, so an answer could be about either of them.', 3: 'Almost everyone says yes, and nobody learns anything about the canteen.' },
            hint: 'Imagine sorting a hundred answers to each question.',
            why: 'It does not push anyone, it asks one thing, and the answers are already in three groups that are easy to count.' },
          { type: 'choice', title: 'Whom did you ask?',
            text: 'A school has 1200 pupils. To find out how they travel, a class asks the first 40 pupils who walk out of the MRT station.',
            ask: 'What is wrong with the data?',
            options: ['Almost everyone asked came by train', 'Forty answers are too few for a table', 'Pupils forget how they travelled', 'The answers will not go into groups'], answer: 0,
            wrong: { 1: 'A table can hold 40 answers easily. Ask where these 40 were found.', 2: 'They had travelled that same morning.', 3: 'You have sorted answers like these already.' },
            hint: 'Where were these pupils standing when they were asked?',
            why: 'The counting could be perfect and the table would still mislead, because the pupils who were asked are not like the whole school. Asking every thirtieth name on the school’s list would be fairer.' },
          { type: 'number', title: 'Sorted two ways at once',
            text: 'This table sorts 81 pupils by their level and by whether they wear glasses. Three numbers are missing.',
            fig: { type: 'datatable', cols: ['', 'Sec 1', 'Sec 2', 'Total'], rows: [['Glasses', '18', '', '45'], ['No glasses', '22', '?', ''], ['Total', '40', '41', '81']] },
            ask: 'How many Sec 2 pupils do not wear glasses?', answer: 14,
            hint: 'Every row adds up to its total, and so does every column.',
            hint2: 'How many Sec 2 pupils do wear glasses? Use the first row.',
            why: `Along the first row, ${M('45 − 18 = 27')} Sec 2 pupils wear glasses. Down the Sec 2 column, ${M('41 − 27 = 14')} do not. Going the other way, ${M('81 − 45 = 36')} and ${M('36 − 22 = 14')}: two routes, one answer.` },
        ],
        takeaways: [
          'Sorting data into groups and counting each group makes a frequency table.',
          'Every answer goes into one group, and only one, so the frequencies add up to the number of answers.',
          'A tidy table can still mislead, if the wrong people were asked or the question pushed them.',
        ],
        say: { prompt: 'A friend sorts journey times into 0 to 10, 10 to 20 and 20 to 30 minutes. What goes wrong, and how would you mend it?',
          ref: 'The groups overlap. A journey of exactly 10 minutes, or 20, fits two groups, so two people could make different tables from the same data. I would use 0 to 9, 10 to 19 and 20 to 29, so that every whole number of minutes has one group and only one.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'bars', title: 'Bars and pictures', mins: 7, ideas: ['lm-graphs', 'lm-charts'],
        goal: 'Draw and read bar graphs and pictograms, and say what each is good for.',
        screens: [
          { type: 'widget', title: 'Turn numbers into heights',
            text: 'Here is the class of 40 again, and how they came to school. In a bar graph each frequency becomes a height.',
            ask: 'Drag each bar until it matches the table.',
            widget: { type: 'chart', kind: 'bar', build: true, cats: GO, vals: CAME, y: { label: 'Number of pupils', to: 16, step: 2, minor: 1 } },
            hint: 'Every line up the side is one pupil. The numbers count in twos.',
            why: 'They are the same four numbers, but your eye now compares heights. You can see that three times as many came by train as by car before you read a single number.' },
          { type: 'say', title: 'A fair bar graph',
            text: ['All the bars are equally wide, with equal gaps, so only the height says anything.',
              `The scale begins at 0 and goes up in equal steps. The axis says what is being counted, and the names go under the bars.`],
            fig: { type: 'chart', kind: 'bar', static: true, values: true, cats: GO, vals: CAME, y: { label: 'Number of pupils', to: 16, step: 2 } } },
          { type: 'number', title: 'What is one small step worth?',
            text: 'A library counts the books it lends on five days.',
            fig: { type: 'chart', kind: 'bar', static: true, cats: DAYS, vals: [42, 36, 50, 28, 46], y: { label: 'Books lent', to: 60, step: 10, minor: 2 } },
            ask: 'How many books were lent on Thursday?', answer: 28,
            hint: 'Count the small spaces between 20 and 30.',
            hint2: 'Five small spaces make 10 books.',
            why: `There are five small spaces from 20 to 30, so each one is ${M('10 ÷ 5 = 2')} books. Thursday’s bar ends four of them above 20, at 28.` },
          { type: 'choice', title: 'Two sets, side by side',
            text: 'Two classes collect old paper for four weeks. The legend says which bars are whose.',
            fig: PAPER,
            ask: 'In which week was the difference between the two classes the largest?',
            options: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], answer: 2, cols: true, keepOrder: true,
            wrong: { 0: 'The bars end at 24 and 28, a difference of 4\u00a0kg. Is there a week with more?', 1: 'It has the tallest bar, but the question is about the difference: 30 − 26 is 4\u00a0kg.', 3: 'The bars end at 22 and 20, only 2\u00a0kg apart.' },
            hint: 'Compare the two bars of each week with each other, not with the other weeks.',
            why: `In Week 3 they end at 24 and 18, so the difference is ${M('24 − 18 = 6')}\u00a0kg. Putting the two bars together makes this comparison easy. To follow one class through the month, look only at its shade.` },
          { type: 'widget', title: 'Pictures in place of bars',
            text: `A ${term('pictogram')} counts with a small picture, and its ${term('key')} says how many each one stands for. Bicycles were counted outside four blocks of flats.`,
            ask: 'Make each row match the table.',
            widget: { type: 'chart', kind: 'pict', build: true, cats: ['Block 1', 'Block 2', 'Block 3', 'Block 4'], vals: [12, 9, 7, 4], y: { label: 'Bicycles', to: 14, step: 2 }, key: { each: 2, icon: 'bike', of: 'bicycles' } },
            hint: 'One picture stands for 2 bicycles. What does half a picture stand for?',
            why: 'Block 1 needs six pictures for its 12 bicycles. Nine is an odd number, so Block 2 ends with half a picture, which stands for 1 bicycle.' },
          { type: 'number', title: 'Read the key first',
            text: 'Each picture here stands for more than one book.',
            fig: { type: 'chart', kind: 'pict', static: true, cats: ['Mon', 'Tue', 'Wed'], vals: [40, 35, 50], y: { label: 'Books', to: 60, step: 10 }, key: { each: 10, icon: 'book', of: 'books' } },
            ask: 'How many books were lent on the three days altogether?', answer: 125,
            hint: 'Count the pictures in every row, and mind the one that is cut in half.',
            hint2: 'There are twelve and a half pictures.',
            why: `There are 4, then 3 and a half, then 5 pictures, so 12 and a half altogether: ${M('12.5 × 10 = 125')} books.` },
          { type: 'number', title: 'Choose the key',
            text: 'A park has 12 rain trees, 18 palms and 30 fig trees. The pictogram must have only whole pictures, and as few of them as possible.',
            ask: 'How many trees should one picture stand for?', answer: 6,
            hint: 'The number must divide 12, 18 and 30 exactly. Which is the largest that does?',
            hint2: 'They all divide by 2, and by 3.',
            why: 'It is the highest common factor of 12, 18 and 30, from Number and indices. With 6 trees to a picture, the rows have 2, 3 and 5 pictures.' },
          { type: 'choice', title: 'Three and a bit',
            text: 'One row of this pictogram stands for 37 pupils.',
            fig: { type: 'chart', kind: 'pict', static: true, cats: ['Sec 1', 'Sec 2', 'Sec 3'], vals: [37, 20, 43], y: { label: 'Pupils', to: 60, step: 10 }, key: { each: 10, icon: 'person', of: 'pupils', part: 0.1 } },
            ask: 'What can a bar graph do that this cannot?',
            options: ['Show 37 so that it can be read exactly', 'Show which of the levels has the most', 'Catch the eye of somebody walking past it', 'Show three levels in a single diagram'], answer: 0,
            wrong: { 1: 'The longest row shows that already.', 2: 'That is what the pictures are good at.', 3: 'So does this one.' },
            hint: 'Try to read the first row without being told that it is 37.',
            why: 'A part of a picture is hard to read: is it 36, 37 or 38? A bar graph has a scale, so it can be exact. A pictogram gives that up for something friendly and quick to understand. Which is better depends on who will read it.' },
          { type: 'number', title: 'A year of rain',
            text: 'These bars are measured in millimetres. Each is the mean rainfall for that month in Singapore, from 1991 to 2020.',
            fig: { type: 'chart', kind: 'bar', static: true, cats: MON, initials: true, vals: RAIN, y: { label: 'Rainfall / mm', to: 350, step: 50, minor: 10 } },
            ask: 'How many months have more than 200\u00a0mm of rain?', answer: 3,
            hint: 'Lay a finger or a ruler along the line at 200.',
            why: 'Only January, November and December rise above the line at 200\u00a0mm. These are the months around the start of the northeast monsoon.' },
          { type: 'choice', title: 'How much of the year’s rain?',
            text: 'A whole year brings 2113\u00a0mm. November, December and January bring about 250, 330 and 220\u00a0mm.',
            fig: { type: 'chart', kind: 'bar', static: true, cats: MON, initials: true, vals: RAIN, hi: [0, 10, 11], y: { label: 'Rainfall / mm', to: 350, step: 50 } },
            ask: 'About what share of the year’s rain falls in these three months?',
            options: ['A tenth', 'A quarter', 'Two fifths', 'Three fifths'], answer: 2, cols: true, keepOrder: true,
            wrong: { 0: 'Add the three up first. How does the total compare with 2113\u00a0mm?', 1: 'Three months are a quarter of the year, but these are the three wettest.', 3: 'That would be more than half of 2113\u00a0mm. Add the three up.' },
            hint: 'Add the three rainfalls, then compare with about 2000.',
            why: `The three make about ${M('250 + 330 + 220 = 800')}\u00a0mm, and ${M('800 ÷ 2113 ≈ 0.38')}, close to two fifths. A quarter of the year brings two fifths of the rain. Rain does not come evenly, which is one reason a city needs reservoirs.` },
        ],
        takeaways: [
          'A bar graph compares amounts by height. Its bars are equally wide, and its scale begins at 0.',
          'Before reading any graph, find what one small step on the scale is worth, or what one picture stands for.',
          'A pictogram is friendly and quick to read, but it cannot show an awkward number exactly.',
        ],
        say: { prompt: 'The same numbers could go in a bar graph or a pictogram. What is each one better at?',
          ref: 'A bar graph has a scale, so any number can be read from it closely, and heights are easy to compare. A pictogram is friendlier and easy to understand at a glance, but it only suits numbers that make whole or half pictures, because a small part of a picture cannot be read exactly.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'lines', title: 'Line graphs', mins: 7, ideas: ['lm-graphs', 'lm-charts'],
        goal: 'Read a line graph, estimate between its points, and say when a line should not be drawn.',
        screens: [
          { type: 'widget', title: 'A morning on the field',
            text: 'The temperature on a school field was measured once every hour, from 0800 to 1300.',
            ask: 'Slide along the line to the time when it reached 30\u00a0°C.',
            widget: Object.assign({}, FIELD, { probe: true, find: 30 }),
            hint: 'Find 30 on the scale up the side, then go straight across until you meet the line.',
            why: 'The line crosses 30\u00a0°C halfway between 1000 and 1100, so at about 1030. Nobody measured the temperature then. The line lets you estimate it.' },
          { type: 'say', title: 'Dots are measured, lines are estimated',
            text: ['Each dot is a measurement. The lines that join them, in order, show how the temperature changed, and give an estimate for the times in between.',
              `A ${term('line graph')} suits something that is always there and always changing, such as a temperature or the height of a plant.`],
            fig: Object.assign({}, FIELD, { static: true }) },
          { type: 'choice', title: 'The steepest part',
            text: 'The same morning again.', fig: Object.assign({}, FIELD, { static: true }),
            ask: 'During which hour did the field warm up fastest?',
            options: ['0900 to 1000', '1000 to 1100', '1100 to 1200', '1200 to 1300'], answer: 1, cols: true, keepOrder: true,
            wrong: { 0: 'It rose 2\u00a0°C in that hour. Is any stretch steeper?', 2: 'It is hotter then, but it rose by only 1\u00a0°C.', 3: 'The line is level there, so the temperature did not change.' },
            hint: 'High up means hot. What shows how fast it changes?',
            why: 'From 1000 to 1100 the line is steepest: up 4\u00a0°C in one hour. Height tells you how much, and steepness tells you how fast. In Functions and graphs that steepness has a name, gradient.' },
          { type: 'widget', title: 'Draw one yourself',
            text: 'The height of a bean seedling, in centimetres, on every second day.',
            ask: 'Drag each point to its height.',
            widget: { type: 'chart', kind: 'line', build: true, cats: ['Day 0', 'Day 2', 'Day 4', 'Day 6', 'Day 8'], vals: [2, 3, 5, 9, 12], y: { label: 'Height / cm', to: 14, step: 2, minor: 1 } },
            hint: 'Every line up the side is 1\u00a0cm. The numbers count in twos.',
            why: 'Read the shape. The seedling grew slowly at first, fastest between day 4 and day 6, and still grew after that. A table holds the same numbers, but you have to work to see the story.' },
          { type: 'choice', title: 'A line that means nothing',
            text: 'A pupil draws this to show how the class of 40 came to school.',
            fig: { type: 'chart', kind: 'line', static: true, cats: GO, vals: CAME, y: { label: 'Number of pupils', to: 16, step: 2 } },
            ask: 'What is wrong with it?',
            options: ['Nothing lies between Train and Bus', 'The line should go up, not down', 'The scale should go up in ones', 'Four points are too few to join'], answer: 0,
            wrong: { 1: 'The order of the four names is a free choice. In another order the line would go up and down.', 2: 'Going up in twos is quite clear.', 3: 'Four measurements over time could be joined.' },
            hint: 'Put your finger halfway between Train and Bus. What would that point stand for?',
            why: 'Halfway between 1000 and 1100 there is a time. Halfway between Train and Bus there is nothing, so the line has nothing to say. Names call for bars.' },
          { type: 'choice', title: 'Two places, one graph',
            text: 'The mean temperature of each month in two cities, from 1991 to 2020.', fig: TWO,
            ask: 'What is the main difference?',
            options: ['London’s changes much more through the year', 'London’s is higher in the middle of the year', 'Singapore’s is lowest in the middle of the year', 'Both are at their highest in the same month'], answer: 0,
            wrong: { 1: 'London is at its warmest in July. Which line is on top in July?', 2: 'Follow Singapore’s line. It dips a little at the two ends of the year.', 3: 'Singapore’s highest is in May, and London’s is in July.' },
            hint: 'Compare the shapes of the two lines, not only their heights.',
            why: 'Singapore’s monthly mean stays between 26.8 and 28.6\u00a0°C, only 1.8\u00a0°C apart. London’s runs from 5.6 to 19.0\u00a0°C, which are 13.4\u00a0°C apart. Two lines on one pair of axes make both the gap and the shapes easy to compare.' },
          { type: 'number', title: 'Read the gap', fig: TWO,
            ask: 'About how many degrees warmer than London is Singapore in January?', answer: 21.2, tol: 1.5, unit: '°C',
            hint: 'Each small step up the side is 1\u00a0°C. Read both lines above Jan.',
            hint2: 'Singapore is close to 27\u00a0°C, and London is between 5 and 6\u00a0°C.',
            why: `The means are 26.8\u00a0°C and 5.6\u00a0°C, and ${M('26.8 − 5.6 = 21.2')}. Anything near 21\u00a0°C is a good reading.` },
          { type: 'choice', title: 'Look along the bottom',
            text: 'The number of people in Singapore, counted in five different years.',
            fig: { type: 'chart', kind: 'line', static: true, cats: YEARS, vals: PEOPLE, y: { label: 'People / thousands', to: 100, step: 20 }, x: 'Year' },
            ask: 'What makes this graph misleading?',
            options: ['Its years are not evenly spread, though its points are', 'Its scale up the side begins at 0, not at the first count', 'Its points are joined by straight lines, not by a curve', 'Its numbers are in thousands, not in single people'], answer: 0,
            wrong: { 1: 'Beginning at 0 is fair.', 2: 'Straight lines are the usual way to join measured points.', 3: 'The label says so, and it saves a lot of zeros.' },
            hint: 'How many years pass between each point and the next?',
            why: 'From 1824 to 1826 is 2 years, and from 1826 to 1849 is 23 years, yet both get the same width. That makes the growth after 1826 look like a sudden leap.' },
          { type: 'number', title: 'The years in their true places',
            text: 'The same five counts, with every year where it belongs.',
            fig: { type: 'datagraph', x: { label: 'Year', from: 1820, to: 1860, step: 10, minor: 2 }, y: { label: 'People / thousands', from: 0, to: 90, step: 10, minor: 2 }, h: 220, lines: [{ name: '', dots: true, pts: YEARS.map((y, i) => [+y, PEOPLE[i]]) }] },
            ask: 'About how many thousand people does the line suggest for 1836?', answer: 30.8, tol: 3, unit: 'thousand',
            hint: 'Find 1836 along the bottom, go up to the line, then across to the scale.',
            hint2: 'Each small step along the bottom is 2 years, and each small step up the side is 2 thousand people.',
            why: 'The line passes near 31 thousand. A count really was taken in 1836, and it was left off this graph: 29\u00a0980 people. The estimate was close because the town grew fairly steadily. Over 23 years it might not have. The closer together the measurements are, the more you can trust the line between them.' },
          { type: 'choice', title: 'Off the end of the graph',
            text: 'From 0800 to 1200 the field warmed from 25 to 33\u00a0°C, which is 2\u00a0°C an hour on average. A pupil carries on at that rate and says it will be 49\u00a0°C at 2000.',
            ask: 'What is the mistake?',
            options: ['The readings say nothing about the evening', 'The sum is wrong, and it should be 41\u00a0°C', 'The rate should be 4\u00a0°C, the fastest hour', 'The pupil should have begun from 0800'], answer: 0,
            wrong: { 1: `Eight hours at 2\u00a0°C an hour is 16\u00a0°C, and 33 + 16 is 49. The sum is right.`, 2: 'That would give an even stranger answer.', 3: 'Starting there gives 49\u00a0°C as well.' },
            hint: 'Is 49\u00a0°C at eight in the evening believable? Then what must have changed?',
            why: 'Between two readings, a line is a fair estimate. Beyond the last one it is only a guess that nothing will change, and here the Sun goes down. Always ask whether an answer makes sense.' },
        ],
        takeaways: [
          'A line graph shows how something changes over time. The dots are measured, and the lines between them are estimates.',
          'The steeper the line, the faster the change. A level line means no change.',
          'Join points only when there is something in between, and space the times truly along the axis.',
        ],
        say: { prompt: 'Why do we join the points for temperature through a day, but not for favourite sports?',
          ref: 'There is a temperature at every moment, so the line between two readings stands for something and can be used as an estimate. Between football and badminton there is nothing, so a line there would mean nothing. Favourite sports are names, and a bar graph suits them.' },
      },
    ],
    coming: ['Pie charts', 'Which diagram?', 'Diagrams that mislead'],

    keyIdeas: [
      { id: 'freq', text: 'A <b>frequency table</b> lists the groups and the number of answers in each. The frequencies add up to the number of answers.', say: 'What does a frequency table show, and what should its frequencies add up to?' },
      { id: 'groups', text: 'Groups must have <b>no gaps and no overlaps</b>, so that every answer goes into one group and only one.', say: 'What must be true of the groups you sort data into?' },
      { id: 'trust', text: 'Data can be trusted only if the <b>right people</b> were asked, and asked a clear question that does not push them.', say: 'What decides whether the data from a survey can be trusted?' },
      { id: 'bar', text: 'A <b>bar graph</b> compares amounts by height. The bars are equally wide, and the scale begins at 0.', say: 'What does a bar graph compare, and what makes it fair?' },
      { id: 'pict', text: 'A <b>pictogram</b> counts with pictures, and its key says how many each one stands for. It is friendly, but not exact.', say: 'What does the key of a pictogram tell you, and what is a pictogram not good at?' },
      { id: 'line', text: 'A <b>line graph</b> shows how something changes over time. The points are measured, and the lines between them are estimates.', say: 'What is measured and what is estimated on a line graph?' },
    ],
    glossary: [
      { term: 'data', def: 'Facts collected to answer a question, such as answers, counts or measurements.' },
      { term: 'survey', def: 'Collecting data by asking many people the same questions.' },
      { term: 'tally', def: 'A count kept with strokes, crossed off in fives.' },
      { term: 'frequency', def: 'The number of times something occurs, or the number of answers in a group.' },
      { term: 'frequency table', def: 'A table of groups, with the frequency of each.' },
      { term: 'bar graph', def: 'A diagram in which the height of each bar shows an amount.' },
      { term: 'pictogram', def: 'A diagram that shows amounts with rows of small pictures.' },
      { term: 'key (of a pictogram)', def: 'The line that says how many each picture stands for.' },
      { term: 'legend', def: 'The line that says which colour or shade stands for which set of data.' },
      { term: 'line graph', def: 'A diagram in which measured points are joined in order, usually to show change over time.' },
      { term: 'estimate', def: 'A sensible value for something that was not measured exactly.' },
    ],

    quiz: [
      vary({ lesson: 'sort', type: 'number', ask: 'What is the missing frequency?' }, [36, 9, 12, 5],
        (n, a, b, d) => ({ text: `Each of the ${n} pupils in a class chose one place for an outing.`, fig: { type: 'datatable', cols: ['Place', 'Frequency'], rows: [['Zoo', String(a)], ['Science centre', String(b)], ['Museum', '?'], ['Beach', String(d)]] }, answer: n - a - b - d,
          why: `All the frequencies add up to ${n}. The three you can see make ${M(`${a} + ${b} + ${d} = ${a + b + d}`)}, so the missing one is ${M(`${n} − ${a + b + d} = ${n - a - b - d}`)}.` }),
        (r) => { const a = r.int(4, 14), b = r.int(4, 14), d = r.int(3, 9), c = r.int(3, 12), n = a + b + c + d; return n >= 28 && n <= 40 ? [n, a, b, d] : null; }),
      vary({ lesson: 'sort', type: 'choice', answer: 0, ask: 'Which groups give every score one place, and only one?' }, [10],
        (w) => ({ text: `The scores in a quiz are whole numbers from 0 to ${3 * w - 1}.`, options: [`0 to ${w - 1}, ${w} to ${2 * w - 1}, ${2 * w} to ${3 * w - 1}`, `0 to ${w}, ${w} to ${2 * w}, ${2 * w} to ${3 * w}`, `0 to ${w - 2}, ${w} to ${2 * w - 2}, ${2 * w} to ${3 * w - 1}`, `1 to ${w}, ${w + 1} to ${2 * w}, ${2 * w + 1} to ${3 * w}`],
          why: `The first group ends at ${w - 1} and the next begins at ${w}, so nothing is missed and nothing is counted twice. In the others, a score such as ${w}, ${w - 1} or 0 has two places or none.` }),
        (r) => [r.pick([4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30])]),
      vary({ lesson: 'sort', type: 'number', ask: 'How many pupils in Sec 2 are not in a sports CCA?' }, [24, 40, 39, 50],
        (a, s1, s2, sp) => ({ text: `This table sorts ${s1 + s2} pupils in two ways.`, fig: { type: 'datatable', cols: ['', 'Sec 1', 'Sec 2', 'Total'], rows: [['Sports CCA', String(a), '', String(sp)], ['Other CCA', '', '?', ''], ['Total', String(s1), String(s2), String(s1 + s2)]] }, answer: s2 - (sp - a),
          why: `In Sec 2, ${M(`${sp} − ${a} = ${sp - a}`)} pupils are in a sports CCA. That leaves ${M(`${s2} − ${sp - a} = ${s2 - sp + a}`)} who are not.` }),
        (r) => { const s1 = r.int(36, 44), s2 = r.int(36, 44), a = r.int(12, 30), b = r.int(12, 30); return b < s2 - 4 && a < s1 - 4 && s2 - b !== a && s2 - b !== b ? [a, s1, s2, a + b] : null; }),
      { lesson: 'sort', type: 'choice', text: 'A town wants to know how often its people eat in restaurants.', ask: 'Whom should it ask?',
        options: ['People picked at random from a list of the whole town', 'People sitting in restaurants on a Saturday evening', 'People who work in the kitchens of the restaurants', 'People who write in to say that they would like to answer'], answer: 0,
        wrong: { 1: 'All of them eat in restaurants, so the data would say that everyone does.', 2: 'They are not like the rest of the town.', 3: 'Those who write in may be the ones who care most about restaurants.' },
        why: 'Everyone on the list has the same chance of being asked, so the answers should look like the whole town. The other groups are chosen by something to do with restaurants, and that tilts the answers.' },

      vary({ lesson: 'bars', type: 'number' }, [10, 2, 3, 42, 36, 50, 28, 46],
        (st, m, i, ...v) => { const lo = Math.floor(v[i] / st) * st, k = st / m, up = (v[i] - lo) / m; return { text: 'A library counts the visitors it has on five days.', fig: { type: 'chart', kind: 'bar', static: true, cats: DAYS, vals: v, y: { label: 'Visitors', to: st * 6, step: st, minor: m } }, ask: `How many visitors came on ${DAY[DAYS[i]]}?`, answer: v[i],
          why: `There are ${F.word(k)} small spaces from ${lo} to ${lo + st}, so each is worth ${M(`${st} ÷ ${k} = ${m}`)}. ${DAY[DAYS[i]]}’s bar ends ${F.word(up)} of them above ${lo}, at ${v[i]}.` }; },
        (r) => { const [st, m] = r.pick([[10, 2], [20, 4], [50, 10], [100, 20], [20, 5], [40, 10]]), k = st / m, v = [0, 1, 2, 3, 4].map(() => st * r.int(1, 5) + m * r.int(0, k - 1)), i = r.int(0, 4); return v[i] % st && new Set(v).size === 5 ? [st, m, i, ...v] : null; }),
      vary({ lesson: 'bars', type: 'number' }, [20, 3.5, 2, 5],
        (e, a, b, c) => ({ fig: { type: 'chart', kind: 'pict', static: true, cats: ['Stall 1', 'Stall 2', 'Stall 3'], vals: [a * e, b * e, c * e], y: { label: '', to: 6 * e, step: e }, key: { each: e, icon: 'book', of: 'books' } }, text: 'Three stalls sell old books at a school fair.', ask: 'How many books did they sell altogether?', answer: (a + b + c) * e,
          why: `There are ${M(`${num(a)} + ${num(b)} + ${num(c)} = ${num(a + b + c)}`)} pictures, and each stands for ${e} books: ${M(`${num(a + b + c)} × ${e} = ${(a + b + c) * e}`)}.` }),
        (r) => { const e = r.pick([4, 6, 8, 10, 12, 20, 50]), h = () => r.int(2, 12) / 2, a = h(), b = h(), c = h(), n = [a, b, c].filter((x) => x % 1).length; return n === 1 && new Set([a, b, c]).size === 3 && a + b + c <= 14 ? [e, a, b, c] : null; }),
      vary({ lesson: 'bars', type: 'number', ask: 'What is the largest number that one picture can stand for?' }, [8, 2, 3, 5],
        (h, a, b, c) => ({ text: `A pictogram must show ${a * h} cats, ${b * h} dogs and ${c * h} fish with whole pictures only.`, answer: h,
          why: `It must divide all three numbers, so it is their highest common factor. ${M(`${a * h} ÷ ${h} = ${a}`)}, ${M(`${b * h} ÷ ${h} = ${b}`)} and ${M(`${c * h} ÷ ${h} = ${c}`)}, and nothing larger divides all three.` }),
        (r) => { const h = r.int(3, 12), [a, b, c] = r.some([2, 3, 4, 5, 6, 7], 3); return F.gcd(F.gcd(a, b), c) === 1 ? [h, a, b, c] : null; }),
      vary({ lesson: 'bars', type: 'choice', keepOrder: true, cols: true, ask: 'In which month was the difference between the two shops the largest?' }, [18, 26, 30, 28, 14, 24, 32, 26],
        (a, b, c, d, e, f, g, h) => { const A = [a, c, e, g], B = [b, d, f, h], D = A.map((x, i) => Math.abs(x - B[i])), k = D.indexOf(Math.max(...D)), mo = ['April', 'May', 'June', 'July'];
          return { text: 'Two shops sell umbrellas.', fig: { type: 'chart', kind: 'bar', static: true, cats: mo, sets: [{ name: 'Shop P', vals: A }, { name: 'Shop Q', vals: B }], y: { label: 'Umbrellas sold', to: 40, step: 10, minor: 2 } }, options: mo, answer: k,
            why: `Compare the two bars of each month. The differences are ${D[0]}, ${D[1]}, ${D[2]} and ${D[3]}, so ${mo[k]} has the largest.` }; },
        (r) => { const v = Array.from({ length: 8 }, () => 2 * r.int(4, 19)), D = [0, 2, 4, 6].map((i) => Math.abs(v[i] - v[i + 1])), s = D.slice().sort((x, y) => y - x); const k = D.indexOf(s[0]), tall = Math.floor(v.indexOf(Math.max(...v)) / 2); return s[0] >= s[1] + 2 && s[3] > 0 && k !== tall ? v : null; } /* the tallest bar is in another month */),

      vary({ lesson: 'lines', type: 'number', unit: '°C' }, [9, 24, 29],
        (h, a, b) => ({ text: `A line graph joins two readings of temperature: ${a}\u00a0°C at ${String(h).padStart(2, '0')}00 and ${b}\u00a0°C at ${String(h + 1).padStart(2, '0')}00.`, ask: `What does the line give as an estimate for ${String(h).padStart(2, '0')}30?`, answer: (a + b) / 2,
          why: `Halfway along in time, a straight line is halfway up: ${M(`(${a} + ${b}) ÷ 2 = ${num((a + b) / 2)}`)}, or ${num((a + b) / 2)}\u00a0°C. It is an estimate, since nobody measured it then.` }),
        (r) => { const a = r.int(22, 29), b = a + r.int(1, 6); return [r.int(7, 11), a, b]; }),
      vary({ lesson: 'lines', type: 'choice', keepOrder: true, cols: true, ask: 'Between which two readings did the water level fall fastest?' }, [90, 80, 50, 35, 30],
        (...v) => { const T = ['0800', '0900', '1000', '1100', '1200'], D = v.slice(1).map((x, i) => v[i] - x), k = D.indexOf(Math.max(...D));
          return { text: 'A tank of water is being emptied.', fig: { type: 'chart', kind: 'line', static: true, cats: T, vals: v, y: { label: 'Level / cm', to: 100, step: 20, minor: 5 }, x: 'Time' }, options: D.map((_, i) => `${T[i]} to ${T[i + 1]}`), answer: k,
            why: `The line is steepest from ${T[k]} to ${T[k + 1]}. The level falls by ${D[k]}\u00a0cm in that hour, and by ${D.filter((_, i) => i !== k).join(', ').replace(/, (\d+)$/, ' and $1')}\u00a0cm in the others.` }; },
        (r) => { const v = [r.int(17, 20) * 5]; for (let i = 0; i < 4; i++) v.push(v[i] - 5 * r.int(1, 7)); const D = v.slice(1).map((x, i) => v[i] - x), s = D.slice().sort((x, y) => y - x); return v[4] >= 0 && s[0] >= s[1] + 10 ? v : null; }),
      { lesson: 'lines', type: 'choice', ask: 'Which of these should be drawn as a line graph?',
        options: ['The mass of a puppy, weighed every week', 'The favourite colours of forty pupils', 'The number of pupils in each of five CCAs', 'The heights of the five tallest buildings'], answer: 0,
        wrong: { 1: 'Colours are names. What would lie between red and blue?', 2: 'Nothing lies between one CCA and the next.', 3: 'Five separate buildings, so bars would suit them.' },
        why: 'The puppy has a mass at every moment, so the line between two weighings stands for something. The other three are separate things, and bars suit those.' },
      vary({ lesson: 'lines', type: 'number', unit: 'cm' }, [1, 3, 4, 6, 9, 13, 18],
        (i, j, ...v) => { const T = ['Day 0', 'Day 5', 'Day 10', 'Day 15', 'Day 20']; return { text: 'The height of a sunflower seedling.', fig: { type: 'chart', kind: 'line', static: true, cats: T, vals: v, y: { label: 'Height / cm', to: 24, step: 4, minor: 1 } }, ask: `How much did it grow from day ${i * 5} to day ${j * 5}?`, answer: v[j] - v[i],
          why: `Read ${v[i]}\u00a0cm at day ${i * 5} and ${v[j]}\u00a0cm at day ${j * 5}. It grew ${M(`${v[j]} − ${v[i]} = ${v[j] - v[i]}`)}\u00a0cm.` }; },
        (r) => { const v = [r.int(2, 5)]; for (let k = 0; k < 4; k++) v.push(v[k] + r.int(1, 6)); const i = r.int(0, 2), j = i + r.int(1, 4 - i); return v[4] <= 23 && j - i < 4 ? [i, j, ...v] : null; }),
    ],

    explain: [
      { q: 'A pupil wants to know how much exercise the pupils in a school get each week, and asks everyone in the football team. Explain why the data may mislead, and suggest a better way to choose whom to ask.', marks: 3,
        points: ['Football players train often, so they probably exercise more than most pupils', 'So the answers are not like those of the whole school', 'A better way: choose pupils from all levels in a way that has nothing to do with sport, such as every twentieth name on the school’s list'],
        model: 'Pupils in the football team train every week, so they probably exercise more than most of the school. Their answers would make the whole school look more active than it is. It would be better to ask pupils chosen from every level in a way that has nothing to do with sport, such as every twentieth name on the school’s list.' },
      { q: 'A pupil draws a line graph to show how many pupils chose each of five favourite sports. Explain why a bar graph would be better.', marks: 2,
        points: ['The sports are separate groups, so nothing lies between one and the next', 'So the line between two points has no meaning, while bars simply compare the number in each group'],
        model: 'The five sports are separate groups, and there is nothing between football and badminton. A line joining them would suggest values in between that do not exist. A bar graph shows one bar for each sport, so the numbers can be compared without saying anything about what lies between.' },
      { q: 'The temperature of a room is measured at 0900 and at 1000, and the two points are joined with a straight line. What does the line tell you about 0930, and why can you not be sure of it?', marks: 2,
        points: ['It gives an estimate, halfway between the two readings', 'Nobody measured it at 0930, and the temperature may not have changed steadily'],
        model: 'Halfway along, the line gives a temperature halfway between the two readings, and that is a sensible estimate for 0930. It is not certain, because nobody measured it then. The temperature could have risen quickly at first and slowly later.' },
    ],

    simulate: [
      { title: 'One list, two questions', intro: 'Fourteen pupils each say how they came to school and how many minutes it took. Sort the same answers by either one.',
        widget: { type: 'tallyup', sorts: [{ name: 'How they came', groups: GO }, { name: 'How long it took', groups: ['0 to 9 min', '10 to 19 min', '20 to 29 min', '30 to 39 min'] }],
          items: [['Train', 32], ['Bus', 18], ['Walk', 6], ['Car', 14], ['Train', 25], ['Walk', 10], ['Bus', 27], ['Train', 38], ['Bus', 20], ['Walk', 9], ['Car', 11], ['Train', 29], ['Bus', 34], ['Train', 30]].map(([g, m]) => ({ t: `${g}, ${m}`, g: [GO.indexOf(g), Math.floor(m / 10)], no: ['The word tells you the group.', `${m} minutes lies between which two numbers?`] })) },
        prompts: ['Which question does each table answer? What does each one hide?', 'Do pupils who come by train have longer journeys? Can either table tell you, or do you need a new one?'] },
      { title: 'Three ways to draw it', intro: 'Drag the bars or the points, or change the form with the buttons. The numbers stay the same when the form changes.',
        widget: { type: 'chart', kind: 'bar', vary: ['kind'], cats: ['Jan', 'Feb', 'Mar', 'Apr', 'May'], vals: [6, 9, 4, 11, 14], y: { label: 'Books read', to: 16, step: 2, minor: 1 }, key: { each: 2, icon: 'book', of: 'books' } },
        prompts: ['Make a set of numbers that looks good as a line graph and poor as a pictogram.', 'Would the line still make sense if the names under it were five pupils and not five months?'] },
      { title: 'Between the readings', intro: 'Slide along a day on a school field, and see what was measured and what is only estimated.',
        widget: Object.assign({}, FIELD, { probe: true, at: 2.5 }),
        prompts: ['At which times could you be most wrong? What might have happened between two readings?', 'How would you make the estimates easier to trust?'] },
    ],
  });
})();
