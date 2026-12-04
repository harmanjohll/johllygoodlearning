# Authoring a topic for the Secondary Studio

Read `secondary/CLAUDE.md` first. This file is the working spec for writing a topic: its lessons, its interactives, its quiz and its mind map. The exemplar is `topics/m-num.js` with `widgets/number.js`. Copy their grain, not their subject.

## 1. The grain

A topic is a path of short lessons. A lesson is a run of 8 to 10 screens that takes six or seven minutes. Each screen holds one idea, one thing to do and one question, with feedback at once.

Rules that make it work:

- Open a lesson with something to look at or do, never with a wall of text. Let the student notice the pattern before you name it.
- At most about 45 words of prose on a screen. If it needs more, it is two screens.
- A `say` screen (no question) is for naming what was just seen. Never put two `say` screens in a row, and use at most three in a lesson.
- At least three screens in each lesson use an interactive (a widget as the task, or a figure the question depends on).
- Order: notice, name, practise, then apply to a new case. The last two screens of a lesson ask the student to use the idea somewhere unfamiliar.
- Questions test reasoning, not recall of the sentence above. Wrong options are the real misconceptions, each plausible.
- `hint` points at what to look at. It never contains the answer. `why` gives the reason in one or two sentences and is shown after a correct answer and after a reveal, so it must read well in both cases.
- Scientific language is exact. Mirror the syllabus wording for definitions.
- Stay inside the syllabus named in the brief. If a fact is not in it, leave it out.

## 2. Copy rules (hard)

- No hyphens, en dashes or em dashes in any visible text. Rephrase: "light year" not a hyphenated form, "side by side", "x ray" is not needed at this level. Ids in code may contain hyphens.
- British spelling. No emoji. No exclamation marks. No "Great job". Praise is never the content of feedback; the reason is.
- Mathematics goes in `<span class="m">…</span>`. Use `×`, `÷`, `−` (U+2212) and `<sup>`, `<sub>`. Units have a space: `3 cm`, `25 °C`.
- A new term is wrapped once, where it is defined: `<span class="term">refraction</span>`.
- Do not lean on bold or italics.

## 3. The topic file

One file per topic: `topics/<topic id>.js`. The id must be a topic id from the catalogue (`bench/modes/map-data.js`).

```js
(function () {
  'use strict';
  window.Studio.topic({
    id: 'p-light', subject: 'physics', floor: 1,
    unit: 'Lower Sec: the ray model of light',      // one line under the topic name
    blurb: 'Two sentences on what this unit does.', // shown on the Learn tab
    coming: ['A later lesson title'],               // optional: shown greyed on the path
    lessons: [ { ...lesson } ],
    keyIdeas: [ { id, text, say, ref? } ],          // 6 to 9, in exact language
    glossary: [ { term, def } ],
    quiz: [ { ...question screen, lesson: '<lesson id>' } ],   // 8 to 10
    explain: [ { q, marks, points: ['…'], model } ],           // 2 or 3 written questions
    simulate: [ { title, intro, widget: { type, ...cfg }, prompts: ['…'] } ], // 2 or 3
    mindmap: { root, nodes: ['…'], links: [[a, b, label]], required: ['…'], model: [[a, b, label]] },
  });
})();
```

A lesson:

```js
{ id: 'reflect', title: 'The law of reflection', mins: 7,
  goal: 'One line: what he can do after this lesson.',
  ideas: ['lp-ray'],              // catalogue idea ids this lesson serves (map-floors.js)
  screens: [ ... ],
  takeaways: ['…', '…', '…'],     // three, each one sentence
  say: { prompt: 'In your own words: …', ref: 'The reference answer, two sentences.' } }
```

`keyIdeas[].text` may use `<b>` once for the term. `say` is the question that asks for it back. `ref` defaults to `text`.

`quiz` questions get one attempt each, then the answer and `why` are shown. `lesson` names the lesson to send him back to if he misses it.

`explain` questions are written answers read by the Coach. `points` are the marking points (never shown before he answers), `model` is a full mark answer.

`mindmap`: `root` is the centre node, already placed. `nodes` is the word bank he places himself. `links` are the one or two links given as a start. `required` is what the offline check looks for. `model` is the set of links a strong map has; the check uses it to ask about a pair he has not joined.

## 4. Screens

Common fields on every screen: `type`, `title` (small heading, mostly for `say`), `text` (string or array of paragraphs, light HTML), `fig` (a figure, see below), `ask` (the question), `hint`, `hint2` (shown after a second miss), `why`.

| type | fields | notes |
|---|---|---|
| `say` | none | No question. Continue only. |
| `choice` | `options`, `answer` (index), `wrong: { index: 'why that one fails' }`, `cols: true` | `cols` gives a two column grid for short options. |
| `multi` | `options`, `answers: [indices]` | Choose every one that fits. |
| `number` | `answer`, `tol`, `unit`, `negative: true` | Typed number. Fractions such as 3/4 are accepted. |
| `fill` | `template` with `{0}` `{1}` gaps, `bank`, `answers` (a string, or an array of acceptable strings, per gap), `mathy`, `reuse`, `unordered`, `keepOrder` | Gaps are filled by tapping chips. Give two or three distractors in the bank. |
| `order` | `items` in the correct order | Shown shuffled. |
| `sort` | `bins: ['A','B']`, `items: [['label', binIndex]]` | Two or three bins, four to six items. |
| `widget` | `widget: { type, ...cfg }` | The interactive is the task and marks itself. |

`fig` is either a raw SVG string or `{ type: '<widget name>', ...cfg, cap: 'caption' }`. A widget used as a figure can be live (he plays with it, then answers the question below) or frozen with `static: true`.

Raw SVG figures: set a `viewBox`, no fixed width, and colour only through tokens (`style="stroke:var(--ink2)"`, `fill:var(--subj)`), so both themes work. Text inside an SVG is at least 12 units tall in a 340 unit wide viewBox.

## 5. Interactives (widgets)

Register in `widgets/<file>.js`:

```js
S.widget('raybox', (host, cfg, ctx) => {
  // build DOM inside host
  return {
    ready()  { return true; },            // may Check be pressed yet?
    check()  { return { ok, msg }; },     // msg: a specific line for this wrong state (optional)
    retry()  { },                         // Try again pressed: clear wrong marks, keep good work
    reveal() { },                         // show the correct state. After reveal(), check() must return ok.
    lock(on) { },                         // optional. The player already blocks pointer input after Check.
    destroy(){ },                         // stop timers and animation frames
  };
});
```

`ctx`: `{ subject, quiz, changed(), submit(), figure, free }`.
- Call `ctx.changed()` whenever `ready()` may have changed.
- `ctx.figure` is true when the widget is a figure above a question. `ctx.free` is true on the Simulate tab. In both cases nothing is marked, so show the readouts and drop any task wording.
- `cfg.static` means draw it and allow no interaction.

Requirements:

- Self contained: plain DOM, SVG or canvas. No libraries, no network, no images.
- Styles go in once through `S.css('<file>', cssText)`, with a class prefix of your own. `widgets/number.js` loads first, so its small helpers are available: `.nw` (centred grid), `.nw-line` (a maths line), `.nw-note` (a status line; add `.bad` for a correction), `.nw-ctl` (a row of controls), `.nw-step` (round stepper button).
- Colour only through tokens: `--bg --bg2 --paper --ink --ink2 --ink3 --line --line2 --subj --soft --shu --ok --on`. `--subj` is the subject colour, `--on` is the text colour on a `--subj` fill, `--shu` is the one warm accent. Fonts: `--display --text --mono --math`. Canvas code must read tokens with `getComputedStyle` and repaint on `Studio.onTheme(fn)`.
- Fits a 350 px wide column with no horizontal scroll; scales up to 520 px. Use `width:100%` and a `viewBox`.
- Touch first. Targets at least 44 px. Dragging uses pointer events with `touch-action:none` on the drag surface only, and every drag has a tap or stepper alternative. Anything tappable is a `button` or has `tabindex="0"`, a role and an `aria-label`.
- Motion explains, it does not decorate. Respect `S.reducedMotion()` (show the end state). A running animation stops in `destroy()` and also when `host.isConnected` is false.
- It teaches by responding: every change he makes updates a readout or a line of text that says what just happened, in words.
- A widget that is a marked task says what to do in `ask` on the screen, not inside the widget.

Helpers on `Studio`: `el(tag, cls, html)`, `css(id, text)`, `clamp(v, lo, hi)`, `esc(s)`, `reducedMotion()`, `shuffled(list, seed)`, `onTheme(fn)`, `toast(msg)`.

## 6. Testing

A static server runs from the repo root (`python3 -m http.server 8780`). From the scratchpad:

- `node walk.cjs <topic> <lesson id> 390 1` walks a lesson on a phone viewport, tries a wrong answer on some screens, then answers correctly, and reports console errors, horizontal overflow and any hyphen or dash in visible text. `node walk.cjs <topic> quiz 390 1` does the quiz. Screenshots land in `shots/studio/`. Widgets without a pointer level solver are answered through `reveal()`, so also test your own widgets with real pointer events.
- `node pages.cjs 390 "learn=#/t/<topic>/learn" "sim=#/t/<topic>/simulate" "quiz=#/t/<topic>/quiz" "ideas=#/t/<topic>/ideas" --full` screenshots the topic tabs. Add `--dark` for the dark theme. Run at 1280 as well.

Look at the screenshots. A screen is not done until it reads well at 390 px in both themes.
