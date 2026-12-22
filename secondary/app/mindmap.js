/* =========================================================
   Secondary Studio: the mind map builder (one per topic)
   He places the ideas himself, links them, and writes the
   linking words: a link with words is a statement he can be
   asked about. The map saves itself as he works.
   Tap an idea, then another, to link them. Drag to arrange.
   Storage: namespace "mindmap", one entry per topic.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const PHRASES = ['is a kind of', 'is part of', 'is made of', 'causes', 'is needed for', 'is used to find', 'is the opposite of'];
  const MAX = 24;

  /**
   * mindMap(host, { id, subject, title, seed: { root, nodes, links, required, model } })
   * Returns a cleanup function.
   */
  S.mindMap = (host, o) => {
    const seed = o.seed || {};
    const rootText = seed.root || o.title;
    const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();

    function fresh() {
      const nodes = [{ id: 'n0', t: rootText, x: 0.5, y: 0.5, root: true }];
      const starters = [];
      (seed.links || []).forEach(([a, b]) => [a, b].forEach((t) => { if (!same(t, rootText) && !starters.some((s) => same(s, t))) starters.push(t); }));
      // Lay the starters out in rows, so that every link is mostly vertical and its words have room:
      // ideas linked to the root go above and below it, a chain carries on outwards, and a separate
      // group goes into the emptier half. Rows are then spread evenly down the stage.
      const nb = (t) => (seed.links || []).filter(([a, b]) => same(a, t) || same(b, t)).map(([a, b]) => (same(a, t) ? b : a));
      const row = new Map([[rootText.toLowerCase(), 0]]), key = (t) => String(t).trim().toLowerCase();
      const grow = (from, dir) => { nb(from).forEach((t) => { if (row.has(key(t))) return; row.set(key(t), row.get(key(from)) + dir); grow(t, dir); }); };
      nb(rootText).forEach((t, i) => { if (row.has(key(t))) return; const dir = i % 2 ? 1 : -1; row.set(key(t), dir); grow(t, dir); });
      starters.forEach((t) => {
        if (row.has(key(t))) return;
        const rows = [...row.values()], up = rows.filter((r) => r < 0).length, down = rows.filter((r) => r > 0).length;
        const dir = up > down ? 1 : -1, edge = dir > 0 ? Math.max(0, ...rows) : Math.min(0, ...rows);
        row.set(key(t), edge + dir); grow(t, dir);
      });
      const rs = [...row.values()], lo = Math.min(...rs), hi = Math.max(...rs);
      const step = Math.min(0.24, 0.8 / Math.max(1, hi - lo)), top = 0.5 - ((hi + lo) / 2) * step;
      const perRow = {};
      starters.forEach((t) => { const r = row.get(key(t)); (perRow[r] = perRow[r] || []).push(t); });
      starters.forEach((t, i) => {
        const r = row.get(key(t)), same_ = perRow[r], j = same_.indexOf(t);
        nodes.push({ id: 'n' + (i + 1), t, x: 0.5 + (j - (same_.length - 1) / 2) * 0.36, y: top + r * step });
      });
      nodes[0].y = top;
      const idOf = (t) => nodes.find((n) => same(n.t, t)).id;
      return { nodes, links: (seed.links || []).map(([a, b, l]) => ({ a: idOf(a), b: idOf(b), l: l || '' })), seq: nodes.length };
    }
    let st = S.store.get('mindmap', o.id, null);
    if (!st || !Array.isArray(st.nodes) || !st.nodes.length) st = fresh();
    const save = () => { st.at = new Date().toISOString(); S.store.set('mindmap', o.id, st); };   // stamped, so sync can tell the newer map

    host.innerHTML = '';
    const w = el('div', 'mm');
    w.innerHTML = `<p class="lede">Build the map from memory. Place the ideas, link them, and write on each link how the two are related.</p>
      <div class="mm-bank"><div class="lab">Ideas to place</div><div class="mm-chips"></div>
        <form class="mm-add"><input class="field" type="text" maxlength="40" placeholder="Add an idea of your own" aria-label="Add an idea of your own"><button class="btn small" type="submit">Add</button></form></div>
      <div class="mm-stage" role="application" aria-label="Mind map for ${esc(o.title)}"><svg aria-hidden="true"><defs>${['', '-sel'].map((k) => `<marker id="mm-arrow-${o.id}${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="mm-arrow${k ? ' sel' : ''}" d="M0 1L9 5L0 9z"/></marker>`).join('')}</defs><g class="mm-edges"></g></svg></div>
      <div class="mm-hint" aria-live="polite"></div>
      <div class="mm-bar"></div>
      <div class="mm-tools"><button class="btn subj" type="button" data-check>Check my map</button><button class="btn quiet small" type="button" data-reset>Start again</button><a class="btn quiet small" href="#/map/${o.id}">See it on the big map</a></div>
      <div class="mm-out"></div>`;
    host.appendChild(w);
    const stage = w.querySelector('.mm-stage'), svg = stage.querySelector('svg'), edgesG = svg.querySelector('.mm-edges');
    const chips = w.querySelector('.mm-chips'), hint = w.querySelector('.mm-hint'), bar = w.querySelector('.mm-bar'), out = w.querySelector('.mm-out');
    let sel = null; // { kind:'node', id } or { kind:'link', i }
    let drag = null;

    const node = (id) => st.nodes.find((n) => n.id === id);
    const nodeEl = (id) => stage.querySelector(`.mm-node[data-id="${CSS.escape(id)}"]`);
    const bankLeft = () => (seed.nodes || []).filter((t) => !st.nodes.some((n) => same(n.t, t)));

    /** Keep a node wholly inside the stage, whatever its width. */
    function fit(n, e) {
      const W = stage.clientWidth || 1, H = stage.clientHeight || 1;
      const hw = (e.offsetWidth / 2 + 6) / W, hh = (e.offsetHeight / 2 + 6) / H;
      n.x = S.clamp(n.x, Math.min(hw, 0.5), Math.max(1 - hw, 0.5)); n.y = S.clamp(n.y, Math.min(hh, 0.5), Math.max(1 - hh, 0.5));
    }

    function freeSpot() {
      let best = null, bestD = -1;
      for (const r of [0.3, 0.42, 0.2]) for (let k = 0; k < 10; k++) {
        const a = k * 0.628 + r * 5;
        const x = S.clamp(0.5 + r * Math.cos(a) * 0.95, 0.16, 0.84), y = S.clamp(0.5 + r * Math.sin(a), 0.08, 0.92);
        const d = Math.min(...st.nodes.map((n) => Math.hypot((n.x - x) * 1, (n.y - y) * 1.3)));
        if (d > bestD) { bestD = d; best = { x, y }; }
      }
      return best;
    }

    function addNode(t, own) {
      t = String(t).trim().replace(/\s+/g, ' ');
      if (!t) return;
      if (st.nodes.some((n) => same(n.t, t))) { S.toast('That idea is already on the map'); return; }
      if (st.nodes.length >= MAX) { S.toast('The map is full. Remove an idea first.'); return; }
      const p = freeSpot();
      const n = { id: 'n' + (st.seq++), t, x: p.x, y: p.y, own: own || undefined };
      st.nodes.push(n); save();
      sel = { kind: 'node', id: n.id };
      paint();
    }

    function connect(a, b) {
      let i = st.links.findIndex((l) => (l.a === a && l.b === b) || (l.a === b && l.b === a));
      if (i === -1) { st.links.push({ a, b, l: '' }); i = st.links.length - 1; save(); }
      sel = { kind: 'link', i };
      paint();
      const inp = bar.querySelector('input'); if (inp) inp.focus({ preventScroll: true });
      bar.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' });
    }

    function removeNode(id) {
      st.nodes = st.nodes.filter((n) => n.id !== id);
      st.links = st.links.filter((l) => l.a !== id && l.b !== id);
      sel = null; save(); paint();
    }

    /* ----- drawing ----- */
    function drawEdges() {
      const W = stage.clientWidth, H = stage.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      let h = '';
      st.links.forEach((l, i) => {
        const A = node(l.a), B = node(l.b); if (!A || !B) return;
        const ea = nodeEl(A.id), eb = nodeEl(B.id); if (!ea || !eb) return;
        const ax = A.x * W, ay = A.y * H, bx = B.x * W, by = B.y * H;
        const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
        // stop each end at the edge of its node
        const cut = (e) => Math.min((e.offsetWidth / 2 + 4) / (Math.abs(dx) / len || 1e-6), (e.offsetHeight / 2 + 4) / (Math.abs(dy) / len || 1e-6));
        const ca = Math.min(cut(ea), len / 2 - 2), cb = Math.min(cut(eb), len / 2 - 2);
        const x1 = ax + (dx / len) * ca, y1 = ay + (dy / len) * ca, x2 = bx - (dx / len) * cb, y2 = by - (dy / len) * cb;
        const on = sel && sel.kind === 'link' && sel.i === i;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        h += `<g data-link="${i}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="22"/><line class="mm-edge${on ? ' sel' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#mm-arrow-${o.id}${on ? '-sel' : ''})"/>` +
          `<text class="mm-elab${l.l ? '' : ' empty'}" x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="central">${l.l ? esc(l.l) : 'add words'}</text></g>`;
      });
      edgesG.innerHTML = h;
    }

    function paintBar() {
      bar.innerHTML = '';
      if (!sel) { hint.textContent = st.nodes.length < 2 ? 'Tap an idea above to place it on the map.' : 'Tap an idea, then tap another to link them. Drag to arrange.'; return; }
      if (sel.kind === 'node') {
        const n = node(sel.id);
        hint.textContent = `Tap another idea to link it to “${n.t}”.`;
        if (!n.root) { const b = el('button', 'btn small quiet', 'Remove from the map'); b.type = 'button'; b.addEventListener('click', () => removeNode(n.id)); bar.appendChild(b); }
        return;
      }
      const l = st.links[sel.i]; const A = node(l.a), B = node(l.b);
      hint.textContent = 'Write how the first idea is related to the second.';
      const f = el('form', 'mm-link', `<div class="mm-prop"><b>${esc(A.t)}</b><input class="field" type="text" maxlength="40" value="${esc(l.l)}" placeholder="linking words" aria-label="Linking words from ${esc(A.t)} to ${esc(B.t)}"><b>${esc(B.t)}</b></div>
        <div class="mm-phr">${PHRASES.map((p) => `<button type="button" data-p="${p}">${p}</button>`).join('')}</div>
        <div class="row"><button class="btn small subj" type="submit">Done</button><button class="btn small quiet" type="button" data-flip>Swap direction</button><button class="btn small quiet" type="button" data-del>Remove link</button></div>`);
      bar.appendChild(f);
      const inp = f.querySelector('input');
      inp.addEventListener('input', () => { l.l = inp.value.trim(); save(); drawEdges(); });
      f.querySelector('.mm-phr').addEventListener('click', (ev) => { const b = ev.target.closest('[data-p]'); if (!b) return; inp.value = b.dataset.p; l.l = b.dataset.p; save(); drawEdges(); });
      f.addEventListener('submit', (ev) => { ev.preventDefault(); sel = null; paint(); });
      f.querySelector('[data-flip]').addEventListener('click', () => { [l.a, l.b] = [l.b, l.a]; save(); paint(); });
      f.querySelector('[data-del]').addEventListener('click', () => { st.links.splice(sel.i, 1); sel = null; save(); paint(); });
    }

    function paint() {
      const left = bankLeft();
      chips.innerHTML = left.length ? left.map((t) => `<button type="button" class="mm-chip" data-t="${esc(t)}">${esc(t)}</button>`).join('') : '<span class="small">Every idea is on the map.</span>';
      // keep the same elements between paints, so a tap in progress still lands on its node
      stage.querySelectorAll('.mm-node').forEach((e) => { if (!node(e.dataset.id)) e.remove(); });
      st.nodes.forEach((n) => {
        let b = nodeEl(n.id);
        if (!b) { b = el('button', 'mm-node', esc(n.t)); b.type = 'button'; b.dataset.id = n.id; stage.appendChild(b); }
        if (b.textContent !== n.t) b.textContent = n.t;
        b.className = `mm-node${n.root ? ' root' : ''}${sel && sel.kind === 'node' && sel.id === n.id ? ' sel' : ''}`;
        fit(n, b);
        b.style.left = (n.x * 100) + '%'; b.style.top = (n.y * 100) + '%';
      });
      drawEdges(); paintBar();
    }

    /* ----- input ----- */
    chips.addEventListener('click', (ev) => { const c = ev.target.closest('.mm-chip'); if (c) addNode(c.dataset.t); });
    w.querySelector('.mm-add').addEventListener('submit', (ev) => { ev.preventDefault(); const inp = ev.currentTarget.querySelector('input'); addNode(inp.value, true); inp.value = ''; });

    function tap(id) {
      if (sel && sel.kind === 'node' && sel.id !== id) return connect(sel.id, id);
      sel = sel && sel.kind === 'node' && sel.id === id ? null : { kind: 'node', id };
      paint();
      const e = nodeEl(id); if (e) e.focus({ preventScroll: true });
    }
    stage.addEventListener('pointerdown', (ev) => {
      const e = ev.target.closest('.mm-node'); if (!e) return;
      const n = node(e.dataset.id);
      drag = { id: n.id, e, sx: ev.clientX, sy: ev.clientY, ox: n.x, oy: n.y, moved: false, pid: ev.pointerId };
      try { e.setPointerCapture(ev.pointerId); } catch (_) {}
    });
    stage.addEventListener('pointermove', (ev) => {
      if (!drag || ev.pointerId !== drag.pid) return;
      const dx = ev.clientX - drag.sx, dy = ev.clientY - drag.sy;
      if (!drag.moved && Math.hypot(dx, dy) < 7) return;
      drag.moved = true; drag.e.classList.add('dragging');
      const n = node(drag.id), W = stage.clientWidth, H = stage.clientHeight;
      n.x = drag.ox + dx / W; n.y = drag.oy + dy / H; fit(n, drag.e);
      drag.e.style.left = (n.x * 100) + '%'; drag.e.style.top = (n.y * 100) + '%';
      drawEdges();
    });
    const endDrag = (ev) => {
      if (!drag || ev.pointerId !== drag.pid) return;
      const d = drag; drag = null; d.e.classList.remove('dragging');
      if (d.moved) { save(); return; }
      if (ev.type === 'pointerup') tap(d.id);
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('click', (ev) => {
      const e = ev.target.closest('.mm-node');
      if (e) { if (ev.detail === 0) tap(e.dataset.id); return; } // keyboard activation only; pointer taps are handled above
      const g = ev.target.closest('[data-link]');
      if (g) { sel = { kind: 'link', i: +g.dataset.link }; paint(); const inp = bar.querySelector('input'); if (inp) inp.focus({ preventScroll: true }); return; }
      if (sel) { sel = null; paint(); }
    });
    stage.addEventListener('keydown', (ev) => {
      const e = ev.target.closest('.mm-node'); if (!e) return;
      const n = node(e.dataset.id); const step = ev.shiftKey ? 0.08 : 0.03;
      const mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[ev.key];
      if (mv) { ev.preventDefault(); n.x += mv[0]; n.y += mv[1]; fit(n, e); e.style.left = (n.x * 100) + '%'; e.style.top = (n.y * 100) + '%'; drawEdges(); save(); }
      if ((ev.key === 'Delete' || ev.key === 'Backspace') && !n.root) { ev.preventDefault(); removeNode(n.id); }
    });

    w.querySelector('[data-reset]').addEventListener('click', () => {
      if (st.nodes.length > 2 && !window.confirm('Clear this map and start again?')) return;
      st = fresh(); sel = null; save(); out.innerHTML = ''; paint();
    });

    /* ----- check ----- */
    w.querySelector('[data-check]').addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      const req = seed.required || [];
      const placed = (t) => st.nodes.some((n) => same(n.t, t));
      const missing = req.filter((t) => !placed(t));
      const bare = st.links.filter((l) => !l.l.trim()).length;
      const alone = st.nodes.filter((n) => !st.links.some((l) => l.a === n.id || l.b === n.id));
      const joined = (a, b) => st.links.some((l) => { const A = node(l.a), B = node(l.b); return A && B && ((same(A.t, a) && same(B.t, b)) || (same(A.t, b) && same(B.t, a))); });
      const model = seed.model || [];
      const open = model.filter(([a, b]) => !joined(a, b));
      const ask = open.find(([a, b]) => placed(a) && placed(b)) || null;
      const lines = [];
      if (req.length) lines.push(missing.length ? `${req.length - missing.length} of ${req.length} key ideas are on the map. Still to place: ${missing.join(', ')}.` : `All ${req.length} key ideas are on the map.`);
      lines.push(st.links.length ? `${st.links.length} ${st.links.length === 1 ? 'link' : 'links'}${bare ? `, ${bare} without linking words. A link with no words says two ideas are related, but not how.` : ', each with linking words.'}` : 'No links yet. The links are where the understanding shows.');
      if (alone.length && st.nodes.length > 1) lines.push(`Not linked to anything: ${alone.map((n) => n.t).join(', ')}.`);
      if (model.length) lines.push(`${model.length - open.length} of the ${model.length} links in a strong map are here.`);
      const q = ask ? `“${ask[0]}” and “${ask[1]}” are both on your map, with no link between them. How are they related?` : missing.length ? `Where does “${missing[0]}” belong, and what would you link it to?` : bare ? 'Pick one link with no words and write how the two ideas are related.' : open.length ? `What would you add to the map to bring in “${open[0][1]}”?` : 'Choose your weakest link and make its words more exact.';
      out.innerHTML = `<div class="ref"><span>Your map, as it stands</span><ul class="points">${lines.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="mm-coach"></div>`;
      const slot = out.querySelector('.mm-coach');
      const props = st.links.map((l) => `${node(l.a).t} [${l.l.trim() || 'no linking words'}] ${node(l.b).t}`);
      btn.disabled = true;
      let live = '';
      if (props.length && S.probe) {
        try {
          live = await S.probe(slot, {
            system: S.VOICE + `\n\nThe student has built a concept map for the topic "${o.title}" (Lower Secondary). Each link is a statement: first idea [linking words] second idea. In one sentence, name the link that is most exact. Then ask one question about the link that is wrong, vague or missing and matters most. Do not list everything, and do not supply the linking words yourself.`,
            prompt: `Links on the map:\n${props.join('\n')}\n\nIdeas placed but not linked: ${alone.map((n) => n.t).join(', ') || 'none'}\nKey ideas not yet placed: ${missing.join(', ') || 'none'}\nLinks a strong map would have: ${model.map(([a, b, l]) => `${a} [${l || ''}] ${b}`).join('; ') || 'not given'}`,
            fallback: () => '', label: 'Coach',
          });
        } catch (_) { live = ''; }
      }
      if (!live) { slot.innerHTML = ''; const c = S.coachBlock(slot, 'Question'); c.who.textContent = ''; c.say(q); }
      btn.disabled = false;
      out.scrollIntoView({ block: 'nearest', behavior: S.reducedMotion() ? 'auto' : 'smooth' });
    });

    const ro = window.ResizeObserver ? new ResizeObserver(() => drawEdges()) : null;
    if (ro) ro.observe(stage);
    paint();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (stage.isConnected) drawEdges(); });
    return () => { if (ro) ro.disconnect(); };
  };
})();
