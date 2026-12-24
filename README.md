# Veloux (by schlerium)

An Android arcade app (package `com.schlerium.play`): a WebView shell around a plain HTML/CSS/JS site with live multiplayer board games, word games and duels. No framework, no bundler, no ES modules, no npm.

- Repo: https://github.com/Abstrum/temp401 (branch `main`)
- Site root: `app/src/main/assets/` (every short path below is relative to it)

## 0. Start here (for an AI assistant or a new contributor)

1. Use the **Symptom map** (section 4) to pick the files.
2. Open only those files with the raw links in **File index** (section 10). If a link cannot be opened, ask the owner to attach exactly those files.
3. Obey the **Rules** (section 2). Most breakage comes from load order and shared global names.
4. Reply with each changed file's full path from the repo root.
5. This README can go out of date. **The code wins.** Update this file when you add, move or rename anything.

## 1. Build and release

- Every push (and manual run) triggers `.github/workflows/build.yml`: JDK 17, Gradle 8.7, signed `assembleRelease`. Download the `veloux-apk` artifact from the Actions tab.
- Repo secrets: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
- Version numbers are automatic (`app/build.gradle`: `versionCode = 100 + run number`, `versionName = 2.0.<run>`).
- The `checkAssets` Gradle task fails the build if a `.js`/`.css` referenced by `index.html`, `games/buckshot/buckshot.html` or `themes/diesel/frame.webp` is missing.
- The web build stamp (`b51`) is separate: it appears twice near the top of `index.html` and once at the end of `system/account/profile.js` (shown in Profile > About).

### Android shell (`app/src/main/`)

| File | Job |
|---|---|
| `java/com/schlerium/play/MainActivity.java` | WebView; serves assets at `https://appassets.androidplatform.net/assets/`; external links open in the browser; back button goes back in web history |
| `java/com/schlerium/play/IconReceiver.java` | Day icon 06:00-18:00, night icon otherwise |
| `AndroidManifest.xml` | Permissions (internet, boot), the two launcher aliases |
| `res/` | Launcher icons and colours |

## 2. Rules

- **All scripts share one global scope.** A top-level `const` name must be unique across every file.
- **Order of `<script>` tags in `index.html` matters.** A file may use a top-level value at load time only if an earlier file defined it. Calls inside functions can point to later files.
- **Order of `<link>` tags matters** too: later CSS wins. `layout-end.css`, `diesel.css` and `fixes.css` load last.
- A new `.js`/`.css` file needs its own tag in `index.html`.
- **CSP:** a new network host must be added to `connect-src` in the `index.html` meta tag, or requests fail silently.
- Query by a class that is unique to the element. Real past bug: the win-chance code used `.cpsw`, which the Special powers switch already had, so the toggle showed off and the win-chance bar vanished. Win chance now uses `.cwin`.
- An `<img>` that gets its `src` from JS needs `alt=""`, otherwise a broken-image icon flashes (past intro bug).
- A script or stylesheet that fails to load shows a red error box at the top of the screen (inline handler in `index.html`). Read it first when debugging.
- Escape user text with `esc()` before putting it in `innerHTML`.

## 3. Boot and routing

`index.html` > intro logo (`system/intro/`) > theme picker on first run > hash router.

- `system/core/router.js` `route()`: reads `location.hash`, stops the running game, renders `V[key].h()` into `main#app`, then calls `V[key].i()`, then the theme decorators (`metalize`, `holoize`, `aeroize`).
- `V` is the page table. `V` starts in `system/pages/pages.js`; each game adds its own `V[key] = {t, h, i}`.
- Shared helpers (`system/core/`): `$`, `$$`, `wait`, `rnd`, `tween`, `store` (safe localStorage), `toast` in `utils.js`; `esc`, `rid` in `text.js`; `boot.js` starts everything.

Routes: `''`, `games`, `about`, `privacy`, `terms`, `ludo`, `killudo`, `dice`, `pipopipette`, `snake`, `buckshot`, `carrom` (variant picker), `carrom-classic`, `karrom`, `wordduel` (mode picker), `word-duel`, `word-chase`, `logic`.

## 4. Symptom map

| Problem or change | Files |
|---|---|
| Intro, splash, logo | `index.html` (`#intro`), `system/intro/intro.js`, `logo-data.js` (SVG strings; `l` light, `d` dark), `logo-animation.js`, `system/styles/base.css` |
| Theme picker, adding a theme | `themes/picker/themes.js`, `picker.css`, `picker-cards.css`, `index.html` |
| Looks wrong in one theme only | `themes/<name>/<name>.css` (and `.js`) |
| Header, nav, profile panel, game list layout | `system/styles/layout.css`, `layout-end.css`, `base.css` |
| Home, Games list, About, Privacy, Terms, FAQ | `system/pages/pages.js` |
| Profile, avatar, names, login dialogs | `system/account/profile.js` |
| Cloud account, win/loss record | `system/account/cloud-account.js` |
| "Players online" list, join from it | `system/account/presence.js` |
| Rooms: create, join, lobby, seats (not Ludo family) | `system/multiplayer/rooms.js`, `rooms.css` |
| Host logic, turn timer, rendering the room, disconnects, host handover | `system/multiplayer/host-handover.js` (holds `mpHost`, `mpAct`, `mpPub`, `mpTick`, `mpRender`, `mpLeave`, not only handover) |
| Connection, reconnect after app switch | `system/multiplayer/bus.js`, `reconnect.js`; Ludo family: `games/ludo/network.js` |
| Room chat | `system/multiplayer/chat.js`, `rooms.js`; Ludo family: `games/ludo/panels.js` |
| Sounds | `system/sound/*`, `games/<name>/sounds/*` |
| Birthday screen | `system/birthday/birthday.js` (`BD` name/date; `?bday` forces, `?bday=0` disables), `birthday.css` |
| Ludo / Killudo / Dice rules and bots | `games/ludo/rules.js`, `setup.js` |
| Ludo board, dice, panels | `games/ludo/visuals/board.js`, `visuals/dice.js`, `panels.js`, `ludo.css` |
| Ludo rooms | `games/ludo/lobby.js`, `page.js` |
| La Pipopipette | `games/pipopipette/` |
| Snake & Ladder | `games/snake/` (`board-data.js` = snakes and ladders) |
| Buckshot: rooms | `games/buckshot/buckshot.js` |
| Buckshot: gameplay, art, items | `games/buckshot/buckshot.html` (self-contained, runs in a sandboxed iframe) |
| Carrom: see section 6 | `games/carrom/` |
| Wordle Duel | `games/wordle/duel.js`, `duel-words.js`, `wordle.css`, `sounds/duel-sounds.js` |
| Word Chase | `games/wordle/chase.js`, `chase-words.js` |
| Wordle mode picker, built-in Chase word list `WCB` | `games/wordle/page.js` |
| Logic Arena (puzzle generators `LGG`, rough sheet) | `games/logic/logic.js`, `logic.css` |

## 5. Multiplayer

There is no game server. One player is the **host**: it holds state `S`, validates actions and publishes `S` through public MQTT brokers (EMQX, HiveMQ; the mqtt library comes from jsDelivr). Without it, tabs on one device talk over `BroadcastChannel`.

There are **two separate systems**. Fixing one does not fix the other.

### A. Ludo, Killudo, Dice (`games/ludo/`)
- Globals: `R` (room), `L` (lobby), `Net` (transport). Topics `schlerium/v1/[killudo/|dice/]lobby` and `.../g/<id>`.
- `rules.js`: `hostAct`, `hostCtl`, `hostTick`, `pubState`. `panels.js`: `onState`.

### B. Everything else (universal rooms)
- Globals: `MP` (`MP.R` room, `MP.K` game object, `MP.k` key), `Bus` (transport). Topics `schlerium/v1/<k>/lobby` and `schlerium/v1/<k>/r/<id>`.
- Flow: client `mpAct(x)` > host `mpHost(m)` > `K.act(S,si,m)` > `mpPub()` > clients `mpOnRoom` > `mpRender()` > `K.render(...)`.
- Message kinds (`m.k`): `rm` room advert, `q` query, `rx` room closed, `s` state, `a` action, `c` chat, `p` Carrom aim preview, `g` Buckshot relay, `x` Word Chase host transfer.
- Seat: `{u, n, b (bot), av, gone?}`. `uid` is this player's random id. State status `S.st`: `lobby`, `play`, `over`, `closed`.

Game registry `KS`:

| Key | Object | Game | Defined in |
|---|---|---|---|
| `pp` | `PPK` | La Pipopipette | `games/pipopipette/pipopipette.js` |
| `sl` | `SLK` | Snake & Ladder | `games/snake/snake.js` |
| `bs` | `BSK` | Buckshot | `games/buckshot/buckshot.js` |
| `cr` / `kr` | `CRK` / `KRK` | Carrom / Karrom (`KRK` is a copy of `CRK`) | `games/carrom/rules.js` |
| `wd` | `WDK` | Word Duel | `games/wordle/duel.js` |
| `wc` | `WCK` | Word Chase | `games/wordle/chase.js` |
| `lg` | `LGK` | Logic Arena | `games/logic/logic.js` |

`KS` is created in `system/multiplayer/chat.js`; `KS.cr`/`KS.kr` are set in `games/carrom/visuals/board.js`.

**Game object interface:** `name`, `max`, `init(S)`, `start(S)`, `act(S,si,m)` (return true if state changed), `tick(S,now)`, `score(S,i)`, `result(S)`, `ctl(S,me)`, `render(S,R,el,me)`. Optional: `opts`/`opt`, `leave`, `pub`, `promote`, `cont`. Flags: `social`, `late` (join mid-game), `opt1` (apply own move before the host replies), `optsOver`, `cont` (carry on after disconnect), `xfer`, `bs`, `wd`, `wc`, `lg`.

## 6. Carrom

| File (in `games/carrom/`) | Contents |
|---|---|
| `engine.js` | `CAR` constants (`CAR_C` classic, `CAR_K` Karrom), deterministic physics `carStep`/`carRun`, coin layouts `carLayout`, seat colour `carC`, seat side `carSide` |
| `rules.js` | `CRK`: start, shot validation, fouls, queen, winning, bot `pick`, timers, disconnect, `render` (score bar and win-chance switch) |
| `win-chance.js` | `carWinP` heuristic, `carWinUi` bar, `carProbUi`, `carEase`, `carDumb` |
| `powers/powers.js` | Powers: Poltergeist `g`, Ubique `u`, Fog of war `f`; spawn, claim, use. Icons in `powers/images/` |
| `visuals/controls.js` | `carMount`, aiming, firing, shot replay loop, `carPowUi` (powers buttons and host switch; classic only) |
| `visuals/board.js` | Board drawing |
| `visuals/sand-board.js` | Marine theme sand board and coin trails (classic only) |
| `visuals/achievements.js` | Shot badges `CARACH`, `carAnalyze` |
| `pages.js` | Routes and descriptions |
| `carrom.css`, `sounds/sounds.js` | Style, sound |

The host simulates the shot and sends a record `S.rec`; every client replays the same physics. **Keep physics deterministic**, and if you change `carStep`, check the replay, the bot and `carAnalyze`, which all use it.

## 7. Themes

`data-theme` on `<html>`: `metal` (fallback default), `holo`, `aero`, `diesel`, `marine`, `default` (Scrap Paper). Stored in `ldTheme`.

To add one: its CSS (and `<link>`), a `.pc` card and preview, `NAMES` in `themes.js`, the theme-colour map in `applyTheme`, `KNOWN` in `system/intro/intro.js`, the allow-list in the inline script in `index.html`, `logoKey()` if dark, and the hardcoded theme count on the home page.

## 8. Adding a game

1. Folder `games/<name>/`; add tags to `index.html` (after `system/multiplayer/`, before `system/core/router.js`).
2. Game object, `KS.<key> = ...`, and `V['<route>'] = {t, h: ()=>mpView(title, desc), i(){mpInit('<key>')}}`.
3. Register: `GAMES` (and `gmKeys` for variants) in `system/pages/pages.js`; the route list in `system/core/router.js`; `PGN` in `presence.js`; `inLG()` in `games/ludo/setup.js`.
4. For win/loss history: `GL` and `GKN` in `cloud-account.js` (Firestore rules may need the new fields).
5. Check `mpRender` in `host-handover.js` for flag-specific branches.

## 9. Data and external services

**localStorage:** `ldTheme` theme, `ldU` local name, `ldAv` avatar seed, `ldPub` public name choice, `ldCl` cloud on, `ldCons` consent time, `ldS` cloud session, `ldHas` has account, `ldQ` unsent results, `ldGL` game layout, `ldGO` game order, `ldRec` recently played, `ldCk` cookie choice, `carProb` win-chance switch, `sfx-mute`.

**Firebase** (project `schlerium-01`, REST only, config `FB` in `cloud-account.js`): Auth email/password, with the email built from the username. Firestore `users/{uid}` holds `name`, `av`, `created`, `upd`, `<game>W`, `<game>L`; `users/{uid}/matches/{id}` holds `g`, `r`, `n`, `t`. Cloud is opt-in; bot matches are not recorded. The web API key is public by design, so data is protected only by Firestore security rules, which are **not in this repo**.

**Other hosts:** Datamuse (Word Chase words, falls back to `WCB`), jsDelivr (mqtt), the two MQTT brokers, Google Fonts.

The `schlerium/` topic prefix and `ld*` keys are old names. Renaming them breaks compatibility with installed apps and saved data.

### Seen while reading the code (not tested, not fixed)
- `carAimIn` (`visuals/controls.js`) returns unless `MP.K===CRK`, so Karrom probably shows no live preview of the opponent's aim.
- `inLG()` omits `#/buckshot`, so login or logout does not refresh that page.
- A comment in `cloud-account.js` mentions `FIREBASE-SETUP.md`, which is not in the repo.
- The Terms page still says "schlerium" where other pages say "veloux".

## 10. File index (raw links)

**Root and Android**

- https://raw.githubusercontent.com/Abstrum/temp401/main/.github/workflows/build.yml
- https://raw.githubusercontent.com/Abstrum/temp401/main/.gitignore
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/build.gradle
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/AndroidManifest.xml
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/java/com/schlerium/play/IconReceiver.java
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/java/com/schlerium/play/MainActivity.java
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/res/mipmap-anydpi-v26/ic_day.xml
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/res/mipmap-anydpi-v26/ic_night.xml
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/res/values/colors.xml
- https://raw.githubusercontent.com/Abstrum/temp401/main/build.gradle
- https://raw.githubusercontent.com/Abstrum/temp401/main/gradle.properties
- https://raw.githubusercontent.com/Abstrum/temp401/main/settings.gradle

**games/buckshot**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/buckshot/buckshot.html
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/buckshot/buckshot.js

**games/carrom**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/carrom.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/engine.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/pages.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/powers/images/README.txt
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/powers/powers.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/rules.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/sounds/sounds.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/visuals/achievements.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/visuals/board.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/visuals/controls.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/visuals/sand-board.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/carrom/win-chance.js

**games/logic**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/logic/logic.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/logic/logic.js

**games/ludo**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/dice-and-killudo.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/lobby.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/ludo.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/network.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/page.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/panels.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/rules.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/setup.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/sounds/capture-home.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/sounds/dice.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/sounds/pawn-step.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/sounds/state-sounds.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/visuals/board.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/ludo/visuals/dice.js

**games/pipopipette**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/pipopipette/page.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/pipopipette/pipopipette.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/pipopipette/sounds/sounds.js

**games/snake**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/snake/board-data.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/snake/page.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/snake/snake.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/snake/sounds/sounds.js

**games/wordle**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/chase-words.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/chase.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/duel-words.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/duel.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/page.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/sounds/correct.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/sounds/duel-sounds.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/games/wordle/wordle.css

**index.html**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/index.html

**system/account**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/account/cloud-account.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/account/presence.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/account/profile.js

**system/birthday**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/birthday/birthday.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/birthday/birthday.js

**system/core**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/boot.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/reveal.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/router.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/state.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/text.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/core/utils.js

**system/intro**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/intro/intro.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/intro/logo-animation.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/intro/logo-data.js

**system/multiplayer**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/bus.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/chat.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/host-handover.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/reconnect.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/rooms.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/rooms.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/shared.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/multiplayer/state.js

**system/pages**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/pages/pages.js

**system/sound**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/sound/common-sounds.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/sound/engine.js
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/sound/room-sounds.js

**system/styles**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/styles/base.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/styles/common.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/styles/fixes.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/styles/layout-end.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/system/styles/layout.css

**themes/aero**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/aero/aero.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/aero/aero.js

**themes/diesel**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/diesel/diesel.css

**themes/holo**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/holo/holo.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/holo/holo.js

**themes/marine**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/marine/marine.css

**themes/metal**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/metal/metal.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/metal/metal.js

**themes/picker**

- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/picker/picker-cards.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/picker/picker.css
- https://raw.githubusercontent.com/Abstrum/temp401/main/app/src/main/assets/themes/picker/themes.js
