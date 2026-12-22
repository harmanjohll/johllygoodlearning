# Two widgets must not style the same class differently: whichever file loads last would win on every page.
# (Until v118 the cell drawings and the clip player both used .cl-svg, and every clip stopped at 330 px on an iPad.)
# usage: python3 tools/clashtest.py
import re, glob, collections, os, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
own = collections.defaultdict(dict)
for f in sorted(glob.glob('app/widgets/*.js') + glob.glob('app/*.js') + glob.glob('app/*.css')):
    s = open(f).read()
    css = s if f.endswith('.css') else '\n'.join(re.findall(r"(?:S|Studio)\.css\('[^']+', `(.*?)`\)", s, re.S))
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'@[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', css)   # leave media queries and keyframes out
    for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', css):
        for part in sel.split(','):
            part = re.sub(r'\s+', ' ', part.strip())
            if part.startswith('.'): own[part].setdefault(f, []).append(re.sub(r'\s+', '', body).rstrip(';'))
bad = [(k, v) for k, v in sorted(own.items()) if len(v) > 1 and len({'|'.join(b) for b in v.values()}) > 1]
for k, v in bad:
    print('CLASH', k); [print('   ', f, ' || '.join(b)[:150]) for f, b in v.items()]
print('%d selectors, %d styled differently by two files' % (len(own), len(bad)))
sys.exit(1 if bad else 0)
