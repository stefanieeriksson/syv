**STOP: no coding before Stefanie has said OK (her rule, carried over from Språkvind, Dec 2026). This wins over everything else in this repo.**

- Starting to code needs her clear OK in the chat for that piece of work: editing files, commits, pushes and branches,
  however small. An idea, a question or "can we…" is not an OK: discuss it, ask, then wait. Her OK covers what was agreed
  and nothing more.
- Background coding (agents, forks, subagents, scheduled jobs) without her OK is just as forbidden.
- **Test only what is necessary.** Only what the change touched; never what she says is already tested.
  Layout, theme, colours, design, texts and docs: no tests at all, she looks at them on the preview.
  `python3 tests/smoke.py` **never runs without her permission**, not parts of it either. `node tools/check.js` only when
  content files changed. A quick `node --check` of a changed script is fine.
- **Never write a test for a display alternative** (the 1 2 3 pickers, see below): we are still working out
  how they should behave. Tests come when one is locked in.
- **Don't lie:** never say something is pushed, merged or on `main` without checking (`git fetch`, look at the remote).
  Show the push output.
- She works in English on the preview, but the game is for Swedish students: Swedish stays first in every text.

# Notes for Claude working on Framtidskompassen

Read `WORKFLOW.md` first: how changes go from here to the live site.
Read `ARCHITECTURE.md` next: the map of every file, the data model and recipes.

## What this is

The game is called **Truten.nu** (the same name in both languages). Before that it was *Framtidskompassen*,
*Vad passar mig?* (the Netlify address keeps that name) and, first of all, *Nästa Hållplats*: the localStorage keys (`nh.v2`, `nh.lang`) keep the old name's initials on purpose, and the
window names `NH_CONTENT`, `NH_COVERAGE` too. Never rename the keys. "Nästa hållplats" inside the tram mini-game and in the gull's
lines means "next stop" and is not the app's name.

A career-exploration game for Swedish 16–19-year-olds, in Swedish with English as the second language.
It used to be set on a map of Gothenburg with workplaces as buildings; the map and the workplace links were removed from
the app in Dec 2026 (the data stays in `content/world/` and the professions' `workplaces`, and `check.js` still checks it). A gull rides along and has opinions. Players browse jobs, swipe through a deck, match hobbies and
scenarios to interests (RIASEC), and play "a day in the life" of a job, with short mini-games (tasters)
along the way. The tone is cheeky and warm, honest about jobs, never a verdict.

Plain files, no build step, no framework: `index.html` (shell), `css/` (9 files, loaded in order), `content/`
(the content as JSON and SVG files) and `js/` (the loader plus 3 classic scripts, loaded by `js/boot.js`).
Published on Netlify only (no Claude artifact). The page fetches its content, so run it with `tools/serve.sh`
(opening `index.html` as a file won't work).

- **Professions** are the unit: one folder each in `content/professions/<id>/` with `profession.json` (always; a
  neighbour job is just this file), and for playable ones `day.json` and `tasters.json`, plus `sticker.svg`.
  A profession lists its own `workplaces` and `hobbies`; the reverse links are built by the loader.
  Field reference: `docs/profession-schema.md`. Guide for anyone: `docs/adding-a-profession.md`.
- **Everything else** (sectors, map stops and lines, workplaces, hobbies, scenarios, the gull's gear and badges):
  `content/world/<key>.json`.
- `js/content.js` reads all of it and builds `window.NS` in the shape the app uses (see ARCHITECTURE.md).
- Drawings (scenes, icons, gull, buildings; SVG written in code): `js/art/art.js`. Stickers are the SVG files above.
- Mini-game engines: `js/games/`.
- Google Analytics: page views only, one per view, day and taster, on the live site only (`js/analytics.js`).
- Everything else (state, views, routing): `js/app.js`.

## Rules

1. Start every new file with a one-line `// path: what it holds` (or `/* path: what it holds */` in CSS) comment
   and add it to ARCHITECTURE.md. A new script goes in `SCRIPTS` in `js/boot.js`, at the right place in the order;
   a new style file gets a `<link>` in `index.html` (order matters: later files override earlier ones).
   Content files (JSON, SVG) have no header: JSON can't hold comments, so the docs describe them.
2. Checks: see the top of this file (only what the change touched; the smoke test only with her permission).
   `check.js` checks the content files (valid JSON, folders vs `index.json`, required fields, declared files exist)
   and the links between them (unknown job, workplace, hobby, scene, taster, engine …), and names the file;
   the smoke test opens every page and plays every day in a headless browser.
3. **Never rename or remove ids** of jobs, neighbours, days, tasters, stations, workplaces, hobbies or badges,
   and never rename the localStorage keys `nh.v2` (saved progress) and `nh.lang`. (`nh.map` and `nh.routes` are
   retired: nothing reads them, don't reuse those names.)
   Saved progress points at those ids; renaming one silently loses players' progress.
   Add new things with new ids.
4. Content is Swedish first, English second: every player-visible text is `{"sv": …, "en": …}`.
   Both languages, always (`check.js` fails otherwise). UI strings in `app.js` are `'key':[sv, en]` in `UI`;
   game strings are `key:[sv, en]` in `STR` in games.js (one table for all engines: pick a key that isn't taken).
5. Pay figures (`pay`) are **placeholders** for now: don't present them as facts. Job outlooks are **real**: Arbetsförmedlingens
   Yrkesbarometer in `content/world/outlook.json`, via the occupation each profession names in `yb`; no rating = no outlook,
   never a guess (how to refresh: WORKFLOW.md). The old example
   cut-off (`cut`) on job pages is no longer shown (revamp): Vägen dit uses **real** cut-offs from UHR
   (`content/admissions/programs.json`, built by `tools/build_admissions.py`; how to refresh: WORKFLOW.md).
6. Write for 16–19-year-olds: short, concrete, a bit funny, never preachy. Swedish that sounds like a person.
   No characters that only AI uses: no curly apostrophe ’ (use '), no → arrows, no … (write ...), no — long dash, and no
   spaced dash " – " as a sentence break (use a comma, colon or full stop). Fine: Swedish quote marks ”…”, – in ranges
   (3–4 år), × in maths, · as a separator in the interface.
   Before writing or changing a day in the life, read `docs/what-makes-a-day-work.md`: a new day must never feel weaker
   than the existing ones.

7. Keep content in `content/`, code in `js/`. Don't put texts or job data back into JS. A new field in
   `profession.json` goes in `docs/profession-schema.md` (and in `NEED` in `tools/check.js` if every profession must
   have it). Profession order in `content/professions/index.json` matters: it is the order of `NS.jobs` / `NS.more`,
   which the swipe deck shuffles from and workplace and hobby job lists follow; add new ones at the end.

## Settings and display alternatives (Dec 2026)

The header has a Settings gear, icon only (it replaced "Profil"): the gull's name, language, show/hide display
alternatives and starting over. Test mode is gone (`nh.test` is retired: nothing reads it, don't reuse the name).

**New versions of a page get their own address, no picker** (her new way of working, 29 Dec 2026): `/<page>/v<number>`, for example
`/familjer/v2`. `LOOK.version(page)` in `js/look.js` reads it (on the plain address and always on the live site: 1, or what `DEF` says), and
`netlify.toml` sends the address to `index.html` (add a `[[redirects]]` for a new page, and the page in `tools/serve.sh`). **The address in the browser always names the page you are on and
its version** (`/nu/v0`, `/overview/v1`, `/familjer/v2`, `/jobb/v4`, `/vagen/v5`), never a #, also after clicking a link, so she only changes the digit (her wish; preview only, the live site keeps #). Read the place
with `LOOK.hash()`, never `location.hash`. Each page remembers its version in the tab (`nh.ver`), and `/jobb/v2` typed over `/jobb/v4` shows the same job (`nh.at`). A new page with versions also goes in `pageOf` in look.js. Kompass is the start page, so its address still gets the welcome screen on a first visit. Asset paths start with `/` because of this. The pickers below are the
old way: they stay until she drops them, don't add new ones.

**Display alternatives** are what we are trying out, each switched by small round pickers with no label but a hover name:
**1 2 3 …** for something on one page. There is one look (the old A, 29 Dec 2026; B, C, D and `css/themes.css` are gone, `nh.skin` is retired).
- The **welcome page** has one version (the old 3e, locked in 29 Dec 2026; `nh.wel` is retired): the gull on a yellow panel, one question, three answers as rows. It shows on
  a first visit and from Settings ("Visa välkomstskärmen"). The "Truten.nu" wordmark goes to Översikt.
  **Being tried:** the colour behind the gull, 0 3 4 5 6 on the panel itself (`nh.wbg`; she asked for a picker here because the welcome screen has no address):
  0 yellow (default), 3 blue with a yellow floor, 4 night, 5 blue night with a sand floor (never a sky that looks black, her words), 6 the same night with a blue floor. Dropped: 1 blue, 2 green. It must work for the white grown gull and the brown young one, which first-time players see.
- **The way back from a job page** (`BACK` in app.js) is the page you came from: Översikt, Vägen dit, Kompass, Svep or Utforska, with that tab lit in the menu and the same scroll
  position. From job to job, and to a day and back, it stays the same.
- The **job page** has one look (`.jp` in `css/jobtop.css`, locked in 29 Dec 2026): white boxes on neutral grey, no outlines, the area's pure colour, black, yellow. New versions of it get an address, like Yrkesfamiljer. Under the hero:
  who it suits (`likes`: interests and work style as pills, green when it is a strong side of the player). Ways in: only university and / or
  vocational, kept simple (her wish): no komvux, foundation year, abroad or work-first routes.
  "Samma utbildning, andra dörrar" (`pivHTML`) is a row per level (`e` in `piv`): 0 nothing extra, 1 a little extra, 3 work first, 2 further study; empty
  levels are left out. Rings and doors were tried and dropped.
  "Grannar till" (`nextHTML`): neighbours from either side, at most 8, without the jobs already in the section above. One version
  (`js/nextdoor.js`, `css/nextdoor.css`, locked in 29 Dec 2026): what the jobs share is a filter above the rows, with "Any" on from the
  start, and each row says what there is more of. Tried and dropped: cards, tiles, shared pills in the rows, a street.
  **Three layouts being compared** (`js/jobtop.js`) for the middle of the page, between the pills and "Samma utbildning": `/jobb/v4` rows like "Samma utbildning"
  (**the default**, also on the plain address and the live site: `DEF` in look.js), `/jobb/v1` boxes, `/jobb/v2` two halves (the job, the way in; both white, a black box was too dominant). The rest of the page is the same in all three.
  **What she wants from a design: polished and sharp, for teenagers, not toddlers.** Thrown out: pastel tints as main colours, dark lines around everything ("Mickey Mouse"),
  a poster with condensed type, a dark album page, a white magazine, one white sheet over a colour field. Dropped layouts: `v3` steps along a line (she likes the timeline
  idea, but it was too crammed), `v5` questions, `v6` big figures.
- The **Kompass page** (route `#nu`, was "Om mig") has versions by address, with letters (29 Dec 2026; `nh.nuv` is retired, no picker any more): `/nu/v0` (**the default**, also on the live
  site) the step-by-step original in `app.js`; `/nu/v3` your wall with a board as a profile of you so far (the old 3f; `js/nu.js`, `css/nu.css`). **Being compared** (redone 29 Dec 2026 after she rejected the first round; she judges them with
  Gemini on: brand and feeling, taste and colour balance, cohesion, interaction, did what was asked, craft and details, real choice): `v3a` `v3b` `v3c` are 3's own
  markup restyled, **layout untouched** (`.w3 .w3a` … in `css/nu3.css`): 3a the profession page's pinboard (grey pegboard, white cards, black pins, a thin coloured edge
  on the notes), 3b black ink and a yellow highlighter (grey cork, yellow only on the step, headings and picks, interest colours only as dots), 3c 3 without the pastels
  (the same cork and frame, everything pastel turned white, colour only in pins and bars). `v0a` `v0b` `v0c` are 0's own markup restyled (`.n0v .n0a` … in `css/nu0.css`):
  only the pickers change, a picked option fills completely: 0a the profession page's sibling (grey pills, picked black, step colours only in the number squares), 0b calm and clear
  (one white sheet, rows with thin lines, picked fills yellow), 0c soft and easy to press (big round options, picked fills the brand blue). `/nu/v999` is the first round's 3c, kept
  only as a reference (`css/nu999.css`); she did not like it. **Brand round** (29 Dec 2026, her bar: brand and feeling 9 of 10, "the Apple of this space", not literal):
  `v0d` `v0e` `v0f` (`js/nu0.js`, `css/nu0d.css`, new takes on 0) and `v3d` `v3e` `v3f` (3's markup, `css/nu3d.css`, layout untouched) share the brand signature: **the compass**, your six
  interests as a hexagon (RIASEC order, clockwise from the top) whose yellow shape moves when you answer (`@property --k0..5`), and **the gull** reacting with a line. 0d answers left and
  your compass right, 0e one calm column with the compass in the top bar, 0f your card (gull, compass, best jobs) beside the questions. 3d a gallery wall, 3e concrete and tape,
  3f acoustic felt with yellow pins; the gull as a die-cut sticker on the board, the small compass by the interest mix, bars as solid segments with small gaps (never lighter shades). **No checkboxes, no switches, no pastels; strong colour only as accents; neither garish nor drab** (her words).
  In the bars, where the points come from shows as solid / slanted / upright lines, not as lighter shades. Dropped, the numbers stay free: 1, 2, 3d, 3e, 4 (an unknown letter
  falls back to its number). Finishing Kompass goes to Översikt.
  **Every version** has four steps: Hur tänker du? / Fritiden / **Nyfiken på** (topics the player likes learning about,
  `content/world/topics.json`, saved in `S.learn`; each topic has RIASEC letters that count in the match like hobbies,
  and `sec`, the job areas it points to, for Vägen dit later) / Sen då?. A step is ready with one pick or after "Inget av
  det här" (`S.none.hob` / `S.none.learn`). In the situations you can step back (`SCQ`, the dots and "Föregående");
  changing an answer swaps its points in the interest mix, and starting over takes them back out.
- **Utforska** tabs: Yrkesfamiljer and **Svep (Ja eller nej)** / Swipe (Yes or no).
- **Yrkesfamiljer** has one version (the old 5, locked in 28 Dec 2026; `nh.famv` is retired: nothing reads it, don't reuse the name):
  a compact graph; the areas on the right unfold into their jobs, marked when the day is played, and one or two open areas
  zoom the graph in. A job opens as a page (no pop-up, her wish). Names show only where they fit; pointing lifts a job and its neighbours
  without dimming the rest. A neighbour (`nb`) gives a line whichever of the two jobs it is written on; related training
  alone does not (`famLinks`). All relations were reviewed 29 Dec 2026; how much to show, and where, is still to be decided.
  **Being tried for phones** (`js/families.js`, `css/families.css`): `/familjer/v2` areas that unfold, `v4` one job
  in the middle with its closest jobs around it, `v5` a list of areas, then a small map of the one you pick with every area at a fixed
  place around it, `v6` the same but it starts with a map of the areas (line width: how many job pairs link them). `v3`, a sticker wall, was
  dropped: the number stays free. No sideways scrolling on phones (her wish). `/familjer` and `v1`: the graph.
- **Översikt / Overview** (route `#overview`; was "Min matchning" under Utforska, then Topplistan; its own menu item):
  `/overview/v0` the old list, `v1` (default), `v2` v1 with a summary of the player on top (`js/summary.js`, `css/summary.css`). `nh.topv` is retired. v1 and v2 have status filters,
  area toggles, no status tags on the cards (too cluttered, her wish) but **the stars you gave a played day stay** (`dstars`), sort by interest / area / education with group
  headings, and stars). Education uses each job's own `edu` (groups in `content/world/educations.json`), never `piv`: that one also holds jobs that need
  another training. Stars are `S.pin` ({jobId: 1}), also set from the job page hero.
- **Vägen dit**: `/vagen/v0` to `v5`, default 5 (`DEF` in look.js; `nh.wayv` is retired). In English högskoleprovet is always "entrance exam (högskoleprovet)", never SweSAT (her wish).
  Picking an area leaves only that area's jobs in the job list. 0: university only, as before (`js/gap.js`). 1: two tabs, University
  (0 as it is) and YH (`js/yh.js`). 2: both in one list per job with shared filters. 3: 2 with each programme's entry requirements
  (behörighet) in the row. 4: 3 with a sort for grades and one for högskoleprovet instead of "easiest", YH in its own section by what
  it asks for (five groups, `need4`) and a YH filter on those. 5: 4 with that filter folded; 2 to 5 are `js/way.js`. YH has no menu item of its own; `#yh` opens the tab, or only YH in 2 to 5. YH has no cut-offs, so
  only university programmes are compared with grades. Stars are `S.pinp` ({programme code: 1}, YH as `yh-<id>`). Figures keep
  two decimals, as UHR publishes them.
- **Meritvärde**: the calculator is its own site, https://meritvarde.nu. The meritvärde box in every version of Vägen dit links to it
  in a new tab (`mvLink` in `js/gap.js`). The old page here (`#merit`) was removed on 27 Dec 2026; `S.gy` / `S.gy11` are retired: don't reuse them.
- Settings → "Visa visningsalternativ" (`nh.alts`, '1' shown, '0' hidden; not set: shown on the preview and locally, hidden on the live site) hides every picker
  (`:root[data-noalts] .alt`); what is picked still applies, so you can see it as if locked in. A new picker is
  `altDots(kind, class)` in `app.js` with its list in `ALTS`. The game is light only
(`color-scheme: light` in `css/base.css`). The brand blue is `var(--acc)`.

## The brand board (29 Dec 2026)

`/brand` (`brand/`, not in the header; preview and local only, English) is where Stefanie decides one look per kind of interactive element
(sub-tabs, step navigation, primary button ... close: 22 types, `TYPES` in `js/unify.js`), grouped in six categories (`CATS` in `brand/brand.js`: Buttons,
Pills and filters, Choices, Navigation, Fields, Lists and links). Filters at the top are toggles, several at a time: category, and styling (several designs,
unified); each row says how many different designs the type has. Each type folds out to show how every page draws it
(the game's own markup and CSS, `V` in `brand/brand.js`), and can be unified on one page's look, on **Design me** (corners, border, a colour per part,
presets) or on none. Only how it looks: sizes and text stay per page; picked colours count as parts, other states are not in yet. One-page features
(swipe yes/no, rating, mini-games, sticky notes, graph circles, swipe card) are left out. Choices are saved per browser (`nh.brand`) and
`js/unify.js` applies them as generated CSS on every page of the preview; never on the live site. Export / Import JSON (format `truten-brand/1`,
explained on the page) so she can have Gemini write a file, import it, refine, and later ask Claude to turn it into real CSS (after her OK).
A new page's version of an element: add its selectors to `TYPES` and a sample to `V`.

## The review page (Dec 2026)

`/review` (`review/`, linked in the header on the preview) is where Stefanie and one other person check every profession and
relation. English only, not for players. Filters there are toggles you can pick several of, no dropdowns (her wish). It never writes to `content/`: she exports a JSON file and gives it to Claude, who
makes the changes after her OK. **When they are made, Claude updates `review/reviewed.json`** in the same commit (the changed pairs and jobs to `ok`,
comment empty, a new `at`): the page reads it, so it is always up to date. Never ask her to import a file for that. `jobs` and `pairs` have a status (`ok`, `todo`, `change`) and a comment; `links` lists relations
to add, change or remove, with `was` for how it is now. If `famLinks` in `js/app.js` changes, change `graph()` in
`review/review.js` too.

## The revamp (merged into `main` 27 Dec 2026)

Built on the `try/revamp` branch: Settings and the display alternatives, the skins and the
welcome page (step 1); a new navigation KOMPASS (was Om mig: scenarios, hobbies and "later on" on one page) / UTFORSKA
(Yrkesfamiljer, Svep) / ÖVERSIKT (Overview in English; was Min matchning) / VÄGEN DIT (step 2; the map goes); real admission cut-offs from UHR in Vägen dit (step 3).

## Where this is heading

Phase 1 moved the app in unchanged. Phase 2 folded the "round 6" files into their base files, left one map (the
buildings) and one "ways in" view, made the tram stops scenery only, and merged most CSS overrides.

**Phase 3 is done:** the profession is the unit (one folder each, JSON content, declared files only), the world
content is JSON, `js/content.js` builds `window.NS`, professions without a drawing show their initials, and
`tools/check.js` reports problems by file. Non-developers can edit texts, pay, routes, pivots, workplaces and hobbies
with `docs/adding-a-profession.md`.

Planned next (don't do this unasked, but don't build against it either):

- **Phase 4:** split `app.js` into views (map, job, day, swipe, hobbies, scenarios, overview, gull) and core
  (state, i18n, router); one game engine per file with its own CSS (placing what's left in `css/overrides.css`,
  checking each view by eye); one format for UI strings.
- **Later:** admissions and grade calculations with real figures (replacing the placeholders).
