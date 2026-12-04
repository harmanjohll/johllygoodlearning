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

- Home: a greeting, the one lesson to do next, the week, the four subjects, the map.
- Subject: its topics in syllabus order. Topics with lessons come first.
- Topic: five tabs. Learn (a path of lessons), Simulate (the interactives, free to play with), Quiz (a quick quiz, then written "Explain it" questions read by the Coach), Mind Map (he builds it), Key Ideas (exact wording, each with "Say it back", and a glossary).
- The map: every topic and idea across the four subjects, and the threads between them.

### The lesson grain (the Brilliant flow)

A lesson is 8 to 10 screens and takes six or seven minutes. Each screen holds one idea, one thing to do and one question, with feedback at once: Check, then the reason. A wrong answer gets a pointed hint and another try; after two tries he may ask to be shown. A lesson ends with three takeaways and one "say it back" in his own words. `app/AUTHORING.md` is the full spec.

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
- `index.html` is the studio: one page with hash routing. Routes: `#/` home, `#/s/<subject>`, `#/t/<topic>/<tab>`, `#/l/<topic>/<lesson>`, `#/q/<topic>`, `#/map`, `#/map/<node>`.
- `app/core.js`: helpers, storage, the AI adapter, the Coach voice, the mic, settings. The global is `Studio`.
- `app/lesson.js`: the lesson player, the built in question types, `Studio.topic()`, `Studio.widget()`, progress, "say it back".
- `app/shell.js`: the router and the pages (home, subject, topic and its tabs, lesson, quiz).
- `app/mindmap.js`: the per topic mind map builder. `app/map.js` and `app/map.css`: the big map.
- `app/topics/<topic id>.js`: one file per topic (lessons, key ideas, glossary, quiz, explain questions, simulations, mind map seed).
- `app/widgets/*.js`: the interactives. `number.js` (maths), `light.js` (physics), `particles.js` (chemistry), `cells.js` (biology).
- The catalogue of all topics, ideas, cross subject threads and everyday observations is still `bench/modes/map-data.js` plus `bench/modes/map-floors.js`. They set `Bench.MAP`; `core.js` aliases `Bench` to `Studio` so they load unchanged.
- Storage: one localStorage key, `jgl.sec`, with namespaces `me`, `lessons`, `effort`, `quiz`, `ideas`, `explain`, `mindmap`, `map`.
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

No framework. Before a change is called done: walk every lesson and quiz it touches at 390px (wrong answers as well as right), look at the topic tabs at 390px and 1280px in both themes, and check for console errors, horizontal scroll and any hyphen or dash in visible text. `app/AUTHORING.md` section 6 describes the walk.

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

## 11. Open items

- Read the SEAB SEC examination syllabuses once Harman supplies them.
- Should the primary studio stop greeting Alexey by name now that other children will use it? The greeting is in `studio/index.html`, `studio/shared/jarvis.js` and `studio/compass/index.html`. Not decided.
- Harman's verdict on the first slice (four topics) is pending. Build no further topics until he has tested it.
- Next topics for Sec 1, in each subject. Suggested order follows the school's scheme of work once Harman has it.
- Spaced review of finished lessons, a daily mix across subjects, and an error log are proposed but not built.
- The live Coach paths (say it back, Explain it, Check my map, the map's questions) have only been exercised offline in this environment. They need one pass with a real key or in the artifact preview.
