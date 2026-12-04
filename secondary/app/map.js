/* =========================================================
   Secondary Studio: the map
   One thing in the centre, its neighbours around it, every one
   labelled. Tap a neighbour and it moves to the centre. Levels:
   the studio, subjects, syllabus sections, topics, the ideas at
   each level, and from an idea the threads into other subjects
   and the everyday things it explains. "Seen in the world"
   starts from an observation and works back to the ideas.
   Topics open their page; ideas open the lesson that teaches
   them. Data: bench/modes/map-data.js and map-floors.js.
   Route: #/map and #/map/<node id>.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const esc = S.esc;

  function index() {
    const D = S.MAP; if (!D) return null;
    const SECTIONS = S.SECTIONS || {};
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
    return N;
  }

  /** The lesson that teaches an idea, if one has been written. */
  function lessonFor(ideaId, topicId) {
    const T = S.TOPICS[topicId]; if (!T || !T.lessons) return null;
    const k = T.lessons.findIndex((l) => (l.ideas || []).includes(ideaId));
    return k === -1 ? null : { T, L: T.lessons[k], k };
  }

  S.renderMap = (view, startId) => {
    const N = index();
    if (!N) { view.innerHTML = '<div class="wrap page"><p class="lede">The map data did not load.</p><a class="btn" href="#/">Home</a></div>'; return null; }
    const D = S.MAP;
    const P = S.progress;
    let cur = N[startId] ? startId : N[S.store.get('map', 'focus', 'root')] ? S.store.get('map', 'focus', 'root') : 'root';
    let came = null;

    view.innerHTML = `<div class="s-all">
      <div class="band fm-band"><div class="wrap"><a class="back" href="#/"><span aria-hidden="true">←</span> Home</a><h1>The map</h1><p>${D.topics.length} topics and ${D.ideas.length} ideas across four subjects. Tap anything to bring it to the centre; its neighbours gather round it.</p></div></div>
      <div class="wrap page"><div class="fm-grid">
        <div class="fm-main">
          <div class="fm-tools"><div class="fm-search"><label class="lab" for="fmFind">Find anything</label><input class="field" id="fmFind" type="search" autocomplete="off" placeholder="Try primes, reflection, cells"><div class="fm-results" role="listbox" hidden></div></div></div>
          <nav class="fm-crumbs" aria-label="Where you are"></nav>
          <div class="fm-stage sheet" role="group" aria-label="Map"></div>
        </div>
        <aside class="fm-panel" aria-live="polite"></aside>
      </div></div></div>`;
    const root = view.firstElementChild;
    const stage = root.querySelector('.fm-stage');
    const panelEl = root.querySelector('.fm-panel');
    const crumbsEl = root.querySelector('.fm-crumbs');

    /* ----- describing nodes ----- */
    const subjOf = (n) => (n.kind === 'subject' ? n.id : n.subject || 'all');
    const subjName = (s) => (N[s] ? N[s].name : '');
    const floorName = (s, f) => S.cat.floorName(s, f);
    const hasLessons = (id) => !!(S.TOPICS[id] && S.TOPICS[id].lessons && S.TOPICS[id].lessons.length);
    const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
    function kicker(n) {
      return { root: 'The whole studio', subject: 'Subject', section: `Section, ${subjName(n.subject)}`, topic: `Topic, ${subjName(n.subject)}`, idea: `Idea, ${subjName(n.subject)}`, world: 'Everyday observations', phen: 'Seen in the world' }[n.kind] || '';
    }
    function countTopics(s) { let c = 0; s.kids.forEach((k) => { c += N[k].kind === 'section' ? N[k].kids.length : 1; }); return c; }
    function meta(n, parentKind) {
      if (n.kind === 'subject') return plural(countTopics(n), 'topic');
      if (n.kind === 'section') return plural(n.kids.length, 'topic');
      if (n.kind === 'topic') return hasLessons(n.id) ? `${plural(S.TOPICS[n.id].lessons.length, 'lesson')} ready` : plural(n.kids.length, 'idea');
      if (n.kind === 'world') return plural(n.kids.length, 'observation');
      if (n.kind === 'idea' && (parentKind === 'idea' || parentKind === 'phen')) return subjName(n.subject);
      return '';
    }
    function centreSub(n) {
      if (n.kind === 'root') return 'Four subjects and the everyday world';
      if (n.kind === 'idea') return floorName(n.subject, n.floor);
      return meta(n, null);
    }

    /* ----- the neighbours, in one or two labelled groups ----- */
    function groups(n) {
      if (n.kind === 'topic') {
        const gs = [];
        n.kids.forEach((id) => { const f = N[id].floor; let g = gs.find((x) => x.f === f); if (!g) gs.push(g = { f, ids: [] }); g.ids.push(id); });
        return gs.map((g) => ({ cap: floorName(n.subject, g.f), ids: g.ids }));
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
    function childHTML(id, parentKind, k) {
      const n = N[id];
      const m = meta(n, parentKind);
      const ready = n.kind === 'topic' && hasLessons(n.id);
      return `<button type="button" class="fm-kid s-${subjOf(n)}${ready ? ' ready' : ''}" data-go="${id}" style="--i:${k}" aria-label="${esc(n.name)}${m ? ', ' + esc(m) : ''}">
        <span class="fm-dot" aria-hidden="true"></span>
        <span class="fm-txt"><span class="fm-nm">${esc(n.name)}</span>${m ? `<span class="fm-meta">${esc(m)}</span>` : ''}</span>
      </button>`;
    }
    const capHTML = (g) => (!g.cap || !g.cap.trim() ? (g.cap === ' ' ? '<div class="fm-cap" aria-hidden="true">&nbsp;</div>' : '') : `<div class="fm-cap"><span>${esc(g.cap)}</span></div>`);

    /* ----- render ----- */
    let animFrom = null;
    function render() {
      const n = N[cur];
      S.store.set('map', 'focus', cur);
      const cols = columns(groups(n));
      const up = n.parent ? N[n.parent] : null;
      let k = 0;
      const col = (side, list) => `<div class="fm-col fm-${side}">${list.map((g) => capHTML(g) + g.ids.map((id) => childHTML(id, n.kind, k++)).join('')).join('')}</div>`;
      const empty = !cols[0].length && !cols[1].length;
      stage.className = `fm-stage sheet s-${subjOf(n)} k-${n.kind}${empty ? ' empty' : ''}`;
      stage.setAttribute('aria-label', `Map centred on ${n.name}`);
      stage.innerHTML = `<svg class="fm-lines" aria-hidden="true"></svg>
        ${col('l', cols[0])}
        <div class="fm-centre">
          ${up ? `<button type="button" class="fm-up s-${subjOf(up)}" data-go="${up.id}" aria-label="Up to ${esc(up.name)}"><span aria-hidden="true">↑</span> ${esc(up.name)}</button>` : ''}
          <div class="fm-node" tabindex="-1">
            <div class="fm-kick">${esc(kicker(n))}</div>
            <h2 class="fm-title">${esc(n.name)}</h2>
            ${centreSub(n) ? `<div class="fm-sub">${esc(centreSub(n))}</div>` : ''}
          </div>
        </div>
        ${col('r', cols[1])}
        ${empty ? `<p class="fm-none small">${n.kind === 'idea' ? (S.inq && S.inq.about(n.id).some((e) => e.subject !== n.subject) ? 'No thread is drawn from here yet, but the investigations below reach it from other subjects.' : 'No thread from here to another subject yet. That may be a gap worth finding.') : 'Nothing below this yet.'}</p>` : ''}`;
      crumbs(n);
      panel(n);
      requestAnimationFrame(() => { lines(); animate(); });
    }

    function crumbs(n) {
      const path = []; let p = n;
      while (p) { path.unshift(p); p = p.parent ? N[p.parent] : null; }
      crumbsEl.innerHTML = path.map((x, i) => (i === path.length - 1 ? `<span>${esc(x.name)}</span>` : `<button type="button" data-go="${x.id}">${esc(x.name)}</button>`)).join('<i>/</i>');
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
      const tx = (e) => { const t = getComputedStyle(e).transform; return !t || t === 'none' ? 0 : new DOMMatrixReadOnly(t).m41; };
      svg.setAttribute('viewBox', `0 0 ${Math.round(sr.width)} ${Math.round(sr.height)}`);
      svg.setAttribute('width', Math.round(sr.width)); svg.setAttribute('height', Math.round(sr.height));
      const stacked = getComputedStyle(stage).getPropertyValue('--stacked').trim() === '1';
      let s = '';
      stage.querySelectorAll('.fm-kid').forEach((e) => {
        const d = e.querySelector('.fm-dot').getBoundingClientRect();
        const x1 = d.left + d.width / 2 - sr.left - tx(e), y1 = d.top + d.height / 2 - sr.top;
        const left = !!e.closest('.fm-l');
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
        s += `<path class="s-${[...e.classList].find((c) => c.startsWith('s-')).slice(2)}" data-for="${e.dataset.go}" d="${path}" pathLength="1"/>`;
      });
      svg.innerHTML = s;
    }

    function animate() {
      if (S.reducedMotion()) { animFrom = null; return; }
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
    const coachBox = () => '<div class="fm-coach"></div><div class="row"><button class="btn small" type="button" data-ask>Ask me a question</button></div>';
    function panel(n) {
      let h = '';
      if (n.kind === 'root') {
        h = '<h3>How to read it</h3><p>Start with a subject, or with <b>Seen in the world</b> and something you have noticed. Tap anything to bring it to the centre. The arrow above the centre goes back up a level.</p><p class="small">A topic opens its lessons, quiz and mind map. An idea shows what it means, where it is taught, and the threads that tie it to other subjects.</p>';
      } else if (n.kind === 'subject') {
        h = `${n.note ? `<p>${esc(n.note)}</p>` : ''}<p class="small">Grouped as in the syllabus. Tap a section to see its topics.</p><div class="row"><a class="btn subj small" href="#/s/${n.id}">Open ${esc(n.name)}</a></div>`;
      } else if (n.kind === 'section') {
        h = '<p class="small">Tap a topic to see its ideas, level by level.</p>';
      } else if (n.kind === 'world') {
        h = '<p>Each of these is something you can see or feel. Bring one to the centre and the ideas that explain it gather round, from every subject that has a part in it.</p>';
      } else if (n.kind === 'phen') {
        h = `<p class="fm-note">${esc(n.explain || '')}</p>${coachBox()}`;
      } else if (n.kind === 'topic') {
        const T = S.TOPICS[n.id];
        const status = hasLessons(n.id) ? `${P.count(T)} of ${plural(T.lessons.length, 'lesson')} done.` : 'Lessons are being written. The key ideas and the mind map are ready.';
        h = `${n.note ? `<p>${esc(n.note)}</p>` : ''}<p class="small">${status}</p><div class="row"><a class="btn subj" href="#/t/${n.id}">Open the topic</a><a class="btn small" href="#/t/${n.id}/mindmap">Build its mind map</a></div>${coachBox()}`;
      } else if (n.kind === 'idea') {
        const T = N[n.topic];
        h = `<p class="fm-note">${esc(n.note || '')}</p>`;
        const at = lessonFor(n.id, n.topic);
        h += at ? `<p class="small">Taught from lesson ${at.k + 1} of ${esc(T.name)}: ${esc(at.L.title)}.</p><div class="row"><a class="btn subj" href="#/l/${n.topic}/${at.L.id}">${P.done(n.topic, at.L.id) ? 'Go through it again' : 'Learn it'}</a><a class="btn small" href="#/t/${n.topic}">Open the topic</a></div>` : `<div class="row"><a class="btn small" href="#/t/${n.topic}/ideas">Key ideas in this topic</a></div>`;
        if (n.bridges.length) h += `<h3>Why the threads hold</h3><ul class="fm-why">${n.bridges.map((x) => `<li class="s-${N[x.o].subject}"><b>${esc(N[x.o].name)}</b>, ${esc(subjName(N[x.o].subject))}. ${esc(x.b.why)}</li>`).join('')}</ul>`;
        h += coachBox();
      }
      if ((n.kind === 'topic' || n.kind === 'idea') && S.inq) {
        const inv = S.inq.about(n.id);
        if (inv.length) {
          const tname = (tid) => (N[tid] ? N[tid].name : '');
          const items = inv.map((e) => `<li class="s-${e.subject}"><a href="#/i/${e.tid}/${e.inv.id}"><b>${esc(e.inv.title)}</b><span>${e.own ? '' : `${esc(subjName(e.subject))}, ${esc(tname(e.tid))}. `}${e.inv.question}</span></a></li>`).join('');
          const block = `<h3>${inv.every((e) => e.own) ? 'Investigate it' : 'Investigations that meet it'}</h3><ul class="fm-inv">${items}</ul>`;
          const at = h.indexOf('<div class="fm-coach">');
          h = at === -1 ? h + block : h.slice(0, at) + block + h.slice(at);
        }
      }
      panelEl.className = `fm-panel s-${subjOf(n)}`;
      panelEl.innerHTML = h;
      const ask = panelEl.querySelector('[data-ask]');
      if (ask) ask.addEventListener('click', () => askCoach(n, ask));
    }

    /* ----- Coach: one question, aware of the direction of travel ----- */
    function askCoach(n, btn) {
      const slot = panelEl.querySelector('.fm-coach');
      btn.disabled = true;
      let context, fallback;
      if (n.kind === 'phen') {
        const names = n.kids.map((id) => `${N[id].name} (${subjName(N[id].subject)})`);
        context = `The student is exploring a concept map inductively, starting from an everyday observation: "${n.name}". The ideas that explain it are: ${names.join('; ')}. Ask one question that makes the student connect the observation to the first link in the causal chain, using one of these ideas. Do not explain it for them.`;
        fallback = n.q || `Which of these explains the very first step of what you see: ${names.slice(0, 3).join(', or ')}? Say why in one sentence.`;
      } else if (n.kind === 'topic') {
        const first = n.kids.map((id) => N[id]).filter((x) => x.floor === (n.kids.length ? N[n.kids[0]].floor : 1)).map((x) => x.name);
        context = `The student is looking at the topic "${n.name}" in ${subjName(n.subject)}. The first ideas in it are: ${first.join('; ')}. Ask one question that makes them connect two of these ideas causally. Do not explain the connection.`;
        fallback = first.length > 1 ? `How does “${first[0].toLowerCase()}” help explain “${first[1].toLowerCase()}”? One sentence.` : `What is the single most important idea in ${n.name.toLowerCase()}, and why? One sentence.`;
      } else {
        const T = N[n.topic];
        const br = n.bridges.map((x) => ({ o: N[x.o], b: x.b }));
        if (came && N[came] && N[came].kind === 'phen') {
          const Ph = N[came];
          context = `The student came to the idea "${n.name}" (${subjName(n.subject)}) from the everyday observation "${Ph.name}". Note: ${n.note || ''}. Ask one question that makes them use this idea to explain one step of the observation. Do not explain it for them.`;
          fallback = `Where exactly does “${n.name.toLowerCase()}” come into “${Ph.name.toLowerCase()}”? Point to one step.`;
        } else {
          context = `The student is exploring a concept map top down and has reached the idea "${n.name}" in ${T.name} (${subjName(n.subject)}). Note: ${n.note || ''}. ${br.length ? `It connects to: ${br.map((x) => `${x.o.name} in ${subjName(x.o.subject)} (${x.b.why})`).join('; ')}.` : 'It has no cross subject threads yet.'} Ask one short question that makes the student use this idea across the subject boundary, ideally through one of the threads. Do not explain the connection for them.`;
          fallback = br.length ? (br[0].b.q || `${n.name} in ${subjName(n.subject)} and ${br[0].o.name} in ${subjName(br[0].o.subject)}: what do they share, in one sentence?`) : `Where else, outside ${subjName(n.subject)}, might “${n.name.toLowerCase()}” turn up? Name one place and say why.`;
        }
      }
      S.probe(slot, { system: S.VOICE + '\n\n' + context, prompt: 'Ask me one question.', fallback, label: 'Coach' }).finally(() => { btn.disabled = false; btn.textContent = 'Ask another'; });
    }

    /* ----- moving ----- */
    function go(id, fromEl) {
      if (!N[id] || id === cur) return;
      if (fromEl) { const t = fromEl.querySelector('.fm-nm') || fromEl; animFrom = t.getBoundingClientRect(); }
      came = cur; cur = id;
      try { history.replaceState(null, '', id === 'root' ? '#/map' : `#/map/${id}`); } catch (_) {}
      render();
      const nodeEl = stage.querySelector('.fm-node'); if (nodeEl) nodeEl.focus({ preventScroll: true });
      const top = stage.getBoundingClientRect().top;
      if (top < 60 || top > innerHeight * 0.6) window.scrollTo({ top: window.scrollY + top - 130, behavior: S.reducedMotion() ? 'auto' : 'smooth' });
    }
    root.addEventListener('click', (ev) => {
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
      results.innerHTML = hits.length ? hits.map((n) => `<button type="button" role="option" class="fm-hit s-${subjOf(n)}" data-pick="${n.id}"><span class="fm-dot"></span>${esc(n.name)}<em>${esc(kicker(n))}</em></button>`).join('') : '<p class="small">Nothing yet by that name.</p>';
      results.hidden = false;
    });
    results.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pick]'); if (!b) return; results.hidden = true; find.value = ''; go(b.dataset.pick); });
    find.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { const b = results.querySelector('[data-pick]'); if (b) b.click(); } if (ev.key === 'Escape') results.hidden = true; });

    const ro = window.ResizeObserver ? new ResizeObserver(() => lines()) : null;
    if (ro) ro.observe(stage);
    const offTheme = S.onTheme(() => lines());
    render();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (stage.isConnected) lines(); });
    return () => { if (ro) ro.disconnect(); offTheme(); document.removeEventListener('keydown', onKey); };
  };
})();
