#!/bin/sh
# tools/serve.sh: serve the game locally (the page loads its scripts from js/ and its content from content/, so opening index.html directly won't work).
# Then open http://localhost:8000. A version's address (/familjer/v2) gets index.html too, as on Netlify (netlify.toml).
cd "$(dirname "$0")/.." && exec python3 -c '
import re, sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class H(SimpleHTTPRequestHandler):
    def translate_path(self, p):
        return super().translate_path("/index.html" if re.match(r"/(familjer|jobb|overview|vagen|nu)(/[^.]*)?$", p.split("?")[0]) else p)
ThreadingHTTPServer(("", int(sys.argv[1])), H).serve_forever()
' "${1:-8000}"
