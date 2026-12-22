# Build the preview page for the Artifact tool from secondary/index.html:
# the body fragment (title, links, markup, scripts) plus a map of supporting files.
import re, json, os, sys
root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
src = open(os.path.join(root, 'index.html')).read()
head = re.search(r'<head>(.*?)</head>', src, re.S).group(1)
body = re.search(r'<body>(.*?)</body>', src, re.S).group(1)
keep = [l for l in head.strip().split('\n') if not re.match(r'\s*<meta (charset|name="viewport"|name="description")', l)]
page = '\n'.join(keep) + '\n' + body.strip() + '\n'
# the preview serves each file once per version, so the cache stamp (file?v=N) is not needed there
page = re.sub(r'\?v=[0-9a-z]+"', '"', page)
# drop script tags for files that do not exist yet, so the preview has no 404s
def _keep(m):
    return m.group(0) if os.path.exists(os.path.join(root, m.group(1))) else ''
page = re.sub(r'<script src="((?:app|bench)/[^"]+)"></script>\n?', _keep, page)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'secondary-studio.html')
open(out, 'w').write(page)
files = {}
for m in re.finditer(r'(?:href|src)="((?:app|bench)/[^"?]+)(?:\?v=[0-9a-z]+)?"', src):
    rel = m.group(1)
    p = os.path.join(root, rel)
    if os.path.exists(p): files[rel] = p
    else: print('MISSING', rel, file=sys.stderr)
json.dump(files, open(os.path.join(os.path.dirname(out), 'secondary-studio.files.json'), 'w'), indent=1)
print(out); print(json.dumps(files, indent=1))
