# NasLearn changelog

Every build is numbered and the number is shown in the product (Grown ups, and the foot of the home page).

## v0.2 (5 Dec 2026)

Two more topics, one in each subject.

- Maths, Adding and subtracting: Adding in columns; Adding with regrouping; Taking away with regrouping (including across a zero, as in 600 − 245); Story sums with bar models (part and whole, comparing, a two step sum, and the “more than” trap). Quiz of 8, two Tell me why questions, three Play items (column sums practice, swap and see, hop to add and take away), six big ideas.
- English, Naming and doing words: Naming words (and special names); One or more (s, es, ies, special plurals); Doing words (and one dog barks, two dogs bark); Yesterday: the past (ed, and went, ate, saw). Quiz of 8, two Tell me why questions, two Play practice sets (Word hunt, Plurals and the past), six big ideas.
- Fixed: in a column take away, regrouping now gives the 10 to the column on the right (52 − 17 shows the ones as 12). Before, the wrong column changed, and 600 − 245 showed −1.
- Bar model labels no longer clipped; punctuation sits close to the last word in tap the word; a new park scene.
- Tests: every lesson and quiz in all four topics walked at 390 px and at 1280 px in the dark theme, no problems and no console errors. Column sums also driven with real taps.

## v0.1 (5 Dec 2026)

The first build: the studio, the game, and one topic in each subject.

- Studio: home, subject, topic (Learn, Play, Quiz, Remember), lessons, quizzes, Stars and badges. Hash routing, one storage key (`jgl.naslearn`), light and dark themes.
- Lesson player in the Brilliant style: one idea and one action per screen, Check, a hint and another try, Show me after two tries. Every screen can be read aloud. A number keypad for answers. Written sentences are checked offline for a capital, the end mark, "I" and names.
- The game: three stars per lesson (finish, fix it yourself, say it back), quiz stars kept at best, levels from Seed upwards, twelve badges, days in a row that forgive one missed day, a daily goal set by a grown up, celebration cards that wait until a lesson ends.
- Maths, Numbers to 1000: Hundreds, tens and ones; What a digit is worth; Greater or smaller; Counting on and back. Quiz of 8, two Tell me why questions, three Play interactives (build a number, hop along the line, find a number), six big ideas.
- English, Sentences: What makes a sentence; Asking sentences; Capital letters for names; Joining ideas. Quiz of 8, two Tell me why questions, two Play practice sets (Sentence maker, Fix it), six big ideas.
- Interactives: hundreds, tens and ones blocks with swapping; place value chart; number line with hops and arcs; column sums with carrying and regrouping; bar models; sentence tiles; tap the word; fix the capitals; eight drawn scenes.
- Coach: Claude in the artifact preview, else Gemini with the shared key, else an offline check against a model answer.
- Tests: `tools/walk.cjs` and `tools/pages.cjs`. Every lesson and quiz walked at 390 px and at 1280 px in the dark theme with no problems and no console errors.
