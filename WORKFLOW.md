# How we work on Framtidskompassen

The goal: as little process as possible, while nothing ever gets lost and anyone can see what changed and why.
(Same way of working as Språkvind, Dec 2026.)

## The places

| Place | What it is | Who changes it |
|---|---|---|
| **`main` on GitHub** | The game's files, tests and tools. Always in a state that could go live. | Stefanie and her Claude chat |
| **Branches** (`try/<name>`) | Bigger work that isn't finished (a redesign, a new kind of activity) | Claude, after Stefanie's OK |
| **The preview** (https://preview--vad-passar-mig.netlify.app) | Whatever was last pushed to the `preview` branch. Free to build. | Claude, when asked to "update preview" |
| **The live site** (https://vad-passar-mig.netlify.app) | What students actually use | Stefanie, by triggering a deploy on Netlify |

Claude never deploys the live site. `netlify.toml` cancels every automatic production build
(`[context.production] ignore`), so a push or a merge to `main` never deploys by itself; Stefanie deploys by hand
on Netlify. Commits to `main` carry `[skip netlify]` as well, belt and braces.

## Day to day (Stefanie + her Claude chat)

1. Ask for a change in the chat. Claude asks its questions and waits for an OK before coding (see CLAUDE.md).
2. Claude makes the change and tests only what it touched. Layout, theme and design: no tests, Stefanie looks at the
   preview.
3. Small, finished changes go straight to `main` with a plain-English message, e.g.
   `Elektriker: new taster where you label the fuse box [skip netlify]`.
4. Bigger work goes on a `try/<name>` branch, shown on the preview; it is merged into `main` (as a merge commit) only
   when Stefanie says so. If it's dropped, the branch is simply deleted.

## The preview (free)

Netlify builds the `preview` branch as a branch deploy (Netlify: Branches and deploy contexts → Branch deploys →
individual branches → `preview`). Branch deploys cost no credits.

- "Update preview": Claude pushes the branch being worked on to `preview`, overwriting it (it only ever mirrors
  other work). Netlify skips commits whose message says `[skip netlify]`, so Claude pushes a commit made only for the
  preview on top:
  `git push origin $(git commit-tree HEAD^{tree} -p HEAD -m "Preview build"):refs/heads/preview --force`
- Progress on the preview is kept in that browser only, separate from the live site.

## Refreshing the admission figures (once a year, after urval 2 in August)

The cut-offs in Vägen dit come from UHR's public statistics, fetched by GitHub (this workspace can't reach uhr.se):
1. On the `data/uhr` branch, add the new autumn term to `TERMS`/the year range in `tools/fetch_uhr.py` and push: the
   `uhr-data` workflow fetches the CSV exports (the same files as "Ladda ner" on UHR's statistics page) and commits them
   to `out/raw/` on that branch. It never touches `main` or Netlify.
2. Run `python3 tools/build_admissions.py <folder with the CSV files>`: it writes `content/admissions/programs.json`
   and prints which large programmes match no profession. Matching rules: `content/admissions/match.json`.
3. If new study towns appeared, run `tools/build_map.js` (see its header) to place them on the map.

## Refreshing the YH programmes (a few times a year)

The YH page lists programmes from Skolverket's open Susa-navet API, also fetched by GitHub:
1. Push any commit to the `data/yh` branch: the `yh-data` workflow runs `tools/fetch_yh.py` (it lives on that branch) and
   commits the raw files to `out/raw/`.
2. Run `python3 tools/build_yh.py <that out/raw folder>`: it writes `content/admissions/yh.json` and prints which common
   programmes match no profession. Matching rules: `content/admissions/match_yh.json`.

## Refreshing the university entry requirements (once a year, after the new programmes are in)

1. Push a commit to `data/yh` with `[uni]` in its message: the same workflow runs `tools/fetch_uni.py` instead (about 12
   minutes) and commits the raw files to `out/uni/`.
2. Run `python3 tools/build_req.py <that out/uni folder>` after `programs.json` is up to date: it writes
   `content/admissions/req.json` and prints which programmes have no requirements.

## Refreshing the job outlooks (June and December)

1. Push a commit to `data/yh` with `[yb]` in its message: the workflow runs `tools/fetch_yb.py` and commits `out/yb/`.
2. Run `python3 tools/build_outlook.py <that out/yb folder>`: it writes `content/world/outlook.json` and lists the jobs without
   a rating. It stops if an occupation was renamed, or if a job's occupations are no longer rated the same: fix `yb` then.

## What every change must keep true

- No id is renamed or removed (see CLAUDE.md, rule 3).
- `node tools/check.js` prints `ok` when content files changed. GitHub runs the checks
  (`.github/workflows/check.yml`) on pushes to `main` and on pull requests.

## Trying it locally

`tools/serve.sh`, then open http://localhost:8000 (opening `index.html` directly won't work: the page loads its
scripts from `js/` and its content from `content/`).
