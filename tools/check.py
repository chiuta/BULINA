#!/usr/bin/env python3
"""BULINA: verifică dacă lista publică AMCCRS s-a schimbat. Nu publică date; doar compară o amprentă.
Utilizare: check.py tools/amccrs.sha256  (cod de ieșire 3 = schimbat). SPDX-License-Identifier: Apache-2.0"""
import hashlib, json, os, re, sys, urllib.request

PAGE = 'https://amccrs-pmb.ro/lista-imobile-2/'
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'BULINA-check (alexio@trom.tf)'}), timeout=90).read().decode('utf-8', 'replace')
m = re.search(r'"data_request_url":("(?:[^"\\]|\\.)*")', get(PAGE))
url = json.loads(m.group(1))
assert url.startswith('https://amccrs-pmb.ro/wp-admin/admin-ajax.php?'), 'adresă neașteptată'
rows = json.loads(get(url))
assert len(rows) > 1000, 'listă incompletă'
keys = ('adresa', 'nr', 'sector', 'ultimaincadrareinclasaderisc', 'anulelaborariiexpertizeitehnice')
digest = hashlib.sha256('\n'.join(sorted('|'.join(str(r['value'].get(k, '')).strip() for k in keys) for r in rows)).encode()).hexdigest()
print(len(rows), digest)
store = sys.argv[1]
old = open(store).read().split() if os.path.exists(store) else []
if '--save' in sys.argv:
    open(store, 'w').write(f'{digest} {len(rows)}\n')
elif not old or old[0] != digest:
    sys.exit(3)
