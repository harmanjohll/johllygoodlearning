# Stamp index.html with the build number from app/version.js: every file of the studio is loaded as file?v=N, so a new
# build never runs beside an old file still held in a cache (GitHub Pages lets a browser keep each file for 10 minutes).
# Run after bumping n in app/version.js: python3 tools/stamp.py
import os, re
root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
n = re.search(r'\bn:\s*(\d+)', open(os.path.join(root, 'app', 'version.js')).read()).group(1)
p = os.path.join(root, 'index.html')
s = open(p).read()
t = re.sub(r'((?:src|href)="(?:app|bench)/[^"?]+\.(?:js|css))(?:\?v=\d+)?"', r'\1?v=' + n + '"', s)
open(p, 'w').write(t)
print('index.html stamped with v=' + n, '(%d files)' % len(re.findall(r'\?v=' + n + '"', t)))
