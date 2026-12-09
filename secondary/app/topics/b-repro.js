/* =========================================================
   Biology · Reproduction · Lower Secondary
   Unit: the human sexual reproductive system. The parts of the
   male and female systems and what each does; fertilisation; the
   menstrual cycle. Puberty and heredity, and health and choices,
   come in the later lessons.
   Source: MOE G2/G3 Lower Secondary Science syllabus (2021),
   topic 16, "Human Sexual Reproductive System": the union of the
   nuclei of an egg and a sperm (inputs of a system) forms a
   fertilised egg which develops into a new individual (output of
   a system); the system facilitates heredity; (starred) a unique
   combination of genetic information from the mother and the
   father; the physical changes of puberty as an effect of hormones
   on other systems (details of the hormonal system not required);
   how the parts of the male and female systems are involved in
   fertilisation; how parts of the female system are involved in
   the menstrual cycle; how temporary and permanent birth control
   methods prevent conception; the harmful consequences of
   sexually transmitted infections (syphilis, gonorrhoea, AIDS),
   and that bacterial ones can be cured by antibiotics but viral
   ones cannot; the practice outcome on the consequences and issues
   of abortion and premarital sex; and the values outcomes on
   substance abuse and the foetus and (starred) the world's growing
   population. From the theme: how the parts work together, and how
   the disruption of one part affects the system.
   Notes on scope:
   Both systems are drawn as plans from the front, not anatomy.
   The male parts named are the testes, scrotum, sperm ducts,
   prostate gland (standing for the glands that add the fluid),
   urethra and penis; the bladder is drawn dashed, as not part of
   the system. The female parts are the ovaries, oviducts, uterus,
   cervix and vagina. The female urethra is mentioned once and not
   drawn.
   The cycle is the usual textbook one: 28 days, menstruation on
   days 1 to 5, the egg released on day 14; the screens say that
   real cycles vary. Sperm living up to about three days in the
   female body and an egg about one day are typical textbook
   figures; the fertile period of days 11 to 17 is the usual
   textbook range, allowing for the day of release varying.
   Hormones are not named in the cycle (details of the hormonal
   system are not required). The placenta, the menstrual hormones
   and the stages of birth are Sec 3 and 4.
   An egg about 0.1 mm across and millions of sperm released, of
   which a few hundred reach the oviducts, are typical textbook
   figures. The testes are said to be a few degrees cooler than
   the body.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;
  const late = (d) => (d < 14 ? `On day ${d} the egg is still ripening in the ovary. Go later.` : `By day ${d} the egg has already been released. Go earlier.`);
  const fertileWrong = (d) => (d < 11 ? `Sperm released on day ${d} would die before the egg is released, on about day 14.` : `By day ${d}, the egg released on about day 14 has died.`);

  window.Studio.topic({
    id: 'b-repro', subject: 'biology', floor: 1,
    unit: 'Lower Sec: the human reproductive system',
    blurb: 'Every living thing dies in the end, so every kind survives only by making new individuals. This unit names the parts of the male and female reproductive systems and what each does, follows an egg and a sperm to fertilisation, and steps through the monthly cycle that prepares the uterus.',

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'systems', title: 'The reproductive systems', mins: 7, ideas: ['lb-repsys'],
        goal: 'Name the parts of the male and female reproductive systems and say what each one does.',
        screens: [
          { type: 'choice', title: 'Why reproduce?',
            text: 'A tortoise can live for over a hundred years; a mayfly lives for a day or two as an adult. Both die in the end.',
            ask: 'Why does every kind of living thing need to reproduce?',
            options: ['Every individual dies in the end, so without new individuals the kind would die out', 'An individual needs young to look after it when it is old', 'Reproducing keeps an individual alive for longer', 'Only animals that live for a short time need to reproduce'], answer: 0,
            hint: 'What happens to a kind of living thing if none of its members reproduce?',
            wrong: { 1: 'Many animals never meet their young. What happens to the kind as a whole if no young are made?', 2: 'Reproducing does not lengthen a life. What does it make?', 3: 'Even a tortoise dies in the end. What then keeps tortoises in the world?' },
            why: 'Reproduction makes new individuals of the same kind. Every individual dies, so a kind of living thing survives only while its members reproduce.' },
          { type: 'say', title: 'Two parents, two sex cells',
            text: [`In ${term('sexual reproduction')}, two parents each give one ${term('sex cell')}: a ${term('sperm')} from the male and an ${term('egg')} from the female.`, `Each parent’s ${term('reproductive system')} makes its sex cells and brings them together. Its main job is reproduction: making a new individual.`] },
          { type: 'widget', title: 'The male system',
            text: 'This plan shows the male reproductive system from the front. The bladder, drawn dashed, is not part of it.',
            ask: 'Tap each part to read what it does.',
            widget: { type: 'repsys', sys: 'male' },
            why: 'Sperm are made in the testes, which hang in the scrotum. The sperm ducts carry them to the urethra, the glands add a fluid, and the semen leaves through the urethra, which runs through the penis.' },
          { type: 'widget', title: 'A sperm’s path',
            ask: 'Tap the parts a sperm passes through, from where it is made to where it leaves the body.',
            widget: { type: 'repsys', sys: 'male', goal: { order: ['testis', 'spermduct', 'urethra'], who: 'a sperm', start: 'Where are sperm made?', prompt: 'Tap the part where sperm are made, then each part a sperm passes through.', done: 'Made in a testis, along a sperm duct, and out through the urethra in the penis.' } },
            hint: 'Start where sperm are made.',
            why: 'A sperm is made in a testis, carried along a sperm duct, and leaves through the urethra, which runs through the penis. On the way, the prostate gland and other glands add a fluid, so what leaves the body is semen.' },
          { type: 'choice', title: 'Outside the body',
            text: 'The testes hang outside the body, in the scrotum.',
            ask: 'Why?',
            options: ['Sperm develop best a little below body temperature, and the scrotum is a few degrees cooler', 'There is no room for them inside the body', 'So that sperm can be released more quickly', 'To keep them warmer than the rest of the body'], answer: 0,
            hint: 'Think about temperature.',
            wrong: { 1: 'Room is not the reason. What is different about the temperature outside the body?', 2: 'Being outside does not speed up release. What is different about the temperature there?', 3: 'Outside the body is cooler, not warmer.' },
            why: 'Sperm develop best at a temperature a little below that of the rest of the body. In the scrotum, outside the body, the testes are a few degrees cooler.' },
          { type: 'widget', title: 'The female system',
            text: 'This plan shows the female reproductive system from the front.',
            ask: 'Tap each part to read what it does.',
            widget: { type: 'repsys', sys: 'female' },
            why: 'The two ovaries hold the eggs and release one about once a month. The oviducts carry an egg towards the uterus, where a baby develops. The cervix, at the neck of the uterus, opens into the vagina, which leads to the outside.' },
          { type: 'widget', title: 'Find it',
            ask: 'Tap the part that widens at birth to let the baby out of the uterus.',
            widget: { type: 'repsys', sys: 'female', goal: { find: 'cervix', wrong: { vagina: 'The baby passes along the vagina, but first it must pass the narrow ring of muscle at the neck of the uterus. Which part is that?', uterus: 'The uterus holds the baby and pushes it out. What must widen to let the baby through?' } } },
            hint: 'Look for a narrow ring of muscle at the neck of the uterus.',
            why: 'The cervix is a narrow ring of muscle at the neck of the uterus. It stays closed during a pregnancy and widens at birth, so the baby can pass from the uterus into the vagina.' },
          { type: 'sort', title: 'Male or female?',
            ask: 'Sort each part into the system it belongs to.',
            bins: ['Male system', 'Female system'],
            items: [['testis', 0], ['sperm duct', 0], ['scrotum', 0], ['penis', 0], ['ovary', 1], ['oviduct', 1], ['uterus', 1], ['cervix', 1]],
            hint: 'Which parts make or carry sperm, and which release or carry eggs?',
            why: 'The testes make sperm, held in the scrotum, and the sperm ducts and penis carry them. The ovaries release eggs, the oviducts carry them, and the uterus and cervix hold and release the baby.' },
          { type: 'choice', title: 'Two sex cells',
            ask: 'Which describes the two sex cells?',
            options: ['A sperm is tiny and swims with its tail; an egg is much larger and cannot swim', 'Both are the same size, and both can swim', 'An egg swims to the sperm; a sperm cannot move', 'A sperm is larger than an egg, because it carries more'], answer: 0,
            hint: 'Which one has a tail?',
            wrong: { 1: 'They are very different in size. Which one has a tail?', 2: 'It is the other way round. Which one has a tail?', 3: 'A sperm is one of the smallest cells in the body.' },
            why: 'A sperm is one of the smallest cells in the body, with a tail to swim; from puberty, millions are made every day. An egg is one of the largest, about 0.1 mm across, and cannot swim; usually one is released each month.' },
          { type: 'choice', title: 'One tube, two jobs',
            ask: 'Which part of the male system carries semen at some times and urine at others?',
            options: ['The urethra', 'The sperm duct', 'The bladder', 'The prostate gland'], answer: 0,
            hint: 'Which tube starts at the bladder?',
            wrong: { 1: 'A sperm duct carries only sperm, from a testis. Which tube starts at the bladder?', 2: 'The bladder stores urine and is not part of the reproductive system. Which tube carries what leaves it?', 3: 'The gland adds a fluid. Which tube runs through it?' },
            why: 'The urethra carries urine from the bladder and, at other times, semen, never both at once. In the female, urine leaves through a separate, short urethra, not drawn here, which opens in front of the vagina.' },
        ],
        takeaways: [
          'Reproduction makes new individuals; without it, a kind of living thing would die out.',
          'Sperm are made in the testes, carried by the sperm ducts, and leave through the urethra in the penis, in a fluid from the glands: semen.',
          'The ovaries release eggs; the oviducts carry them towards the uterus, where a baby develops; the cervix and the vagina lead to the outside.',
        ],
        say: { prompt: 'In your own words: what do the testes, the ovaries and the uterus each do?',
          ref: 'The testes make sperm. The ovaries hold eggs and release one about once a month. The uterus is where a fertilised egg settles in the lining and develops into a baby.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'fertilise', title: 'Fertilisation', mins: 7, ideas: ['lb-fert'],
        goal: 'Describe how the parts of both systems bring an egg and a sperm together, and what happens at fertilisation.',
        screens: [
          { type: 'widget', title: 'Egg meets sperm',
            text: 'Before a new individual can begin, an egg and a sperm must meet.',
            ask: 'Follow an egg and a sperm, step by step, to the end.',
            widget: { type: 'journey', goal: { end: true } },
            hint: 'Use Next step until the last step.',
            why: 'An egg released by an ovary meets sperm in the oviduct. The nucleus of one sperm fuses with the nucleus of the egg. The fertilised egg divides as it is moved to the uterus, where it sinks into the thick lining and grows.' },
          { type: 'widget', title: 'Where they meet',
            ask: 'Tap the part where an egg and a sperm usually meet.',
            widget: { type: 'repsys', sys: 'female', goal: { find: 'oviduct', wrong: { uterus: 'The fertilised egg settles in the uterus, but it was fertilised before it got there. Where is the egg just after it leaves the ovary?', ovary: 'The ovary releases the egg, but sperm do not reach it there. Where does the egg go next?', cervix: 'Sperm pass through the cervix, but the egg is far above it. Where is the egg?', vagina: 'Sperm are released here, but the egg is far above it. Where is the egg?' } } },
            hint: 'Where does the egg go just after it leaves the ovary?',
            why: 'An egg is released into an oviduct, and sperm swim up into the oviducts to meet it. Fertilisation usually happens in the oviduct, and the fertilised egg then moves on to the uterus.' },
          { type: 'say', title: 'Fertilisation',
            text: [`${term('Fertilisation')} is the fusing of the nucleus of a sperm with the nucleus of an egg. The cell it forms is a ${term('fertilised egg')}.`, `As a system: an egg and a sperm go in, and a new individual comes out. The fertilised egg divides again and again; the ball of cells grows into an ${term('embryo')}, then a ${term('foetus')}, and is born as a baby about nine months later.`] },
          { type: 'widget', title: 'The sperm’s way in',
            ask: 'Tap the parts a sperm passes through, from where it is released to where it meets an egg.',
            widget: { type: 'repsys', sys: 'female', goal: { order: ['vagina', 'cervix', 'uterus', 'oviduct'], who: 'a sperm', start: 'Where are sperm released during sexual intercourse?', prompt: 'Tap where sperm are released, then each part they swim through to reach an egg.', done: 'From the vagina, through the cervix and the uterus, into an oviduct.' } },
            hint: 'During sexual intercourse, the penis places semen in the vagina.',
            why: 'During sexual intercourse, the penis places semen in the vagina, near the cervix. The sperm swim through the cervix, up through the uterus and into the oviducts, where an egg may be waiting.' },
          { type: 'choice', title: 'So many sperm',
            text: 'Millions of sperm are released, but only a few hundred reach the oviducts, and only one fertilises an egg.',
            ask: 'Why are so many released?',
            options: ['Most die or swim the wrong way, so millions give a good chance that one reaches the egg', 'Each sperm carries a different part of the baby', 'Many sperm must fuse with one egg', 'The extra sperm are food for the egg'], answer: 0,
            hint: 'How many of them get as far as the oviducts?',
            wrong: { 1: 'One sperm is enough to fertilise an egg. Why might millions be needed for one to get there?', 2: 'Only one sperm fuses with the egg. Why might millions be needed for one to get there?', 3: 'The egg carries its own food. How many sperm get as far as the oviducts?' },
            why: 'The journey is long for something so small, and most sperm die or swim the wrong way. Releasing millions makes it likely that a few reach the egg; only one enters it.' },
          { type: 'choice', title: 'What the sperm brings',
            ask: 'At fertilisation, what does the sperm add to the egg?',
            options: ['Its nucleus, which holds genetic material from the father', 'Food for the fertilised egg to grow', 'A second egg', 'Its tail, which grows into the embryo'], answer: 0,
            hint: 'Fertilisation is the fusing of two parts. Which parts?',
            wrong: { 1: 'The egg already holds the food. What part of the sperm fuses with the egg?', 2: 'A sperm is not an egg. What part of it fuses with the egg?', 3: 'The tail is left behind. What part of the sperm fuses with the egg?' },
            why: 'Only the nucleus of the sperm joins the egg. The nucleus of each sex cell holds genetic material, so the fertilised egg has genetic material from both parents: the start of heredity, in a later lesson.' },
          { type: 'order', title: 'In order',
            ask: 'Put these in order, from sperm released to a baby beginning to grow.',
            items: ['Sperm are released in the vagina', 'Sperm swim through the cervix and the uterus', 'A sperm meets an egg in an oviduct', 'The nuclei of the sperm and the egg fuse', 'The fertilised egg divides as it moves to the uterus', 'The ball of cells sinks into the lining of the uterus'],
            hint: 'Start where the sperm are released. End where the baby grows.',
            why: 'The sperm swim up from the vagina, through the cervix and the uterus, to meet an egg in an oviduct. Fertilisation comes next, then the fertilised egg divides on its way down to the uterus, and settles in the lining.' },
          { type: 'choice', title: 'A thick lining',
            ask: 'Why must the lining of the uterus be thick when the ball of cells arrives?',
            options: ['It sinks into the lining, which protects it and supplies what it needs to grow', 'A thick lining stops any more sperm reaching it', 'The lining becomes the baby’s skin', 'A thick lining pushes it back into the oviduct'], answer: 0,
            hint: 'What does the ball of cells do when it reaches the uterus?',
            wrong: { 1: 'That is not the lining’s job. What does the ball of cells do when it arrives?', 2: 'The baby grows its own skin. What does the ball of cells do when it arrives?', 3: 'It stays in the uterus. What does it do when it arrives?' },
            why: 'The ball of cells sinks into the thick lining, which protects it and, through the mother’s blood, supplies the food and oxygen it needs. The next lesson shows how the lining thickens each month.' },
          { type: 'choice', title: 'An egg that cannot swim',
            ask: 'An egg cannot swim. How does it move from the ovary to the uterus?',
            options: ['The wall of the oviduct moves it slowly along', 'Sperm push it there', 'It is carried in the blood', 'It falls, because the uterus is below the ovaries'], answer: 0,
            hint: 'It travels inside a tube. What could move it?',
            wrong: { 1: 'Sperm swim towards the egg, not behind it. What could move it along the tube?', 2: 'The egg travels inside the oviduct, not in the blood.', 3: 'The oviduct runs sideways and down, and the egg does not fall freely. What moves it?' },
            why: 'The muscular wall of the oviduct, with tiny hairs lining it, moves the egg slowly along; the journey takes a few days.' },
          { type: 'choice', title: 'A blocked oviduct',
            text: 'After an infection, scar tissue has blocked both of a woman’s oviducts. Her ovaries still release eggs.',
            ask: 'Why can she not become pregnant in the usual way?',
            options: ['Sperm cannot reach the eggs, and eggs cannot reach the uterus, so fertilisation cannot happen', 'Her eggs cannot ripen', 'The lining of her uterus cannot thicken', 'Her ovaries can no longer release eggs'], answer: 0,
            hint: 'Where do the egg and the sperm meet?',
            wrong: { 1: 'Her ovaries are unharmed. Where do the egg and sperm meet?', 2: 'Her uterus is unharmed. Where do the egg and sperm meet?', 3: 'The question says they still release eggs. Where do the egg and sperm meet?' },
            why: 'The egg and the sperm meet in the oviduct. With both blocked, they cannot meet, so one damaged part stops the whole system. Some infections, among them some that are passed on through sex, can block the oviducts in this way: a later lesson.' },
        ],
        takeaways: [
          'Fertilisation is the fusing of the nucleus of a sperm with the nucleus of an egg; it usually happens in an oviduct.',
          'Sperm swim from the vagina through the cervix and the uterus to the oviducts; the oviduct moves the egg along from the ovary.',
          'The fertilised egg divides as it moves to the uterus, sinks into the thick lining, and develops into a baby over about nine months.',
        ],
        say: { prompt: 'In your own words: what is fertilisation, and where does it usually happen?',
          ref: 'Fertilisation is the fusing of the nucleus of a sperm with the nucleus of an egg, forming a fertilised egg. It usually happens in an oviduct, after the sperm have swum up from the vagina through the cervix and the uterus.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'cycle', title: 'The menstrual cycle', mins: 7, ideas: ['lb-mens'],
        goal: 'Describe how the ovaries and the uterus change during the menstrual cycle, and why.',
        screens: [
          { type: 'widget', title: 'Twenty eight days',
            text: 'From puberty, the female system repeats a cycle of changes, usually about once a month. Day 1 is the first day of menstruation, often called a period.',
            ask: 'Step through the cycle from day 1 to day 28, watching the egg and the lining of the uterus.',
            widget: { type: 'cycle', day: 1, goal: { reach: 28 } },
            hint: 'Use the + button to move a day at a time.',
            why: 'Over the 28 days, an egg ripens and is released on about day 14, while the lining of the uterus breaks down, builds up again and goes on thickening.' },
          { type: 'widget', title: 'The day of release',
            ask: 'Find the day on which an ovary releases an egg.',
            widget: { type: 'cycle', day: 1, goal: { days: [14, 14], wrong: late } },
            hint: 'Watch the egg in the ovary.',
            why: 'In a cycle of 28 days, an egg is usually released on about day 14, halfway through. It is released into an oviduct, and lives for about a day.' },
          { type: 'say', title: 'The menstrual cycle',
            text: [`The ${term('menstrual cycle')} lasts about 28 days, though it varies. About halfway through, an ovary releases an egg: ${term('ovulation')}.`, `Meanwhile the lining of the uterus thickens, ready to receive a fertilised egg. If no egg is fertilised, the lining breaks down and leaves the body through the vagina with a little blood: ${term('menstruation')}, which lasts about five days.`] },
          { type: 'choice', title: 'Why thicken?',
            ask: 'Why does the lining of the uterus thicken after menstruation?',
            options: ['To be ready to receive a fertilised egg, which sinks into it', 'To push the egg out of the ovary', 'To make the next egg', 'To stop sperm reaching the uterus'], answer: 0,
            hint: 'What sinks into the lining if an egg is fertilised?',
            wrong: { 1: 'The lining is in the uterus, far from the ovary. What sinks into it?', 2: 'Eggs ripen in the ovaries. What sinks into the lining?', 3: 'Sperm pass through the uterus. What sinks into the lining?' },
            why: 'A fertilised egg divides into a ball of cells that sinks into the lining. A thick lining is ready to protect it and supply what it needs, so the lining is rebuilt every cycle.' },
          { type: 'choice', title: 'No fertilisation',
            text: 'An egg is released on day 14, and no sperm meets it.',
            ask: 'What happens next?',
            options: ['The egg dies; about two weeks later the lining breaks down, and menstruation starts the next cycle', 'The egg waits in the oviduct until a sperm arrives', 'The lining stays thick until a fertilised egg arrives', 'The egg grows into a baby without a sperm'], answer: 0,
            hint: 'How long does an egg live after it is released?',
            wrong: { 1: 'An egg lives only about a day after it is released. What happens to the lining then?', 2: 'Without a fertilised egg, the lining is not kept. What happens to it?', 3: 'A new individual needs both a sperm and an egg.' },
            why: 'An egg lives for about a day. With no fertilised egg to receive, the lining is not needed; about two weeks after the egg was released it breaks down and leaves the body, which is menstruation and day 1 of the next cycle.' },
          { type: 'widget', title: 'When can an egg be fertilised?',
            text: 'Sperm can live inside the female body for up to about three days. An egg lives for about a day after it is released.',
            ask: 'Find a day on which sexual intercourse is most likely to lead to fertilisation.',
            widget: { type: 'cycle', day: 1, goal: { days: [11, 17], wrong: fertileWrong } },
            hint: 'When is there an egg in the oviduct? How long before that could sperm still be alive?',
            why: 'Sperm released from about day 11 may still be alive on day 14, and the egg lives for about a day, so fertilisation is most likely from about day 11 to day 15. The day of release varies, so days 11 to 17 are usually called the fertile period. Outside it, pregnancy is less likely, but never impossible.' },
          { type: 'choice', title: 'Not every month the same',
            text: 'In her first year of periods, a girl notes cycles of 26, 31 and 28 days.',
            ask: 'What does this show?',
            options: ['Nothing is wrong: cycles vary, most of all in the first years after puberty', 'Her ovaries have stopped working', 'She must be ill, because a cycle is always 28 days', 'Her cycles will be different lengths all her life'], answer: 0,
            hint: 'Is 28 days a rule, or an average?',
            wrong: { 1: 'Her periods are still coming. Is 28 days a rule, or an average?', 2: 'Twenty eight days is an average, not a rule.', 3: 'Cycles often settle down after the first few years.' },
            why: 'Twenty eight days is an average. Cycles vary from person to person and from month to month, most of all in the first year or two. A doctor can help if periods are very painful, very irregular or stop.' },
          { type: 'choice', title: 'During a pregnancy',
            ask: 'Why does menstruation stop during a pregnancy?',
            options: ['The lining must stay in place to protect and supply the developing baby', 'The ovaries are busy making more eggs', 'The cervix closes, so blood cannot get out', 'It does not stop: it carries on as usual'], answer: 0,
            hint: 'What is menstruation the loss of?',
            wrong: { 1: 'In a pregnancy, no more eggs are released. What is menstruation the loss of?', 2: 'The cervix does close, but that is not why. What is menstruation the loss of?', 3: 'It does stop. What is menstruation the loss of?' },
            why: 'Menstruation is the lining breaking down and leaving the body. In a pregnancy the developing baby is in that lining, so it must stay, and periods stop until after the birth.' },
          { type: 'multi', title: 'True of the cycle',
            ask: 'Which of these are true? Choose every one that is.',
            options: ['Menstruation is the lining of the uterus breaking down', 'An egg is released about halfway through the cycle', 'The lining is at its thinnest just before menstruation', 'An egg is released during menstruation', 'Every cycle lasts exactly 28 days'], answers: [0, 1],
            hint: 'Step through the cycle in your head: day 1, day 14, day 28.',
            why: 'Menstruation is the lining breaking down, on days 1 to 5. The egg is released on about day 14. The lining is thickest just before menstruation, not thinnest, and cycles vary in length.' },
        ],
        takeaways: [
          'The menstrual cycle lasts about 28 days; an egg ripens and is released about halfway, on about day 14.',
          'The lining of the uterus thickens, ready for a fertilised egg; if no egg is fertilised, it breaks down and leaves the body: menstruation, from day 1.',
          'Fertilisation is most likely around the time the egg is released, because sperm live about three days and an egg about one.',
        ],
        say: { prompt: 'In your own words: what happens to the lining of the uterus during one cycle, and why?',
          ref: 'After menstruation the lining builds up again and thickens, so that it is ready to receive a fertilised egg. An egg is released on about day 14. If it is not fertilised, the lining breaks down and leaves the body through the vagina with a little blood, which is menstruation, and the cycle starts again.' },
      },
    ],

    keyIdeas: [
      { id: 'repro', text: 'Every individual dies in the end, so a kind of living thing survives only by <b>reproduction</b>. In sexual reproduction, two parents each give a sex cell: a sperm or an egg.', say: 'Why must living things reproduce, and what does each parent give?' },
      { id: 'male', text: 'The <b>testes</b> make sperm. The sperm ducts carry them to the urethra, glands add a fluid, and the semen leaves through the urethra in the penis.', say: 'What path does a sperm take out of the male body?' },
      { id: 'female', text: 'The <b>ovaries</b> release eggs. The oviducts carry them towards the uterus, where a baby develops; the cervix and the vagina lead to the outside.', say: 'What does each part of the female system do?' },
      { id: 'fert', text: '<b>Fertilisation</b> is the fusing of the nucleus of a sperm with the nucleus of an egg. It usually happens in an oviduct, and forms a fertilised egg.', say: 'What is fertilisation, and where does it happen?' },
      { id: 'grow', text: 'The <b>fertilised egg</b> divides as it moves to the uterus, sinks into the thick lining, and develops into a baby over about nine months.', say: 'What happens to a fertilised egg?' },
      { id: 'cycle', text: 'In the <b>menstrual cycle</b> of about 28 days, an egg is released on about day 14 while the lining of the uterus thickens. If no egg is fertilised, the lining breaks down: menstruation.', say: 'What happens in the menstrual cycle?' },
    ],

    glossary: [
      { term: 'reproduction', def: 'The making of new individuals of the same kind.' },
      { term: 'sexual reproduction', def: 'Reproduction in which two parents each give a sex cell, which fuse to start a new individual.' },
      { term: 'sex cell', def: 'A cell that joins with another at fertilisation: a sperm or an egg.' },
      { term: 'sperm', def: 'The male sex cell, made in the testes; it swims with its tail.' },
      { term: 'egg', def: 'The female sex cell, released by an ovary; it is large and cannot swim.' },
      { term: 'testis', def: 'One of the two organs that make sperm (plural: testes).' },
      { term: 'scrotum', def: 'The sac of skin that holds the testes outside the body.' },
      { term: 'sperm duct', def: 'A tube that carries sperm from a testis to the urethra.' },
      { term: 'prostate gland', def: 'A gland that, with others, adds the fluid in which sperm swim.' },
      { term: 'semen', def: 'Sperm in the fluid added by the glands.' },
      { term: 'urethra', def: 'The tube that carries urine out of the body, and in the male also semen.' },
      { term: 'penis', def: 'The male organ that places semen in the vagina; the urethra runs through it.' },
      { term: 'ovary', def: 'One of the two organs that hold the eggs and release one about once a month.' },
      { term: 'oviduct', def: 'A tube that carries an egg from an ovary towards the uterus, where fertilisation usually happens.' },
      { term: 'uterus', def: 'The womb, where a fertilised egg develops into a baby.' },
      { term: 'cervix', def: 'The ring of muscle at the neck of the uterus, which widens at birth.' },
      { term: 'vagina', def: 'The muscular tube from the cervix to the outside of the body.' },
      { term: 'fertilisation', def: 'The fusing of the nucleus of a sperm with the nucleus of an egg.' },
      { term: 'fertilised egg', def: 'The cell formed at fertilisation, the first cell of a new individual.' },
      { term: 'embryo', def: 'The ball of cells growing in the uterus in the first weeks after fertilisation.' },
      { term: 'foetus', def: 'The developing baby in the uterus, from about two months after fertilisation until birth.' },
      { term: 'menstrual cycle', def: 'The cycle of changes in the ovaries and the uterus that repeats about every 28 days from puberty.' },
      { term: 'ovulation', def: 'The release of an egg from an ovary, about halfway through the menstrual cycle.' },
      { term: 'menstruation', def: 'The breaking down of the lining of the uterus, which leaves the body with a little blood.' },
      { term: 'fertile period', def: 'The days of the cycle on which fertilisation is most likely, around ovulation.' },
    ],

    quiz: [
      { type: 'choice', lesson: 'systems',
        ask: 'Where are sperm made?',
        options: ['In the testes', 'In the sperm ducts', 'In the prostate gland', 'In the urethra'], answer: 0,
        why: 'Sperm are made in the testes. The sperm ducts carry them, the prostate gland and other glands add a fluid, and the urethra carries the semen out.' },
      { type: 'choice', lesson: 'systems',
        text: 'The plan shows the female reproductive system from the front, with its parts lettered.',
        fig: { type: 'repsys', sys: 'female', letters: true, static: true },
        ask: 'Which letter shows the part where a fertilised egg develops into a baby?',
        options: ['A', 'B', 'C', 'D'], answer: 2,
        why: 'C is the uterus, the hollow organ in the middle with a thick lining. A is an oviduct, B an ovary, D the cervix and E the vagina.' },
      { type: 'choice', lesson: 'systems',
        ask: 'What is semen?',
        options: ['Sperm in a fluid added by glands', 'Sperm on their own', 'Urine mixed with sperm', 'The fluid that makes sperm'], answer: 0,
        why: 'As the sperm pass along, the prostate gland and other glands add a fluid in which they can swim. Sperm and this fluid together are semen.' },
      { type: 'choice', lesson: 'fertilise',
        ask: 'Where does fertilisation usually happen?',
        options: ['In an oviduct', 'In the uterus', 'In an ovary', 'In the vagina'], answer: 0,
        why: 'An egg released by an ovary is moved along the oviduct, and sperm swim up to meet it there. The fertilised egg then moves on to the uterus.' },
      { type: 'choice', lesson: 'fertilise',
        ask: 'Which describes fertilisation?',
        options: ['The nucleus of a sperm fuses with the nucleus of an egg', 'A sperm swims into the uterus', 'An egg is released from an ovary', 'A fertilised egg sinks into the lining of the uterus'], answer: 0,
        why: 'Fertilisation is the fusing of the two nuclei. Sperm swimming, an egg released and the ball of cells settling in the lining all happen, but none of them is fertilisation itself.' },
      { type: 'choice', lesson: 'fertilise',
        text: 'A fertilised egg divides into a ball of cells as it moves along the oviduct.',
        ask: 'Where does the ball of cells go on to develop into a baby?',
        options: ['In the thick lining of the uterus', 'In the oviduct where it was fertilised', 'In the ovary', 'In the cervix'], answer: 0,
        why: 'The ball of cells sinks into the thick lining of the uterus, which protects it and supplies what it needs. There it develops into a baby over about nine months.' },
      { type: 'choice', lesson: 'cycle',
        ask: 'In a menstrual cycle of 28 days, on about which day is an egg released?',
        options: ['Day 14', 'Day 1', 'Day 5', 'Day 28'], answer: 0,
        why: 'An egg is usually released about halfway through the cycle, on about day 14. Day 1 is the first day of menstruation.' },
      { type: 'choice', lesson: 'cycle',
        ask: 'What is menstruation?',
        options: ['The lining of the uterus breaking down and leaving the body with a little blood', 'The release of an egg from an ovary', 'The lining of the uterus thickening', 'The fusing of a sperm and an egg'], answer: 0,
        why: 'When no egg has been fertilised, the thick lining is not needed. It breaks down and leaves the body through the vagina, with a little blood, for about five days.' },
      { type: 'choice', lesson: 'cycle',
        text: 'After menstruation, the lining of the uterus builds up again and thickens.',
        ask: 'What is it getting ready for?',
        options: ['To receive a fertilised egg', 'To release an egg', 'To make sperm', 'To carry an egg to the ovary'], answer: 0,
        why: 'A fertilised egg divides into a ball of cells that sinks into the lining. The lining thickens each cycle so that it is ready if an egg is fertilised.' },
    ],

    simulate: [
      { title: 'The female system', intro: 'Tap any part of the female reproductive system to read what it does.',
        widget: { type: 'repsys', sys: 'female' },
        prompts: ['Which part releases eggs, and which part carries them?', 'Where does fertilisation usually happen, and where does the baby develop?', 'Which part widens at birth?'] },
      { title: 'The male system', intro: 'Tap any part of the male reproductive system to read what it does.',
        widget: { type: 'repsys', sys: 'male' },
        prompts: ['Which part makes sperm, and why does it hang outside the body?', 'What does a gland add, and what is the result called?', 'Which tube carries both semen and urine, at different times?'] },
      { title: 'Twenty eight days', intro: 'Step through a menstrual cycle, with the fertile period marked.',
        widget: { type: 'cycle', day: 1, fertile: true },
        prompts: ['What happens to the lining on days 1 to 5, and why?', 'When is the egg released, and how long does it live?', 'Why does the fertile period begin a few days before the egg is released?'] },
    ],
  });
})();
