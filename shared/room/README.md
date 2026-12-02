# Shared room layer (`/shared/room/`)

Small scale multiplayer for every game on the site: Science Games, Game Night
and GeoGames Live. One lobby, room codes, reconnection and recovery, with the
host's browser as the single source of truth.

```
shared/room/
  room.js               window.SGRoom (classic script; works on module pages too)
  room.css              lobby, room bar, toasts; every class prefixed sg-
  vendor/peerjs.min.js  PeerJS 1.5.4 (MIT), loaded only when hosting or joining
```

## How a game uses it

```html
<link rel="stylesheet" href="../../shared/room/room.css">
<script src="../../shared/room/room.js"></script>
<script>
  SGRoom.init({
    gameId: 'charades',               // unique; namespaces room codes and saved sessions
    title: 'Charades',
    tagline: 'Act it out. No talking.',
    accent: '#f59e0b',
    backUrl: '../index.html',         // default '../index.html' relative to the page
    backLabel: 'Game Night',

    options: [                        // or a function (currentOptions) => array, for dependent choices
      { id: 'level', label: 'Words', value: 'family', choices: [['young', 'Young'], ['family', 'Family']],
        hint: o => 'shown under the select (string or function)' },
    ],
    seatCount: opts => 12,            // maximum players
    seatLabel: i => 'Seat ' + (i + 1),
    fillOrder: opts => [0, 1, 2],     // which seats joiners take first (default 0..n)
    bots: false,                      // false: empty seats stay empty and the lobby lists people, not seats
    minPlayers: 2,                    // Start stays disabled until this many are in the room (or a function of options)
    lateJoin: true,                   // let people join a game in progress (needs onPlayerJoined)
    solo: true,                       // false hides the solo button
    soloLabel: 'Play on one device',  // what solo means for this game
    soloHint: 'Pass the phone around.',

    onStart(setup) {},                // host: setup = { options, mySeat, seats: [{ name, human, connected }] }
    onAction(seat, action) {},        // host: a move from any seat (the host's own too). VALIDATE it.
    onSeatStatus(seat, connected) {}, // host: false after the grace period (a computer or skip covers), true on return
    onPlayerJoined(seat, name) {},    // host, with lateJoin
    viewFor(seat) { return {}; },     // host: plain JSON for one seat; never include what that seat must not see
    onView(view) {},                  // every screen: draw the view
    onEvent(e) {},                    // every screen: light events sent with SGRoom.emit (optional)
    onNote(html) {},                  // optional: show a private note your own way (default: toast)
    onStop() {},                      // host: clear timers when the game ends or the lobby reopens
    snapshot() { return state; },     // host: plain JSON, saved on every publish for reload recovery
    onRestore(snap, setup) {},        // host: carry on from a snapshot (re-arm timers), then publish
  });
</script>
```

## Calls

| call | where | what |
| --- | --- | --- |
| `SGRoom.publish()` | host | after every state change: sends each seat `viewFor(seat)` and redraws the host |
| `SGRoom.act(action)` | any | from the UI: on the host it calls `onAction(mySeat, action)`, on a joiner it goes to the host |
| `SGRoom.notify(seat, html)` | host | a private message to one seat (errors, hints) |
| `SGRoom.emit(e, { except, local })` | host | fire and forget event to every screen, for things that change many times a second (pen strokes). Not saved, not resent: keep the truth in state too |
| `SGRoom.markOver()` | host | game finished: the host gets Play again and Lobby |
| `SGRoom.toast(html)` | any | a local toast |
| `SGRoom.esc(text)` | any | HTML escape; use it for every name you put in log HTML |
| `SGRoom.safeHTML(el, html)` | any | render host supplied HTML through a tag whitelist |
| `SGRoom.isHost`, `.mode`, `.mySeat` | any | `mode` is `'solo'`, `'host'` or `'client'` |

## Rules of the road

- The host validates every action. A joiner's `act` is a request, not a fact.
- `viewFor` decides what each seat sees. Hidden hands, secret words and the
  spy's identity never go to a seat that must not see them.
- Escape names (`SGRoom.esc`) before putting them in HTML. Joiners render log
  lines through `safeHTML`, which keeps only `b strong em i sup sub span br small`.
- Timers live on the host. Clear them in `onStop`, re-arm them in `onRestore`.
- A seat that drops is held for 25 seconds (the game still treats it as
  present), then `onSeatStatus(seat, false)`. Returning calls `onSeatStatus(seat, true)`.

## Testing

See `sciencegames/test/README` style scripts: a local PeerJS server
(`sciencegames/test/peer-server.cjs`) on 127.0.0.1:9000, pages opened with
`?peerhost=127.0.0.1&peerport=9000&peerpath=/`, and `SGRoom._testDrop()` to
simulate a dead network.
