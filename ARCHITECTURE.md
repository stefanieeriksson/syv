# How Nästa Hållplats is built

A one-page map. If you are about to change something, find it here first.

Plain files, no build step, no framework. `js/boot.js` loads 5 classic scripts in a fixed order. Every script's
top-level names are shared through `window`: the content files fill `window.NS`, the art files `window.ART`,
the game file `window.GAMES`, and `app.js` uses all three. Nothing patches anything: each thing is defined in
one place.

## The map

```
index.html              The page shell: header (gull button, wordmark, tabs, profile), #view, #toast.
                        Links the 9 style files in order and loads js/boot.js. No game code in here.
css/                    Loaded in this order; later files win when two rules are equally specific.
  base.css              The design brief (voice, idea, picture) as a comment, colour tokens, base page styles.
  header.css            Top bar: gull, destination-sign wordmark, nav, profile menu.
  shared.css            Shared blocks: hero, cards, chips, buttons, stickers, the gull's speech bubble.
  map.css               The tram map with its workplace buildings, the tooltip, the workplace page.
  job.css               The job page: hero, facts, ways in (journey planner), pivots, branches, the grade calculator.
  day.css               The day player: moments, choices, meters, rating, the tram ticket.
  games.css             The taster mini-games (all engines) and drag and drop.
  pages.css             Swipe, hobbies, scenarios, overview and the gull page.
  overrides.css         Older overrides that must load last: what phase 2 could not merge into the files above
                        without changing how something looks (see its header). Phase 4 places them by hand.
js/
  boot.js               Loads the scripts below, in order (SCRIPTS).
  content/
    data.js             B(sv, en) and window.NS: sectors, tram stops and lines (only drawn on the map), route types,
                        the 16 playable jobs, engineer branches (NS.engBranches, NS.dayJob), the neighbour jobs,
                        work styles, RIASEC, hobbies, scenarios, gull gear/levels/badges/lines, workplaces.
    days.js             NS.days (a day in the life per playable job, plus the two engineer branch days) and
                        NS.tasters (54 tasters). Small builders at the top (C, BN, IT, …) keep the later entries short.
  art/
    art.js              window.ART: job stickers (100x100), sky by clock time, scene backdrops (400x220), icons (24x24),
                        forecast icons, the gull (with gear), workplace buildings (60x60).
  games/
    games.js            window.GAMES: the 32 taster engines, their strings (STR) and helpers; GAMES._S is the string
                        lookup; drag and drop at the end.
  app.js                The app, one block: language and UI strings, saved state, interest profile (RIASEC fit),
                        XP/gear/badges/gull talk, the views (map, workplace, job, ways in, pivots, day player, swipe,
                        hobbies, scenarios, overview, gull page), header and profile menu, routing and boot.
tools/
  check.js              Content checker: every id that something points to exists; every text has sv and en.
  serve.sh              Serve the folder locally (http://localhost:8000).
tests/
  smoke.py              Opens every page and plays every day in headless Chromium; runs check.js first.
netlify.toml            How Netlify publishes: copies index.html, css/ and js/ into dist/.
.github/workflows/check.yml   Runs check.js and smoke.py on every push and pull request.
```

## How loading works

`index.html` links the CSS and runs `js/boot.js`, which adds the 5 scripts with `async = false`: they download in
parallel but run strictly in list order. `app.js` runs last and starts the game straight away (`start()`):
it reads saved progress, draws the header, listens to `hashchange` and draws the view for the current hash.

## How data flows

- **Content** is plain objects on `window.NS`. Texts are `{sv, en}` made with `B(sv, en)`; `tx(v)` in app.js picks
  the current language.
- **State** is one object `S` in app.js, saved to localStorage `nh.v2` after every change (`save()`). It keys
  everything by id: `S.days[dayId]`, `S.rate[dayId]`, `S.enj[tasterId]`, `S.sw[jobId]` (swipes), `S.seen`, `S.hob`,
  `S.sc`, `S.badges`, `S.gear`. Hence: never rename ids.
- **Routing** is the URL hash: `#map`, `#map-<jobId>` (map showing one job), `#swipe`, `#hobbies`, `#scenarios`,
  `#overview`, `#pet`, `#wp-<workplaceId>`, `#job-<jobId>`, `#day-<dayId>`. `route()` in app.js
  picks the view; each view is a function returning HTML (`vMap`, `vJob`, `vDay` …) plus a `bind…` for events.
- **Settings:** `nh.lang` (sv/en). `nh.map` and `nh.routes` are retired (they chose between two versions of the map
  and the routes; only one of each is left). Old browsers may still have them; nothing reads them.

## The data model (window.NS)

| Key | What it holds |
|---|---|
| `sectors` | id → `{c: colour, d: dark ink, n: name}`. Colours every sticker, card and hero. |
| `stations` | Tram stops, **only drawn on the map**: `{id, name, x, y (1000x700 map), lx, ly, ta (label placement)}`. Nothing else points at them except the lines. |
| `lines` | Tram lines: `{c: colour, n: number, p: [station ids in order]}`. |
| `routeTypes` | Kinds of study route on job pages: id → `{c, n}` (uni, komvux, yh, switch …). |
| `jobs` | **Playable jobs** (have a day). See below. |
| `more` | **Neighbour jobs** (content only, no day). See below. |
| `styleNames` | Work styles (`people`, `things`, `data`, `ideas`, `desk`, `moving` …) → name. |
| `riasec` | R I A S E C → `{n, d, c}`. Every choice, hobby and scenario answer nudges the player's profile. |
| `hobbyGroups`, `hobbies` | Hobbies page: `{id, g: group, n, sk: skills shown, up: level-up tip, jobs: [job ids], r, gear, joke}`. |
| `scenarios` | Scenarios page: `{q, ic: icon, o: [[answer, RIASEC letter, icon], …]}`. |
| `gear`, `levels`, `badges`, `petLines` | The gull: wearable gear (`{slot, n}`), level names, badges (`{id, n, d, c}`), what it says. |
| `workplaces` | Buildings on the map: `{id, x, y, n, ty: building type (a drawing in `ART._T`), sec, d, j: [job ids], g: 1 if it's an example of a kind of place}`. This is how jobs are placed: every job and neighbour must be in at least one `j`. |
| `engBranches` | The engineer branches shown on the Ingenjör page: `{id, t, sub, sec, art, day, does, emp …}`. |
| `dayJob` | Days that belong to a job but aren't the job's own day: id → `{base: job id, t, art, sub, gear, r}`. |
| `days` | id (a job id or a dayJob id) → `{who, steps: [...]}`. |
| `tasters` | id → `{g: engine, n: name, conn: how it connects to your life, how: instructions, pro: what a pro would do, …engine settings}`. |

**A playable job** (`NS.jobs[id]`): `t` title (Swedish, used in both languages), `sub` subtitle, `sec` sector,
`art` sticker id (defaults to the job id), `r` RIASEC code (e.g. "SAE"), `s` work styles, `gear` the gull's gear for
this job, `fc` outlook (sun/cloud/crowded, placeholder), `does`, `pay`, `hours`, `req` (placeholders), `routes` study routes `[{k: route type, stops: [{y: year, l, gate, sc}], endB}]`,
`nb` neighbour job ids, `cut` an example admission cut-off `{n, v}` (placeholder) for the calculator, `nocalc` hide
the calculator, `piv` "same training, other doors" `{edu, p: [{to: job id, t: title if not a job, e: 0 nothing
extra / 1 a course or two / 2 a longer top-up, x}]}`, and optional `grow`, `perk`, `branchNote`.

**A neighbour job** (`NS.more[id]`): `t`, `sub`, `sec`, `p` parent playable job, `r`, `s`, `fc`, `does`,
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

## Current quirks (to be fixed in phases 3–4, see CLAUDE.md)

- **A profession is spread out:** its entry in `data.js`, workplaces' `j` lists, hobbies' `jobs` lists, its day and
  tasters (`days.js`), its sticker (`art.js`). Phase 3 gives each profession its own folder.
- **Silent fallbacks:** an unknown scene draws the office, an unknown icon draws a star, an unknown sticker draws
  the engineer's gear. `tools/check.js` catches these.
- **Three formats for text:** `B(sv, en)` objects in content, `'key':[sv, en]` in app.js `UI`, `key:[sv, en]` in
  `STR` in games.js.
- **CSS:** `css/overrides.css` still overrides rules in the earlier files (it holds what phase 2 could not merge
  without changing the look); a few selectors are therefore styled in two places.

## Recipes (as things work today)

Run `node tools/check.js` and `python3 tests/smoke.py` after each.

**Add a neighbour job** (content only):
1. Add `id: {t, sub, sec, p, r, s, fc, does, route}` to `NS.more` in `js/content/data.js` (new id!).
2. Place it: add the id to the `j` list of at least one workplace in `NS.workplaces` (check.js fails otherwise),
   and to its parent's `nb`. Optionally to hobbies' `jobs` lists and to other jobs' `piv`.
3. Draw a sticker in `js/art/art.js` (`<id>: SH + '…'` in the `J` stickers, 100x100, white and yellow on the sector
   colour), or leave it: check.js warns, and it shows the engineer's gear until drawn.

**Add a playable job** (everything in one entry per file, no patching):
1. Add it to `NS.jobs` in `js/content/data.js` (same fields as an existing job). If it was a neighbour, move it:
   delete its `NS.more` entry (keep the id).
2. List it in the `j` of its workplaces and in hobbies' `jobs`; point neighbours (`p`) and pivots at it as needed.
3. Add `NS.days[id]` with 6–9 steps in `js/content/days.js`: moments with existing scenes (`ART._S`) and icons, and
   2–3 `{tsr: id}` steps. `C(sv, en, icon, effects, letter, reply sv, reply en)` builds a choice.
4. Add its tasters to `NS.tasters` (an existing engine `g` + its settings; copy a taster that uses the same engine).
5. Draw its sticker (`J` in `js/art/art.js`) and pick its `gear`. A new scene is a function in `S` in `art.js`
   (400x220, gets the clock time for the sky; `skyRect`, `win` and `floor` help).

**Add a taster using an existing engine:** copy a taster with the same `g` in `js/content/days.js`, give it a new
id, change the texts (`n`, `conn`, `how`, `pro`) and the settings, and add `{tsr: '<id>'}` to a day's steps.

**Add a new game engine:** add `G.<name> = function(el, c, X, done){ … }` to `js/games/games.js` following the
contract above, its CSS to `css/games.css`, its strings to `STR` (new keys only: check the name isn't taken), and
(if it drags) its name to `DNDG` in app.js. Then use it from a taster.

## Tests

- `node tools/check.js`: content links and languages. Fast; run it after every content edit.
- `python3 tests/smoke.py` (about 2–3 minutes; `--quick` plays only one day): every view, workplace and job page
  (Swedish and English), and every day played to the ticket, starting each
  taster's game. Fails on any page error, console error or "undefined"/"NaN" shown as text.
