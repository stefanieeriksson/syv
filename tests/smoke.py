#!/usr/bin/env python3
"""tests/smoke.py: smoke test for Framtidskompassen (the game). Opens every page and plays every day in a headless browser.

Run it before every commit:
    python3 tests/smoke.py            # full run (about a minute)
    python3 tests/smoke.py --quick    # every view and page, but only one day

Needs Playwright:  pip install playwright && python -m playwright install chromium

What it checks
- the content checker (tools/check.js) passes;
- no page errors and no console errors anywhere (blocked web fonts are ignored);
- no "undefined" or "NaN" shows up as text on any page;
- the first-visit name screen, and every view: the map, swipe (a few swipes), hobbies (a few picks),
  scenarios (an answer), overview, the gull page, every workplace, every job page (playable jobs and
  neighbours), switching to English and back;
- every day: each moment is answered, each taster's game is started and poked at, and the day ends with a rating
  and a ticket. A taster can't be finished generically, so after poking it the test skips ahead by editing the saved
  progress (localStorage nh.v2) and reloading, the same way a returning player lands mid-day.

It serves the folder over a local web server (the page loads its own files).
"""
import argparse, json, os, socket, subprocess, sys, threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Read the ids to visit straight from the content files (same loading as tools/check.js, via tools/load.js).
IDS_JS = r"""
const root = process.argv[1];
require(require('path').join(root, 'tools', 'load.js')).load(root).then(({ NS: N }) => console.log(JSON.stringify({
  workplaces: N.workplaces.map(w => w.id),
  jobs: Object.keys(N.jobs),
  more: Object.keys(N.more),
  days: Object.fromEntries(Object.entries(N.days).map(([id, d]) => [id, d.steps.map(s => s.tsr ? 'taster:' + s.tsr : 'moment')]))
})));
"""


def serve(folder):
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()

    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self, *a): pass

    httpd = ThreadingHTTPServer(('127.0.0.1', port), partial(Quiet, directory=folder))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, f'http://127.0.0.1:{port}/index.html'


class Smoke:
    def __init__(self, page, url):
        self.page, self.url, self.problems, self.where = page, url, [], 'start'
        page.on('pageerror', lambda e: self.problems.append(f'{self.where}: page error: {e}'))
        page.on('console', self.on_console)

    def on_console(self, m):
        if m.type != 'error':
            return
        loc = (m.location or {}).get('url', '') or ''
        if 'fonts.g' in loc or 'fonts.g' in m.text:
            return
        self.problems.append(f'{self.where}: console error: {m.text}')

    def wait(self, ms=150):
        self.page.wait_for_timeout(ms)

    def state(self):
        return json.loads(self.page.evaluate("localStorage.getItem('nh.v2') || 'null'") or 'null')

    def set_state(self, s):
        self.page.evaluate('s => localStorage.setItem("nh.v2", s)', json.dumps(s))

    def go(self, hash_, ms=150):
        self.where = '#' + hash_
        self.page.evaluate('h => { location.hash = h; }', hash_)
        self.wait(ms)
        self.text_ok()

    def reload(self, hash_):
        self.where = '#' + hash_ + ' (reload)'
        # goto alone would only change the hash (same page); reload so the game reads the saved progress again
        self.page.goto(self.url + '#' + hash_)
        self.page.reload()
        self.page.wait_for_function("document.querySelector('#view') && !document.querySelector('#view').textContent.includes('Laddar kartan')")
        self.wait(120)

    def text_ok(self):
        txt = self.page.inner_text('body')
        for bad in ('undefined', 'NaN', '[object Object]'):
            if bad in txt:
                self.problems.append(f'{self.where}: the page shows "{bad}"')
        if not self.page.inner_html('#view').strip() or 'Laddar kartan' in txt:
            self.problems.append(f'{self.where}: the view is empty')

    def click_some(self, sel, n):
        for _ in range(n):
            loc = self.page.locator(sel)
            if loc.count() == 0:
                return
            try:
                loc.first.click(timeout=1500)
            except Exception:
                return
            self.wait(80)

    # ---------- the parts ----------
    def first_visit(self):
        self.where = 'first visit'
        self.page.goto(self.url)
        self.page.wait_for_selector('form input', timeout=10000)
        self.page.fill('form input', 'Smoke')
        self.page.locator('form button[type=submit], form .btn').last.click()
        self.wait(200)
        if (self.state() or {}).get('name') != 'Smoke':
            self.problems.append('first visit: naming the gull did not save')

    def views(self, ids):
        for v in ['map', 'swipe', 'hobbies', 'scenarios', 'overview', 'pet']:
            self.go(v, 250)
        self.go('swipe', 200)
        self.click_some('[data-sw]', 6)
        self.text_ok()
        self.go('hobbies', 200)
        for k in range(3):
            self.page.locator('[data-h]').nth(k).click()
            self.wait(80)
        self.text_ok()
        self.go('scenarios', 200)
        self.click_some('[data-sc]', 1)
        self.text_ok()
        self.go('overview', 200)
        self.click_some('[data-of]', 2)
        self.text_ok()
        for w in ids['workplaces']:
            self.go('wp-' + w)
        for j in ids['jobs'] + ids['more']:
            self.go('job-' + j)
            if j in ids['jobs']:
                self.go('map-' + j)  # the map, showing where this job is

    def english(self, ids):
        self.page.evaluate("localStorage.setItem('nh.lang', 'en')")
        self.reload('map')
        for v in ['map', 'swipe', 'hobbies', 'scenarios', 'overview', 'pet', 'job-' + ids['jobs'][0], 'day-' + ids['jobs'][0]]:
            self.go(v, 200)
        self.page.evaluate("localStorage.setItem('nh.lang', 'sv')")
        self.reload('map')

    def day(self, did, steps):
        s = self.state() or {}
        s.setdefault('days', {}).pop(did, None)
        s.setdefault('rate', {}).pop(did, None)
        self.set_state(s)
        self.reload('day-' + did)
        for i, kind in enumerate(steps):
            self.where = f'#day-{did} step {i + 1} ({kind})'
            if kind == 'moment':
                ch = self.page.locator('#stage [data-ch]:not([disabled])')
                if ch.count() == 0:
                    self.problems.append(f'{self.where}: no choices to pick')
                    return
                ch.nth(i % ch.count()).click()
                self.wait(60)
                self.text_ok()
                self.page.locator('#stage [data-next]').click()
                self.wait(60)
            else:
                start = self.page.locator('#stage [data-start]')
                if start.count() == 0:
                    self.problems.append(f'{self.where}: no start button')
                    return
                start.click()
                self.wait(400)
                if not self.page.inner_html('#game').strip():
                    self.problems.append(f'{self.where}: the game did not draw anything')
                self.click_some('#game button:not([disabled])', 4)
                self.wait(300)
                # skip ahead: mark the taster as rated and move to the next step, like a returning player
                st = self.state()
                d = st['days'][did]
                d['pk'][str(d['i'])] = 1
                d['i'] += 1
                if d['i'] >= len(steps):
                    d['done'] = 1
                self.set_state(st)
                self.reload('day-' + did)
        self.where = f'#day-{did} end'
        rate = self.page.locator('#stage [data-rate]')
        if rate.count() == 0:
            self.problems.append(f'{self.where}: no rating at the end of the day')
            return
        rate.nth(3).click()
        self.wait(150)
        self.text_ok()
        if self.page.locator('#stage .stamp, #stage .ticket, #stage [class*=tick]').count() == 0:
            self.problems.append(f'{self.where}: no ticket after rating')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--quick', action='store_true')
    args = ap.parse_args()

    r = subprocess.run(['node', os.path.join(ROOT, 'tools', 'check.js')], capture_output=True, text=True)
    print(r.stdout.strip().splitlines()[-1] if r.stdout.strip() else r.stderr)
    if r.returncode:
        print(r.stdout)
        sys.exit('FAIL: tools/check.js')

    ids = json.loads(subprocess.run(['node', '-e', IDS_JS, ROOT], capture_output=True, text=True, check=True).stdout)
    httpd, url = serve(ROOT)
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={'width': 1280, 'height': 800}, reduced_motion='reduce')
        ctx.route('**/*', lambda rt: rt.abort() if 'fonts.g' in rt.request.url else rt.continue_())
        # Google Analytics only loads on the live site; a stand-in gtag records the page views js/analytics.js sends
        # (in sessionStorage, so they survive the reloads below) to check that every view, day and taster is tracked.
        ctx.add_init_script("window.gtag = function (k, n, p) { if (k !== 'event' || n !== 'page_view') return; "
                            "const a = JSON.parse(sessionStorage.getItem('pv') || '[]'); a.push(new URL(p.page_location).pathname); "
                            "sessionStorage.setItem('pv', JSON.stringify(a)); };")
        page = ctx.new_page()
        sm = Smoke(page, url)
        sm.first_visit()
        sm.views(ids)
        sm.english(ids)
        days = list(ids['days'].items())
        for did, steps in days[:1] if args.quick else days:
            sm.day(did, steps)
        seen = set(page.evaluate("JSON.parse(sessionStorage.getItem('pv') || '[]')"))
        played = days[:1] if args.quick else days
        want = {'/map', '/swipe', '/hobbies', '/scenarios', '/overview', '/gull'}
        want |= {'/day/' + d for d, _ in played}
        want |= {'/taster/' + k.split(':', 1)[1] for _, st in played for k in st if k != 'moment'}
        missing = sorted(want - seen)
        if missing:
            sm.problems.append('analytics: no page view for ' + ', '.join(missing[:10]) + (' …' if len(missing) > 10 else ''))
        if not any(x.startswith('/job/') for x in seen) or not any(x.startswith('/workplace/') for x in seen):
            sm.problems.append('analytics: no page view for job or workplace pages')
        browser.close()
    httpd.shutdown()

    n_tasters = sum(k != 'moment' for _, st in days for k in st)
    if sm.problems:
        print('\n'.join(sm.problems))
        sys.exit(f'FAIL: {len(sm.problems)} problem(s)')
    print(f'ok: {len(ids["workplaces"])} workplaces, '
          f'{len(ids["jobs"]) + len(ids["more"])} job pages, '
          f'{1 if args.quick else len(days)} day(s)' + ('' if args.quick else f' with {n_tasters} taster steps'))


if __name__ == '__main__':
    main()
