# Notes for Claude working on Nästa Hållplats

Read `WORKFLOW.md` first: how changes go from here to the live site.
Read `ARCHITECTURE.md` next: the map of every file, the data model and recipes.

## What this is

A career-exploration game for Swedish 16–19-year-olds, in Swedish with English as the second language.
It is set on a map of Gothenburg: workplaces are small buildings on the map and jobs live in them. The tram stops
and lines are only scenery (nothing links a job to a stop). A gull rides along and has opinions. Players browse jobs, swipe through a deck, match hobbies and
scenarios to interests (RIASEC), and play "a day in the life" of a job, with short mini-games (tasters)
along the way. The tone is cheeky and warm, honest about jobs, never a verdict.

Plain files, no build step, no framework: `index.html` (shell), `css/` (9 files, loaded in order),
`js/` (5 classic scripts loaded in order by `js/boot.js`). Published on Netlify only (no Claude artifact).

- Content: `js/content/data.js` (jobs, neighbours, workplaces, hobbies, scenarios, the map's stops and lines …)
  and `js/content/days.js` (days and tasters). Each thing is defined once; no file patches another.
- Drawings (all SVG written in code): `js/art/`.
- Mini-game engines: `js/games/`.
- Everything else (state, views, routing): `js/app.js`.

## Rules

1. Start every new file with a one-line `// path: what it holds` (or `/* path: what it holds */` in CSS) comment
   and add it to ARCHITECTURE.md. A new script goes in `SCRIPTS` in `js/boot.js`, at the right place in the order;
   a new style file gets a `<link>` in `index.html` (order matters: later files override earlier ones).
2. Before every commit: `node tools/check.js` and `python3 tests/smoke.py` must both pass.
   `check.js` catches broken links between content (unknown job, workplace, scene, taster, engine…) and jobs
   that no workplace lists;
   the smoke test opens every page and plays every day in a headless browser.
3. **Never rename or remove ids** of jobs, neighbours, days, tasters, stations, workplaces, hobbies or badges,
   and never rename the localStorage keys `nh.v2` (saved progress) and `nh.lang`. (`nh.map` and `nh.routes` are
   retired: nothing reads them, don't reuse those names.)
   Saved progress points at those ids; renaming one silently loses players' progress.
   Add new things with new ids.
4. Content is Swedish first, English second: every player-visible text is `B(sv, en)` → `{sv, en}`.
   Both languages, always (`check.js` fails otherwise). UI strings in `app.js` are `'key':[sv, en]` in `UI`;
   game strings are `key:[sv, en]` in `STR` in games.js (one table for all engines: pick a key that isn't taken).
5. Pay figures, job outlooks and admission cut-offs (`cut`) are **placeholders** for now. Don't present them as
   facts and don't spend effort making them precise: admissions and grade calculations are a later phase.
6. Write for 16–19-year-olds: short, concrete, a bit funny, never preachy. Swedish that sounds like a person.

## Where this is heading

Phase 1 moved the app in unchanged. **Phase 2 is done:**
- the "round 6" files are folded into `data.js`, `days.js`, `art.js` and `games.js` (nothing patches anything);
- only one map (the buildings) and one "ways in" view are left; the profile-menu switches are gone;
- jobs are placed only through workplaces: tram stops are scenery, and there are no station pages;
- the CSS override layers are merged where that could be done without changing the look; the rest is in
  `css/overrides.css`, which loads last.

Planned next (don't do these unasked, but don't build against them either):

- **Phase 3:** the profession becomes the unit. One folder per profession (`content/professions/<id>/`) with
  `profession.json` always (a neighbour job is just this file) and, for playable ones, `day.json`, `tasters.json`
  and a sticker. A profession declares which workplaces and hobbies it belongs to; the app builds the reverse
  lookups. A profession without a drawing shows a default sticker in its sector colour (check.js warns).
  JSON so that non-developers (counsellors, teachers) can edit texts, pay, routes and pivots with a guide.
- **Phase 4:** split `app.js` into views (map, job, day, swipe, hobbies, scenarios, overview, gull) and core
  (state, i18n, router); one game engine per file with its own CSS (placing what's left in `css/overrides.css`,
  checking each view by eye); one format for UI strings.
