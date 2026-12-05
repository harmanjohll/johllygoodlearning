# CLAUDE.md
# Secondary Studio: build contract

This folder is the Secondary Studio. It is separate from the primary Science Studio (`/studio/`, `/lab/`), which stays for other children and is governed by the root CLAUDE.md. Nothing here changes the primary studios.

Owner: Harman Johll. Learner: Alexey, starting Secondary One in January 2027.
Read this file before every session in this folder, then `app/AUTHORING.md` before writing any lesson. Record every decision that changes behaviour in section 10, with a date.

---

## 1. Purpose

A calm, serious studio for Secondary Mathematics, Physics, Chemistry and Biology. It starts where Alexey starts, at Secondary One, and goes up to the SEC (formerly O Level) G3 standard, with Additional Mathematics above that.

The thesis: at Secondary level, the gap is no longer vocabulary. It is moving fluently between representations (what you see, the particles, the symbols; a table, a graph, the algebra) and reasoning causally on unfamiliar problems. The studio teaches by having him do something on every screen, and it keeps the four subjects tied together on one map.

## 2. Scope and sources

- Exam standard: SEC G3 (Secondary Education Certificate, which replaces O Level from 2027). Not IP, and not NUS High.
- Sources of truth, in order:
  1. MOE teaching syllabuses: G2/G3 Lower Secondary Science (2021), G3 Mathematics (Sec 1 to 4), G3 Additional Mathematics, and the Sec 3/4 Physics, Chemistry and Biology syllabuses (from 2023).
  2. The SEAB SEC examination syllabuses (codes K310 and up, for 2027). These are not yet read. The PDFs sit on `isomer-user-content.by.gov.sg`, which this environment does not allow; Harman declined that change on 3 December 2026. Do not ask again. If Harman supplies the PDFs, read them and correct the content.
- Never invent syllabus content. If unsure, leave it out and flag it.

## 3. Structure

The same structure as the primary studio, so it is familiar:

- Home: a greeting, today's mix when one is due, the one lesson to do next, the week, the four subjects, the map.
- Subject: its topics in syllabus order. Topics with lessons come first.
- Topic: five tabs. Learn (a path of lessons), Simulate (the interactives, free to play with, and the investigations), Quiz (a quick quiz, then written "Explain it" questions read by the Coach), Mind Map (he builds it), Key Ideas (exact wording, each with "Say it back", and a glossary).
- The map: every topic and idea across the four subjects, and the threads between them.

### The lesson grain (the Brilliant flow)

A lesson is 8 to 10 screens and takes six or seven minutes. Each screen holds one idea, one thing to do and one question, with feedback at once: Check, then the reason. A wrong answer gets a pointed hint and another try; after two tries he may ask to be shown. A lesson ends with three takeaways and one "say it back" in his own words. `app/AUTHORING.md` is the full spec.

### Investigations (inquiry based learning)

Each topic carries at least four investigations. An investigation is a lesson in the shape of a real enquiry: a question worth wondering about, a fair test planned, a prediction, readings taken on a simulated apparatus and recorded in a table, a graph he plots point by point, the pattern, a verdict on his own prediction, an explanation (Claim, Evidence, Reasoning) that the Coach reads, the idea used somewhere new, and finally his own next question, saved to a lab book. Predictions, plots, write ups and next questions are never marked; the readings are judged only on whether they can show a pattern. The end screen shows his question, prediction, results and conclusion, and links the idea to where it appears again on the map, across subjects.

Plan it: any question in his lab book can become a plan of his own, in seven screens of the same grain: the question, the one thing he changes and its values, what he measures and how, what he keeps the same, a prediction with a reason, and the empty results table his plan needs (with repeats and a mean if he chooses). The Coach reads the plan and asks one question. Nothing is marked; the feedback names what a strong plan does (an independent variable with five or more values, or kinds that call for a bar chart; a dependent variable with a unit; controlled variables).

Follow it up: an investigation can carry a follow up that tests one of its own next question ideas on the same apparatus with one thing changed (one in each subject: stearic acid cooled in cold water, the agar cubes in warm dye, the mirror with the ray started at 40°, the sheet cut into three instead of folded). His first readings are kept, the new ones are taken beside them, and the two sets are compared on one graph with a key: what changed, what stayed the same, and why. The idea is marked on the next question screen, offered on the end screen and in the lab book, and appears on the Simulate tab once the first investigation is done.

The lab book (`#/book`): one page across all four subjects, reached from home and from each Simulate tab. It keeps every question he has asked (each with Plan it) and every investigation he has finished, opened in place: his question, prediction, graph with his own line, table and conclusion. Below them, Shapes across subjects groups his own graphs by the shape they make (a straight line through the origin, a straight line that misses it, inverse proportion, exponential growth, and curves with no simple rule yet), each with its algebra and a link to the map, beside the investigations of that shape he has not done.

### The daily mix (spaced, interleaved retrieval)

Every quiz question becomes a card once its lesson is done. It joins the mix the day after, so the first retrieval comes after a gap. Right first time, it comes back after 2, 4, 8, 16, then 30 days; missed, it comes back tomorrow. A round is six questions: those due again first (most overdue first), then new ones spread across topics and lessons, ordered so that no two in a row share a topic where that can be helped, each screen in its own subject's colour. The end screen says when each question returns and links the lessons behind any misses. Taking a topic's quiz counts as a review of its questions, once a day at most. The home page shows the round when one is due (above the next lesson, with "a few questions to warm up, then one short lesson") and otherwise one quiet line about the next. Nothing is lost by skipping a day: due questions wait. Once a day, when a topic's lessons are all done, one of its written Explain it questions closes the round ("one to write"): he writes, the answer locks, and he ticks the marking points it makes (every point, or all but one when there are four or more, counts as recalled); the Coach can read it first, and the model answer is a tap away. Written questions come back after 2, 7, 14, 30, then 60 days. The end screen flags a question missed twice or more as slipping, and points back to its lesson. Each topic's Quiz tab lists the questions that keep slipping (missed twice or more, not yet recalled on two separate days since), each with its lesson, and can play just those (`#/mix/slip/<topic>`). A second success on the same day never climbs the ladder: spacing needs a gap. Bridges (`app/bridges.js`) are questions that join two subjects, such as surface area against volume for a cube and why cells stay small, or the factors of 360 and the hinged mirrors. Each joins the mix the day after both halves are done (lessons or investigations), is shown in ink with a dot half in each subject's colour, and links back to both halves if missed.

### Levels and unlocking

| Subject | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| Mathematics | Sec 1 and 2 | Sec 3 and 4 | Additional Mathematics |
| Physics, Chemistry, Biology | Lower Sec Science | Sec 3 and 4 pure science | none |

- Within a topic, lessons open in order: lesson 2 opens when lesson 1 is finished. Finished lessons stay open.
- Nothing ever relocks. There are no timers and no streak conditions.
- Settings has "Open every lesson" for a parent or teacher looking round.
- The climb (testing out of a level to open the one above) is deferred until Level 2 lessons exist. The prototype of it is in `bench/climb.js`.

## 4. Design

- Japandi with weight: simple layouts, exact content, one strong action on each screen. Not beige and not timid: subject colour is used in full blocks, type is large, and the next step is always obvious.
- Washi ground, sumi ink, natural dye subject colours: maths nasu `#6B4F66`, physics ai `#3D5A73`, chemistry kaki `#A65733`, biology matcha `#62723C`. Shu `#B5412D` is kept for moments that matter (a correction, the seal on a finished lesson).
- Fonts: Shippori Mincho (display), Inter Tight (text), IBM Plex Mono (figures), STIX Two Text (maths).
- Light and dark themes, reduced motion respected, no horizontal scroll at 390px, keyboard reachable, touch targets of 44px.

## 5. Architecture

- Static HTML, CSS and JS. No build step and no framework. Served by GitHub Pages from `main`.
- `index.html` is the studio: one page with hash routing. Routes: `#/` home, `#/s/<subject>`, `#/t/<topic>/<tab>`, `#/l/<topic>/<lesson>`, `#/q/<topic>`, `#/mix` (the daily mix), `#/i/<topic>/<investigation>`, `#/p/<topic>/<investigation>` (a plan), `#/book` (the lab book), `#/map`, `#/map/<node>`.
- `app/core.js`: helpers, storage, the AI adapter, the Coach voice, the mic, settings. The global is `Studio`.
- `app/version.js`: the build number and what changed (`Studio.VERSION`), shown at the foot of the home page. Every published build gets the next number, the same as the claude.ai preview's version, a line in its log, and the number in its commit subject and in the update to Harman.
- `app/lesson.js`: the lesson player, the built in question types, `Studio.topic()`, `Studio.widget()`, progress, "say it back".
- `app/shell.js`: the router and the pages (home, subject, topic and its tabs, lesson, quiz).
- `app/inquiry.js`: the investigation engine (its screen types, the results table, the graph paper, the Investigate section and lab book on the Simulate tab, and the whole lab book page, `Studio.labBook`).
- `app/plan.js`: Plan it, his own investigation planned from a lab book question.
- `app/review.js`: the daily mix (`#/mix`), its schedule, and its home card.
- `app/mindmap.js`: the per topic mind map builder. `app/map.js` and `app/map.css`: the big map.
- `app/topics/<topic id>.js`: one file per topic (lessons, key ideas, glossary, quiz, explain questions, simulations, mind map seed).
- `app/widgets/*.js`: the interactives. `number.js` (maths: number), `algebra.js` (maths: algebra tiles, the pan balance, rows of tiles, matchstick patterns, substitution, and `Studio.alg`, which italicises letters and writes expressions with a true minus sign), `light.js` (physics), `particles.js` (chemistry), `cells.js` (biology). `rigs.js` holds the apparatus for investigations (`Studio.rig()`), across all four subjects.
- The catalogue of all topics, ideas, cross subject threads and everyday observations is still `bench/modes/map-data.js` plus `bench/modes/map-floors.js`. They set `Bench.MAP`; `core.js` aliases `Bench` to `Studio` so they load unchanged.
- Storage: one localStorage key, `jgl.sec`, with namespaces `me`, `lessons`, `effort`, `quiz`, `ideas`, `explain`, `mindmap`, `map`, `inquiry` (finished investigations by `<topic>/<id>`, and drafts by `draft:<topic>/<id>`) and `notebook` (his next questions in `list`, and his plans by `plan:<topic>/<id>`) and `review` (each quiz question's schedule by `<topic>:<lesson>:<hash>`, `{ s, due, seen, ok, last }`, and the last round in `last`). Days are counted in local time (`Studio.progress.iso`), so a day starts at his midnight.
- AI, in this order:
  1. Claude through `claude.use('sample')` when the page runs as a claude.ai artifact.
  2. Gemini with the shared key `jgl.geminiKey` (the same key as the primary studio).
  3. A scripted offline fallback: the reference is shown and he marks himself.
  The whole studio must work without AI.
- `bench/` is the earlier prototype (four rooms, the climb, the radial sheet). It is kept for reference and linked from the foot of the home page. Its engines (Predict, Link, Fade, the Coach dialogue) are to be cut down into lesson screens over time, not shipped as rooms.

## 6. Coach voice

The same principles as the root contract, section 12, pitched at a G3 student: two to four sentences, one question, causal first, mirror vague words, scaffold rather than solve, never reveal the model answer unasked, no feelings, no emoji, no hyphens or dashes, British spelling. Run every AI reply through `Studio.undash`.

## 7. Writing rules (hard)

No hyphens, no en dashes and no em dashes in any visible text, Coach output included. Avoid AI tells. Do not lean on bold or italics. Write "Beattyian" with a capital. Ids in code may contain hyphens.

## 8. Ethics

No dark patterns: no fake urgency, no guilt, no variable rewards. No surveillance: anything for a parent is opt in, and Alexey sees it first. No server: everything stays in the browser. AI feedback is coaching, never an examiner's mark. Distress path: respond once, kindly, suggest a trusted adult, and offer to pause.

## 9. Testing

No framework. Before a change is called done: walk every lesson and quiz it touches at 390px (wrong answers as well as right), look at the topic tabs at 390px and 1280px in both themes, and check for console errors, horizontal scroll and any hyphen or dash in visible text. Walk every investigation it touches with real clicks on the apparatus (`walkinv.cjs`). The test scripts live in `tools/`; `app/AUTHORING.md` section 7 describes the walks.

## 10. Decisions log

- 3 Dec 2026. Secondary gets its own folder and its own contract (this file).
- 3 Dec 2026. Follow the SEC (formerly O Level) G3 syllabuses, not IP.
- 3 Dec 2026. One ladder per subject. The same applies to Maths: Sec 1 and 2, then Sec 3 and 4, then Additional Mathematics.
- 3 Dec 2026. Harman agreed with the first proposal: use the Sec 3/4 topic graph as the design and give every topic a Lower Sec level, so the studio is useful from Sec 1.
- 3 Dec 2026. A test bench was built with four rooms (Predict, Link, Fade, Coach) and a map.
- 3 Dec 2026. Harman found the radial map hard to read on a phone. The map became a focus map: one thing in the centre, every neighbour labelled, tap to move it to the centre, about 15 labels at most. Sections follow Table 2.1 of each MOE science syllabus and the Mathematics strands.
- 4 Dec 2026. Harman audited the bench and rejected it: a bench is not a studio, almost nothing was pitched at Sec 1, the interaction was too coarse, and the look was timid. His direction: "Japandi look. Old structure. Match with Brilliant flow for learning. Keep my mindmap concept. Yes, Sec1."
- 4 Dec 2026. The studio is rebuilt at `secondary/index.html` on that direction (sections 3 to 5). First slice: one complete Sec 1 topic in each subject. Maths: Number and indices (primes, HCF and LCM, roots). Physics: Light. Chemistry: the particulate nature of matter. Biology: Cells.
- 4 Dec 2026. The mind map concept is kept in two forms: the big map across all four subjects, and a per topic map that he builds himself and that the Coach questions.
- 4 Dec 2026. Locks are used only for lesson order inside a topic. The map has no locks. The climb is deferred.
- 4 Dec 2026. The Sec 1 science topics are in: Physics, Light (LSS 5); Chemistry, the particulate nature of matter (LSS 7); Biology, Cells (LSS 6). Five lessons each, with a quiz, Explain it questions, simulations, key ideas and a mind map seed. Harman asked for all three in one merge, to test the first slice at one go.
- 4 Dec 2026. Harman: "Persist and keep building. Add simulators and simulations to guide inquiry based learning. This app should pique creativity, curious, and clarity. Deep understanding with strong interconnected knowledge and application." Investigations were added (section 3), built on the lesson player so the grain stays the same, deepening the four topics rather than adding new ones.
- 4 Dec 2026. Round one, one per topic: Shadow puppets (Light: the shadow grows as the card nears the lamp, a curve and not a straight line); Dye in warm and cold water (particles: the dye spreads faster when warmer); Why are cells so small? (Cells: agar cubes, surface area to volume); The odd one out (Number: only square numbers have an odd number of factors).
- 4 Dec 2026. Round two, one more per topic: Turn the mirror (the reflected ray turns through twice the angle); Make a thermometer (the liquid rises in step with the temperature, so a scale can be marked); Two numbers, one rule (HCF × LCM equals the product of the two numbers); How long is a cell? (counting cells across a view of known width; the estimate does not depend on the magnification, and the lowest magnification gives the most trustworthy one).
- 4 Dec 2026. Readings are honest: where a real instrument would scatter, the apparatus adds small, fixed noise and says so. A reading that could not have been taken (a miscount) is refused with a reason, not recorded.
- 4 Dec 2026. Round three, one more per topic: The wax that stops cooling (particles: stearic acid holds at its freezing point while it turns solid, so the cooling curve has a flat part; the explanation, energy given out as the particles settle, goes a step beyond Lower Secondary and the screen says so); Fold it to the Moon (Number: each fold doubles the layers, so n folds give 2 to the power n, written in index notation); The candle behind the glass (Light: the image is as far behind a mirror as the object is in front, found by the no parallax method); Are all cells the same length? (Cells: measuring cells one by one shows variation, a range and a mean, and an odd reading is checked and kept, not deleted; counting cells across a known width finds the mean, never the range). Each topic now has three.
- 4 Dec 2026. Plan it (section 3): the lab book was a dead end, so each of his questions can now be planned as a fair test of his own. It is the creative step of inquiry, his question and his design, and it practises the planning that practical work rewards.
- 4 Dec 2026. The test scripts move from a scratch folder into `tools/`, so later sessions have them.
- 4 Dec 2026. He draws his own line of best fit (a new `fitline` screen) in Make a thermometer and The candle behind the glass, and the gradient and reading questions that follow are answered from his own line, as an examiner would accept. This serves the studio's thesis: moving between a table, a graph and the algebra.
- 4 Dec 2026. Investigations are surfaced beyond the Simulate tab: the home page offers one question to investigate (one in progress first, otherwise a fresh one chosen by the day), and the map panel lists the investigations that reach a topic or idea, from any subject.
- 4 Dec 2026. A lab book page gathers everything he has asked and found, across subjects. A finished record now keeps his line of best fit, so the graph he drew is the graph he gets back. The home page's lab book question now opens Plan it rather than the Simulate tab.
- 4 Dec 2026. Follow ups: his own next question, tested. The engine gains a second set of readings (rings beside crosses, a key, a dashed line), so two runs can be compared on one graph, which is the data skill behind most "compare" questions. First follow up: Cool it in cold water (the level part is shorter, but still at 69 °C: the freezing point belongs to the substance, not to how fast it cools). The rig's cold water run is modelled, not measured: about three times the rate of energy loss in air, limited by the solid that forms at the wall.
- 4 Dec 2026. One follow up in each of the other three subjects, so every subject has one: Warm the dye (Cells: the dye reaches deeper into agar in 10 minutes at 45 °C than at 25 °C, so the small cube is filled sooner; the warm depth, 0.45 cm against 0.35 cm, is modelled, not measured); Start the ray somewhere else (Light: with the ray box at 40° instead of 20°, the reflected ray still turns through twice the mirror's angle, and the rule stops where the ray would skim the mirror, at 50°); Cut it into three (Number: cutting into three and stacking gives 3 to the power n beside 2 to the power n, and 72 = 2³ × 3² names three folds and two cuts, tying index notation to prime factorisation). Table captions now read "Your results, in air".
- 4 Dec 2026. Use it, then test it (a new `aim` screen): where an investigation applied its rule to a new case, he now types the setting he worked out and the apparatus is set to it, so the reading, not a mark scheme, tells him whether the rule worked. The rig's own controls are hidden on that screen, so the answer has to come from reasoning. Six screens: the giant shadow (card at 7 cm), the signaller's mirror (25°), the tea on his own thermometer (read from his line, tested in the bath), the largest agar cube the dye colours right through (0.7 cm, new), the one number between 30 and 60 with exactly three factors (49, replacing a multiple choice), and the other number for HCF 6 and LCM 72 (24). This is prediction from a model checked against the world: the step that makes a rule worth having.
- 4 Dec 2026. Shapes across subjects, in the lab book: every investigation with a graph names its shape, and his finished graphs are grouped by it, so direct proportion is seen in a mirror, in a candle's image and in a pair of numbers, and exponential growth in folded paper. Groups also show the investigations of that shape he has not done, as questions. This is the interconnection the studio exists for: one piece of mathematics, recognised across subjects in his own data.
- 4 Dec 2026. A fourth Light investigation, Mirrors on a hinge: the number of candles seen between two hinged mirrors × the angle between them is always 360°, so it is inversely proportional to the angle, the same shape as the shadow, and the candles stand at the corners of a regular polygon (exterior angles add to 360°). It ends with a kaleidoscope to design on the apparatus (9 copies of a bead: 40°). The rule is beyond the syllabus and the screen says so; it is exact only when the angle divides 360° and the candle stands halfway between the mirrors, so the rig's hinge clicks only at those angles.
- 4 Dec 2026. A fourth Maths investigation, Which fractions stop?: he divides 1 by n on a long division apparatus that shows every remainder, and finds that the decimal stops exactly when n is made of 2s and 5s (a fraction over a power of 10), and otherwise repeats because a remainder must come back (it can only be 1 to n − 1). A trap screen (3/12 stops, because it is 1/4) fixes the rule to the simplest form; the aim screen hunts the one number from 31 to 39 that stops (32). That every fraction stops or repeats is Sec 1 (rational numbers, with dot notation); the 2s and 5s rule goes beyond the syllabus and the screen says so. The run asks for numbers above 20, so the size of n gets a fair test.
- 4 Dec 2026. A fourth Chemistry investigation, Squash the air: air sealed in a syringe with a pressure gauge, squashed from 60 cm³ to 20 cm³. Volume × pressure stays at about 5000, so the pressure is inversely proportional to the volume, and the particle model explains it (the same particles in less space hit each part of the wall more often; they do not shrink, which is the misconception the explain screen targets). The gauge overshoots after each push (the air warms) and the reading can be taken only once it settles, so keeping the temperature the same is felt, not just stated. Inverse proportion is now found in Physics and Chemistry in the lab book's Shapes across subjects. That a gas can be compressed is Lower Secondary; the exact rule goes beyond it, and the screen says so. Readings carry a small fixed error of up to 2 kPa.
- 4 Dec 2026. A fourth Biology investigation, Potato in salty water: pieces of potato weighed, soaked for 30 minutes in salt solutions from pure water to 5 g in 100 cm³, and weighed again. They gain mass in weak solutions and lose it in strong ones (osmosis), and he reads off where his own curve crosses zero (about 0.9 g, as concentrated as the cell sap), then tests that solution on the apparatus. A screen on why the change is a percentage of the starting mass uses his own figures. The results are modelled on typical class results, not measured, and the rig says so; osmosis is named in Lower Secondary (water entering root hair cells), and measuring it this way goes beyond it, which the screen says. The graph engine now draws a zero line when an axis goes below zero and writes negatives with a true minus sign. Every topic now has four investigations.

- 5 Dec 2026. Harman asked again for the SEAB syllabuses, saying the PDFs are on SEAB's site. The listing page reads fine, but every PDF link points to `isomer-user-content.by.gov.sg`, which this environment cannot reach, and the older `seab.gov.sg/files/...` paths for the 2027 codes (K310, K341, K323, K324, K325) all return 404. Not proposed again (section 2). He can allow that host in the environment's network settings, or upload the PDFs.
- 5 Dec 2026. The daily mix (section 3): spaced, interleaved retrieval across subjects from the quiz questions of finished lessons. Retrieval after a gap is the strongest study strategy the research knows (Bjork; the root contract, section 7), and interleaving subjects makes him choose the idea before using it, which is the transfer an exam rewards. It also fixes a quiet bug: days were counted in Greenwich time, so in Singapore a new day began at 8 am. They are now local.

- 5 Dec 2026. Bridges in the daily mix: nine questions, each joining two of the four topics (Number and Cells twice, Number and Light, Light and Particles twice, Particles and Cells three times, Light and Cells), opening only once both halves are learnt. The thesis is interconnection; the mix now rehearses the connections, not only the topics. Where a bridge touches content beyond Lower Secondary (how a lens forms an image, the exact definition of osmosis) the why says so.

- 5 Dec 2026. One to write: the daily mix ends, once a day, with a written exam question from a finished topic, marked by him against the marking points. Recall of facts is not the same as writing a causally complete answer, and the second is where AL1 marks are won; self marking against the points is the habit that makes the points visible. The record keeps each question's misses, so the end screen can say when one keeps slipping: the first part of the error log.

- 5 Dec 2026. The error log, as a Keep slipping panel on each Quiz tab rather than a page of its own: the repeated misses sit beside the quiz and the lesson that fixes them. A question leaves the list only when recalled on two separate days, so practising it twice in a row cannot clear it.

- 5 Dec 2026. Harman asked for version numbers as the building goes on. From v17 every build is numbered (the claude.ai preview's version, which had reached 16), the number and what changed are shown at the foot of the home page, and each update names it.

- 5 Dec 2026. Algebra (`m-alg`), the fifth topic, begun as v18 with the first three of seven lessons: letters for numbers, like terms, expanding and factorising. Scope checked line by line against the local copy of the MOE G3 Mathematics syllabus (Sec 1, N5 and N7): linear expressions, expansion and common factors, linear and simple fractional equations, and forming equations from words. Linear inequalities are Sec 2 and graphs of linear functions (N6) belong to Functions and graphs, so both are left out. The first lesson opens with a think of a number trick and ends by proving it with a letter, so algebra arrives as the tool that shows something is true for every number; the third ends with the sum of three whole numbers in a row, the same idea. Negative numbers (N1.3, not yet a lesson in Number) are met concretely, as striped tiles that cancel their opposites. New widgets in `widgets/algebra.js`; `tools/algtest.cjs` drives them with real clicks, and `walk.cjs` now also reports maths that runs past the edge of its option or panel. Harman had not yet named the next topic; Algebra follows Number in the syllabus, and the order of the rest still waits for him.
- 5 Dec 2026. Algebra completed as v19: the nth term (matchstick patterns of squares, triangles and hexagons, coloured by how they grow), solving linear equations on a pan balance (doing the same to both sides; a weight taken from one pan alone tips the beam), simple fractional equations (the syllabus's own examples, x/3 + (x − 2)/4 = 3 and 3/(x − 2) = 6, reached by trying values first), and equations from words (bar models, a rectangle, and a last screen on checking that an answer makes sense). The topic now has 12 quiz questions, 3 written questions with marking points, 4 simulations and a mind map. The number reveal in `lesson.js` now shows a true minus.
- 5 Dec 2026. v20: the first two Algebra investigations. Matchstick squares: he builds rows of squares on a new `stickrig`, plots matchsticks against squares (a straight line that misses the origin, shape `linear`), follows the line back to 1 matchstick at 0 squares, finds 3n + 1 and explains it (each new square shares a side), then runs the rule backwards: the row with exactly 61 matchsticks is found by solving 3n + 1 = 61 and built on the apparatus, and 200 matchsticks is shown to be impossible because the solution is not a whole number. Its follow up, A row of triangles, compares 2n + 1 with 3n + 1 on one graph: the same start, a different step. Three in a row: he collects sums of three whole numbers in a row on a new `consecrig`, conjectures that each sum is 3 times the middle number, sees why by moving one block (the `levelfig` figure, drawn with n so it covers every case), proves it with 3(n + 1), and meets the difference between evidence and proof. This is the inquiry the topic exists for: a pattern noticed in data, written as an expression, proved for every number, then used as an equation.

## 11. Open items

- Read the SEAB SEC examination syllabuses once Harman supplies them.
- Should the primary studio stop greeting Alexey by name now that other children will use it? The greeting is in `studio/index.html`, `studio/shared/jarvis.js` and `studio/compass/index.html`. Not decided.
- Harman's verdict on the first slice (four topics) and on the investigations is pending. He asked for building to continue meanwhile (4 Dec 2026), so the four topics were deepened, and Algebra, the next topic in the Maths syllabus, was begun (5 Dec 2026). Which topics follow waits for his order.
- Next topics for Sec 1, in each subject. Suggested order follows the school's scheme of work once Harman has it.
- The live Coach paths (say it back, Explain it, Check my map, the map's questions) have only been exercised offline in this environment. They need one pass with a real key or in the artifact preview.
