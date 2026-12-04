/* =========================================================
   Secondary Studio: interactives for cells (Lower Sec Biology)
   cell       a typical plant or animal cell: tap a part to read
              its name and function, or tap parts as a marked task
   celllabel  put the labels on the diagram, marked part by part
   scope      a microscope view: raise the magnification and the
              cells, then their parts, come into view
   levels     sort example cards onto the ladder cell, tissue,
              organ, system, organism
   cellfail   switch one part of a cell off and read which job
              stops (division of labour inside one cell)
   Parts are exactly the six in the MOE Lower Secondary Science
   syllabus (2021), section 6: cell wall, cell membrane, cytoplasm,
   nucleus, vacuole, chloroplast. Each follows AUTHORING.md.
   Copy rule: no hyphens or dashes in any visible text.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  S.css('cells', `
.cl{display:grid;gap:12px;justify-items:center;width:100%}
.cl-svg{width:100%;height:auto;max-width:330px;overflow:visible}
.cl-svg.wide{max-width:460px}
.cl-cyto{fill:color-mix(in srgb,var(--subj) 17%,var(--paper))}
.cl-wall{fill:none;stroke:color-mix(in srgb,var(--subj) 72%,var(--ink2));stroke-width:9}
.cl-mem{fill:none;stroke:var(--ink);stroke-width:2.2}
.cl-vac{fill:color-mix(in srgb,var(--bg2) 55%,var(--paper));stroke:var(--ink3);stroke-width:1.3}
.cl-nuc{fill:color-mix(in srgb,var(--shu) 32%,var(--paper));stroke:color-mix(in srgb,var(--shu) 72%,var(--ink));stroke-width:1.7}
.cl-dna{fill:none;stroke:color-mix(in srgb,var(--shu) 72%,var(--ink));stroke-width:1.3;stroke-linecap:round}
.cl-chl{fill:var(--subj);stroke:color-mix(in srgb,var(--subj) 62%,var(--ink));stroke-width:1.2}
.cl-chl-in{fill:none;stroke:var(--on);stroke-width:1;opacity:.55;stroke-linecap:round}
.cl-part{transition:opacity .18s}
.cl-svg.has-sel .cl-part:not(.sel):not(.right):not(.wrong){opacity:.34}
.cl-part.sel .cl-mem,.cl-part.sel .cl-vac,.cl-part.sel .cl-nuc,.cl-part.sel .cl-chl{stroke:var(--ink);stroke-width:3}
.cl-part.sel .cl-wall{stroke:var(--subj)}
.cl-part.sel .cl-cyto{fill:color-mix(in srgb,var(--subj) 42%,var(--paper))}
.cl-part.right .cl-mem,.cl-part.right .cl-vac,.cl-part.right .cl-nuc,.cl-part.right .cl-chl,.cl-part.right .cl-wall{stroke:var(--ok)}
.cl-part.right .cl-mem,.cl-part.right .cl-vac,.cl-part.right .cl-nuc,.cl-part.right .cl-chl{stroke-width:3.4}
.cl-part.right .cl-cyto{fill:color-mix(in srgb,var(--ok) 38%,var(--paper))}
.cl-part.wrong .cl-mem,.cl-part.wrong .cl-vac,.cl-part.wrong .cl-nuc,.cl-part.wrong .cl-chl,.cl-part.wrong .cl-wall{stroke:var(--shu);stroke-dasharray:5 3}
.cl-part.wrong .cl-mem,.cl-part.wrong .cl-vac,.cl-part.wrong .cl-nuc,.cl-part.wrong .cl-chl{stroke-width:3}
.cl-part.wrong .cl-cyto{fill:color-mix(in srgb,var(--shu) 22%,var(--paper))}
.cl-part.off .cl-mem,.cl-part.off .cl-vac,.cl-part.off .cl-nuc,.cl-part.off .cl-chl,.cl-part.off .cl-wall{stroke:var(--shu);stroke-dasharray:3 4}
.cl-part.off .cl-vac,.cl-part.off .cl-nuc,.cl-part.off .cl-chl,.cl-part.off .cl-cyto{fill:var(--paper)}
.cl-part.off .cl-dna,.cl-part.off .cl-chl-in{opacity:0}
.cl-hit{fill:transparent;stroke:transparent;cursor:pointer;outline-offset:2px}
.cl-svg.fixed .cl-hit{display:none}
.cl-lead{stroke:var(--ink2);stroke-width:1}
.cl-dot{fill:var(--ink)}
.cl-lab{font:500 12.5px var(--text);fill:var(--ink)}
.cl-mk{cursor:pointer}
.cl-mk-c{fill:var(--paper);stroke:var(--line2);stroke-width:1.5}
.cl-mk text{font:600 13px var(--mono);fill:var(--ink);text-anchor:middle;dominant-baseline:central;pointer-events:none}
.cl-mk.cur .cl-mk-c{stroke:var(--subj);stroke-width:2.6;fill:var(--soft)}
.cl-mk.filled .cl-mk-c{fill:var(--subj);stroke:var(--subj)}
.cl-mk.filled text{fill:var(--on)}
.cl-mk.right .cl-mk-c{fill:var(--ok);stroke:var(--ok)}
.cl-mk.wrong .cl-mk-c{fill:var(--paper);stroke:var(--shu);stroke-width:2.6}
.cl-mk.wrong text{fill:var(--ink)}
.cl-read{width:100%;min-height:74px;text-align:center;display:grid;gap:2px;align-content:start}
.cl-read b{font:600 19px/1.25 var(--display)}
.cl-read span{font-size:15.5px;line-height:1.45;color:var(--ink2)}
.cl-read i{font-style:normal;font-size:13.5px;color:var(--ink3)}
.cl-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}
.cl-row{appearance:none;display:flex;align-items:center;gap:8px;min-height:46px;padding:4px 10px 4px 6px;border:1.5px dashed var(--line2);border-radius:8px;background:var(--paper);font:600 15px/1.2 var(--text);color:var(--ink);cursor:pointer;text-align:left}
.cl-row em{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 13px var(--mono);font-style:normal;border:1.5px solid var(--line2)}
.cl-row span{color:var(--ink3);font-weight:500}
.cl-row.cur{border-style:solid;border-color:var(--subj);box-shadow:0 0 0 3px var(--soft)}
.cl-row.filled{border-style:solid;border-color:var(--subj);background:var(--soft)}
.cl-row.filled span{color:var(--ink);font-weight:600}
.cl-row.filled em{background:var(--subj);border-color:var(--subj);color:var(--on)}
.cl-row.right{border-style:solid;border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.cl-row.right em{background:var(--ok);border-color:var(--ok);color:var(--on)}
.cl-row.wrong{border-style:solid;border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.cl-bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%}
.cl-chip{appearance:none;font:600 15.5px var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-radius:8px;min-height:44px;padding:0 13px;cursor:pointer}
.cl-chip.used{opacity:.3;pointer-events:none}
/*MORE-CSS*/
`);

  /* ---------- the six parts, in the words of the syllabus ---------- */
  const PARTS = {
    wall: { name: 'cell wall', fn: () => 'Supports the cell and gives it a regular shape.', where: 'Plant cells only.',
      look: () => 'It is the thick outer layer.' },
    membrane: { name: 'cell membrane', fn: () => 'Controls which substances enter and leave the cell.', where: 'Plant cells and animal cells.',
      look: (k) => (k === 'plant' ? 'It is the thin layer just inside the cell wall.' : 'It is the thin outer boundary of the cell.') },
    cytoplasm: { name: 'cytoplasm', fn: () => 'Where most of the chemical reactions of the cell take place.', where: 'Plant cells and animal cells.',
      look: () => 'It is the material that fills the cell, around the other parts.' },
    nucleus: { name: 'nucleus', fn: () => 'Controls the activities of the cell. Contains the genetic material, DNA, which can be passed down to the next generation.', where: 'Plant cells and animal cells.',
      look: () => 'It is the round, dense body.' },
    vacuole: { name: 'vacuole', fn: (k) => (k === 'plant' ? 'Stores water and dissolved substances as cell sap. A plant cell has one large central vacuole.' : 'Stores water and other substances. An animal cell may have small vacuoles.'), where: 'Large and central in plant cells. Small, if present, in animal cells.',
      look: (k) => (k === 'plant' ? 'It is the large space in the middle of the cell.' : 'It is one of the small, clear spaces.') },
    chloroplast: { name: 'chloroplast', fn: () => 'Contains chlorophyll, which traps light for photosynthesis.', where: 'Plant cells only, and only in the parts of a plant that receive light.',
      look: () => 'It is one of the small green bodies.' },
  };
  S.cellParts = PARTS;

  /* ---------- geometry. Each cell is drawn in its own box, then placed. ---------- */
  const VAC = 'M54 36H138Q154 36 154 52V62C154 78 122 80 122 105C122 130 154 132 154 148V158Q154 174 138 174H54Q36 174 36 158V52Q36 36 54 36Z';
  const BLOB = 'M96 8C132 4 172 24 180 62C188 98 176 142 142 162C110 180 62 178 34 154C8 132 2 92 14 58C26 26 60 10 96 8Z';
  const CHL = [[24, 62, 1], [24, 108, 1], [24, 152, 1], [66, 24, 0], [112, 24, 0], [60, 186, 0], [104, 186, 0], [146, 186, 0]];
  const AVAC = [[52, 66, 8], [142, 124, 6.5], [64, 130, 7]];
  const part = (id, inner) => `<g class="cl-part" data-p="${id}">${inner}</g>`;
  const dna = (x, y) => `<path class="cl-dna" d="M${x - 8} ${y - 4}q4 -5 8 0t8 0M${x - 7} ${y + 6}q4 -4 7 0t7 -1"/>`;
  const GEO = {
    plant: {
      w: 190, h: 210, ids: ['wall', 'membrane', 'cytoplasm', 'nucleus', 'vacuole', 'chloroplast'],
      shapes: () => part('cytoplasm', '<rect class="cl-cyto" x="11" y="11" width="168" height="188" rx="10"/>')
        + part('wall', '<rect class="cl-wall" x="4.5" y="4.5" width="181" height="201" rx="15"/>')
        + part('membrane', '<rect class="cl-mem" x="11" y="11" width="168" height="188" rx="10"/>')
        + part('vacuole', `<path class="cl-vac" d="${VAC}"/>`)
        + part('chloroplast', CHL.map(([x, y, v]) => `<ellipse class="cl-chl" cx="${x}" cy="${y}" rx="${v ? 5.6 : 9.6}" ry="${v ? 9.6 : 5.6}"/><path class="cl-chl-in" d="${v ? `M${x} ${y - 5.5}v11` : `M${x - 5.5} ${y}h11`}"/>`).join(''))
        + part('nucleus', `<circle class="cl-nuc" cx="150" cy="105" r="17"/>${dna(150, 104)}`),
      hits: (a) => `<rect class="cl-hit" ${a('wall')} x="-2" y="-2" width="194" height="214" rx="20" fill="none" stroke-width="24" pointer-events="stroke"/>`
        + `<rect class="cl-hit" ${a('cytoplasm')} x="11" y="11" width="168" height="188" rx="10" pointer-events="fill"/>`
        + `<rect class="cl-hit" ${a('membrane')} x="15.5" y="15.5" width="159" height="179" rx="8" fill="none" stroke-width="12" pointer-events="stroke"/>`
        + `<path class="cl-hit" ${a('vacuole')} d="${VAC}" pointer-events="fill"/>`
        + `<circle class="cl-hit" ${a('nucleus')} cx="150" cy="105" r="20" pointer-events="fill"/>`
        + CHL.map(([x, y, v], k) => `<ellipse class="cl-hit" ${k ? 'data-p="chloroplast"' : a('chloroplast')} cx="${x}" cy="${y}" rx="${v ? 9 : 13}" ry="${v ? 13 : 9}" pointer-events="fill"/>`).join(''),
      tags: [['wall', 'L', 4.5, 34], ['membrane', 'L', 11, 85], ['chloroplast', 'L', 24, 152], ['vacuole', 'R', 118, 58], ['nucleus', 'R', 161, 99], ['cytoplasm', 'R', 166, 158]],
    },
    animal: {
      w: 190, h: 180, ids: ['membrane', 'cytoplasm', 'nucleus', 'vacuole'],
      shapes: () => part('cytoplasm', `<path class="cl-cyto" d="${BLOB}"/>`)
        + part('membrane', `<path class="cl-mem" d="${BLOB}"/>`)
        + part('vacuole', AVAC.map(([x, y, r]) => `<circle class="cl-vac" cx="${x}" cy="${y}" r="${r}"/>`).join(''))
        + part('nucleus', `<circle class="cl-nuc" cx="100" cy="88" r="21"/>${dna(100, 87)}`),
      hits: (a) => `<path class="cl-hit" ${a('cytoplasm')} d="${BLOB}" pointer-events="fill"/>`
        + `<path class="cl-hit" ${a('membrane')} d="${BLOB}" fill="none" stroke-width="26" pointer-events="stroke"/>`
        + AVAC.map(([x, y, r], k) => `<circle class="cl-hit" ${k ? 'data-p="vacuole"' : a('vacuole')} cx="${x}" cy="${y}" r="${r + 7}" pointer-events="fill"/>`).join('')
        + `<circle class="cl-hit" ${a('nucleus')} cx="100" cy="88" r="23" pointer-events="fill"/>`,
      tags: [['membrane', 'L', 14, 58], ['cytoplasm', 'L', 36, 104], ['nucleus', 'R', 118, 78], ['vacuole', 'R', 146, 125]],
    },
  };
  S.cellGeo = GEO;
  const LETTERS = 'ABCDEF';

  /**
   * The drawing. mode: 'tap' (large, parts can be tapped), 'labels' (named leader lines),
   * 'letters' (lettered leader lines). names:false keeps part names out of the markup.
   */
  function cellSVG(kind, mode, o) {
    const g = GEO[kind]; o = o || {};
    const acc = (id) => `data-p="${id}" tabindex="0" role="button" aria-label="${o.names === false ? 'A part of the cell' : cap(PARTS[id].name)}"`;
    const title = `A typical ${kind} cell`;
    if (mode === 'tap') {
      return `<svg class="cl-svg${o.fixed ? ' fixed' : ''}" viewBox="-14 -14 ${g.w + 28} ${g.h + 28}" role="${o.fixed ? 'img' : 'group'}" aria-label="${title}">${g.shapes()}${o.fixed ? '' : g.hits(acc)}</svg>`;
    }
    const named = mode === 'labels';
    const s = named ? 0.78 : 1, W = named ? 340 : 300, tx = (W - g.w * s) / 2, ty = named ? 14 : 12, H = g.h * s + ty * 2;
    const only = o.only || g.ids;
    const n = { L: 0, R: 0 }; const tot = { L: g.tags.filter((t) => t[1] === 'L').length, R: g.tags.filter((t) => t[1] === 'R').length };
    let lead = '', labs = '';
    g.tags.forEach(([id, side, x, y], k) => {
      const px = tx + x * s, py = ty + y * s;
      const row = n[side]++; const ly = named ? py + (row - (tot[side] - 1) / 2) * 5 : py + 4;
      if (named) {
        if (!only.includes(id)) return;
        const lx = side === 'L' ? tx - 12 : tx + g.w * s + 12;
        lead += `<line class="cl-lead" x1="${lx}" y1="${ly}" x2="${px}" y2="${py}"/><circle class="cl-dot" cx="${px}" cy="${py}" r="2.3"/>`;
        labs += `<text class="cl-lab" x="${side === 'L' ? lx - 5 : lx + 5}" y="${ly + 4.3}" text-anchor="${side === 'L' ? 'end' : 'start'}">${PARTS[id].name}</text>`;
      } else {
        const lx = side === 'L' ? 24 : W - 24;
        lead += `<line class="cl-lead" x1="${side === 'L' ? lx + 13 : lx - 13}" y1="${ly}" x2="${px}" y2="${py}"/><circle class="cl-dot" cx="${px}" cy="${py}" r="2.6"/>`;
        labs += `<g class="cl-mk" data-k="${k}" transform="translate(${lx} ${ly})"${o.fixed ? '' : ` tabindex="0" role="button" aria-label="Label ${LETTERS[k]}"`}><circle r="21" fill="transparent"/><circle class="cl-mk-c" r="13"/><text>${LETTERS[k]}</text></g>`;
      }
    });
    return `<svg class="cl-svg wide fixed" viewBox="0 0 ${W} ${H}" role="${named ? 'img' : 'group'}" aria-label="${title}${named ? ', with its parts labelled' : ', with lettered lines to its parts'}"><g transform="translate(${tx} ${ty}) scale(${s})">${g.shapes()}</g>${lead}${labs}</svg>`;
  }
  S.cellSVG = cellSVG;
  const mark = (svg, cls, ids) => svg.querySelectorAll('.cl-part').forEach((p) => p.classList.toggle(cls, ids.includes(p.dataset.p)));
  const hasSel = (svg) => svg.classList.toggle('has-sel', !!svg.querySelector('.cl-part.sel,.cl-part.right,.cl-part.wrong'));
  const list = (names) => (names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]);

  /* ---------- cell: explore a typical cell, or tap parts as a task ---------- */
  S.widget('cell', (host, cfg, ctx) => {
    let kind = cfg.kind || 'plant';
    const fixed = !!cfg.static;
    const task = !ctx.figure && !ctx.free && !fixed ? cfg.task || null : null;
    const labels = cfg.labels != null ? cfg.labels : fixed;
    const toggle = !fixed && (cfg.toggle != null ? cfg.toggle : !!ctx.free);
    const multi = !!(task && task.parts);
    const want = task ? (task.parts || [task.part]) : [];
    const optional = (task && task.optional) || [];
    const named = !(task && task.names === false);
    let sel = [], verdict = null;
    const w = el('div', 'cl');
    w.innerHTML = `${toggle ? '<div class="seg" role="group" aria-label="Which cell"><button type="button" data-kind="plant">Plant cell</button><button type="button" data-kind="animal">Animal cell</button></div>' : ''}<div class="cl-stage" style="width:100%;display:grid;justify-items:center"></div>${fixed ? '' : '<div class="cl-read" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const stage = w.querySelector('.cl-stage'), read = w.querySelector('.cl-read');
    let svg;
    function build() {
      stage.innerHTML = labels ? cellSVG(kind, 'labels', { only: cfg.only }) : cellSVG(kind, 'tap', { fixed, names: named });
      svg = stage.querySelector('svg');
      w.querySelectorAll('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
      paint();
    }
    function paint() {
      const shown = fixed ? (cfg.mark || []) : sel;
      mark(svg, 'sel', verdict ? [] : shown);
      mark(svg, 'right', verdict ? verdict.right : []);
      mark(svg, 'wrong', verdict ? verdict.wrong : []);
      hasSel(svg);
      if (!read) return;
      if (task) {
        read.innerHTML = !sel.length ? `<span>${multi ? 'Tap a part to choose it. Tap it again to let it go.' : 'Tap a part of the cell to choose it.'}</span>`
          : `<span>${named ? `You chose the ${list(sel.map((p) => PARTS[p].name))}.` : `${sel.length === 1 ? 'One part' : sel.length + ' parts'} chosen.`}</span>`;
        return;
      }
      const p = sel[0];
      read.innerHTML = p ? `<b>${cap(PARTS[p].name)}</b><span>${PARTS[p].fn(kind)}</span><i>${PARTS[p].where}</i>` : `<span>Tap a part of the ${kind} cell to read its name and its function.</span>`;
    }
    function choose(p) {
      if (!p || fixed) return;
      verdict = null;
      if (multi) sel = sel.includes(p) ? sel.filter((x) => x !== p) : sel.concat(p);
      else sel = [p];
      paint(); ctx.changed();
    }
    stage.addEventListener('click', (ev) => { const h = ev.target.closest('.cl-hit'); if (h) choose(h.dataset.p); });
    stage.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const h = ev.target.closest('.cl-hit'); if (h) { ev.preventDefault(); choose(h.dataset.p); } });
    w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-kind]'); if (!b || b.dataset.kind === kind) return; kind = b.dataset.kind; sel = []; verdict = null; build(); ctx.changed(); });
    build();
    return {
      ready: () => !task || sel.length > 0,
      check() {
        if (!task) return { ok: true };
        const extra = sel.filter((p) => !want.includes(p) && !optional.includes(p)), missing = want.filter((p) => !sel.includes(p));
        const ok = !extra.length && !missing.length;
        verdict = { right: ok ? sel.slice() : sel.filter((p) => want.includes(p)), wrong: extra };
        paint();
        let msg = '';
        if (!ok && extra.length) {
          const p = extra[0];
          msg = task.rule === 'plantOnly' ? `An animal cell has ${p === 'cytoplasm' ? '' : 'a '}${PARTS[p].name} too, so that one does not belong.${missing.length ? ' There is also more to find.' : ''}`
            : `${named ? `That is the ${PARTS[p].name}. ` : ''}${task.miss || `Its job: ${PARTS[p].fn(kind).split('. ')[0].replace(/\.$/, '')}. Which part does the job in the question?`}`;
        } else if (!ok) msg = `Right so far, with ${missing.length} more to find.`;
        return { ok, msg };
      },
      retry() { if (verdict) sel = sel.filter((p) => !verdict.wrong.includes(p)); verdict = null; paint(); },
      reveal() { sel = want.slice(); verdict = { right: want.slice(), wrong: [] }; paint(); },
    };
  });

  /* ---------- celllabel: put the labels on the diagram ---------- */
  S.widget('celllabel', (host, cfg, ctx) => {
    const kind = cfg.kind || 'plant';
    const g = GEO[kind];
    const w = el('div', 'cl'); host.appendChild(w);
    if (ctx.figure || cfg.static) { w.innerHTML = cellSVG(kind, 'labels'); return { ready: () => true, check: () => ({ ok: true }), retry() {}, reveal() {} }; }
    const tags = g.tags.map((t) => t[0]);
    const extra = cfg.extra || (kind === 'animal' ? ['wall', 'chloroplast'] : []);
    const bank = S.shuffled(tags.concat(extra), kind + 'labels').map(([v]) => v);
    const slots = tags.map(() => null); let cur = 0, marks = null;
    w.innerHTML = `${cellSVG(kind, 'letters')}<div class="cl-rows"></div><div class="cl-bank"></div><div class="nw-note" aria-live="polite"></div>`;
    const svg = w.querySelector('svg'), rows = w.querySelector('.cl-rows'), bk = w.querySelector('.cl-bank'), note = w.querySelector('.nw-note');
    function paint(msg) {
      rows.innerHTML = tags.map((_, k) => `<button type="button" class="cl-row${slots[k] ? ' filled' : ''}${k === cur && !slots[k] ? ' cur' : ''}${marks ? (marks[k] ? ' right' : slots[k] ? ' wrong' : '') : ''}" data-k="${k}" aria-label="Label ${LETTERS[k]}: ${slots[k] ? PARTS[slots[k]].name + '. Tap to clear' : 'empty'}"><em>${LETTERS[k]}</em><span>${slots[k] ? PARTS[slots[k]].name : 'tap a label'}</span></button>`).join('');
      bk.innerHTML = bank.map((p) => `<button type="button" class="cl-chip${slots.includes(p) ? ' used' : ''}" data-p="${p}">${PARTS[p].name}</button>`).join('');
      svg.querySelectorAll('.cl-mk').forEach((m) => { const k = +m.dataset.k; m.classList.toggle('cur', k === cur && !marks); m.classList.toggle('filled', !!slots[k]); m.classList.toggle('right', !!(marks && marks[k])); m.classList.toggle('wrong', !!(marks && !marks[k] && slots[k])); });
      mark(svg, 'sel', cur < tags.length && !marks ? [tags[cur]] : []); hasSel(svg);
      const left = slots.filter((v) => !v).length;
      note.textContent = msg || (left ? `Line ${LETTERS[Math.min(cur, tags.length - 1)]} is lit. Tap the label that belongs there.` : 'Every line has a label. Tap a line to change it.');
    }
    const nextEmpty = () => { const k = slots.findIndex((v) => !v); cur = k === -1 ? tags.length : k; };
    const pickSlot = (k) => { marks = null; slots[k] = null; cur = k; paint(); ctx.changed(); };
    bk.addEventListener('click', (ev) => { const c = ev.target.closest('.cl-chip'); if (!c || cur >= tags.length) return; marks = null; slots[cur] = c.dataset.p; nextEmpty(); paint(); ctx.changed(); });
    rows.addEventListener('click', (ev) => { const r = ev.target.closest('.cl-row'); if (r) pickSlot(+r.dataset.k); });
    svg.addEventListener('click', (ev) => { const m = ev.target.closest('.cl-mk'); if (m) pickSlot(+m.dataset.k); });
    svg.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const m = ev.target.closest('.cl-mk'); if (m) { ev.preventDefault(); pickSlot(+m.dataset.k); } });
    paint();
    return {
      ready: () => slots.every(Boolean),
      check() {
        marks = slots.map((v, k) => v === tags[k]);
        const bad = marks.map((m, k) => (m ? -1 : k)).filter((k) => k >= 0);
        const ok = !bad.length;
        let msg = '';
        if (!ok) { const k = bad[0]; msg = `${bad.length === 1 ? 'One label is' : bad.length + ' labels are'} in the wrong place. Look where line ${LETTERS[k]} ends. ${PARTS[tags[k]].look(kind)}`; }
        cur = tags.length; paint(ok ? 'Every label is in place.' : ' ');
        return { ok, msg };
      },
      retry() { if (marks) marks.forEach((m, k) => { if (!m) slots[k] = null; }); marks = null; nextEmpty(); paint(); },
      reveal() { tags.forEach((t, k) => { slots[k] = t; }); marks = tags.map(() => true); cur = tags.length; paint('Every label is in place.'); },
    };
  });

  /*MORE-WIDGETS*/
})();
