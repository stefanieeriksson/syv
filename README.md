# Framtidskompassen

A career-exploration game for Swedish 16–19-year-olds. Swedish first, English second.
Start with your Kompass (how you think, your free time, later on), explore job families, swipe through the deck, keep a
shortlist, play a day in the life of a job with short mini-games, and check your grades against real admission cut-offs.
A gull rides along.

Plain HTML, CSS and JavaScript: no build step, no dependencies. Published on Netlify. The content (professions,
workplaces, hobbies …) is JSON in `content/`: one folder per profession.

- Run it locally: `tools/serve.sh`, then open http://localhost:8000
- Add or change a profession: [docs/adding-a-profession.md](docs/adding-a-profession.md)
- **What makes a day in the life work** (the quality bar for every day): [docs/what-makes-a-day-work.md](docs/what-makes-a-day-work.md)
- Check content: `node tools/check.js`
- Smoke test, only with Stefanie's permission: `python3 tests/smoke.py` (needs `pip install playwright && python -m playwright install chromium`)

How it's built: [ARCHITECTURE.md](ARCHITECTURE.md). How we work: [WORKFLOW.md](WORKFLOW.md). Notes for Claude: [CLAUDE.md](CLAUDE.md).
