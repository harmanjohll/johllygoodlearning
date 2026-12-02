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
    room.js                lobby, room codes, connections, seats, rejoin
    room.css               lobby, room bar and toasts (all classes prefixed sg-)
    happy-family.js        one engine for both Happy Family editions
    vendor/peerjs.min.js   PeerJS 1.5.4, MIT, loaded only when hosting or joining
  happy-elements/          edition settings + original styles
  happy-organic/           edition settings + original styles
  precipitate-pursuit/     self contained
  reactivity-bridge/       self contained
  test/                    browser tests (see below)
```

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
- **Drops.** If a player disconnects, the computer plays their seat. Rejoining
  from the same browser tab with the same code takes the seat back. If the host
  leaves, the room ends.
- **Safety.** Log lines from the host are rendered through a whitelist of simple
  tags (`b`, `strong`, `em`, `sup`, `span` and a few more), so a modified host
  cannot inject script into other players' pages. Names are escaped.

### Adding a game

Call `SGRoom.init({...})` with `gameId`, `title`, `options`, `seatCount`,
`seatLabel`, optional `fillOrder`, and the five hooks: `onStart`, `onAction`,
`onSeatStatus`, `viewFor`, `onView` (plus `onStop`, `onNote`). Keep game state on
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

## Tests

Browser tests drive real Chromium sessions through Playwright.

```bash
# from the repository root, in three terminals or as background jobs
python3 -m http.server 8765
npm i peer@1.0.2 && node sciencegames/test/peer-server.cjs .   # local PeerJS server on 127.0.0.1:9000
node sciencegames/test/solo.cjs    # all four games played to the end against the computer
node sciencegames/test/mp.cjs      # host + joiners: hidden hands, turns, sabotage, bidding, drop and rejoin, play again
node sciencegames/test/phone.cjs   # 390px and 1280px screenshots, horizontal overflow check
```

Environment variables: `SG_BASE` (page root), `SG_PEER` (PeerJS query string),
`SG_OUT` (screenshot folder, default `test/out/`), `SG_TAILWIND_JS` (a local
stand in for cdn.tailwindcss.com when it is unreachable).
