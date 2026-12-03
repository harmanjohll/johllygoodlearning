# CLAUDE.md
# Secondary Studio: build contract

This folder is the Secondary Studio. It is separate from the primary Science Studio (`/studio/`, `/lab/`), which stays for other children and is governed by the root CLAUDE.md. Nothing here changes the primary studios.

Owner: Harman Johll. Learner: Alexey, starting Secondary One in January 2027.
Read this file before every session in this folder. Record every decision that changes behaviour in section 9, with a date.

---

## 1. Purpose

A calm, serious studio for Secondary Mathematics, Physics, Chemistry and Biology. It goes from the Lower Secondary ground floor up to the SEC (formerly O Level) G3 standard, with Additional Mathematics above that. Alexey climbs as high as he likes, as fast as he earns it.

The thesis: at Secondary level, the gap is no longer vocabulary. It is moving fluently between representations (what you see, the particles, the symbols; a table, a graph, the algebra) and reasoning causally on unfamiliar problems.

## 2. Scope and sources

- Exam standard: SEC G3 (Secondary Education Certificate, which replaces O Level from 2027). Not IP, and not NUS High.
- Sources of truth, in order:
  1. MOE teaching syllabuses: G2/G3 Lower Secondary Science (2021), G3 Mathematics (Sec 1 to 4), G3 Additional Mathematics, and the Sec 3/4 Physics, Chemistry and Biology syllabuses (from 2023).
  2. The SEAB SEC examination syllabuses (codes K310 and up, for 2027). These are not yet read. The PDFs sit on `isomer-user-content.by.gov.sg`, which this environment does not allow; Harman declined that change on 3 December 2026. Do not ask again. If Harman supplies the PDFs, read them and correct the content.
- Never invent syllabus content. If unsure, leave it out and flag it.

## 3. The building: floors and the climb

Every topic is a building with floors.

| Subject | Floor 1 (open) | Floor 2 | Floor 3 |
|---|---|---|---|
| Mathematics | Sec 1 and 2 | Sec 3 and 4 | Additional Mathematics |
| Physics, Chemistry, Biology | Lower Sec Science | Sec 3 and 4 pure science | none |

Rules:
- The ground floor of every topic is open from the start.
- Each floor above opens after a short recall check (the climb) on up to three ideas from the floor below. A topic with no ideas of its own on that floor draws them from the topics it `needs`; these are deliberate cross subject unlocks, for example Kinematics opening from Rate and speed in Maths.
- To pass: none missed, and at least two of three secure. The Coach marks the check when an AI is available. Offline, he marks himself against the reference.
- Opened floors stay open. There are no timers, no streak conditions and no relocking. Forgetting is handled by spaced review, not by taking floors away.
- Rooms (learning modes) live on a floor of a topic and open with it.
- Settings has a parent view that opens every floor, for testing, and a button to lock the floors again.

## 4. Design

- Japandi: simplicity in layout, sophistication in content and interaction, and intuitive controls.
- Washi ground, sumi ink, natural dye subject colours: maths nasu `#6B4F66`, physics ai `#3D5A73`, chemistry kaki `#A65733`, biology matcha `#62723C`. Shu `#B5412D` is kept for moments that matter.
- Fonts: Shippori Mincho (display), Inter Tight (text), IBM Plex Mono (figures), STIX Two Text (maths).
- Light and dark themes, reduced motion respected, no horizontal scroll at 390px, keyboard reachable.

## 5. Architecture

- Static HTML, CSS and JS. No build step and no framework. Served by GitHub Pages from `main`.
- The prototype is at `bench/`: a single page with hash routing. `core.js` holds the router, storage, AI adapter, Coach voice, mic and verdicts. `hub.js` holds the mode metadata and the hub. `climb.js` is the floor engine and the check dialog. `modes/*` holds the rooms and the map: `modes/focus.js` is the map (one thing in the centre, its neighbours labelled round it; studio, subject, syllabus section, topic, the ideas on each floor, then the threads into other subjects and the everyday observations), and `modes/map.js` is the whole radial sheet, kept at `#sheet` for large screens. The map data is `modes/map-data.js` (topics, ideas, bridges, phenomena) plus `modes/map-floors.js` (floors, the ground floor ideas and `needs`).
- Storage: one localStorage key, `jgl.sec.bench`, namespaced per mode. The climb uses the namespace `climb`.
- AI, in this order:
  1. Claude through `claude.use('sample')` when the page runs as a claude.ai artifact.
  2. Gemini with the shared key `jgl.geminiKey` (the same key as the primary studio).
  3. A scripted offline fallback.
  The whole studio must work without AI.

## 6. Coach voice

The same principles as the root contract, section 12, pitched at a G3 student: two to four sentences, one question, causal first, mirror vague words, scaffold rather than solve, never reveal the model answer unasked, no feelings, no emoji, no hyphens or dashes, British spelling. Run every AI reply through `Bench.undash`.

## 7. Writing rules (hard)

No hyphens, no en dashes and no em dashes in any visible text, Coach output included. Avoid AI tells. Do not lean on bold or italics. Write "Beattyian" with a capital. Ids in code may contain hyphens.

## 8. Ethics

No dark patterns: no fake urgency, no guilt, no variable rewards. No surveillance: anything for a parent is opt in, and Alexey sees it first. No server: everything stays in the browser. AI feedback is coaching, never an examiner's mark. Distress path: respond once, kindly, suggest a trusted adult, and offer to pause.

## 9. Decisions log

- 3 Dec 2026. Secondary gets its own folder and its own contract (this file).
- 3 Dec 2026. Follow the SEC (formerly O Level) G3 syllabuses, not IP.
- 3 Dec 2026. One ladder per subject, with floors he unlocks (section 3). The same applies to Maths: Sec 1 and 2, then Sec 3 and 4, then Additional Mathematics.
- 3 Dec 2026. Harman agreed with the first proposal: build the whole building, using the Sec 3/4 topic graph as the design and giving every topic a Lower Sec ground floor, so the studio is useful from Sec 1.
- 3 Dec 2026. The test bench has four rooms (Predict, Link, Fade, Coach) and the map. Verdicts on the rooms are still to come.
- 3 Dec 2026. Harman found the radial map hard to read on a phone. The map is now a focus map: one thing in the centre, every neighbour labelled, tap to move it to the centre, about 15 labels at most. Sections follow Table 2.1 of each MOE science syllabus and the Mathematics strands. The radial sheet stays as a secondary view.

## 10. Open items

- Read the SEAB SEC examination syllabuses once Harman supplies them.
- Should the primary studio stop greeting Alexey by name now that other children will use it? The greeting is in `studio/index.html`, `studio/shared/jarvis.js` and `studio/compass/index.html`. Not decided.
- Spaced review of opened floors, the daily mix and the error log are proposed but not built.
