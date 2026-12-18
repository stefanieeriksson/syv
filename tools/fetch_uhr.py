# tools/fetch_uhr.py: fetches UHR's public admission statistics (programmes, autumn terms 2020–2026, urval 1 and 2) the
# way UHR's own statistics page exports them (/api/antagningsstatistik/csv), into out/raw/. Runs on GitHub Actions
# (.github/workflows/uhr-data.yml, branch data/uhr only); tools/build_admissions.py makes content/admissions/programs.json.
# Polite: one request at a time with pauses. Logs every probe to out/log.txt.
import os, time, json, itertools, urllib.parse, requests
os.makedirs('out/raw', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)'}
API = 'https://www.uhr.se/api/antagningsstatistik'
log = open('out/log.txt', 'w')
def say(*a): print(*a); log.write(' '.join(map(str, a)) + '\n'); log.flush()
def url(kind, term, tillfalle, vy, extra=None):
    q = {'searchfor': '', 'searchterm': term, 'searchkategori': '', 'tillfalle': tillfalle, 'utbildningstyp': 'program'}
    if extra: q.update(extra)
    if vy: q['vy'] = vy
    return API + '/' + kind + '?' + urllib.parse.urlencode(q)
def get(u):
    r = requests.get(u, headers=H, timeout=180); time.sleep(1.5); return r
# 1) what does the JSON search answer? (shape, columns)
for t in ['Urval2', 'urval2', 'urv2', '2']:
    u = API + '/searchTotal?' + urllib.parse.urlencode({'searchfor': '', 'searchterm': 'HT26', 'searchkategori': '', 'pagesize': 5, 'tillfalle': t, 'page': 1, 'utbildningstyp': 'program'})
    try:
        r = get(u); say('searchTotal', t, r.status_code, r.headers.get('content-type'), r.text[:1500].replace('\n', ' '))
    except Exception as e: say('searchTotal', t, 'ERR', e)
# 2) find the export parameters that give a file
ok = None
for kind, t, vy in itertools.product(['csv', 'excel'], ['Urval2', 'urval2', 'urv2', '2', 'Urval 2'], ['antagningspoang', 'antagningspoang-urv2', 'antagna']):
    try:
        r = get(url(kind, 'HT26', t, vy)); ct = r.headers.get('content-type', ''); cd = r.headers.get('content-disposition', '')
        say('probe', kind, t, vy, r.status_code, ct, cd, len(r.content), repr(r.content[:200]))
        if r.status_code == 200 and len(r.content) > 5000 and 'html' not in ct:
            ok = (kind, t, vy); open('out/raw/probe-HT26.' + ('csv' if kind == 'csv' else 'xlsx'), 'wb').write(r.content); break
    except Exception as e: say('probe', kind, t, vy, 'ERR', e)
say('chosen', ok)
if ok:
    kind, t2, vy = ok
    t1 = t2.replace('2', '1')
    for y in range(20, 27):
        for tf in (t1, t2):
            term = 'HT%d' % y
            try:
                r = get(url(kind, term, tf, vy))
                ext = 'csv' if kind == 'csv' else 'xlsx'
                open('out/raw/%s-%s.%s' % (term, tf, ext), 'wb').write(r.content)
                say(term, tf, r.status_code, len(r.content))
            except Exception as e: say(term, tf, 'ERR', e)
say('done')
