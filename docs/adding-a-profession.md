# Adding or changing a profession

> Writing a playable day? Read [what-makes-a-day-work.md](what-makes-a-day-work.md) first: it is the quality bar.

This guide is for anyone: a counsellor or teacher editing texts, or a Claude chat that has only this repo
(https://github.com/stefanieeriksson/syv). Follow it top to bottom. For what each field means, see
[profession-schema.md](profession-schema.md).

## 1. Where professions live

```
content/professions/index.json            every profession id, in order
content/professions/<id>/profession.json  one profession: texts, pay, ways in, where it's found …
content/professions/<id>/sticker.svg      its drawing (optional)
content/professions/<id>/day.json         only for playable ones: the day in the life
content/professions/<id>/tasters.json     only for playable ones: the mini-games of that day
content/world/                            everything else (workplaces, hobbies, sectors, the map …)
```

There are two kinds of profession:

- **Neighbour jobs** (`"playable": false`): a card in the deck and a job page. Just `profession.json`.
  Most professions are this kind (Biomedicinsk analytiker, Studie- och yrkesvägledare, Kock …).
- **Playable jobs** (`"playable": true`): everything above plus a day in the life with mini-games
  (Lärare, Läkare, Jurist …).

## 2. Changing an existing profession

Open its `profession.json` and edit the text between the quotes. Keep both languages:
`{"sv": "…", "en": "…"}`. Don't change the folder name: it is the profession's id, and players' saved progress
points at it.

- **Where the job is found:** the `workplaces` list (optional). The first one is the main example. The ids come from
  `content/world/workplaces.json`. (Not shown in the app since Dec 2026: the map and the workplace links were removed. The data is kept and still checked.)
- **Which hobbies lead to it:** the `hobbies` list (ids from `content/world/hobbies.json`).
- **Pay, admission cut-off:** these are placeholders for now. A rough figure is fine.

## 3. Adding a neighbour job

1. **Pick an id**: short, lower-case letters and digits only, not already used (look in
   `content/professions/index.json`). For example `farmaceut`. It can never change later.
2. **Make the folder** `content/professions/farmaceut/` and copy `docs/profession-template/profession.json` into it.
3. **Fill it in**: the title `t` (both languages), `sub`, `does`, `route`, the sector `sec`, the parent job `p` (the
   playable job it sits next to), RIASEC `r`, work styles `s` and, if you know it, the occupation `yb`.
   [profession-schema.md](profession-schema.md) lists the allowed values.
4. **List the id** in `content/professions/index.json`, at the end of the list (inside the brackets, with a comma
   after the previous id).
5. Optionally, add the id to its parent's `nb` list (in the parent's `profession.json`) so it shows as a neighbour.
6. **Check it**: run `node tools/check.js` (see section 7). Without a sticker it warns `no sticker yet: farmaceut`;
   that's fine, the game shows the initials until someone draws one.

## 4. Making a profession playable

A playable job needs a day in the life, which is real writing work: 6–9 moments of a realistic day, each with 2–3
choices, and 2–3 mini-games.

1. In `profession.json`, set `"playable": true` and add the fields a playable job needs: `gear`, `pay`, `hours`,
   `req`, `routes`, `nb`, `cut`, `piv` (copy the shape from a similar job, e.g. `content/professions/jurist/`).
2. Add `day.json`: copy one from another playable job and rewrite it. Use existing backdrops (`sc`) and icons.
3. Add `tasters.json` with the mini-games the day uses (`{"tsr": "<id>"}` steps in `day.json`). Each taster reuses
   an existing game engine: copy a taster that uses the engine you want and change its texts and settings. Taster ids
   must be new and unique (e.g. `fa1`, `fa2`).
4. If it was a neighbour job before, it keeps its id: just change the files.

## 5. Adding a workplace or a hobby

Both live in `content/world/`. (Not shown in the app since Dec 2026: the map and the workplace links were removed. The data is kept and still checked.) A workplace was a small building on the map:
`{"id", "x", "y" (position on the 1000×700 map), "n" name, "ty" building type, "sec" sector, "d" description}`,
plus `"g": 1` if it stands for a kind of place (e.g. "Vårdcentral") rather than one real place. Then list the new id
in the `workplaces` of the professions found there. A new building type, or a new position that should be checked on
the map, is easiest to ask Claude for.

## 6. Adding a sticker

`sticker.svg` in the profession's folder, then `"sticker": "sticker.svg"` in `profession.json`. The style is described
at the end of [profession-schema.md](profession-schema.md); the easiest way is to ask Claude to draw one.

## 7. Checking your work

```
node tools/check.js          # a few seconds: every id exists, every text has both languages
tools/serve.sh               # then open http://localhost:8000 and look at the page
python3 tests/smoke.py       # a few minutes: opens every page and plays every day
```

`check.js` names the file and the field for each problem, e.g.
`ERROR content/professions/farmaceut/profession.json: workplace "apotk" does not exist in content/world/workplaces.json`.
Errors must be fixed; warnings may wait. The page must be served (`tools/serve.sh`): opening `index.html` directly
in a browser won't load the content.

Common mistakes in JSON: a missing comma between two items, a comma after the last item, and straight quotes
`"` inside a text (write `”` or `'` instead, or `\"`).

## 8. Getting it live

Commit to `main` (or open a pull request if you're not the owner, see WORKFLOW.md). The live site is updated when
Stefanie deploys on Netlify.
