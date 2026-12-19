#!/bin/bash
cd "$(dirname "$0")"
for t in "p-light shadow" "c-part warmdye" "b-cell agar" "m-num oddfactors" "p-light turn" "c-part thermo" "m-num hcflcm" "b-cell cellsize" "c-part cool" "m-num fold" "p-light ghost" "b-cell vary" "c-part coolwater" "b-cell agarwarm" "p-light turnwide" "m-num cutthree" "p-light hinge" "m-num decimals" "c-part squash" "b-cell potato" "m-alg sticks" "m-alg stickstri" "m-alg three" "m-alg fare" "m-alg grid" "m-func walk" "m-func scales" "p-meas massvol" "p-meas marbles" "c-exp solcurve" "c-exp pieces" "c-exp seasalt" "c-exp spots" "c-part foil" "c-part chains" "p-dyn doorpull" "p-dyn bounce" "p-dyn spring" "p-dyn depth" "p-tp coolrate" "p-tp rod" "p-tp wrap" "p-tp warm" "m-rat taste" "m-rat sale" "c-chg fizzmass" "c-chg neutvol" "c-chg candlejar" "c-chg rustair" "b-eco woodlice" "b-eco litter" "b-eco caterpillar" "b-eco duckweed" "p-elec wire" "p-elec arrange" "p-elec emag" "p-elec coil" "b-nuth starch" "b-nuth eggwhite" "b-nuth tubing" "b-nuth drinks" "b-trs celery" "b-trs jelly" "b-trs pulse" "b-trs raisins" "b-repro kinds" "b-repro billions" "b-repro smoke" "b-repro clear" "m-speed journey" "m-speed roundtrip" "m-speed tank" "m-speed echo"; do
  set -- $t
  node walkinv.cjs $1 $2 390 0 3 > reg-$2.json 2>&1
  node -e "const r=JSON.parse(require('fs').readFileSync('reg-$2.json','utf8'));console.log('$1/$2', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')" 2>/dev/null || echo "$1/$2 WALK FAILED"
done
node rigtap.cjs | grep -c PASS
node rigtap.cjs | grep FAIL
for v in list steps kinds; do node planwalk.cjs $v 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('plan/'+r.variant, r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"; done
node finishdraft.cjs
node fitkeys.cjs
node followtest.cjs | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('follow', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node booktest.cjs | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('book', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node aimtest.cjs | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('aim', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node shapetest.cjs | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('shapes', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node mixtest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('mix', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node mixturestest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('mixtures widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node atomstest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('atom widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node forcestest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('forces widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node changetest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('change widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node ecotest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('eco widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node circuittest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('circuit widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node electest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('elec widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node digesttest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('digest widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node transporttest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('transport widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node reprotest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('reproduction widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node ratiotest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('ratio widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node integertest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('integer widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node speedtest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('speed widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node heattest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('heat widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node prestest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('pressure and energy widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node bridgetest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('bridges', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node sliptest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('slip', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node algtest.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);console.log('algebra widgets', r.issues.length||r.errs.length ? 'ISSUES '+JSON.stringify(r.issues)+JSON.stringify(r.errs) : 'OK')})"
node graphtest.cjs 390 | grep -q 'graph widgets OK' && echo 'graph widgets OK' || echo 'graph widgets ISSUES'
node measuretest.cjs 390 | head -1
bash walkall.sh m-num p-meas c-exp c-part p-dyn p-tp m-rat c-chg b-eco p-elec b-nuth b-trs b-repro m-speed
curl -s -m 2 http://127.0.0.1:8787/health >/dev/null && echo "sync $(node synctest.cjs | tail -1)" || echo 'sync skipped: start the locker with  cd ../sync && npx wrangler dev --port 8787 --ip 127.0.0.1'
node audit.cjs 390 | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const r=JSON.parse(s);const bad=r.bad.filter(x=>!/^#\/mix/.test(x));console.log('audit', r.routes, 'routes', bad.length||r.boot.length ? 'ISSUES '+JSON.stringify(bad)+JSON.stringify(r.boot) : 'OK')})"
echo done
