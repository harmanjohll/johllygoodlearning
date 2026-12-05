# Authoring a topic for NasLearn

Read `naslearn/CLAUDE.md` first. This file is the working spec for writing a topic. The exemplars are `topics/m-1000.js` and `topics/m-addsub.js` (Maths, with `widgets/maths.js`), and `topics/e-sent.js` and `topics/e-words.js` (English, with `widgets/english.js`). Copy their grain, not their content.

## 1. The grain

A topic is a path of short lessons. A lesson is 8 or 9 screens and takes about five minutes. Each screen holds one idea, one thing to do and one question, with feedback at once.

- Open with something to look at or do, never with text alone. Let her notice before you name.
- At most about 25 words of prose on a screen, in short sentences a seven year old can read. Every screen is read aloud, so write it to be heard too.
- A `say` screen (no question) names what was just seen. Never two in a row, at most two in a lesson.
- At least four screens in each lesson use an interactive or a picture the question depends on.
- Order: notice, name, practise, then use it somewhere new. The last two screens are a new case.
- Wrong options are real P2 mistakes (36 for 306, "because" for "so", a missing capital on a name). Each `wrong` message says what that choice shows, kindly, without giving the answer.
- `hint` points at what to look at. It never contains the answer. `why` gives the reason in one or two sentences; it is shown after a right answer and after Show me, so it must read well in both.
- Use the Singapore school words: hundreds, tens and ones; bar model; regroup; naming word and doing word.
- Stay inside the P2 syllabus. If a fact is not in it, leave it out.

## 2. Copy rules (hard)

- No hyphens, en dashes or em dashes in any visible text. Number words only where the standard spelling has none (three hundred and six, four hundred and seventy); otherwise use digits. Write "3 digit number", not a hyphenated form. Ids in code may contain hyphens.
- British spelling. No emoji. No exclamation marks in feedback. No "Great job". The reason is the feedback.
- Use `−` (U+2212) for minus, `×` and `÷`. Use curly quotes in sentences: “ ” and ’.
- A new word is wrapped once, where it is first named: `<span class="term">hundred</span>`.
- Do not lean on bold or italics.

## 3. The topic file

One file per topic: `topics/<topic id>.js`, loaded by a script tag in `index.html` before `shell.js`. The id must be in the catalogue (`SECTIONS` in `shell.js`).

```js
(function () {
  'use strict';
  window.Studio.topic({
    id: 'm-1000', subject: 'maths', title: 'Numbers to 1000',
    unit: 'Whole numbers',                       // one line, shown on the subject page
    blurb: 'Two short sentences on what this topic does.',
    badge: { name: 'Number builder', glyph: 'blocks' },   // earned by finishing every lesson
    lessons: [ { ...lesson } ],                  // usually four
    keyIdeas: [ { id, text, say, ref?, fig? } ], // 5 to 7 big ideas
    glossary: [ { term, def } ],                 // words to know
    quiz: [ { ...question screen, lesson: '<lesson id>' } ],    // 8
    explain: [ { q, points: ['…'], model } ],    // 2 "Tell me why" questions
    simulate: [ ... ],                           // 2 or 3 entries for the Play tab
  });
})();
```

Badge glyphs are drawn in `play.js` (`G.glyph`): step, three, week, fix, say, star, stars, quiz, mix, blocks, sentence, plus, words, hill. Add a new one there if a topic needs it.

A lesson:

```js
{ id: 'hto', title: 'Hundreds, tens and ones', mins: 5,
  goal: 'One line: what she can do after this lesson.',
  screens: [ ... ],
  takeaways: ['…', '…', '…'],           // three, each one short sentence
  say: { prompt: 'In your own words: …', ref: 'The answer to compare with.' } }
```

In a practice set, give every screen an `ask` unless the widget explains itself (sentence tiles, a column sum). A `simulate` entry is either a free interactive, `{ title, intro, widget: { type, ...cfg }, prompts: ['…'] }`, or a short practice set, `{ title, intro, screens: [ ... ] }`, run one screen at a time with Check and Next, unmarked and without stars.

`quiz` questions get one try each; `lesson` says where to go back if she misses it. `explain` answers are read by the Coach; `points` are never shown before she answers; `model` is a full answer.

## 4. Screens

Common fields: `type`, `title`, `text` (string or array), `fig` (a picture), `ask`, `hint`, `hint2`, `why`, `wrong: { index: 'message' }`.

| type | fields | notes |
|---|---|---|
| `say` | none | Continue only. |
| `choice` | `options`, `answer`, `cols: true`, `big: true` | `cols` for short options in two columns. |
| `multi` | `options`, `answers` | Choose every one that fits. |
| `number` | `answer`, `unit` | Typed on the on screen keypad. |
| `fill` | `template` with `{0}`, `bank`, `answers`, `reuse`, `unordered` | Tap a word chip into the gap. |
| `order` | `items` in the right order | Shown shuffled. |
| `sort` | `bins`, `items: [['word', bin]]` | Two bins, four to six items. |
| `write` | `starter`, `example`, `min`, `short`, `need`, `caps`, `capsMsg`, `end` | A sentence of her own, typed or spoken. Checked offline: enough words, a capital at the start, "I" as a capital, a name with a capital (`caps`), required words (`need`), the end mark (`end`, default full stop). `example` is shown on Show me. |
| `widget` | `widget: { type, ...cfg }` | The interactive is the task and marks itself. |

`fig` is `{ type: '<widget>', ...cfg, static: true }` or a raw SVG string. Use `static: true` for a picture that cannot be changed.

## 5. Interactives (widgets)

Maths (`widgets/maths.js`):

- `blocks`: hundreds, tens and ones. `target`, `start {h,t,o}`, `cols`, `max`, `trade` (true, 'up', 'down'), `exact`, `hideNum`, `hideSum`.
- `pv`: a place value chart. `n` or `rows`, `hl`, `values`, `hideDigits`.
- `numline`: a number line. `from`, `to`, `step`, `major`, `hideLabels`, `target`, `start`, `tol`, `hops`, `back`, `jumps`, `marks`.
- `addcol`: a column sum on a keypad, ones first, with carrying and regrouping. `a`, `b`, `op`.
- `bar`: a bar model. `kind: 'part'` with `parts`, `total`, `unknown`; or `kind: 'compare'` with `bars`, `diff`.

English (`widgets/english.js`):

- `build`: word tiles into a sentence. `words` (end mark included), `extra`, `alts`, `wrong`.
- `mark`: tap the words of one kind. `text`, `answers`, `what`, `whats`, `notes`.
- `fix`: tap words to give them capitals, choose the end mark. `text`, `caps`, `end`, `why`.
- `pic`: small drawn scenes (dog, cake, rain, cat, kite, ball, shop, swim, park). `scene`, `alt`.

A new widget follows the Secondary Studio contract (`secondary/app/AUTHORING.md`, section 5): it returns `ready`, `check` (returning `{ ok, msg }`), `retry`, `reveal` (after which `check` is ok), `lock`, `destroy`; it calls `ctx.changed()` when `ready` may have changed; colours only through tokens; fits 350 px; touch targets at least 46 px; every change updates a line of words that says what happened. For a seven year old, prefer tapping to dragging, and give every action a sound and a visible response.

## 6. Testing

From the repo root, with `python3 -m http.server 8790` running:

- `node naslearn/tools/walk.cjs <topic> <lesson id|quiz|all> 390` walks lessons; add `--shots` for screenshots and `--dark` for the dark theme. Widgets are answered through `reveal()`, so also try your own widgets by hand.
- `node naslearn/tools/pages.cjs 390 learn=#/t/<topic>/learn play=#/t/<topic>/play quiz=#/t/<topic>/quiz remember=#/t/<topic>/remember` screenshots the tabs. Run at 1280 and with `--dark` as well.

Screenshots go to `$SHOTS` if set, otherwise to a `naslearn-shots` folder in the system temp directory.
