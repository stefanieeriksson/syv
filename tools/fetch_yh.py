# tools/fetch_yh.py: step one: what does the Susa-navet API offer? Saves its description to out/.
import os, time, requests
os.makedirs('out', exist_ok=True)
H = {'User-Agent': 'vad-passar-mig (study guidance app for upper secondary students; github.com/stefanieeriksson/syv)', 'Accept': 'application/json'}
B = 'https://api.skolverket.se/susa-navet'
log = open('out/log.txt', 'w')
for p in ['/v3/api-docs', '/v3/api-docs/swagger-config', '/api-docs', '/emil3/v3/api-docs', '/swagger-ui/swagger-initializer.js']:
    try:
        r = requests.get(B + p, headers=H, timeout=60)
        log.write('%s %s %s %d\n' % (p, r.status_code, r.headers.get('content-type'), len(r.content)))
        if r.ok: open('out/' + p.strip('/').replace('/', '_') + '.txt', 'wb').write(r.content)
    except Exception as e: log.write('%s ERR %s\n' % (p, e))
    time.sleep(1)
