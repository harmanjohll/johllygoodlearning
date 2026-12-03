# Game Night

The compendium of party games: everything you play with other people, in one
place, built for travelling too. Every game has a one phone or computer mode
that works with no signal once saved with the hub's **Save for offline**
button (see `/sw.js` and `shared/offline/`). Static HTML, CSS and JavaScript; multiplayer through the shared room
layer at `/shared/room/` (room codes, PeerJS, reconnection, reload recovery).

Live at `/gamenight/`.

| Game | Folder | Players | One device? | Notes |
| --- | --- | --- | --- | --- |
| Charades | `charades/` | 2 to 16 | Yes, pass the phone | Teams or everyone for themselves; Young (with emoji pictures), Family and Tricky words; 497 prompts |
| Draw and Guess | `draw-guess/` | 2 to 10 | No | Live drawing streamed to every phone; hints, near miss notes; 350 words |
| Spot the Spy | `spot-the-spy/` | 3 to 10 | Yes, pass the phone | Social deduction with 69 places (36 world, 33 Singapore); picture mode |
| Four in a Row | `four-in-a-row/` | 2 | Against the computer | Minimax computer, Easy to Hard |
| Dots and Boxes | `dots-and-boxes/` | 2 | Against the computer | 3x3 to 5x5; Hard handles chains and the double cross |
| Sea Battle | `sea-battle/` | 2 | Against the computer | Hidden fleets never leave the owner's view; probability hunting computer |
| Noughts and Crosses | `noughts-crosses/` | 1 to 4 | Against the computer, or pass the phone | 3x3 to 7x7, 3 to 5 in a row, 2 to 4 players with crosses, noughts, triangles and squares |
| Forehead Frenzy | `forehead/` | 2 to 12 | Yes, it is a one phone game | Tilt to answer (taps as fallback); 540 words in 12 categories and three age levels; optional no-go words |
| Travel Bingo | `travel-bingo/` | 1 to 12 | Yes, your own card | Five themes of 51 to 53 things to spot; one line, two lines or blackout; live sightings feed |
| Would You Rather | `would-you-rather/` | 1 to 12 | Yes | 165 family dilemmas in 7 packs; secret votes; predict the room |
| Fact or Fib | `fact-or-fib/` | 1 to 10 | Quick play | Two truths and a fib about yourself online; 65 checked Singapore and world fact sets offline |
| Letter Dash | `letter-dash/` | 1 to 10 | Yes, paper or pass the phone | Categories against the clock with challenges; plus Word Chain |
| Memory Match | `memory-match/` | 1 to 4 | Yes | Emoji pairs in five themes; best scores saved |
| Word Rescue | `word-rescue/` | 1 to 6 | Yes | Save the balloon basket; 242 words; set a word for a friend |
| Joke Box | `joke-box/` | Any | Yes, it is the main mode | 146 jokes and riddles offline; riddle race online |
| Emoji Riddles | `emoji-riddles/` | 1 to 12 | Yes, alone or pass the phone | 144 puzzles in six packs; hints; online race scored 3, 2, 1 |
| Story Chain | `story-chain/` | 2 to 10 | Yes, pass the phone | One line each, seeing only the line before; twist words; read the story aloud |

The hub opens with **What shall we play?**: pick where you are, how many are playing and whether young children are in, and it suggests four games (the list lives in the hub page as `GN_PICKER_GAMES`; add new games there too).

The hub also links to GeoGames Live (`../geogames/live/`), GeoGames and
Science Games.

## Layout

```
gamenight/
  index.html          the hub
  shared/gn.css       shared look (night theme, buttons, timers, scoreboards); each game sets --gn-accent
  board-shared/       helpers for the three board games (options, series score, player strip)
  <game>/index.html   one folder per game; word and place banks in their own .js file
  test/               Playwright tests, one per game (or family of games)
```

## Conventions

- Host authoritative: the host's browser runs the rules and validates every
  action; `viewFor(seat)` decides what each screen may see. Secret words, the
  spy and hidden fleets are never sent to a screen that must not see them.
- Phone first: each game is designed for 360 to 412 px wide, then checked on a
  laptop. Tap targets of at least 44 px where the board allows, visible focus,
  keyboard play, and turn changes announced to screen readers.
- Original names and content. Word lists are written for a Singapore family
  with mixed ages; stories are public domain.
- UI copy: British spelling, no em or en dashes.

## Tests

With the local web server (port 8765) and PeerJS server (port 9000) described
in `sciencegames/README.md` running:

```bash
node gamenight/test/charades.cjs
node gamenight/test/draw-guess.cjs
node gamenight/test/spot-the-spy.cjs
node gamenight/test/board-classics.cjs
node gamenight/test/travel-bingo.cjs
node gamenight/test/would-you-rather.cjs
node gamenight/test/fact-or-fib.cjs
node gamenight/test/letter-dash.cjs
node gamenight/test/pocket-games.cjs
node gamenight/test/story-chain.cjs
node gamenight/test/emoji-riddles.cjs
node gamenight/test/forehead.cjs
node gamenight/test/noughts-crosses.cjs
node gamenight/test/offline.cjs      # save for offline, then play with no network
```

Each covers one device or solo play where it exists, a host with joiners,
secrecy (what a screen must not contain), late joiners or drops, a host reload
mid game, and phone screenshots with no sideways scrolling.
