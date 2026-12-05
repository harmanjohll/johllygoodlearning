# NasLearn changelog

Every build is numbered and the number is shown in the product (Grown ups, and the foot of the home page).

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
