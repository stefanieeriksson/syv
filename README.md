# Nästa Hållplats

A career-exploration game for Swedish 16–19-year-olds, set on the Gothenburg tram network. Swedish first, English second.
Browse jobs on the map, swipe through the deck, match hobbies and scenarios to your interests, and play a day in the
life of a job, with short mini-games along the way. A gull rides along.

Plain HTML, CSS and JavaScript: no build step, no dependencies. Published on Netlify.

- Run it locally: `tools/serve.sh`, then open http://localhost:8000
- Check content: `node tools/check.js`
- Smoke test: `python3 tests/smoke.py` (needs `pip install playwright && python -m playwright install chromium`)

How it's built: [ARCHITECTURE.md](ARCHITECTURE.md). How we work: [WORKFLOW.md](WORKFLOW.md). Notes for Claude: [CLAUDE.md](CLAUDE.md).
