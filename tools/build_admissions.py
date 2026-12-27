# tools/build_admissions.py: turns UHR's raw statistics (the CSV files tools/fetch_uhr.py saved on the data/uhr branch)
# into content/admissions/programs.json for Vägen dit, and prints a report: how many programmes, how many matched to a
# profession, and the largest programmes with no profession (worth asking why).
# Usage: python3 tools/build_admissions.py <folder with HT20-Urval2.csv … HT26-Urval2.csv>
# Keeps programmes students apply to with gymnasium grades or the högskoleprov (a BI or HP group). Urval 2 only.
# Values: a number = the cut-off; "AA" = all eligible applicants got in (UHR writes *); no value = nobody in that group.
import csv, io, json, os, re, sys, glob, collections
SRC = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
regions = json.load(open(os.path.join(ROOT, 'content/world/regions.json')))
CITY = {c.lower(): r['id'] for r in regions for c in r['cities']}
CITY.update({'ortsoberoende': 'dist', 'internet mm': 'dist'})
RULES = {k: v for k, v in json.load(open(os.path.join(ROOT, 'content/admissions/match.json'))).items() if not k.startswith('_')}
match = {k: ([re.compile(p, re.I) for p in v if not p.startswith('!')], [re.compile(p[1:], re.I) for p in v if p.startswith('!')]) for k, v in RULES.items()}
# programmes a gymnasium student can't apply to: entry to a later term, or only for people with work experience
NOT_FOR_STUDENTS = re.compile(r'senare del|erfarenhetsbaserad|yrkeserfarenhe|yrkesverksam', re.I)
files = sorted(glob.glob(os.path.join(SRC, 'HT2?-Urval2.csv')))
terms = ['HT20' + os.path.basename(f)[2:4] for f in files]
P = {}  # (name, school, city) -> programme
for f, term in zip(files, terms):
    rows = list(csv.reader(io.StringIO(open(f, encoding='utf-8-sig').read()), delimiter=';'))
    rows = rows[1:]  # the export's first line is the header glued to the first row; that row is a master's programme
    for r in rows:
        if len(r) < 13 or r[0] != 'Program': continue
        name, school, code, city, grp, val = r[1].replace('\u00ad', '').strip(), r[2].strip(), r[3], r[5].strip().title(), r[9], r[10]
        if grp not in ('BI', 'BII', 'HP'): continue
        k = (name.lower(), school, city.lower())
        p = P.setdefault(k, {'n': name, 's': school, 'o': city, 'k': {}, 'size': 0, 'code': code})
        if term == terms[-1]: p['code'] = code
        v = 'AA' if val == '*' else None if val in ('-', '') else float(val.replace(',', '.'))
        if v is not None: p['k'].setdefault(term, {})[grp] = v
        if term == terms[-1]:
            try: p['size'] += int(r[11]) + int(r[12])
            except ValueError: pass
out, unmatched, nocity = [], collections.Counter(), collections.Counter()
for p in P.values():
    recent = [p['k'].get(t, {}) for t in terms[-2:]]
    if not any('BI' in g or 'HP' in g for g in recent): continue  # no longer offered, or not open to gymnasium grades / HP
    if NOT_FOR_STUDENTS.search(p['n']): continue
    if re.search(r'kompletterande pedagogisk|\bkpu\b|påbyggnad|magister|master', p['n'], re.I): continue  # for people who already have a degree
    p['r'] = CITY.get(p['o'].lower(), '')
    if not p['r']: nocity[p['o']] += 1
    p['j'] = [j for j, (yes, no) in match.items() if any(x.search(p['n']) for x in yes) and not any(x.search(p['n']) for x in no)]
    if p['o'] == 'Ortsoberoende': p['o'] = 'Distans'
    if not p['j']: unmatched[p['n']] += p['size']
    out.append({'n': p['n'], 's': p['s'], 'o': p['o'], 'r': p['r'], 'c': p['code'], 'j': p['j'], 'k': p['k']})
out.sort(key=lambda p: (p['n'], p['s']))
doc = {'source': 'UHR antagningsstatistik (uhr.se), urval 2, höstterminer', 'terms': terms, 'latest': terms[-1], 'p': out}
json.dump(doc, open(os.path.join(ROOT, 'content/admissions/programs.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
m = sum(1 for p in out if p['j'])
print('terms', terms, '| programmes', len(out), '| matched to a profession', m, '| unmatched', len(out) - m)
print('cities without region', dict(nocity))
print('largest unmatched (by admitted + reserves, latest term):')
for n, s in unmatched.most_common(45): print('  %6d  %s' % (s, n))
