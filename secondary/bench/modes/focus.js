/* =========================================================
   Secondary Studio test bench: the focus map
   One thing in the centre, its neighbours around it, every one
   labelled. Tap a neighbour and it moves to the centre. Levels:
   the studio, subjects, syllabus sections, topics, the ideas on
   each floor, and from an idea the threads into other subjects
   and the everyday things it explains. "Seen in the world"
   starts from an observation and works back to the ideas.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;

  /* Syllabus sections (MOE Upper Secondary teaching syllabuses, Table 2.1 in each;
     Mathematics strands from the G3 Mathematics and Additional Mathematics syllabuses). */
  const SECTIONS = {
    maths: [['Number and algebra', ['m-num', 'm-rat', 'm-speed', 'm-alg', 'm-quad', 'm-func']], ['Geometry and measurement', ['m-geo', 'm-trg', 'm-mens', 'm-vec']], ['Statistics and probability', ['m-data']], ['Calculus', ['m-calc']]],
    physics: [['Measurements', ['p-meas']], ['Newtonian mechanics', ['p-kin', 'p-dyn', 'p-mom', 'p-pres', 'p-en']], ['Thermal physics', ['p-kpm', 'p-tp', 'p-tpm']], ['Waves', ['p-wave', 'p-ems', 'p-light']], ['Electricity and magnetism', ['p-elec', 'p-stat', 'p-cur', 'p-dc', 'p-prac', 'p-mag', 'p-em', 'p-emi']], ['Radioactivity', ['p-rad']]],
    chemistry: [['Matter: structures and properties', ['c-exp', 'c-part', 'c-bond']], ['Chemical reactions', ['c-chg', 'c-calc', 'c-acid', 'c-qa', 'c-redox', 'c-pt', 'c-en', 'c-rate']], ['Chemistry in a sustainable world', ['c-org', 'c-air']]],
    biology: [['Cells and the chemistry of life', ['b-cell', 'b-move', 'b-mol']], ['The human body: maintaining life', ['b-nuth', 'b-trs', 'b-th', 'b-resp', 'b-exc', 'b-coord', 'b-inf']], ['Living together: plants, animals and ecosystems', ['b-plant', 'b-eco']], ['Continuity of life', ['b-mg', 'b-repro', 'b-inh']]],
  };
  B.SECTIONS = SECTIONS;

  function index() {
    const D = B.MAP; if (!D) return null;
    const N = {};
    N.root = { id: 'root', kind: 'root', name: 'Secondary Studio', kids: [] };
    D.subjects.forEach((s) => { N[s.id] = { id: s.id, kind: 'subject', name: s.name, subject: s.id, note: s.note, parent: 'root', kids: [] }; N.root.kids.push(s.id); });
    N.world = { id: 'world', kind: 'world', name: 'Seen in the world', parent: 'root', kids: [] };
    N.root.kids.push('world');
    D.topics.forEach((t) => { N[t.id] = { id: t.id, kind: 'topic', name: t.name, full: t.full, subject: t.subject, note: t.note, kids: [] }; });
    D.ideas.forEach((i) => {
      const T = N[i.topic]; if (!T) return;
      N[i.id] = { id: i.id, kind: 'idea', name: i.name, note: i.note, subject: T.subject, topic: i.topic, parent: i.topic, floor: i.floor || 2, bridges: [], phen: [] };
      T.kids.push(i.id);
    });
    D.topics.forEach((t) => { N[t.id].kids.sort((a, b) => N[a].floor - N[b].floor); });
    Object.keys(SECTIONS).forEach((s) => {
      if (!N[s]) return;
      SECTIONS[s].forEach(([name, ids], k) => {
        const real = ids.filter((id) => N[id]);
        if (!real.length) return;
        if (real.length === 1) { N[real[0]].parent = s; N[s].kids.push(real[0]); return; }
        const id = `sec-${s}-${k}`;
        N[id] = { id, kind: 'section', name, subject: s, parent: s, kids: real };
        real.forEach((t) => { N[t].parent = id; });
        N[s].kids.push(id);
      });
    });
    D.topics.forEach((t) => { if (!N[t.id].parent) { N[t.id].parent = t.subject; N[t.subject].kids.push(t.id); } });
    D.bridges.forEach((b) => { if (N[b.a] && N[b.b]) { N[b.a].bridges.push({ o: b.b, b }); N[b.b].bridges.push({ o: b.a, b }); } });
    (D.phenomena || []).forEach((p) => {
      N[p.id] = { id: p.id, kind: 'phen', name: p.name, explain: p.explain, q: p.q, parent: 'world', kids: p.ideas.filter((x) => N[x]) };
      N.world.kids.push(p.id);
      N[p.id].kids.forEach((x) => N[x].phen.push(p.id));
    });
    return { N, modes: D.modes || {} };
  }

  function mount(root) {
    const X = index();
    const M = B.META.map;
    if (!X) { root.innerHTML = B.modeHead({ kicker: M.topic, title: 'The map', lede: 'The map data did not load.' }); return null; }
    const { N } = X;
    const C = B.climb || null;
    const store = B.store.mode('map');
    let cur = N[store.get('focus', 'root')] ? store.get('focus', 'root') : 'root';
    let came = null;
    const counts = { topics: B.MAP.topics.length, ideas: B.MAP.ideas.length };

    root.innerHTML = `<div class="fm-grid">
        <div class="fm-main">
          ${B.modeHead({ kicker: M.topic, title: 'The map', lede: `${counts.topics} topics and ${counts.ideas} ideas. Tap anything to bring it to the centre; its neighbours gather round it.` })}
          <div class="fm-tools">
            <div class="fm-search"><label class="lab" for="fmFind">Find anything</label><input class="field" id="fmFind" type="search" autocomplete="off" placeholder="Try gradient, enzymes, moles"><div class="fm-results" role="listbox" hidden></div></div>
            <a class="btn quiet small fm-sheet" href="#sheet">See the whole sheet</a>
          </div>
          <nav class="fm-crumbs" aria-label="Where you are"></nav>
          <div class="fm-stage sheet" role="group" aria-label="Map"></div>
        </div>
        <aside class="fm-panel" aria-live="polite"></aside>
      </div>`;
    const stage = root.querySelector('.fm-stage');
    const panelEl = root.querySelector('.fm-panel');
    const crumbsEl = root.querySelector('.fm-crumbs');

    /* ----- describing nodes ----- */
    const subjOf = (n) => (n.kind === 'subject' ? n.id : n.subject || 'all');
    const subjName = (s) => (N[s] ? N[s].name : '');
    const ideaOpen = (n) => !C || n.kind !== 'idea' || C.ideaOpen(n.id);
    const floorName = (s, f) => (C ? C.floorName(s, f) : '');
    function kicker(n) {
      return { root: 'The whole studio', subject: 'Subject', section: `Section, ${subjName(n.subject)}`, topic: `Topic, ${subjName(n.subject)}`, idea: `Idea, ${subjName(n.subject)}`, world: 'Everyday observations', phen: 'Seen in the world' }[n.kind] || '';
    }
    function meta(n, parentKind) {
      if (n.kind === 'subject') return `${countTopics(n)} topics`;
      if (n.kind === 'section') return `${n.kids.length} topics`;
      if (n.kind === 'topic' && C) { const p = C.progress(n.id); return `${p.open} of ${p.total} ${p.total === 1 ? 'floor' : 'floors'} open`; }
      if (n.kind === 'topic') return `${n.kids.length} ideas`;
      if (n.kind === 'world') return `${n.kids.length} observations`;
      if (n.kind === 'idea' && (parentKind === 'idea' || parentKind === 'phen')) return subjName(n.subject);
      return '';
    }
    function countTopics(s) { let c = 0; s.kids.forEach((k) => { c += N[k].kind === 'section' ? N[k].kids.length : 1; }); return c; }
    function centreSub(n) {
      if (n.kind === 'root') return 'Four subjects and the everyday world';
      if (n.kind === 'idea') return `${floorName(n.subject, n.floor)}${ideaOpen(n) ? '' : ', locked'}`;
      return meta(n, null);
    }

    /* ----- the neighbours, in one or two labelled groups ----- */
    function groups(n) {
      if (n.kind === 'topic') {
        const gs = [];
        n.kids.forEach((id) => { const f = N[id].floor; let g = gs.find((x) => x.f === f); if (!g) gs.push(g = { f, ids: [] }); g.ids.push(id); });
        return gs.map((g) => ({ cap: floorName(n.subject, g.f), f: g.f, ids: g.ids }));
      }
      if (n.kind === 'idea') {
        const gs = [];
        if (n.bridges.length) gs.push({ cap: 'Threads to other subjects', ids: n.bridges.map((x) => x.o) });
        if (n.phen.length) gs.push({ cap: 'Seen in the world', ids: n.phen });
        return gs;
      }
      return n.kids.length ? [{ ids: n.kids.slice() }] : [];
    }
    function columns(gs) {
      if (!gs.length) return [[], []];
      if (gs.length === 1) {
        const ids = gs[0].ids; const h = Math.ceil(ids.length / 2);
        return [[{ cap: gs[0].cap, ids: ids.slice(0, h) }], ids.length > 1 ? [{ cap: gs[0].cap ? ' ' : '', ids: ids.slice(h) }] : []];
      }
      return [[gs[0]], gs.slice(1)];
    }

    function childHTML(id, side, parentKind, k) {
      const n = N[id];
      const shut = !ideaOpen(n);
      const m = meta(n, parentKind);
      return `<button type="button" class="fm-kid s-${subjOf(n)}${shut ? ' locked' : ''}" data-go="${id}" style="--i:${k}" aria-label="${B.esc(n.name)}${m ? ', ' + B.esc(m) : ''}${shut ? ', locked' : ''}">
        <span class="fm-dot" aria-hidden="true"></span>
        <span class="fm-txt"><span class="fm-nm">${B.esc(n.name)}</span>${m ? `<span class="fm-meta">${B.esc(m)}</span>` : ''}</span>
      </button>`;
    }
    function capHTML(n, g) {
      if (!g.cap || !g.cap.trim()) return g.cap === ' ' ? '<div class="fm-cap" aria-hidden="true">&nbsp;</div>' : '';
      let extra = '';
      if (n.kind === 'topic' && C && g.f) {
        const open = C.isOpen(n.id, g.f);
        if (!open) extra = C.nextFloor(n.id) === g.f ? `<button type="button" class="btn subj small fm-climb" data-climb="${n.id}:${g.f}">Climb</button>` : '<span class="fm-capnote">after the floor below</span>';
        return `<div class="fm-cap${open ? '' : ' locked'}">${open ? '' : C.LOCK}<span>${B.esc(g.cap)}</span>${extra}</div>`;
      }
      return `<div class="fm-cap"><span>${B.esc(g.cap)}</span></div>`;
    }

    /* ----- render ----- */
    let animFrom = null;
    function render() {
      const n = N[cur];
      store.set('focus', cur);
      const cols = columns(groups(n));
      const up = n.parent ? N[n.parent] : null;
      let k = 0;
      const col = (side, list) => `<div class="fm-col fm-${side}">${list.map((g) => capHTML(n, g) + g.ids.map((id) => childHTML(id, side, n.kind, k++)).join('')).join('')}</div>`;
      const empty = !cols[0].length && !cols[1].length;
      stage.className = `fm-stage sheet s-${subjOf(n)} k-${n.kind}${empty ? ' empty' : ''}`;
      stage.setAttribute('aria-label', `Map centred on ${n.name}`);
      stage.innerHTML = `<svg class="fm-lines" aria-hidden="true"></svg>
        ${col('l', cols[0])}
        <div class="fm-centre">
          ${up ? `<button type="button" class="fm-up s-${subjOf(up)}" data-go="${up.id}" aria-label="Up to ${B.esc(up.name)}"><span aria-hidden="true">↑</span> ${B.esc(up.name)}</button>` : ''}
          <div class="fm-node${ideaOpen(n) ? '' : ' locked'}" tabindex="-1">
            <div class="fm-kick">${B.esc(kicker(n))}</div>
            <h2 class="fm-title">${B.esc(n.name)}</h2>
            ${centreSub(n) ? `<div class="fm-sub">${!ideaOpen(n) && C ? C.LOCK : ''}${B.esc(centreSub(n))}</div>` : ''}
          </div>
        </div>
        ${col('r', cols[1])}
        ${empty ? `<p class="fm-none small">${n.kind === 'idea' ? 'No thread from here to another subject yet. That may be a gap worth finding.' : 'Nothing below this yet.'}</p>` : ''}`;
      crumbs(n);
      panel(n);
      requestAnimationFrame(() => { lines(); animate(); });
    }

    function crumbs(n) {
      const path = []; let p = n;
      while (p) { path.unshift(p); p = p.parent ? N[p.parent] : null; }
      crumbsEl.innerHTML = path.map((x, i) => (i === path.length - 1 ? `<span>${B.esc(x.name)}</span>` : `<button type="button" data-go="${x.id}">${B.esc(x.name)}</button>`)).join('<i>/</i>');
    }

    /* connectors: measured after layout, so they follow wrapping and screen size */
    function lines() {
      const svg = stage.querySelector('.fm-lines'); if (!svg) return;
      const br = stage.getBoundingClientRect();
      const sr = { left: br.left + stage.clientLeft, top: br.top + stage.clientTop, width: stage.clientWidth, height: stage.clientHeight };
      // measure the layout, not the animation: the centre card may be mid flight and the labels mid slide
      const cen = stage.querySelector('.fm-centre').getBoundingClientRect();
      const nEl = stage.querySelector('.fm-node');
      const nw = nEl.offsetWidth, nh = nEl.offsetHeight;
      const node = { left: cen.left + (cen.width - nw) / 2, right: cen.left + (cen.width + nw) / 2, top: cen.bottom - nh, bottom: cen.bottom, width: nw, height: nh };
      const tx = (el) => { const t = getComputedStyle(el).transform; return !t || t === 'none' ? 0 : new DOMMatrixReadOnly(t).m41; };
      svg.setAttribute('viewBox', `0 0 ${Math.round(sr.width)} ${Math.round(sr.height)}`);
      svg.setAttribute('width', Math.round(sr.width)); svg.setAttribute('height', Math.round(sr.height));
      const stacked = getComputedStyle(stage).getPropertyValue('--stacked').trim() === '1';
      let s = '';
      stage.querySelectorAll('.fm-kid').forEach((el) => {
        const d = el.querySelector('.fm-dot').getBoundingClientRect();
        const x1 = d.left + d.width / 2 - sr.left - tx(el), y1 = d.top + d.height / 2 - sr.top;
        const left = !!el.closest('.fm-l');
        let path;
        if (stacked) {
          // a spine down the middle, turning out to each neighbour
          const x0 = node.left + node.width / 2 - sr.left, y0 = node.bottom - sr.top + 6;
          const dx = x1 - x0, r = Math.min(10, Math.abs(dx), Math.max(0, y1 - y0));
          path = `M${x0} ${y0}V${y1 - r}Q${x0} ${y1} ${x0 + Math.sign(dx) * r} ${y1}H${x1}`;
        } else {
          const x0 = (left ? node.left - 6 : node.right + 6) - sr.left, y0 = node.top + node.height / 2 - sr.top;
          const mx = (x0 + x1) / 2;
          path = `M${x0} ${y0}C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
        }
        const shut = el.classList.contains('locked');
        s += `<path class="s-${[...el.classList].find((c) => c.startsWith('s-')).slice(2)}${shut ? ' locked' : ''}" data-for="${el.dataset.go}" d="${path}" pathLength="1"/>`;
      });
      svg.innerHTML = s;
    }

    function animate() {
      if (B.reducedMotion()) { animFrom = null; return; }
      stage.classList.add('enter');
      const nodeEl = stage.querySelector('.fm-node');
      if (animFrom && nodeEl) {
        const r = nodeEl.getBoundingClientRect();
        const dx = animFrom.left + animFrom.width / 2 - (r.left + r.width / 2);
        const dy = animFrom.top + animFrom.height / 2 - (r.top + r.height / 2);
        nodeEl.style.transition = 'none';
        nodeEl.style.transform = `translate(${dx}px, ${dy}px) scale(.6)`;
        nodeEl.style.opacity = '.4';
        requestAnimationFrame(() => { nodeEl.style.transition = ''; nodeEl.style.transform = ''; nodeEl.style.opacity = ''; });
      }
      animFrom = null;
      setTimeout(() => stage.classList.remove('enter'), 900);
    }

    /* ----- the panel: what the centre means, and what to do with it ----- */
    function panel(n) {
      let h = '';
      if (n.kind === 'root') {
        h = `<h3>How to read it</h3><p>Start with a subject, or with <b>Seen in the world</b> and something you have noticed. Tap anything to bring it to the centre; the arrow above the centre goes back up a level.</p><p class="small">Every topic is a building with floors. The ground floor is open; the floors above open after a short recall check.</p>`;
      } else if (n.kind === 'subject' || n.kind === 'section') {
        h = `${n.note ? `<p>${B.esc(n.note)}</p>` : ''}<p class="small">${n.kind === 'subject' ? 'Grouped as in the syllabus. Tap a section to see its topics.' : 'Tap a topic to see its floors and ideas.'}</p>`;
      } else if (n.kind === 'world') {
        h = `<p>Each of these is something you can see or feel. Bring one to the centre and the ideas that explain it gather round, from every subject that has a part in it.</p>`;
      } else if (n.kind === 'phen') {
        h = `<p>${B.esc(n.explain || '')}</p>${coachBox()}`;
      } else if (n.kind === 'topic') {
        h = `${n.note ? `<p class="small">${B.esc(n.note)}</p>` : ''}${C ? floorBox(n) : ''}${coachBox()}`;
      } else if (n.kind === 'idea') {
        const T = N[n.topic];
        if (!ideaOpen(n)) {
          const next = C.nextFloor(T.id);
          h = `<p>This idea is on a floor you have not opened yet: ${B.esc(floorName(n.subject, n.floor))} in ${B.esc(T.name)}.</p>${n.floor === next ? climbBox(T, n.floor) : '<p class="small">Open the floors below it first.</p>'}`;
        } else {
          h = `<p class="fm-note">${B.esc(n.note || '')}</p>`;
          if (n.bridges.length) h += `<h3>Why the threads hold</h3><ul class="fm-why">${n.bridges.map((x) => `<li class="s-${N[x.o].subject}"><b>${B.esc(N[x.o].name)}</b>, ${B.esc(subjName(N[x.o].subject))}. ${B.esc(x.b.why)}</li>`).join('')}</ul>`;
          const room = X.modes[n.id];
          if (room && B.META[room]) h += `<div class="row"><a class="btn subj small" href="#${room}">Try it in ${B.esc(B.META[room].name)}</a></div>`;
          h += coachBox();
        }
      }
      panelEl.className = `fm-panel s-${subjOf(n)}`;
      panelEl.innerHTML = h;
      const ask = panelEl.querySelector('[data-ask]');
      if (ask) ask.addEventListener('click', () => askCoach(n, ask));
    }
    const coachBox = () => `<div class="fm-coach"></div><div class="row"><button class="btn small" type="button" data-ask>Ask me a question</button></div>`;
    function floorBox(T) {
      const fl = C.floorsOf(T.id);
      const next = C.nextFloor(T.id);
      return `<div class="fl-list">${fl.map((f) => {
        const open = C.isOpen(T.id, f);
        return `<div class="fl${open ? '' : ' locked'}"><div class="fl-h">${open ? '' : C.LOCK}${B.esc(floorName(T.subject, f))}<em>${open ? 'Open' : 'Locked'}</em></div>${!open && f === next ? climbBox(T, f) : ''}</div>`;
      }).join('')}</div>`;
    }
    function climbBox(T, f) {
      const src = C.source(T.id, f);
      if (!src.ideas.length) return '';
      const k = Math.min(3, src.ideas.length);
      const fromSubj = N[src.ideas[0].topic] ? N[src.ideas[0].topic].subject : T.subject;
      const from = `${floorName(fromSubj, src.fromFloor)} in ${src.own ? T.name : src.from.join(' and ')}`;
      return `<div class="fl-climb"><p>Say what ${['', 'one idea', 'two ideas', 'three ideas'][k]} from ${B.esc(from)} mean${k === 1 ? 's' : ''}, in your own words. Secure ${k === 1 ? 'it' : 'them'} and this floor opens for good.</p><div class="row"><button class="btn subj small" type="button" data-climb="${T.id}:${f}">Climb to ${B.esc(floorName(T.subject, f))}</button></div></div>`;
    }

    /* ----- Coach: one question, aware of the direction of travel ----- */
    function askCoach(n, btn) {
      const el = panelEl.querySelector('.fm-coach');
      btn.disabled = true;
      let context, fallback;
      if (n.kind === 'phen') {
        const names = n.kids.map((id) => `${N[id].name} (${subjName(N[id].subject)})`);
        context = `The student is exploring a concept map inductively, starting from an everyday observation: "${n.name}". The ideas that explain it are: ${names.join('; ')}. Ask one question that makes the student connect the observation to the first link in the causal chain, using one of these ideas. Do not explain it for them.`;
        fallback = n.q || `Which of these explains the very first step of what you see: ${names.slice(0, 3).join(', or ')}? Say why in one sentence.`;
      } else if (n.kind === 'topic') {
        const open = n.kids.filter((id) => ideaOpen(N[id])).map((id) => N[id].name);
        context = `The student is looking at the topic "${n.name}" in ${subjName(n.subject)}. The ideas open to them are: ${open.join('; ')}. Ask one question that makes them connect two of these ideas causally. Do not explain the connection.`;
        fallback = open.length > 1 ? `How does ${open[0].toLowerCase()} help explain ${open[1].toLowerCase()}? One sentence.` : `What is the single most important idea in ${n.name.toLowerCase()}, and why? One sentence.`;
      } else {
        const T = N[n.topic];
        const br = n.bridges.map((x) => ({ o: N[x.o], b: x.b }));
        if (came && N[came] && N[came].kind === 'phen') {
          const P = N[came];
          context = `The student came to the idea "${n.name}" (${subjName(n.subject)}) from the everyday observation "${P.name}". Note: ${n.note || ''}. Ask one question that makes them use this idea to explain one step of the observation. Do not explain it for them.`;
          fallback = `Where exactly does ${n.name.toLowerCase()} come into "${P.name.toLowerCase()}"? Point to one step.`;
        } else {
          context = `The student is exploring a concept map top down and has reached the idea "${n.name}" in ${T.name} (${subjName(n.subject)}). Note: ${n.note || ''}. ${br.length ? `It connects to: ${br.map((x) => `${x.o.name} in ${subjName(x.o.subject)} (${x.b.why})`).join('; ')}.` : 'It has no cross subject threads yet.'} Ask one short question that makes the student use this idea across the subject boundary, ideally through one of the threads. Do not explain the connection for them.`;
          fallback = br.length ? (br[0].b.q || `${n.name} in ${subjName(n.subject)} and ${br[0].o.name} in ${subjName(br[0].o.subject)}: what do they share, in one sentence?`) : `Where else, outside ${subjName(n.subject)}, might ${n.name.toLowerCase()} turn up? Name one place and say why.`;
        }
      }
      B.probe(el, { system: B.VOICE + '\n\n' + context, prompt: 'Ask me one question.', fallback, label: 'Coach' }).finally(() => { btn.disabled = false; btn.textContent = 'Ask another'; });
    }

    /* ----- moving ----- */
    function go(id, fromEl) {
      if (!N[id] || id === cur) return;
      if (fromEl) { const t = fromEl.querySelector('.fm-nm') || fromEl; animFrom = t.getBoundingClientRect(); }
      came = cur; cur = id;
      render();
      const nodeEl = stage.querySelector('.fm-node'); if (nodeEl) nodeEl.focus({ preventScroll: true });
      const top = stage.getBoundingClientRect().top;
      if (top < 0 || top > innerHeight * 0.6) stage.scrollIntoView({ block: 'start', behavior: B.reducedMotion() ? 'auto' : 'smooth' });
    }
    root.addEventListener('click', (ev) => {
      const cb = ev.target.closest('[data-climb]');
      if (cb && C) { const [tid, f] = cb.dataset.climb.split(':'); C.open(tid, +f); return; }
      const g = ev.target.closest('[data-go]');
      if (g && root.contains(g)) go(g.dataset.go, g.classList.contains('fm-kid') ? g : null);
    });
    stage.addEventListener('mouseover', (ev) => { const k = ev.target.closest('.fm-kid'); stage.querySelectorAll('.fm-lines path').forEach((p) => p.classList.toggle('hov', !!k && p.dataset.for === k.dataset.go)); });
    stage.addEventListener('mouseleave', () => stage.querySelectorAll('.fm-lines path.hov').forEach((p) => p.classList.remove('hov')));
    const onKey = (ev) => {
      if (ev.key !== 'Escape' || /input|textarea|select/i.test(ev.target.tagName) || document.querySelector('dialog[open]')) return;
      const n = N[cur]; if (n.parent) { ev.preventDefault(); go(n.parent); }
    };
    document.addEventListener('keydown', onKey);

    /* search */
    const find = root.querySelector('#fmFind'), results = root.querySelector('.fm-results');
    const pool = Object.values(N).filter((n) => n.kind !== 'root');
    find.addEventListener('input', () => {
      const q = find.value.trim().toLowerCase();
      if (q.length < 2) { results.hidden = true; return; }
      const hits = pool.filter((n) => n.name.toLowerCase().includes(q) || (n.note || '').toLowerCase().includes(q)).sort((a, b) => (a.name.toLowerCase().startsWith(q) ? 0 : 1) - (b.name.toLowerCase().startsWith(q) ? 0 : 1)).slice(0, 8);
      results.innerHTML = hits.length ? hits.map((n) => `<button type="button" role="option" class="fm-hit s-${subjOf(n)}" data-pick="${n.id}"><span class="fm-dot"></span>${B.esc(n.name)}<em>${B.esc(kicker(n))}</em></button>`).join('') : '<p class="small">Nothing yet by that name.</p>';
      results.hidden = false;
    });
    results.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pick]'); if (!b) return; results.hidden = true; find.value = ''; go(b.dataset.pick); });
    find.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const b = results.querySelector('[data-pick]'); if (b) b.click(); } if (ev.key === 'Escape') results.hidden = true; });

    const ro = new ResizeObserver(() => lines());
    ro.observe(stage);
    const offClimb = C ? C.onChange(() => render()) : () => {};
    const offTheme = B.onTheme(() => lines());
    render();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => lines());
    return () => { ro.disconnect(); offClimb(); offTheme(); document.removeEventListener('keydown', onKey); };
  }

  /* The hub preview: the first view of the map, drawn small. */
  B.focusPreview = (svg) => {
    const D = B.MAP; if (!D) return null;
    const L = [['maths', 'Mathematics'], ['physics', 'Physics'], ['chemistry', 'Chemistry']];
    const R = [['biology', 'Biology'], ['all', 'Seen in the world']];
    const W = 440, H = 300, cx = 210, cy = H / 2, bw = 124, bh = 56, dl = 116, dr = 304;
    const ys = (n) => Array.from({ length: n }, (_, i) => cy + (i - (n - 1) / 2) * (n > 2 ? 62 : 70));
    let g = '';
    const side = (list, left) => ys(list.length).forEach((y, i) => {
      const [s, name] = list[i];
      const dx = left ? dl : dr, x0 = left ? cx - bw / 2 - 8 : cx + bw / 2 + 8, mx = (x0 + dx) / 2;
      g += `<g class="s-${s}"><path class="pv-line" style="stroke:color-mix(in srgb,var(--subj) 50%,var(--line))" d="M${x0} ${cy}C${mx} ${cy} ${mx} ${y} ${dx} ${y}"/><circle cx="${dx}" cy="${y}" r="5" style="fill:var(--subj)"/><text x="${left ? dx - 12 : dx + 12}" y="${y + 5}" text-anchor="${left ? 'end' : 'start'}" font-size="14.5">${B.esc(name)}</text></g>`;
    });
    side(L, true); side(R, false);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.classList.add('fm-prev');
    svg.setAttribute('aria-label', 'Preview of the map: the studio in the centre, with the four subjects and everyday observations round it');
    svg.innerHTML = `${g}<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="9" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.4"/><text class="pv-c" x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="16">Secondary</text><text class="pv-c" x="${cx}" y="${cy + 17}" text-anchor="middle" font-size="16">Studio</text>`;
    return null;
  };

  B.register({ id: 'map', mount });
})();
