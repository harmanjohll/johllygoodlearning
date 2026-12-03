/* =========================================================
   Secondary Studio test bench: the map
   One radial sheet. Subjects round the rim, topics as arcs,
   ideas as dots, bridges between subjects as threads that cross
   the empty centre. Two ways in: top down (subject, topic, idea)
   and from the world (an everyday observation at the centre,
   explained from every side). Hand drawn SVG, no library.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;
  const TAU = Math.PI * 2;
  const SUBJ = ['maths', 'physics', 'chemistry', 'biology'];

  /* ---------- data index ---------- */
  function indexData() {
    const D = B.MAP;
    if (!D) return null;
    const subjects = D.subjects;
    const topics = D.topics;
    const ideas = D.ideas;
    const byId = {};
    subjects.forEach((s) => { byId[s.id] = Object.assign({ kind: 'subject' }, s); });
    topics.forEach((t) => { byId[t.id] = Object.assign({ kind: 'topic', ideas: [] }, t); });
    ideas.forEach((i) => {
      const t = byId[i.topic];
      byId[i.id] = Object.assign({ kind: 'idea', subject: t.subject, bridges: [], phen: [] }, i, { floor: i.floor || 2 });
      t.ideas.push(i.id);
    });
    topics.forEach((t) => { byId[t.id].ideas.sort((p, q) => byId[p].floor - byId[q].floor); });
    const bridges = D.bridges.filter((b) => byId[b.a] && byId[b.b]).map((b, k) => Object.assign({ k }, b));
    bridges.forEach((b) => { byId[b.a].bridges.push(b.k); byId[b.b].bridges.push(b.k); });
    const phen = (D.phenomena || []).map((p) => Object.assign({ kind: 'phen' }, p, { ideas: p.ideas.filter((x) => byId[x]) }));
    phen.forEach((p) => { byId[p.id] = p; p.ideas.forEach((x) => byId[x].phen.push(p.id)); });
    return { subjects, topics, ideas, bridges, phen, byId, modes: D.modes || {} };
  }

  B.mapCounts = () => {
    const X = indexData();
    return X ? { topics: X.topics.length, ideas: X.ideas.length, bridges: X.bridges.length, phen: X.phen.length } : null;
  };

  /* ---------- layout: angles are fixed, radius follows the box ---------- */
  function angles(X) {
    const order = [];
    SUBJ.forEach((s) => X.topics.filter((t) => t.subject === s).forEach((t) => order.push(t)));
    const N = X.ideas.length;
    const G = 0.11, g = 0.022;
    const nTop = order.length;
    const slot = (TAU - SUBJ.length * G - (nTop - SUBJ.length) * g) / N;
    // Start so that Mathematics is centred at the top.
    const mathsIdeas = order.filter((t) => t.subject === 'maths').reduce((a, t) => a + X.byId[t.id].ideas.length, 0);
    const mathsTopics = order.filter((t) => t.subject === 'maths').length;
    const mathsSpan = mathsIdeas * slot + (mathsTopics - 1) * g;
    let a = -Math.PI / 2 - mathsSpan / 2;
    const out = { idea: {}, topic: {}, subject: {}, slot };
    let prevSubj = null;
    order.forEach((t) => {
      if (prevSubj && prevSubj !== t.subject) a += G; else if (prevSubj) a += g;
      if (!out.subject[t.subject]) out.subject[t.subject] = { a0: a };
      const T = X.byId[t.id];
      const a0 = a;
      T.ideas.forEach((id) => { out.idea[id] = a + slot / 2; a += slot; });
      out.topic[t.id] = { a0, a1: a, mid: (a0 + a) / 2 };
      out.subject[t.subject].a1 = a;
      prevSubj = t.subject;
    });
    SUBJ.forEach((s) => { const S = out.subject[s]; if (S) S.mid = (S.a0 + S.a1) / 2; });
    return out;
  }

  const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const f = (n) => Math.round(n * 10) / 10;
  function arcPath(r, a0, a1, sweepDir) {
    const [x0, y0] = pol(r, a0), [x1, y1] = pol(r, a1);
    const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
    return `M${f(x0)} ${f(y0)}A${f(r)} ${f(r)} 0 ${large} ${sweepDir} ${f(x1)} ${f(y1)}`;
  }
  function bandPath(r0, r1, a0, a1) {
    const [x0, y0] = pol(r1, a0), [x1, y1] = pol(r1, a1), [x2, y2] = pol(r0, a1), [x3, y3] = pol(r0, a0);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    return `M${f(x0)} ${f(y0)}A${f(r1)} ${f(r1)} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${f(r0)} ${f(r0)} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
  }
  function chord(R, a, b, pull) {
    const [x0, y0] = pol(R, a), [x1, y1] = pol(R, b);
    const k = pull == null ? 0.18 : pull;
    return `M${f(x0)} ${f(y0)}C${f(x0 * k)} ${f(y0 * k)} ${f(x1 * k)} ${f(y1 * k)} ${f(x1)} ${f(y1)}`;
  }
  const deg = (a) => (a * 180) / Math.PI;
  const norm = (a) => ((a % TAU) + TAU) % TAU;
  const leftSide = (a) => { const n = norm(a); return n > Math.PI / 2 && n < (3 * Math.PI) / 2; };

  /** Radial label: text runs outward from radius r at angle a, flipped on the left so it never reads upside down. */
  function radialLabel(r, a, text, cls, extra, inward) {
    const [x, y] = pol(r, a);
    const left = leftSide(a);
    const rot = left ? deg(a) + 180 : deg(a);
    const anchor = (left !== !!inward) ? 'end' : 'start';
    return `<text class="${cls}" x="${f(x)}" y="${f(y)}" transform="rotate(${f(rot)} ${f(x)} ${f(y)})" text-anchor="${anchor}" dominant-baseline="middle"${extra || ''}>${B.esc(text)}</text>`;
  }

  /** Spread label angles so neighbours keep at least `gap` radians apart, around their true angles. */
  function spread(items, gap) {
    const arr = items.slice().sort((p, q) => norm(p.a) - norm(q.a));
    arr.forEach((it) => { it.la = norm(it.a); });
    for (let pass = 0; pass < 40; pass++) {
      let moved = false;
      for (let i = 1; i < arr.length; i++) {
        const d = arr[i].la - arr[i - 1].la;
        if (d < gap) { const push = (gap - d) / 2; arr[i - 1].la -= push; arr[i].la += push; moved = true; }
      }
      if (!moved) break;
    }
    return arr;
  }

  /* ---------- the preview on the hub ---------- */
  B.mapPreview = (svg) => {
    const X = indexData();
    if (!X) return null;
    const A = angles(X);
    const draw = () => {
      const W = svg.clientWidth || 400, H = svg.clientHeight || 400;
      const R = Math.max(60, Math.min(W / 2 - 84, H / 2 - Math.max(30, H * 0.08)));
      svg.setAttribute('viewBox', `${-W / 2} ${-H / 2} ${W} ${H}`);
      let s = `<g class="mp-wash">`;
      SUBJ.forEach((id) => { const S = A.subject[id]; if (S) s += `<path class="s-${id}" d="${bandPath(R * 0.8, R + 10, S.a0 - 0.02, S.a1 + 0.02)}"/>`; });
      s += `</g><circle class="mp-ring" r="${f(R)}"/>`;
      s += `<g class="mp-threads">`;
      X.bridges.forEach((b) => { s += `<path d="${chord(R - 3, A.idea[b.a], A.idea[b.b])}"/>`; });
      s += `</g><g class="mp-dots">`;
      X.ideas.forEach((i) => { const [x, y] = pol(R, A.idea[i.id]); s += `<circle class="s-${X.byId[i.id].subject}" cx="${f(x)}" cy="${f(y)}" r="2.4"/>`; });
      s += `</g>`;
      SUBJ.forEach((id) => {
        const S = A.subject[id]; if (!S) return;
        const name = X.byId[id].name;
        const c = Math.cos(S.mid);
        const anchor = c > 0.35 ? 'start' : c < -0.35 ? 'end' : 'middle';
        const [x, y] = pol(R + (anchor === 'middle' ? 22 : 16), S.mid);
        s += `<text class="mp-name s-${id}" x="${f(x)}" y="${f(y)}" text-anchor="${anchor}" dominant-baseline="middle">${B.esc(name)}</text>`;
      });
      svg.innerHTML = s;
    };
    const ro = new ResizeObserver(draw);
    ro.observe(svg);
    const off = B.onTheme(draw);
    return () => { ro.disconnect(); off(); };
  };

  /* ---------- the full map ---------- */
  function mount(root) {
    const X = indexData();
    const M = B.META.sheet || B.META.map;
    if (!X) { root.innerHTML = B.modeHead({ kicker: M.topic, title: 'The whole sheet', lede: 'The map data did not load.' }); return null; }
    const A = angles(X);
    const store = B.store.mode('map');
    const st = { mode: store.get('mode', 'down'), subject: null, topic: null, idea: null, phen: null, hover: null };
    const counts = B.mapCounts();
    const C = B.climb || null;

    root.innerHTML = `<div class="mp-grid">
        <div class="mp-stage sheet">
          <svg class="mp-svg" role="img" aria-label="Concept map of Mathematics, Physics, Chemistry and Biology. Use the panel to explore it with a keyboard."></svg>
          <div class="mp-zoom" role="group" aria-label="Zoom">
            <button class="btn small" type="button" data-z="in" aria-label="Zoom in">+</button>
            <button class="btn small" type="button" data-z="out" aria-label="Zoom out">−</button>
            <button class="btn small" type="button" data-z="reset">Reset</button>
          </div>
        </div>
        <aside class="mp-panel">
          ${B.modeHead({ kicker: M.topic, title: 'Everything, and the threads between', lede: `${counts.topics} topics and ${counts.ideas} ideas. Each thread across the middle is a place where one subject explains another.` })}
          <p class="small"><a href="#map">Back to the focus map</a>, which is easier to read.</p>
          <div class="seg mp-modes" role="group" aria-label="Way in">
            <button type="button" data-m="down">Top down</button>
            <button type="button" data-m="world">From the world</button>
          </div>
          <div class="mp-search"><label class="lab" for="mpFind">Find an idea</label><input class="field" id="mpFind" type="search" autocomplete="off" placeholder="Try gradient, enzymes, moles"><div class="mp-results" role="listbox" hidden></div></div>
          <div class="mp-body" aria-live="polite"></div>
        </aside>
      </div>`;

    const svg = root.querySelector('.mp-svg');
    const stage = root.querySelector('.mp-stage');
    const body = root.querySelector('.mp-body');
    let W = 0, H = 0, R = 0, narrow = false;
    const view = { k: 1, x: 0, y: 0 };

    /* ----- longest topic label, measured in the real font ----- */
    let labelW = 0;
    function measureLabels() {
      svg.innerHTML = '<text class="mp-tl" x="0" y="0"></text>';
      const t = svg.firstChild; let mx = 0;
      X.topics.forEach((tp) => { t.textContent = tp.name; mx = Math.max(mx, t.getComputedTextLength()); });
      return Math.ceil(mx) || 150;
    }

    /* ----- floors: each topic arc is cut into its floors, ground floor first ----- */
    function floorSegs(t) {
      const T = X.byId[t.id]; const half = A.slot / 2; const out = [];
      T.ideas.forEach((id) => {
        const n = X.byId[id].floor; const a = A.idea[id];
        const last = out[out.length - 1];
        if (last && last.n === n) last.a1 = a + half;
        else out.push({ n, a0: a - half, a1: a + half, open: !C || C.isOpen(t.id, n) });
      });
      return out;
    }
    const floorName = (subject, n) => (C ? C.floorName(subject, n) : '');

    /* ----- static layers, rebuilt on resize ----- */
    function build() {
      W = stage.clientWidth; H = stage.clientHeight;
      narrow = W < 560;
      if (!labelW) labelW = measureLabels();
      const margin = narrow ? 18 : labelW + 30;
      R = Math.max(90, Math.min(W, H) / 2 - margin);
      svg.setAttribute('viewBox', `${-W / 2} ${-H / 2} ${W} ${H}`);
      let s = `<defs>`;
      X.bridges.forEach((b) => {
        const [x0, y0] = pol(R, A.idea[b.a]), [x1, y1] = pol(R, A.idea[b.b]);
        s += `<linearGradient id="mpg${b.k}" gradientUnits="userSpaceOnUse" x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}"><stop offset="0" stop-color="var(--${X.byId[b.a].subject})"/><stop offset="1" stop-color="var(--${X.byId[b.b].subject})"/></linearGradient>`;
      });
      SUBJ.forEach((id) => {
        const S = A.subject[id]; if (!S) return;
        const bottom = norm(S.mid) > 0 && norm(S.mid) < Math.PI;
        const r = R - 22;
        s += `<path id="mpsp-${id}" d="${bottom ? arcPath(r, S.a1, S.a0, 0) : arcPath(r, S.a0, S.a1, 1)}"/>`;
      });
      s += `</defs><g class="mp-world">`;
      s += `<g class="mp-wash">${SUBJ.map((id) => { const S = A.subject[id]; return S ? `<path class="s-${id}" data-id="${id}" d="${bandPath(R - 40, R + 4, S.a0 - 0.03, S.a1 + 0.03)}"/>` : ''; }).join('')}</g>`;
      s += `<circle class="mp-ring" r="${f(R)}"/><circle class="mp-ring faint" r="${f(R * 0.5)}"/>`;
      const shut = (id) => C && !C.ideaOpen(id);
      s += `<g class="mp-threads">${X.bridges.map((b) => `<path data-b="${b.k}"${shut(b.a) || shut(b.b) ? ' class="locked"' : ''} d="${chord(R - 4, A.idea[b.a], A.idea[b.b])}" stroke="url(#mpg${b.k})"/>`).join('')}</g>`;
      s += `<g class="mp-seed"></g>`;
      s += `<g class="mp-arcs">${X.topics.map((t) => floorSegs(t).map((g) => `<path class="s-${t.subject}${g.open ? '' : ' locked'}" data-id="${t.id}" data-f="${g.n}" d="${arcPath(R + 8, g.a0 + 0.004, g.a1 - 0.004, 1)}"/>`).join('')).join('')}</g>`;
      s += `<g class="mp-dots">${X.ideas.map((i) => { const [x, y] = pol(R, A.idea[i.id]); return `<circle class="s-${X.byId[i.id].subject}${shut(i.id) ? ' locked' : ''}" data-id="${i.id}" cx="${f(x)}" cy="${f(y)}" r="3.4"/>`; }).join('')}</g>`;
      s += `<g class="mp-hits">${X.ideas.map((i) => { const [x, y] = pol(R, A.idea[i.id]); return `<circle data-id="${i.id}" cx="${f(x)}" cy="${f(y)}" r="9"/>`; }).join('')}</g>`;
      s += `<g class="mp-snames">${SUBJ.map((id) => A.subject[id] ? `<text class="s-${id}" data-id="${id}"><textPath href="#mpsp-${id}" startOffset="50%" text-anchor="middle">${B.esc(X.byId[id].name)}</textPath></text>` : '').join('')}</g>`;
      s += `<g class="mp-labels"></g><g class="mp-trace"></g>`;
      s += `</g>`;
      svg.innerHTML = s;
      applyView();
      render(false);
    }

    function applyView() {
      const g = svg.querySelector('.mp-world');
      if (g) g.setAttribute('transform', `translate(${f(view.x)} ${f(view.y)}) scale(${view.k})`);
      svg.style.setProperty('--k', view.k);
    }

    /* ----- what is lit ----- */
    function focusSet() {
      const lit = new Set(), threads = new Set(), labels = [];
      if (st.mode === 'world' && st.phen) {
        const P = X.byId[st.phen];
        P.ideas.forEach((id) => { lit.add(id); lit.add(X.byId[id].topic); lit.add(X.byId[id].subject); labels.push({ id, strong: true }); });
        return { lit, threads, labels, any: true };
      }
      if (st.idea) {
        const I = X.byId[st.idea];
        lit.add(I.id); lit.add(I.topic); lit.add(I.subject);
        X.byId[I.topic].ideas.forEach((id) => { lit.add(id); labels.push({ id, strong: id === I.id }); });
        I.bridges.forEach((k) => { const b = X.bridges[k]; threads.add(k); const o = b.a === I.id ? b.b : b.a; lit.add(o); lit.add(X.byId[o].topic); labels.push({ id: o, strong: true, far: true }); });
        return { lit, threads, labels, any: true };
      }
      if (st.topic) {
        const T = X.byId[st.topic];
        lit.add(T.id); lit.add(T.subject);
        T.ideas.forEach((id) => {
          lit.add(id); labels.push({ id, strong: false });
          X.byId[id].bridges.forEach((k) => { threads.add(k); const b = X.bridges[k]; const o = b.a === id ? b.b : b.a; lit.add(o); labels.push({ id: o, strong: false, far: true }); });
        });
        return { lit, threads, labels, any: true };
      }
      if (st.subject) {
        lit.add(st.subject);
        X.topics.filter((t) => t.subject === st.subject).forEach((t) => { lit.add(t.id); X.byId[t.id].ideas.forEach((id) => lit.add(id)); });
        X.bridges.forEach((b) => { if (X.byId[b.a].subject === st.subject || X.byId[b.b].subject === st.subject) threads.add(b.k); });
        return { lit, threads, labels, any: true };
      }
      return { lit, threads, labels, any: false };
    }

    /* ----- per state render ----- */
    function render(animate) {
      const F = focusSet();
      const hov = st.hover && X.byId[st.hover];
      const hovThreads = new Set(hov && hov.kind === 'idea' ? hov.bridges : []);
      svg.classList.toggle('focused', F.any);
      svg.classList.toggle('inward', narrow && (F.any || !!st.hover));
      svg.querySelectorAll('.mp-dots circle').forEach((c) => {
        const id = c.dataset.id;
        c.classList.toggle('lit', F.lit.has(id));
        c.classList.toggle('on', id === st.idea);
        c.classList.toggle('hov', id === st.hover);
      });
      svg.querySelectorAll('.mp-arcs path').forEach((p) => p.classList.toggle('lit', F.lit.has(p.dataset.id)));
      svg.querySelectorAll('.mp-wash path, .mp-snames text').forEach((p) => p.classList.toggle('lit', F.lit.has(p.dataset.id)));
      svg.querySelectorAll('.mp-threads path').forEach((p) => {
        const k = +p.dataset.b;
        p.classList.toggle('lit', F.threads.has(k));
        p.classList.toggle('hov', hovThreads.has(k));
      });

      /* labels: idea labels first (they win), then topic labels that do not collide with them */
      const lab = svg.querySelector('.mp-labels');
      let s = '';
      const inward = narrow;
      const tr = inward ? R - 14 : R + 18;
      let req = F.labels.slice();
      if (narrow) req = req.filter((q) => q.id === st.idea || (st.mode === 'world' && st.phen));
      if (hov && hov.kind === 'idea' && !req.some((q) => q.id === hov.id)) req.push({ id: hov.id, strong: true });
      const placed = [];
      const ownTopics = new Set();
      if (req.length) {
        const seen = new Set();
        const items = req.filter((q) => (seen.has(q.id) ? false : seen.add(q.id))).map((q) => Object.assign({ a: A.idea[q.id] }, q));
        const lr = inward ? R - 16 : R + 18;
        spread(items, (15 / view.k) / lr).forEach((it) => {
          const I = X.byId[it.id];
          placed.push(norm(it.la)); ownTopics.add(I.topic);
          const [x0, y0] = pol(inward ? R - 4 : R + 4, it.a), [x1, y1] = pol(inward ? lr + 4 : lr - 4, it.la);
          s += `<path class="mp-lead" d="M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}"/>`;
          s += radialLabel(lr, it.la, I.name, `mp-il s-${I.subject}${it.strong ? ' strong' : ''}${it.id === st.idea ? ' on' : ''}${C && !C.ideaOpen(it.id) ? ' locked' : ''}`, ` data-id="${it.id}"`, inward);
        });
      }
      const clear = (16 / view.k) / tr;
      const near = (ang) => placed.some((pa) => { const d = Math.abs(norm(ang) - pa); return Math.min(d, TAU - d) < clear; });
      const showTopics = !narrow || st.subject || st.topic;
      let tl = '';
      X.topics.forEach((t) => {
        if (!showTopics) return;
        if (narrow && !(st.subject === t.subject && !st.topic && !st.idea)) return;
        if (ownTopics.has(t.id) || st.topic === t.id) return;
        const ang = A.topic[t.id].mid;
        if (near(ang)) return;
        const cls = `mp-tl s-${t.subject}${F.any && !F.lit.has(t.id) ? ' dim' : ''}${F.lit.has(t.id) ? ' lit' : ''}`;
        tl += radialLabel(tr, ang, t.name, cls, ` data-id="${t.id}"`, inward);
      });
      s = tl + s;
      lab.innerHTML = s;

      /* the seed: an everyday observation at the centre, threads to the ideas that explain it */
      const seed = svg.querySelector('.mp-seed');
      if (st.mode === 'world' && st.phen) {
        const P = X.byId[st.phen];
        let t = P.ideas.map((id) => { const [x, y] = pol(R - 6, A.idea[id]); return `<path class="mp-seedline s-${X.byId[id].subject}" d="M0 0Q${f(x * 0.35 + y * 0.12)} ${f(y * 0.35 - x * 0.12)} ${f(x)} ${f(y)}"/>`; }).join('');
        const lines = wrap(P.name, narrow ? 16 : 22);
        const lh = 19 / view.k;
        t += `<circle class="mp-seedbg" r="${f(Math.min(R * 0.42, (narrow ? 70 : 118) / view.k))}"/>`;
        t += `<text class="mp-seedtext" text-anchor="middle">${lines.map((ln, i) => `<tspan x="0" y="${f((i - (lines.length - 1) / 2) * lh)}" dominant-baseline="middle">${B.esc(ln)}</tspan>`).join('')}</text>`;
        seed.innerHTML = t;
        if (animate && !B.reducedMotion()) seed.querySelectorAll('.mp-seedline').forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; requestAnimationFrame(() => { p.style.transition = 'stroke-dashoffset .9s ease'; p.style.strokeDashoffset = 0; }); });
      } else seed.innerHTML = '';

      /* trace: idea to topic to subject, the path up the hierarchy */
      const trace = svg.querySelector('.mp-trace');
      if (st.idea) {
        const I = X.byId[st.idea];
        const a = A.idea[I.id], ta = A.topic[I.topic].mid, sa = A.subject[I.subject].mid;
        const [x0, y0] = pol(R, a), [x1, y1] = pol(R + 8, ta), [x2, y2] = pol(R - 22, sa);
        trace.innerHTML = `<path class="mp-up s-${I.subject}" d="M${f(x0)} ${f(y0)}Q${f((x0 + x1) / 2 * 1.04)} ${f((y0 + y1) / 2 * 1.04)} ${f(x1)} ${f(y1)}Q${f((x1 + x2) / 2 * 0.96)} ${f((y1 + y2) / 2 * 0.96)} ${f(x2)} ${f(y2)}"/>`;
        if (animate && !B.reducedMotion()) { const p = trace.firstChild; const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; requestAnimationFrame(() => { p.style.transition = 'stroke-dashoffset .7s ease'; p.style.strokeDashoffset = 0; }); }
      } else trace.innerHTML = '';
    }

    function wrap(text, n) {
      const words = String(text).split(/\s+/); const lines = []; let cur = '';
      words.forEach((w) => { if ((cur + ' ' + w).trim().length > n && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
      if (cur) lines.push(cur);
      return lines.slice(0, 4);
    }

    /* ----- the panel ----- */
    const subjName = (id) => X.byId[id].name;
    const chip = (id, em) => { const n = X.byId[id]; const shut = n.kind === 'idea' && C && !C.ideaOpen(id); return `<button type="button" class="mp-item s-${n.kind === 'subject' ? n.id : n.subject}${shut ? ' locked' : ''}" data-go="${n.id}"><span class="mp-dot"></span>${B.esc(n.name)}${em ? `<em>${em}</em>` : shut ? `<em class="lk">${C.LOCK}</em>` : ''}</button>`; };
    /** The floors of a topic, each with its ideas, and the climb to the next one. */
    function floorsHTML(T) {
      if (!C) return `<div class="mp-list">${T.ideas.map((id) => chip(id)).join('')}</div>`;
      const groups = [];
      T.ideas.forEach((id) => { const n = X.byId[id].floor; let g = groups.find((x) => x.n === n); if (!g) groups.push(g = { n, ids: [] }); g.ids.push(id); });
      const next = C.nextFloor(T.id);
      return `<div class="fl-list">${groups.map((g) => {
        const open = C.isOpen(T.id, g.n);
        let h = `<div class="fl${open ? '' : ' locked'}"><div class="fl-h">${open ? '' : C.LOCK}${B.esc(floorName(T.subject, g.n))}<em>${open ? 'Open' : 'Locked'}</em></div>`;
        if (!open && g.n === next) h += climbBox(T, g.n);
        else if (!open) h += `<p class="small mp-none">Opens after the floor below.</p>`;
        h += `<div class="mp-list">${g.ids.map((id) => chip(id)).join('')}</div></div>`;
        return h;
      }).join('')}</div>`;
    }
    function climbBox(T, n) {
      const src = C.source(T.id, n);
      if (!src.ideas.length) return '';
      const k = Math.min(3, src.ideas.length);
      const from = src.own ? `${floorName(T.subject, src.fromFloor)} in ${T.name}` : `${floorName(X.byId[src.ideas[0].topic].subject, src.fromFloor)} in ${src.from.join(' and ')}`;
      const word = ['', 'one idea', 'two ideas', 'three ideas'][k];
      return `<div class="fl-climb"><p>Say what ${word} from ${B.esc(from)} mean${k === 1 ? 's' : ''}, in your own words. Secure ${k === 1 ? 'it' : 'them'} and this floor opens for good.</p><div class="row"><button class="btn subj small" type="button" data-climb="${T.id}:${n}">Climb to ${B.esc(floorName(T.subject, n))}</button></div></div>`;
    }
    function crumbs() {
      const out = [];
      if (st.mode === 'world') { out.push(`<button type="button" data-go="">Observations</button>`); if (st.phen) out.push(`<span>${B.esc(X.byId[st.phen].name)}</span>`); }
      else {
        out.push(`<button type="button" data-go="">All subjects</button>`);
        const sid = st.subject || (st.topic && X.byId[st.topic].subject) || (st.idea && X.byId[st.idea].subject);
        const tid = st.topic || (st.idea && X.byId[st.idea].topic);
        if (sid) out.push(st.topic || st.idea ? `<button type="button" data-go="${sid}">${B.esc(subjName(sid))}</button>` : `<span>${B.esc(subjName(sid))}</span>`);
        if (tid) out.push(st.idea ? `<button type="button" data-go="${tid}">${B.esc(X.byId[tid].name)}</button>` : `<span>${B.esc(X.byId[tid].name)}</span>`);
      }
      return `<nav class="mp-crumbs" aria-label="Where you are">${out.join('<i>/</i>')}</nav>`;
    }
    function panel() {
      root.querySelectorAll('.mp-modes button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === st.mode)));
      let h = crumbs();
      if (st.mode === 'world' && !st.phen) {
        h += `<h2>Start from something you have seen</h2><p class="small">Pick an everyday observation. It moves to the centre, and threads run out to every idea, in every subject, that helps explain it.</p>
          <div class="mp-list">${X.phen.map((p) => `<button type="button" class="mp-phen" data-go="${p.id}">${B.esc(p.name)}<span>${p.ideas.map((id) => `<i class="s-${X.byId[id].subject}"></i>`).join('')}</span></button>`).join('')}</div>`;
      } else if (st.mode === 'world' && st.phen) {
        const P = X.byId[st.phen];
        h += `<h2>${B.esc(P.name)}</h2><p>${B.esc(P.explain)}</p>
          <h3 class="mp-h">The ideas behind it</h3><div class="mp-list">${P.ideas.map((id) => chip(id)).join('')}</div>
          <div class="mp-coach"></div><div class="row"><button class="btn small" type="button" data-ask>Ask me a question</button></div>`;
      } else if (st.idea && C && !C.ideaOpen(st.idea)) {
        const I = X.byId[st.idea]; const T = X.byId[I.topic];
        const next = C.nextFloor(T.id);
        h += `<h2>${B.esc(I.name)}</h2><p class="lk">${C.LOCK}${B.esc(floorName(I.subject, I.floor))}, ${B.esc(T.name)}</p><p>This idea is on a floor you have not opened yet. ${I.floor === next ? 'Climb from the floor below to open it.' : 'Open the floors below it first.'}</p>`;
        if (I.floor === next) h += climbBox(T, I.floor);
        if (I.bridges.length) h += `<h3 class="mp-h">Threads to other subjects</h3><div class="mp-list">${I.bridges.map((k) => { const b = X.bridges[k]; const o = b.a === I.id ? b.b : b.a; return chip(o, B.esc(subjName(X.byId[o].subject))); }).join('')}</div>`;
      } else if (st.idea) {
        const I = X.byId[st.idea];
        const mode = X.modes[I.id];
        h += `<h2>${B.esc(I.name)}</h2>${C ? `<p class="small">${B.esc(floorName(I.subject, I.floor))}, ${B.esc(X.byId[I.topic].name)}</p>` : ''}<p>${B.esc(I.note || '')}</p>`;
        if (I.bridges.length) {
          h += `<h3 class="mp-h">Threads to other subjects</h3><ul class="mp-bridges">${I.bridges.map((k) => { const b = X.bridges[k]; const o = b.a === I.id ? b.b : b.a; const O = X.byId[o]; return `<li class="s-${O.subject}"><button type="button" class="mp-item" data-go="${o}"><span class="mp-dot"></span>${B.esc(O.name)}<em>${B.esc(subjName(O.subject))}</em></button><p>${B.esc(b.why)}</p></li>`; }).join('')}</ul>`;
        } else h += `<p class="small mp-none">No thread to another subject yet. That may be a gap worth finding.</p>`;
        if (I.phen.length) h += `<h3 class="mp-h">Seen in the world</h3><div class="mp-list">${I.phen.map((p) => `<button type="button" class="mp-item" data-world="${p}">${B.esc(X.byId[p].name)}</button>`).join('')}</div>`;
        if (mode) h += `<div class="row mp-try"><a class="btn subj small" href="#${mode}">Try it in ${B.esc(B.META[mode].name)}</a></div>`;
        h += `<div class="mp-coach"></div><div class="row"><button class="btn small" type="button" data-ask>Ask me a question</button></div>`;
      } else if (st.topic) {
        const T = X.byId[st.topic];
        const nb = new Set(); T.ideas.forEach((id) => X.byId[id].bridges.forEach((k) => nb.add(k)));
        h += `<h2>${B.esc(T.name)}</h2>${T.note ? `<p>${B.esc(T.note)}</p>` : ''}<p class="small">${T.ideas.length} ideas, ${nb.size} ${nb.size === 1 ? 'thread' : 'threads'} to other subjects.</p>${floorsHTML(T)}`;
      } else if (st.subject) {
        const ts = X.topics.filter((t) => t.subject === st.subject);
        const S = X.byId[st.subject];
        h += `<h2>${B.esc(S.name)}</h2>${S.note ? `<p>${B.esc(S.note)}</p>` : ''}<div class="mp-list">${ts.map((t) => { if (!C) return chip(t.id); const p = C.progress(t.id); return chip(t.id, `${p.open} of ${p.total} ${p.total === 1 ? 'floor' : 'floors'}`); }).join('')}</div>`;
      } else {
        h += `<h2>Four subjects, one sheet</h2><p class="small">Tap a subject, then a topic, then an idea. Each thread through the middle is a place where one subject explains another.</p>
          <div class="mp-list">${SUBJ.map((id) => { const n = X.topics.filter((t) => t.subject === id).length; return `<button type="button" class="mp-item s-${id}" data-go="${id}"><span class="mp-dot"></span>${B.esc(subjName(id))}<em>${n} topics</em></button>`; }).join('')}</div>`;
      }
      body.innerHTML = h;
      const ask = body.querySelector('[data-ask]');
      if (ask) ask.addEventListener('click', () => askCoach(ask));
    }

    /* ----- Coach: one question, aware of the direction of travel ----- */
    function askCoach(btn) {
      const el = body.querySelector('.mp-coach');
      btn.disabled = true;
      let context, fallback;
      if (st.mode === 'world' && st.phen) {
        const P = X.byId[st.phen];
        const names = P.ideas.map((id) => `${X.byId[id].name} (${subjName(X.byId[id].subject)})`);
        context = `The student is exploring the map inductively, starting from an everyday observation: "${P.name}". The ideas that explain it are: ${names.join('; ')}. Ask one question that makes the student connect the observation to the first link in the causal chain, using one of these ideas. Do not explain it for them.`;
        fallback = P.q || `Which of these ideas explains the very first step of what you see: ${names.slice(0, 3).join(', or ')}? Say why in one sentence.`;
      } else {
        const I = X.byId[st.idea];
        const br = I.bridges.map((k) => { const b = X.bridges[k]; const o = b.a === I.id ? b.b : b.a; return { o: X.byId[o], b }; });
        context = `The student is exploring the map top down and has reached the idea "${I.name}" in ${X.byId[I.topic].name} (${subjName(I.subject)}). Note: ${I.note || ''}. ${br.length ? `It connects to: ${br.map((x) => `${x.o.name} in ${subjName(x.o.subject)} (${x.b.why})`).join('; ')}.` : 'It has no cross subject threads yet.'} Ask one short question that makes the student use this idea across the subject boundary, ideally through one of the threads. Do not explain the connection for them.`;
        fallback = br.length ? (br[0].b.q || `${I.name} in ${subjName(I.subject)} and ${br[0].o.name} in ${subjName(br[0].o.subject)}: what do they share, in one sentence?`) : `Where else, outside ${subjName(I.subject)}, might ${I.name.toLowerCase()} turn up? Name one place and say why.`;
      }
      const n = store.get('asked', 0); store.set('asked', n + 1);
      B.probe(el, { system: B.VOICE + '\n\n' + context, prompt: 'Ask me one question.', fallback, label: 'Coach' }).finally(() => { btn.disabled = false; btn.textContent = 'Ask another'; });
    }

    /* ----- navigation ----- */
    function go(id, animate) {
      const n = id ? X.byId[id] : null;
      st.subject = st.topic = st.idea = null;
      if (st.mode === 'world') st.phen = null;
      if (n) {
        if (n.kind === 'phen') { st.mode = 'world'; st.phen = n.id; }
        else { if (st.mode === 'world' && n.kind !== 'idea') { st.mode = 'down'; } if (n.kind === 'subject') st.subject = n.id; if (n.kind === 'topic') st.topic = n.id; if (n.kind === 'idea') { st.mode = 'down'; st.phen = null; st.idea = n.id; } }
      }
      store.set('mode', st.mode);
      render(animate !== false); panel();
    }

    /* ----- events ----- */
    const onPanel = (ev) => {
      const cb = ev.target.closest('[data-climb]');
      if (cb && C) { const [tid, n] = cb.dataset.climb.split(':'); C.open(tid, +n); return; }
      const w = ev.target.closest('[data-world]');
      if (w) { st.mode = 'world'; go(w.dataset.world); return; }
      const g = ev.target.closest('[data-go]');
      if (g) { go(g.dataset.go || null); return; }
      const m = ev.target.closest('[data-m]');
      if (m) { st.mode = m.dataset.m; st.phen = null; st.subject = st.topic = st.idea = null; store.set('mode', st.mode); render(false); panel(); }
    };
    root.querySelector('.mp-panel').addEventListener('click', onPanel);

    const hitId = (t) => { const n = t && t.closest && t.closest('[data-id]'); return n ? n.dataset.id : null; };
    svg.addEventListener('pointermove', (ev) => {
      if (drag) return;
      const id = hitId(ev.target);
      const v = id && X.byId[id] && X.byId[id].kind === 'idea' ? id : null;
      if (v !== st.hover) { st.hover = v; render(false); showTip(v, ev); }
      else if (v) moveTip(ev);
    });
    svg.addEventListener('pointerleave', () => { if (st.hover) { st.hover = null; render(false); showTip(null); } });

    /* tooltip for hovered ideas */
    const tip = document.createElement('div'); tip.className = 'mp-tip'; tip.hidden = true; stage.appendChild(tip);
    function showTip(id, ev) {
      if (!id) { tip.hidden = true; return; }
      const I = X.byId[id];
      tip.innerHTML = `<b class="s-${I.subject}">${B.esc(I.name)}</b><span>${B.esc(X.byId[I.topic].name)}, ${B.esc(subjName(I.subject))}${I.bridges.length ? `, ${I.bridges.length} ${I.bridges.length === 1 ? 'thread' : 'threads'}` : ''}</span>${C ? `<span>${B.esc(floorName(I.subject, I.floor))}${C.ideaOpen(I.id) ? '' : ', locked'}</span>` : ''}`;
      tip.hidden = false; moveTip(ev);
    }
    function moveTip(ev) {
      const r = stage.getBoundingClientRect();
      let x = ev.clientX - r.left + 14, y = ev.clientY - r.top + 14;
      if (x > r.width - 230) x -= 250;
      tip.style.transform = `translate(${f(x)}px, ${f(y)}px)`;
    }

    /* pan, zoom, tap */
    let drag = null; const pts = new Map(); let pinch = null; let downAt = null;
    svg.addEventListener('pointerdown', (ev) => {
      svg.setPointerCapture(ev.pointerId);
      pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      downAt = { x: ev.clientX, y: ev.clientY, t: Date.now(), target: ev.target };
      if (pts.size === 2) { const [p, q] = [...pts.values()]; pinch = { d: Math.hypot(p.x - q.x, p.y - q.y), k: view.k }; drag = null; }
      else drag = { x: ev.clientX, y: ev.clientY, vx: view.x, vy: view.y, moved: false };
    });
    svg.addEventListener('pointermove', (ev) => {
      if (!pts.has(ev.pointerId)) return;
      pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pinch && pts.size === 2) { const [p, q] = [...pts.values()]; zoomTo(pinch.k * Math.hypot(p.x - q.x, p.y - q.y) / pinch.d); return; }
      if (drag) {
        const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
        if (Math.hypot(dx, dy) > 4) drag.moved = true;
        if (drag.moved) { view.x = drag.vx + dx * (W / svg.clientWidth); view.y = drag.vy + dy * (H / svg.clientHeight); applyView(); }
      }
    });
    const end = (ev) => {
      pts.delete(ev.pointerId);
      if (pts.size < 2) pinch = null;
      const tap = drag && !drag.moved && downAt && Date.now() - downAt.t < 600;
      drag = null;
      if (tap) {
        const id = hitId(downAt.target);
        if (id) { const n = X.byId[id]; if (n.kind === 'subject' && st.subject === id) go(null); else if (n.kind === 'topic' && st.topic === id) go(n.subject); else { if (n.kind === 'idea' && st.mode === 'world') st.mode = 'down'; go(id); } }
        else if (st.subject || st.topic || st.idea || st.phen) { if (st.mode === 'world') { st.phen = null; render(false); panel(); } else go(null); }
      }
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('wheel', (ev) => { ev.preventDefault(); zoomTo(view.k * Math.exp(-ev.deltaY * 0.0015)); }, { passive: false });
    function zoomTo(k) {
      const nk = B.clamp(k, 0.8, 4);
      const r = nk / view.k;
      view.x *= r; view.y *= r; view.k = nk;
      applyView(); render(false);
    }
    root.querySelector('.mp-zoom').addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-z]'); if (!b) return;
      if (b.dataset.z === 'in') zoomTo(view.k * 1.3);
      else if (b.dataset.z === 'out') zoomTo(view.k / 1.3);
      else { view.k = 1; view.x = 0; view.y = 0; applyView(); render(false); }
    });

    /* search */
    const find = root.querySelector('#mpFind'), results = root.querySelector('.mp-results');
    const pool = [...X.ideas.map((i) => X.byId[i.id]), ...X.topics.map((t) => X.byId[t.id]), ...X.phen];
    find.addEventListener('input', () => {
      const q = find.value.trim().toLowerCase();
      if (q.length < 2) { results.hidden = true; return; }
      const hits = pool.filter((n) => n.name.toLowerCase().includes(q) || (n.note || '').toLowerCase().includes(q)).slice(0, 8);
      results.innerHTML = hits.length ? hits.map((n) => `<button type="button" role="option" class="mp-item s-${n.subject || 'all'}" data-pick="${n.id}"><span class="mp-dot"></span>${B.esc(n.name)}<em>${n.kind === 'phen' ? 'Observation' : n.kind === 'topic' ? 'Topic' : subjName(n.subject)}</em></button>`).join('') : '<p class="small">Nothing yet by that name.</p>';
      results.hidden = false;
    });
    results.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pick]'); if (!b) return; results.hidden = true; find.value = ''; const n = X.byId[b.dataset.pick]; if (n.kind === 'phen') st.mode = 'world'; else if (st.mode === 'world') st.mode = 'down'; go(n.id); });
    find.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const b = results.querySelector('[data-pick]'); if (b) b.click(); } if (ev.key === 'Escape') { results.hidden = true; } });

    const ro = new ResizeObserver(() => { if (Math.abs(stage.clientWidth - W) > 2 || Math.abs(stage.clientHeight - H) > 2) build(); });
    ro.observe(stage);
    const offTheme = B.onTheme(() => build());
    const offClimb = C ? C.onChange(() => { build(); panel(); }) : () => {};
    build(); panel();
    let alive = true;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!alive) return; labelW = 0; build(); });
    return () => { alive = false; ro.disconnect(); offTheme(); offClimb(); };
  }

  B.register({ id: 'sheet', mount, noVerdict: true });
})();
