# The profession files, field by field

Every profession is a folder in `content/professions/`, named after its **id** (lower-case letters and digits, e.g.
`larare`, `bma`). The id is permanent: saved progress points at it, so never rename or reuse one.
The folder is listed in `content/professions/index.json`. JSON has no comments, so this page explains the fields.
The step-by-step guide is [adding-a-profession.md](adding-a-profession.md).

```
content/professions/<id>/
  profession.json      always
  sticker.svg          the drawing (optional: without it the game shows the initials, see "The sticker")
  day.json             playable professions only: the day in the life
  tasters.json         playable professions only: the mini-games its day uses
```

**Texts.** Everything a player reads is written twice, Swedish first:
`{"sv": "Svensk text", "en": "English text"}`. Both are required (`node tools/check.js` says which one is missing).
Titles (`t`) too.

**Placeholders.** Pay (`pay`) is a rough example value for now. `cut` (an example cut-off) is no
longer shown: job pages and Vägen dit use the real UHR cut-offs in `content/admissions/` (set `"cut": null` on new
professions). Write something reasonable; don't spend time making them precise.

**Engines added in Dec 2026** (in `js/games/more.js`): `check` (stop or OK: compare a card with a reference, tap the
wrong line), `body` (pick tests, tap where on the body the problem starts), `rehab` (choose the training load week by
week), `floorplan` (place rooms on a grid to meet wishes), `data` (switch views of a bar chart and answer questions,
including headline claims), `post` (build a social post, publish, see reach, engagement and clicks), `treaty` (pick the wording of a joint statement so every party signs and it still says something), `booking` (fit patients into a day's schedule around fixed times, move the rest to tomorrow), `teeth` (an X-ray or pocket-depth view of 16 teeth: choose an action per tooth), `threshold` (move the line on a model's scores to meet a goal), `gel` (find the lane on a DNA gel that matches the reference), `signal` (share the green time at a junction), `curve` (set each level's difficulty so players stay in flow, then playtest), `lens` (find the right lens with "one or two?"). Copy a taster that
uses the engine to see its settings.

## profession.json

### Fields every profession has

| Field | What it is | Example |
|---|---|---|
| `playable` | `true` if it has a day in the life (then `day.json` and `tasters.json` are required), `false` for a neighbour job (content only). | `false` |
| `t` | The title. | `{"sv": "Biomedicinsk analytiker", "en": "Biomedical lab scientist"}` |
| `sub` | The small line under the title: short and catchy, not the title again. | `{"sv": "Sjukhuslabbet", "en": "The hospital lab"}` |
| `sec` | The sector, which decides the colours. One of `vard`, `teknik`, `social`, `trygg`, `pengar`, `skola`, `forsk`, `hav`, `kultur` (`content/world/sectors.json`). | `"vard"` |
| `r` | RIASEC code: 1–3 letters from R I A S E C, strongest first. Used to match the job to a player's interests. | `"IRC"` |
| `s` | Work styles, from `people`, `things`, `data`, `ideas`, `outdoor`, `moving`, `desk`. | `["things", "data", "desk"]` |
| `yb` | The occupation(s) in Arbetsförmedlingens Yrkesbarometer, spelled exactly as there; the job outlook comes from it (`tools/build_outlook.py`). Several only when they are rated the same. Leave it out when nothing fits. | `["Gymnasielärare"]` |
| `does` | What you actually do, 1–2 sentences. | `{"sv": "…", "en": "…"}` |
| `edu` | **The educations that lead to the job**, the most common first: `g` a group from `content/world/educations.json`, `n` the programme by name (leave it out when the group says it all). Overview sorted by education uses this and nothing else. Only trainings that get you the job, the same ones as in `routes`; when more is needed, say so ("Nurse, then 1 more year"). A job alone with its programme goes in `en` (one training, one job). | `[{"g": "sjuk", "n": {"sv": "Sjuksköterska, sen 1 år till", "en": "…"}}]` |
| `workplaces` | **Where the job is** (optional): ids from `content/world/workplaces.json`. (Not shown in the app since Dec 2026: the map and the workplace links were removed. The data is kept and still checked.)  The first one is the main example; the job page and the swipe card show them in this order, and each workplace's page lists the jobs that name it. | `["sahlgrenska", "molndalsjh", "azn"]` |
| `hobbies` | Hobbies that point at this job, ids from `content/world/hobbies.json` (the hobbies page lists the jobs that name it). May be empty. | `["gaming", "code"]` |
| `sticker` | The file name of the drawing in this folder, usually `"sticker.svg"`. Leave it out if there is no drawing yet. | `"sticker.svg"` |
| `gem` | `1` marks a hidden gem: it gets a "Dold pärla" chip, and swiping right on one earns a badge. Optional. | `1` |
| `art` | The sticker id, if it should differ from the profession id. Rarely needed. | `"larare"` |

### Neighbour jobs (`"playable": false`)

| Field | What it is |
|---|---|
| `p` | The parent: the playable job it sits next to (shown as "neighbour to …"). Optional. |
| `route` | One line on how you get there. `{"sv": "3 år på högskolan", "en": "3 years at university"}` |
| `nb`, `piv` | Optional, as for playable jobs. They count in the maps in Utforska but are not shown on the page yet. |

### Playable jobs (`"playable": true`)

| Field | What it is |
|---|---|
| `gear` | What the gull wears on this job's day, from `content/world/gear.json` (`hardhat`, `stetho`, `gavel` …). |
| `pay`, `hours`, `req` | Pay (placeholder), working hours, entry requirements. Texts. |
| `routes` | Ways in: university and / or vocational. See below. |
| `nb` | Neighbour jobs shown on the page: profession ids. A neighbour counts both ways, in the maps and on the page, so write it on one of the two jobs. |
| `cut` | An example admission cut-off for the grade calculator (placeholder): `{"n": {"sv": "Ämneslärare (exempel)", "en": "…"}, "v": 15.5}`, or `null` if there isn't one. |
| `nocalc` | `1` hides the grade calculator (for jobs you don't get into with grades). Optional. |
| `piv` | "Same training, other doors". See below. |
| `grow`, `perk`, `branchNote` | Optional extra boxes on the page; copy the shape from `projled` (`grow`), `inkop` (`perk`) or `ingenjor` (`branchNote`). |

**`routes`** is a list of ways in, only university and / or vocational (no komvux, foundation years, abroad or "work first":
players can add that time themselves). Each is `{"k": route type, "stops": [stop, …]}`; the route types are in
`content/world/routeTypes.json`: `uni` and `uni2` (a second university way), `yh` (yrkeshögskola), `voc` (a vocational programme
at upper secondary). A stop is `{"y": years since you started (0, 0.5, 3 …), "ty": "study" or "work", "l": label text}`. The last
stop is where you end up and has no `ty`. Work after the education is fine when the job needs it. `"note": "pol"` on a route shows
the line about the police's own admission.

**`piv`** is `{"edu": the training, as text, "p": [door, …]}`. A door is
`{"to": profession id or null, "t": title text when it isn't a profession in the game, "e": how much extra (0 nothing,
1 a course or two, 2 a longer top-up, 3 work experience first), "x": one line explaining it}`.

### Branches (only Ingenjör uses this)

`branches` lists the specialisations shown on the page (`{id, t, sub, sec, art, does, emp, len, sticker, day}`, or
`{id, job, emp, len}` to point at another profession). `branchDays` gives a branch its own playable day:
`{"ingbygg": {t, art, sub, gear, r}}`, with the day in `day-ingbygg.json` in the same folder.

## day.json

`{"who": text: who you are today, "steps": [step, …]}`, usually 6–9 steps. A step is a **moment** or a **taster**.

A moment:

```json
{
  "tm": "07:20",
  "sc": "staff",
  "x": {"sv": "What happens", "en": "…"},
  "pet": {"sv": "The gull's comment", "en": "…"},
  "c": [choice, choice, choice]
}
```

- `tm` the clock time (it also sets the sky).
- `sc` the backdrop: `staff`, `class`, `canteen`, `meeting`, `office`, `home`, `ward`, `testhall`, `factory`,
  `street`, `car`, `tram`, `court`, `preschool`, `engine`, `site`, `lab`, `deck`, `pharmacy`, `physio`, `drafting`, `dental`, `xray`. (A new backdrop is a drawing in
  `js/art/art.js`: ask Claude.)
- a choice is a list of five things: `[label text, icon, effects, RIASEC letter, reply text]`.
  - icons: `mail`, `tool`, `talk`, `flag`, `people`, `food`, `pen`, `clock`, `phone`, `laptop`, `sleep`, `heart`,
    `list`, `sun`, `doc`, `eye`, `run`, `car`, `chart`, `game`, `home`, `star`, `x`, `drop`, `bolt`, `grid`, `check`
    (any icon in `js/art/art.js` works; check.js says if one doesn't exist).
  - effects move the meters: `{"p": people, "h": hands-on, "s": screen, "e": energy}`, small numbers like
    `{"s": 2, "e": -5}`.
  - the RIASEC letter is what the choice says about the player: one of R I A S E C.

A taster: `{"tsr": "l1"}`, the id of a taster in this folder's `tasters.json`.

## tasters.json

`{"<taster id>": taster, …}`. Taster ids are unique across the whole game (check.js checks). A taster is a mini-game:
`g` names the game engine, the rest are its texts and settings:

- `g` the engine (see the table below), `n` its name, `conn` how the skill shows up in your own life ("…"),
  `how` the instructions, `pro` what a professional would do;
- everything else is the engine's own settings. **Copy an existing taster that uses the same engine** and change
  the texts and settings: each engine has its own shape.

A taster belongs to the profession whose day uses it. An entirely new kind of game is a new engine in
`js/games/games.js`: ask Claude.

| Engine | Used by (taster, name, profession) |
|---|---|
| seats | `l1` Placeringen (larare) |
| attention | `l2` Håll klassen vaken (larare), `fs2` Samlingen (forskolar) |
| support | `l3` En uppgift, fyra elever (larare) |
| planner | `s1` Fredag 08:00 (socionom), `bc2` Dagen före Black Friday (butikschef) |
| tram | `s2` Rätt hjälp, rätt hållplats (socionom) |
| dialog | `s3` Samtalet (socionom), `k3` Förhandla om tröjorna (ekonom), `ju3` Förhöret (jurist), `bs2` Utbrottet (barnskot), `hr3` Det svåra samtalet (hr), `rs3` Trångt i tunneln (rontgen), `sy2` Jag vill hoppa av (syv), `ps1` Första samtalet (psykolog), `th2` Snuset (tand), `fy3` Varför blev det inte av? (fysio), `ap3` Antibiotikan (apotekare), `gl3` Bråket på rasten (grundlar), `fs1` Inskolningen (forskolar), `tl2` Tandvårdsrädd (tandlak), `vt3` Vi har inte råd (veterinar), `jn3` Källan (journalist), `eu3` Pappersarbetet (euhandl), `aj3` Vi skriver på nu! (affjur), `sr2` Lite kontanter vid sidan av (skatt), `as3` Handdatorn (affsys), `bc3` Strumporna (butikschef) |
| lanes | `d1` Väntrummet på akuten (lakare), `p2` Radion går varm (polis), `pl2` Kaosmorgonen (projled), `rs1` Akutkön (rontgen), `sk2` Ringklockorna (sjukskot), `vt1` Akuten på djursjukhuset (veterinar), `jn1` Nyhetsdesken (journalist) |
| clues | `d2` Vad är det för fel? (lakare), `gk3` Varför blev batchen fel? (ingenjor), `sj2` Varför skakar det? (sjoing), `ps3` Vad är det som pågår? (psykolog), `mb1` Bandet i kontrollen (molbio), `kr3` Varför ökar det? (kriminolog), `gl2` Vad är det som går fel? (grundlar), `vt2` Varför kliar Bamse? (veterinar) |
| ecg | `d3` Läs hjärtat (lakare) |
| source | `jn2` Stämmer det? (journalist) |
| line | `e1` Flaskhalsen (ingenjor) |
| circuit | `e2` Koppla kameran (ingenjor) |
| bike | `e3` Designa skolcykeln (ingenjor) |
| spot | `gb1` Granska ritningen (ingenjor), `ju1` Det finstilta (jurist), `hr2` Den skeva annonsen (hr), `if1` Nätfisket (itforens), `ux1` Mörka mönster (ux), `ar2` Kan alla bo här? (arkitekt), `ko3` Pressmeddelandet (kommunikator), `gl1` Högläsningen (grundlar), `di3` Rapporten hem (diplomat), `si3` Budgeten (sida) |
| bins | `gb2` Rätt material på rätt plats (ingenjor), `ju2` Bevisen (jurist), `sv1` Önskelistan (systemvet), `hr1` Rätt person, rätt plats (hr), `pl3` Vem gör vad? (projled), `sy3` Vilken väg? (syv), `ps2` Vad händer i dig? (psykolog), `th3` Vad gör mest skada? (tand), `sk3` Rapporten till läkaren (sjukskot), `ap2` Egenvård, vårdcentral eller akut? (apotekare), `fs3` Vad lär de sig? (forskolar), `tl3` Hur bråttom är det? (tandlak), `op2` Glasögon eller ögonläkare? (optiker), `va1` Diktatet (vardadm), `di1` Kan ambassaden hjälpa? (diplomat), `eu1` Vem bestämmer? (euhandl), `aj2` Får vi spara det? (affjur), `sr1` Avdrag eller inte? (skatt) |
| gantt | `gb3` Spårbytet (ingenjor), `pl1` Tidsplanen (projled) |
| dose | `gk2` Späd lösningen (ingenjor) |
| gauges | `gk1` Reaktorn (ingenjor), `sj1` Maskinrummet (sjoing) |
| observe | `p1` Vittnet (polis) |
| timeline | `p3` Skriv rapporten (polis), `sj3` Starta huvudmotorn (sjoing), `if3` Bygg tidslinjen (itforens), `ds3` Från fråga till modell (datasci), `mb3` PCR i rätt ordning (molbio), `as1` Från order till pengar (affsys) |
| cafe | `k1` Bullförsäljningen (ekonom) |
| receipts | `k2` Kvittokollen (ekonom) |
| survey | `b1` Fixa enkäten (beteende), `ha2` Klarspråk (handlagg), `kr2` Trygghetsenkäten (kriminolog) |
| nudge | `b2` Nudge-matsalen (beteende) |
| affinity | `b3` Lapparna från fokusgruppen (beteende), `ux2` Testanteckningarna (ux), `ut2` Vad sa de? (utredare), `sd2` Vad sa testarna? (speldes) |
| pack | `bs3` Packa utflykten (barnskot), `el3` Packa servicebilen (elektriker) |
| pickup | `bs1` Hämtningen (barnskot) |
| query | `sv2` Hitta rätt elever (systemvet), `ha3` Vilka ska få brev? (handlagg), `if2` Hitta inloggningen (itforens) |
| wire | `sv3` Koppla ihop systemen (systemvet), `el1` Koppla uttaget (elektriker) |
| stamp | `ha1` Bostadsbidraget (handlagg), `ik3` Fakturakollen (inkop), `sy1` Är du behörig? (syv), `va3` Får jag lämna ut det? (vardadm), `eu2` Får de pengar? (euhandl) |
| breakers | `el2` Elcentralen (elektriker) |
| weigh | `ik2` Tre offerter (inkop), `ut3` Rekommendationen (utredare), `tp3` Linnégatan (trafik), `ar3` Fasaden (arkitekt), `si1` Tre ansökningar (sida), `sr3` Vilken sorts företag? (skatt), `sd3` Hur ska spelet tjäna pengar? (speldes) |
| haggle | `ik1` Förhandlingen (inkop) |
| check | `rs2` MR-kollen (rontgen), `sk1` Läkemedelsrundan (sjukskot), `ap1` Receptkontrollen (apotekare), `op3` Rätt glas till rätt öga (optiker), `aj1` Stämmer avtalet? (affjur), `as2` Grunddatan (affsys) |
| register | `kr1` Mönstret (kriminolog) |
| data | `ux3` A/B-testet (ux), `ut1` Vad hände? (utredare), `tp2` Räkningarna (trafik), `ds1` Varför sjönk det? (datasci), `ko2` Vad funkade egentligen? (kommunikator), `si2` Funkade det? (sida), `bc1` Vad säger kassan? (butikschef) |
| signal | `tp1` Korsningen vid Järntorget (trafik) |
| threshold | `ds2` Fuskfiltret (datasci) |
| teeth | `th1` Fickorna (tand), `tl1` Röntgenbilden (tandlak) |
| gel | `mb2` Läs gelen (molbio) |
| body | `fy1` Var sitter felet? (fysio) |
| rehab | `fy2` Rehabplanen (fysio) |
| floorplan | `ar1` Planlösningen (arkitekt) |
| post | `ko1` Publicera (kommunikator) |
| lens | `op1` Ettan eller tvåan? (optiker) |
| booking | `va2` Eftermiddagen (vardadm) |
| treaty | `di2` Det gemensamma uttalandet (diplomat) |
| curve | `sd1` Svårighetskurvan (speldes) |

## The sticker

`sticker.svg` is a 100×100 drawing in the house style: white and yellow (`#ffd23f`) shapes on the sector colour,
`currentColor` for the sector's dark ink, a soft shadow ellipse at the bottom. The game uses what is inside
`<svg …>…</svg>`; the attributes on the `<svg>` tag itself (the preview colours) are ignored. The easiest way to get
one is to ask Claude to draw it. Without a sticker the game shows the profession's initials on a white disc with a
small yellow star, and `node tools/check.js` warns `no sticker yet: <id>`.
