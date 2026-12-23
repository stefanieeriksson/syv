# tools/build_outlook.py: turns Arbetsförmedlingen's Yrkesbarometer (tools/fetch_yb.py saved it on the data/yh branch) into
# content/world/outlook.json, the job outlooks. Each profession.json names its occupation(s) in "yb", exactly as the
# Yrkesbarometer spells them. Several are fine when they are rated the same; the tool stops if they aren't.
# Usage: python3 tools/build_outlook.py <folder with yrkesbarometer.json and log.txt>
# Per job: o job opportunities now (stora, medelstora, små), f demand in five years (öka, vara oförändrad, minska), national
# figures. Jobs with no "yb", or whose occupation has no rating, are left out: the app then says there is none.
import json, os, re, sys
SRC, ROOT = sys.argv[1], os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'content/professions')
yb = {x['yb_yrke']: x for x in json.load(open(os.path.join(SRC, 'yrkesbarometer.json'))) if x['lan'] == '00'}
jobs, unrated, none = {}, [], []
for id in json.load(open(os.path.join(P, 'index.json'))):
    names = json.load(open(os.path.join(P, id, 'profession.json'))).get('yb')
    if not names: none.append(id); continue
    for n in names: assert n in yb, '%s: no occupation called "%s" in the Yrkesbarometer' % (id, n)
    got = {(yb[n]['jobbmojligheter'], yb[n]['prognos']) for n in names}
    assert len(got) == 1, '%s: its occupations are rated differently: %s' % (id, got)
    o, f = got.pop()
    if o: jobs[id] = {'o': o, 'f': f}
    else: unrated.append(id)
out = {'source': 'Arbetsförmedlingen, Yrkesbarometern (CC0)', 'round': next(iter(yb.values()))['omgang'],
       'fetched': re.search(r'fetched (\S+)', open(os.path.join(SRC, 'log.txt')).read()).group(1), 'jobs': jobs}
with open(os.path.join(ROOT, 'content/world/outlook.json'), 'w') as h:
    h.write(json.dumps({k: v for k, v in out.items() if k != 'jobs'}, ensure_ascii=False, indent=1)[:-2] + ',\n "jobs": {\n' + ',\n'.join('  %s: %s' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in jobs.items()) + '\n }\n}\n')
print('round', out['round'], '| rated', len(jobs), '| occupation not rated', len(unrated), unrated, '| no fair match', len(none), none)
