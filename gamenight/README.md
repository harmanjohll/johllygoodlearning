# Game Night

The compendium of party games: everything you play with other people, in one
place. Static HTML, CSS and JavaScript; multiplayer through the shared room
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
```

Each covers one device or solo play where it exists, a host with joiners,
secrecy (what a screen must not contain), late joiners or drops, a host reload
mid game, and phone screenshots with no sideways scrolling.
