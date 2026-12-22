# tools/fetch_yh.py: fetches every yrkeshögskola (YH) programme, start and school from Skolverket's open Susa-navet API
# (CC0; described in out/api.yaml) into out/raw/. Runs on GitHub Actions (.github/workflows/yh-data.yml, branch data/yh
# only); tools/build_yh.py on the app's branch makes content/admissions/yh.json from the files.
# Polite: one request at a time with pauses.
import gzip, json, os, time, datetime, requests
os.makedirs('out/raw', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)', 'Accept': 'application/json'}
B = 'https://api.skolverket.se/susa-navet/emil3/'
log = open('out/log.txt', 'w')
def say(*a): print(*a); log.write(' '.join(map(str, a)) + '\n'); log.flush()
say('fetched', datetime.date.today().isoformat())
for kind in ['educationInfos', 'educationEvents', 'educationProviders']:
    rows, page, pages, total = [], 0, 1, None
    while page < pages:
        for attempt in range(4):
            r = requests.get(B + kind, params={'schoolType': 'YH', 'size': 500, 'page': page}, headers=H, timeout=180)
            if r.ok: break
            say(kind, page, r.status_code, r.text[:200]); time.sleep(15)
        r.raise_for_status()
        d = r.json(); rows += d.get(kind) or []
        pages, total = d['page']['totalPages'], d['page']['totalElements']
        page += 1; time.sleep(1.5)
    say(kind, 'got', len(rows), 'of', total)
    if len(rows) != total: raise SystemExit('incomplete: ' + kind)
    with gzip.GzipFile('out/raw/%s.json.gz' % kind, 'wb', mtime=0) as f:
        f.write(json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode())
# The official pages (yrkeshogskolan.se/program?s=<number>-<name>) need the exact address: read them from the site's sitemap.
import re
def grab(u):
    r = requests.get(u, headers={**H, 'Accept': '*/*'}, timeout=120); say(u, r.status_code, r.headers.get('content-type'), len(r.content)); time.sleep(1.5)
    return r.text if r.ok else ''
rob = grab('https://www.yrkeshogskolan.se/robots.txt'); say(rob[:600].replace('\n', ' | '))
todo = re.findall(r'(?i)sitemap:\s*(\S+)', rob) or ['https://www.yrkeshogskolan.se/sitemap.xml']
seen, urls = set(), set()
while todo and len(seen) < 30:
    u = todo.pop(0)
    if u in seen: continue
    seen.add(u); x = grab(u); locs = [l.strip().replace('&amp;', '&') for l in re.findall(r'<loc>([^<]+)</loc>', x)]
    if '<sitemapindex' in x: todo += locs
    else: urls.update(l for l in locs if 'program?s=' in l)
    if not locs: say(x[:300])
say('official programme pages', len(urls), sorted(urls)[:3])
open('out/raw/official.txt', 'w').write('\n'.join(sorted(urls)))
