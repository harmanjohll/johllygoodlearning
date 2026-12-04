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
.cl-wall{fill:none;stroke:color-mix(in srgb,var(--ink3) 74%,var(--subj));stroke-width:9}
.cl-mem{fill:none;stroke:var(--ink);stroke-width:2.2}
.cl-vac{fill:color-mix(in srgb,var(--bg2) 55%,var(--paper));stroke:var(--ink3);stroke-width:1.3}
.cl-nuc{fill:color-mix(in srgb,var(--shu) 32%,var(--paper));stroke:color-mix(in srgb,var(--shu) 72%,var(--ink));stroke-width:1.7}
.cl-dna{fill:none;stroke:color-mix(in srgb,var(--shu) 72%,var(--ink));stroke-width:1.3;stroke-linecap:round}
.cl-chl{fill:var(--subj);stroke:color-mix(in srgb,var(--subj) 62%,var(--ink));stroke-width:1.2}
.cl-chl-in{fill:none;stroke:var(--on);stroke-width:1;opacity:.55;stroke-linecap:round}
.cl-part{transition:opacity .18s}
.cl-svg.has-sel .cl-part:not(.sel):not(.right):not(.wrong){opacity:.34}
.cl-part.sel .cl-mem,.cl-part.sel .cl-vac,.cl-part.sel .cl-nuc,.cl-part.sel .cl-chl{stroke:var(--ink);stroke-width:3}
.cl-part.sel .cl-wall{stroke:var(--ink)}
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
.cl-dot{fill:var(--ink);stroke:var(--paper);stroke-width:1}
.cl-lab{font:500 12px var(--text);fill:var(--ink)}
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
.cl-scope{width:100%;max-width:290px;height:auto}
.cl-sc-name{font:600 14.5px var(--text);color:var(--subj)}
.cl-field{fill:color-mix(in srgb,var(--bg) 35%,var(--paper))}
.cl-rim{fill:none;stroke:var(--ink);stroke-width:5}
.cl-sc-cell{fill:color-mix(in srgb,var(--subj) 9%,var(--paper));stroke:var(--ink3)}
.cl-sc-leaf{fill:color-mix(in srgb,var(--subj) 34%,var(--paper));stroke:color-mix(in srgb,var(--subj) 50%,var(--ink2))}
.cl-sc-leafbig{fill:color-mix(in srgb,var(--subj) 10%,var(--paper));stroke:color-mix(in srgb,var(--subj) 40%,var(--ink2))}
.cl-sc-nuc{fill:color-mix(in srgb,var(--shu) 55%,var(--ink))}
.cl-sc-chl{fill:var(--subj)}
.cl-sc-cheek{fill:color-mix(in srgb,var(--ink3) 16%,var(--paper));stroke:var(--ink2)}
.cl-slide{fill:color-mix(in srgb,var(--ink3) 7%,var(--paper));stroke:var(--line2);stroke-width:1.5}
.cl-cover{fill:none;stroke:var(--line2);stroke-width:1;stroke-dasharray:3 2}
.cl-zoom{transform-origin:110px 110px}
.cl-zoom.go{animation:clZoom .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes clZoom{from{transform:scale(var(--from,1));opacity:.25}}
.cl-sc-cyto{fill:color-mix(in srgb,var(--subj) 22%,var(--paper));stroke:var(--ink3)}
.cl-sc-vac{fill:color-mix(in srgb,var(--subj) 5%,var(--paper))}
.cl-lv{display:grid;width:100%}
.cl-rung{appearance:none;display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center;gap:8px;min-height:48px;padding:6px 12px;border:1.5px dashed var(--line2);border-radius:8px;background:var(--paper);color:var(--ink);font:500 15px/1.3 var(--text);text-align:left;width:100%}
button.cl-rung{cursor:pointer}
.cl-rung b{font:600 16.5px var(--display);color:var(--subj)}
.cl-rung span{color:var(--ink3)}
.cl-rung small{display:block;font-size:13.5px;font-weight:400;color:var(--ink2)}
.cl-rung.cur{border-style:solid;border-color:var(--subj);box-shadow:0 0 0 3px var(--soft)}
.cl-rung.filled{border-style:solid;border-color:var(--subj);background:var(--soft)}
.cl-rung.filled span{color:var(--ink);font-weight:600}
.cl-rung.right{border-color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--paper))}
.cl-rung.wrong{border-color:var(--shu);background:color-mix(in srgb,var(--shu) 8%,var(--paper))}
.cl-join{font-size:12.5px;line-height:1.25;color:var(--ink3);padding:4px 0 4px 14px}
.cl-join i{font-style:normal;color:var(--subj);margin-right:4px}
.cl-cards{display:grid;gap:8px;width:100%}
.cl-card{appearance:none;display:grid;gap:1px;text-align:left;min-height:48px;padding:8px 12px;border:1.5px solid var(--line2);border-radius:8px;background:var(--paper);color:var(--ink);cursor:pointer;font:400 14px/1.3 var(--text)}
.cl-card b{font-weight:600;font-size:15.5px}
.cl-card span{color:var(--ink2)}
.cl-svg.small{max-width:236px}
.cl-jobs{list-style:none;margin:0;padding:0;display:grid;gap:4px;width:100%}
.cl-jobs li{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:9px;align-items:center;font-size:14.5px;line-height:1.3;padding:6px 10px;border-radius:6px;background:var(--bg)}
.cl-jobs i{width:9px;height:9px;border-radius:50%;background:var(--ok)}
.cl-jobs em{font-style:normal;font-size:13px;color:var(--ink3)}
.cl-jobs li.stop{background:color-mix(in srgb,var(--shu) 11%,var(--paper))}
.cl-jobs li.stop i{background:transparent;box-shadow:inset 0 0 0 1.6px var(--shu)}
.cl-jobs li.stop em{color:var(--shu);font-weight:600}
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
        + `<rect class="cl-hit" ${a('membrane')} x="18" y="18" width="154" height="174" rx="8" fill="none" stroke-width="17" pointer-events="stroke"/>`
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
        const lx = side === 'L' ? tx - 9 : tx + g.w * s + 9;
        lead += `<line class="cl-lead" x1="${lx}" y1="${ly}" x2="${px}" y2="${py}"/><circle class="cl-dot" cx="${px}" cy="${py}" r="2.3"/>`;
        labs += `<text class="cl-lab" x="${side === 'L' ? lx - 4 : lx + 4}" y="${ly + 4.2}" text-anchor="${side === 'L' ? 'end' : 'start'}">${PARTS[id].name}</text>`;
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

  /* ---------- scope: the same specimen at higher and higher magnification ---------- */
  const hsh = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const MAGS = [1, 40, 100, 400];
  const FOV = { 40: '4.5 mm', 100: '1.8 mm', 400: 'less than half a millimetre' }; // width of the view
  const FOV_UM = { 40: 4500, 100: 1800, 400: 450 };
  const SPEC = {
    onion: { name: 'Onion skin', L: 320, Wd: 64, band: 1e9,
      says: { 1: 'With the eye alone: a thin, see through skin. No cells can be seen.', 40: 'Rows of tiny boxes fitted together like bricks. Each box is one cell.', 100: 'Each cell has a clear outline, its cell wall, and one dark dot inside.', 400: 'Cell wall, cytoplasm and nucleus can be told apart. The cell membrane is pressed against the cell wall and is too thin to see here. There are no chloroplasts.' } },
    leaf: { name: 'Leaf of a water plant', L: 96, Wd: 40, band: 1000,
      says: { 1: 'With the eye alone: a small green leaf. No cells can be seen.', 40: 'The leaf is a mesh of tiny green boxes. Each box is one cell.', 100: 'Each cell has a clear outline, its cell wall. The cells are green.', 400: 'Cell walls, and many green chloroplasts in the cytoplasm of each cell.' } },
    cheek: { name: 'Cells from inside the cheek',
      says: { 1: 'With the eye alone: a faint smear on the slide. No cells can be seen.', 40: 'Scattered specks. Each speck is one cell.', 100: 'Separate cells with no regular shape, each with a dark dot inside.', 400: 'A thin cell membrane, cytoplasm and a nucleus. There is no cell wall and there are no chloroplasts.' } },
  };
  const CHEEK = (() => { // positions in micrometres from the centre of the slide
    const near = [[-70, -52], [28, -96], [118, -30], [-128, 44], [-14, 30], [88, 84], [-52, 128], [176, 120], [-190, -120]];
    const far = []; for (let k = 0; k < 170; k++) far.push([(hsh(k, 1) - 0.5) * 4600, (hsh(k, 2) - 0.5) * 4600]);
    return near.concat(far.filter(([x, y]) => x * x + y * y > 260 * 260)).map(([x, y], k) => [x, y, 30 + hsh(k, 3) * 9, k]);
  })();
  function blob(cx, cy, r, seed) {
    const n = 7, pts = [];
    for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832 + hsh(seed, k) * 0.5, rr = r * (0.8 + hsh(seed, k + 20) * 0.36); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; const f = (v) => v.toFixed(1);
    let d = ''; for (let k = 0; k < n; k++) { const m = mid(pts[k], pts[(k + 1) % n]); d += k ? `Q${f(pts[k][0])} ${f(pts[k][1])} ${f(m[0])} ${f(m[1])}` : `M${f(mid(pts[n - 1], pts[0])[0])} ${f(mid(pts[n - 1], pts[0])[1])}Q${f(pts[0][0])} ${f(pts[0][1])} ${f(m[0])} ${f(m[1])}`; }
    return d + 'Z';
  }
  function scopeView(id, mag) {
    const sp = SPEC[id]; const f = (v) => v.toFixed(1);
    if (mag === 1) {
      const bit = id === 'onion' ? '<rect class="cl-sc-cell" x="98" y="101" width="24" height="18" rx="2" stroke-width="1"/>' : id === 'leaf' ? '<path class="cl-sc-leaf" d="M94 110q16 -9 32 0q-16 9 -32 0z" stroke-width="1"/>' : '<ellipse class="cl-sc-cheek" cx="110" cy="110" rx="11" ry="7" stroke-width=".6" opacity=".7"/>';
      return `<rect class="cl-slide" x="26" y="78" width="168" height="64" rx="4"/><rect class="cl-cover" x="84" y="86" width="52" height="48"/>${bit}`;
    }
    const u = 200 / FOV_UM[mag]; let out = '';
    if (id === 'cheek') {
      const R = 100 / u;
      CHEEK.forEach(([x, y, r, k]) => {
        if (x * x + y * y > (R + r) * (R + r)) return;
        const X = 110 + x * u, Y = 110 + y * u, rr = r * u;
        if (rr < 2.4) { out += `<circle class="cl-sc-cheek" cx="${f(X)}" cy="${f(Y)}" r="${f(Math.max(rr, 1.2))}" stroke-width=".3"/>`; return; }
        out += `<path class="cl-sc-cheek" d="${blob(X, Y, rr, k)}" stroke-width="${rr > 8 ? 1 : 0.5}"/><circle class="cl-sc-nuc" cx="${f(X + (hsh(k, 5) - 0.5) * rr * 0.4)}" cy="${f(Y + (hsh(k, 6) - 0.5) * rr * 0.4)}" r="${f(Math.max(5 * u, 0.8))}"/>`;
      });
      return out;
    }
    const R = 100 / u, w = sp.L * u, h = sp.Wd * u, big = h >= 12;
    const r0 = Math.ceil(Math.min(R, sp.band) / sp.Wd), c0 = Math.ceil(R / sp.L) + 1;
    let d = '', dots = '';
    for (let r = -r0; r < r0; r++) {
      const y = r * sp.Wd, off = hsh(r, 7) * sp.L;
      for (let c = -c0; c < c0; c++) {
        const x = c * sp.L + off;
        const qx = Math.max(x, Math.min(0, x + sp.L)), qy = Math.max(y, Math.min(0, y + sp.Wd));
        if (qx * qx + qy * qy > R * R) continue;
        const X = 110 + x * u, Y = 110 + y * u;
        if (big) out += `<rect class="${id === 'leaf' ? 'cl-sc-leafbig' : 'cl-sc-cyto'}" x="${f(X)}" y="${f(Y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(h * 0.16, 4))}" stroke-width="${id === 'leaf' ? 1.6 : 2}"/>${id === 'onion' ? `<rect class="cl-sc-vac" x="${f(X + 4.5)}" y="${f(Y + 4.5)}" width="${f(w - 9)}" height="${f(h - 9)}" rx="3"/>` : ''}`;
        else d += `M${f(X)} ${f(Y)}h${f(w)}v${f(h)}h${f(-w)}z`;
        if (id === 'onion' && h >= 6) dots += `<circle class="cl-sc-nuc" cx="${f(X + w * (0.2 + 0.6 * hsh(r, c)))}" cy="${f(Y + h * (big ? (hsh(c, r + 9) < 0.5 ? 0.28 : 0.72) : 0.32 + 0.36 * hsh(c, r + 9)))}" r="${f(Math.max(8 * u, 1))}"/>`;
        if (id === 'leaf' && big) { const n = 10 + Math.floor(hsh(r, c + 3) * 4); for (let k = 0; k < n; k++) { const t = k / n, edge = hsh(r * 13 + c, k) < 0.7; const px = edge ? (t < 0.5 ? 0.08 + t * 1.68 : 0.08 + (t - 0.5) * 1.68) : 0.2 + 0.6 * hsh(k, r + c), py = edge ? (t < 0.5 ? 0.2 : 0.8) : 0.5 + (hsh(c, k + r) - 0.5) * 0.3; dots += `<ellipse class="cl-sc-chl" cx="${f(X + w * px)}" cy="${f(Y + h * py)}" rx="${f(3.8 * u)}" ry="${f(2.8 * u)}"/>`; } }
      }
    }
    if (!big) out += `<path class="${id === 'leaf' ? 'cl-sc-leaf' : 'cl-sc-cell'}" d="${d}" stroke-width="${h < 4 ? 0.45 : 0.9}"/>`;
    return out + dots;
  }
  S.scope = { view: scopeView, SPEC, FOV_UM }; // reused by the scoperig in rigs.js
  let scopeN = 0;
  S.widget('scope', (host, cfg, ctx) => {
    let id = SPEC[cfg.specimen] ? cfg.specimen : 'onion', sp = SPEC[id];
    const fixed = !!cfg.static, task = !ctx.figure && !ctx.free && !fixed ? cfg.task || null : null;
    const mags = cfg.mags || MAGS;
    let k = Math.max(0, mags.indexOf(cfg.mag || mags[0])), last = k;
    const cid = 'clsc' + (++scopeN);
    const w = el('div', 'cl');
    w.innerHTML = `${ctx.free ? '<div class="seg" role="group" aria-label="Which specimen"><button type="button" data-spec="onion">Onion</button><button type="button" data-spec="leaf">Leaf</button><button type="button" data-spec="cheek">Cheek</button></div>' : ''}<div class="cl-sc-name"></div><svg class="cl-scope" viewBox="0 0 220 220" role="img"><defs><clipPath id="${cid}"><circle cx="110" cy="110" r="100"/></clipPath></defs><g class="cl-sc-in"></g></svg>${fixed ? '' : '<div class="nw-ctl"><button class="nw-step" type="button" data-d="-1" aria-label="Lower magnification">−</button><span class="nw-line cl-mag"></span><button class="nw-step" type="button" data-d="1" aria-label="Higher magnification">+</button></div>'}<div class="cl-read" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), inner = w.querySelector('.cl-sc-in'), read = w.querySelector('.cl-read'), magEl = w.querySelector('.cl-mag');
    const label = (m) => (m === 1 ? 'Eye only' : `×${m}`);
    function paint() {
      const m = mags[k];
      w.querySelector('.cl-sc-name').textContent = cfg.title || sp.name;
      w.querySelectorAll('[data-spec]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.spec === id)));
      const from = last === k || mags[last] === 1 || m === 1 ? 1 : mags[last] / m;
      inner.innerHTML = m === 1 ? scopeView(id, 1) : `<circle class="cl-field" cx="110" cy="110" r="100"/><g clip-path="url(#${cid})"><g class="cl-zoom${from !== 1 && !S.reducedMotion() ? ' go' : ''}" style="--from:${from}">${scopeView(id, m)}</g></g><circle class="cl-rim" cx="110" cy="110" r="101.5"/>`;
      svg.setAttribute('aria-label', `${cfg.title || sp.name}, ${m === 1 ? 'seen with the eye alone' : 'magnified ' + m + ' times'}`);
      if (magEl) magEl.textContent = label(m);
      if (!fixed) { w.querySelector('[data-d="-1"]').disabled = k <= 0; w.querySelector('[data-d="1"]').disabled = k >= mags.length - 1; }
      read.innerHTML = `${cfg.quiet ? '' : `<span>${sp.says[m]}</span>`}<i>${m === 1 ? 'A glass slide, about as long as a finger.' : `${fixed ? label(m) + '. ' : ''}The whole view is ${FOV[m]} across.`}</i>`;
      last = k;
    }
    w.addEventListener('click', (ev) => {
      const sb = ev.target.closest('[data-spec]');
      if (sb) { if (sb.dataset.spec !== id) { id = sb.dataset.spec; sp = SPEC[id]; last = k; paint(); } return; }
      const b = ev.target.closest('[data-d]'); if (!b) return; k = S.clamp(k + (+b.dataset.d), 0, mags.length - 1); paint(); ctx.changed();
    });
    paint();
    return {
      ready: () => true,
      check() { if (!task) return { ok: true }; const m = mags[k], ok = m >= task.min; return { ok, msg: ok ? '' : m === 1 ? 'With the eye alone no cells can be seen at all. Raise the magnification.' : `At ${label(m)} each cell is still too small to show its parts. Go higher.` }; },
      retry() {},
      reveal() { if (task) { k = Math.max(k, mags.findIndex((m) => m >= task.min)); paint(); } },
    };
  });

  /* ---------- levels: cell, tissue, organ, system, organism ---------- */
  const LEVELS = ['Cell', 'Tissue', 'Organ', 'System', 'Organism'];
  const ART = ['a cell', 'a tissue', 'an organ', 'a system', 'an organism'];
  const JOIN = ['cells of the same kind, working together, form a', 'different tissues, working together, form an', 'different organs, working together, form a', 'all the systems, working together, form an'];
  const CUE = ['It is one single cell.', 'It is many cells of the same kind working together.', 'It is made of several different tissues working together.', 'It is several different organs working together.', 'It is the whole living thing.'];
  const SETS = {
    heart: { tab: 'Heart', cards: [['Heart muscle cell', 'One cell that can contract.'], ['Heart muscle', 'Many heart muscle cells contracting together.'], ['Heart', 'Muscle and other tissues built into one pump.'], ['Heart, blood vessels and blood', 'Together they carry substances round the body.'], ['Human', 'Every system of the body working together.']] },
    gut: { tab: 'Stomach', cards: [['Muscle cell from the stomach wall', 'One cell that can contract.'], ['Muscle of the stomach wall', 'Many muscle cells of the same kind, contracting together.'], ['Stomach', 'Muscle and other tissues that together churn and digest food.'], ['Mouth, gullet, stomach and intestines', 'Together they break food down and absorb it.'], ['Human', 'Every system of the body working together.']] },
    leaf: { tab: 'Leaf', cards: [['Leaf cell with chloroplasts', 'One cell that can trap light.'], ['Layer of these leaf cells', 'Many cells of the same kind, making food together.'], ['Leaf', 'Several different tissues built into one flat structure that makes food.'], ['Leaves, stem and flowers', 'The shoot system: the parts above the ground, working together.'], ['Flowering plant', 'The shoot system and the root system working together.']] },
  };
  S.widget('levels', (host, cfg, ctx) => {
    let setId = SETS[cfg.set] ? cfg.set : 'heart';
    const fixed = !!cfg.static, live = !fixed && (ctx.figure || ctx.free);
    let cards, order, slots, cur, marks;
    const w = el('div', 'cl');
    w.innerHTML = `${ctx.free ? `<div class="seg" role="group" aria-label="Which example">${Object.keys(SETS).map((k) => `<button type="button" data-set="${k}">${SETS[k].tab}</button>`).join('')}</div>` : ''}<div class="cl-lv"></div>${fixed ? '' : '<div class="cl-cards"></div><div class="nw-note" aria-live="polite"></div>'}`;
    host.appendChild(w);
    const lv = w.querySelector('.cl-lv'), bank = w.querySelector('.cl-cards'), note = w.querySelector('.nw-note');
    function load() {
      cards = SETS[setId].cards; order = S.shuffled(cards, setId + 'levels').map(([, i]) => i);
      slots = cards.map((_, i) => (fixed ? i : null)); cur = fixed ? cards.length : 0; marks = null;
      w.querySelectorAll('[data-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === setId)));
      paint();
    }
    function paint(msg, bad) {
      lv.innerHTML = LEVELS.map((L, k) => {
        const c = slots[k] == null ? null : cards[slots[k]];
        const cls = `cl-rung${c ? ' filled' : ''}${k === cur && !c ? ' cur' : ''}${marks && c ? (marks[k] ? ' right' : ' wrong') : ''}`;
        const body = `<b>${L}</b><span>${c ? c[0] + (fixed ? `<small>${c[1]}</small>` : '') : k === cur ? 'tap a card' : ''}</span>`;
        return `${k ? `<div class="cl-join"><i aria-hidden="true">↓</i> ${JOIN[k - 1]}</div>` : ''}${fixed ? `<div class="${cls}">${body}</div>` : `<button type="button" class="${cls}" data-k="${k}" aria-label="${L}: ${c ? c[0] + '. Tap to clear' : 'empty'}">${body}</button>`}`;
      }).join('');
      if (fixed) return;
      bank.innerHTML = order.filter((i) => !slots.includes(i)).map((i) => `<button type="button" class="cl-card" data-i="${i}"><b>${cards[i][0]}</b><span>${cards[i][1]}</span></button>`).join('');
      const left = slots.filter((v) => v == null).length;
      note.textContent = msg || (left ? `The ${LEVELS[Math.min(cur, 4)].toLowerCase()} rung is lit. Tap the card that belongs there.` : 'Every rung is filled. Tap a rung to change it.');
      note.classList.toggle('bad', !!bad);
    }
    const nextEmpty = () => { const k = slots.findIndex((v) => v == null); cur = k === -1 ? cards.length : k; };
    w.addEventListener('click', (ev) => {
      const st = ev.target.closest('[data-set]');
      if (st) { if (st.dataset.set !== setId) { setId = st.dataset.set; load(); ctx.changed(); } return; }
      if (fixed) return;
      const cd = ev.target.closest('.cl-card'), rg = ev.target.closest('.cl-rung');
      if (cd && cur < cards.length) {
        const i = +cd.dataset.i, k = cur;
        if (!live) marks = null;
        slots[k] = i; nextEmpty();
        if (live) { marks = marks || cards.map(() => false); marks[k] = i === k; paint(i === k ? `${cards[i][0]}: ${ART[k]}. ${CUE[k]}` : `${cards[i][0]} is not ${ART[k]}. ${CUE[i]} Tap the rung to take it off.`, i !== k); } else paint();
        ctx.changed();
      } else if (rg) { const k = +rg.dataset.k; if (!live) marks = null; slots[k] = null; cur = k; paint(); ctx.changed(); }
    });
    load();
    return {
      ready: () => slots.every((v) => v != null),
      check() {
        marks = slots.map((v, k) => v === k);
        const bad = marks.map((m, k) => (m ? -1 : k)).filter((k) => k >= 0), ok = !bad.length;
        cur = cards.length; paint(ok ? 'Each rung is built from the one above it.' : ' ');
        const k = bad[0];
        return { ok, msg: ok ? '' : `${cards[slots[k]][0]} is not ${ART[k]}. ${CUE[slots[k]]} What is that called?` };
      },
      retry() { if (marks) marks.forEach((m, k) => { if (!m) slots[k] = null; }); marks = null; nextEmpty(); paint(); },
      reveal() { slots = cards.map((_, i) => i); marks = cards.map(() => true); cur = cards.length; paint('Each rung is built from the one above it.'); },
    };
  });

  /* ---------- cellfail: switch one part off and see which job stops ---------- */
  const JOBS = { wall: 'Support and a regular shape', membrane: 'Control of what enters and leaves', cytoplasm: 'A place for most chemical reactions', nucleus: 'Control of the activities of the cell', vacuole: 'Storage of water and dissolved substances', chloroplast: 'Trapping light for photosynthesis' };
  const STOP = { wall: 'Nothing supports the cell or keeps its regular shape.', membrane: 'Nothing controls which substances enter and leave the cell.', cytoplasm: 'Most of the chemical reactions of the cell have nowhere to take place.', nucleus: 'Nothing controls the activities of the cell.', vacuole: 'The cell has nowhere to store water and dissolved substances.', chloroplast: 'No light is trapped, so this cell cannot carry out photosynthesis.' };
  S.widget('cellfail', (host, cfg, ctx) => {
    const kind = cfg.kind || 'plant', g = GEO[kind], fixed = !!cfg.static;
    const task = !ctx.figure && !ctx.free && !fixed ? cfg.task || null : null;
    let off = cfg.off || null, verdict = null;
    const w = el('div', 'cl');
    w.innerHTML = `${cellSVG(kind, 'tap', { fixed })}<ul class="cl-jobs" aria-label="The jobs of the parts"></ul><div class="cl-read" aria-live="polite"></div>`;
    host.appendChild(w);
    const svg = w.querySelector('svg'), jobs = w.querySelector('.cl-jobs'), read = w.querySelector('.cl-read');
    svg.classList.add('small');
    function paint() {
      mark(svg, 'off', off && !verdict ? [off] : []);
      mark(svg, 'right', verdict === 'right' ? [off] : []); mark(svg, 'wrong', verdict === 'wrong' ? [off] : []);
      jobs.innerHTML = g.ids.map((p) => `<li class="${p === off ? 'stop' : ''}"><i></i><span>${JOBS[p]}</span><em>${p === off ? 'stopped' : 'working'}</em></li>`).join('');
      read.innerHTML = off ? `<b>${cap(PARTS[off].name)} switched off</b><span>${STOP[off]} The other parts carry on with their own jobs, but none of them can do this one.</span>` : `<span>Every part is doing its own job.${fixed ? '' : ' Tap a part of the cell to switch it off.'}</span>`;
    }
    const choose = (p) => { if (!p || fixed) return; verdict = null; off = off === p ? null : p; paint(); ctx.changed(); };
    svg.addEventListener('click', (ev) => { const h = ev.target.closest('.cl-hit'); if (h) choose(h.dataset.p); });
    svg.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' && ev.key !== ' ') return; const h = ev.target.closest('.cl-hit'); if (h) { ev.preventDefault(); choose(h.dataset.p); } });
    paint();
    return {
      ready: () => !task || !!off,
      check() {
        if (!task) return { ok: true };
        const ok = off === task.part; verdict = ok ? 'right' : 'wrong'; paint();
        return { ok, msg: ok ? '' : `You switched off the ${PARTS[off].name}. The job that stopped: ${JOBS[off].charAt(0).toLowerCase() + JOBS[off].slice(1)}. Is that the job the question describes?` };
      },
      retry() { verdict = null; off = null; paint(); },
      reveal() { off = task ? task.part : off; verdict = 'right'; paint(); },
    };
  });
})();
