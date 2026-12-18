# tools/fetch_uhr.py: discovery run 2: how does UHR's statistics page call /api/antagningsstatistik?
# Saves the code around each call in site.js, and the page's own markup for the search, to out/apictx.txt.
import re, requests, os
os.makedirs('out', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)'}
o = open('out/apictx.txt', 'w')
page = requests.get('https://www.uhr.se/studier-och-antagning/antagningsstatistik/', headers=H, timeout=60).text
for m in re.finditer(r'<[^>]*(?:antagningsstatistik|data-term|data-api|vue|app)[^>]*>', page, re.I):
    o.write('TAG ' + m.group(0)[:600] + '\n')
src = re.search(r'src="(/assets/site\.js[^"]*)"', page).group(1)
js = requests.get('https://www.uhr.se' + src, headers=H, timeout=60).text
for m in re.finditer(r'/api/antagningsstatistik', js):
    o.write('\n===== at %d\n%s\n' % (m.start(), js[max(0, m.start() - 6000):m.start() + 3000]))
for k in ['searchterm', 'selectedTerm', 'urval', 'antagningspoang', 'Antagningspoang', 'tillfalle']:
    o.write('\n## %s: %d hits\n' % (k, js.count(k)))
o.close()
