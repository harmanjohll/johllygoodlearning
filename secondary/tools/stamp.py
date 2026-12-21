# Stamp every file of the studio in index.html with a short fingerprint of its own contents: file?v=3f9a1c2e.
# A new build never runs beside an old file still held in a cache (GitHub Pages lets a browser keep each file for
# 10 minutes), and a file that did not change keeps its stamp, so a device fetches again only the files that changed.
# Until v115 every file carried the build number, so each new version made every device fetch all 67 files again.
# Run after any change to a file the studio loads: python3 tools/stamp.py
import hashlib, os, re
root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
p = os.path.join(root, 'index.html')
s = open(p).read()
n = [0]
def stamp(m):
    path = m.group(1)
    with open(os.path.join(root, m.group(2)), 'rb') as f:
        h = hashlib.sha256(f.read()).hexdigest()[:8]
    n[0] += 1
    return path + '?v=' + h + '"'
t = re.sub(r'((?:src|href)="((?:app|bench)/[^"?]+\.(?:js|css)))(?:\?v=[0-9a-z]+)?"', stamp, s)
open(p, 'w').write(t)
print('index.html stamped: %d files, each with a fingerprint of its contents' % n[0])
