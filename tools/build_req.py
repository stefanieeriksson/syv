# tools/build_req.py: the entry requirements (behörighet) for the university programmes in content/admissions/programs.json,
# from Skolverket's Susa-navet (tools/fetch_uni.py saved it on the data/yh branch). Writes content/admissions/req.json and
# prints a report. Usage: python3 tools/build_req.py <folder with infos.json.gz, events.json.gz>
# A programme is found by its school (UHR's code starts with it: "HV-91110" is p.uoh.hv) and its name or application code.
# Per programme code: q what it needs beyond basic eligibility, short ([] = nothing more), x the text as the school wrote it
# (its place in t), u the school's page. No q = the school publishes no requirements there; no entry = not found.
import collections, gzip, json, os, re, sys
SRC, ROOT = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load = lambda k: [x['content'] for x in json.load(gzip.open(os.path.join(SRC, k + '.json.gz'))) if x.get('status') == 'ACTIVE' and x.get('content')]
def sv(v, part='strings'):
    xs = (v or {}).get(part) or []
    return next((x.get('value') or x.get('content') or '' for x in xs if x.get('lang') == 'swe'), '')
key = lambda n: re.sub(r'[^a-zåäöé0-9]+', ' ', re.sub(r'\b(\d+ ?hp|programmet|program|programme|kandidat|i|med|inriktning|mot)\b', ' ', re.sub(r'programmet\b', '', n.lower()))).strip()
clean = lambda t: re.sub(r'\s+', ' ', t.replace('\u00ad', '').replace('\u2013', '-')).strip(' .,;')
LATER = re.compile(r'senare del|påbyggnad|antagning till senare|termin \d', re.I)
infos = {}
for i in load('infos'):
    lv = {l['code'] for l in i['educationLevels']}
    if 'avancerad' in lv and len(lv) == 1 or LATER.search(sv(i['title'])): continue
    infos[i['identifier']] = i
byname, bycode = collections.defaultdict(list), collections.defaultdict(list)
for e in load('events'):
    i = infos.get(e['education'])
    if not i or e.get('isCancelled'): continue
    row = (e['execution'].get('start') or '', i, sv(e.get('url'), 'urls'))
    for p in e['providers']:
        sch = p.split('.')[-1]; byname[sch, key(sv(i['title']))].append(row)
        c = (e.get('application') or {}).get('code')
        if c: bycode[sch, str(c).split('-')[-1]].append(row)
LEAD = re.compile(r'^(\**\s*(för tillträde till .{0,80}? krävs|du behöver också|du behöver( ha)?|dessutom( krävs)?|därutöver krävs|(med följande )?särskilda? behörighet|(grundläggande|allmän) behörighet|(för|på) (grundnivå|högskolestudier|studier på grundnivå|utbildning på grundnivå)|samt|och|krävs|upper secondary diploma)\b[\s:.,+*-]*|[\s:.,+*-]+)', re.I)
def parse(t):
    """-> (short list, full text). Courses are named twice, the way before 2025 ("Matematik 3c") and the new ("nivå 1c"): the short list keeps the first, in fewer words."""
    full = clean(t); a = re.split(r'Eller:|\bAlternativt:?\s*Grundläggande|\bAlternativt:', full, flags=re.I)[0].strip()
    a = re.split(r'\beller Grundläggande behörighet\s*\+|(?<=\w) Grundläggande behörighet\s*\+', a)[-1].strip()
    a = re.sub(r'\s*\beller motsvarande( kunskaper)?$', '', a)
    while LEAD.match(a): a = a[LEAD.match(a).end():]
    a = re.sub(r'\*+', '', a); a = re.sub(r'\b(alternativt|alt\.) (?=[A-ZÅÄÖ0-9])', 'eller ', a)
    a = re.sub(r'\s*/\s*', ' eller ', a)
    a = re.sub(r'( eller)? (Matematik|Fysik|Kemi|Biologi|Engelska|Historia|Samhällskunskap|Naturkunskap|Svenska) [A-E]\b(?! i)', '', a)  # the courses from before 2011
    a = re.sub(r'Matematik 2a eller (Matematik )?2b eller (Matematik )?2c', 'Matematik 2', a); a = re.sub(r'Matematik 3b eller Matematik 3c', 'Matematik 3b eller 3c', a)
    a = re.sub(r'(Samhällskunskap|Naturkunskap|Historia|Religionskunskap) 1b eller (\1 )?1a1 ?(\+|och) ?(\1 )?1a2', r'\1 1', a); a = re.sub(r'Fysik 1a eller (Fysik )?1b1 ?(\+|och) ?(Fysik )?1b2', 'Fysik 1', a)
    a = re.sub(r'\bsamt\b', ',', a); a = re.sub(r'\s*,(\s*,)*\s*', ', ', a)
    a = re.sub(r'(,? eller)? svenska som andraspråk 3', '', a, flags=re.I); a = clean(a).rstrip('+ ').strip()
    return ([a[0].upper() + a[1:]], full) if a else ([], '')
P = json.load(open(os.path.join(ROOT, 'content/admissions/programs.json')))['p']
out, how, miss, texts = {}, collections.Counter(), [], []
for p in P:
    sch, code = p['c'].lower().split('-', 1)
    r = byname.get((sch, key(p['n']))); w = 'name'
    if not r: r, w = [x for x in bycode.get((sch, code.upper()), []) if set(key(sv(x[1]['title'])).split()) & set(key(p['n']).split())], 'code'
    if not r: how['not found'] += 1; miss.append(p); continue
    _, i, u = max(r, key=lambda x: x[0]); t = sv(i.get('eligibility')); how[w] += 1; o = {}
    q, x = parse(t) if clean(t) else (None, ''); how['no requirements published' if q is None else 'more' if q else 'nothing more'] += 1
    if q is not None: o['q'] = q
    if x:
        if x not in texts: texts.append(x)
        o['x'] = texts.index(x)
    if re.match(r'https?://', u): o['u'] = u
    out[p['c']] = o
json.dump({'source': 'Skolverket, Susa-navet (CC0), uppgifter från lärosätena', 't': texts, 'p': out}, open(os.path.join(ROOT, 'content/admissions/req.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
now = [p for p in P if 'HT2026' in p['k']]
print('programmes', len(P), dict(how), '| of those with figures for HT2026:', len(now), 'found', sum(p['c'] in out for p in now), 'with requirements', sum('q' in out.get(p['c'], {}) for p in now))
print('not found', [(p['c'], p['n']) for p in miss if 'HT2026' in p['k']][:60])
if '-v' in sys.argv:
    print(collections.Counter(x['q'][0] if x.get('q') else '(basic)' for x in out.values()).most_common(45)); print(*sorted((x['q'][0] for x in out.values() if x.get('q')), key=len)[:25], sep=' | '); print(*[x['q'][0][:400] for x in out.values() if x.get('q') and len(x['q'][0]) > 190][:16], sep='\n~ ')
