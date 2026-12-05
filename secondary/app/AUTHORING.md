# Authoring a topic for the Secondary Studio

Read `secondary/CLAUDE.md` first. This file is the working spec for writing a topic: its lessons, its interactives, its investigations, its quiz and its mind map. The exemplar is `topics/m-num.js` with `widgets/number.js`. Copy their grain, not their subject.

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
- In algebra, letters are italic. `m-alg.js` writes its maths through `M(s)`, which uses `Studio.alg.it` to italicise every lower case letter outside a tag, so keep words and units outside it: `${M('(6x + 3)')} cm`, never `M('(6x + 3) cm')`. A `.m` span does not wrap, so split a long chain of working into several spans at its equals signs (`walk.cjs` reports maths that runs past its box); widgets use `Studio.alg.chain`, which does this.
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
    investigations: [ { ...investigation } ],                 // 2 or more, section 6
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

`quiz` questions get one attempt each, then the answer and `why` are shown. `lesson` names the lesson to send him back to if he misses it. Every quiz question is also a card in the daily mix (`app/review.js`) once its lesson is done, so each must stand on its own, away from the topic: no "as in the last question", and a `text` that sets the scene. It is keyed by its topic, lesson and wording, so rewording a question starts its schedule again; adding or reordering questions does not.

Bridges (`app/bridges.js`, `Studio.BRIDGES`) are quiz questions that join two subjects: `{ id, name, subjects: [a, b], needs: ['<topic>/<lesson>', '<topic>/inv:<investigation>'], ...question screen }`. A bridge joins the daily mix the day after the last thing it needs is done, and a missed bridge links back to every one of them. Its why names both halves. Add one whenever a new topic meets an old one across subjects.

`explain` questions are written answers read by the Coach. Once a topic's lessons are all done, each also comes up in the daily mix as "one to write", where he ticks the `points` his answer makes, so write each point as one checkable claim, in the words a mark scheme would use. `points` are the marking points (never shown before he answers), `model` is a full mark answer.

`mindmap`: `root` is the centre node, already placed. `nodes` is the word bank he places himself. `links` are the one or two links given as a start. `required` is what the offline check looks for. `model` is the set of links a strong map has; the check uses it to ask about a pair he has not joined.

## 4. Screens

Common fields on every screen: `type`, `title` (small heading, mostly for `say`), `text` (string or array of paragraphs, light HTML), `fig` (a figure, see below), `ask` (the question), `hint`, `hint2` (shown after a second miss), `why`.

| type | fields | notes |
|---|---|---|
| `say` | none | No question. Continue only. |
| `choice` | `options`, `answer` (index), `wrong: { index: 'why that one fails' }`, `cols: true` | `cols` gives a two column grid for short options. |
| `multi` | `options`, `answers: [indices]` | Choose every one that fits. |
| `number` | `answer`, `tol`, `unit`, `negative: true` | Typed number. Fractions such as 3/4 are accepted. `answer` and `tol` may be functions of the lab state, so a question can be answered from his own readings or his own line. |
| `fill` | `template` with `{0}` `{1}` gaps, `bank`, `answers` (a string, or an array of acceptable strings, per gap), `mathy`, `reuse`, `unordered`, `keepOrder` | Gaps are filled by tapping chips. Give two or three distractors in the bank. |
| `order` | `items` in the correct order | Shown shuffled. |
| `sort` | `bins: ['A','B']`, `items: [['label', binIndex]]` | Two or three bins, four to six items. When the bin names together run past 22 characters, the choices stack under each item on a phone. |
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

The algebra widgets (`widgets/algebra.js`) take: `tiles` `{ expr: '2x+3+x−1', grouped, noGroup }`, or as a task `{ build: true, start, target, letters: ['x', 'y'] }` (he adds and takes back tiles until they make the target); `balance` `{ L: [a, b], R: [c, d], x }` for ax + b = cx + d with whole number counts, solved when x stands alone and the pans balance; `areagrid` `{ a, k, b, vary: ['a', 'k', 'b'], hide }` for a(kx + b) as rows of tiles; `sticks` `{ kind: 'squares' | 'triangles' | 'hexagons', n, max, grow, growToggle, hideCount, table }`; `subst` `{ vars: { n: [lo, hi, start] }, show: { n: (v) => label }, rows: (v) => [[label, value]] }` or `lines: (v) => [html]`.

The graph widgets (`widgets/graphs.js`) take: `plane` `{ x: [lo, hi], y: [lo, hi], sq, gx, gy, lx, ly, points: [{ x, y, name, guide }], lines: [{ a, b, label, cls }], guide, table: { xl, x, yl, y } }` as a figure (−5 to 5 on both axes by default; `sq: false` lets the y axis take its own scale, for values such as 0 to 16; a line with a `label` goes in a key under the grid; `cls: 'gp-ln2'` draws a second line in shu); as a task add `plot: [[x, y], ...]`, and he taps where grid lines cross to place points, tapping again to take one away, or uses the arrow keys and Enter; `join: true` draws the line through the points once they are right; `explore: true` (and on the Simulate tab) gives one point to move, read back in words. `linefn` `{ a, b, vary: ['a', 'b'], aStep, bStep, aRange, bRange, x, y, table: [x values], lines }` draws y = ax + b with a stepper for each varied letter and a table of values that follows; as a task add `target: { a, b }` (match the dashed line) or `through: [[x, y], [x, y]]` (pass through both points). `gradtri` `{ a, b }` or `{ two: [[x1, y1], [x2, y2]] }`, with `x0`, `run`, `vary: ['x0', 'run']`, `runMax` (4), `static`, `hide: true` (no labels and no gradient: he reads them from the grid) or `hide: 'value'` (the division without its answer), and `note`, draws a line with a right angled triangle under it, labelled across and up (or down), and the gradient as vertical change ÷ horizontal change; it is a figure, never a task. A plane line may have `name: 'Plan A'` (plain words) in place of `label` (an equation) for the key, and `cls: 'gp-pt2'` draws a point in shu. `Studio.graphs.num` writes a number with a true minus sign, and `eqText(a, b)` writes y = ax + b the way algebra does (y = x, y = −x + 3, y = 4).

The measurement widgets (`widgets/measure.js`) take: `ruler` `{ from, to, obj: 'pencil' | 'leaf' | 'key' | 'bar' | 'screw', slide, start, read, broken, align, static }`, an object from `from` to `to` cm (at most 8.8) along a ruler that slides in steps of 1 mm or 1 cm (dragging, the arrow keys or the steppers); readouts give both ends unless `read: false` or `static`; `broken: true` loses the first centimetre; as a task, `align: true` asks for zero under the start. `cylinder` `{ level, div (2), major (10), view: [lo, hi], span, eye: 'above' | 'below' | 'level' | offset, eyeCtl, read, goal: 'level', drop: { vol, name }, inside, static }` is a close up of the scale with the meniscus; with `eye`, the reading is where the line from the eye to the bottom of the meniscus crosses the scale on the near wall, so parallax is computed; `eyeCtl` lets him move the eye (a grip or the steppers), and `goal: 'level'` is the task of reading at eye level; `drop` lowers a solid in and out, marking the level before, and `inside: true` draws it already in. `ebalance` `{ items: [{ id, name, m, needs }], zero, on, goal: { val, on: [ids], of: [ids] } }` is an electronic balance with a Zero button; an item with `needs` is poured into another (water into a beaker); `zero` is a zero error; the task is solved when exactly the `on` items are on the pan and the display reads `val`, and a wrong reading names what it includes. `readings` `{ truth, unit, dp, sets: [{ name, vals }], range, step, static }` puts repeated readings on number lines against the true value, one more each time he presses Measure again. `eureka` `{ vol, name, div (1), major (5), view, inside, static }` is a displacement can with a measuring cylinder under its spout, and a close up of that cylinder's scale. `densblocks` `{ mats: ['wood', 'aluminium', 'iron', 'gold'], mat, n, max (8), ratio, goal: { mass }, static }` stacks 1 cm³ cubes of one material on a balance and reads volume, mass and (unless `ratio: false`) mass ÷ volume; as a task, `goal.mass` is a mass to make exactly. `floattank` `{ things, liquids, liquid, start, show, goal: { thing, floats }, static }` drops an object into a tank of liquid: things are `block`, `brick`, `candle`, `eraser`, `cork`, `marble`, `ball`, `egg`, `bead`, `ice` and `nut`, each with a mass and a volume on its button, and liquids are `water`, `salt` (1.2 g/cm³), `oil` (0.92), `alcohol` (0.79) and `honey` (1.4); a floating object rests with the fraction ρ object ÷ ρ liquid under the surface, and the readout gives both densities after the drop unless `show: false`; as a task, he must make `goal.thing` float (or sink). Avoid pairing ice with oil: their densities are equal. The mixtures widgets (`widgets/mixtures.js`) take: `pbox` `{ boxes: [{ label, parts }], kinds, parts, max (12), seed, note, static, goal: { kind: 'element' | 'compound' | 'mixture', of: ['element', 'compound'], min } }`; particle kinds are `a`, `b`, `c` (single particles of three elements), `a2`, `b2`, `c2` (two joined particles of one element), `ab`, `ac`, `bc`, `ab2` and `cb2` (compounds); `parts` is `{ kind: count }`; with `boxes` it is a figure of up to four labelled boxes whose aria text never names the answer; otherwise one box, with a palette of `kinds` to add and take away, and as a task he builds a box of the `goal` kind (a mixture of an element and a compound is `of: ['element', 'compound']`). `ptable` `{ pick, mark, note, static }` is the Periodic Table, periods 1 to 4, with the staircase line; `pick` lists the chips (symbols with a fact; `false` for none) and `mark` rings elements. `ironsulfur` `{ start: 'apart' | 'mixed' | 'separated' | 'compound', magnet, actions: ['stir', 'mag', 'heat', 'reset'], goal: 'compound' | 'separate', static }`: heating works only once the two are mixed and the magnet is away. `dissolve` `{ forms: ['cube', 'granules', 'powder'], form, temps: [20, 40, 60, 80], temp, stir, done, goal: { under }, static }` times a 4 g lump of sugar dissolving; the task is a run faster than `under` seconds. `saturate` `{ solutes: ['salt', 'kno3'], solute, temps, temp, added, goal: { most, solute, temp }, static }` adds solute to 100 g of water; the task is to make it saturated with at most `most` g left at the bottom. `sepbench` `{ mix: ['iron', 'sand', 'salt'], goal: true | { get: ['salt'] }, static }` is a beaker of the mixture with a magnet, water, a filter funnel over a flask and an evaporating dish; every action works in any order and a refused or unwise one says why; the task is to get back pure each substance in `get` (all of `mix` by default). `chroma` `{ samples: [[label, ['yellow', 'pink', 'red', 'blue']]], setup, line: 'pencil' | 'ink', level: 'below' | 'above', done, goal: true, static }` is paper chromatography of up to five samples; `setup` shows the start line and solvent level choices, and the task is a clean run (pencil, solvent below the line). `distil` `{ cool, done, goal: { collect }, static }` distils 100 cm³ of salty water, stopping with 30 cm³ left; with `cool: false` only a tenth of the steam condenses; `done` is a volume already collected. `column` `{ liquids, things, poured, dropped, goal: { thing }, static }` pours liquids that do not mix into one cylinder, where they settle densest at the bottom whatever the order; an object sinks through every layer less dense than itself and rests across the boundary in proportion to the densities; as a task, `goal.thing` must rest between two liquids. All are figures except where a task is named. Widget and rig names share one registry each, so a new name must not match one in another file (the maths pan balance is `balance` and the number dots are `dots`); a clash logs an error, which every test reports.

The atom widgets (`widgets/atoms.js`) take: `zoom` `{ start, static }`, eight steps of ten times from a grain of sand (1 mm) through a hair, a red blood cell, a bacterium, a virus, a protein and a sugar molecule to an atom (0.000 000 1 mm), each beside a scale bar, with the next thing shown tiny in a dashed ring; as a task `goal: { to: k }`. `atombuild` `{ p, n, e, static }` (protons 1 to 20, neutrons 0 to 24, electrons 0 to 20): the element is named from the protons, the readout gives the overall charge and the percentage of the mass in the nucleus (proton and neutron 1 unit, electron 1/1840); electrons circle the nucleus but are not put in shells, which belong to Upper Secondary; as a task `goal: { el: 'C' or 6, neutral: true }`. `molkit` `{ atoms: ['C', 'H', 'O', 'N'], start, show: 'H2O' }`: any set of carbon, hydrogen, oxygen and nitrogen atoms that matches one of H2, O2, N2, O3, CO, CO2, H2O, NH3, CH4, H2O2 or C2H6 is drawn space filling, touching, with its formula and name; any other set lies as separate atoms. `show` makes a figure with no controls, readout or note; as a task `goal: { formula: 'CO2' }`. `Studio.elements`, `Studio.molecules` hold the data.

The forces widgets (`widgets/forces.js`) take: `puck` `{ v: [vx, vy], surface: 'ice' | 'mat', surfaces, static }`, a puck seen from above with the camera following it and a trail behind; four push buttons each change its velocity by 1 square a second in one direction; on the mat, friction slows it to rest, and with reduced motion it settles at once and says how far it slid; `surfaces: true` (and the Simulate tab) shows the surface chips; as a task `goal: { stop: true }` or `goal: { dir: 'up' | 'down' | 'left' | 'right' }`. `nmeter` `{ items, item, max (10), zero, adjust, pick, read, zoom, static }` is a spring newton meter; items are `apple` (1.2 N), `ball` (4.3), `shoe` (3.4), `book` (6.8), `m100`, `m200` and `m500` (1, 2 and 5 N); `item: null` hangs nothing; `zero` is a zero error, `adjust: true` gives a zero screw, `zoom: true` adds a close up with 0.1 N marks, and `read: false` hides the readout so he reads the scale; as a task `goal: { zero: true }`. `worlds` `{ world, worlds: ['earth', 'moon', 'mars', 'jupiter'], mass, maxMass (6), fixMass, static }` weighs one bag on a newton meter and on a beam balance, so the mass stays and the weight changes (10, 1.6, 3.7 and 25 N per kg); as a task `goal: { world, weight }` or `goal: { mass }`. `door` `{ at (40), F (20), vary: ['at', 'F'], open, static }` is a door seen from above; it opens when the push in newtons times its distance from the hinge in cm reaches 1400 (an Upper Secondary rule, used only to decide what happens); as a task `goal: { open: true, maxF }` or `goal: { open: true, at }`. `Studio.WORLDS` and `Studio.DOOR_NEED` hold the data.

The pressure widgets (`widgets/pressure.js`, which loads after `forces.js` and uses the helpers it shares as `Studio.fc`) take: `pressblock` `{ face: 'flat' | 'side' | 'end', faces, masses, maxMasses (4), fixMasses, show, static }`, a 20 N brick, 20 cm × 10 cm × 5 cm, on soft foam, with slotted masses of 10 N on top; the readout gives the force, the area touching the foam and, unless `show: false`, the pressure in N/cm² and the dent; the dimensions are tagged on the drawing so he can work out the area; as a task `goal: { maxP: true }`, `goal: { minP: true }` (the deepest or shallowest dent the allowed controls can make) or `goal: { p: 0.6 }`. `straw` `{ lid: 'open' | 'sealed', lids, suck (0 to 3), static }` is a drink and a straw: sucking lowers the pressure in the straw, and the drink rises halfway, then to the mouth, from an open glass, but only a little from a full bottle with an airtight lid; `lids: true` (and the Simulate tab) gives the choice of glass or bottle; as a task `goal: { drink: true }`. `tank` `{ level (50), open: ['A', 'B', 'C'], vary: ['holes', 'level'], static }` is a tank of water on a stand with holes 30, 45 and 60 cm below its top, kept full by a tap; each open hole's jet lands where the rule speed = √(2gh) puts it, read off a floor ruler; as a task `goal: { reach: { hole: 'A', cm: 80 } }`. `Studio.TANK` holds its numbers.

The energy widget (`widgets/energy.js`, which loads after `forces.js` and `pressure.js`) takes: `track` `{ height (1.2, from 0.4 to 1.2 m), rough, tracks, at: 'bottom' | 'far', static }`, a 0.5 kg ball held on a curved track and let go, so it starts with 5 J for each metre of height (6 J from 1.2 m). Bars in joules show its gravitational potential energy, kinetic energy, the heat made so far and the total, which never changes. On a smooth track it swings back to its starting height, marked by a dashed line, again and again; on a rough track (friction 0.2) each swing converts some energy into heat until it rests near the bottom. `tracks: true` (and the Simulate tab) gives the choice of smooth or rough. With motion it runs continuously with Let go and Pause; with reduced motion the button steps to the next turning point. `static` with `at: 'bottom'` or `'far'` draws one moment, with no controls.

Helpers on `Studio`: `el(tag, cls, html)`, `css(id, text)`, `clamp(v, lo, hi)`, `esc(s)`, `reducedMotion()`, `shuffled(list, seed)`, `onTheme(fn)`, `toast(msg)`.

## 6. Investigations

An investigation is a lesson in the shape of a real enquiry: wonder, plan a fair test, predict, take readings on an apparatus, plot them, find the pattern, explain it (Claim, Evidence, Reasoning), use it somewhere new, then ask the next question. It runs in the lesson player at `#/i/<topic>/<id>` and is listed under Investigate on the topic's Simulate tab. `app/inquiry.js` is the engine; the apparatus (rigs) live in `widgets/rigs.js`. Exemplars: `p-light.js` (shadow, turn) for a graph, `b-cell.js` (cellsize) for a table only.

Every investigation with a graph names its `shape`, one of the five in `SHAPES` in `inquiry.js`: `direct` (a straight line through the origin, y = kx), `linear` (a straight line that misses the origin), `inverse` (xy = k), `exponential` (each step multiplies) and `curve` (no rule he knows yet: describe it in words). The lab book groups his finished graphs by shape under "Shapes across subjects", beside the ones he has not done yet, so the same mathematics is seen in several subjects. Name the true shape of the model, not what the graph looks like over a short range.

Every screen shares one lab state (`ctx.lab`), so the readings he takes on the run screen are the ones he plots, judges and writes about. Any screen field may be a function of `lab`, so a question can quote his own readings.

```js
investigations: [
  { id: 'turn', title: 'Turn the mirror', mins: 12,
    question: 'The question the enquiry answers.',          // shown at the start and the end
    finding: 'What the readings show, in two sentences.',     // shown at the end
    vars: {
      x: { label, unit, min, max, major, minor, dp, tol? },   // what he changes; tol widens the plot tolerance
      y: { label, unit, min, max, major, minor, dp, tol?, tdp? },   // what he measures; tdp: decimals on the axis labels (default 0)
      list?: { label },                                       // an optional text column (a row carries r.list)
      cols?: [{ k, label, unit?, dp?, text?, html? }],        // or name every column yourself; html(row) draws a text cell from the row (decimals with recurring dots), and r[k] stays the plain text the Coach reads
    },
    model: (x) => 2 * x,          // the true relation; the line of best fit
    fitFrom?, fitTo?,             // draw the fit only over part of the axis
    noGraph?: true,               // a table only investigation
    shape?: 'direct',             // the shape its graph makes: direct, linear, inverse, exponential or curve (see below)
    hi?: (row) => bool,           // rows to highlight in the table
    links: [{ to: '<idea or topic id>', text: 'Where this shows up again.' }],
    screens: [ ... ] },
]
```

Screen types added by the engine (the lesson types in section 4 also work):

| type | fields | notes |
|---|---|---|
| `predict` | `options`, `after` | Never marked. The choice is kept for the verdict. |
| `run` | `rig: { type, ...cfg }`, `need`, `max`, `spread`, `enough(lab)`, `auto`, `start`, `more`, `caption` | He records readings into the table. Marked only on whether they can show a pattern: `spread` (range of x) or `enough(lab)` returning a message. `auto` lists the settings a reveal fills in. |
| `plot` | `after` | He taps each point onto graph paper; a point lands only within tolerance. Keyboard: arrows and Enter. After two misses he may ask for it to be placed. |
| `fitline` | `tol?` | He drags the two ends of a ruler (or uses the arrow keys) to draw his own line of best fit; each end must lie within `tol` of the least squares line (default: three quarters of a minor division, or 3.5% of the y range). Only for straight line graphs. His line is kept as `lab.fit = { m, c }`, and the trend, the verdict, `iqgraph` figures and the end screen then draw his line instead of the model; questions about the graph should read from `lab.fit` (see `thLine` in `c-part.js`). |
| `trend` | as `choice` | His graph above a choice; a correct answer draws the fit (his own line, if he drew one). |
| `verdict` | `truth: [prediction indices]`, `yes`, `no` | Marked against his own prediction, so either answer can be right. |
| `pick` | `label(row)`, `rule(row)` | A `multi` built from his rows. |
| `write` | `starters`, `points`, `model` | Claim, Evidence, Reasoning. The Coach reads it with his own readings; offline he sees the points. Never marked. |
| `next` | `ideas` | His next question, saved to his lab book. |
| `aim` | `rig`, `unit`, `range: [lo, hi]`, `outside(v)`, `whole`, `notWhole`, `answer`, `goal(row, v, lab)`, `hint`, `hint2`, `before` | Use it, then test it: he works out a setting from the rule he found and types it; the button reads Test it, and the apparatus is set to his number. The reading judges it: `goal` returns `''` on target, otherwise a sentence about what the reading shows ("the shadow is 14.0 cm tall: too short"), with no answer in it. The rig's own controls and small print are hidden, so the answer must come from reasoning, not from trying settings. The hint joins the reading's message from the second miss, `hint2` from the third. `whole: true` refuses a decimal before the rig is touched (factor and prime rigs need whole numbers). `answer` is what Show me sets. Use it where the rig can show the target (rigs take `mark`). |

Figures: `{ type: 'iqtable', extra? }` (his table; `extra` adds computed columns `{ label, unit, dp, fn(row) }`), `{ type: 'iqgraph', fit? }` (his graph; `fit` draws his line of best fit if he drew one, otherwise the model).

A rig registers with `Studio.rig(name, (host, cfg, api) => ({ read(), at(x), lock(on), destroy() }))`. `api` is `{ lab, changed(), free }`. `read()` returns the current reading as a row `{ x, y, ... }`, or `null` when there is nothing to record. A row may carry `key` (its identity, when two rows can share an x), `list`, extra fields for `cols`, and `bad`: a reason to refuse the reading (a miscount), shown in the status line and not recorded. `at(setting)` returns the row a reveal records for one entry of `auto`. A rig used by an `aim` screen also has `set(x)`: it moves the apparatus to that setting (running any soak or warm up) and returns the row; it must draw sensibly for any value in the screen's `range`, not only the stepper's steps. Rigs that show a target take `mark` in their config: `shadowrig` (a shadow height, bracketed on the screen), `mirrorrig` (the angle the beam must turn through, a dashed line), `thermorig` (a height on the ruler); `vennrig` takes `b: null` to start with the second number unknown. `decrig` (1 ÷ n by long division, n from 2 to 100) gives rows `{ x: n, stops, pf, dec, how }`; `Studio.decHTML(n, max)` writes the decimal with dots over the repeating block, and the `decfig` widget draws one division as a still figure. `syringerig` (air sealed in a syringe, 20 to 60 cm³, volume × pressure = 5000) overshoots after each move and returns `null` from `read()` until the gauge settles, so waiting for room temperature is part of the method; `syrfig` shows the same particles at 50 cm³ and 25 cm³. `potatorig` (a piece of potato weighed, soaked for 30 minutes in 0 to 5 g of salt per 100 cm³, weighed again) gives rows `{ x, before, after, y }` with y the percentage change, which can be negative. A y axis with `min` below zero gets a bold zero line, and negative numbers are written with a true minus sign (−), never a hyphen. `stickrig` (a row of 1 to 12 matchstick shapes, `kind: 'squares' | 'triangles' | 'hexagons'`, drawn by `Studio.alg.sticksOf`; `set(x)` draws rows up to 40) gives rows `{ x: shapes, y: matchsticks }`. `consecrig` (three whole numbers in a row, the first from 1 to 99, drawn as columns of a common part and one or two blocks) gives rows `{ x, list, y: sum }`; the `levelfig` widget draws the same columns as a still figure, with `n: 'n'` for the general case and `level: true` for the move that proves the sum is 3 times the middle number. `farerig` (a taxi meter for rides of 1 to 20 whole kilometres, `set(x)` up to 30; the fare is `start` plus `per` for each kilometre, $3.00 and 50 cents unless the config changes them, for a second company) gives rows `{ x: km, y: fare }`, the fare in dollars. `gridrig` (a 2 by 2 window on a 100 square; the top left number from 1 to 89, never in the last column, moved by ±1 and ±10) gives rows `{ x: top left, list, y: total }`; `set(x)` returns `null` for a number with no window, so an aim screen can say so. The class `.gw` lays out a 2 by 2 window inline, for a fill template. `walkrig` (a made up walker at a perfectly steady pace, `v` metres each second, 1.5 unless the config changes it, from `from` metres; `brisk: true` only changes the words; a stopwatch from 0 to 20 s, `set(t)` up to 30) gives rows `{ x: time, y: distance }`. `scalerig` (one thermometer marked in °C and °F, in a chamber from −40 °C to 100 °C in steps of 10; `set(C)` takes any whole number in that range) gives rows `{ x: °C, y: °F }`, with true minus signs in its readout. `lumprig` (`mat: 'aluminium' | 'plastic'`; eight pieces, chosen by number) shows a piece in a measuring cylinder that held 30.0 cm³, read to the nearest 0.5 cm³, and the same piece on a balance; rows are `{ x: volume, y: mass, key, list: 'piece n', after }`, and `Studio.lumps` holds the true volumes. `marblerig` (`start` 50 cm³, `vol` 1.2 cm³ for each marble, 0 to 20 marbles; `set(n)` up to 40) shows the whole cylinder with a close up of its scale; rows are `{ x: marbles, y: level }`, the level read to the nearest 0.5 cm³. Both draw the scale with `Studio.meas.cylinderSVG`, so the SVG carries both classes, `rg-svg ms-svg`. `solrig` (`solute: 'kno3' | 'salt'`, 100 g of water at 0 to 80 °C in steps of 10, solute added 1, 10 or 50 g at a time up to 250 g, and Fresh water) returns `null` from `read()` until some solute stays undissolved, then `{ x: temperature, y: mass dissolved }`; a new temperature starts with fresh water. The values are standard data with a small fixed error at each 10 °C step, and `Studio.solAt(solute, T)` gives the smooth curve between them (for `model`). `set(T)` adds 50 g, or `aimAdd`, at any temperature in range. `cuberig` (a 2 cm sugar block cut k times along each edge, 1 to `max` (5), `set(k)` up to 10; Drop them in runs a sped up clock) gives rows `{ x: 24k, the total surface area, y: time, k, pieces: k³ }` once the sugar has dissolved; the time is modelled as 360 s ÷ k with a small fixed error (`Studio.cubeTime(k)`). `searig` (seawater from 20 to 200 cm³ in steps of 20, `set(V)` up to 400; Evaporate to dryness runs a sped up clock, then the dish moves to the balance) gives rows `{ x: volume, y: solid left, both: dish and solid }` once dry; the solid is modelled as 3.5 g in every 100 cm³ with a small fixed error (`Studio.seaSalt(V)`), and the empty dish is 48.62 g. `spotrig` (`dye: 'pink' | 'blue'`; a purple ink on paper, the solvent stopped from 2 to 12 cm, Run it, then Fresh paper) gives rows `{ x: solvent distance, y: dye distance }`; each dye moves a fixed fraction of the solvent’s distance (pink 0.68, blue 0.30, the chromatography widget’s values), measured to 0.1 cm with a small fixed error (`Studio.spotAt(dye, s)`). `foilrig` (`T`, `max`; foil 500 to 6000 atoms thick in steps of 500, Fire a million, then Start again; `set` takes 500 to 20 000) gives rows `{ x: thickness in atoms, y: bounced back per million, on }`, directly proportional, 90 per 1000 atoms with a fixed error up to 3% (`Studio.foilBack(T)`); the tracks drawn are a sample, most straight on, two turned aside and one sent back. `chainrig` (`n`, `max`, up to 12) draws a chain of carbon atoms with hydrogen atoms in every other place, space filling, and gives rows `{ x: carbon atoms, y: 2x + 2, all, name }` at once: counted, so no error and no Record step to wait for. Both draw their labels clear of one another. `doorrig` (`d` 40; a heavy door seen from above, the newton meter hooked on 10 to 80 cm from the hinge in steps of 10, Pull slowly, then Let go; `set(d)` takes 5 to 80) returns `null` from `read()` until the door starts to move, then `{ x: distance, y: force }`; the force is 1400 N cm ÷ the distance, the Turning forces lesson's door, read to the nearest newton with a small fixed error at each step (`Studio.doorF(d)`), and exact for `set`. `bouncerig` (`floor: 'hard' | 'carpet'`, `h` 100; drops from 20 to 200 cm in steps of 20, Drop it, then Pick it up; `set(h)` takes 10 to 200) returns `null` until the ball is paused at the top of its bounce, then `{ x: drop, y: bounce }`; the bounce is 0.6 of the drop on the hard floor and 0.3 on carpet, to the nearest centimetre with a small fixed error at each step (`Studio.bounceOf(floor, h)`), and exact for `set`. `springrig` (`L` 0, `max` 6; 1 N weights hung on a spring beside a rule; `set(L)` takes whole newtons) gives rows `{ x: load, pos: pointer reading, y: extension }` at once; the pointer reads 10.0 cm with no load and moves 1.5 cm for each newton, to the nearest millimetre with a small fixed error at each load (`Studio.springRow(L)`), and exact for `set`. The `springfig` widget draws the same spring loaded to 8 N, past its limit, beside it with every weight taken off. `depthrig` (`liquid: 'water' | 'salty'`, `d` 0; a sensor lowered 0 to 100 cm in steps of 10, zeroed at the surface; `set(d)` takes any whole centimetre to 100) gives rows `{ x: depth, y: extra pressure }` at once, 0.01 N/cm² for each centimetre of water and 0.012 for salty water of 1.2 g/cm³, to 0.01 N/cm² with a small fixed error at each step (`Studio.depthP(liquid, d)`), and exact for `set`. An aim screen writes its setting, and Show me writes its answer, with a true minus sign. Call `api.changed()` whenever the reading changes. Rigs follow the widget rules in section 5.

Honest data: where a real instrument would scatter, a rig adds small, fixed noise and says so on screen. Never fake a reading he did not take.

### Follow ups: test one of his next questions

An investigation may carry `follow: [ ... ]`: shorter investigations that test one of its own next question ideas on the same apparatus, with one thing changed. Its `question` must match one of the `next` screen's `ideas` word for word: that chip is then marked "You can test this one next", the end screen offers it as a card, the lab book offers Test it beside Plan it, and the card appears under its investigation on the Simulate tab once that investigation is done. Exemplars, one per subject: `coolWater` in `c-part.js`, `agarWarm` in `b-cell.js`, `turnWide` in `p-light.js`, `cutThree` in `m-num.js`.

A follow up starts from his own first readings: `lab.data` (and `lab.fit`) are copied from the finished investigation, and his new readings go into `lab.data2`. Before the first investigation is done, its route shows a short page that sends him there first. Extra fields:

```js
{ id, title, mins, question, finding, links, screens,
  sets: { data: 'in air', data2: 'in cold water' },   // names for the key and the table captions
  vars: { x, y, key: 'tr' },                          // key: the corner of the paper for the key (tl, tr, bl, br)
  model, model2,                                      // the true relation for each set
  hi?, hi2? }                                         // rows to highlight in each table
```

The one thing changed usually lives in the rig's own config, so the rig is shared and the follow up only passes an option: `coolrig` takes `bath: 'water'`, `agarrig` takes `warm: true` (dye at 45 °C), `mirrorrig` takes `i0` (the ray box's angle to the first normal, 20° by default), and `foldrig` takes `cut: 3` (cut into three and stack, at most four cuts). Each option changes the small print under the rig, so the change is stated on screen.

Screens take `set: 'data2'` to work on the second set: `run` records into it, `plot` plots it as rings with the first set faint behind, `fitline` keeps the line as `lab.fit2`, `trend` checks against it. `iqgraph` draws both sets with a key (crosses and rings, solid and dashed lines); `{ type: 'iqtable', set: 'data2' }` shows one table and `{ type: 'iqtable', both: true }` shows both. `enough(lab, set)` receives the set it checks. The finished record keeps both sets and both lines, and the lab book redraws them.

## 7. Testing

A static server runs from the repo root (`python3 -m http.server 8780`). The scripts are in `secondary/tools/` and run from there; they need Playwright with Chromium, and `sheet.py` (a contact sheet of screenshots) needs Pillow. Screenshots land in `tools/shots/`, which git ignores.

- `node walk.cjs <topic> <lesson id> 390 1` walks a lesson on a phone viewport, tries a wrong answer on some screens, then answers correctly, and reports console errors, horizontal overflow and any hyphen or dash in visible text. `node walk.cjs <topic> quiz 390 1` does the quiz. Screenshots land in `shots/studio/`. Widgets without a pointer level solver are answered through `reveal()`, so also test your own widgets with real pointer events.
- `node pages.cjs 390 "learn=#/t/<topic>/learn" "sim=#/t/<topic>/simulate" "quiz=#/t/<topic>/quiz" "ideas=#/t/<topic>/ideas" --full` screenshots the topic tabs. Add `--dark` for the dark theme. Run at 1280 as well.

- `node walkinv.cjs <topic> <investigation id> 390 1 [wrongEvery] [--dark]` walks an investigation with real clicks on the rig, the record button and the graph paper, tries wrong answers every `wrongEvery` screens (including a narrow spread or a miscount on the run screen), and reports the same checks. `node rigtap.cjs` taps every rig's controls. `bash reg4.sh` walks every investigation, runs `rigtap.cjs`, walks Plan it three ways (`planwalk.cjs list|steps|kinds`: listed values, a range in steps, and kinds rather than numbers) and checks that a finished investigation leaves no draft (`finishdraft.cjs`), sets a line of best fit with the keyboard alone (`fitkeys.cjs`) opens the lab book empty and full (`booktest.cjs [width] [--dark] [--shots]`) and checks every path into a follow up (`followtest.cjs`, same options); tries three wrong answers and Show me on every `aim` screen (`aimtest.cjs [width] [--dark]`), checks the shapes in the lab book (`shapetest.cjs [width] [--dark] [--shots]`), plays a daily mix with two misses and checks the schedule it writes (`mixtest.cjs [width] [--dark]`), plays a round of bridges with one miss, checks that every bridge's needs name a real lesson or investigation, and plays every bridge on its own to check it draws and accepts its answer (`bridgetest.cjs [width] [--dark] [--shots]`), and checks the Keep slipping panel and its practice (`sliptest.cjs [width] [--dark]`); `walkinv.cjs` walks a follow up too, taking the first investigation's readings on its own rig first; add each new investigation to its list. `rigshot.cjs` and `measshot.cjs` photograph a rig on its own. `algtest.cjs [width] [--dark] [--shots]` drives the algebra widgets (tiles, rows of tiles, the pan balance, matchsticks) with real clicks. `mkartifact.py` builds the claude.ai preview page and its file map.

- `node atomstest.cjs 390 [--dark] [--shots]` mounts the zoom, the atom builder and the molecule kit on their own with real clicks: every zoom step, carbon made neutral, carbon to boron and nitrogen, a run to calcium and potassium, carbon dioxide by way of carbon monoxide, every molecule in the kit fitting its drawing, a set that is no molecule, and a static figure. It also fails if a stepper button is squashed below 44 px.

- `node forcestest.cjs 390 [--dark] [--shots] [--motion]` does the same for the forces widgets: the puck stopped, turned to move straight up and slowed by the mat; objects read on the newton meter and its zero screw turned; one bag on four worlds and 8 N made on the Moon; the door opened with 20 N or less and opened pushing at 20 cm. `--motion` runs it with animation on.

- `node prestest.cjs 390 [--dark] [--shots] [--motion]` does the same for the pressure widgets: the deepest dent with the brick alone, a pressure of exactly 0.6 N/cm² with the readout hidden (both ways that work), the straw from an open glass and from a sealed bottle until the lid is opened, and the tank's jets from three depths, a hole left above the water, and the level raised until hole A's jet reaches 80 cm; and the ball on the track, held with all 6 J as potential energy, rising to its start height on the smooth track, rising less on the rough one with the total kept, coming to rest with nearly all of it heat, and drawn still at the bottom.

- `node graphtest.cjs 390 [--dark]` mounts the graph widgets on their own and drives them with real taps and keys: plotting right, swapped, with the wrong sign and with too many points, the keyboard path, exploring, matching a line on the steppers, reveal, and the gradient triangle (its steppers, a falling line, hidden values, and labels that never overlap the axis numbers). `node algtest.cjs 390` does the same for the algebra widgets, `node mixturestest.cjs 390 [--dark] [--shots]` for the mixtures widgets (building a compound and a mixture, the Periodic Table's chips, iron and sulfur from stirring to heating, three dissolving runs, saturating with salt and potassium nitrate, warming and cooling, the separation bench in right and wrong orders, chromatography with both set up mistakes, and distillation with and without cooling water), and `node measuretest.cjs 390 [--dark] [--shots]` for the measurement widgets (sliding the ruler by drag, keys and steppers; parallax above and below the surface; lowering a stone in; zeroing a balance with the beaker on and with a zero error; repeated readings; the displacement can; cubes to make a mass; the float tank, including an egg made to float; the density column)

Look at the screenshots. A screen is not done until it reads well at 390 px in both themes.
