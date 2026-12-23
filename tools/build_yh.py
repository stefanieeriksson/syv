# tools/build_yh.py: turns the raw files from Skolverket's Susa-navet API (tools/fetch_yh.py saved them on the data/yh
# branch) into content/admissions/yh.json for the YH page, and prints a report: programmes, how many matched to a
# profession, and the most common names with no profession.
# Usage: python3 tools/build_yh.py <folder with educationInfos.json.gz, educationEvents.json.gz, educationProviders.json.gz, official.txt>
# Keeps full programmes only ("program"; the short courses are "kurspaket"), and skips cancelled starts.
# One entry per programme: i id, n name, s school, u the school's page, y the official page's address, a area (sector id),
# c YH points, v pace %, o towns, r regions ("dist" = distance), t starts ("2027-08"), l last day to apply (often missing),
# e what it asks for (basic, courses, work, other), q courses, x other requirements as written, f fee, j professions.
import collections, gzip, json, os, re, sys
SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load = lambda k: [x['content'] for x in json.load(gzip.open(os.path.join(SRC, k + '.json.gz'))) if x.get('status') == 'ACTIVE']
infos, events, provs = load('educationInfos'), load('educationEvents'), {p['identifier']: p for p in load('educationProviders')}
official = dict(re.search(r's=((\w+?)-.*)$', l.strip()).group(2, 1) for l in open(os.path.join(SRC, 'official.txt')) if 's=' in l)  # number -> exact address
fetched = open(os.path.join(SRC, '..', 'log.txt')).readline().split()[-1]
RULES = {k: v for k, v in json.load(open(os.path.join(ROOT, 'content/admissions/match_yh.json'))).items() if not k.startswith('_')}
match = {k: ([re.compile(p, re.I) for p in v if p[0] != '!'], [re.compile(p[1:], re.I) for p in v if p[0] == '!']) for k, v in RULES.items()}
for j in RULES: assert os.path.isdir(os.path.join(ROOT, 'content/professions', j)), 'unknown profession ' + j
# county (the first two digits of the municipality code) -> region id in content/world/regions.json
COUNTY = {'01': 'sthlm', '03': 'mitt', '04': 'mitt', '17': 'mitt', '18': 'mitt', '19': 'mitt', '20': 'mitt', '21': 'mitt', '05': 'ost', '06': 'ost',
          '07': 'ost', '08': 'ost', '09': 'ost', '10': 'syd', '12': 'syd', '13': 'vast', '14': 'vast', '22': 'norr', '23': 'norr', '24': 'norr', '25': 'norr'}
# subject group (SUN, digits 4-5 of the code) -> sector id in content/world/sectors.json
AREA = {'14': 'skola', '21': 'kultur', '32': 'kultur', '34': 'pengar', '38': 'trygg', '48': 'teknik', '52': 'teknik', '54': 'teknik', '58': 'teknik',
        '62': 'hav', '64': 'hav', '72': 'vard', '76': 'social', '81': 'kultur', '84': 'teknik', '85': 'trygg', '86': 'trygg', '99': 'kultur'}
WORK = re.compile(r'erfarenhet|\b(år|månader) (heltid|halvtid)|månader eller motsvarande|anställning', re.I)
def text(v):
    s = (v or {}).get('strings') or [{}]
    return (s[0].get('content') or s[0].get('value') or '').replace('\u00ad', '')
def link(v):
    u = ((v or {}).get('urls') or [{}])[0].get('value') or ''
    return u if re.match(r'https?://', u) else ''
clean = lambda s: re.sub(r'\s+', ' ', s).strip()
def requirements(t):
    """-> (kind, courses, other lines). The text is a fixed paragraph on basic eligibility, then what this programme adds."""
    head, sep, rest = t.partition('Förutom detta ställs följande krav:')
    if not head.startswith('Du är behörig att antas till en yrkeshögskole'): head, rest = '', t  # written freely (the fire service, chimney sweeps)
    elif not sep: return 'basic', [], []
    courses, other, inc = [], [], False
    for l in map(clean, rest.split('\n')):
        if not l: continue
        if l == 'Förkunskapskurser:': inc = True; continue
        if inc and l.startswith('•'):
            c = re.sub(r':? ?\d+ poäng$', '', l[1:].strip()).strip()
            c = re.sub(r'^Svenska (\d) (?:eller|alt\.?) Svenska som andra ?språk \1$', r'Svenska \1 eller Svenska som andraspråk \1', c)
            if c not in courses: courses.append(c)
        else: other.append(l)
    other = [l for l in other if not re.fullmatch(r'Grundläggande \+ Examen från gymnasieskolan \([^)]*\)', l)]  # says no more than the basics (chimney sweeps)
    kind = 'work' if any(WORK.search(l) for l in other) else 'other' if other else 'courses' if courses else 'basic'
    return kind, courses, other
byedu = collections.defaultdict(list)
for e in events:
    if not e.get('isCancelled'): byedu[e['education']].append(e)
out, unmatched, warn = [], collections.Counter(), collections.Counter()
for i in infos:
    if i['configuration']['code'] != 'program': continue
    ev = byedu.get(i['identifier'])
    if not ev: warn['no start (cancelled)'] += 1; continue
    ev.sort(key=lambda e: e['execution']['start'])
    name, num = clean(text(i['title'])), i['identifier'].rsplit('.', 1)[1]
    p = {'i': num, 'n': name, 's': clean(text(provs[ev[0]['providers'][0]]['name'])) if ev[0]['providers'][0] in provs else ''}
    if not p['s']: warn['no school name'] += 1
    p['u'] = link(i.get('url')) or link(ev[0].get('url'))
    if num in official: p['y'] = official[num]
    else: warn['no official page'] += 1
    p['a'] = AREA.get(i['subjects'][0]['code'][3:5], 'trygg' if 'olyckor' in name or 'Skorsten' in name else '')
    if not p['a']: warn['no area ' + i['subjects'][0]['code']] += 1
    p['c'] = i['credits']['credits']
    p['v'] = (ev[0].get('paceOfStudy') or {}).get('percentage') or 100
    towns, regs = [], []
    for e in ev:
        for l in e.get('locations') or []:
            t, r = clean(l.get('town') or '').title(), COUNTY.get((l.get('areaCode') or '')[:2])
            if t and t not in towns: towns.append(t)
            if r and r not in regs: regs.append(r)
            if not r: warn['no region ' + str(l)] += 1
        if 'distance' in e and 'dist' not in regs: regs.append('dist')
    p['o'], p['r'] = towns, regs
    p['t'] = sorted({e['execution']['start'][:7] for e in ev})
    last = sorted({e['application']['last'] for e in ev if (e.get('application') or {}).get('last')})
    if last: p['l'] = last
    p['e'], q, x = requirements(text(i['eligibility']))
    if q: p['q'] = q
    if x: p['x'] = x
    if any(e.get('fees') for e in ev): p['f'] = 1
    p['j'] = [j for j, (yes, no) in match.items() if any(r.search(name) for r in yes) and not any(r.search(name) for r in no)]
    if not p['j']: unmatched[name] += 1
    out.append(p)
out.sort(key=lambda p: (p['n'].lower(), p['s']))
json.dump({'source': 'Skolverket, Susa-navet (CC0), uppgifter från Myndigheten för yrkeshögskolan', 'fetched': fetched, 'p': out},
          open(os.path.join(ROOT, 'content/admissions/yh.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('programmes', len(out), '| matched to a profession', sum(1 for p in out if p['j']), '|', dict(warn))
print('asks for', dict(collections.Counter(p['e'] for p in out)), '| distance', sum('dist' in p['r'] for p in out))
print('per profession', dict(collections.Counter(j for p in out for j in p['j'])))
print('most common unmatched', unmatched.most_common(40))
