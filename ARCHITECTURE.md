# How Framtidskompassen is built

A one-page map. If you are about to change something, find it here first.

Plain files, no build step, no framework. The **content** is data files in `content/` (JSON, plus SVG stickers): one
folder per profession, and `content/world/` for everything else. The **code** is in `js/`: `js/boot.js` has
`js/content.js` read the content and build `window.NS` (and `window.STICKERS`), then loads 3 classic scripts in a fixed
order. Their top-level names are shared through `window`: the art file fills `window.ART`, the game file
`window.GAMES`, and `app.js` uses all of them. Nothing patches anything: each thing is defined in one place.

## The map

```
index.html              The page shell: header (gull button, wordmark, tabs, profile), #view, #toast.
                        Links the 15 style files in order and loads js/boot.js. No game code in here.
css/                    Loaded in this order; later files win when two rules are equally specific.
  base.css              The design brief (voice, idea, picture) as a comment, colour tokens, base page styles.
  header.css            Top bar: gull, destination-sign wordmark, nav, profile menu.
  shared.css            Shared blocks: hero, cards, chips, buttons, stickers, the gull's speech bubble.
  job.css               The job page: hero, facts, who it suits, ways in, pivots, branches, the grade calculator.
  day.css               The day player: moments, choices, meters, rating, the tram ticket.
  games.css             The taster mini-games (the original engines) and drag and drop.
  games2.css            The engines in js/games/more.js.
  pages.css             Swipe, hobbies, scenarios, overview and the gull page.
  overrides.css         Older overrides that must load last: what phase 2 could not merge into the files above
                        without changing how something looks (see its header). Phase 4 places them by hand.
  explore.css           The revamp's pages (and the job page's "getting in" box, Översikt 1, the star buttons, Vägen dit's programme stars): Nu (about me), the Utforska tabs, the job-family graph with its areas.
  summary.css           The summary at the top of Översikt 2 (js/summary.js), and the stars of a played day.
  jobtop.css            The job page: its look (.jp) and the middle of it (js/jobtop.js).
  nextdoor.css          The job page's neighbours: the filter and the list (js/nextdoor.js).
  families.css          Yrkesfamiljer for phones, versions 2, 4, 5 and 6 (js/families.js).
  yh.css                The YH page (js/yh.js).
  welcome.css           The Settings menu (show/hide display alternatives), the round 1 2 3 pickers, and the welcome popup.
  nu.css                Kompass version 3 (/nu/v3, js/nu.js): your wall.
  nu3.css               Kompass versions 3a, 3b, 3c: 3's wall restyled under a wrapper class, layout untouched.
  nu0.css               Kompass versions 0a, 0b, 0c: 0 (app.js) restyled under a wrapper class; only the pickers change.
  nu999.css             Kompass /nu/v999: an old try, kept only as a reference.
  nu0d.css              Kompass 0d, 0e, 0f (js/nu0.js): the compass hexagon, the gull, and the three layouts (all scoped under .k0).
  nu3d.css              Kompass 3d, 3e, 3f: 3's wall restyled with the gull sticker and the compass; gallery, concrete and tape, felt.
brand/                  The brand board (/brand): for us, on the preview and locally, never in the live build (netlify.toml). English only.
  index.html            Its shell. Links the game's style files in the game's order (the samples are the game's own markup) and js/unify.js.
  brand.css             Its own look: neutral grey, white panels, black text, yellow for what is unified.
  brand.js              Every element type with each page's version as a sample (V), in categories (CATS) with toggle filters, Design me (presets, corners, border, colours),
                        unify on a page's look / Design me / none, Export and Import JSON (format shown on the page). Reads the looks from the samples.
review/                 The review page (/review): for us, laptop only, on the preview and locally, never in the live build (netlify.toml).
  index.html            Its shell. Loads js/content.js and none of the game's other scripts or styles.
  review.css            Its styles.
  reviewed.json         The review so far (same format as an export). Update it when her changes have been made.
  review.js             Filters are toggles, several at a time, never dropdowns. Professions with their facts, and their relations by job, as a table and as a matrix; a status and
                        a comment on each; relations can be added, changed and removed. Changes no content: it is saved in
                        the browser (nh.review, view settings in nh.review.view) and exported / imported as one JSON file. graph() repeats
                        famLinks()'s rule from js/app.js.
content/                The game's content, as files anyone can edit (see docs/adding-a-profession.md).
  professions/
    index.json          Every profession id, in order: the 16 playable ones, then the 43 neighbour jobs. This order is
                        NS.jobs / NS.more order, which the swipe deck shuffles and workplace/hobby lists follow.
    <id>/profession.json  One profession (docs/profession-schema.md). "playable": true/false.
    <id>/day.json       Playable only: its day in the life.
    <id>/tasters.json   Playable only: the tasters its day(s) use.
    <id>/sticker.svg    Its drawing, if profession.json names it in "sticker".
    ingenjor/           Also holds the engineer branches ("branches", "branchDays" in profession.json),
                        day-ingbygg.json, day-ingkemi.json and the branch stickers (sticker-<branch>.svg).
  admissions/
    match.json          Which UHR programmes lead to which professions (job id -> name patterns).
    programs.json       Made by tools/build_admissions.py from UHR's statistics: autumn terms, urval 2, BI/BII/HP
                        cut-offs per programme, with city, region and matched jobs. Loaded by js/gap.js when needed.
    map.json            Made by tools/build_map.js: Sweden's outline (Natural Earth) and x,y for every study town
                        (GeoNames), for the map mode in Vägen dit.
    match_yh.json       Which YH programmes lead to which professions (job id -> name patterns).
    yh.json             Made by tools/build_yh.py from Skolverket's Susa-navet: every full yrkeshögskola programme with
                        school, towns, regions, points, starts, entry requirements and matched jobs. Loaded by js/yh.js when needed.
    req.json            Made by tools/build_req.py from Skolverket's Susa-navet: entry requirements and school page per university
                        programme code (js/way.js, versions 3 to 5).
  world/<key>.json      One file per NS key: sectors, stations, lines, routeTypes, styleNames, riasec,
                        hobbyGroups, hobbies, topics, scenarios, gear, levels, badges, petLines, workplaces, regions.
js/
  unify.js              window.UNIFY: the brand board's choices (nh.brand), one look per element type across the game, as generated CSS
                        (TYPES: each type's selectors on every page). Preview and local only. Loaded in the <head> of index.html (not by boot.js)
                        so a unified look is there from the first paint; updates live when /brand changes in another tab.
  look.js               window.LOOK: which version of a page the address asks for (/nu/v3a), the welcome screen's background (nh.wbg),
                        and whether their pickers show (nh.alts). Loaded first by boot.js so hidden pickers never flash.
  boot.js               Has js/look.js run, then js/content.js read content/, then loads the scripts below, in order (SCRIPTS).
  content.js            The content loader (browser and node): reads the files, builds window.NS in the shape the
                        app uses and window.STICKERS (sticker id -> SVG); fills in the reverse links.
  analytics.js          window.pageView(view, id): sends each view, day and taster to Google Analytics as a page view
                        (/map, /job/<id>, /day/<id>, /taster/<id> …). Does nothing unless gtag is loaded (live site only).
  art/
    art.js              window.ART: job stickers (A.job, from window.STICKERS, with a placeholder for missing ones),
                        sky by clock time, scene backdrops (400x220), icons (24x24), forecast icons, the gull
                        (with gear). (The workplace buildings went with the map, Dec 2026.)
  games/
    more.js             Seventeen more engines (check, body, rehab, floorplan, data, post, treaty, booking, teeth, threshold, gel, signal, curve, lens, source, ecg, register), added to window.GAMES (Dec 2026).
    games.js            window.GAMES: the original taster engines, their strings (STR) and helpers; GAMES._S is the string
                        lookup; drag and drop at the end.
  nu.js                 window.nuView / nuAfter: Kompass (#nu) as your wall: versions 3, 3a, 3b, 3c (3 restyled, icons instead of emoji) and 999 (an old try,
                        kept as a reference). app.js draws 0, 0a, 0b, 0c and hands over a ctx; every version reuses app.js's buttons (data-sc, data-h, data-fut,
                        data-nus, #rescen), so saving and matching are the same. nuAfter lets bars move from their old value.
  nu0.js                window.nu0View / nu0Hex: Kompass 0d, 0e, 0f, new takes on 0 with the compass hexagon and the gull; nu0Hex draws the compass for 3d to 3f.
  jobtop.js             window.jobVer: the middle of the job page (pay, hours, outlook, need, getting in, ways in) in three layouts: 4 rows (default), /jobb/v1 boxes, /jobb/v2 halves.
  summary.js            window.overSum: "Du, så här långt" at the top of Översikt 2 (/overview/v2): what the game knows about the player.
  nextdoor.js           window.nextDoor: the job page's "Grannar till": what the jobs share as a filter ("Any" clears it), rows with what there is more of.
  families.js           window.famVer: Yrkesfamiljer for phones, versions on their own address: /familjer/v2 areas that unfold,
                        v4 one job at a time, v5 a list of areas and a map of the one you pick, v6 the same with a map of the areas first. app.js hands over a ctx (famCtx) and draws the graph for v1.
  gap.js                window.gapView: Vägen dit: meritvärde and högskoleprov (saved in S.mv, S.hp) against real
                        admission cut-offs (content/admissions/programs.json), filters (region, area, job, search),
                        verdicts Säker / På gränsen / Under / Alla kom in, 3-year range, 7-year trend.
  yh.js                 window.yhView: the YH programmes, a tab in Vägen dit version 1: grouped by job, filters, requirements and links.
  way.js                window.wayView: Vägen dit versions 1 to 5 (/vagen/v1 to v5): 1 University (gap.js) and YH (yh.js) as two tabs, 2 both in
                        one list per job with shared filters, 3 the same with each programme's entry requirements in the row, 4 with sorts
                        for grades and högskoleprovet and YH on its own by what it asks for, 5 (default) the same with the YH filter folded.
  app.js                The app, one block: language and UI strings, saved state, interest profile (RIASEC fit),
                        XP/gear/badges/gull talk, the views (job, ways in, pivots, day player, swipe,
                        hobbies, scenarios, overview, gull page), header and profile menu, routing and boot.
docs/
  adding-a-profession.md  Step-by-step guide to adding or changing a profession, for anyone.
  profession-schema.md  Every field of profession.json, day.json and tasters.json, and the sticker style.
  profession-template/  A blank neighbour-job profession.json to copy.
tools/
  check.js              Content checker: the content/ files are valid and complete, every id that something points to
                        exists, every text has sv and en. Reports problems by file.
  load.js               Loads the game's content, art and games in node, the way the page does (for check.js and
                        the smoke test).
  fetch_uhr.py          Fetches UHR's public admission statistics as CSV (runs on GitHub Actions, branch data/uhr only).
  build_map.js          Makes content/admissions/map.json (run again when new study towns appear).
  build_admissions.py   Turns those CSV files into content/admissions/programs.json and reports unmatched programmes.
  build_yh.py           Turns the raw YH files from the data/yh branch into content/admissions/yh.json.
  build_req.py          Turns the raw university files from the data/yh branch into content/admissions/req.json.
  build_outlook.py      Turns Arbetsförmedlingens Yrkesbarometer from the data/yh branch into content/world/outlook.json (job outlooks).
  serve.sh              Serve the folder locally (http://localhost:8000).
tests/
  smoke.py              Opens every page and plays every day in headless Chromium; runs check.js first.
netlify.toml            How Netlify publishes: copies index.html, css/, js/ and content/ into dist/.
.github/workflows/check.yml   Runs check.js on pushes to main and on pull requests (not the smoke test).
```

## How loading works

`index.html` links the CSS and runs `js/boot.js`. Boot loads `js/content.js` and calls `NH_CONTENT.build(read)`, where
`read` fetches a file under `content/`: first `professions/index.json` and the `world/` files, then every
`profession.json`, then the files each profession declares (its days, tasters and sticker; nothing is probed, so a
missing optional file never shows up as a 404). That is about 190 small requests in three rounds; locally the game is
ready in about a second. The loader then builds `window.NS` and `window.STICKERS`, and boot adds the 3 scripts with
`async = false` (downloaded in parallel, run in list order). `app.js` runs last and starts the game straight away
(`start()`): it reads saved progress, draws the header, listens to `hashchange` and draws the view for the hash.
If a content file is missing or isn't valid JSON, the page says which one, and so does the console.

Because the content is fetched, the page must be served over http: `tools/serve.sh` locally, Netlify live. Opened as
a `file://` page, the browser refuses to read the content files.

**What the loader builds** (so the app's code didn't have to change): `NS.jobs` (playable professions) and `NS.more`
(neighbours), in `index.json` order, each with the fields of its `profession.json` except the loader's own
(`playable`, `hobbies`, `sticker`, `branches`, `branchDays`); `workplaces` stays on the job (no longer shown in the app; the job page and swipe used to
card use it, via `wpsFor`). `NS.engBranches` and `NS.dayJob` come from `branches` / `branchDays` (with `base` set to the
profession). `NS.days`: every main day in profession order, then the branch days. `NS.tasters`: all `tasters.json`
merged. Each workplace's `j` and each hobby's `jobs` are filled in from the professions that list them, in profession
order.

## How data flows

- **Content** is plain objects on `window.NS`, built from `content/` at boot. Texts are `{sv, en}`; `tx(v)` in app.js
  picks the current language.
- **State** is one object `S` in app.js, saved to localStorage `nh.v2` after every change (`save()`). It keys
  everything by id: `S.days[dayId]`, `S.rate[dayId]`, `S.enj[tasterId]`, `S.sw[jobId]` (swipes), `S.seen`, `S.hob`,
  `S.sc`, `S.badges`, `S.gear`. Hence: never rename ids.
- **Routing** (revamp, try/revamp): `#nu` (Kompass, was "Om mig": scenarios, hobbies and "and then what?" in `S.fut`), `#familjer`,
  `#swipe` (the two Utforska tabs), `#overview` (Översikt / Overview, its own menu item), `#vagen` (Vägen dit; `#yh` opens its YH tab) (`#merit`, the old calculator page, now lands on `#vagen`). `#map…`, `#wp-…`, `#hobbies` and `#scenarios` now
  redirect (the map and the workplace pages were removed from the app in Dec 2026; their data stays in content/). Before the revamp: `#map`, `#map-<jobId>` (map showing one job), `#swipe`, `#hobbies`, `#scenarios`,
  `#overview`, `#pet`, `#wp-<workplaceId>`, `#job-<jobId>`, `#day-<dayId>`. `route()` in app.js
  picks the view; each view is a function returning HTML (`vMap`, `vJob`, `vDay` …) plus a `bind…` for events.
- **Analytics:** Google Analytics (`G-KGDQT8Z060`) is loaded by an inline script in `index.html`'s `<head>`, only when
  the page is not on localhost (so never locally or in the tests). `route()` and `startGame()` in app.js call
  `window.pageView`, which sends a page view with a made-up path per activity: `/map`, `/swipe`, `/hobbies`,
  `/scenarios`, `/overview`, `/gull`, `/job/<id>`, `/day/<id>`, `/taster/<id>`. The address bar is
  not changed. The smoke test checks with a stand-in gtag that every view, day and taster sends one.
- **Settings:** `nh.lang` (sv/en); `nh.brand` (the brand board's choices, js/unify.js, preview only); `nh.alts`, `nh.wbg` (display alternatives, js/look.js; `nh.test`, `nh.nuv`, `nh.famv`, `nh.jobv`, `nh.skin`, `nh.topv`, `nh.wel` and `nh.wayv` are retired). `S.learn` = Nyfiken på topics (ids), `S.none` = steps answered with "none of these" ({hob, learn}). `S.pin` = starred jobs ({jobId: 1}), `S.pinp` = starred programmes in Vägen dit ({programme code: 1}). `S.wel` = the welcome popup
  has been seen. `nh.map` and `nh.routes` are retired (they chose between two versions of the map
  and the routes; only one of each is left). Old browsers may still have them; nothing reads them.

## The data model (window.NS)

Where each key comes from: `content/world/<key>.json`, except `jobs`, `more`, `engBranches`, `dayJob`, `days` and
`tasters`, which come from the profession folders (see above). The fields of a profession are described in detail in
[docs/profession-schema.md](docs/profession-schema.md).

| Key | What it holds |
|---|---|
| `sectors` | id → `{c: colour, d: dark ink, n: name}`. Colours every sticker, card and hero. |
| `stations` | Tram stops, **only drawn on the map**: `{id, name, x, y (1000x700 map), lx, ly, ta (label placement)}`. Nothing else points at them except the lines. |
| `lines` | Tram lines: `{c: colour, n: number, p: [station ids in order]}`. |
| `routeTypes` | Kinds of study route on job pages: id → `{n}` (uni, uni2, yh, voc). |
| `jobs` | **Playable jobs** (have a day). See below. |
| `more` | **Neighbour jobs** (content only, no day). See below. |
| `styleNames` | Work styles (`people`, `things`, `data`, `ideas`, `desk`, `moving` …) → name. |
| `riasec` | R I A S E C → `{n, d, c}`. Every choice, hobby and scenario answer nudges the player's profile. |
| `hobbyGroups`, `hobbies` | Hobbies page: `{id, e: emoji (the Kompass variants' tiles and stickers), g: group, n, sk: skills shown, up: level-up tip, r, gear, joke}`, plus `jobs: [job ids]` filled in from the professions' `hobbies`. |
| `scenarios` | Scenarios page: `{q, ic: icon, o: [[answer, RIASEC letter, icon], …]}`. |
| `gear`, `levels`, `badges`, `petLines` | The gull: wearable gear (`{slot, n}`), level names, badges (`{id, n, d, c}`), what it says. |
| `regions` | The six regions for Vägen dit and "where do you live": `{id, n, cities: [city names]}`. |
| `educations` | The educations Overview groups jobs by, in order: `{id, sec: area (the colour), n}`. Each profession's `edu` points at them. |
| `topics` | Nyfiken på (Kompass): `{id, e: emoji, n, r: RIASEC letters (count in the match like a hobby), sec: job areas it points to}`. |
| `workplaces` | Kept, not shown in the app (Dec 2026). Was: buildings on the map: `{id, x, y, n, ty: building type, sec, d, g: 1 if it's an example of a kind of place}`, plus `j: [job ids]` filled in from the professions' `workplaces`. This is how jobs are placed: every profession must list at least one workplace. |
| `engBranches` | The engineer branches shown on the Ingenjör page: `{id, t, sub, sec, art, day, does, emp …}`. From `branches` in `content/professions/ingenjor/profession.json`. |
| `dayJob` | Days that belong to a job but aren't the job's own day: id → `{base: job id, t, art, sub, gear, r}`. From `branchDays` (Ingenjör's Byggingenjör and Kemiingenjör days). |
| `days` | id (a job id or a dayJob id) → `{who, steps: [...]}`. |
| `tasters` | id → `{g: engine, n: name, conn: how it connects to your life, how: instructions, pro: what a pro would do, …engine settings}`. |

**A playable job** (`NS.jobs[id]`, from `content/professions/<id>/profession.json` with `"playable": true`): `t` title, `sub` subtitle, `sec` sector,
`art` sticker id (defaults to the job id), `r` RIASEC code (e.g. "SAE"), `s` work styles, `gear` the gull's gear for
this job, `yb` its occupation(s) in the Yrkesbarometer (the outlook itself is added as `outlook` from `content/world/outlook.json`), `does`, `pay`, `hours`, `req` (placeholders), `routes` study routes `[{k: route type, stops: [{y: year, l, gate, sc}], endB}]`,
`nb` neighbour job ids, `cut` an example admission cut-off `{n, v}` (placeholder) for the calculator, `nocalc` hide
the calculator, `piv` "same training, other doors" `{edu, p: [{to: job id, t: title if not a job, e: 0 nothing
extra / 1 a course or two / 2 a longer top-up, x}]}`, and optional `grow`, `perk`, `branchNote`. Both kinds also have
`workplaces` (ids, main one first).

**A neighbour job** (`NS.more[id]`, `"playable": false`): `t`, `sub`, `sec`, `p` parent playable job, `r`, `s`, `fc`, `does`,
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

## Current quirks (to be fixed in phase 4, see CLAUDE.md)

- **Field names are short** (`t`, `sec`, `r`, `s`, `fc`, `piv` …): the JSON keeps the names the code has always used,
  so the code and the files speak the same language. docs/profession-schema.md explains each one.
- **Silent fallbacks:** an unknown scene draws the office and an unknown icon draws a star. `tools/check.js` catches
  both. A missing sticker shows a deliberate placeholder (the initials) and check.js warns.
- **Three formats for text:** `{sv, en}` objects in content, `'key':[sv, en]` in app.js `UI`, `key:[sv, en]` in
  `STR` in games.js. A few UI strings are left over from removed views (e.g. `j.exL`).
- **CSS:** `css/overrides.css` still overrides rules in the earlier files (it holds what phase 2 could not merge
  without changing the look); a few selectors are therefore styled in two places.

## Recipes

Run `node tools/check.js` after each (the smoke test only with Stefanie's permission). The full, plain-language version of the
profession recipes is [docs/adding-a-profession.md](docs/adding-a-profession.md).

**Add a neighbour job** (content only): a new folder `content/professions/<new id>/` with a `profession.json`
(`"playable": false`, copy `docs/profession-template/profession.json`), its id at the end of
`content/professions/index.json`, at least one workplace in `workplaces`. Optionally its parent's `nb`, hobbies,
other jobs' `piv`. Without `sticker.svg` it shows its initials (check.js warns).

**Make a profession playable:** set `"playable": true` and add the playable fields (`gear`, `pay`, `hours`, `req`,
`routes`, `nb`, `cut`, `piv`), then `day.json` (6–9 steps: moments with existing scenes and icons, and 2–3
`{tsr: id}` steps) and `tasters.json` (those tasters). The id stays the same. A new scene is a function in `S` in
`js/art/art.js` (400x220, gets the clock time for the sky; `skyRect`, `win` and `floor` help).

**Add a taster using an existing engine:** copy a taster with the same `g` (docs/profession-schema.md lists which
taster uses which engine) into the profession's `tasters.json` under a new id, change the texts (`n`, `conn`, `how`,
`pro`) and the settings, and add `{"tsr": "<id>"}` to a step in its `day.json`.

**Add a sticker:** `content/professions/<id>/sticker.svg` (100x100, white and yellow on the sector colour,
`currentColor` for the sector ink, a shadow ellipse at the bottom; only what's inside `<svg>` is used) and
`"sticker": "sticker.svg"` in `profession.json`. Copy an existing one to start.

**Add a workplace or hobby:** an entry in `content/world/workplaces.json` / `hobbies.json` (new id), then list it
in the professions found there (`workplaces` / `hobbies` in their `profession.json`).

**Add a new game engine:** add `G.<name> = function(el, c, X, done){ … }` to `js/games/games.js` following the
contract above, its CSS to `css/games.css`, its strings to `STR` (new keys only: check the name isn't taken), and
(if it drags) its name to `DNDG` in app.js. Then use it from a taster.

**Add a new kind of content** (a new world file): add the key to `WORLD` in `js/content.js` and to `NS` there, and
create `content/world/<key>.json`.

## Tests

- `node tools/check.js`: the content files, their links and languages. Fast; run it after every content edit.
- `python3 tests/smoke.py`, only with Stefanie's permission (about 2–3 minutes; `--quick` plays only one day): every view, workplace and job page
  (Swedish and English), and every day played to the ticket, starting each
  taster's game. Fails on any page error, console error or "undefined"/"NaN" shown as text.
