# tools/fetch_uni.py: fetches every university programme (not single courses) and its starts from Skolverket's open Susa-navet
# API (CC0) into out/uni/, for the entry requirements in Vägen dit. Runs on GitHub Actions (yh-data.yml) when the commit
# message has [uni]; tools/build_req.py on the app's branch reads the files. Polite: one request at a time with pauses.
import collections, datetime, gzip, json, os, time, requests
os.makedirs('out/uni', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)', 'Accept': 'application/json'}
B = 'https://api.skolverket.se/susa-navet/emil3/'
log = open('out/log.txt', 'w')
def say(*a): print(*a); log.write(' '.join(map(str, a)) + '\n'); log.flush()
say('fetched', datetime.date.today().isoformat())
def pages(kind, pick):
    out, page, n, total, seen = [], 0, 1, None, 0
    while page < n:
        for attempt in range(5):
            try:
                r = requests.get(B + kind, params={'schoolType': 'HS', 'size': 1000, 'page': page}, headers=H, timeout=240)
                if r.ok: break
                say(kind, page, r.status_code, r.text[:200])
            except requests.RequestException as e: say(kind, page, e)
            time.sleep(20)
        r.raise_for_status(); d = r.json(); rows = d.get(kind) or []; seen += len(rows)
        if page == 0: say(kind, 'first row', json.dumps(rows[0], ensure_ascii=False)[:1500])
        out += [x for x in rows if pick(x)]; n, total = d['page']['totalPages'], d['page']['totalElements']; page += 1; time.sleep(1.5)
    say(kind, 'seen', seen, 'of', total, 'kept', len(out)); assert seen == total
    return out
conf = collections.Counter()
def prog(x):
    c = x.get('content') or {}; k = (c.get('configuration') or {}).get('code'); conf[k] += 1
    if k != 'program': return False
    c.pop('description', None); return True
infos = pages('educationInfos', prog); say('kinds', dict(conf)); ids = {x['content']['identifier'] for x in infos}
events = pages('educationEvents', lambda x: (x.get('content') or {}).get('education') in ids)
provs = pages('educationProviders', lambda x: True)
for k, v in [('infos', infos), ('events', events), ('providers', provs)]:
    with gzip.GzipFile('out/uni/%s.json.gz' % k, 'wb', mtime=0) as f: f.write(json.dumps(v, ensure_ascii=False, separators=(',', ':')).encode())
