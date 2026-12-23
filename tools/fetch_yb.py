# tools/fetch_yb.py: fetches Arbetsförmedlingen's Yrkesbarometer (CC0) into out/yb/, for the job outlooks. Runs on GitHub
# Actions (yh-data.yml) when the commit message has [yb]; tools/build_outlook.py on the app's branch reads the files.
# New rounds come in June and December. Keeps the national rows only (lan 00).
import datetime, json, os, re, requests
os.makedirs('out/yb', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)'}
B = 'https://data.arbetsformedlingen.se/'
log = open('out/yb/log.txt', 'w')
def say(*a): print(*a); log.write(' '.join(map(str, a)) + '\n'); log.flush()
say('fetched', datetime.date.today().isoformat())
def get(u):
    try: r = requests.get(u, headers=H, timeout=120)
    except requests.RequestException as e: say(u, e); return None
    say(u, r.status_code, r.headers.get('content-type'), len(r.content)); return r if r.ok else None
cand = [B + 'prognoser/', B + 'yrkesbarometer/', B + 'prognoser/yrkesbarometer/']
page = get(B + 'dataset/yrkesbarometer/')
if page is not None: cand += [requests.compat.urljoin(page.url, h) for h in re.findall(r'href="([^"]+)"', page.text) if re.search('prognos|yrkesbaro|filyta', h)]
files = []
for u in dict.fromkeys(cand):
    r = get(u) if not u.endswith('.pdf') else None
    if r is not None and 'html' in r.headers.get('content-type', ''):
        hs = re.findall(r'href="([^"]+)"', r.text); say(' links', hs[:60]); files += [requests.compat.urljoin(r.url, h) for h in hs if h.endswith('.json')]
files += [c + 'yrkesbarometer.json' for c in cand[:3]] + [c + 'yrkesbarometer_relationer.json' for c in cand[:3]]
for want in ('yrkesbarometer.json', 'yrkesbarometer_relationer.json'):
    for u in dict.fromkeys(f for f in files if f.rsplit('/', 1)[1] == want):
        r = get(u)
        if r is None: continue
        d = r.json(); say(want, type(d).__name__, len(d), json.dumps(d[0] if isinstance(d, list) else d, ensure_ascii=False)[:1200])
        if want == 'yrkesbarometer.json' and isinstance(d, list): d = [x for x in d if str(x.get('lan')) in ('00', '0')]; say('national rows', len(d))
        json.dump(d, open('out/yb/' + want, 'w'), ensure_ascii=False, indent=0); break
    else: say('MISSING', want)
