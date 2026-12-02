# Science Games

Four chemistry card games, consolidated from their original repositories and
made playable together across devices. Static HTML, CSS and JavaScript; no
build step, no server of our own.

Live at `/sciencegames/`.

| Game | Folder | Topic | Seats | Came from |
| --- | --- | --- | --- | --- |
| Happy Family: Periodic Table | `happy-elements/` | Groups of the Periodic Table | 4 | `harmanjohll/happy-elements-assets` |
| Happy Family: Organic Chemistry | `happy-organic/` | Homologous series | 4 or 6 | `harmanjohll/happyfamily_OrgChem-index` |
| Precipitate Pursuit | `precipitate-pursuit/` | Qualitative analysis of cations | 4 | `harmanjohll/precipitate_assets` |
| Reactivity Bridge | `reactivity-bridge/` | The reactivity series | 4 (two teams) | `harmanjohll/reactivitybridge_assets` |

Each game folder holds its own `index.html` and `images/`. Card images are
served from the folder, not from raw.githubusercontent.com, so the games no
longer depend on the old repositories.

## Layout

```
sciencegames/
  index.html               hub: the four games and how to play together
  shared/
    happy-family.js        one engine for both Happy Family editions
    happy-family.css       Happy Family phone layout
  happy-elements/          edition settings + original styles
  happy-organic/           edition settings + original styles
  precipitate-pursuit/     self contained
  reactivity-bridge/       self contained
  test/                    browser tests (see below)
```

The multiplayer layer (lobby, room codes, reconnection, PeerJS) is shared with
Game Night and GeoGames Live and lives at `/shared/room/`; see its README.

## Playing together

1. One person opens a game and chooses **Host a room**. A four letter code appears.
2. Everyone else opens the same game on their own device and chooses **Join** with that code.
   An invite link (`?join=CODE`) does the same.
3. The host can move people between seats, then presses **Start**. Empty seats are computer players.

**Solo** skips all of this and never touches the network.

### How it works

- **Host authoritative.** The host's browser runs the rules. Other devices send
  moves (`{type: 'ask' | 'form' | 'draw' | 'sabotage' | 'bid' | 'play', ...}`)
  and the host validates every one. A move out of turn, or for a card you do not
  hold, is ignored.
- **Private views.** After every change the host sends each seat only what that
  seat may see (`viewFor(seat)`). In Happy Family and Advanced Reactivity Bridge,
  other players' cards never leave the host. Precipitate Pursuit shows every hand
  face up, as the original did.
- **Transport.** PeerJS (WebRTC). The free public PeerJS server introduces the
  browsers; after that, data goes device to device, with PeerJS's public TURN
  relays as a fallback for strict networks. Nothing is stored online.
- **Staying connected.** Built for phones on the move:
  - A joiner who loses the link (screen lock, app switch, wifi to mobile data)
    reconnects automatically, with backoff, for up to 5 minutes. No retyping.
  - A dropped seat is held for 25 seconds before the computer covers it, so a
    short blip never hands someone's cards to the computer. After that the
    computer plays until they return, and returning gives the seat back.
  - If the browser reloads a tab, it picks up where it was: joiners rejoin by
    themselves, and the host's room (same code) and game state are restored from
    sessionStorage. Players reconnect to the restored room on their own. Solo
    games survive a reload too.
  - While in a room the screen is kept awake (Screen Wake Lock) where the browser
    allows it.
  - A tab that was asleep does not count its own sleep against other players.
  - The one thing that still ends a room is the host closing it, or the host's
    tab being gone for good.
- **Safety.** Log lines from the host are rendered through a whitelist of simple
  tags (`b`, `strong`, `em`, `sup`, `span` and a few more), so a modified host
  cannot inject script into other players' pages. Names are escaped.

### Adding a game

Call `SGRoom.init({...})` (full reference in `/shared/room/README.md`) with `gameId`, `title`, `options`, `seatCount`,
`seatLabel`, optional `fillOrder`, and the hooks: `onStart`, `onAction`,
`onSeatStatus`, `viewFor`, `onView`, plus `snapshot` and `onRestore` for
surviving a reload (and optionally `onStop`, `onNote`). Keep game state on
the host, call `SGRoom.publish()` after each change, `SGRoom.act(move)` from the
UI, `SGRoom.notify(seat, text)` for private messages and `SGRoom.markOver()` at
the end. `precipitate-pursuit/index.html` is the clearest worked example.

## Behaviour changes from the originals

The rules are unchanged. These are the deliberate differences:

- One shared lobby replaces each game's own name and difficulty screen.
- Your own seat is always drawn at the bottom; the table rotates for each player.
- Happy Family Advanced: typing `sodium` now matches `Sodium` (before, a lower
  case name passed the check but could never be found in anyone's hand).
- Happy Family: the Ask button is locked while an ask resolves, so a double
  click cannot ask twice.
- Precipitate Pursuit: the message box could only be shown once (its close
  button removed it from the page). Fixed.
- Reactivity Bridge: on Intermediate and Advanced, South could play a card in
  the half second between the deal and bidding, or during a redeal, losing a
  card. Plays are now blocked until bidding opens. Cards also could not be
  played into a finished trick while it was being scored.
- Reactivity Bridge shows who sits where (name or Computer) in each trick slot
  and outlines whose turn it is.
- Phones (640px and below) get their own layout so a whole game fits one screen:
  opponents as compact tiles or strips, your hand large, and the action buttons
  in reach at the bottom. Happy Family does this in `shared/happy-family.css`;
  Precipitate Pursuit (`renderCompact`) and Reactivity Bridge
  (`renderCompactSeats`) draw a stacked view from the same game state. Desktop
  and tablet layouts are unchanged.

## Tests

Browser tests drive real Chromium sessions through Playwright.

```bash
# from the repository root, in three terminals or as background jobs
python3 -m http.server 8765
npm i peer@1.0.2 && node sciencegames/test/peer-server.cjs .   # local PeerJS server on 127.0.0.1:9000
node sciencegames/test/solo.cjs    # all four games played to the end against the computer
node sciencegames/test/mp.cjs      # host + joiners: hidden hands, turns, sabotage, bidding, drop and rejoin, play again
node sciencegames/test/resilience.cjs  # network blip, joiner reload, host reload, long absence, solo reload
node sciencegames/test/phone.cjs   # 390px and 1280px screenshots, horizontal overflow check
```

Environment variables: `SG_BASE` (page root), `SG_PEER` (PeerJS query string),
`SG_OUT` (screenshot folder, default `test/out/`), `SG_TAILWIND_JS` (a local
stand in for cdn.tailwindcss.com when it is unreachable).
