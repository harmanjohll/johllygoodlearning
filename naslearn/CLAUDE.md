# CLAUDE.md
# NasLearn: build contract

This folder is NasLearn, a Maths and English studio for Primary 2. It is separate from Nas World (`/nasworld/`), which stays as it is and is not to be changed from here, and from the primary Science Studio (`/studio/`, `/lab/`) governed by the root CLAUDE.md. It follows the Secondary Studio (`/secondary/`) in structure, design and engine, pitched at a seven year old.

Owner: Harman Johll. Learner: Nas (Anastasia), starting Primary 2 in January 2027.
Read this file before every session in this folder, then `app/AUTHORING.md` before writing any lesson. Record every decision that changes behaviour in section 10, with a date. Number every build (v0.1, v0.2 and so on), show it in the product (`Studio.VERSION`, shown in Grown ups and at the foot of the home page) and log it in `CHANGELOG.md`.

---

## 1. Purpose

A calm, joyful place to learn Primary 2 Maths and English, one short lesson at a time. The thesis: at seven, understanding comes from doing and seeing, then saying it in your own words. Every screen asks her to do something (build a number, hop along a line, put tiles in order, fix a sentence), answers at once, and lets her fix her own mistakes. The game rewards exactly those habits: finishing, fixing, and saying it back.

## 2. Scope and sources

- Four subjects. Maths, English and Malay at Primary 2 (her year from January 2027). Science at Primary 3, a year ahead, because Science starts at Primary 3 in Singapore; it comes last in the "next lesson" turn order.
- Malay is her mother tongue subject at school, and she may not speak it at home. Malay topics are written in simple standard Malay, with a short English help line (`.gloss`) under each instruction, hint and reason. On Malay pages the read aloud voice and the mic switch to Malay, and the voice skips the English lines. Engine words (Check, Correct, Not yet) stay in English.
- Sources, in order:
  1. MOE Primary Mathematics Syllabus (2021) and English Language Syllabus (2020), Primary 2 content. The PDFs have not been read directly in this environment. Content follows the known P2 scope and the P2 scope already set out in Nas World (`nasworld/CHANGELOG.md`, v3.3). If Harman supplies the syllabus documents or the school's scheme of work, read them and correct the content.
  2. Singapore school conventions: bar models, place value with hundreds, tens and ones, the column method with regrouping, "naming words" and "doing words" as the P2 names for nouns and verbs.
- Never invent syllabus content. If unsure, leave it out and flag it.

## 3. Structure

- Home: a greeting, three tiles (level, stars, days in a row), the one lesson to do next, Look back (when at least three questions are due), today's goal and the week, the four subjects (each with its level), four badges.
- Look back (`#/r`, `app/review.js`): up to five quiz questions a day from lessons finished on an earlier day, taking turns across topics and subjects. One try each, with the answer and reason shown either way. A question returns after 1, 2, 4, 8, 16 and 30 days while she remembers it, and the next day after a miss. No stars; a Good memory badge for five days of looking back. It counts as a day studied, not as a lesson for the daily goal.
- Drill (`#/d`, `app/drill.js`), from a card at the top of the Maths page: quick sums for fluency. Pick Add, Subtract, Multiply or Divide, then the kind (2× to 10× or ÷2 to ÷10, one or several; within 10, 20, 100 or 1000), then 10 or 20 sums, typed on the keypad. A right answer moves straight on; a missed fact is shown right and comes back once near the end. A Timer switch, off by default, shows a clock counting up, the time taken and her best; with it off, no time is shown anywhere. No stars; time spent counts as a day studied.
- Subject: its topics in syllabus order, grouped (Numbers, Measuring, Shapes and graphs; Grammar, Words and sounds, Reading and writing). Topics with lessons come first under "Ready now"; the rest are shown as coming. Malay: Tatabahasa, Kosa kata, Membaca dan menulis, Lisan. English adds Using words well and Speaking; Maths adds Getting ready (first, a bridge from P1) and Thinking it through; Science adds Being a scientist. Science: the MOE themes (Diversity, Cycles, Systems, Interactions), Primary 3 topics only.
- Topic: four tabs. Learn (a path of lessons), Play (interactives and short practice sets, nothing marked), Quiz (a quick quiz for stars, then "Tell me why" written answers read by the Coach), Remember (the big ideas, each with "Say it back", and words to know).
- Stars and badges: how stars are earned, every badge, stars by topic.

### The lesson grain (the Brilliant flow)

A lesson is 8 or 9 screens and takes about five minutes. Each screen holds one idea, one thing to do and one question, with feedback at once: Check, then the reason. A wrong answer gets a hint and another try; after two tries she may press Show me. Every screen can be read aloud. A lesson ends with what to remember and one "say it back" in her own words, typed or spoken. `app/AUTHORING.md` is the full spec.

### Unlocking

- Within a topic, lessons open in order. Finished lessons stay open. Nothing ever relocks.
- Grown ups has "Open every lesson" for a parent looking round.

### The game (fair and visible)

- Three stars per lesson: one for finishing, one for fixing every mistake without Show me, one for saying the big idea back. Playing again can only add stars.
- Quiz stars: one for finishing, one for 6 out of 8, one for every answer right. The best result is kept.
- Levels by total stars (Seed, Sprout, Leaf, and up). Badges for real habits: first lesson, fixing five mistakes, three different days, saying ideas back, mixing subjects, finishing a topic.
- Days in a row: missing one day is a rest day and does not break it.
- A daily goal of 1 to 3 lessons, set by a grown up. When it is met, the home page says she can stop.
- Nothing random, nothing timed, nothing lost, no shop and no currency. The one exception is the Drill's Timer, which she turns on herself: a clock that counts up, never a countdown or a limit.

## 4. Design

- The Secondary Studio's Japandi look: washi ground, sumi ink, subject colour in full blocks, large type, one strong action on each screen. Maths uses nasu `#6B4F66`, English uses kaki `#A65733`. Shu `#B5412D` for corrections, kin (gold) for stars. Malay uses ai indigo `#3D5A73`; Science uses matcha `#62723C`.
- Fonts: Shippori Mincho (display), Andika (text: made for early readers, with a single storey a and g), IBM Plex Mono (figures).
- Larger targets than Secondary (at least 46 px), a number keypad instead of the system keyboard, read aloud on every screen.
- Light and dark themes, reduced motion respected, no horizontal scroll at 390 px, keyboard reachable.

## 5. Architecture

- Static HTML, CSS and JS. No build step and no framework. Served by GitHub Pages from `main` at `/naslearn/index.html`.
- `index.html` is the studio: one page with hash routing. Routes: `#/` home, `#/s/<subject>`, `#/t/<topic>/<tab>` (learn, play, quiz, remember), `#/l/<topic>/<lesson>`, `#/q/<topic>`, `#/badges`, `#/r` (Look back), `#/d` (Drill).
- `app/core.js`: helpers, storage, the AI adapter, the Coach voice, read aloud (`Studio.speak`), sounds, the mic, Grown ups settings, `Studio.VERSION`. The global is `Studio`.
- `app/lesson.js`: the lesson player, the question types, `Studio.topic()`, `Studio.widget()`, progress, "say it back".
- `app/play.js`: the game (`Studio.game`): stars, levels, days in a row, the daily goal, badges and the celebration cards.
- `app/shell.js`: the catalogue of topics, the router and the pages.
- `app/topics/<topic id>.js`: one file per topic. A topic may register its own widgets (`Studio.widget`) and drawn scenes (`Studio.scene`) at the top of its file, so topics can be written in parallel without touching shared files. `app/widgets/maths.js` and `app/widgets/english.js`: the shared interactives (the `pic` widget and `S.PERSON` live in english.js).
- `tools/walk.cjs` and `tools/pages.cjs`: the test walkers (see section 9).
- Storage: one localStorage key, `jgl.naslearn`, with namespaces `me`, `lessons`, `quiz`, `effort`, `log`, `count`, `badges`, `ideas`, `explain`, `review`, `drill`.
- AI, in this order: Claude through `claude.use('sample')` when run as a claude.ai artifact; Gemini with the shared key `jgl.geminiKey`; a scripted offline path (the reference is shown and she checks herself). The whole studio works without AI.

## 6. Coach voice

`Studio.VOICE` in `core.js`. A kind, calm teacher for a seven year old: one to three short sentences, everyday words, at most one question, praise the work and never the child, point at what is missing with a question, never give the answer, no feelings, no emoji, no hyphens or dashes, British spelling. Run every AI reply through `Studio.undash`.

## 7. Writing rules (hard)

No hyphens, no en dashes and no em dashes in any visible text, Coach output included. Number words are only written where the standard spelling has no hyphen (three hundred and six); otherwise use digits. Avoid AI tells. Do not lean on bold or italics. British spelling. Ids in code may contain hyphens.

## 8. Ethics

No dark patterns: no fake urgency, no guilt, no loss, no variable rewards. Stars reward effort and self correction, and are never taken away. No surveillance: grown up settings are behind the Grown ups button and contain no reports. No server: everything stays in the browser. AI feedback is coaching, never a mark. Distress path: the Coach replies once, gently, and suggests telling a grown up she trusts.

## 9. Testing

No framework. A static server runs from the repo root (`python3 -m http.server 8790`). Before a change is called done:

- `node naslearn/tools/walk.cjs all all 390` walks every lesson and quiz, a wrong answer first on choice screens, and reports console errors, horizontal overflow and any hyphen or dash in visible text. Run at 1280 with `--dark` too.
- `node naslearn/tools/drill.cjs 390` plays the Drill through every kind (a miss on the first sum, then all right), checks every sum is in its range, the end page and the Timer, and screenshots the picker.
- `node naslearn/tools/pages.cjs 390 home=#/ learn=#/t/<topic>/learn play=#/t/<topic>/play ...` screenshots pages. Add `--dark`, or `--fresh` for a new child.
- Look at the screenshots. A screen is not done until it reads well at 390 px in both themes.

## 10. Decisions log

- 5 Dec 2026. Harman asked for a new platform for Nas in a new folder, `naslearn`, in the same format, design and UX as the Secondary Studio, Brilliant style, gamified, Maths and English first, Primary 2. Nas World stays untouched.
- 5 Dec 2026. The engine is a copy of the Secondary Studio's, adapted: read aloud on every screen, a number keypad, larger targets, the Andika font, a child Coach voice, offline checks for written sentences (capital, end mark, "I", names, required words).
- 5 Dec 2026. Topic tabs are Learn, Play, Quiz, Remember. The Mind Map tab is left out at Primary 2; a seven year old gains more from building and fixing than from linking concepts. To revisit if Harman disagrees.
- 5 Dec 2026. Gamification is fair and visible: three stars per lesson for finishing, fixing without Show me, and saying it back; quiz stars kept at best; levels; habit badges; days in a row that forgive one missed day; a daily goal set by a grown up. Nothing random or lost.
- 5 Dec 2026. v0.1: Numbers to 1000 (Maths) and Sentences (English), four lessons each, with quiz, Tell me why, Play and Remember.
- 5 Dec 2026. The root hub does not link to NasLearn yet. Harman to decide where it is linked from.
- 5 Dec 2026. v0.2: Adding and subtracting (Maths) and Naming and doing words (English). Word problems stay at one or two steps, with bar models. P2 English uses "naming word" and "doing word", with noun and verb named once alongside.
- 5 Dec 2026. Harman: "Persist. Update with versioning or version numbers. Add more modules/topics. Add P3 Science, and P2 Malay." Builds continue unattended in numbered batches (v0.3 onwards), each tested, committed, pushed and published to the preview.
- 5 Dec 2026. v0.3: the engine takes four subjects, each with its level. Malay pages read aloud in a Malay voice (Indonesian as a fallback where a device has no Malay voice) and show English help lines. The Coach answers Malay work in simple Malay, then in English. The "Mix it up" badge now means lessons in any two subjects on one day.
- 5 Dec 2026. v0.4: Fractions, Time, He she it and they, Where words, Classifying living things, Magnets, Kata tanya. The engine sets the order of multiple choice options (numbers smallest first, others a fixed shuffle), because writers tended to put the right answer first.
- 5 Dec 2026. v0.5: Length and mass, Volume of liquid, Shapes and patterns, Sounds and spelling, Materials, Parts of a plant, Kata hubung, Kata sendi nama.
- 5 Dec 2026. v0.6: Picture graphs, Word meanings, Reading for meaning, Writing a story, Life cycles, The digestive system, Membina ayat, Keluarga dan rumah, Anggota badan dan pancaindera. Writing screens can collect sentences into "Your story" on the lesson end page. Every Malay topic calls the full stop "noktah".
- 5 Dec 2026. Harman: open the pull request and merge after v0.6. NasLearn is then served by GitHub Pages at `/naslearn/index.html`; the root hub still does not link to it.
- 5 Dec 2026. Harman: "Persist. Keep building." v0.7 builds on the branch and goes to the preview; the live site stays on v0.6 until Harman says to merge again.
- 5 Dec 2026. v0.7: Look back, spaced and mixed review of finished lessons (retrieval a day later, then at widening gaps, is what makes learning stay). It reuses each topic's quiz questions, so quiz questions must stand alone. Eight topics: Mental maths, Story sums, A an and the, Is or are?, Joining words, Kata nama, Kata kerja, Hari bulan dan waktu. New catalogue sections: Thinking it through (Maths) and Using words well (English).
- 5 Dec 2026. Words whose correct spelling needs a hyphen are avoided, not misspelt: Science writes "things that are not living" in place of the usual hyphenated term, and Malay topics avoid reduplicated words. To revisit with Harman (open items).
- 5 Dec 2026. v0.8: an answer key review of every topic by subject (wrong keys, two right answers, hints that give the answer away, wording a seven year old could trip on), with fixes to live v0.6 content; four topics: Number patterns, Happening now, Commas and marks, Membaca dan memahami. Options on a choice screen must all end the same way, so punctuation never gives the answer away.
- 5 Dec 2026. Harman: "Persist. Keep going. Audit intermittently." Each build after v0.8 adds topics and runs an answer key review of the topics added in the build before, so every topic is checked by a second reader within one build of being written.
- 5 Dec 2026. Spoken answers on write screens: once she has used the mic, Check adds the capital at the start and the end mark, which cannot be spoken; everything else is checked as usual, so a list still needs commas she types in.
- 5 Dec 2026. v0.9: Times tables, Maths puzzles, ABC order, Talking about a picture, Tolong sila dan jangan, Kata berlawan, Thinking like a scientist (53 topics); the answer key review of the v0.8 topics. New catalogue sections: Speaking (English) and Being a scientist (Science).
- 6 Dec 2026. v1.0: Making figures, Rhymes and poems, Cards and messages, Di kantin sekolah, Bercerita tentang gambar, Ready for Primary 2, Yesterday and today, Asking questions (61 topics); the answer key review of the v0.9 topics. New Maths section Getting ready, first, for the step from P1 to P2 in January. Write screens count numbers as words and take endMsg and needMsg. Harman asked for a PR and merge, so v1.0 went live; topics still being written are merged as stubs and show as Coming.
- 6 Dec 2026. v1.1: Kata adjektif and Fungi and bacteria (63 topics, every catalogue entry written); the answer key review of the eight v1.0 topics, which were already live. Membina ayat no longer says every Malay sentence needs a kata kerja, since Kata adjektif teaches sentences such as Adik gembira. On the branch only, until Harman asks for a merge.
- 6 Dec 2026. Harman asked for a Drill in Maths: rapid, simple arithmetic for all four operations, with the type picked (4×, 9×, adding numbers between ten and a hundred). Then: no timer by default, and she may add one if she wishes. So the Timer is a switch on the Drill page, off by default, a count up clock only.
- 6 Dec 2026. v1.2: the Drill, One and many, Haiwan, From seed to plant (66 topics); the answer key review of the v1.1 topics. On the branch only, until Harman asks for a merge; v1.1 and v1.2 both hold fixes to topics that are live.
- 6 Dec 2026. v1.3: Short forms, Giving instructions, Di sekolah (69 topics); the answer key review of the v1.2 topics. Write screens take avoid; a tablet’s curly apostrophe counts as a straight one. Maths and P3 Science now cover their syllabus lists as far as known, so new topics lean to English and Malay until the school’s scheme of work says otherwise. On the branch only.
- 7 Dec 2026. Harman confirmed: the word that starts a step of instructions is an “action word” (Giving instructions no longer says bossy word; Sounds and spelling keeps the bossy r, a phonics term); pengawas, guru besar, lencana and pentas are P2 words; the pejabat is where a pupil goes when sick.
- 7 Dec 2026. v1.4: Tomorrow and later, Posters and notices, Hari perayaan (72 topics); the answer key review of the v1.3 topics. A screen never marks good English wrong because a worksheet would: where a P2 exercise treats a correct sentence as wrong, the screen is rewritten so the wrong choice is plainly wrong. On the branch only.
- 7 Dec 2026. Harman: “PR and merge to main.” v1.4 merged as PR #145 and is live; later builds stay on the branch until Harman asks again.
- 10 Dec 2026. Harman: “Keep going. After a version, PR and merge, then buzz me with an alert.” From v1.5, each build is tested, merged to main through a pull request, and Harman gets a phone alert once it is live.
- 10 Dec 2026. v1.5: Listening carefully, Sound alike words, Pengangkutan (75 topics); the answer key review of the v1.4 topics. The English section Speaking is now Speaking and listening. Merged as PR #147.
- 10 Dec 2026. v1.6: Filling in the gaps, Cuaca, Pekerjaan (78 topics); the answer key review of the v1.5 topics. Merged as PR #149.

## 11. Open items

- Harman's verdict on v0.1 and v0.2.
- Read the MOE P2 syllabus documents, or the school's scheme of work, once supplied.
- The live Coach paths (say it back, Tell me why) have only been run offline here. They need one pass with a real key or in the artifact preview.
- Where to link NasLearn from (root hub, Nas World, or neither).
- Hyphenated words that are correct spelling (the usual Science term for things that are not living; Malay reduplication such as the word for children). Allow them as an exception to the no hyphen rule, or keep avoiding them? Recommended: allow them inside a word where the spelling needs it, never as punctuation.
- Malay content needs a check by a Malay teacher or a fluent adult, and against the school's textbook. Science P3 and P4 topics are split differently by schools; check against the school's scheme of work.
- Should a grown up be able to hide a subject (for example Science until Primary 3)?

## 12. Content to confirm (raised while writing)

- Multiplying and dividing: 3 × 4 is read as 3 groups of 4 (the common Singapore reading); some schools read it the other way.
- Money: the $100 and $1000 notes are left out; coin colours are simplified.
- Describing words: adjective order is left out; the doubling rule (big, bigger, biggest), more and most, and numbers as describing words are taught and may go beyond P2.
- Happening now: happening now is taught only as am, is or are with an ing word; "I eat rice" is set against the past in Naming and doing words without being called happening now. The doubling rule (run, running) and the word "vowel" may go beyond P2; words ending in w, x, y or ie, and doing words such as like and know, are left out.
- Penjodoh bilangan: roti and kertas take more than one counting word; sekeping roti and sehelai kertas are used, and no screen offers the other counting word as wrong.
- Kata ganti nama diri: aku is noted as for close friends only (a simplification); "orang yang mendengar" is used, not "dilawan bercakap"; beliau is left out; mereka is used for people only.
- Living things: the characteristics taught are needs food, air and water; grows; reproduces; responds. Moving is a support only (plants move parts slowly; moving alone is not enough). Plants making food and the wet and dry cotton wool test may sit at P3 or P4. Fire is used as a thing that is not living because it cannot reproduce; some teachers prefer "it does not grow, it only spreads", since sparks can start new fires.
- Fractions: "quarter" rather than "fourth"; > and < used with fractions; no answer needs simplifying; only wholes of the same size are compared.
- Time: "25 minutes past 3" is used as a way to say a time; "quarter past" and "quarter to" are left out; finding a start or end time, durations across the hour and 12 o’clock with a.m. or p.m. are left out.
- He, she, it and they: "before the doing word, after the doing word" (I and me) is a P2 simplification; "it’s" is left out.
- Where words: prepositions of time and "over" are left out.
- Plants, animals, fungi and bacteria: whether all six animal groups are in the P3 syllabus; mould on old food counted as harmful.
- Magnets: the electrical method of making a magnet is left out; the usual hyphenated term is written as "not magnetic".
- Kata tanya: kah is taught as having the same meaning; kenapa, ke mana and dari mana are left out; the full stop is called "noktah" in every Malay topic (the school may say "titik").
- Length and mass: two step story sums may be P3; scale steps of 2 and 5 may be much for P2; some masses are approximate (a strawberry about 15 g); estimating and changing units are left out.
- Volume of liquid: "capacity" is left out as probably P3 ("can hold when it is full" instead); comparing with cups of the same size; one two step sum.
- Shapes and patterns: the sphere is left out; "face", "curved face" and "can roll" may go beyond P2; a square is never called a rectangle.
- Sounds and spelling: "syllable" is used alongside "beat"; the sound tiles are read as letter names plus a word ("S H, as in sheep") because speech engines cannot say bare sounds: to hear on a real device.
- Materials: translucent and opaque are left out; "does not melt easily" for a pot goes beyond the six properties. The test with shiny wrapping paper relies on "after a while": coated paper can keep water off for a long time.
- Parts of a plant: flowers, fruits and seeds may sit under Cycles; a white flower is used for the coloured water test, not celery; "leaves make food using light" leaves out water and air.
- Kata hubung: kemudian and lalu are left out; "Mak Cik" is written with capitals for the stall aunty, as a title used like a name, while Keluarga dan rumah writes "mak cik" as a family word; rajin and malas are used as the opposite pair, as in textbooks.
- Kata sendi nama: kepada, daripada and pada are left out; "di depan" is used where some schools teach "di hadapan". A cat in a box and a cat behind a box both show only its head; the open box and the closed lid tell them apart, to check on a small screen.
- Malay pages: the engine's own messages (Check, Not yet, the build and write checks) stay in English. Should they have a Malay line too?
- Picture graphs: keys of 2, 5 and 10 are used; tally marks are taught as a way to count before making a graph (may go beyond P2); half pictures are left out.
- Word meanings: un is taught only as "not"; "compound word" and "synonym" may go beyond P2; the read aloud of bow, redo, un and re to check on a device.
- Reading for meaning: working out a word from context and "the big idea" may be P3.
- Writing a story: commas after time words are taught; "suddenly" is left out.
- Life cycles: germination conditions, the human life cycle and dengue are left out; the cockroach egg case is called an egg; some texts call the pupa a resting stage, here it is alive and changing. "Does not move" is said only of a butterfly pupa (a mosquito pupa tumbles in the water).
- The digestive system: many schools teach it at P4; liver, pancreas and rectum are left out; "the blood carries it round the body" and the windpipe (named only to correct a misconception) may go beyond P3.
- Membina ayat: the unit name "Membina ayat" may differ from the textbook's ("Membaca dan menulis"); "kata sifat" is avoided; the offline write check cannot test word order, so "baju merah" and "merah baju" both pass.
- Keluarga dan rumah: pak cik and mak cik are taught only as a parent’s brother and sister; "kata kerja" is used as the P2 term; "bilik mandi" is used, not "bilik air"; the unit is "Kosa kata".
- Anggota badan dan pancaindera: "menghidu" is used for smelling, because "mencium" also means to kiss; tangan and kaki are taught as the whole arm and the whole leg; "kulit untuk menyentuh", "merasa sup", mengiau, kuman and limau may go beyond P2; "belah" is avoided.
- Mental maths: making a ten and doubles may be P1 strategies revisited; bridging a ten with 3 digit numbers is left out.
- Joining words: "so" is treated as P2; "conjunction" is named once; joined sentences are written without a comma before the joining word (a comma before but or so is also correct, and Sentences shows one example with it); "because" is kept in the middle of a sentence without saying it can never start one.
- Is or are?: the in between word case ("The box of pencils is") is left out; "am" appears only as "I am" in Play; the es spelling of doing words (washes) may go beyond P2.
- Story sums: a comparison followed by "altogether" (two screens), finding the whole after "got off", 400 − 270 (regrouping across a zero) and naming sharing and grouping as separate ideas may be P3.
- A, an and the: "an hour" and "a uniform" are left out; "a red apple", "vowel" and "consonant", "the door" (both know which) and "That is the moon" may go beyond P2.
- Kata nama: pet names, months and plants are left out; Kedai Murni and Sekolah Melati are invented names (Pasar Geylang Serai is real); emak and ayah stay in small letters in the middle of a sentence.
- Kata kerja: akan, sedang and sudah may belong to P3 (not named kata bantu); menunggang may be a stretch.
- Hari, bulan dan waktu: petang is glossed "afternoon"; Hari Guru in September and tengah hari as the time to come home from school are used as everyday facts; lusa, kelmarin, hujung minggu, siang and senja are left out.
- Number patterns: odd and even is judged to be P2 (2021 syllabus); counting in 3s and 4s from any number, and a gap at the start of a pattern, may go beyond P2.
- Membaca dan memahami: working out a word from the words around it (riuh, kenyang) may be P3; "petikan" is used for the passage, and some questions use the di and oleh form.
- ABC order: guide words are left out (judged P3 or later); a shelf of books is put in ABC order by title, a classroom habit (libraries shelve stories by the author's name); m and w, n and u as look alike letters may go beyond P2.
- Times tables: halving 80 and 90 to find the 5s from the 10s may stretch P2; "fact family" is used here where Multiplying and dividing says "related facts"; arrays are read as rows of (3 rows of 7), keeping the groups of reading.
- Commas and marks: a comma before "and" in a list is marked wrong (accepted standard English, but most Singapore primary schools teach leaving it out); "order" for a short loud command and the word "punctuation" may go beyond P2.
- Kata berlawan: tinggi and rendah are used for things only, and tinggi for people is left out (Kata hubung writes "adik rendah" for a person, which many books accept and some correct to pendek); lama is used only as old for things; cepat is paired with perlahan, where some books use lambat.
- Maths puzzles: growing shape patterns and guess and check may go beyond P2; "figure" is used for each step of a pattern; tricycles and motorcycles may be unfamiliar words.
- Talking about a picture: the MOE P2 speaking guidance has not been read here; "on a windy day" is treated as a when; "surprised" is used as a P2 feeling word; the show and tell order (what it is, what it looks like, what I do with it, why it is special) is assumed.
- Tolong, sila dan jangan: the names ayat suruhan, permintaan, silaan and larangan are left out as beyond P2, and so are jemput, minta, dilarang, lah and the tanda seru; "Mari masuk" and tolong on a sign are marked only as less fitting; Datuk appears as a guest at the door.
- Thinking like a scientist: to infer is taught as "a guess from what you observe"; melting, falling paper and drying towels are observed, not explained; bounce heights are invented round numbers; "heavier than 1 kg" assumes kilograms (P2 Maths).
- Cards and messages: Love and From are both accepted to sign off, with no rule taught; an invitation gives what, when and where; a note starts with just the name (Mum,). The syllabus was not checked line by line for card parts at P2.
- Rhymes and poems: “beat” is used for a syllable, and keeping the beat may go beyond P2; rake, tug, fig and dug may be unfamiliar words. Both poems are original.
- Di kantin sekolah (a fluent adult should check): prices are invented; Mak Cik is written with capitals; satu dolar is used, not sedolar; titik names the dot in a price in one Play message; jarang is the bin for foods to have now and then; “susu ada sedikit gula”; air sirap and kek may stretch P2; My Healthy Plate is left out.
- Making figures: circles are used in figures, though the P2 list names rectangles, squares, triangles, semicircles and quarter circles; a copy is accepted anywhere on the grid; “jumps” is the counting word on a grid; small shapes inside bigger ones are 40 to 46 px tap targets.
- Ready for Primary 2: a bridge from P1; whether P1 covers 2 digit regrouping, bonds with a whole of 20 and comparing story sums is to confirm; the > and < signs are left out.
- Yesterday and today: “just now” is taught as “a little while ago”, as Singapore uses it; “short vowel” is used as in Happening now; “past tense” is named once; did not is left out.
- Asking questions: whether “helping word” is the P2 term, and whether polite questions (May I, Could you) and how many sit at P2.
- Bercerita tentang gambar (a fluent adult should check): the P2 lisan format; Saya rasa; terkejut, lipas, lumba lari and biji benih as P2 words; “di waktu petang” is marked wrong in favour of pada waktu petang. Lesson titles differ from the brief because Membina ayat already uses Siapa buat apa? and Di mana dan bila?. Its sentence builder and clue finder overlap widgets in Membina ayat and Talking about a picture, and could become shared widgets. Engine words on Malay pages (Finish the sentence, Tap them in order) are still English.
- Kata adjektif (a fluent adult should check): “bola biru yang besar” joins two describing words with yang; the quiz also accepts “besar sangat”; limau nipis, kicap and berasa as P2 words; kuning looks ochre in the light theme. Its sentences with no doing word (Adik gembira) are correct Malay, so Membina ayat now says a sentence about what someone does needs a kata kerja, not every sentence.
- Fungi and bacteria: the common cold is left out because a virus causes it, not bacteria; facts to confirm at P3: yeast feeds on sugar and makes dough rise, cold slows mould, bacteria reproduce by splitting in two, rotted matter helps plants grow, and disease is defined simply as an illness.
- Rhymes and poems, after review: “take away the first sound” is a simplification; where the start is two letters (tree, frog) the reason now names them (tr, fr). The two “tap the four words that rhyme” poems rely on rhymes coming at the ends of lines, since I, my and to also rhyme; the notes steer her there.
- Review of the v1.0 topics, doubts left: Making figures, the door's bottom rectangle is nearly square, and the robot to count is drawn small. Yesterday and today's hop hint no longer leans on Happening now. Asking questions marks “It is raining?” wrong (right for written P2, though fine spoken in surprise); its write screens find a needed word anywhere, so “Where is my hat?” passes on a yes or no screen; a why answer “starts with because” is a P2 simplification. Di kantin sekolah: kuih is now kuih manis where sugar is the point, but other screens still group kuih with sweet foods; reasons state totals of $2.30 and $3.30 though asked sums stay in whole dollars or cents; “Baca kata Siti” could be “ayat Siti”. Bercerita tentang gambar: siapa is used for a cat in one hint and the Play builder, where a teacher may say apa; “Apakah yang Ali makan?” is the common Singapore form beside the stricter “dimakan oleh Ali”.
- One and many: leaf to leaves (f to ves), tomatoes, words you cannot count and “fishes” are left out; “any other letter” is said instead of naming consonants; singular and plural are named once.
- Review of the v1.1 topics, doubts left: Kata adjektif keeps “Perkataan manakah ialah kata adjektif?” (a teacher may prefer “yang merupakan”); “Saya mahu bola.” and “kek kedai” are marked wrong on purpose, with wrong messages that say why. Fungi and bacteria no longer says a thing that cannot make its own food must be a fungus (animals cannot either); its write check accepts “down” alone. Kata nama now asks “Ayat manakah yang ditulis dengan betul?”, which makes those quiz questions new to Look back.
- From seed to plant: germination conditions may sit at P3 or P4; the boiled water and oil test for air may be beyond P3; bean sprouts are called seedlings; balsam is the adult plant. The bean jar has three places (window: light and warm; cupboard: dark and warm; fridge: dark and cold), so light is tested window against cupboard and warmth cupboard against fridge.
- Haiwan (a fluent adult should check): filed under the unit Kosa kata, not Tatabahasa; katak, semut, sayur, lebah and nyamuk as P2 words; ikan is right in both kolam and laut; a bird at home lives in a sangkar, a bird in a tree in a sarang; penyu and reban are left out. Sort, multi and build fallback messages are still English on Malay pages.
- Review of the v1.2 topics, doubts left: Haiwan puts itik under berenang (a farm duck swims; ducks can also fly), and its first movement screen labels the bird terbang, so the hint points at the answer on purpose as an opener. From seed to plant uses “young plant” for both the tiny plant inside the seed and the stage after seedling. Its growth table is now Ravi’s, since Ali’s jar shows no shoot on Day 2.
- Short forms: whether contractions and the apostrophe s for one owner both sit at P2; its against it’s, your against you’re, won’t, shan’t, he’s for he has and plural owners are left out. “Contraction” appears only in the glossary; lessons say short form. A short form is told from an owner by saying “is” in place of ’s, which is a P2 simplification.
- Giving instructions: the headings “What you need” and “Steps”; titles written without a full stop (How to wash your hands). Its write screens use the new avoid option, so a step with I or we in it is sent back.
- Di sekolah (a fluent adult should check): filed under Kosa kata; kerani, tukang kebun and a penjodoh bilangan for pemadam are left out; di waktu rehat is marked wrong in favour of pada waktu rehat, as in Bercerita tentang gambar.
- Review of the v1.3 topics, doubts left: Di sekolah's build “Siti belajar di bilik darjah pada waktu pagi” accepts only place before time, though time before place is also grammatical (its hint teaches that order). Short forms marks cannot wrong if she drops the first n and the o, though the letters left look like can’t; its message says can stays whole. Giving instructions now ends brushing teeth with “Smile and show your clean teeth.” and planting a seed with “Wait for a shoot to grow.”, so each order screen has one right order.
- Posters and notices: dates are real 2027 weekdays; Hilltop Library and Hilltop Stadium are made up; times are written 10.00 a.m. and 2.00 p.m., as in Time; menu sums stay in whole dollars with one total.
- Tomorrow and later: going to and shall are left out; won’t is taught as the apostrophe in place of the o, without saying that will becomes wo. The present for a fixed plan (Next week Ravi visits the zoo) and will for a habit (Every Sunday Mei will swim) are good English, so no screen marks them wrong; the writer had, as P2 worksheets do, and the two time line screens now use an event that cannot be planned (Next week Ravi will feel better) and Last Sunday, Yesterday, Next Sunday.
- Hari perayaan (a fluent adult should check): Tahun Baru Cina, as Singapore writes it, not Tahun Baharu Cina; kolam, rumah terbuka, menghias and bunga api as P2 words; Hari Raya has no month because it moves, Tahun Baru Cina is Januari atau Februari and Deepavali Oktober atau November. After a right answer, the greeting card's read aloud button is locked with the rest of the screen.
- Listening carefully: the P2 listening comprehension format has not been checked; “the big idea” and instructions with after (do this after that) may be P3. The whole topic rests on the read aloud voice, so it needs a pass on a real device; where speech is missing, the card shows the words for a grown up to read.
- Sound alike words: homophone is named once, in the glossary; “quiet letter” as in Sounds and spelling (schools may say silent); to is taught only as in go to school, and too as also, or more than you want (the writer had “very”, which would make “too nice” mean very nice). There, their and they’re, your and you’re, its and it’s, one and won, and others are left out.
- Pengangkutan (a fluent adult should check): pemandu and juruterbang are left out; the road sign says Jangan melintas, keeping the meN form, while Tolong, sila dan jangan uses Jangan pijak; Ke manakah is taught here, though Kata tanya leaves ke mana out; the trip to Pulau Ubin is by feri (the real boat is a bumboat); the MRT is never counted with sebuah.
- Review of the v1.4 topics, doubts left: Tomorrow and later marks “It will rain tomorrow?” wrong, as Asking questions does “It is raining?”; will visit and will play are the only two word options in two items, so length points to them; in its three gap fill, a wrong message follows the chip, not the gap. Posters and notices has one item where the right answer is the only No. Two Hari perayaan quiz items have English lines that add a translation the Malay lacks.
- Filling in the gaps: “cloze passage” may not be a P2 term (lessons say passage with gaps); than and each other may stretch P2; a gap with no box accepts a list of words that fit, which may miss a rare right word; write screens with one word still ask for the end mark.
- Cuaca (a fluent adult should check): berangin, menyambar, sesuai, jarang and pelangi as P2 words; mendung is told as hujan mungkin turun; a payung on a sunny day is never marked wrong.
- Pekerjaan (a fluent adult should check): pemandu bas and juruterbang (left out of Pengangkutan) are taught here; “memandu kapal terbang”; pencuri, keselamatan and kebakaran as P2 words; a woman polis and a woman nelayan are drawn in tudung; the Siapakah saya? clues are Malay reading with no English line, like a passage in Membaca dan memahami.
- Review of the v1.5 topics, doubts left: Pengangkutan's naik#3 rejects “Ali naik bas di sekolah”, which is grammatical (he boards at school), only because of the journey picture; its quiz#7 has a right option much longer than the others; its quiz#2 English line adds words the Malay lacks. Sound alike words keeps “The son is very hot today” as the wrong option, though a boy can be hot.
