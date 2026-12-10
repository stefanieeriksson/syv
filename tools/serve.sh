#!/bin/sh
# tools/serve.sh: serve the game locally (the page loads its scripts from js/ and its content from content/, so opening index.html directly won't work).
# Then open http://localhost:8000
cd "$(dirname "$0")/.." && exec python3 -m http.server "${1:-8000}"
