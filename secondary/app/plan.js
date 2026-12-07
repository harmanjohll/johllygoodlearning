/* =========================================================
   Secondary Studio: plan your own investigation
   Every investigation ends with his own next question, kept in
   his lab book. Here he turns one into a plan, in the lesson
   grain: the question, what he changes (and the values), what
   he measures (and how), what he keeps the same, a prediction
   with a reason, and the results table his plan needs. The
   Coach reads the plan and asks one question. Nothing is
   marked: the feedback names what a strong plan does.
   Route: #/p/<topic>/<investigation>. Stored in the notebook
   namespace as plan:<topic>/<investigation>. Class prefix: pl-
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc, TYPES = S.screenTypes;

  S.css('plan', `
.pl{display:grid;gap:12px;width:100%}
.pl label{display:grid;gap:5px;font-size:15px;color:var(--ink2)}
.pl input.field{min-height:48px}
.pl .two{display:grid;grid-template-columns:1fr 104px;gap:10px;align-items:end}
.pl-vals{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:30px;font-size:14.5px;color:var(--ink3)}
.pl-vals b{font:500 15px var(--mono);color:var(--ink);padding:3px 9px;border-radius:6px;background:var(--paper);border:1px solid var(--line2)}
.pl-tbl{border-collapse:collapse;width:100%;font-size:15px;background:var(--paper)}
.pl-tbl th,.pl-tbl td{border:1px solid var(--line2);padding:8px 10px;text-align:center}
.pl-tbl th{font-weight:600;font-size:14px;background:var(--soft)}
.pl-tbl td:first-child{font:500 15px var(--mono)}
.pl-tbl td.e{height:36px}
.pl-tog{justify-self:start}
.pl-tog[aria-pressed=true]{background:var(--soft);border-color:var(--subj)}
.pl-sum{display:grid;gap:10px}
.pl-checks{margin:0;padding-left:20px;display:grid;gap:6px;font-size:16px}
.pl-book{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px}
.pl-book .tag{font-size:14px;color:var(--ink3)}
`);

  /** The values he will use: "20, 30, 40", "20 to 60 in steps of 10", "20 30 40" or kinds such as "onion, leaf, cheek". */
  function values(s) {
    const t = String(s || '').trim();
    if (!t) return { list: [], numeric: true };
    const st = t.match(/(-?\d+(?:\.\d+)?)\s*(?:to|until|up to)\s*(-?\d+(?:\.\d+)?)\D*?steps?\s*(?:of\s*)?(\d+(?:\.\d+)?)/i);
    if (st) {
      const a = +st[1], b = +st[2], d = +st[3];
      if (d > 0 && b > a && (b - a) / d <= 11) { const out = []; for (let v = a; v <= b + 1e-9; v += d) out.push(String(+v.toFixed(6))); return { list: out, numeric: true }; }
    }
    const parts = t.split(/\s*(?:,|;|\band\b|\n)\s*/i).map((x) => x.trim()).filter(Boolean);
    if (parts.length === 1) { const ns = t.match(/-?\d+(?:\.\d+)?/g) || []; if (ns.length > 1 && /^[\d\s.]+[^\d]*$/.test(t)) return { list: ns.slice(0, 12), numeric: true }; }
    const lead = parts.map((p) => p.match(/^-?\d+(?:\.\d+)?/));
    if (lead.every(Boolean)) return { list: lead.map((m) => m[0]).slice(0, 12), numeric: true };
    return { list: parts.slice(0, 12), numeric: false };
  }
  const unitOf = (u) => (u && u.trim() ? ` / ${u.trim()}` : '');
  /** A column heading from his phrase: "the temperature of the water" becomes "Temperature of the water". */
  const hd = (s) => { const t = String(s || '').trim().replace(/^the\s+/i, ''); return t ? t[0].toUpperCase() + t.slice(1) : t; };
  const keepOf = (P) => (P.keep || []).map((k) => k.trim()).filter(Boolean);
  const DIRS = ['increase', 'decrease', 'stay the same', 'rise, then fall'];

  /** One labelled field: a text input, or a textarea when o.area. */
  function field(w, label, value, ph, onIn, o = {}) {
    const lab = el('label', '', `<span>${label}</span>`);
    const f = document.createElement(o.area ? 'textarea' : 'input');
    f.className = 'field'; if (!o.area) f.type = 'text'; f.value = value || ''; f.placeholder = ph || ''; f.maxLength = o.max || 120; f.autocomplete = 'off';
    if (o.area) f.style.minHeight = '96px';
    f.addEventListener('input', () => onIn(f.value));
    lab.appendChild(f); w.appendChild(lab);
    return f;
  }

  /* ---------- screen types ---------- */

  TYPES.plq = (host, sc, ctx) => {
    const P = ctx.lab, w = el('div', 'pl'); host.appendChild(w);
    const f = field(w, 'Your question', P.q, 'How does the temperature of the water affect the time sugar takes to dissolve?', (v) => { P.q = v; ctx.changed(); }, { area: true, max: 300 });
    return {
      ready: () => (P.q || '').trim().length >= 8,
      check: () => ({ neutral: true, head: 'Noted.', msg: 'Next, pull your question apart: the one thing you change, and the one thing you measure.' }),
      retry() {}, reveal() {}, lock(on) { f.readOnly = on; },
    };
  };

  TYPES.plvar = (host, sc, ctx) => {
    const P = ctx.lab, w = el('div', 'pl'); host.appendChild(w);
    const ch = sc.role === 'change';
    const nk = ch ? 'change' : 'measure', uk = ch ? 'cunit' : 'munit', xk = ch ? 'values' : 'how';
    const fs = [];
    fs.push(field(w, ch ? 'The one thing you change' : 'The thing you measure', P[nk], ch ? 'the temperature of the water' : 'the time for the sugar to dissolve', (v) => { P[nk] = v; paint(); }));
    const two = el('div', 'two'); w.appendChild(two);
    fs.push(field(two, ch ? 'The values you will use' : 'How you will measure it', P[xk], ch ? '20, 30, 40, 50, 60' : 'with a stopwatch', (v) => { P[xk] = v; paint(); }));
    fs.push(field(two, 'Unit', P[uk], ch ? '°C' : 's', (v) => { P[uk] = v; paint(); }, { max: 12 }));
    const vals = el('div', 'pl-vals'); if (ch) w.appendChild(vals);
    function paint() {
      if (ch) {
        const V = values(P.values), u = (P.cunit || '').trim();
        vals.innerHTML = V.list.length ? `${V.list.map((v) => `<b>${esc(v)}${u && V.numeric ? ` ${esc(u)}` : ''}</b>`).join('')}<span>${V.list.length} ${V.numeric ? (V.list.length === 1 ? 'value' : 'values') : (V.list.length === 1 ? 'kind' : 'kinds')}</span>` : '<span>Your values will appear here.</span>';
      }
      ctx.changed();
    }
    paint();
    return {
      ready: () => (P[nk] || '').trim().length >= 3 && (P[xk] || '').trim().length >= 1,
      check() {
        if (!ch) return { neutral: true, head: 'Noted.', msg: (P.munit || '').trim() ? 'This is your dependent variable: it depends on what you change. With a unit, each reading is a number someone else could check.' : 'This is your dependent variable: it depends on what you change. Give it a unit if you can, so each reading is a number someone else could check.' };
        const V = values(P.values);
        return { neutral: true, head: 'Noted.', msg: `This is your independent variable. ${!V.numeric ? 'Your values are kinds, not numbers, so your results will make a bar chart: you compare the bars rather than look for a trend.' : V.list.length < 5 ? `You have ${V.list.length} ${V.list.length === 1 ? 'value' : 'values'}. Five or more, spread across the range, give a pattern room to show.` : 'Five or more values, spread across the range: enough for a pattern to show on a line graph.'}` };
      },
      retry() {}, reveal() {}, lock(on) { fs.forEach((f) => { f.readOnly = on; }); },
    };
  };

  TYPES.plkeep = (host, sc, ctx) => {
    const P = ctx.lab, w = el('div', 'pl'); host.appendChild(w);
    P.keep = P.keep && P.keep.length === 3 ? P.keep : ['', '', ''];
    const ph = ['the volume of water', 'the mass of sugar', 'whether it is stirred'];
    const fs = P.keep.map((v, k) => field(w, k === 2 ? 'And another, if you can' : `Kept the same, ${k + 1}`, v, ph[k], (x) => { P.keep[k] = x; ctx.changed(); }));
    return {
      ready: () => keepOf(P).length >= 2,
      check: () => ({ neutral: true, head: 'Noted.', msg: 'These are your controlled variables. If one of them changed as well, you could not tell which change caused the difference.' }),
      retry() {}, reveal() {}, lock(on) { fs.forEach((f) => { f.readOnly = on; }); },
    };
  };

  TYPES.plpredict = (host, sc, ctx) => {
    const P = ctx.lab, V = values(P.values);
    const opts = V.numeric ? DIRS.map((d) => d[0].toUpperCase() + d.slice(1)) : [...V.list.map((v) => esc(v[0].toUpperCase() + v.slice(1))), 'They will all be about the same'];
    const box = el('div'); host.appendChild(box);
    const c = TYPES.choice(box, { options: opts }, ctx);
    const btns = box.querySelectorAll('.q-opt');
    if (P.dir != null && btns[P.dir]) btns[P.dir].click();
    box.addEventListener('click', () => { const k = [...btns].findIndex((b) => b.getAttribute('aria-pressed') === 'true'); if (k !== -1) { P.dir = k; P.dirText = String(opts[k]).replace(/<[^>]+>/g, ''); } });
    const w = el('div', 'pl'); host.appendChild(w);
    const f = field(w, 'Because…', P.because, 'what you expect to happen, and the science behind it', (v) => { P.because = v; ctx.changed(); }, { area: true, max: 400 });
    return {
      ready: c.ready,
      check: () => ({ neutral: true, head: 'Prediction noted.', msg: (P.because || '').trim().length >= 10 ? 'The readings will test what happens; your reason will be tested when you explain them.' : 'A prediction is stronger with a reason: the science you expect to be at work. Add one if you can.' }),
      retry() {}, reveal() {}, lock(on) { f.readOnly = on; btns.forEach((b) => { b.disabled = on; }); },
    };
  };

  /** The empty results table his plan needs. */
  function planTable(P) {
    const V = values(P.values), rows = V.list.length ? V.list : ['', '', ''];
    const c1 = `${esc(hd(P.change) || 'What you change')}${esc(unitOf(V.numeric ? P.cunit : ''))}`, c2 = `${esc(hd(P.measure) || 'What you measure')}${esc(unitOf(P.munit))}`;
    const head = P.repeat ? `<tr><th rowspan="2" scope="col">${c1}</th><th colspan="4" scope="colgroup">${c2}</th></tr><tr><th scope="col">1st</th><th scope="col">2nd</th><th scope="col">3rd</th><th scope="col">mean</th></tr>` : `<tr><th scope="col">${c1}</th><th scope="col">${c2}</th></tr>`;
    return `<div class="iq-tblw"><table class="pl-tbl"><thead>${head}</thead><tbody>${rows.map((v) => `<tr><td>${esc(v)}</td>${'<td class="e"></td>'.repeat(P.repeat ? 4 : 1)}</tr>`).join('')}</tbody></table></div>`;
  }
  const graphLine = (P) => (values(P.values).numeric ? `Your graph: ${esc(P.measure || 'what you measure')} up the side, ${esc(P.change || 'what you change')} along the bottom, one cross for each row, and a smooth line or a straight line of best fit through them.` : `Your chart: a bar chart, one bar for each ${esc(P.change || 'kind')}, its height showing ${esc(P.measure || 'what you measure')}. The bars stand apart, because there is nothing in between two kinds.`);

  TYPES.pltable = (host, sc, ctx) => {
    const P = ctx.lab, w = el('div', 'pl'); host.appendChild(w);
    const tog = el('button', 'btn small quiet pl-tog', 'Repeat each reading three times'); tog.type = 'button'; w.appendChild(tog);
    const tb = el('div'), gl = el('p', 'small'); w.appendChild(tb); w.appendChild(gl);
    let off = false;
    const paint = () => { tog.setAttribute('aria-pressed', String(!!P.repeat)); tb.innerHTML = planTable(P); gl.innerHTML = graphLine(P); };
    tog.addEventListener('click', () => { if (off) return; P.repeat = !P.repeat; paint(); ctx.changed(); });
    paint();
    return {
      ready: () => true,
      check: () => ({ neutral: true, head: 'Saved.', msg: P.repeat ? 'Repeating each reading and taking the mean lets you spot a reading that does not fit, and makes your result more reliable.' : 'Headings carry the quantity and its unit, so the cells hold numbers only. Repeating each reading would let you spot one that does not fit: try the button to see the table it needs.' }),
      retry() {}, reveal() {}, lock(on) { off = on; tog.disabled = on; },
    };
  };

  /** The plan as plain text, for the Coach. */
  const planText = (P) => `Question: ${P.q || ''}\nChange (independent variable): ${P.change || ''}${P.cunit ? ` in ${P.cunit}` : ''}; values: ${values(P.values).list.join(', ')}\nMeasure (dependent variable): ${P.measure || ''}${P.munit ? ` in ${P.munit}` : ''}; how: ${P.how || ''}\nKept the same: ${keepOf(P).join('; ')}\nPrediction: ${P.dirText || ''}. Because: ${P.because || ''}\nRepeats: ${P.repeat ? 'each reading three times, with a mean' : 'none'}`;
  const CHECKS = ['Only one thing changes.', 'What you measure is a number, with a unit.', 'At least two things are kept the same, and each of them could have changed the result.', 'Five or more values, spread across the range, if they are numbers.', 'The prediction says which way, and why.', 'Each reading is repeated, or you can say why it need not be.'];

  function summary(P) {
    const V = values(P.values);
    return `<div class="pl-sum">
      <div class="iq-you"><span>Your question</span>${esc(P.q || '')}</div>
      <div class="iq-you"><span>You change</span>${esc(P.change || '')}: ${V.list.map((v) => esc(v)).join(', ')}${V.numeric && P.cunit ? ` ${esc(P.cunit)}` : ''}</div>
      <div class="iq-you"><span>You measure</span>${esc(P.measure || '')}${P.munit ? ` (${esc(P.munit)})` : ''}${P.how ? `, ${esc(P.how)}` : ''}</div>
      <div class="iq-you"><span>You keep the same</span>${keepOf(P).map((k) => esc(k)).join('; ')}</div>
      ${P.dirText ? `<div class="iq-you"><span>You predict</span>${V.numeric ? `As ${esc(P.change || '')} increases, ${esc(P.measure || '')} will ${esc(P.dirText.toLowerCase())}.` : P.dir >= V.list.length ? 'They will all give about the same reading.' : `${esc(P.dirText)} will give the largest reading.`}${P.because ? ` ${esc(P.because)}` : ''}</div>` : ''}
    </div>`;
  }

  TYPES.plcheck = (host, sc, ctx) => {
    const P = ctx.lab, w = el('div', 'iq-write'); host.appendChild(w);
    w.innerHTML = `${summary(P)}<div class="row"><button class="btn small" type="button" data-coach>Ask the Coach</button></div><div class="iq-coach"></div>`;
    const coach = w.querySelector('[data-coach]'), out = w.querySelector('.iq-coach');
    coach.addEventListener('click', async () => {
      coach.disabled = true; out.innerHTML = '<div class="cb"></div>';
      const r = await S.probe(out.querySelector('.cb'), {
        system: S.VOICE + '\n\nThe student, in Secondary One, has planned an investigation of their own. Check, in this order: is exactly one variable changed; is the measured variable something that gives a number, with a unit and an instrument; are the things kept the same the ones that could really affect the result; are there enough values, spread out; does the prediction give a direction and a scientific reason. Name, in one sentence, what the plan already does well, precisely. Then ask one question about the weakest point. Do not rewrite the plan for the student.',
        prompt: `The student's plan:\n${planText(P).slice(0, 1500)}`,
        fallback: () => '', label: 'Coach',
      });
      if (!r) out.innerHTML = `<p class="small">The live Coach is off, so check it yourself. A strong plan does each of these:</p><div class="ref"><ul class="points">${CHECKS.map((p) => `<li>${p}</li>`).join('')}</ul></div>`;
      coach.disabled = false; coach.textContent = 'Ask again';
    });
    return {
      ready: () => true,
      check: () => ({ neutral: true, head: 'Saved to your lab book.', msg: 'A plan is worth carrying out. Take it to the school lab, or try it at home if it is safe and an adult agrees.' }),
      retry() {}, reveal() {}, lock(on) { coach.disabled = on; },
    };
  };

  /* ---------- running a plan ---------- */
  const SCREENS = [
    { type: 'plq', title: 'Your question', text: 'A question you can test names one thing you change and one thing you measure. Sharpen yours if you like.' },
    { type: 'plvar', role: 'change', title: 'What you change', ask: 'What one thing will you change, and to which values?' },
    { type: 'plvar', role: 'measure', title: 'What you measure', ask: 'What will you measure, and how?' },
    { type: 'plkeep', title: 'What you keep the same', ask: 'What must stay the same, so that only your one change can make a difference?' },
    { type: 'plpredict', title: 'Your prediction',
      text: (P) => (values(P.values).numeric ? '' : `You will measure ${esc(P.measure || 'the same thing')} for each ${esc(String(P.change || 'kind').trim().replace(/^the\s+/i, ''))}.`),
      ask: (P) => (values(P.values).numeric ? `As ${esc(P.change || 'what you change')} increases, ${esc(P.measure || 'what you measure')} will:` : 'Which will give the largest reading?') },
    { type: 'pltable', title: 'Your results table', text: 'This is the table your plan needs, drawn before you take a single reading.' },
    { type: 'plcheck', title: 'Check your plan', text: 'Read it through as if someone else had to carry it out from this alone.' },
  ].map((s) => Object.assign({ open: true }, s));

  S.plan = (view, tid, iid) => {
    const T = S.TOPICS[tid], t = S.cat.topic(tid);
    const key = `${tid}/${iid}`;
    const entry = S.store.get('notebook', 'list', []).find((e) => e.t === tid && e.i === iid);
    if (!T || !t || !entry) { location.hash = `#/t/${tid}/simulate`; return null; }
    const was = S.store.get('notebook', 'plan:' + key, null);
    const P = Object.assign({ q: entry.text, keep: ['', '', ''] }, was || {});
    if (was && was.from !== entry.text) P.q = was.q || entry.text; // keep his sharpened question
    P.from = entry.text;
    const save = (done) => S.store.set('notebook', 'plan:' + key, Object.assign({}, P, { at: new Date().toISOString(), done: done || P.done || null }));
    return S.play(view, {
      subject: t.subject, title: 'Plan your investigation', screens: SCREENS, start: 0, lab: P,
      onStep: () => save(),
      onExit: () => { save(); location.hash = `#/t/${tid}/simulate`; },
      onDone(res, ui) {
        P.done = new Date().toISOString(); save(P.done);
        ui.screen.innerHTML = `${ui.stamp}<div><div class="ls-title">${esc(t.name)} · your plan</div><h1>Your investigation, planned</h1></div>
          ${summary(P)}
          <div><div class="lab">Your results table</div>${planTable(P)}</div>
          <p class="small">${graphLine(P)}</p>`;
        ui.acts.appendChild(ui.btn('Back to the topic', 'subj main', ui.leave));
      },
    });
  };
  S.planOf = (tid, iid) => S.store.get('notebook', `plan:${tid}/${iid}`, null);
})();
