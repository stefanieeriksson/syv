# Vad passar mig?

A career-exploration game for Swedish 16–19-year-olds, set on a map of Gothenburg. Swedish first, English second.
Browse jobs on the map, swipe through the deck, match hobbies and scenarios to your interests, and play a day in the
life of a job, with short mini-games along the way. A gull rides along.

Plain HTML, CSS and JavaScript: no build step, no dependencies. Published on Netlify. The content (professions,
workplaces, hobbies …) is JSON in `content/`: one folder per profession.

- Run it locally: `tools/serve.sh`, then open http://localhost:8000
- Add or change a profession: [docs/adding-a-profession.md](docs/adding-a-profession.md)
- **What makes a day in the life work** (the quality bar for every day): [docs/what-makes-a-day-work.md](docs/what-makes-a-day-work.md)
- Check content: `node tools/check.js`
- Smoke test: `python3 tests/smoke.py` (needs `pip install playwright && python -m playwright install chromium`)

How it's built: [ARCHITECTURE.md](ARCHITECTURE.md). How we work: [WORKFLOW.md](WORKFLOW.md). Notes for Claude: [CLAUDE.md](CLAUDE.md).
