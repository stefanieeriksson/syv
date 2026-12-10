# How Nästa Hållplats is built

A one-page map. If you are about to change something, find it here first.

Plain files, no build step, no framework. `js/boot.js` loads 9 classic scripts in a fixed order. Every script's
top-level names are shared through `window`: the content files fill `window.NS`, the art files `window.ART`,
the game files `window.GAMES`, and `app.js` uses all three.

## The map

```
index.html              The page shell: header (gull button, wordmark, tabs, profile), #view, #toast.
                        Links the 10 style files in order and loads js/boot.js. No game code in here.
css/                    Loaded in this order; later files override earlier ones.
  base.css              The design brief (voice, idea, picture) as a comment, colour tokens, base page styles.
  header.css            Top bar: gull, destination-sign wordmark, nav, profile menu.
  shared.css            Shared blocks: hero, cards, chips, buttons, stickers.
  map.css               The tram map (both versions), stations, workplaces, tooltips.
  job.css               The job page: hero, facts, routes, pivots, the grade calculator.
  day.css               The day player: moments, choices, meters, rating, the tram ticket.
  games.css             The taster mini-games (all engines).
  pages.css             Swipe, hobbies, scenarios, overview and the gull page.
  round3.css            Overrides, round 3: calmer, more grown-up look; laptop/tablet first; one gull in the header.
  round4.css            Overrides, round 4: black header, bigger wordmark, full-width gull page, drag and drop.
js/
  boot.js               Loads the scripts below, in order (SCRIPTS).
  content/
    data.js             B(sv, en) and window.NS: sectors, stations, tram lines, route types, the 7 anchor jobs,
                        the neighbour jobs, work styles, RIASEC, hobbies, scenarios, gull gear/levels/badges/lines,
                        workplace types and workplaces (map B).
    data2.js            Round 6, PATCHES data.js: promotes 3 neighbours to playable jobs (deletes them from NS.more),
                        adds 9 playable jobs, engineer branches (NS.engBranches, NS.dayJob), "same training, other
                        doors" pivots (piv), new workplaces and new jobs at existing ones, hobby links, route ends (B).
    days.js             NS.days (a day in the life for the 7 anchor jobs) and NS.tasters (the first 21 tasters).
    days2.js            Round 6, PATCHES days.js: rewrites parts of the Ingenjör day (it becomes the mechanical branch),
                        adds 9 days, the 2 engineer branch days, and 33 tasters.
  art/
    art.js              window.ART: job stickers (100x100), sky by clock time, scene backdrops (400x220), icons (24x24),
                        forecast icons, the gull (with gear), workplace buildings (60x60).
    art2.js             Round 6: more stickers, branch stickers, gull gear, scenes and buildings.
  games/
    games.js            window.GAMES: 19 taster engines, their strings (STR) and helpers; GAMES._S is the string lookup.
    games2.js           Round 6: 13 more engines (with drag and drop via el._dnd).
  app.js                The app, one block: language and UI strings, saved state, interest profile (RIASEC fit),
                        XP/gear/badges/gull talk, the views (map A and B, station, workplace, job, routes A and B,
                        pivots, day player, swipe, hobbies, scenarios, overview, gull page), header and profile menu,
                        routing and boot.
tools/
  check.js              Content checker: every id that something points to exists; every text has sv and en.
  serve.sh              Serve the folder locally (http://localhost:8000).
tests/
  smoke.py              Opens every page and plays every day in headless Chromium; runs check.js first.
netlify.toml            How Netlify publishes: copies index.html, css/ and js/ into dist/.
.github/workflows/check.yml   Runs check.js and smoke.py on every push and pull request.
```

## How loading works

`index.html` links the CSS and runs `js/boot.js`, which adds the 9 scripts with `async = false`: they download in
parallel but run strictly in list order. `app.js` runs last and starts the game straight away (`start()`):
it reads saved progress, draws the header, listens to `hashchange` and draws the view for the current hash.

## How data flows

- **Content** is plain objects on `window.NS`. Texts are `{sv, en}` made with `B(sv, en)`; `tx(v)` in app.js picks
  the current language.
- **State** is one object `S` in app.js, saved to localStorage `nh.v2` after every change (`save()`). It keys
  everything by id: `S.days[dayId]`, `S.rate[dayId]`, `S.enj[tasterId]`, `S.sw[jobId]` (swipes), `S.seen`, `S.hob`,
  `S.sc`, `S.badges`, `S.gear`. Hence: never rename ids.
- **Routing** is the URL hash: `#map`, `#map-<jobId>` (map showing one job), `#swipe`, `#hobbies`, `#scenarios`,
  `#overview`, `#pet`, `#st-<stationId>`, `#wp-<workplaceId>`, `#job-<jobId>`, `#day-<dayId>`. `route()` in app.js
  picks the view; each view is a function returning HTML (`vMap`, `vJob`, `vDay` …) plus a `bind…` for events.
- **Settings:** `nh.lang` (sv/en), `nh.map` and `nh.routes` (version a/b of the map and the routes, b is the default
  and the one we keep; switchable in the profile menu).

## The data model (window.NS)

| Key | What it holds |
|---|---|
| `sectors` | id → `{c: colour, d: dark ink, n: name}`. Colours every sticker, card and hero. |
| `stations` | Tram stops: `{id, name, x, y (1000x700 map), lx, ly, ta (label placement), emp: {sv:[…], en:[…]} employers}`. |
| `lines` | Tram lines: `{c: colour, n: number, p: [station ids in order]}`. |
| `routeTypes` | Kinds of study route on job pages: id → `{c, n}` (uni, komvux, yh, switch …). |
| `jobs` | **Playable jobs** (have a day). See below. |
| `more` | **Neighbour jobs** (content only, no day). See below. |
| `styleNames` | Work styles (`people`, `things`, `data`, `ideas`, `desk`, `moving` …) → name. |
| `riasec` | R I A S E C → `{n, d, c}`. Every choice, hobby and scenario answer nudges the player's profile. |
| `hobbyGroups`, `hobbies` | Hobbies page: `{id, g: group, n, sk: skills shown, up: level-up tip, jobs: [job ids], r, gear, joke}`. |
| `scenarios` | Scenarios page: `{q, ic: icon, o: [[answer, RIASEC letter, icon], …]}`. |
| `gear`, `levels`, `badges`, `petLines` | The gull: wearable gear (`{slot, n}`), level names, badges (`{id, n, d, c}`), what it says. |
| `wpTypes` | Reference list of workplace types (not read by the app; the drawings are in `ART._T`). |
| `workplaces` | Map B buildings: `{id, x, y, n, ty: building type, sec, near: station, d, j: [job ids], g}`. |
| `engBranches` | The engineer branches shown on the Ingenjör page: `{id, t, sub, sec, art, day, does, emp …}`. |
| `dayJob` | Days that belong to a job but aren't the job's own day: id → `{base: job id, t, art, sub, gear, r}`. |
| `days` | id (a job id or a dayJob id) → `{who, steps: [...]}`. |
| `tasters` | id → `{g: engine, n: name, conn: how it connects to your life, how: instructions, pro: what a pro would do, …engine settings}`. |

**A playable job** (`NS.jobs[id]`): `t` title (Swedish, used in both languages), `sub` subtitle, `sec` sector,
`art` sticker id (defaults to the job id), `r` RIASEC code (e.g. "SAE"), `s` work styles, `gear` the gull's gear for
this job, `fc` outlook (sun/cloud/crowded, placeholder), `does`, `pay`, `hours`, `req` (placeholders), `at` station
ids, `emp` [[station id, employers], …], `routes` study routes `[{k: route type, stops: [{y: year, l, gate, sc}], endB}]`,
`nb` neighbour job ids, `cut` an example admission cut-off `{n, v}` (placeholder) for the calculator, `nocalc` hide
the calculator, `piv` "same training, other doors" `{edu, p: [{to: job id, t: title if not a job, e: 0 nothing
extra / 1 a course or two / 2 a longer top-up, x}]}`, and optional `grow`, `perk`, `branchNote`.

**A neighbour job** (`NS.more[id]`): `t`, `sub`, `sec`, `p` parent playable job, `r`, `s`, `fc`, `at`, `does`,
`route` (one line on how to get there), `gem` (a hidden gem: gets a chip and a badge).

**A day step** is either a moment or a taster:

- moment: `{tm: '07:20', sc: scene id, x: what happens, pet: the gull's line, c: [choice, …]}` where a choice is
  `[label, icon, effects {p people, h hands, s screen, e energy}, RIASEC letter, reply]`.
- taster: `{tsr: taster id}`.

## The game engine contract

`GAMES[g](el, cfg, ctx, done)`: draw into `el`, read the taster's settings from `cfg`, use
`ctx = {lang, tx, esc, icon, gull, every, after, say, confetti}` (always use `ctx.every` / `ctx.after` for timers so
they are cleared when the player leaves), and call `done(summaryHTML)` once when the game ends. The app then shows
the summary, "what a pro would do" (`cfg.pro`) and the "how did that feel?" buttons. An engine is reused by many
tasters with different settings (54 tasters, 32 engines). Engines that move things between places set `el._dnd`
for drag and drop (tap-to-place stays as the fallback) and are listed in `DNDG` in app.js.

## Current quirks (to be fixed in phases 2–4, see CLAUDE.md)

- **Round-6 files patch earlier ones.** `data2.js` deletes from `NS.more`, pushes into workplaces' and hobbies' job
  lists and renames a badge; `days2.js` rewrites three Ingenjör steps in place. To understand one job, read both.
- **A profession is spread out:** its entry (data/data2), workplaces' `j` lists, hobbies' `jobs` lists, its day and
  tasters (days/days2), its sticker (art/art2), and for the original seven the hardcoded `A7` list in app.js
  (which station anchors each job on map A).
- **Silent fallbacks:** an unknown scene draws the office, an unknown icon draws a star, an unknown sticker draws
  the engineer's gear. `tools/check.js` catches these.
- **Duplicated helpers:** `gear()` in both art files; `STR`, `S()` and `shuffle()` in both games files.
- **Three formats for text:** `B(sv, en)` objects in content, `'key':[sv, en]` in app.js `UI`, `key:[sv, en]` in
  each games file's `STR`.
- **CSS override layers:** `round3.css` and `round4.css` restyle selectors defined in the earlier files.
- **Two versions of the map and of the routes** (A and B) are both live behind a profile-menu switch; B is default.

## Recipes (as things work today)

Run `node tools/check.js` and `python3 tests/smoke.py` after each.

**Add a neighbour job** (content only):
1. Add `id: {t, sub, sec, p, r, s, fc, at, does, route}` to `NS.more` in `js/content/data.js` (new id!).
2. Link it: add the id to its parent's `nb`, and to the `j` list of workplaces where it's found (map B).
   Optionally to hobbies' `jobs` lists and to other jobs' `piv`.
3. Draw a sticker in `js/art/art2.js` (`J.<id> = …`, 100x100, white and yellow on the sector colour), or leave it:
   check.js warns, and it shows the engineer's gear until drawn.

**Add a playable job:**
1. Add it to `NS.jobs` in `js/content/data2.js` (the `J` object; same fields as an existing job). If it was a
   neighbour, it must be removed from `NS.more` (see the top of data2.js).
2. Add `NS.days[id]` with 6–9 steps in `js/content/days2.js`: moments with existing scenes (`ART._S`) and icons, and
   2–3 `{tsr: id}` steps.
3. Add its tasters to `NS.tasters` (an existing engine `g` + its settings; copy a taster that uses the same engine).
4. Link it from workplaces, hobbies, neighbours (`p`) and pivots as above. Draw its sticker and pick its `gear`.
5. A new scene: add a function to `S` in `js/art/art2.js` (400x220, gets the clock time for the sky).

**Add a taster using an existing engine:** copy a taster with the same `g` in `js/content/days2.js`, give it a new
id, change the texts (`n`, `conn`, `how`, `pro`) and the settings, and add `{tsr: '<id>'}` to a day's steps.

**Add a new game engine:** add `G.<name> = function(el, c, X, done){ … }` to `js/games/games2.js` following the
contract above, its CSS to `css/games.css`, its strings to that file's `STR`, and (if it drags) its name to `DNDG`
in app.js. Then use it from a taster.

## Tests

- `node tools/check.js`: content links and languages. Fast; run it after every content edit.
- `python3 tests/smoke.py` (about 2–3 minutes; `--quick` plays only one day): every view, station, workplace and job
  page (both map and route versions, Swedish and English), and every day played to the ticket, starting each
  taster's game. Fails on any page error, console error or "undefined"/"NaN" shown as text.
