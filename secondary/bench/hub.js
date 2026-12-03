/* =========================================================
   Secondary Studio test bench: hub
   Mode metadata (single source for names and copy), icons,
   and the hub view.
   ========================================================= */
(function () {
  'use strict';
  const B = window.Bench;

  B.META = {
    predict: {
      id: 'predict', opens: { topic: 'p-kin', floor: 2 }, name: 'Predict', subject: 'physics', topic: 'Physics, motion graphs',
      line: 'Sketch the graph you expect, then watch the run and see exactly where your picture of motion parted from the real one.',
      tests: 'Testing: does committing to a prediction first make the correction stick?',
    },
    link: {
      id: 'link', opens: { topic: 'c-calc', floor: 2 }, name: 'Link', subject: 'chemistry', topic: 'Chemistry, reacting amounts',
      line: 'One reaction shown three ways at once: the particles, the equation and the masses. Change one and the other two follow.',
      tests: 'Testing: does seeing all three views move together build fluency between them?',
    },
    fade: {
      id: 'fade', opens: { topic: 'm-quad', floor: 2 }, name: 'Fade', subject: 'maths', topic: 'Mathematics, completing the square',
      line: 'A fully worked example first, then the steps hand over to you one at a time, with the geometry drawn beside the algebra.',
      tests: 'Testing: does handing over the steps gradually beat practising from cold?',
    },
    coach: {
      id: 'coach', opens: { topic: 'b-move', floor: 2 }, name: 'Coach', subject: 'biology', topic: 'Biology, osmosis',
      line: 'Explain a real observation in your own words, typed or spoken. The Coach questions the weakest link in your chain, one question at a time.',
      tests: 'Testing: does being questioned, rather than marked, close the causal gaps?',
    },
    map: {
      id: 'map', name: 'The map', subject: 'all', topic: 'All four subjects',
      line: 'Start from a subject, a topic or something you have noticed. Whatever you tap moves to the centre with its neighbours labelled round it, down to single ideas and the threads that lead into other subjects.',
      tests: 'Testing: does following the threads between subjects help ideas transfer?',
    },
    sheet: {
      id: 'sheet', name: 'The whole sheet', subject: 'all', topic: 'All four subjects',
      line: 'Every topic and thread on one radial sheet. Best on a large screen.',
    },
  };

  /* Line icons, 40 by 40, drawn in the subject colour. */
  B.ICONS = {
    predict: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 35V5M5 35h30"/><path d="M8 31c6-1 9-8 13-14s8-8 13-8" stroke-dasharray="2.5 3.5" opacity=".6"/><path d="M8 31l9-12h17"/></svg>',
    link: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="9" r="5"/><circle cx="9" cy="29" r="5"/><circle cx="31" cy="29" r="5"/><path d="M17.5 13.3 11.6 24.7M22.5 13.3l5.9 11.4M14 29h12" opacity=".6"/></svg>',
    fade: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 10h28"/><path d="M6 18h20" opacity=".7"/><path d="M6 26h12" opacity=".45"/><path d="M6 34h5" opacity=".25"/></svg>',
    coach: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8h26v18H18l-7 6v-6H7z"/><path d="M17 14.5a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.6v.6"/><circle cx="20" cy="22.4" r=".6" fill="currentColor"/></svg>',
    map: '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="20" r="15"/><circle cx="20" cy="20" r="8" opacity=".5"/><path d="M9 11c6 4 16 14 22 18M31 11c-5 6-14 13-22 18" opacity=".5"/></svg>',
  };

  const VWORD = { keep: 'Keep', rework: 'Rework', drop: 'Drop' };
  function status(id) {
    const v = B.store.get('verdicts', id, { v: '' });
    return v.v ? `<span class="stamp ${v.v}">${VWORD[v.v]}</span>` : 'Not tried';
  }

  /** Where a room sits in the building, if its floor is not open yet. */
  function lockLine(m) {
    const C = B.climb; const o = m.opens;
    if (!C || !o || C.isOpen(o.topic, o.floor)) return '';
    const T = (B.MAP.topics || []).find((t) => t.id === o.topic);
    return T ? `Opens with ${B.esc(T.name)}, ${B.esc(C.floorName(T.subject, o.floor))}` : '';
  }
  B.lockLine = lockLine;

  B.renderHub = (view) => {
    const list = ['predict', 'link', 'fade', 'coach'].map((id) => {
      const m = B.META[id];
      return `<li class="s-${m.subject}"><a class="mode-link" href="#${id}">
        <span class="ico" aria-hidden="true">${B.ICONS[id]}</span>
        <span class="nm"><b>${B.esc(m.name)}</b><span>${B.esc(m.topic)}</span></span>
        <span class="ln">${B.esc(m.line)}</span>
        <span class="ts">${B.esc(m.tests)}</span>
        ${lockLine(m) ? `<span class="ts lkline">${lockLine(m)}</span>` : ''}
        <span class="st">${lockLine(m) ? `<span class="lk">${B.climb.LOCK}Locked</span>` : status(id)}</span>
      </a></li>`;
    }).join('');
    const map = B.META.map;
    const counts = B.mapCounts ? B.mapCounts() : null;
    const climb = B.climb ? B.climb.totals() : null;
    view.innerHTML = `<div class="wrap hub">
      <div class="hub-grid">
        <div class="hub-left">
          <div class="hub-title">
            <h1>Test bench</h1>
            <p class="lede">Four ways of learning and one giant map. Each topic is now a building: the ground floor is open, and each floor above opens after a short recall check on the floor below. Leave a verdict at the bottom of each room.</p>
          </div>
          ${B.climb ? `<div class="viewas"><span class="small">See it as</span><div class="seg" role="group" aria-label="See it as"><button type="button" data-as="parent" aria-pressed="${B.climb.parent()}">Parent, all open</button><button type="button" data-as="alexey" aria-pressed="${!B.climb.parent()}">Alexey, floors to climb</button></div></div>` : ''}
          <ul class="modes">${list}</ul>
          <div class="notes-box">
            <div class="row" style="justify-content:space-between">
              <h3>Your verdicts so far</h3>
              <button class="btn small" type="button" id="copyNotes">Copy for Claude</button>
            </div>
            <pre id="notesText"></pre>
            <p class="small">Prototype. Topics follow the MOE teaching syllabuses that the SEC (formerly O Level) examinations are built on; the SEAB examination syllabuses are still to be read line by line. </p>
          </div>
        </div>
        <aside class="mapcard s-all">
          <a class="fig" href="#map" aria-label="Open the map">${'<svg id="mapPreview" role="img" aria-label="Preview of the map"></svg>'}</a>
          <div class="cap">
            <div><h2>${B.esc(map.name)}</h2><p class="small">${counts ? `${counts.topics} topics, ${counts.ideas} ideas, ${counts.bridges} bridges between subjects` : B.esc(map.line)}</p></div>
            <span class="small">${status('map')}</span>
          </div>
          <p class="small" style="max-width:52ch">${B.esc(map.line)} ${B.esc(map.tests)}</p>
          ${climb ? `<p class="small climb-note">${B.climb.parent() ? 'Parent view: every floor is open.' : climb.climbed ? `${climb.climbed} of ${climb.upper} upper floors climbed.` : `Ground floors open. ${climb.upper} upper floors to climb.`}</p>` : ''}
          <div><a class="btn primary" href="#map">Open the map</a></div>
        </aside>
      </div>
    </div>`;
    view.querySelectorAll('[data-as]').forEach((b) => b.addEventListener('click', () => {
      B.climb.setParent(b.dataset.as === 'parent');
      B.toast(b.dataset.as === 'parent' ? 'Every floor is open' : 'Alexey\u2019s view: floors to climb');
      B.rerender();
    }));
    const pre = view.querySelector('#notesText');
    pre.textContent = B.verdictText();
    view.querySelector('#copyNotes').addEventListener('click', async () => {
      const text = B.verdictText();
      try { await navigator.clipboard.writeText(text); B.toast('Copied. Paste it into the chat with Claude.'); }
      catch (_) {
        const r = document.createRange(); r.selectNodeContents(pre);
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
        B.toast('Selected. Copy it, then paste it to Claude.');
      }
    });
    let stop = null;
    const svg = view.querySelector('#mapPreview');
    if (svg) stop = B.focusPreview ? B.focusPreview(svg) : B.mapPreview ? B.mapPreview(svg) : null;
    return () => { if (typeof stop === 'function') stop(); };
  };
})();
