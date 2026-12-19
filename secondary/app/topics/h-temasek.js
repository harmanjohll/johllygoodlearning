/* =========================================================
   Secondary Studio: History, Unit 1, From Temasek to Singapore
   Scope: MOE Lower Secondary History syllabus (G2/G3, 2021), Unit 1,
   From Temasek to Singapore (1299 to early 1800s), taught in Sec 1:
   early Singapore within key trading networks; reasons for the rise of
   Temasek as a port of call in the 1300s (geographical advantages, and
   the external circumstance of the fall of Srivijaya); its decline from
   the 1400s (Melaka, the Portuguese and Dutch, Johor); and Singapore's
   establishment as a British trading post. Historical concepts:
   chronology, evidence, causation. Sources are questioned, as the
   syllabus says, for their origins, nature, purpose and content.
   This file holds lessons 1 to 3. Decline and the British trading post
   are still to come. Interactives are in widgets/history.js.
   Sources rule: every quotation is real and cited, never invented.
   - Wang Dayuan's words are Paul Wheatley's translation in The Golden
     Khersonese (Kuala Lumpur: University of Malaya Press, 1961), as
     quoted in the Wikipedia article on Temasek; the passage is his
     entry on Long Ya Men. The goods he lists are summarised, not quoted.
   - 1299 was proposed by William Linehan, "The Kings of 14th Century
     Singapore", JMBRAS 20 (1947), counting back 114 years of reigns in
     Raffles MS 18 from 1413; Wang Gungwu later showed from Ming records
     that Parameswara and Iskandar Shah were father and son.
   - The gold ornaments: R. O. Winstedt, "Gold Ornaments Dug Up at Fort
     Canning, Singapore", JMBRAS 6 (1928). Digs from 1984: J. N. Miksic,
     Singapore and the Silk Road of the Sea, 1300 to 1800 (NUS Press, 2013).
   - The Singapore Stone: found June 1819, blown up 1843, a fragment in
     the National Museum of Singapore, a National Treasure since 2006.
   - The Nagarakretagama: an Old Javanese poem of 1365 by Prapañca in
     praise of Hayam Wuruk of Majapahit; it lists Tumasik among the
     lands the king claimed (Pigeaud's translation, 1960).
   - Srivijaya: the Kedukan Bukit inscription near Palembang (682); Chola
     raids in 1025. Melaka founded about 1400; the Portuguese took it in
     1511 and burnt a settlement on the island in 1613.
   These were checked against the Wikipedia articles on Temasek, the
   Singapore Stone, the Malay Annals, Sang Nila Utama, Parameswara,
   Srivijaya, Wang Dayuan, the Daoyi Zhilüe, Long Ya Men, Fort Canning
   Hill, John Crawfurd and the Nagarakretagama, read on 19 Dec 2026.
   The drawings of objects are labelled as drawings, not the real finds.
   The monsoon map is a simplified sketch; the monsoon months are the
   usual round figures for the seas around Singapore.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const term = (s) => `<span class="term">${s}</span>`;

  // Five moments, each card with a clue to its place in the order.
  const EV5 = [
    { y: 1330, about: true, t: 'Wang Dayuan, a traveller from China, describes Temasek, long before anyone has heard of Melaka' },
    { y: 1400, about: true, t: 'Parameswara rules the island for a few years, then leaves and founds a new port, Melaka' },
    { y: 1511, t: 'The Portuguese capture Melaka, the port Parameswara founded' },
    { y: 1613, t: 'Portuguese raiders burn a settlement on the island' },
    { y: 1819, t: 'The British set up a trading post on the island, two centuries after the burning' },
  ];
  const EVALL = [
    { y: 1299, about: true, t: 'The year often given for the founding of Singapura, worked out in 1947' },
    { y: 1330, about: true, t: 'Wang Dayuan visits Temasek' },
    { y: 1365, t: 'A poem from Java lists Tumasik among the lands of Majapahit' },
    { y: 1400, about: true, t: 'Parameswara leaves the island and founds Melaka' },
    { y: 1511, t: 'The Portuguese capture Melaka' },
    { y: 1613, t: 'Portuguese raiders burn a settlement on the island' },
    { y: 1819, t: 'The British set up a trading post' },
  ];
  const EVOLD = [
    { y: 682, t: 'An inscription near Palembang records Srivijaya' },
    { y: 1025, t: 'Raids from the Chola kingdom of south India weaken Srivijaya' },
    { y: 1330, about: true, t: 'Wang Dayuan visits Temasek' },
    { y: 1400, about: true, t: 'Melaka is founded' },
  ];

  const WANG = {
    type: 'source', short: 'Wang Dayuan', kind: 'Written account', when: 'about 1330',
    title: 'Wang Dayuan on the Dragon’s Teeth Gate',
    origin: 'Wang Dayuan, a young traveller from China, visited the island about 1330. He finished his account of the places he saw, the Daoyi Zhilüe, about 1349. This passage is about the people by the strait he called Long Ya Men, the Dragon’s Teeth Gate, thought to be the entrance to today’s Keppel Harbour.',
    quote: ['The fields are barren and there is little padi', 'The natives and Chinese dwell side by side. Most [of the natives] gather their hair into a chignon, and wear short cotton bajus girded about with black cotton sarongs.'],
    text: '<span class="small">padi: rice growing in a field. chignon: hair tied in a knot. baju: a loose shirt. sarong: cloth wrapped round the waist.</span>',
    cite: 'Translated from the Chinese by Paul Wheatley, The Golden Khersonese (Kuala Lumpur: University of Malaya Press, 1961). Words in square brackets are the translator’s; the ellipsis marks sentences left out.',
    lens: {
      origin: 'Written by Wang Dayuan, who was there himself about 1330, and finished about 1349, nearly twenty years later.',
      nature: 'A written account by an eyewitness, read here in an English translation from Chinese.',
      purpose: 'To describe for readers in China the places, peoples and goods of the lands he sailed to.',
      content: 'Poor land for rice; local people and Chinese living side by side; how the local people dressed.',
    },
  };
  const TRADE = {
    type: 'source', short: 'Trade', kind: 'Written account', when: 'about 1330',
    title: 'Wang Dayuan on trade',
    origin: 'From the same account, the Daoyi Zhilüe, finished about 1349.',
    text: 'The island’s own products: lakawood, a fragrant wood, and tin. Goods traded there: red gold, blue satin, printed cloth, porcelain and iron pots. Its people traded with Chinese from Quanzhou. Junks sailing home past the island might be attacked by pirates in two to three hundred boats.',
    cite: 'Summarised from Wang Dayuan’s text, not quoted.',
    lens: {
      origin: 'Wang Dayuan, an eyewitness about 1330.',
      nature: 'A written account; this card summarises it rather than quoting it.',
      purpose: 'To tell readers in China what could be bought and sold at each place, and its dangers.',
      content: 'Tin and a fragrant wood from the island; gold, silk, cloth, porcelain and iron brought in; trade with Quanzhou; pirates.',
    },
  };
  const GOLD = {
    type: 'source', short: 'Gold', kind: 'Object', when: 'mid 14th century',
    title: 'Gold ornaments from Fort Canning Hill',
    origin: 'Found in 1928 by workers digging a reservoir on Fort Canning Hill. Made in a Javanese style, in the middle of the 14th century.',
    draw: 'gold', dnote: 'A drawing to show the kind of object. It is not a picture of the real find.',
    cite: 'Reported by R. O. Winstedt, “Gold Ornaments Dug Up at Fort Canning, Singapore”, Journal of the Malayan Branch of the Royal Asiatic Society (1928).',
    lens: {
      origin: 'Made in the middle of the 14th century; dug up in 1928.',
      nature: 'An object, not writing. It tells no story of its own, so everything we learn from it is inferred.',
      purpose: 'Made to be worn, not to inform us, so no one was trying to persuade anyone with it.',
      content: 'Costly gold ornaments in a Javanese style, buried on the hill.',
    },
  };
  const COINS = {
    type: 'source', short: 'Coins', kind: 'Objects', when: 'described 1820s',
    title: 'Ruins and coins on the hill',
    origin: 'Described by John Crawfurd, British Resident of Singapore from 1823: ruins on Fort Canning Hill, with pottery and Chinese coins, the earliest from China’s Song dynasty, of the 10th century.',
    draw: 'coins', dnote: 'A drawing of coins of this kind, with a square hole. Not the real finds.',
    cite: 'From the account of John Crawfurd, who saw the ruins in the 1820s.',
    lens: {
      origin: 'Seen and described in the 1820s by John Crawfurd, who governed Singapore for the British.',
      nature: 'Objects, known to us through a written description of them.',
      purpose: 'Coins were made for trade. Crawfurd wrote to record what he found.',
      content: 'Ruins, pottery and Chinese coins, the earliest of the 10th century.',
    },
  };
  const STONE = {
    type: 'source', short: 'Stone', kind: 'Inscription', when: 'by the 13th century',
    title: 'The Singapore Stone',
    origin: 'A sandstone slab about 3 m high, found in June 1819 by workers clearing trees at the mouth of the Singapore River. It was carved at least by the 13th century, perhaps as early as the 10th.',
    draw: 'stone', dnote: 'A drawing to show the kind of object. Its marks are not the real script.',
    text: 'It carried about fifty lines of writing that no one has been able to read. In 1843 the British blew it up to widen the river mouth for a fort.',
    cite: 'A fragment is in the National Museum of Singapore, one of its National Treasures since 2006.',
    lens: {
      origin: 'Carved centuries before 1819 by people we cannot name; found in 1819.',
      nature: 'An inscription: writing carved on stone, meant to last.',
      purpose: 'Unknown, since no one can read it. A large carved stone was made to be seen and remembered.',
      content: 'About fifty lines of a script that has not been deciphered. Scholars have suggested Old Javanese, Sanskrit or Tamil.',
    },
  };
  const ANNALS = {
    type: 'source', short: 'Malay Annals', kind: 'Court history', when: '1612 version',
    title: 'The Malay Annals (Sejarah Melayu)',
    origin: 'Written by court historians. Its oldest surviving version was rewritten from 1612 for the court of Johor, by Tun Sri Lanang.',
    text: 'Its first title was Sulalatus Salatin, the Genealogy of Kings. It traces the rulers of Melaka and Johor back to Sang Nila Utama, a prince from Palembang, who it says saw a lion on the island and named his city Singapura, the lion city. It gives the order of the kings and how long each ruled, but no years.',
    cite: 'Its oldest copy, Raffles Manuscript 18, was acquired by Stamford Raffles.',
    lens: {
      origin: 'Written down at the Malay royal court; the oldest version from 1612, about three centuries after the events it opens with.',
      nature: 'A court history that mixes legend with events.',
      purpose: 'To honour the rulers of Melaka and Johor and show their descent from a royal founder.',
      content: 'Sang Nila Utama’s founding of Singapura, and the kings who followed, with no dates.',
    },
  };
  const NAGARA = {
    type: 'source', short: 'Java', kind: 'Poem', when: '1365',
    title: 'The Nagarakretagama',
    origin: 'A long poem written in Java in 1365 by a Buddhist poet known as Prapañca, in praise of Hayam Wuruk, king of Majapahit.',
    text: 'Among the many lands it says the king held authority over, it lists Tumasik, where Singapore is today.',
    cite: 'T. G. Th. Pigeaud’s translation, Java in the 14th Century (1960).',
    lens: {
      origin: 'Written at the court of Majapahit in 1365, in the king’s own lifetime.',
      nature: 'A poem of praise.',
      purpose: 'To glorify the king, so it had reason to make his lands seem wide.',
      content: 'A list of lands claimed by Majapahit, Tumasik among them.',
    },
  };

  window.Studio.topic({
    id: 'h-temasek', subject: 'history', floor: 1,
    unit: 'Sec 1: Unit 1, 1299 to the early 1800s',
    blurb: 'Seven hundred years ago the island was a busy port called Temasek. How do we know, and why did it grow? You will put events in order, question real sources as a historian does, and sail the monsoons to find out.',
    coming: ['Melaka rises, Temasek declines', 'A British trading post'],

    lessons: [
      /* ---------------- 1 ---------------- */
      {
        id: 'when', title: 'Seven hundred years', mins: 7, ideas: ['lh-chron'],
        goal: 'Put events in order, place them on a timeline, name their centuries, and see where the year 1299 comes from.',
        screens: [
          { type: 'widget', title: 'Put it in order',
            text: 'Five moments in the island’s story, before it was called Singapore. Each card holds a clue.',
            ask: 'Tap the cards from the earliest to the latest.',
            widget: { type: 'timeline', mode: 'order', from: 1250, to: 1850, major: 50, label: 100, events: EV5, shuffle: [2, 4, 0, 3, 1] },
            hint: 'Look for the clue in each card: a port has to exist before it can be captured, and “after the burning” comes after the burning.',
            hint2: 'Wang Dayuan wrote before anyone had heard of Melaka, so he comes first.',
            why: 'Wang Dayuan visited about 1330. Parameswara founded Melaka about 1400; the Portuguese captured it in 1511; Portuguese raiders burnt a settlement on the island in 1613; the British arrived in 1819.' },
          { type: 'say', title: 'Chronology',
            text: [`${term('Chronology')} is the listing of dates and events in the order that they occurred. A historian checks it first, because a cause must come before what it causes.`,
              'A timeline shows the gaps as well as the order. In the 14th century the island was a busy port; after 1613 it was quiet for about two hundred years, until 1819.'],
            fig: { type: 'timeline', from: 1250, to: 1850, major: 50, label: 100, centuries: true, events: EV5, static: true } },
          { type: 'widget', title: 'Place it',
            text: 'This line runs from 1200 to 1500. Each small mark is 25 years.',
            ask: 'Drag or tap to place Wang Dayuan’s visit on the line, then check.',
            widget: { type: 'timeline', mode: 'place', from: 1200, to: 1500, major: 25, label: 100, events: [{ y: 1330, about: true, t: 'Wang Dayuan visits Temasek' }], place: 0, tol: 10 },
            hint: '1330 is a little past 1300: just past the first small mark after it.',
            why: '1330 is 30 years after 1300, a little past the first small mark, which stands for 1325.' },
          { type: 'choice', title: 'Centuries',
            ask: 'In which century did Wang Dayuan visit, about 1330?',
            options: ['The 14th century', 'The 13th century', 'The 33rd century', 'The 3rd century'], answer: 0,
            wrong: { 1: 'The 13th century is the years 1201 to 1300, and 1330 comes after 1300.', 2: 'A century is a hundred years, so count the hundreds, not the tens.', 3: 'A century is a hundred years. How many hundreds of years had passed by 1330?' },
            hint: 'The years 1 to 100 were the 1st century, so the years 1301 to 1400 are the …',
            why: 'The 1st century was the years 1 to 100, so the 14th century is the years 1301 to 1400. The century is one more than the hundreds in the year: thirteen hundred and something is the 14th century.' },
          { type: 'number', title: 'A long story',
            text: 'Singapore’s history is often told as starting in 1299.',
            ask: 'How many years passed between 1299 and the British arrival in 1819?', answer: 520, unit: 'years',
            hint: 'Subtract the earlier year from the later one.',
            why: '1819 − 1299 = 520 years. The British arrived more than five centuries into the island’s story, not at its start.' },
          { type: 'say', title: 'A story with no dates',
            text: [`The ${term('Malay Annals')} tell how Sang Nila Utama, a prince from Palembang, saw a strange beast on the island, was told it was a lion, and founded a city he named Singapura, the lion city.`,
              'The Annals list the kings who followed and how long each ruled. They give no years at all. So where does 1299 come from?'],
            fig: Object.assign({ static: true }, ANNALS) },
          { type: 'number', title: 'Counting back',
            text: 'In 1947 a historian, William Linehan, took Parameswara to be the fifth and last king of Singapura in the Annals. A Chinese record reported Parameswara’s death in 1414, so Linehan took 1413 as the year he died. The Annals give the five kings of Singapura 114 years of rule in all.',
            ask: 'Counting back 114 years from 1413, which year did Linehan reach?', answer: 1299,
            hint: 'Counting back means subtracting.',
            why: '1413 − 114 = 1299. That is where the year comes from: a calculation made in 1947, not a date written down in 1299.' },
          { type: 'choice', title: 'Built on an assumption',
            text: 'Later, the historian Wang Gungwu showed from Chinese records of the Ming dynasty that Parameswara and Iskandar Shah, the last king of Singapura in the Annals, were not the same man but father and son.',
            ask: 'What does this do to the year 1299?',
            options: ['It weakens it: the counting started from the wrong man’s death', 'It proves Singapura was founded in 1299', 'Nothing: only the reign lengths matter', 'It shows the Annals were written in 1299'], answer: 0,
            wrong: { 1: 'The new finding undermines the count rather than confirming it. Whose death did Linehan count back from?', 2: 'A count needs a starting point as well as the lengths. Whose death did Linehan count back from?', 3: 'The oldest version of the Annals dates from 1612.' },
            hint: 'Linehan’s count began at a death. Was it the right man’s?',
            why: 'Linehan counted back from Parameswara’s death because he took Parameswara to be the last king of Singapura. If they were father and son, the count starts from the wrong death. 1299 also depends on the Annals’ reign lengths being right, so it is an estimate built on assumptions.' },
          { type: 'choice', title: 'About 1299',
            text: 'A website says: “Singapura was founded on 1 January 1299.”',
            ask: 'How should a historian treat this claim?',
            options: ['With doubt: no source gives a day, and the year itself is an estimate', 'As fact, because it is so exact', 'As fact, because many websites repeat it', 'As false, because there was never a settlement on the island'], answer: 0,
            wrong: { 1: 'Being exact is not the same as being right. Which source could give the day?', 2: 'Repeating a claim does not make it true. Which source could it come from?', 3: 'Wang Dayuan and the finds on Fort Canning Hill point to a real settlement. The question is the date.' },
            hint: 'Ask what source could have recorded that day.',
            why: 'No source records a day, and the year comes from counting back. Historians write c. 1299, where c. stands for circa, about. A precise looking date with no source behind it is a warning sign.' },
          { type: 'multi', title: 'Cause before effect',
            text: 'About 1400, Parameswara left the island for Melaka. A small trading settlement stayed on.',
            ask: 'Which of these could NOT have been reasons he left? Choose all that fit.',
            options: ['The Portuguese capture of Melaka', 'Portuguese raiders burning a settlement on the island', 'An attack from Majapahit in Java', 'An attack from Siam'], answers: [0, 1],
            hint: 'Find each event on your timeline. Which came after about 1400?',
            why: 'The Portuguese captured Melaka in 1511 and burnt the settlement in 1613, both long after about 1400. A cause must come before its effect. Portuguese accounts say an attack from Majapahit or from Siam drove Parameswara out.' },
        ],
        takeaways: [
          'Chronology is the order in which events occurred. A cause must come before what it causes.',
          'The 14th century is the years 1301 to 1400: one more than the hundreds in the year.',
          '1299 was worked out in 1947 by counting back reigns in the Malay Annals. No source of the time records it, so it is written c. 1299 and treated with care.',
        ],
        say: { prompt: 'Explain where the year 1299 comes from, and why historians treat it with care.',
          ref: 'The Malay Annals give no dates. In 1947 William Linehan took Parameswara, who died about 1413, to be the last king of Singapura, and counted back the 114 years the Annals give its five kings, reaching 1299. It rests on assumptions: that the reign lengths are right and that Parameswara was that king. Chinese records later showed that the last king was Parameswara’s son, so the year is an estimate, not a recorded date.' },
      },

      /* ---------------- 2 ---------------- */
      {
        id: 'sources', title: 'Clues from the past', mins: 8, ideas: ['lh-evid'],
        goal: 'Read a source closely, infer only as far as it allows, question its origin, nature, purpose and content, and check it against others.',
        screens: [
          { type: 'choice', title: 'A traveller’s account',
            text: 'About 1330 a traveller from China, Wang Dayuan, came to the island. This is part of what he wrote.',
            fig: Object.assign({ static: true }, WANG),
            ask: 'Which of these does the source tell you?',
            options: ['Local people and Chinese lived side by side', 'The island grew most of its own rice', 'A Chinese king ruled the island', 'Everyone there had come from China'], answer: 0,
            wrong: { 1: 'Read the first line again: what does he say about the fields?', 2: 'He says nothing about who ruled. What does he say about who lived there?', 3: 'He writes of natives as well as Chinese.' },
            hint: 'Find the sentence about who lived there.',
            why: '“The natives and Chinese dwell side by side”: two groups lived together. He also says the fields were barren with little padi, so the island did not grow much rice.' },
          { type: 'say', title: 'Sources and evidence',
            text: [`A ${term('source')} is anything from the past that tells us about it: a written account, an object, a building, a coin. A source becomes ${term('evidence')} when it is used to support an answer to a question.`,
              `Before using a source, a historian asks four things. ${term('Origin')}: who made it, when and where? ${term('Nature')}: what kind of source is it? ${term('Purpose')}: why was it made, and for whom? ${term('Content')}: what does it say or show?`] },
          { type: 'sort', title: 'Says so, or not?',
            ask: 'From Wang Dayuan’s words alone, sort each statement.', bins: ['It says so', 'We can infer', 'It cannot tell us'],
            items: [['Chinese people lived on the island', 0], ['Little rice grew there', 0], ['Rice was probably brought in by sea', 1], ['The island had regular contact with China', 1], ['How many people lived there', 2], ['What its ruler was called', 2]],
            hint: 'An inference goes one careful step beyond the words. If the words give no clue at all, the source cannot tell us.',
            why: 'He writes that natives and Chinese lived side by side and that there was little padi. From those we can infer contact with China and food brought by sea. He gives no numbers and names no ruler, so on those the source is silent.' },
          { type: 'choice', title: 'An eyewitness, years later',
            text: 'Wang Dayuan saw the island himself: he was an eyewitness. But he finished his account about 1349, nearly twenty years after his visit, having travelled to many other places.',
            ask: 'How should this change the way we use it?',
            options: ['Trust what he saw, but check the details against other sources', 'Reject it: anything written later is useless', 'Trust every detail: he was there', 'It makes no difference when it was written'], answer: 0,
            wrong: { 1: 'A later account can still be valuable, especially from someone who was there. What is the risk?', 2: 'Being there helps. But what can happen to details over twenty years and many voyages?', 3: 'Does memory stay sharp for twenty years and a hundred places?' },
            hint: 'What helps the account, and what could weaken it?',
            why: 'An eyewitness is a strong source for what he saw, but details can blur or mix with other places over twenty years. So a historian checks the account against other sources.' },
          { type: 'choice', title: 'Gold in the hill',
            text: 'Workers digging on Fort Canning Hill in 1928 found these.',
            fig: Object.assign({ static: true }, GOLD),
            ask: 'What is a reasonable inference?',
            options: ['Someone on the island was wealthy, with links to Java', 'Gold was mined on the hill', 'The ornaments were made in 1928', 'Everyone on the island wore gold'], answer: 0,
            wrong: { 1: 'Nothing about the find suggests mining. What does the style tell you?', 2: '1928 is when they were found, not when they were made.', 3: 'A few ornaments in one place cannot tell us about everyone.' },
            hint: 'Gold is costly. What does the style suggest?',
            why: 'Gold is costly, so someone there was wealthy, perhaps a ruler. A Javanese style suggests links with Java, through trade or rule. An inference goes as far as the evidence allows and no further.' },
          { type: 'choice', title: 'Two sources agree',
            text: 'Wang Dayuan wrote of a second settlement, Ban Zu, on a hill behind the strait, thought to be today’s Fort Canning Hill. Since 1984, archaeologists led by John Miksic have dug on Fort Canning Hill and found porcelain, earthenware and glass, and signs of workshops for glass and gold.',
            ask: 'Why does it matter that both point to a settlement on the hill?',
            options: ['Two independent sources agree, so each makes the other more believable', 'It proves every detail Wang wrote', 'It adds nothing: the pottery would be there anyway', 'It shows Wang lived on the hill'], answer: 0,
            wrong: { 1: 'Agreement on one point is not proof of every detail. What does it do for the main claim?', 2: 'The pottery is there whatever Wang wrote, and so it is an independent check on him.', 3: 'He visited; nothing says he lived there.' },
            hint: 'One is writing, one is objects in the ground. What happens when they agree?',
            why: `This is ${term('corroboration')}: a written account and objects in the ground, made in different ways by different people, point the same way. It does not prove every detail, but it makes a settlement on the hill far more likely.` },
          { type: 'choice', title: 'The earliest coin',
            text: 'The earliest coins found on the hill were made in China in the 10th century.',
            fig: Object.assign({ static: true }, COINS),
            ask: 'Does this prove people lived on the hill in the 10th century?',
            options: ['No: a coin can be dropped long after it was made', 'Yes: the coins are from the 10th century', 'Yes: Chinese coins prove Chinese rulers', 'No: coins are never useful evidence'], answer: 0,
            wrong: { 1: 'When was the coin made, and when was it dropped? Must they be the same?', 2: 'Coins travel with trade. Do they show who ruled?', 3: 'Coins are useful. What exactly can a coin date?' },
            hint: 'Old coins stay in use. What is the one thing a coin’s date tells you for certain?',
            why: 'A coin cannot have been dropped before it was made, so it gives the earliest possible date, and nothing more. Old coins stayed in use for a long time, so these could have been dropped centuries later.' },
          { type: 'choice', title: 'Writing no one can read',
            text: 'No one has ever been able to read the writing on this stone.',
            fig: Object.assign({ static: true }, STONE),
            ask: 'What can the Singapore Stone still tell us?',
            options: ['People who could carve writing were here long before 1819', 'Exactly who ruled the island', 'Nothing at all, since it cannot be read', 'That the island had no contact with other lands'], answer: 0,
            wrong: { 1: 'To learn a ruler’s name we would need to read it.', 2: 'Even unread, it is an object made by people. What does making it show?', 3: 'Scholars have suggested its script is Old Javanese, Sanskrit or Tamil, from other lands.' },
            hint: 'What did someone need, to carve fifty lines on a slab this big?',
            why: 'Even unread, the stone shows that people with writing, and the skill and reason to carve a large monument, were here centuries before 1819. Scholars have suggested Old Javanese, Sanskrit or Tamil. In 1843 the British blew it up to widen the river mouth; a fragment is in the National Museum of Singapore.' },
          { type: 'choice', title: 'Why was it written?',
            text: 'The Malay Annals tell of Sang Nila Utama seeing a lion on the island. Lions have never lived in Singapore. The Annals’ first title was the Genealogy of Kings: they trace the rulers of Melaka and Johor back to him.',
            ask: 'How does the purpose of the Annals help explain the lion?',
            options: ['A court history honoured its rulers’ ancestors, and a lion, an old sign of power, made a fitting start', 'It shows the writers were careless', 'It proves lions once lived in Singapore', 'It means the Annals are useless to historians'], answer: 0,
            wrong: { 1: 'Think about who the Annals were written for, and why.', 2: 'Lions have never lived on the island. Why might the story include one?', 3: 'A source with a purpose is still useful. For what?' },
            hint: 'Who were the Annals written for?',
            why: 'The Annals were written for a royal court, to honour its rulers and their descent. The lion was an old emblem of power in the region, so it suits a founding story, whatever the prince really saw. The Annals remain useful for what the court believed and the order of its rulers, but their details need checking against other sources.' },
          { type: 'choice', title: 'Your turn',
            fig: Object.assign({ static: true }, NAGARA),
            ask: 'A historian wants to know whether Majapahit really ruled the island in 1365. How should this source be used?',
            options: ['As a claim to check: a poem praising a king had reason to make his lands seem wide', 'As proof: it was written at the time', 'As worthless: poems are never evidence', 'As proof: it names Tumasik'], answer: 0,
            wrong: { 1: 'Written at the time helps. But think about its purpose.', 2: 'It is good evidence of something. Of what?', 3: 'Naming a place shows the claim. Does it show the claim was true?' },
            hint: 'Ask its purpose: who was it written for, and why?',
            why: 'Its purpose matters: a poem of praise for the king of Majapahit had reason to make his lands seem wide. It is good evidence that Majapahit claimed the island in 1365. Whether it really ruled needs other sources; Wang Dayuan writes of a Siamese attack on the island a few years before his visit, so Siam was a rival.' },
        ],
        takeaways: [
          'A source is anything from the past; it becomes evidence when it is used to answer a question.',
          'Ask of every source its origin, nature, purpose and content, and infer only as far as it allows.',
          'When independent sources agree, each makes the other more believable: corroboration.',
        ],
        say: { prompt: 'Explain why historians believe there was a settlement on Fort Canning Hill in the 14th century, using two kinds of source.',
          ref: 'Wang Dayuan, an eyewitness about 1330, wrote of a settlement called Ban Zu on a hill thought to be Fort Canning Hill. Gold ornaments of the 14th century were found there in 1928, and digs since 1984 have found pottery, glass and signs of workshops. A written account and objects in the ground, made by different people in different ways, agree, so each corroborates the other.' },
      },

      /* ---------------- 3 ---------------- */
      {
        id: 'routes', title: 'Where the winds meet', mins: 8, ideas: ['lh-trade', 'lh-rise'],
        goal: 'Use the monsoons to explain why ships met at Temasek, and explain its rise from its geography and from events beyond it.',
        screens: [
          { type: 'widget', title: 'Sail from China',
            text: 'Before engines, a ship went where the wind could carry it. Around the island, the wind changes direction with the seasons.',
            ask: 'Choose a month to set out from Quanzhou in China, and a month to sail home from Temasek. Then check.',
            widget: { type: 'monsoon', mode: 'voyage', from: 'china' },
            hint: 'Step through the months and watch the arrows. To sail south from China you need a wind blowing from the north.',
            hint2: 'Set out in a month from December to March; sail home in a month from June to September.',
            why: 'From about December to March the northeast monsoon carries ships south from China. From about June to September the southwest monsoon carries them home. A junk that arrived in January waited months at the port for the wind to turn.' },
          { type: 'say', title: 'The monsoons',
            text: [`A ${term('monsoon')} is a wind that blows from one direction for months, then turns. Around Singapore the ${term('northeast monsoon')} blows from about December to March, and the ${term('southwest monsoon')} from about June to September. In between, the winds are light and change direction.`,
              'Sailing ships, junks from China and ships from India alike, timed their voyages by them.'],
            fig: { type: 'monsoon', month: 6, routes: ['china', 'india'], static: true } },
          { type: 'widget', title: 'Sail from India',
            text: 'Ships also came to the island from ports in south India, across the Bay of Bengal.',
            ask: 'Choose the months to sail from south India to Temasek, and to sail home.',
            widget: { type: 'monsoon', mode: 'voyage', from: 'india', out: 0, back: 6 },
            hint: 'This time you sail east, then west. Which monsoon blows towards the east?',
            why: 'The southwest monsoon, about June to September, carries ships east to the straits; the northeast monsoon, about December to March, carries them home. Ships from India arrived as ships from China were leaving, and the other way round.' },
          { type: 'choice', title: 'Waiting for the wind',
            text: 'A junk from China arrives in February and cannot sail home until June. A ship from India arrives in August and cannot sail home until December.',
            ask: 'Why did this help a port near the tip of the Malay Peninsula to grow?',
            options: ['Traders from both sides waited there for the wind, so they met, traded, and needed food, water and repairs', 'The wind blew ships into the port and kept them there for ever', 'Ships could not reach China or India at all', 'Waiting made the voyages shorter'], answer: 0,
            wrong: { 1: 'The ships did leave, once the wind turned. What did they do while they waited?', 2: 'They did sail home, on the next monsoon.', 3: 'Waiting made each voyage longer. What did it bring to the port?' },
            hint: 'Who is waiting, and where?',
            why: 'Ships from China and from India both waited near where their routes met. A port there could gather goods from both sides, so traders could exchange them without sailing the whole way, and every waiting ship needed food, water and repairs.' },
          { type: 'say', title: 'An entrepôt',
            text: [`A port where goods arrive from many places, are traded, and are sent on again is an ${term('entrepôt')}. Its wealth comes from the trade passing through, not from what its own land grows.`,
              'Wang Dayuan lists what the island had to offer, and what traders brought.'],
            fig: Object.assign({ static: true }, TRADE) },
          { type: 'multi', title: 'What made the site good?',
            text: 'Look at where the island sits, and recall what the sources say.',
            fig: { type: 'monsoon', month: 0, routes: ['china', 'india'], static: true },
            ask: 'Which were geographical advantages of Temasek? Choose all that fit.',
            options: ['A sheltered strait between two hills, at the Dragon’s Teeth Gate', 'A spring of fresh water on the hill', 'Its position where the sea routes from China and India meet', 'Wide fields of rice', 'Gold mines in the hills'], answers: [0, 1, 2],
            hint: 'Wang Dayuan said the fields were barren. What did the place itself offer a ship?',
            why: 'The strait between two hills sheltered ships; Ban Zu took its name from the Malay pancur, a spring; and the island sits where the routes meet. The fields were barren, and the gold came in by trade.' },
          { type: 'say', title: 'Room to grow',
            text: [`For centuries the straits were controlled by ${term('Srivijaya')}, a kingdom based near Palembang in Sumatra. From the 7th to the 11th centuries the island was under its control.`,
              'After raids by the Chola kingdom of south India in 1025, Srivijaya weakened, and by the 14th century it had declined. That left room for new ports such as Temasek, but also left it open to stronger neighbours: Majapahit in Java and Siam to the north both claimed it.'],
            fig: { type: 'timeline', from: 600, to: 1500, major: 100, label: 300, events: EVOLD, static: true } },
          { type: 'sort', title: 'Two kinds of cause',
            ask: 'Sort the reasons Temasek grew.', bins: ['Geographical advantage', 'External circumstance'],
            items: [['A strait sheltered between hills', 0], ['Fresh water from a spring', 0], ['Lying where the monsoon routes meet', 0], ['Srivijaya’s decline left room for new ports', 1], ['Traders from China sailing south to trade', 1]],
            hint: 'Would it still be true of the island if nothing changed elsewhere in the region?',
            why: 'The harbour, the water and the position belong to the island itself. Srivijaya’s decline and the traders from China were circumstances beyond it. Temasek rose when the two came together.' },
          { type: 'choice', title: 'More than one cause',
            text: 'A classmate writes: “Temasek grew because it had a good harbour.”',
            ask: 'What is the best way to improve this answer?',
            options: ['Show how causes worked together: the harbour mattered because the winds brought traders, and Srivijaya’s decline left room', 'Add more facts about the harbour', 'Replace the harbour with the winds as the one cause', 'It needs no change'], answer: 0,
            wrong: { 1: 'More detail on one cause still leaves out the others. What else was needed?', 2: 'Swapping one cause for another is still only one cause.', 3: 'A harbour alone brings no ships. What else was needed?' },
            hint: 'Is a harbour any use without ships?',
            why: 'Events usually have several causes that work together. A harbour is no use without ships; the monsoons brought them, and the decline of Srivijaya meant no stronger port took the trade. A strong answer explains how the causes connect, not just lists them.' },
          { type: 'choice', title: 'Still true today?',
            ask: 'Which of Temasek’s advantages still helps Singapore’s port today?',
            options: ['Its position on the main sea route between the Indian Ocean and the South China Sea', 'Ships still wait here for the monsoon to change', 'Its rice fields', 'Its spring on Fort Canning Hill'], answer: 0,
            wrong: { 1: 'Ships now have engines. They do not wait for the wind.', 2: 'Wang Dayuan said the fields were barren.', 3: 'A spring could not supply a modern port.' },
            hint: 'Which advantage does not depend on sails?',
            why: 'Ships now have engines and do not wait for the wind, but the main sea route between the Indian Ocean and the South China Sea still passes the island. Position is an advantage that lasts; the reasons ships call have changed.' },
        ],
        takeaways: [
          'The monsoons decided when ships sailed: south from China from about December to March, east from India from about June to September.',
          'Temasek’s geography helped: a sheltered strait, fresh water, and a position where the routes met.',
          'It rose when its geography met external circumstances, such as the decline of Srivijaya. Causes work together.',
        ],
        say: { prompt: 'Explain how the monsoons helped Temasek grow as a port.',
          ref: 'Sailing ships depended on the monsoons. Junks from China came south on the northeast monsoon, from about December to March, and waited for the southwest monsoon, from about June to September, to sail home; ships from India did the reverse. Temasek lay where these routes met, so traders from both sides waited there and exchanged goods, and it grew as an entrepôt.' },
      },
    ],

    keyIdeas: [
      { id: 'chron', text: '<b>Chronology</b> is the listing of dates and events in the order that they occurred. A cause must come before what it causes.', say: 'What is chronology, and why does a historian check it first?' },
      { id: 'y1299', text: '<b>1299</b> was worked out in 1947 by counting back the reigns of five kings in the Malay Annals. No source of the time records it, so it is an estimate: c. 1299.', say: 'Where does the year 1299 come from, and why is it written c. 1299?' },
      { id: 'sources', text: 'A <b>source</b> becomes <b>evidence</b> when it is used to answer a question. Ask of every source its <b>origin, nature, purpose and content</b>.', say: 'What four things do you ask of a source?' },
      { id: 'infer', text: 'An <b>inference</b> goes one careful step beyond what a source says, and no further. A coin gives the earliest date it could have been dropped, not when it was dropped.', say: 'What is an inference, and what can a coin’s date tell you?' },
      { id: 'corrob', text: '<b>Corroboration</b>: when independent sources agree, each makes the other more believable, as Wang Dayuan’s account and the finds on Fort Canning Hill do.', say: 'What is corroboration? Give an example from Temasek.' },
      { id: 'monsoon', text: 'The <b>monsoons</b> carried ships south from China from about December to March, and east from India from about June to September. Temasek lay where the routes met, so traders waited and traded there: an <b>entrepôt</b>.', say: 'How did the monsoons help Temasek grow?' },
      { id: 'rise', text: 'Temasek rose when its <b>geographical advantages</b> (a sheltered strait, fresh water, its position) met <b>external circumstances</b>, such as the decline of Srivijaya. Causes work together.', say: 'Why did Temasek rise as a port in the 14th century?' },
    ],

    glossary: [
      { term: 'chronology', def: 'The listing of dates and events in the order that they occurred.' },
      { term: 'century', def: 'A hundred years. The 14th century is the years 1301 to 1400.' },
      { term: 'c. (circa)', def: 'About. Written before a date that is an estimate, as in c. 1330.' },
      { term: 'source', def: 'Anything from the past that tells us about it: writing, an object, a building, a coin.' },
      { term: 'evidence', def: 'A source, or part of one, used to support an answer to a question.' },
      { term: 'inference', def: 'A conclusion that goes one careful step beyond what a source says.' },
      { term: 'eyewitness', def: 'Someone who saw what they describe.' },
      { term: 'corroboration', def: 'Checking a source against other, independent sources; when they agree, each is more believable.' },
      { term: 'monsoon', def: 'A wind that blows from one direction for months, then turns.' },
      { term: 'entrepôt', def: 'A port where goods from many places are traded and sent on again.' },
      { term: 'Temasek', def: 'The island’s name in the 14th century: Danmaxi to Wang Dayuan, Tumasik in Javanese.' },
      { term: 'Malay Annals', def: 'Sejarah Melayu: a court history of the Malay rulers, its oldest version rewritten from 1612.' },
    ],

    quiz: [
      { lesson: 'when', type: 'choice', ask: 'In which century was the year 1511?',
        options: ['The 16th century', 'The 15th century', 'The 51st century', 'The 11th century'], answer: 0,
        why: 'The 16th century is the years 1501 to 1600, so 1511 falls in it.' },
      { lesson: 'when', type: 'number', ask: 'How many years passed between Wang Dayuan’s visit, about 1330, and the British arrival in 1819?', answer: 489, unit: 'years',
        why: '1819 − 1330 = 489 years, nearly five centuries.' },
      { lesson: 'when', type: 'choice', ask: 'Why do historians write c. 1299 rather than 1299?',
        options: ['It was worked out by counting back reigns in the Malay Annals, so it is an estimate', 'The Annals give that exact year', 'It is carved on the Singapore Stone', 'Wang Dayuan recorded it'], answer: 0,
        why: 'No source of the time records 1299. William Linehan reached it in 1947 by counting back 114 years of reigns in the Annals from about 1413.' },
      { lesson: 'sources', type: 'choice', ask: 'Gold ornaments in a Javanese style, of the 14th century, were found on Fort Canning Hill. Which inference goes too far?',
        options: ['Majapahit ruled the island', 'Someone on the island owned costly things', 'The island had some link with Java', 'Gold ornaments were valued there'], answer: 0,
        why: 'A Javanese style shows links with Java, through trade or rule, but not which. To say Majapahit ruled the island needs other evidence.' },
      { lesson: 'sources', type: 'choice', ask: 'What is corroboration?',
        options: ['Checking a source against other sources that are independent of it', 'Finding the oldest source', 'Trusting an eyewitness', 'Reading a source twice'], answer: 0,
        why: 'Corroboration is checking a source against independent ones. When they agree, each is more believable.' },
      { lesson: 'sources', type: 'multi', ask: 'Which questions ask about a source’s purpose? Choose all that fit.',
        options: ['Why was it made?', 'Who was it made for?', 'When was it made?', 'What does it say?'], answers: [0, 1],
        why: 'Purpose is why a source was made and for whom. When it was made is part of its origin; what it says is its content.' },
      { lesson: 'routes', type: 'choice', ask: 'In which months did the northeast monsoon carry junks south from China?',
        options: ['About December to March', 'About June to September', 'About April and May', 'All year round'], answer: 0,
        why: 'The northeast monsoon blows from about December to March. Junks went home on the southwest monsoon, from about June to September.' },
      { lesson: 'routes', type: 'choice', ask: 'What is an entrepôt?',
        options: ['A port where goods from many places are traded and sent on again', 'A port that grows its own food', 'A fort guarding a river', 'A ship that waits for the wind'], answer: 0,
        why: 'An entrepôt lives on the trade passing through it, not on what its own land grows.' },
      { lesson: 'routes', type: 'choice', ask: 'Which was an external circumstance that helped Temasek rise?',
        options: ['The decline of Srivijaya', 'Its sheltered strait', 'Its spring of fresh water', 'Its position on the sea routes'], answer: 0,
        why: 'Srivijaya’s decline happened beyond the island and left room for new ports. The others are geographical advantages of the island itself.' },
    ],

    explain: [
      { q: 'Study Wang Dayuan’s account of about 1330. What can you infer from it about life on the island? Explain, using details from the source.', marks: 3,
        points: ['An inference, such as: the island had close contact with China, or it depended on the sea for food', 'A detail that supports it, such as “The natives and Chinese dwell side by side”, or “there is little padi”', 'An explanation of the step: Chinese living there shows regular voyages from China; barren fields mean rice was brought in by sea'],
        model: 'I can infer that the island had close contact with China and depended on trade. Wang writes that “the natives and Chinese dwell side by side”, so Chinese people had come to live there, which suggests regular voyages from China. He also says “the fields are barren and there is little padi”, so rice must have been brought in by sea.' },
      { q: 'How reliable is the year 1299 as the date Singapura was founded? Explain.', marks: 3,
        points: ['No source of the time records it: William Linehan worked it out in 1947', 'He counted back 114 years of reigns in the Malay Annals from about 1413, taking Parameswara to be the last king of Singapura', 'It rests on assumptions, the reign lengths and who the last king was; Chinese records later showed the last king was Parameswara’s son, so 1299 is an estimate, c. 1299'],
        model: 'It is not very reliable. No source of the time records it: William Linehan worked it out in 1947, counting back the 114 years the Malay Annals give the five kings of Singapura from about 1413, when he took Parameswara, the last king, to have died. It depends on the Annals’ reign lengths being right and on Parameswara being that king, and Chinese records later showed that the last king was his son. So 1299 is an estimate, written c. 1299.' },
      { q: 'Explain why Temasek grew as a port in the 14th century.', marks: 4,
        points: ['Geographical advantages: a sheltered strait and fresh water from a spring', 'Its position where the routes from China and India met, with the monsoons making traders wait there', 'An external circumstance: Srivijaya had declined, leaving room for new ports', 'The causes linked: the winds brought traders to a good harbour, and no stronger port held the trade, so it became an entrepôt'],
        model: 'Temasek had geographical advantages: a strait sheltered between hills and fresh water from a spring. It lay where the sea routes from China and India met, and because ships depended on the monsoons, traders from both sides waited there and exchanged goods. An external circumstance helped too: Srivijaya, which had controlled the straits, had declined by the 14th century, so no stronger port held the trade. Together these made Temasek an entrepôt.' },
    ],

    simulate: [
      { title: 'Seven hundred years', intro: 'The island’s story from the year often given for its founding to the British arrival.', widget: { type: 'timeline', from: 1250, to: 1850, major: 50, label: 100, centuries: true, events: EVALL },
        prompts: ['Where is the longest gap between events? What might explain it?', 'Pick two events where one could have caused the other. Does the cause come first?'] },
      { title: 'The winds of the year', intro: 'Step through the months and watch the winds around the island.', widget: { type: 'monsoon', mode: 'explore', routes: ['china', 'india'] },
        prompts: ['In which months could a junk sail south from China?', 'Why would a trader from India and a trader from China seldom sail on the same wind?'] },
      { title: 'Sources', intro: 'Seven sources on early Singapore. Choose one, then ask it four questions.', widget: { type: 'source', sources: [WANG, TRADE, GOLD, COINS, STONE, ANNALS, NAGARA] },
        prompts: ['Which source was made with no wish to persuade anyone? Why does that matter?', 'Which two sources corroborate each other?'] },
    ],

    mindmap: {
      root: 'Temasek',
      nodes: ['Chronology', 'c. 1299', 'Malay Annals', 'Sources', 'Evidence', 'Wang Dayuan', 'Fort Canning Hill', 'Corroboration', 'Monsoons', 'Trade', 'Entrepôt', 'Geography', 'Srivijaya'],
      links: [['Temasek', 'Chronology', 'is placed in time by'], ['Temasek', 'Sources', 'is known to us through']],
      required: ['Chronology', 'c. 1299', 'Malay Annals', 'Sources', 'Evidence', 'Wang Dayuan', 'Fort Canning Hill', 'Corroboration', 'Monsoons', 'Trade', 'Entrepôt', 'Geography', 'Srivijaya'],
      model: [
        ['c. 1299', 'Malay Annals', 'was worked out from reigns in the'], ['Chronology', 'c. 1299', 'treats as an estimate'],
        ['Malay Annals', 'Sources', 'is a court history among the'], ['Wang Dayuan', 'Sources', 'wrote one of the earliest'],
        ['Sources', 'Evidence', 'become, when used to answer a question,'], ['Fort Canning Hill', 'Evidence', 'yielded gold, coins and pottery as'],
        ['Fort Canning Hill', 'Corroboration', 'agrees with Wang Dayuan, which is'], ['Corroboration', 'Evidence', 'makes more believable the'],
        ['Wang Dayuan', 'Trade', 'listed the goods of'], ['Monsoons', 'Trade', 'set the seasons of'],
        ['Monsoons', 'Entrepôt', 'made traders wait at Temasek, an'], ['Geography', 'Entrepôt', 'gave a sheltered strait and fresh water to the'],
        ['Geography', 'Monsoons', 'put the island where the routes of the'], ['Trade', 'Entrepôt', 'passing through made the wealth of an'],
        ['Srivijaya', 'Temasek', 'declined, leaving room for'],
      ],
    },
  });
})();
