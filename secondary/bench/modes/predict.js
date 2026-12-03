/* =========================================================
   Secondary Studio test bench: PREDICT
   Physics, motion graphs. Sketch the graph first, then watch
   the run, compare phase by phase, scrub, and see the link
   between gradient, area and the companion graph.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;
  const N = 241; // sketch resolution across the time axis

  /* ---------- scenarios ---------- */
  const SCENARIOS = [
    {
      id: 'bootlace', label: 'The bootlace', kind: 'distance',
      story: 'A striker jogs back at a steady 3 m/s for 4 s, stops for 3 s to tie a bootlace, then jogs on at the same pace for another 3 s.',
      tMax: 10, yMax: 24, tickX: 1, tickY: 4, comp: { yMax: 4, tickY: 1 }, breaks: [4, 7],
      dt: 1, mover: 'player', dTot: 21, stripTick: 5, legend: 'tl',
      d: (t) => (t <= 4 ? 3 * t : t <= 7 ? 12 : 12 + 3 * (t - 7)),
      v: (t) => (t < 4 ? 3 : t < 7 ? 0 : 3),
      phases: [
        { t0: 0, t1: 4, name: 'Jogging back', truth: 'a straight line rising 3 m every second; a steady speed gives a constant gradient' },
        { t0: 4, t1: 7, name: 'Tying the bootlace', truth: 'a flat line at 12 m; he covers no distance while he is stopped' },
        { t0: 7, t1: 10, name: 'Jogging on', truth: 'a straight line with the same gradient as the first part, because his pace is the same' },
      ],
      probes: [
        { curved: 'Your line curves while he jogs back. His pace is steady, so what does a steady pace do to the gradient of a graph of distance against time?', flat: 'Your line is flat while he is jogging. What does a flat line on this graph say about the distance he covers?', down: 'Your line falls while he jogs. Can the total distance he has covered ever go down?', partial: 'The shape is right for the first 4 s. At 3 m/s, how far has he gone by 4 s, and does your line reach that?', any: 'Look at the first 4 s. How far does he travel in each second, and what shape does that give?' },
        { up: 'Your line keeps rising while he ties his bootlace. How much distance does he cover in those 3 s, and what does that mean for the line?', down: 'Your line drops while he is stopped. Can the distance he has covered go down while he stands still?', any: 'What happens to the distance he has covered while he ties his bootlace?' },
        { partial: 'He jogs on at the same pace as before. How should the steepness of the last part compare with the first?', flat: 'Your line stays flat at the end, but he jogs on. What should happen to the distance once he moves again?', curved: 'Your last part curves. He jogs on at a steady pace; what shape does a steady pace give?', down: 'Your line falls at the end. Can the distance he has covered go down when he jogs on?', any: 'How should the last 3 s compare with the first 4 s, given he keeps the same pace?' },
      ],
      allMatch: 'Your sketch follows the run in every phase. Scrub to 2 s: how could you read his speed straight off this graph, without the numbers in the story?',
    },
    {
      id: 'winger', label: 'The winger', kind: 'speed',
      story: 'From rest, a winger accelerates uniformly for 3 s to 8 m/s, holds that speed for 4 s, then slows uniformly to rest in 2 s.',
      tMax: 9, yMax: 10, tickX: 1, tickY: 2, comp: { yMax: 60, tickY: 10 }, breaks: [],
      dt: 0.5, mover: 'player', dTot: 52, stripTick: 10, legend: 'tl',
      v: (t) => (t < 3 ? (8 * t) / 3 : t < 7 ? 8 : Math.max(0, 8 - 4 * (t - 7))),
      d: (t) => (t < 3 ? (4 / 3) * t * t : t < 7 ? 12 + 8 * (t - 3) : 44 + 8 * (t - 7) - 2 * (t - 7) * (t - 7)),
      phases: [
        { t0: 0, t1: 3, name: 'Accelerating', truth: 'a straight line from 0 up to 8 m/s; uniform acceleration adds the same speed every second, about 2.7 m/s each second' },
        { t0: 3, t1: 7, name: 'Holding speed', truth: 'a flat line at 8 m/s; constant speed' },
        { t0: 7, t1: 9, name: 'Slowing to rest', truth: 'a straight line falling from 8 m/s to 0 in 2 s, steeper than the start because he slows faster than he sped up' },
      ],
      probes: [
        { flat: 'Your first part is flat, but he starts from rest and speeds up. What is his speed at 0 s, and what happens to it in the first 3 s?', curved: 'Your first part curves. Uniform acceleration means his speed rises by the same amount every second; what shape does that give?', down: 'Your line falls at the start. Is the winger speeding up or slowing down in the first 3 s?', partial: 'Your line rises, which is right. What speed should he have at 3 s, when the acceleration ends, and does your line reach it?', any: 'What is his speed at 0 s and at 3 s, and how does it change in between?' },
        { up: 'Your middle part keeps rising. On a graph of speed against time, what would a rising line say about his speed while he holds 8 m/s?', zero: 'Your middle part sits at zero. Is he standing still, or moving at a steady speed?', down: 'Your middle part falls, but he holds his speed for 4 s. What does a constant speed look like on this graph?', partial: 'The shape is right; check the height. What speed does he hold for those 4 s?', any: 'What does holding a steady 8 m/s look like on a graph of speed against time?' },
        { flat: 'Your line stays level at the end, but he slows to rest. Where must the line finish at 9 s?', zero: 'Your line drops to zero at once. He takes 2 s to slow down; how does the line get from 8 m/s to zero?', up: 'Your line rises at the end. Is he speeding up or slowing down in the last 2 s?', partial: 'He loses 8 m/s in 2 s. How steep is that compared with speeding up, which took 3 s?', curved: 'Your last part curves. He slows uniformly; what shape does a uniform change of speed give?', any: 'Where must the line end at 9 s, and how does it get there?' },
      ],
      allMatch: 'Your sketch follows the run in every phase. How could you find the total distance he covers from this graph alone?',
    },
    {
      id: 'keeper', label: 'The goalkeeper', kind: 'distance',
      story: 'A goalkeeper comes off her line at 6 m/s and slows down steadily, stopping at the ball 12 m out after 4 s. She then stands still until 7 s.',
      tMax: 7, yMax: 14, tickX: 1, tickY: 2, comp: { yMax: 8, tickY: 2 }, breaks: [],
      dt: 0.5, mover: 'player', dTot: 12, stripTick: 4, legend: 'tl',
      d: (t) => (t <= 4 ? 6 * t - 0.75 * t * t : 12),
      v: (t) => (t < 4 ? 6 - 1.5 * t : 0),
      phases: [
        { t0: 0, t1: 4, name: 'Coming off her line', truth: 'a curve that rises steeply at first and flattens out; as her speed falls, the gradient falls' },
        { t0: 4, t1: 7, name: 'Standing at the ball', truth: 'a flat line at 12 m; she covers no more distance' },
      ],
      probes: [
        { up: 'Your line is straight, which means a steady speed. She is slowing down; how should the gradient change as she slows?', steeper: 'Your line gets steeper as she runs. A steeper line means a greater speed. Is she speeding up or slowing down?', flat: 'Your line is flat while she runs. What does flat mean on a graph of distance against time?', down: 'Your line falls. Can the distance she has covered go down?', any: 'She is fastest at the start and slowest just before the ball. Where should your line be steepest?' },
        { up: 'Your line keeps rising after she reaches the ball. How much further does she go while standing still?', down: 'Your line drops after she stops. What does standing still look like on this graph?', partial: 'The flat part is right; check its height. How far from her line is the ball?', any: 'What does standing still look like on a graph of distance against time?' },
      ],
      allMatch: 'Your sketch follows the run in every phase. How does the gradient tell you her speed at 1 s, and why is it smaller at 3 s?',
    },
    {
      id: 'ball', label: 'The ball', kind: 'speed',
      story: 'A ball is kicked straight up at 15 m/s and falls back to the same height 3 s later. Ignore air resistance.',
      tMax: 3, yMax: 20, tickX: 0.5, tickY: 5, comp: { yMax: 25, tickY: 5 }, breaks: [],
      dt: 0.25, mover: 'ball', hMax: 11.25, legend: 'tc', hill: true,
      v: (t) => Math.abs(15 - 10 * t),
      d: (t) => (t <= 1.5 ? 15 * t - 5 * t * t : 11.25 + 5 * (t - 1.5) * (t - 1.5)),
      h: (t) => (t <= 1.5 ? 15 * t - 5 * t * t : 11.25 - 5 * (t - 1.5) * (t - 1.5)),
      phases: [
        { t0: 0, t1: 1.5, name: 'Rising', truth: 'a straight line falling from 15 m/s to zero at the top; gravity slows the ball by 10 m/s every second' },
        { t0: 1.5, t1: 3, name: 'Falling', truth: 'a straight line rising from zero back to 15 m/s; on the way down gravity speeds it up by 10 m/s every second' },
      ],
      probes: [
        { up: 'Your graph rises and falls like the ball’s path. What happens to the ball’s speed on the way up?', flat: 'Your line is flat on the way up. Does the ball keep the same speed as it climbs?', curved: 'Your line curves on the way up. Gravity slows the ball by the same amount each second; what shape does that give?', partial: 'Your line falls on the way up, which is right. What is the ball’s speed at the very top?', any: 'What is the ball’s speed at the moment it leaves the boot, and at the very top?' },
        { down: 'On the way down the ball falls faster and faster. What should the speed line do after the top?', flat: 'Your line is flat on the way down. Does a falling ball keep a steady speed?', curved: 'Your line curves on the way down. Gravity speeds the ball up by the same amount each second; what shape does that give?', partial: 'Your line rises after the top. What speed should the ball have when it gets back to the height it started from?', any: 'What happens to the ball’s speed between the top and the moment it is back at the start height?' },
      ],
      hillProbe: 'Your graph rises and falls like the ball’s path. This graph shows speed, not height: what happens to the ball’s speed on the way up?',
      allMatch: 'Your sketch follows the run in every phase. The speed is zero at the top; is the ball’s acceleration also zero there?',
    },
  ];

  /* ---------- maths helpers ---------- */
  const r1 = (v) => Math.round(v * 10) / 10;
  const fmt = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1));
  const clamp = B.clamp;
  function slope(xs, ys) {
    const n = xs.length; let sx = 0, sy = 0, sxy = 0, sxx = 0;
    for (let i = 0; i < n; i++) { sx += xs[i]; sy += ys[i]; sxy += xs[i] * ys[i]; sxx += xs[i] * xs[i]; }
    const den = n * sxx - sx * sx; return den ? (n * sxy - sx * sy) / den : 0;
  }
  const fam = (c) => (c.indexOf('up') === 0 ? 'up' : c.indexOf('down') === 0 ? 'down' : c === 'zero' || c === 'flat' ? 'flat' : c);

  /** Shape of fn over [t0, t1]: zero | flat | up | up-steeper | up-shallower | down | down-steeper | down-shallower */
  function describe(fn, ph, sc, kind) {
    const e = 0.06 * (ph.t1 - ph.t0), a = ph.t0 + e, b = ph.t1 - e, n = 11;
    const ts = [], vs = [];
    for (let i = 0; i < n; i++) { const t = a + ((b - a) * i) / (n - 1); ts.push(t); vs.push(fn(t)); }
    const k = sc.yMax / sc.tMax;
    const s = slope(ts, vs) / k, sA = slope(ts.slice(0, 6), vs.slice(0, 6)) / k, sB = slope(ts.slice(5), vs.slice(5)) / k;
    const mean = vs.reduce((p, c) => p + c, 0) / n;
    let cat;
    if (Math.abs(s) < 0.12 && Math.abs(sA) < 0.25 && Math.abs(sB) < 0.25) cat = kind === 'speed' && mean < 0.07 * sc.yMax ? 'zero' : 'flat';
    else {
      const c = sB - sA, curved = Math.abs(c) > Math.max(0.22, 0.38 * Math.abs(s));
      const dir = s > 0 ? 'up' : 'down';
      if (!curved) cat = dir;
      else if (dir === 'up') cat = c > 0 ? 'up-steeper' : 'up-shallower';
      else cat = c < 0 ? 'down-steeper' : 'down-shallower';
    }
    return { cat, s, mean, ts, vs, start: fn(a), end: fn(b) };
  }

  const SKETCH_WORDS = {
    distance: { zero: 'a flat line', flat: 'a flat line', up: 'a straight rising line', 'up-steeper': 'a line that rises more and more steeply', 'up-shallower': 'a line that rises less and less steeply', down: 'a falling line', 'down-steeper': 'a falling line', 'down-shallower': 'a falling line' },
    speed: { zero: 'a line along zero', flat: 'a flat line above zero', up: 'a straight rising line', 'up-steeper': 'a curve that rises', 'up-shallower': 'a curve that rises', down: 'a straight falling line', 'down-steeper': 'a curve that falls', 'down-shallower': 'a curve that falls' },
  };

  /* ---------- mode ---------- */
  function mount(root) {
    const store = B.store.mode('predict');
    const st = {
      idx: clamp(store.get('idx', 0) | 0, 0, SCENARIOS.length - 1),
      phase: 'draw', bins: new Array(N).fill(null), filled: null,
      tNow: 0, scrubT: 0, comp: store.get('comp', true), result: null,
      turns: [], replies: 0, drawing: false, last: null, s: null, W: 0, H: 0,
    };
    let raf = 0, alive = true, ctl = null;
    const cur = () => SCENARIOS[st.idx];
    const compKind = (sc) => (sc.kind === 'distance' ? 'speed' : 'distance');
    const graphName = (kind) => (kind === 'distance' ? 'distance against time' : 'speed against time');
    const yLab = (kind, sc) => (kind === 'distance' ? (sc.mover === 'ball' ? 'distance travelled / m' : 'distance / m') : 'speed / m/s');

    root.innerHTML = `${B.modeHead({ kicker: B.META.predict.topic, title: 'Sketch it, then see it', lede: 'Read the situation, draw the graph you expect, then run it and see where your picture of motion parts from the real one.' })}
    <div class="pr-grid">
      <div class="pr-story">
        <div class="pr-step">
          <button class="btn quiet small pr-prev" type="button" aria-label="Previous scenario"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3 5 8l5 5"/></svg></button>
          <span class="small pr-count" aria-live="polite"></span>
          <span class="pr-dots" aria-hidden="true"></span>
          <button class="btn quiet small pr-next" type="button" aria-label="Next scenario"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 3 5 5-5 5"/></svg></button>
        </div>
        <h2 class="pr-title"></h2>
        <p class="pr-text"></p>
        <p class="kicker pr-ask"></p>
      </div>
      <div class="pr-stage sheet">
        <svg class="pr-strip" aria-hidden="true"></svg>
        <p class="small pr-cap"></p>
        <svg class="pr-main" role="img"></svg>
        <div class="pr-scrub" hidden>
          <div class="pr-read"></div>
          <label class="lab pr-scrublab" for="pr-time">Scrub through the run</label>
          <input type="range" id="pr-time" min="0" max="100" step="0.5" value="0">
          <div class="row pr-comprow"><button class="btn small pr-comptog" type="button" aria-expanded="false"></button></div>
        </div>
        <div class="pr-compbox" hidden><svg class="pr-comp" role="img"></svg></div>
      </div>
      <div class="pr-actions">
        <div class="row"><button class="btn quiet pr-clear" type="button">Clear</button><button class="btn subj pr-run" type="button" disabled>Run it</button></div>
        <p class="small pr-status" aria-live="polite"></p>
      </div>
      <div class="pr-results" hidden>
        <p class="pr-match"></p>
        <ol class="pr-phases"></ol>
        <div class="pr-coach"></div>
        <form class="pr-reply" hidden><label class="lab" for="pr-reply-in">Answer the Coach</label><div class="row"><input class="field" id="pr-reply-in" maxlength="200" autocomplete="off" placeholder="Your answer in a sentence"><button class="btn small" type="submit">Reply</button></div></form>
        <div class="row pr-after"><button class="btn pr-again" type="button">Try again</button><button class="btn primary pr-nextsc" type="button">Next scenario</button></div>
      </div>
    </div>`;

    const $ = (s) => root.querySelector(s);
    const els = {
      count: $('.pr-count'), dots: $('.pr-dots'), title: $('.pr-title'), text: $('.pr-text'), ask: $('.pr-ask'),
      strip: $('.pr-strip'), cap: $('.pr-cap'), main: $('.pr-main'), comp: $('.pr-comp'), compBox: $('.pr-compbox'), scrub: $('.pr-scrub'),
      read: $('.pr-read'), range: $('#pr-time'), compTog: $('.pr-comptog'), clear: $('.pr-clear'), run: $('.pr-run'),
      status: $('.pr-status'), actions: $('.pr-actions'), results: $('.pr-results'), match: $('.pr-match'),
      phases: $('.pr-phases'), coach: $('.pr-coach'), reply: $('.pr-reply'), replyIn: $('#pr-reply-in'),
      again: $('.pr-again'), nextSc: $('.pr-nextsc'), stage: $('.pr-stage'),
    };

    /* ---------- geometry ---------- */
    function size(svg) { const r = svg.getBoundingClientRect(); return { W: Math.max(240, Math.round(r.width)), H: Math.max(100, Math.round(r.height)) }; }
    function frame(W, H) { const narrow = W < 480; return { W, H, ml: narrow ? 46 : 60, mr: narrow ? 14 : 22, mt: 16, mb: narrow ? 44 : 48 }; }
    function scales(f, tMax, yMax) {
      const x0 = f.ml, x1 = f.W - f.mr, y0 = f.H - f.mb, y1 = f.mt;
      return { x0, x1, y0, y1, tMax, yMax,
        X: (t) => x0 + (t / tMax) * (x1 - x0), Y: (v) => y0 - (v / yMax) * (y0 - y1),
        T: (px) => ((px - x0) / (x1 - x0)) * tMax, V: (py) => ((y0 - py) / (y0 - y1)) * yMax };
    }
    function axes(s, ax) {
      let g = '';
      const nx = Math.round(ax.tMax / ax.tickX), ny = Math.round(ax.yMax / ax.tickY);
      const skipX = (s.x1 - s.x0) / nx < 32 ? 2 : 1, skipY = (s.y0 - s.y1) / ny < 22 ? 2 : 1;
      for (let i = 0; i <= nx; i++) {
        const t = i * ax.tickX, x = r1(s.X(t));
        if (i > 0) g += `<line class="pr-gl" x1="${x}" y1="${s.y1}" x2="${x}" y2="${s.y0}"/>`;
        if (i % skipX === 0) g += `<text class="pr-tick" x="${x}" y="${s.y0 + 19}" text-anchor="middle">${fmt(t)}</text>`;
      }
      for (let j = 0; j <= ny; j++) {
        const v = j * ax.tickY, y = r1(s.Y(v));
        if (j > 0) g += `<line class="pr-gl" x1="${s.x0}" y1="${y}" x2="${s.x1}" y2="${y}"/>`;
        if (j % skipY === 0) g += `<text class="pr-tick" x="${s.x0 - 8}" y="${y}" dy=".35em" text-anchor="end">${fmt(v)}</text>`;
      }
      g += `<line class="pr-axis" x1="${s.x0}" y1="${s.y0}" x2="${s.x1}" y2="${s.y0}"/><line class="pr-axis" x1="${s.x0}" y1="${s.y0}" x2="${s.x0}" y2="${s.y1}"/>`;
      g += `<text class="pr-axlab" x="${s.x1}" y="${s.y0 + 38}" text-anchor="end">time / s</text>`;
      g += `<text class="pr-axlab" transform="translate(13 ${r1((s.y0 + s.y1) / 2)}) rotate(-90)" text-anchor="middle">${B.esc(ax.yLabel)}</text>`;
      return g;
    }
    function fnPath(s, fn, tA, tB, breaks) {
      if (tB <= tA) return '';
      const steps = Math.max(2, Math.round(240 * ((tB - tA) / s.tMax)));
      const ts = [];
      for (let i = 0; i <= steps; i++) ts.push(tA + ((tB - tA) * i) / steps);
      (breaks || []).forEach((b) => { if (b > tA && b < tB) ts.push(b - 1e-6, b + 1e-6); });
      ts.sort((a, b) => a - b);
      return ts.map((t, i) => `${i ? 'L' : 'M'}${r1(s.X(t))} ${r1(s.Y(clamp(fn(t), 0, s.yMax)))}`).join('');
    }
    const binT = (i) => (i / (N - 1)) * cur().tMax;
    function sketchPath(s) {
      let d = '', pen = false;
      for (let i = 0; i < N; i++) {
        const v = st.bins[i];
        if (v == null) { pen = false; continue; }
        d += `${pen ? 'L' : 'M'}${r1(s.X(binT(i)))} ${r1(s.Y(v))}`; pen = true;
      }
      return d;
    }
    const coverage = () => st.bins.reduce((n, v) => n + (v == null ? 0 : 1), 0) / N;
    function fillBins() {
      const out = st.bins.slice();
      const known = []; out.forEach((v, i) => { if (v != null) known.push(i); });
      if (!known.length) return out.fill(0);
      for (let i = 0; i < N; i++) {
        if (out[i] != null) continue;
        let L = -1, R = -1;
        for (let k = known.length - 1; k >= 0; k--) if (known[k] < i) { L = known[k]; break; }
        for (let k = 0; k < known.length; k++) if (known[k] > i) { R = known[k]; break; }
        if (L < 0) out[i] = st.bins[R]; else if (R < 0) out[i] = st.bins[L];
        else out[i] = st.bins[L] + ((st.bins[R] - st.bins[L]) * (i - L)) / (R - L);
      }
      return out;
    }
    const sketchFn = (t) => {
      const f = st.filled; const x = (t / cur().tMax) * (N - 1); const i = Math.floor(clamp(x, 0, N - 1)), j = Math.min(N - 1, i + 1);
      return f[i] + (f[j] - f[i]) * (x - i);
    };

    /* ---------- comparison ---------- */
    function compare() {
      const sc = cur(), kind = sc.kind, fn = kind === 'distance' ? sc.d : sc.v;
      const rows = sc.phases.map((ph, i) => {
        const tr = describe(fn, ph, sc, kind), sk = describe(sketchFn, ph, sc, kind);
        const same = tr.cat === sk.cat || (kind === 'distance' && fam(tr.cat) === 'flat' && fam(sk.cat) === 'flat');
        let rms = 0; for (let k = 0; k < tr.vs.length; k++) rms += (tr.vs[k] - sk.vs[k]) ** 2;
        rms = Math.sqrt(rms / tr.vs.length) / sc.yMax;
        const ratio = Math.abs(tr.s) > 0.12 ? sk.s / tr.s : null;
        let status, detail = '';
        if (same) {
          if (ratio != null && (ratio < 0.6 || ratio > 1.65)) { status = 'partial'; detail = ratio > 1 ? 'steeper than the run' : 'shallower than the run'; }
          else if (kind === 'speed' && (Math.abs(sk.start - tr.start) > 0.2 * sc.yMax || Math.abs(sk.end - tr.end) > 0.2 * sc.yMax)) {
            status = 'partial';
            detail = Math.abs(sk.end - tr.end) > Math.abs(sk.start - tr.start) ? `check the speed at ${fmt(ph.t1)} s` : `check the speed at ${fmt(ph.t0)} s`;
          } else status = 'match';
        } else status = 'gap';
        const close = Math.max(0, 1 - rms / 0.25);
        const related = fam(tr.cat) === fam(sk.cat);
        const score = status === 'match' ? 0.8 + 0.2 * close : status === 'partial' ? 0.55 : related ? 0.3 : 0.1;
        return { i, ph, tr, sk, status, detail, score, rms };
      });
      let worst = null; rows.forEach((r) => { if (r.status !== 'match' && (!worst || r.score < worst.score)) worst = r; });
      return { rows, worst, matched: rows.filter((r) => r.status === 'match').length };
    }
    function phaseLine(r, kind) {
      const truth = r.ph.truth;
      if (r.status === 'match') return `Matches: ${truth}.`;
      if (r.status === 'partial') return `Right shape, but ${r.detail}. The run shows ${truth}.`;
      return `You drew ${SKETCH_WORDS[kind][r.sk.cat]}. The run shows ${truth}.`;
    }
    function scriptedProbe(res) {
      const sc = cur();
      if (!res.worst) return sc.allMatch;
      const c0 = res.rows[0].sk.cat, c1 = res.rows[1] && res.rows[1].sk.cat;
      if (sc.hill && fam(c0) === 'up' && c1 && fam(c1) === 'down') return sc.hillProbe;
      const w = res.worst, p = sc.probes[w.i] || {}, c = w.sk.cat;
      if (w.status === 'partial' && p.partial) return p.partial;
      if (c === 'up-steeper' && p.steeper) return p.steeper;
      if (/(steeper|shallower)/.test(c) && p.curved) return p.curved;
      if (c === 'zero' && p.zero) return p.zero;
      const f = fam(c);
      if (f === 'up' && p.up) return p.up;
      if (f === 'down' && p.down) return p.down;
      if (f === 'flat' && p.flat) return p.flat;
      return p.any;
    }

    /* ---------- drawing ---------- */
    function drawMain() {
      const sc = cur(), svg = els.main, { W, H } = size(svg), f = frame(W, H), s = scales(f, sc.tMax, sc.yMax);
      st.s = s; st.W = W; st.H = H;
      let g = '';
      if (st.phase === 'done' && st.result) {
        const w = st.result.worst;
        if (w) {
          const xa = r1(s.X(w.ph.t0)), xb = r1(s.X(w.ph.t1));
          g += `<rect class="pr-band" x="${xa}" y="${s.y1}" width="${r1(xb - xa)}" height="${r1(s.y0 - s.y1)}"/>`;
        }
      }
      g += axes(s, { tMax: sc.tMax, yMax: sc.yMax, tickX: sc.tickX, tickY: sc.tickY, yLabel: yLab(sc.kind, sc) });
      if (st.phase === 'done' && st.result) {
        sc.phases.forEach((ph, i) => {
          if (i > 0) { const x = r1(s.X(ph.t0)); g += `<line class="pr-phase" x1="${x}" y1="${s.y1}" x2="${x}" y2="${s.y0}"/>`; }
          const worst = st.result.worst && st.result.worst.i === i;
          g += `<text class="pr-phnum${worst ? ' worst' : ''}" x="${r1(s.X((ph.t0 + ph.t1) / 2))}" y="${s.y1 + 14}" text-anchor="middle">${i + 1}${worst ? '<tspan class="pr-bandlab" dx="6">biggest gap</tspan>' : ''}</text>`;
        });
      }
      if (st.phase === 'draw') {
        // coverage hairline along the time axis
        let seg = '', on = false;
        for (let i = 0; i < N; i++) {
          if (st.bins[i] == null) { on = false; continue; }
          seg += `${on ? 'L' : 'M'}${r1(s.X(binT(i)))} ${s.y0 + 4}`; on = true;
        }
        if (seg) g += `<path class="pr-cover" d="${seg}"/>`;
        if (!st.bins.some((v) => v != null)) {
          g += `<text class="pr-hint" x="${r1((s.x0 + s.x1) / 2)}" y="${r1((s.y0 + s.y1) / 2)}" text-anchor="middle">Draw here, from left to right</text>`;
        }
      }
      g += `<path class="pr-sketch" d="${sketchPath(s)}"/>`;
      const fn = sc.kind === 'distance' ? sc.d : sc.v;
      if (st.phase !== 'draw') {
        const tEnd = st.phase === 'run' ? st.tNow : sc.tMax;
        g += `<path class="pr-truth" d="${fnPath(s, fn, 0, tEnd, sc.kind === 'speed' ? sc.breaks : [])}"/>`;
        if (st.phase === 'run') g += `<circle class="pr-dot" cx="${r1(s.X(st.tNow))}" cy="${r1(s.Y(clamp(fn(st.tNow), 0, sc.yMax)))}" r="5"/>`;
        g += legend(s, sc.legend);
      }
      if (st.phase === 'done') g += linkMarks(s, sc, sc.kind, st.scrubT);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
    }
    function legend(s, pos) {
      const x = pos === 'tc' ? r1((s.x0 + s.x1) / 2 - 52) : s.x0 + 14, y = s.y1 + 32;
      return `<g class="pr-legend"><line class="pr-sketch" x1="${x}" y1="${y}" x2="${x + 22}" y2="${y}"/><text class="pr-legtext" x="${x + 30}" y="${y}" dy=".35em">your sketch</text>
        <line class="pr-truth" x1="${x}" y1="${y + 20}" x2="${x + 22}" y2="${y + 20}"/><text class="pr-legtext" x="${x + 30}" y="${y + 20}" dy=".35em">the run</text></g>`;
    }
    /** Cursor at t, plus the link: tangent on a distance graph, shaded area on a speed graph. */
    function linkMarks(s, sc, kind, t) {
      const fn = kind === 'distance' ? sc.d : sc.v;
      const x = r1(s.X(t)), y = r1(s.Y(clamp(fn(t), 0, s.yMax)));
      let g = `<line class="pr-cursor" x1="${x}" y1="${s.y1}" x2="${x}" y2="${s.y0}"/>`;
      if (kind === 'distance') {
        const m = sc.v(t), d0 = sc.d(t), half = s.tMax * 0.14;
        let ta = Math.max(0, t - half), tb = Math.min(s.tMax, t + half);
        if (m > 1e-6) { ta = Math.max(ta, t - d0 / m); tb = Math.min(tb, t + (s.yMax - d0) / m); }
        const ya = d0 + m * (ta - t), yb = d0 + m * (tb - t);
        g += `<line class="pr-tan" x1="${r1(s.X(ta))}" y1="${r1(s.Y(ya))}" x2="${r1(s.X(tb))}" y2="${r1(s.Y(yb))}"/>`;
        const left = s.X(t) < (s.x0 + s.x1) / 2;
        const ly = left ? Math.min(s.y0 - 10, y + 22) : Math.max(s.y1 + 64, y - 14);
        g += `<text class="pr-note" x="${left ? x + 12 : x - 12}" y="${r1(ly)}" text-anchor="${left ? 'start' : 'end'}">gradient = ${m.toFixed(1)} m/s</text>`;
      } else {
        if (t > 0.001) {
          const p = fnPath(s, fn, 0, t, sc.breaks);
          g += `<path class="pr-area" d="${p}L${x} ${s.y0}L${s.x0} ${s.y0}Z"/>`;
        }
        const wide = x - s.x0 > 96;
        g += `<text class="pr-note" x="${wide ? r1((s.x0 + x) / 2) : x + 10}" y="${s.y0 - 10}" text-anchor="${wide ? 'middle' : 'start'}">area = ${sc.d(t).toFixed(1)} m</text>`;
      }
      g += `<circle class="pr-dot" cx="${x}" cy="${y}" r="5"/>`;
      return g;
    }
    function drawComp() {
      const sc = cur(), svg = els.comp;
      if (els.compBox.hidden) return;
      const kind = compKind(sc), { W, H } = size(svg), f = frame(W, H), s = scales(f, sc.tMax, sc.comp.yMax);
      const fn = kind === 'distance' ? sc.d : sc.v;
      let g = axes(s, { tMax: sc.tMax, yMax: sc.comp.yMax, tickX: sc.tickX, tickY: sc.comp.tickY, yLabel: yLab(kind, sc) });
      g += `<path class="pr-truth" d="${fnPath(s, fn, 0, sc.tMax, kind === 'speed' ? sc.breaks : [])}"/>`;
      g += linkMarks(s, sc, kind, st.scrubT);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
    }
    function drawStrip(tPlayer, tMarks) {
      const sc = cur(), svg = els.strip;
      svg.classList.toggle('tall', sc.mover === 'ball');
      const { W, H } = size(svg);
      let g = '';
      const nMarks = Math.floor(tMarks / sc.dt + 1e-9);
      if (sc.mover === 'ball') {
        const groundY = H - 30, topY = 16, hY = (h) => groundY - (h / sc.hMax) * (groundY - topY) * 0.92;
        const cx = r1(W * 0.5), ux = cx - 18, dx = cx + 18;
        g += `<line class="pr-track" x1="${Math.max(12, cx - 150)}" y1="${groundY}" x2="${Math.min(W - 12, cx + 150)}" y2="${groundY}"/>`;
        [0, 5, 10].forEach((h) => {
          const y = r1(hY(h));
          g += `<line class="pr-gl" x1="${cx - 70}" y1="${y}" x2="${cx - 58}" y2="${y}"/><text class="pr-tick" x="${cx - 76}" y="${y}" dy=".35em" text-anchor="end">${h} m</text>`;
        });
        for (let k = 0; k <= nMarks; k++) {
          const t = k * sc.dt; if (t > sc.tMax + 1e-9) break;
          g += `<circle class="pr-mark" cx="${t <= 1.5 + 1e-9 ? ux : dx}" cy="${r1(hY(sc.h(t)))}" r="3.2"/>`;
        }
        g += `<text class="pr-tick" x="${ux}" y="${groundY + 19}" text-anchor="middle">up</text><text class="pr-tick" x="${dx}" y="${groundY + 19}" text-anchor="middle">down</text>`;
        const bx = tPlayer <= 1.5 ? ux : dx;
        g += `<circle class="pr-ball" cx="${bx}" cy="${r1(hY(sc.h(tPlayer)) - 8)}" r="7"/>`;
      } else {
        const pl = 26, pr = 26, X = (d) => pl + (d / sc.dTot) * (W - pl - pr);
        const trackY = 42, groundY = 56, tapeY = 68;
        g += `<line class="pr-track" x1="${pl}" y1="${groundY}" x2="${W - pr}" y2="${groundY}"/>`;
        g += `<rect class="pr-tape" x="${pl}" y="${tapeY}" width="${W - pl - pr}" height="12" rx="2"/>`;
        const tickN = Math.floor(sc.dTot / sc.stripTick + 1e-9);
        const skip = (W - pl - pr) / tickN < 44 ? 2 : 1;
        for (let k = 0; k <= tickN; k++) {
          const x = r1(X(k * sc.stripTick));
          g += `<line class="pr-axis" x1="${x}" y1="${groundY}" x2="${x}" y2="${groundY - 5}"/>`;
          if (k % skip === 0) g += `<text class="pr-tick" x="${x}" y="${H - 12}" text-anchor="middle">${k * sc.stripTick} m</text>`;
        }
        for (let k = 0; k <= nMarks; k++) {
          const t = k * sc.dt; if (t > sc.tMax + 1e-9) break;
          g += `<circle class="pr-mark" cx="${r1(X(sc.d(t)))}" cy="${tapeY + 6}" r="3.2"/>`;
        }
        const px = r1(X(sc.d(tPlayer)));
        g += `<circle class="pr-player" cx="${px}" cy="${trackY}" r="9"/><circle class="pr-playerhead" cx="${px}" cy="${trackY}" r="3"/>`;
      }
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = g;
    }
    function drawAll() {
      const sc = cur();
      const tP = st.phase === 'run' ? st.tNow : st.phase === 'done' ? st.scrubT : 0;
      const tM = st.phase === 'run' ? st.tNow : st.phase === 'done' ? sc.tMax : -1;
      drawStrip(tP, tM);
      drawMain();
      drawComp();
    }

    /* ---------- readouts ---------- */
    function renderRead() {
      const sc = cur(), t = st.scrubT;
      const cells = [['time', `${t.toFixed(2)} s`], [sc.mover === 'ball' ? 'distance travelled' : 'distance', `${sc.d(t).toFixed(1)} m`], ['speed', `${sc.v(t).toFixed(1)} m/s`]];
      if (sc.mover === 'ball') cells.push(['height', `${sc.h(t).toFixed(1)} m`]);
      els.read.dataset.n = String(cells.length);
      els.read.innerHTML = cells.map(([l, v]) => `<div><span>${l}</span><b class="mono">${v}</b></div>`).join('');
    }

    /* ---------- scenario rendering and state ---------- */
    function renderScenario() {
      const sc = cur(), seen = store.get('seen', {});
      els.count.textContent = `Scenario ${st.idx + 1} of ${SCENARIOS.length}`;
      els.dots.innerHTML = SCENARIOS.map((s, i) => `<span class="${seen[s.id] ? 'seen' : ''}${i === st.idx ? ' cur' : ''}"></span>`).join('');
      els.title.textContent = sc.label;
      els.text.textContent = sc.story;
      els.ask.textContent = `Draw the graph of ${graphName(sc.kind)}.`;
      els.cap.textContent = `One mark every ${fmt(sc.dt)} s. Wide gaps mean fast; marks close together mean slow.`;
      els.main.setAttribute('aria-label', `Graph of ${graphName(sc.kind)}. Drag across it to draw your prediction.`);
      els.comp.setAttribute('aria-label', `Graph of ${graphName(compKind(sc))} for the same run.`);
      els.range.max = String(sc.tMax);
      els.range.step = String(sc.tMax / 240);
    }
    function setPhase(p) {
      st.phase = p;
      els.main.classList.toggle('drawing', p === 'draw');
      els.actions.hidden = p === 'done';
      els.results.hidden = p !== 'done';
      els.scrub.hidden = p !== 'done';
      els.compBox.hidden = !(p === 'done' && st.comp);
      compLabel();
      els.clear.disabled = p !== 'draw';
      updateStatus();
    }
    function compLabel() {
      els.compTog.textContent = `${st.comp ? 'Hide' : 'Show'} the graph of ${graphName(compKind(cur()))}`;
      els.compTog.setAttribute('aria-expanded', String(st.comp));
    }
    function updateStatus() {
      if (st.phase === 'run') { els.status.textContent = 'Running.'; els.run.disabled = true; return; }
      const c = coverage();
      els.run.disabled = c < 0.8;
      els.status.textContent = c === 0 ? 'Drag across the grid to draw your prediction.' : c < 0.8 ? 'Keep going: draw across most of the time axis.' : 'Ready. Run it when you are happy with your sketch.';
    }
    function resetScenario() {
      cancelAnimationFrame(raf); raf = 0;
      if (ctl) { ctl.abort(); ctl = null; }
      st.bins = new Array(N).fill(null); st.filled = null; st.result = null; st.tNow = 0; st.scrubT = 0;
      st.turns = []; st.replies = 0;
      els.coach.innerHTML = ''; els.coach.className = 'pr-coach'; els.reply.hidden = true; els.replyIn.value = '';
      renderScenario();
      setPhase('draw');
      drawAll();
    }
    function goScenario(i) {
      st.idx = (i + SCENARIOS.length) % SCENARIOS.length;
      store.set('idx', st.idx);
      resetScenario();
    }

    /* ---------- run ---------- */
    function run() {
      if (coverage() < 0.8 || st.phase !== 'draw') return;
      const sc = cur();
      st.filled = fillBins();
      setPhase('run');
      if (B.reducedMotion()) { st.tNow = sc.tMax; finish(); return; }
      const dur = clamp(sc.tMax * 560, 2600, 5200), t0 = performance.now();
      const step = (now) => {
        if (!alive) return;
        st.tNow = Math.min(sc.tMax, ((now - t0) / dur) * sc.tMax);
        drawStrip(st.tNow, st.tNow); drawMain();
        if (st.tNow < sc.tMax) raf = requestAnimationFrame(step); else { raf = 0; finish(); }
      };
      raf = requestAnimationFrame(step);
    }
    function finish() {
      const sc = cur();
      st.result = compare();
      st.scrubT = st.result.worst ? (st.result.worst.ph.t0 + st.result.worst.ph.t1) / 2 : (sc.phases[0].t0 + sc.phases[0].t1) / 2;
      els.range.value = String(st.scrubT);
      const seen = store.get('seen', {});
      const prev = seen[sc.id] || { runs: 0 };
      seen[sc.id] = { runs: prev.runs + 1, matched: st.result.matched, of: sc.phases.length, at: new Date().toISOString() };
      store.set('seen', seen);
      setPhase('done');
      renderScenario();
      renderResults();
      renderRead();
      drawAll();
      askCoach();
    }
    function renderResults() {
      const sc = cur(), res = st.result, n = sc.phases.length;
      els.match.textContent = res.matched === n ? 'Your sketch follows the run closely in every phase.'
        : res.matched === 0 ? 'Your sketch and the run part ways in every phase. That is exactly what this is for.'
        : `Your sketch follows the run closely in ${res.matched} of ${n} phases.`;
      els.phases.innerHTML = res.rows.map((r) => {
        const cls = r.status === 'match' ? 'ok' : res.worst && res.worst.i === r.i ? 'worst' : 'part';
        return `<li class="${cls}"><span class="pr-pdot" aria-hidden="true"></span><div><div class="pr-pname">${r.i + 1}. ${B.esc(r.ph.name)} <span class="mono">${fmt(r.ph.t0)} to ${fmt(r.ph.t1)} s</span></div><p>${B.esc(phaseLine(r, sc.kind))}</p></div></li>`;
      }).join('');
    }

    /* ---------- coach ---------- */
    function coachContext() {
      const sc = cur(), res = st.result, step = sc.tMax <= 4 ? 0.5 : 1, fn = sc.kind === 'distance' ? sc.d : sc.v;
      const ts = []; for (let t = 0; t <= sc.tMax + 1e-9; t += step) ts.push(Math.round(t * 100) / 100);
      const unit = sc.kind === 'distance' ? 'm' : 'm/s';
      const lines = [
        `Scenario: ${sc.story}`,
        `The student drew the graph of ${graphName(sc.kind)} (${sc.kind === 'distance' ? 'distance in m' : 'speed in m/s'}, time in s), before seeing the answer.`,
        `Times (s): ${ts.join(', ')}`,
        `True values (${unit}): ${ts.map((t) => r1(fn(t))).join(', ')}`,
        `Student sketch (${unit}): ${ts.map((t) => r1(sketchFn(t))).join(', ')}`,
        'Phase by phase comparison:',
        ...res.rows.map((r) => `${r.i + 1}. ${r.ph.name}, ${fmt(r.ph.t0)} to ${fmt(r.ph.t1)} s: ${r.status === 'match' ? 'matches' : r.status === 'partial' ? 'right shape, but ' + r.detail : 'student drew ' + SKETCH_WORDS[sc.kind][r.sk.cat] + '; the true shape is ' + r.ph.truth}.`),
        res.worst ? `Biggest gap: phase ${res.worst.i + 1}, ${res.worst.ph.name}.` : 'Every phase matches.',
        res.worst ? 'Ask one probing question about the biggest gap, tied to what is happening in the scenario at that moment. Do not state the correct shape, values or answer.'
          : 'Ask one question that stretches their thinking about gradient as speed or area as distance. Do not give the answer.',
      ];
      return lines.join('\n');
    }
    const SYSTEM = () => `${B.VOICE} Context: a Physics activity on motion graphs. The student read a football scenario, sketched a graph before seeing the answer, then watched the true motion. You receive the true values, the student's sketch values and a phase by phase comparison. Focus on the single biggest gap, and help the student see it for themselves.`;
    async function askCoach() {
      if (ctl) ctl.abort();
      ctl = new AbortController();
      const ctx = coachContext();
      st.turns = [{ role: 'user', content: ctx }];
      const fallback = scriptedProbe(st.result);
      const text = await B.probe(els.coach, { system: SYSTEM(), turns: st.turns, fallback, label: 'Coach', maxTokens: 300, signal: ctl.signal });
      if (!alive) return;
      const note = els.coach.querySelector('.coach-note');
      const live = (await B.ai.engine()) && note && note.hidden;
      if (!alive) return;
      if (live && text) { st.turns.push({ role: 'assistant', content: text }); els.reply.hidden = false; }
    }
    async function reply(ev) {
      ev.preventDefault();
      const v = els.replyIn.value.trim().slice(0, 200);
      if (!v || st.replies >= 4) return;
      st.replies++;
      els.replyIn.value = '';
      st.turns.push({ role: 'user', content: v });
      if (ctl) ctl.abort();
      ctl = new AbortController();
      const text = await B.probe(els.coach, { system: SYSTEM(), turns: st.turns, fallback: null, label: 'Coach', maxTokens: 300, signal: ctl.signal });
      if (!alive) return;
      if (text) st.turns.push({ role: 'assistant', content: text });
      if (st.replies >= 4) { els.reply.hidden = true; }
    }

    /* ---------- pointer drawing ---------- */
    function toData(ev) {
      const sc = cur(), s = st.s, r = els.main.getBoundingClientRect();
      const px = ((ev.clientX - r.left) * st.W) / r.width, py = ((ev.clientY - r.top) * st.H) / r.height;
      return { i: Math.round(clamp(s.T(px) / sc.tMax, 0, 1) * (N - 1)), v: clamp(s.V(py), 0, sc.yMax) };
    }
    function paint(p) {
      if (!st.last) { st.bins[p.i] = p.v; st.last = p; return; }
      const a = st.last, n = Math.abs(p.i - a.i);
      if (n === 0) st.bins[p.i] = p.v;
      else for (let k = 0; k <= n; k++) { const i = a.i + (p.i > a.i ? k : -k); st.bins[i] = a.v + ((p.v - a.v) * k) / n; }
      st.last = p;
    }
    function onDown(ev) {
      if (st.phase !== 'draw' || !st.s) return;
      ev.preventDefault();
      st.drawing = true; st.last = null;
      try { els.main.setPointerCapture(ev.pointerId); } catch (_) {}
      paint(toData(ev)); drawMain(); updateStatus();
    }
    function onMove(ev) {
      if (!st.drawing) return;
      ev.preventDefault();
      const evs = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
      (evs.length ? evs : [ev]).forEach((e) => paint(toData(e)));
      drawMain(); updateStatus();
    }
    function onUp() { st.drawing = false; st.last = null; }

    /* ---------- events ---------- */
    const on = (el, t, f, o) => { el.addEventListener(t, f, o); offs.push(() => el.removeEventListener(t, f, o)); };
    const offs = [];
    on(els.main, 'pointerdown', onDown);
    on(els.main, 'pointermove', onMove);
    on(els.main, 'pointerup', onUp);
    on(els.main, 'pointercancel', onUp);
    on(els.clear, 'click', () => { st.bins = new Array(N).fill(null); drawMain(); updateStatus(); });
    on(els.run, 'click', run);
    on(els.again, 'click', resetScenario);
    on(els.nextSc, 'click', () => goScenario(st.idx + 1));
    on(root.querySelector('.pr-prev'), 'click', () => goScenario(st.idx - 1));
    on(root.querySelector('.pr-next'), 'click', () => goScenario(st.idx + 1));
    on(els.range, 'input', () => { st.scrubT = clamp(parseFloat(els.range.value) || 0, 0, cur().tMax); renderRead(); drawAll(); });
    on(els.compTog, 'click', () => {
      st.comp = !st.comp; store.set('comp', st.comp);
      els.compBox.hidden = !(st.phase === 'done' && st.comp);
      compLabel();
      drawComp();
    });
    on(els.reply, 'submit', reply);

    const ro = new ResizeObserver(() => { if (alive) drawAll(); });
    ro.observe(els.stage);
    const offTheme = B.onTheme(() => { if (alive) drawAll(); });

    renderScenario();
    setPhase('draw');
    drawAll();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      if (ctl) ctl.abort();
      ro.disconnect();
      offTheme();
      offs.forEach((f) => f());
    };
  }

  B.register({ id: 'predict', mount });
})();
