# How we work on Vad passar mig?

The goal: as little process as possible, while nothing ever gets lost and anyone can see what changed and why.

## The two places

| Place | What it is | Who changes it |
|---|---|---|
| **`main` on GitHub** | The game's files, tests and tools. Always in a state that could go live. | Stefanie and her Claude chat |
| **The live site** (Netlify) | What people actually play | Stefanie, by triggering a deploy on Netlify |

There is no Claude artifact any more: the repo is the only home of the game.
Netlify publishes `main` **only when Stefanie triggers a deploy**, so `main` can be ahead of the live site.
That is fine: `main` is always kept in a state that can go live.

## Day to day (Stefanie + her Claude chat)

1. Ask for a change in the chat.
2. Claude makes it and tests only what it touched (`node tools/check.js` when content files changed). The smoke test
   never runs without Stefanie's permission.
3. Claude commits straight to `main` with a plain-English message saying what changed for the player,
   e.g. `Elektriker: new taster where you label the fuse box`.
4. When Stefanie wants it live, she triggers a deploy on Netlify.

No pull requests for this; a PR nobody reviews is just an extra click.

## When to use a branch + pull request

Only when one of these is true:

- **Someone else is contributing** (a colleague, a counsellor, their own Claude). They open a PR;
  Stefanie (or her Claude) looks at it and merges it. Nothing reaches `main` that the owner hasn't seen.
- **A big experiment** (a new kind of activity, a redesign). Work on a branch called `try/<name>` and merge it
  when it's ready. If it's dropped, close the PR: nothing to undo.

Rule of thumb: *if it's ready to go live, it goes to `main`; if it isn't, it goes on a branch.*

## What every change must keep true

- `node tools/check.js` prints `ok` (warnings are allowed, errors are not). GitHub runs it on pushes to `main` and on
  pull requests (`.github/workflows/check.yml`). It does not run the smoke test.
- No id is renamed or removed (see CLAUDE.md, rule 3).

## Trying it locally

`tools/serve.sh`, then open http://localhost:8000 (opening `index.html` directly won't work: the page loads its
scripts from `js/` and its content from `content/`).
