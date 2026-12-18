# tools/fetch_uhr.py: fetches UHR's public admission statistics (programmes, autumn terms, urval 1 and 2) into out/raw/.
# Runs on GitHub Actions (.github/workflows/uhr-data.yml, branch data/uhr only); tools/build_admissions.py turns the raw
# rows into content/admissions/programs.json. Polite: one request at a time, a pause between them.
# If UHR's endpoint does not answer as expected, it writes out/discovery.txt (what the statistics pages point to) instead.
import json, os, re, sys, time, urllib.parse, requests
OUT = 'out/raw'; os.makedirs(OUT, exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)'}
BASE = 'https://statistik.uhr.se/rest/stats/tableData?'
TERMS = ['HT%d' % y for y in range(2020, 2027)]
log = open('out/log.txt', 'w')
def say(*a): print(*a); log.write(' '.join(map(str, a)) + '\n'); log.flush()
def ask(tillfalle, vy, term, first, n):
    req = {'tillfalle': tillfalle, 'vy': vy, 'antagningsomgang': term, 'larosateId': '', 'utbildningstyp': 'p', 'fritextFilter': '',
           'urvalsGrupp': '', 'firstResult': str(first), 'maxResults': str(n), 'sorteringsKolumn': '1', 'sorteringsOrdningDesc': 'false',
           'requestNumber': '1', 'paginate': 'true'}
    r = requests.get(BASE + urllib.parse.urlencode({'request': json.dumps(req)}), headers=H, timeout=90)
    r.raise_for_status(); return r.json()
def discovery(err):
    d = open('out/discovery.txt', 'w'); d.write('endpoint failed: %s\n\n' % err)
    for url in ['https://statistik.uhr.se/', 'https://www.uhr.se/studier-och-antagning/antagningsstatistik/']:
        try:
            r = requests.get(url, headers=H, timeout=40)
            d.write('== %s -> %s %s\n%s\n' % (url, r.status_code, r.url, r.text[:3000]))
            for src in sorted(set(re.findall(r'<script[^>]+src="([^"]+)"', r.text)))[:25]:
                u = urllib.parse.urljoin(r.url, src)
                try:
                    js = requests.get(u, headers=H, timeout=40).text
                    d.write('-- %s: %d bytes; %s\n' % (u, len(js), sorted(set(re.findall(r'["\'`]([^"\'`\s]*(?:rest|api)/[^"\'`\s]*)["\'`]', js)))[:40]))
                except Exception as e: d.write('-- %s: %s\n' % (u, e))
        except Exception as e: d.write('== %s: %s\n' % (url, e))
    d.close()
try:
    probe = ask('Urval2', 'Antagningspoang', TERMS[-1], 0, 5)
    say('probe keys', list(probe.keys())[:20]); say('probe rows', json.dumps(probe.get('aaData', [])[:5], ensure_ascii=False))
except Exception as e:
    say('probe failed', e); discovery(e); sys.exit(0)
jobs = [(t, u, 'Antagningspoang') for t in TERMS for u in ('Urval1', 'Urval2')] + [(TERMS[-1], 'Urval2', 'Total')]
for term, urval, vy in jobs:
    rows, first, N = [], 0, 2000
    while True:
        try: d = ask(urval, vy, term, first, N)
        except Exception as e: say('fail', term, urval, vy, first, e); time.sleep(5); continue
        got = d.get('aaData', []); rows += got
        say(term, urval, vy, 'from', first, 'got', len(got), 'of', d.get('iTotalRecords') or d.get('iTotalDisplayRecords'))
        if len(got) < N: break
        first += N; time.sleep(1.5)
    json.dump(rows, open('%s/%s-%s-%s.json' % (OUT, term, urval, vy), 'w'), ensure_ascii=False)
    time.sleep(1.5)
say('done')
