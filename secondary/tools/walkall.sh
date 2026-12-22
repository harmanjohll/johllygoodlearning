#!/bin/bash
# Walk every lesson and the quiz of the given topics at 390 px, no screenshots, summarise.
# With CHECKS=1 it walks each lesson's check (Show you know it) instead.
cd "$(dirname "$0")"
for t in "$@"; do
  ls=$(cd .. && node -e "
global.window=global; const S={TOPICS:{},topic(t){S.TOPICS[t.id]=t},widget(){},css(){},el(){},esc:s=>s,onTheme(){},reducedMotion(){return true},shuffled:a=>a,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),decHTML:()=>0,decRow:()=>({}),longDiv:()=>({}),potato:{},alg:{it:s=>s}}; window.Studio=S;
require('./app/fresh.js'); require('./app/topics/$t.js'); console.log(S.TOPICS['$t'].lessons.map(l=>l.id).join(' '));")
  if [ -n "$CHECKS" ]; then ls=$(for x in $ls; do echo "c:$x"; done); else ls="$ls quiz"; fi
  for l in $ls; do
    out=$(timeout 180 node walk.cjs "$t" "$l" 390 0 2>&1)
    echo "$out" | python3 -c "
import sys,json
s=sys.stdin.read()
try:
  i=s.index('{'); d=json.loads(s[i:])
  ok = not d['issues'] and not d['errs']
  print(('OK  ' if ok else 'BAD ')+'$t/$l', '' if ok else json.dumps({'issues':d['issues'][:6],'errs':d['errs'][:4]}))
except Exception as e:
  print('FAIL $t/$l', s[-400:].replace('\n',' '))
"
  done
done
