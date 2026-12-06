/* NasLearn · Malay · Keluarga dan rumah (Primary 2 kosa kata)
   Family words: datuk, nenek, ayah or bapa, ibu or emak, abang, kakak, adik,
   pak cik and mak cik (two words each). Who is older or younger, and how
   the word changes with the person speaking (Siti is adik to Amir but kakak
   to Adam). Simple sentences about the family (Adik saya berumur tiga
   tahun.) and the word order ibu saya, not saya ibu. Rooms of the home:
   ruang tamu, bilik tidur, dapur, bilik mandi; common things and where they
   are; doing words at home (memasak, tidur, mandi, membaca, menonton
   televisyen, menggosok gigi).
   Left out: sepupu, cucu, the older and younger titles (pak long, mak ngah),
   pak cik and mak cik as polite words for any older man or woman, ruang
   makan, bilik air. Reduplicated words are avoided.
   Every instruction, hint and reason is in simple standard Malay with an
   English help line (.gloss) that the Malay voice skips.
   Topic widgets (prefix klg):
     klg-keluarga  a family in a row, with names and ages under the children.
                   Tap the person the question names (abang Siti, emak Amin);
                   a wrong tap gets a reason worked out from age, boy or girl,
                   and who is speaking. Free in Play: choose who you are, then
                   tap anyone to hear what you call them.
     klg-rumah     a cut away house with four rooms. Modes: lihat (tap every
                   room to hear its name), bilik (tap the room named), letak
                   (put a thing in its room), buat (send a person doing
                   something to the right room), and free in Play (furnish
                   the house). A line under the house says what happened.
     klg-benda     a row of drawn things with their names (a picture only).
   Topic scenes (klg-*): Siti's family, Siti with datuk, the children with
   their ages or with abang, kakak and adik, Adam speaking, a Hari Raya visit
   with pak cik and mak cik, single rooms, and people cooking, sleeping,
   watching television, reading, brushing teeth and welcoming guests. */
(function () {
  'use strict';
  const S = window.Studio;
  const el = S.el, esc = S.esc;
  const g = (ms, en) => `${ms}<span class="gloss">${en}</span>`;
  const term = (t) => `<span class="term">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const grid = (cells) => box(`<div class="sx-grid">${cells.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>`);
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  const plain = (h) => String(h).replace(/<span class="gloss">[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const hw = (t) => `<span class="klg-w">${t}</span>`;
  /** Enter on one of our buttons acts on that button, not on the lesson's Check button. */
  const keepEnter = (w, sel) => w.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && ev.target.closest(sel)) ev.stopPropagation(); });

  S.css('b-keluarga', `
.klg{display:grid;gap:10px;justify-items:center;width:100%}
.klg-stage{position:relative;width:100%;max-width:440px;margin:0 auto}
.klg-stage .pic-svg{max-width:none;width:100%}
.klg-hit{appearance:none;position:absolute;margin:0;padding:0;border:2px dashed transparent;border-radius:12px;background:transparent;cursor:pointer;touch-action:manipulation;transition:background .15s,border-color .15s}
.klg-hit.room{border-color:color-mix(in srgb,var(--subj) 35%,transparent)}
.klg-hit:hover:not(:disabled){background:color-mix(in srgb,var(--subj) 8%,transparent);border-color:var(--line2)}
.klg-hit[aria-pressed=true]{border:2.5px solid var(--subj);background:color-mix(in srgb,var(--subj) 8%,transparent)}
.klg-hit.right{border:2.5px solid var(--ok);box-shadow:0 0 0 3px color-mix(in srgb,var(--ok) 20%,transparent)}
.klg-hit.wrong{border:2.5px solid var(--shu)}
.klg-hit:disabled{cursor:default}
.klg-line{font-size:19px;line-height:1.4;text-align:center;min-height:2.8em;max-width:34ch}
.klg-line>span{display:block}
.klg-w{color:var(--subj);font-weight:700}
.klg-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}
.klg-row>small{font-size:15.5px;color:var(--ink2);width:100%;text-align:center}
.klg-chip{appearance:none;font:400 18px/1.1 var(--text);color:var(--ink);background:var(--paper);border:1.5px solid var(--line2);border-bottom-width:3.5px;border-radius:12px;min-height:52px;min-width:52px;padding:4px 12px;cursor:pointer;touch-action:manipulation;display:inline-flex;align-items:center;gap:6px}
.klg-chip:active{transform:translateY(2px)}
.klg-chip[aria-pressed=true]{border-color:var(--subj);background:var(--soft);box-shadow:inset 0 0 0 1.5px var(--subj)}
.klg-chip.placed{border-style:dashed}
.klg-chip svg.pic-svg{width:44px;height:36px;margin:0}
.klg-chip.quiet{font-size:16px;color:var(--ink2)}
.klg-thing{display:flex;align-items:center;gap:12px;padding:6px 16px;border:1.5px solid var(--line2);border-radius:12px;background:var(--paper)}
.klg-thing svg.pic-svg{width:66px;height:54px;margin:0}
.klg-thing b{font:700 22px/1.25 var(--text)}
.pic-svg .klg-k *{vector-effect:non-scaling-stroke}
.pic-svg .klg-name{font:700 12.5px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .klg-sub{font:400 12px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .klg-role{font:700 12.5px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .klg-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .klg-lab{font:700 14px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .klg-lab2{font:700 12px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .klg-big{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .klg-hair{fill:var(--paper);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .klg-wall{fill:var(--paper);stroke:var(--ink2);stroke-width:2.6;stroke-linejoin:round}
.pic-svg .klg-floor{fill:none;stroke:var(--ink2);stroke-width:3;stroke-linecap:round}
.pic-svg .klg-blk{fill:color-mix(in srgb,var(--subj) 35%,var(--paper));stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .klg-scr{fill:var(--bg2);stroke:var(--ink2);stroke-width:2.2;stroke-linejoin:round}
.pic-svg .klg-z{font:700 17px var(--text);fill:var(--ink3)}
.pic-svg .klg-drop{fill:none;stroke:var(--subj);stroke-width:2;stroke-linecap:round;stroke-dasharray:3 4}
@media (prefers-reduced-motion:reduce){.klg-hit{transition:none}}
`);

  /* =========================================================
     The family
     gen 0 grandparents, 1 parents (sib: a brother or sister of a parent),
     2 children. word: what the children call a grown up.
     ========================================================= */
  const FAM = {
    datuk: { name: 'Datuk', word: 'datuk', sex: 'm', gen: 0, k: 1.02, elder: true },
    nenek: { name: 'Nenek', word: 'nenek', sex: 'f', gen: 0, k: 0.98, elder: true },
    ayah: { name: 'Ayah', word: 'ayah', sex: 'm', gen: 1, k: 1.1 },
    ibu: { name: 'Ibu', word: 'ibu', sex: 'f', gen: 1, k: 1.04 },
    aina: { name: 'Aina', sex: 'f', gen: 2, age: 12, k: 0.9 },
    amir: { name: 'Amir', sex: 'm', gen: 2, age: 10, k: 0.82 },
    siti: { name: 'Siti', sex: 'f', gen: 2, age: 7, k: 0.72 },
    adam: { name: 'Adam', sex: 'm', gen: 2, age: 3, k: 0.56 },
    rahman: { name: 'Rahman', label: 'Rahman', word: 'pak cik', sex: 'm', gen: 1, k: 1.06, sib: true },
    zainab: { name: 'Zainab', label: 'Zainab', word: 'mak cik', sex: 'f', gen: 1, k: 1.06, sib: true },
    /* Amin's family */
    amin: { name: 'Amin', sex: 'm', gen: 2, age: 8, k: 0.76 },
    bapa: { name: 'Bapa', word: 'bapa', sex: 'm', gen: 1, k: 1.1 },
    emak: { name: 'Emak', word: 'emak', sex: 'f', gen: 1, k: 1.04 },
    opah: { name: 'Nenek', word: 'nenek', sex: 'f', gen: 0, k: 0.98, elder: true },
  };
  const EN = { datuk: 'grandfather', nenek: 'grandmother', ayah: 'father', bapa: 'father', ibu: 'mother', emak: 'mother', 'pak cik': 'uncle', 'mak cik': 'aunt', abang: 'older brother', kakak: 'older sister' };
  const SEX = { m: 'lelaki', f: 'perempuan' };
  const kidEn = (m) => (m.gen === 2 ? (m.sex === 'm' ? 'boy' : 'girl') : (m.sex === 'm' ? 'man' : 'woman'));
  /** What the child v calls x. */
  function role(xk, vk) {
    const X = FAM[xk], V = FAM[vk];
    if (xk === vk) return '';
    if (X.gen < 2) return X.word;
    return X.age > V.age ? (X.sex === 'm' ? 'abang' : 'kakak') : 'adik';
  }
  const roleEn = (xk, vk) => { const r = role(xk, vk); return r === 'adik' ? (FAM[xk].sex === 'm' ? 'younger brother' : 'younger sister') : EN[r]; };
  /** A kind reason why x is not the person t, seen from the child v. Never names t. */
  function explain(xk, tk, vk) {
    const X = FAM[xk], T = FAM[tk], V = FAM[vk];
    if (xk === vk) return g(`Ini ${V.name} sendiri.`, `This is ${V.name}.`);
    const rx = role(xk, vk), rt = role(tk, vk);
    if (X.gen === 2 && T.gen === 2) {
      if (rx === rt) return g(`${X.name} juga ${rx} ${V.name}, tetapi ${X.name} ${SEX[X.sex]}.`, `${X.name} is ${V.name}’s ${rx === 'adik' ? 'younger' : 'older'} sibling too, but ${X.name} is a ${kidEn(X)}.`);
      const xOld = X.age > V.age, tOld = T.age > V.age;
      if (xOld !== tOld) return xOld ? g(`${X.name} lebih tua daripada ${V.name}.`, `${X.name} is older than ${V.name}.`) : g(`${X.name} lebih muda daripada ${V.name}.`, `${X.name} is younger than ${V.name}.`);
      return g(`${X.name} ${SEX[X.sex]}. ${cap(rt)} ialah ${SEX[T.sex]}.`, `${X.name} is a ${kidEn(X)}. ${/^[aeiou]/.test(rt) ? 'An' : 'A'} ${rt} is a ${kidEn(T)}.`);
    }
    const base = X.gen === 2 ? [`${X.name} ialah ${rx} ${V.name}.`, `${X.name} is ${V.name}’s ${roleEn(xk, vk)}.`] : [`Ini ${rx} ${V.name}.`, `This is ${V.name}’s ${roleEn(xk, vk)}.`];
    let more;
    if (T.gen === 2) more = ['Cari seorang anak dalam keluarga ini.', 'Look for one of the children.'];
    else if (T.gen < X.gen) more = ['Cari orang yang lebih tua.', 'Look for someone older.'];
    else if (T.gen > X.gen) more = ['Cari orang yang lebih muda.', 'Look for someone younger.'];
    else more = T.sex === 'f' ? ['Cari seorang perempuan.', 'Look for a woman.'] : ['Cari seorang lelaki.', 'Look for a man.'];
    return g(`${base[0]} ${more[0]}`, `${base[1]} ${more[1]}`);
  }

  const HAIR_S = 'M-12 -67c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z';
  const HAIR_L = 'M-13 -64c0-12 7-18 13-18s13 6 13 18c-3-6-8-9-13-9s-10 3-13 9z';
  /** White hair and glasses for a grandparent, a walking stick for datuk. y0 is the head centre in local units. */
  const elderBits = (m, o, y0) => `<path class="klg-hair" transform="translate(0 ${y0 + 62})" d="${o.hair === 'long' ? HAIR_L : HAIR_S}"/>`
    + `<circle class="ink" cx="-4.6" cy="${y0}" r="3.8"/><circle class="ink" cx="4.6" cy="${y0}" r="3.8"/>`;
  /** Hair falling past the cheeks, so girls and women read at a glance. dy moves it down (a seated person). */
  const locks = (m, dy) => `<g transform="translate(0 ${dy})"><path class="${m.elder ? 'klg-hair' : 'dye'}" d="M-13.5 -66q-3.5 10-2 21h5q-1.5-9 0-17zM13.5 -66q3.5 10 2 21h-5q1.5-9 0-17z"/></g>`;
  function person(key, x, y, pose, z) {
    const m = FAM[key], k = +(m.k * (z || 1)).toFixed(3);
    const o = Object.assign(m.sex === 'f' ? { hair: 'long' } : {}, pose || {});
    let s = S.PERSON(x, y, k, o);
    if (m.sex === 'f' && !o.run) s += `<g transform="translate(${x} ${y}) scale(${k})"><path class="fill" d="M-12 -46h24l9 32h-42z"/><path class="ink" d="M-12 -42l-12 ${o.armUp ? -22 : 18}M12 -42l12 ${o.armUp2 ? -22 : 18}"/>${locks(m, 0)}</g>`;
    if (m.elder) s += `<g transform="translate(${x} ${y}) scale(${k})">${elderBits(m, o, -62)}${m.sex === 'm' && !o.armUp2 && !o.run ? '<path class="ink" d="M17 -27q7 -5 7 3V0"/>' : ''}</g>`;
    return s;
  }
  /** A person sitting on a seat at x, seatY, facing us, legs to the right. */
  function sitter(key, x, y, k, opt) {
    const m = FAM[key], o = Object.assign(m.sex === 'f' ? { hair: 'long' } : {}, opt || {});
    const hair = o.hair === 'long' ? HAIR_L : HAIR_S;
    return `<g transform="translate(${x} ${y}) scale(${k})"><circle class="paper" cx="0" cy="-48" r="13"/><path class="dye" transform="translate(0 14)" d="${hair}"/>`
      + '<circle class="dot" cx="-4.5" cy="-48" r="1.6"/><circle class="dot" cx="4.5" cy="-48" r="1.6"/><path class="ink" d="M-4 -42q4 3 8 0"/>'
      + `<path class="fill" d="M-12 -33h24l3 33h-30z"/><path class="ink" d="${o.hold ? 'M-12 -28l2 16M12 -28l-2 16' : 'M-12 -28l-6 22M12 -28l6 22'}M-6 0h22v26M6 0h22v26"/>`
      + (m.sex === 'f' ? locks(m, 14) : '') + (m.elder ? elderBits(m, o, -48) : '') + '</g>';
  }
  /** A speech bubble with its tail on the head at x, headY. */
  function bub(x, headY, txt) {
    const w = Math.max(56, Math.round(txt.length * 8.4 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 6, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${Math.round(headY - 4)}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="klg-say" x="${cx}" y="${y + 22}">${txt}</text>`;
  }
  /** Labels under one person: [first line, second line, class of second line]. */
  function labelsOf(key, o) {
    const m = FAM[key], L = o.labels || 'names';
    if (L === 'none') return ['', '', ''];
    const first = m.gen === 2 ? m.name : (L === 'all' || L === 'roles') ? (m.label || cap(m.word)) : '';
    if (L === 'roles' && m.gen === 2) { const r = role(key, o.view || 'siti'); return [first, r, 'klg-role']; }
    if (o.ages && m.gen === 2) return [first, `${m.age} tahun`, 'klg-sub'];
    return [first, '', ''];
  }
  /** The family row: people evenly spaced, labels under them, maybe a bubble. */
  function famSVG(keys, o) {
    o = o || {};
    const two = o.labels !== 'none' && (o.ages || o.labels === 'roles');
    const GY = o.labels === 'none' ? 160 : two ? 133 : 148;
    const z = o.zoom || 1;
    const slot = 320 / keys.length;
    const pos = keys.map((k, i) => ({ k, x: +(10 + slot * (i + 0.5)).toFixed(1) }));
    let s = `<line class="ground" x1="10" y1="${GY}" x2="330" y2="${GY}"/>${o.deco || ''}`;
    pos.forEach(({ k, x }) => { s += person(k, x, GY, (o.pose || {})[k], z); });
    pos.forEach(({ k, x }) => {
      const [a, b, cls] = labelsOf(k, o);
      if (a) s += `<text class="klg-name" x="${x}" y="${GY + 16}">${a}</text>`;
      if (b) s += `<text class="${cls}" x="${x}" y="${GY + 31}">${b}</text>`;
    });
    if (o.say) { const p = pos.find((q) => q.k === o.say[0]); if (p) s += bub(p.x, GY - 84 * FAM[p.k].k * z, o.say[1]); }
    return { svg: s, pos, GY, slot, z };
  }

  /* ---------- klg-keluarga: tap a person in the family ----------
     cfg: people (keys of FAM, at most 6 when tapping), view (the child whose
          family words we use, default siti), target (a key, or a list of keys),
          labels ('names': children only; 'all': grown ups too; 'roles'; 'none'),
          ages (ages under the children), wrong { key: 'message' }, say [key, text],
          pose { key: { armUp, armUp2 } }, zoom, static (a picture only), alt,
          pickView (Play: choose who you are). Free in Play or with no target. */
  S.widget('klg-keluarga', (host, cfg, ctx) => {
    const keys = (cfg.people || ['ayah', 'ibu', 'aina', 'amir', 'siti', 'adam']).filter((k) => FAM[k]);
    const kids = keys.filter((k) => FAM[k].gen === 2);
    let view = FAM[cfg.view] ? cfg.view : (kids.includes('siti') ? 'siti' : kids[0] || 'siti');
    const wrap = el('div', 'klg');
    const zoom = cfg.zoom || (keys.length <= 4 ? 1.2 : keys.length === 5 ? 1.1 : 1);
    const opts = () => ({ labels: cfg.labels || 'names', ages: cfg.ages, view, say: cfg.say, pose: cfg.pose, zoom, deco: cfg.deco });
    if (cfg.static) {
      wrap.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || 'Gambar keluarga')}">${famSVG(keys, opts()).svg}</svg>`;
      host.appendChild(wrap);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const targets = [].concat(cfg.target || []);
    const free = !!(ctx.free || cfg.free || !targets.length);
    const hide = !free && !!ctx.quiz;
    let sel = null, locked = false, settled = false;
    const shown = (k) => { const m = FAM[k]; return m.gen === 2 || cfg.labels === 'all' || cfg.labels === 'roles'; };
    const nameOf = (k) => { const m = FAM[k]; return m.gen === 2 ? m.name : (m.label || cap(m.word)); };
    const ariaOf = (k) => { const m = FAM[k]; if (shown(k)) return nameOf(k); return `${m.elder ? 'Orang tua' : 'Orang dewasa'}, ${SEX[m.sex]}`; };
    wrap.innerHTML = `${cfg.pickView ? `<div class="klg-row" role="group" aria-label="Kamu ialah"><small>Kamu ialah:</small>${kids.map((k) => `<button type="button" class="klg-chip" data-v="${k}" aria-pressed="false">${FAM[k].name}</button>`).join('')}</div>` : ''}<div class="klg-stage"><svg class="pic-svg" viewBox="0 0 340 172" role="img"></svg></div><div class="klg-line" aria-live="polite"></div>`;
    host.appendChild(wrap);
    const svg = wrap.querySelector('svg'), stage = wrap.querySelector('.klg-stage'), lineEl = wrap.querySelector('.klg-line');
    const lay = famSVG(keys, opts());
    lay.pos.forEach(({ k, x }) => {
      const top = Math.max(2, lay.GY - 84 * FAM[k].k * lay.z - 8);
      const b = el('button', 'klg-hit');
      b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', ariaOf(k));
      b.style.cssText = `left:${((x - lay.slot / 2 + 3) / 3.4).toFixed(2)}%;width:${((lay.slot - 6) / 3.4).toFixed(2)}%;top:${(top / 1.72).toFixed(2)}%;height:${((172 - top) / 1.72).toFixed(2)}%`;
      stage.appendChild(b);
    });
    const btns = [...stage.querySelectorAll('.klg-hit')];
    const chips = [...wrap.querySelectorAll('[data-v]')];
    /** The line of words: [Malay html, English]. */
    function words() {
      const V = FAM[view];
      if (free) {
        const you = cfg.pickView;
        const who = you ? 'kamu' : V.name, whoEn = you ? 'your' : `${V.name}’s`;
        if (!sel) return you ? [`Kamu ${V.name}. Tekan orang lain.`, `You are ${V.name}. Tap someone else.`] : ['Tekan seorang dalam gambar.', 'Tap a person in the picture.'];
        if (sel === view) return you ? [`Ini kamu, ${V.name}.`, `This is you, ${V.name}.`] : [`Ini ${V.name}.`, `This is ${V.name}.`];
        const X = FAM[sel], r = role(sel, view), en = roleEn(sel, view);
        if (X.gen < 2) return [`Ini ${hw(r)} ${who}.`, `This is ${whoEn} ${en}.`];
        const old = X.age > V.age;
        return [`${X.name} lebih ${old ? 'tua' : 'muda'} daripada ${who}. ${X.name} ${hw(r)} ${who}.`, `${X.name} is ${old ? 'older' : 'younger'} than ${you ? 'you' : V.name}. ${X.name} is ${whoEn} ${en}.`];
      }
      if (settled) {
        const t = targets.includes(sel) ? sel : targets[0], T = FAM[t];
        return T.gen === 2 ? [`${T.name} ialah ${hw(role(t, view))} ${V.name}.`, `${T.name} is ${V.name}’s ${roleEn(t, view)}.`] : [`Ini ${hw(role(t, view))} ${V.name}.`, `This is ${V.name}’s ${roleEn(t, view)}.`];
      }
      if (!sel) return ['Tekan seorang dalam gambar.', 'Tap a person in the picture.'];
      if (hide || !shown(sel)) return ['Kamu memilih seorang.', 'You chose a person.'];
      return [`Kamu memilih ${nameOf(sel)}.`, `You chose ${nameOf(sel)}.`];
    }
    function paint() {
      svg.innerHTML = famSVG(keys, opts()).svg;
      const [ms, en] = words();
      lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`;
      svg.setAttribute('aria-label', cfg.alt || plain(ms));
      btns.forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.k === sel)); b.disabled = locked; });
      chips.forEach((c) => { c.setAttribute('aria-pressed', String(c.dataset.v === view)); c.disabled = locked; });
    }
    wrap.addEventListener('click', (ev) => {
      if (locked) return;
      const c = ev.target.closest('[data-v]');
      if (c) { view = c.dataset.v; sel = null; S.sfx('tap'); paint(); ctx.changed(); return; }
      const b = ev.target.closest('.klg-hit');
      if (!b) return;
      sel = b.dataset.k; settled = false;
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      S.sfx('tap'); paint(); ctx.changed();
      if (S.pref('readAloud', false)) S.speak(plain(words()[0]));
    });
    keepEnter(wrap, '.klg-hit,.klg-chip');
    paint();
    const mark = (k, cls) => { const b = btns.find((x) => x.dataset.k === k); if (b) b.classList.add(cls); };
    return {
      speak: () => plain(words()[0]),
      ready: () => free || sel != null,
      check() {
        if (free) return { ok: true };
        if (targets.includes(sel)) { settled = true; paint(); mark(sel, 'right'); return { ok: true }; }
        mark(sel, 'wrong');
        return { ok: false, msg: (cfg.wrong && cfg.wrong[sel]) || explain(sel, targets[0], view) };
      },
      retry() { sel = null; settled = false; btns.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() { if (free) return; sel = targets[0]; settled = true; paint(); btns.forEach((x) => x.classList.remove('wrong')); mark(sel, 'right'); },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* =========================================================
     The home: things drawn with the middle of their bottom at 0,0
     ========================================================= */
  const THING = {
    katil: { en: 'bed', home: 'bilik tidur', w: 76, h: 40,
      svg: '<rect class="dye" x="-38" y="-40" width="8" height="40" rx="2"/><rect class="dye" x="32" y="-24" width="6" height="24" rx="2"/><rect class="fill" x="-30" y="-12" width="62" height="7"/><rect class="paper" x="-30" y="-22" width="62" height="10" rx="2"/><path class="klg-blk" d="M-12 -12v-12q0-5 5-5h34q5 0 5 5v12z"/><ellipse class="paper" cx="-21" cy="-25" rx="8" ry="4.5"/>' },
    bantal: { en: 'pillow', home: 'bilik tidur', w: 30, h: 16,
      svg: '<path class="paper" d="M-15 -8q0-8 8-8h14q8 0 8 8t-8 8h-14q-8 0-8-8z"/><path class="ink" d="M-6 -11q6 3 12 0" opacity=".6"/>' },
    almari: { en: 'wardrobe', home: 'bilik tidur', w: 28, h: 54,
      svg: '<rect class="fill" x="-14" y="-54" width="28" height="51" rx="2"/><path class="ink" d="M0 -54v51M-11 -3v3M11 -3v3"/><circle class="dot" cx="-3.5" cy="-28" r="1.8"/><circle class="dot" cx="3.5" cy="-28" r="1.8"/>' },
    'peti sejuk': { en: 'fridge', home: 'dapur', w: 30, h: 62,
      svg: '<rect class="paper" x="-15" y="-62" width="30" height="59" rx="3"/><path class="ink" d="M-15 -42h30M9 -56v8M9 -36v14M-11 -3v3M11 -3v3"/>' },
    periuk: { en: 'pot', home: 'dapur', w: 32, h: 22,
      svg: '<path class="dye" d="M-12 -16h24v12q0 4-4 4h-16q-4 0-4-4z"/><path class="fill" d="M-14 -16q14-8 28 0z"/><circle class="dot" cx="0" cy="-20" r="2"/><path class="ink" d="M-12 -11h-4M12 -11h4"/>' },
    kuali: { en: 'wok', home: 'dapur', w: 40, h: 12,
      svg: '<path class="fill" d="M-15 -11q15 18 30 0z"/><path class="ink" d="M15 -10l9 -3"/>' },
    pinggan: { en: 'plate', home: 'dapur', w: 32, h: 10,
      svg: '<ellipse class="paper" cx="0" cy="-5" rx="15" ry="5"/><ellipse class="ink" cx="0" cy="-5.5" rx="8.5" ry="2.4"/>' },
    sofa: { en: 'sofa', home: 'ruang tamu', w: 72, h: 34,
      svg: '<rect class="dye" x="-30" y="-34" width="60" height="18" rx="5"/><rect class="dye" x="-30" y="-20" width="60" height="12" rx="3"/><rect class="dye" x="-36" y="-26" width="10" height="20" rx="4"/><rect class="dye" x="26" y="-26" width="10" height="20" rx="4"/><path class="ink" d="M0 -32v12M-30 -6v6M30 -6v6"/>' },
    televisyen: { en: 'television', home: 'ruang tamu', w: 42, h: 34,
      svg: '<rect class="klg-scr" x="-21" y="-34" width="42" height="27" rx="3"/><path class="ink" d="M0 -7v5M-9 -1h18"/>' },
    sabun: { en: 'soap', home: 'bilik mandi', w: 22, h: 18,
      svg: '<rect class="paper" x="-10" y="-9" width="20" height="9" rx="4"/><circle class="ink" cx="-5" cy="-13" r="2.4"/><circle class="ink" cx="3" cy="-15.5" r="2"/>' },
    tuala: { en: 'towel', home: 'bilik mandi', w: 30, h: 36,
      svg: '<path class="ink" d="M-15 -34h30"/><rect class="dye" x="-10" y="-34" width="20" height="32" rx="2"/><rect class="paper" x="-10" y="-12" width="20" height="4"/>' },
    'berus gigi': { en: 'toothbrush', home: 'bilik mandi', w: 16, h: 32,
      svg: '<path class="ink" d="M1 -14l4 -13"/><path class="paper" d="M2.5 -32l6 2-2 5-6-2z"/><path class="paper" d="M-6 -14h12l-2 14h-8z"/>' },
  };
  const ROOMS = ['bilik tidur', 'bilik mandi', 'ruang tamu', 'dapur'];
  const RW = {
    'bilik tidur': { en: 'bedroom', use: ['tidur', 'sleep'] },
    'bilik mandi': { en: 'bathroom', use: ['mandi', 'have a bath'] },
    'ruang tamu': { en: 'living room', use: ['duduk dan berehat', 'sit and rest'] },
    dapur: { en: 'kitchen', use: ['memasak', 'cook'] },
  };
  const at = (name, x, y, s) => `<g transform="translate(${x} ${y})${s && s !== 1 ? ` scale(${s})` : ''}">${THING[name].svg}</g>`;
  const win = (x, y, night) => `<rect class="paper" x="${x}" y="${y}" width="26" height="22" rx="2"/>${night ? `<path class="kin" d="M${x + 16} ${y + 5}a6 6 0 1 0 4 10a5 5 0 1 1 -4 -10z"/>` : ''}<path class="ink" d="M${x + 13} ${y}v22M${x} ${y + 11}h26"/>`;
  /** Each room in local units: 148 wide, 88 high, the floor at y 88. */
  const ROOMBG = '<rect class="soft" x="2" y="82" width="144" height="6"/>';
  const FULL = {
    'bilik tidur': (o) => win(92, 26, o && o.night) + at('katil', 46, 88) + at('almari', 128, 88),
    'bilik mandi': () => '<path class="ink" d="M10 0v12h10"/><path class="fill" d="M14 12h14l-2 5h-10z"/><path class="ink" d="M17 21l-2 9M21 21v11M25 21l2 9" opacity=".7"/>'
      + at('tuala', 56, 74) + '<rect class="paper" x="98" y="26" width="26" height="26" rx="5"/><path class="ink" d="M104 34l7 -5" opacity=".6"/>'
      + '<rect class="fill" x="107" y="62" width="8" height="26"/><path class="fill" d="M92 56h38l-5 8h-28z"/>' + at('berus gigi', 101, 56, 0.8) + at('sabun', 121, 56, 0.8),
    'ruang tamu': (o) => win(32, 24) + at('sofa', 44, 88) + '<rect class="fill" x="98" y="68" width="44" height="20" rx="2"/><path class="ink" d="M120 68v20"/>'
      + at('televisyen', 120, 68) + (o && o.tvOn ? '<circle class="kin" cx="112" cy="-26" r="4" transform="translate(0 68)"/><path class="dye" d="M101 -11l9-9 6 5 6-6 12 10z" transform="translate(0 68)"/>' : ''),
    dapur: () => at('peti sejuk', 24, 88) + '<rect class="fill" x="52" y="60" width="92" height="28"/><rect class="paper" x="50" y="56" width="96" height="5" rx="1"/><path class="ink" d="M98 64v22M62 72h6M128 72h6"/>'
      + at('periuk', 78, 56) + at('kuali', 118, 56, 0.9),
  };
  /** Where things go in a bare room: one in the middle, two side by side, or four in a row. */
  function spots(list) {
    const n = list.length;
    const xs = n <= 1 ? [74] : n === 2 ? [44, 106] : [22, 56, 92, 126];
    const fit = n <= 1 ? [100, 60, 1.2] : n === 2 ? [58, 56, 1] : [32, 48, 0.9];
    return list.map((name, i) => { const t = THING[name]; const s = Math.min(fit[2], fit[0] / t.w, fit[1] / t.h); return at(name, xs[Math.min(i, 3)], 88, +s.toFixed(3)); }).join('');
  }
  const RX = { 'bilik tidur': [22, 51], 'bilik mandi': [170, 51], 'ruang tamu': [22, 140], dapur: [170, 140] };
  const pill = (x, y, t, cls) => { const w = Math.round(t.length * (cls === 'klg-lab2' ? 6.6 : 7.8) + 16); return `<rect class="paper" x="${x - w / 2}" y="${y - 9}" width="${w}" height="18" rx="9"/><text class="${cls || 'klg-lab'}" x="${x}" y="${y + 4.5}">${t}</text>`; };
  /** The cut away house, 340 by 236. o: full (draw what is in each room), labels (list of rooms to name),
      place { room: [things] }, people { room: svg in room units }, night, tvOn. */
  function houseSVG(o) {
    o = o || {};
    let s = '<path class="dye" d="M8 52L170 8L332 52Z"/><rect class="klg-wall" x="22" y="50" width="296" height="178"/>';
    ROOMS.forEach((r) => {
      const [x, y] = RX[r];
      s += `<g transform="translate(${x} ${y})">${ROOMBG}${o.full ? FULL[r](o) : ''}${spots((o.place && o.place[r]) || [])}${(o.people && o.people[r]) || ''}</g>`;
    });
    s += '<path class="klg-floor" d="M22 139.5H318M170 50V228"/><rect class="klg-floor" x="22" y="50" width="296" height="178"/><line class="ground" x1="6" y1="229" x2="334" y2="229"/>';
    (o.labels || []).forEach((r) => { const [x, y] = RX[r]; s += pill(x + 74, y + 13, r); });
    return s;
  }
  /** One room, filling a 340 by 172 picture, with optional people in picture units. */
  const roomScene = (r, extra, o) => `<g class="klg-k" transform="translate(33 4) scale(1.85)"><rect class="klg-wall" x="0" y="0" width="148" height="88"/>${ROOMBG}${FULL[r](o)}</g>${extra || ''}<line class="ground" x1="12" y1="167" x2="328" y2="167"/>`;
  const iconSVG = (name) => { const t = THING[name]; return `<svg class="pic-svg" viewBox="${-t.w / 2 - 3} ${-t.h - 3} ${t.w + 6} ${t.h + 6}" aria-hidden="true"><g class="klg-k">${t.svg}</g></svg>`; };

  /* ---------- klg-rumah: the cut away house ----------
     cfg: mode 'lihat' (tap every room to hear its name; ready when all four are seen),
               'bilik' (tap the room named: target; names hidden until checked),
               'letak' (put thing in its room: target), 'buat' (who, act [Malay, English, English base];
               send the person to the room: target), or 'free' (Play: furnish the house with things).
          target, thing, who, act, things (for free), wrong { room: 'message' }, static, labels, alt. */
  S.widget('klg-rumah', (host, cfg, ctx) => {
    const wrap = el('div', 'klg');
    if (cfg.static) {
      wrap.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 236" role="img" aria-label="${esc(cfg.alt || 'Gambar rumah')}">${houseSVG({ full: true, labels: cfg.labels === false ? [] : ROOMS })}</svg>`;
      host.appendChild(wrap);
      return { ready: () => true, check: () => ({ ok: true }) };
    }
    const free = !!(ctx.free || cfg.free || cfg.mode === 'free' || (!cfg.target && cfg.mode !== 'lihat'));
    const mode = free ? 'free' : (cfg.mode || 'bilik');
    const things = (cfg.things || ['katil', 'bantal', 'peti sejuk', 'periuk', 'sofa', 'televisyen', 'sabun', 'tuala']).filter((t) => THING[t]);
    const hide = mode === 'bilik';
    let sel = null, pick = null, locked = false, settled = false, msg = null;
    const seen = new Set();
    const placed = {};
    const who = FAM[cfg.who] || FAM.ibu, act = cfg.act || ['memasak', 'cooks', 'cook'];
    let tray = '';
    if (mode === 'letak') tray = `<div class="klg-thing">${iconSVG(cfg.thing)}<b>${cfg.thing}</b></div>`;
    else if (mode === 'buat') tray = `<div class="klg-thing"><svg class="pic-svg" viewBox="-22 -88 44 92" aria-hidden="true">${person(cfg.who in FAM ? cfg.who : 'ibu', 0, 0, {}, 1 / who.k)}</svg><b>${who.name} ${act[0]}.</b></div>`;
    else if (mode === 'free') tray = `<div class="klg-row" role="group" aria-label="Benda">${things.map((t) => `<button type="button" class="klg-chip" data-t="${t}" aria-pressed="false">${iconSVG(t)}<span>${t}</span></button>`).join('')}</div>`;
    wrap.innerHTML = `${tray}<div class="klg-stage"><svg class="pic-svg" viewBox="0 0 340 236" role="img"></svg>${ROOMS.map((r) => { const [x, y] = RX[r]; return `<button type="button" class="klg-hit room" data-r="${r}" aria-pressed="false" style="left:${((x + 3) / 3.4).toFixed(2)}%;top:${((y + 3) / 2.36).toFixed(2)}%;width:${(142 / 3.4).toFixed(2)}%;height:${(82 / 2.36).toFixed(2)}%"></button>`; }).join('')}</div><div class="klg-line" aria-live="polite"></div>${mode === 'free' ? '<div class="klg-row"><button type="button" class="klg-chip quiet" data-reset>Kosongkan rumah</button></div>' : ''}`;
    host.appendChild(wrap);
    const svg = wrap.querySelector('svg.pic-svg[role=img]'), lineEl = wrap.querySelector('.klg-line');
    const btns = [...wrap.querySelectorAll('.klg-hit')], chips = [...wrap.querySelectorAll('[data-t]')];
    const T = (t) => THING[t];
    /** Rooms whose names show now. */
    function named() {
      if (mode === 'lihat') return ROOMS.filter((r) => seen.has(r));
      if (mode === 'bilik') return ROOMS.filter((r) => seen.has(r) || (settled && r === cfg.target));
      return ROOMS;
    }
    function words() {
      if (msg) return msg;
      if (mode === 'lihat') {
        if (!sel) return ['Tekan setiap bilik.', 'Tap each room.'];
        const u = RW[sel].use;
        const left = 4 - seen.size;
        return [`Ini ${hw(sel)}. Kita ${u[0]} di ${sel}.${left ? ` Tekan bilik lain.` : ''}`, `This is the ${RW[sel].en}. We ${u[1]} here.${left ? ' Tap another room.' : ''}`];
      }
      if (mode === 'bilik') {
        if (settled) return [`Ini ${hw(cfg.target)}.`, `This is the ${RW[cfg.target].en}.`];
        return sel ? ['Kamu memilih satu bilik.', 'You chose a room.'] : ['Tekan satu bilik.', 'Tap a room.'];
      }
      if (mode === 'letak') {
        if (!sel) return ['Tekan satu bilik.', 'Tap a room.'];
        return [`${cap(cfg.thing)} di ${hw(sel)}.`, `The ${T(cfg.thing).en} is in the ${RW[sel].en}.`];
      }
      if (mode === 'buat') {
        if (!sel) return ['Tekan satu bilik.', 'Tap a room.'];
        return [`${who.name} ${act[0]} di ${hw(sel)}.`, `${who.name} ${act[1]} in the ${RW[sel].en}.`];
      }
      if (pick) return [`Kamu memilih ${hw(pick)}. Sekarang tekan satu bilik.`, `You chose the ${T(pick).en}. Now tap a room.`];
      return ['Tekan satu benda. Kemudian tekan satu bilik.', 'Tap a thing. Then tap a room.'];
    }
    function paint() {
      const place = {}; const people = {};
      if (mode === 'free') things.forEach((t) => { if (placed[t]) (place[placed[t]] = place[placed[t]] || []).push(t); });
      if (mode === 'letak' && sel) place[sel] = [cfg.thing];
      if (mode === 'buat' && sel) people[sel] = person(cfg.who in FAM ? cfg.who : 'ibu', 74, 88, {}, 0.66 / who.k);
      const full = mode === 'lihat' || mode === 'bilik';
      svg.innerHTML = houseSVG({ full, labels: named(), place, people });
      const [ms, en] = words();
      lineEl.innerHTML = `<span>${ms}</span><span class="gloss">${en}</span>`;
      svg.setAttribute('aria-label', cfg.alt || plain(ms));
      const nm = named();
      btns.forEach((b) => {
        const r = b.dataset.r;
        b.setAttribute('aria-pressed', String(mode !== 'free' && mode !== 'lihat' && r === sel));
        b.setAttribute('aria-label', nm.includes(r) ? r : 'Satu bilik');
        b.disabled = locked;
      });
      chips.forEach((c) => { c.setAttribute('aria-pressed', String(c.dataset.t === pick)); c.classList.toggle('placed', !!placed[c.dataset.t]); });
    }
    function say() { if (S.pref('readAloud', false)) S.speak(plain(words()[0])); }
    wrap.addEventListener('click', (ev) => {
      if (locked) return;
      if (ev.target.closest('[data-reset]')) { Object.keys(placed).forEach((k) => delete placed[k]); pick = null; msg = ['Rumah sudah kosong. Tekan satu benda.', 'The house is empty. Tap a thing.']; S.sfx('tap'); paint(); say(); return; }
      const c = ev.target.closest('[data-t]');
      if (c) { pick = pick === c.dataset.t ? null : c.dataset.t; msg = null; S.sfx('tap'); paint(); say(); return; }
      const b = ev.target.closest('.klg-hit'); if (!b) return;
      const r = b.dataset.r;
      msg = null; settled = false;
      btns.forEach((x) => x.classList.remove('right', 'wrong'));
      if (mode === 'free') {
        if (!pick) msg = ['Tekan satu benda dahulu.', 'Tap a thing first.'];
        else {
          const t = pick; placed[t] = r; pick = null;
          const home = T(t).home === r;
          msg = home ? [`${cap(t)} di ${hw(r)}.`, `The ${T(t).en} is in the ${RW[r].en}.`]
            : [`${cap(t)} di ${hw(r)}. Adakah ${t} biasanya di ${r}?`, `The ${T(t).en} is in the ${RW[r].en}. Does the ${T(t).en} usually go there?`];
          if (things.every((x) => placed[x] === T(x).home)) msg = [`${msg[0]} Semua benda sudah di tempatnya.`, `${msg[1]} Everything is in its place.`];
        }
      } else {
        sel = r;
        if (mode === 'lihat') seen.add(r);
      }
      S.sfx('tap'); paint(); ctx.changed(); say();
    });
    keepEnter(wrap, '.klg-hit,.klg-chip');
    paint();
    const mark = (r, cls) => { const b = btns.find((x) => x.dataset.r === r); if (b) b.classList.add(cls); };
    return {
      speak: () => plain(words()[0]),
      ready: () => (mode === 'free' ? true : mode === 'lihat' ? seen.size === 4 : sel != null),
      check() {
        if (mode === 'free' || mode === 'lihat') return { ok: true };
        if (sel === cfg.target) { settled = true; paint(); mark(sel, 'right'); return { ok: true }; }
        if (mode === 'bilik') { seen.add(sel); paint(); }
        mark(sel, 'wrong');
        if (cfg.wrong && cfg.wrong[sel]) return { ok: false, msg: cfg.wrong[sel] };
        const u = RW[sel].use, re = RW[sel].en;
        if (mode === 'bilik') return { ok: false, msg: g(`Ini ${sel}. Kita ${u[0]} di ${sel}.`, `This is the ${re}. We ${u[1]} here.`) };
        if (mode === 'letak') return { ok: false, msg: g(`${cap(cfg.thing)} di ${sel}? Kita ${u[0]} di ${sel}.`, `The ${T(cfg.thing).en} in the ${re}? We ${u[1]} in the ${re}.`) };
        return { ok: false, msg: g(`Kita ${u[0]} di ${sel}. Di manakah kita ${act[0]}?`, `We ${u[1]} in the ${re}. Where do we ${act[2]}?`) };
      },
      retry() { if (mode !== 'lihat') sel = null; settled = false; msg = null; btns.forEach((x) => x.classList.remove('right', 'wrong')); paint(); },
      reveal() {
        if (mode === 'free') return;
        if (mode === 'lihat') { ROOMS.forEach((r) => seen.add(r)); sel = sel || 'dapur'; paint(); return; }
        sel = cfg.target; settled = true; msg = null; paint();
        btns.forEach((x) => x.classList.remove('wrong')); mark(sel, 'right');
      },
      lock(on) { locked = !!on; paint(); },
      destroy() {},
    };
  });

  /* ---------- klg-benda: a row of things with their names (a picture only) ----------
     cfg: items (keys of THING), labels (false to hide the names), alt. */
  S.widget('klg-benda', (host, cfg) => {
    const items = (cfg.items || []).filter((n) => THING[n]);
    const N = Math.max(1, items.length), slot = 320 / N;
    let s = '<line class="ground" x1="10" y1="132" x2="330" y2="132"/>';
    items.forEach((n, i) => {
      const t = THING[n], x = 10 + slot * (i + 0.5);
      const k = Math.min(1.7, (slot - 16) / t.w, 100 / t.h);
      s += `<g class="klg-k" transform="translate(${x.toFixed(1)} 132) scale(${k.toFixed(3)})">${t.svg}</g>`;
      if (cfg.labels !== false) s += `<text class="klg-big" x="${x.toFixed(1)}" y="156">${n}</text>`;
    });
    const w = el('div', 'nw');
    w.innerHTML = `<svg class="pic-svg" viewBox="0 0 340 172" role="img" aria-label="${esc(cfg.alt || items.join(', '))}">${s}</svg>`;
    host.appendChild(w);
    return { ready: () => true, check: () => ({ ok: true }) };
  });

  /* =========================================================
     Scenes
     ========================================================= */
  const KIDS = ['aina', 'amir', 'siti', 'adam'];
  const ketupat = (x) => `<path class="ink" d="M${x} 0v8"/><path class="kin" d="M${x} 8l11 13-11 13-11-13z"/><path class="ink" d="M${x - 5} 15l11 13M${x + 5} 15l-11 13M${x - 3} 34l-4 8M${x + 3} 34l4 8"/>`;
  S.scene('klg-keluarga', famSVG(['datuk', 'nenek', 'ayah', 'ibu', 'aina', 'amir', 'siti', 'adam'], { labels: 'all', say: ['siti', 'Ini keluarga saya.'] }).svg);
  S.scene('klg-datuk', famSVG(['siti', 'datuk'], { labels: 'names', zoom: 1.15, say: ['siti', '…'], pose: { siti: { armUp2: true } } }).svg);
  S.scene('klg-umur', famSVG(KIDS, { labels: 'names', ages: true, zoom: 1.2 }).svg);
  S.scene('klg-peranan', famSVG(KIDS, { labels: 'roles', view: 'siti', zoom: 1.2 }).svg);
  S.scene('klg-cerita', famSVG(KIDS, { labels: 'names', ages: true, zoom: 1.2, say: ['siti', '…'] }).svg);
  S.scene('klg-adam', famSVG(KIDS, { labels: 'names', ages: true, zoom: 1.2, say: ['adam', 'Siti … saya.'] }).svg);
  S.scene('klg-raya', famSVG(['ayah', 'rahman', 'siti', 'ibu', 'zainab'], { labels: 'all', zoom: 1.1, deco: ketupat(20) + ketupat(320) }).svg);
  S.scene('klg-btidur', roomScene('bilik tidur'));
  S.scene('klg-bdapur', roomScene('dapur'));
  S.scene('klg-bmandi', roomScene('bilik mandi'));
  S.scene('klg-masak', roomScene('dapur', person('ibu', 222, 167, { armUp: true }, 1.08)
    + '<path class="ink" d="M170 58q-5-7 0-14t0-14M184 58q-5-7 0-14t0-14" opacity=".6"/>'));
  S.scene('klg-tidur', roomScene('bilik tidur', '<circle class="paper" cx="80" cy="110" r="13"/><path class="dye" d="M68 105c2-9 8-13 12-13s10 4 12 13c-4-4-8-5-12-5s-8 1-12 5z"/>'
    + '<path class="ink" d="M73 112q2.5 2 5 0M82 112q2.5 2 5 0"/><path class="klg-blk" d="M94 128q8-22 34-20q30 2 48 20z"/>'
    + '<text class="klg-z" x="104" y="84">Z</text><text class="klg-z" x="118" y="70" style="font-size:14px">z</text><text class="klg-z" x="130" y="58" style="font-size:12px">z</text>', { night: true }));
  S.scene('klg-tv', roomScene('ruang tamu', sitter('ayah', 112, 132, 1.1), { tvOn: true }));
  S.scene('klg-baca', roomScene('ruang tamu', sitter('datuk', 112, 132, 1.1, { hold: true })
    + '<rect class="paper" x="94" y="94" width="36" height="28" rx="2"/><path class="ink" d="M112 94v28M98 101h10M98 107h10M98 113h10M116 101h10M116 107h10M116 113h10" opacity=".7"/>'));
  S.scene('klg-gigi', roomScene('bilik mandi', person('siti', 176, 167, { armUp2: true }, 1.35)
    + '<path class="ink" d="M199 101l-12 12"/><path class="paper" d="M184 110l5 5-3 3-5-5z"/>'));
  S.scene('klg-tetamu', roomScene('ruang tamu', sitter('ayah', 88, 132, 1) + sitter('rahman', 142, 132, 1)));
  S.scene('klg-rumah', `<g class="klg-k" transform="translate(${((340 - 340 * 172 / 236) / 2).toFixed(1)} 0) scale(${(172 / 236).toFixed(4)})">${houseSVG({ full: true })}</g>`
    + ROOMS.map((r) => { const [x, y] = RX[r], k = 172 / 236, dx = (340 - 340 * k) / 2; return pill(+(dx + (x + 74) * k).toFixed(1), +((y + 10) * k).toFixed(1), r, 'klg-lab2'); }).join(''));

  const FAMILY = pic('klg-keluarga', 'Keluarga Siti: datuk, nenek, ayah, ibu, Aina, Amir, Siti dan Adam. Siti berkata: Ini keluarga saya.');
  const UMUR = pic('klg-umur', 'Aina berumur 12 tahun, Amir 10 tahun, Siti 7 tahun dan Adam 3 tahun.');
  const PERANAN = pic('klg-peranan', 'Aina kakak Siti. Amir abang Siti. Adam adik Siti.');
  const RUMAH = { type: 'klg-rumah', static: true, alt: 'Rumah Siti: bilik tidur, bilik mandi, ruang tamu dan dapur.' };
  const HOUSE = pic('klg-rumah', 'Rumah dengan bilik tidur, bilik mandi, ruang tamu dan dapur.');
  const FAMWORDS = ['ayah', 'bapa', 'ibu', 'emak', 'datuk', 'nenek', 'abang', 'kakak', 'adik'];

  window.Studio.topic({
    id: 'b-keluarga', subject: 'malay', title: 'Keluarga dan rumah',
    unit: 'Kosa kata',
    blurb: g('Kenali kata untuk ahli keluarga, bilik di rumah dan benda di dalamnya. Bercerita tentang keluarga dan rumah kamu.', 'Learn the Malay words for your family, the rooms at home and the things in them. Then tell about your own family and home.'),
    badge: { name: 'Sayang keluarga', glyph: 'hill' },
    lessons: [
      {
        id: 'keluarga', title: 'Keluarga saya', mins: 5,
        goal: g('Kenali datuk, nenek, ayah dan ibu, dan sebut ibu saya dengan betul.', 'Know datuk, nenek, ayah and ibu, and say “ibu saya” the right way round.'),
        screens: [
          { type: 'number', fig: FAMILY,
            text: g('Ini keluarga Siti.', 'This is Siti’s family.'),
            ask: g('Ada berapa orang dalam keluarga Siti?', 'How many people are in Siti’s family?'),
            answer: 8,
            wrong: { 7: g('Adakah kamu mengira Siti juga? Siti pun ahli keluarga itu.', 'Did you count Siti too? Siti is in the family as well.') },
            hint: g('Kira setiap orang dalam gambar, seorang demi seorang.', 'Count every person in the picture, one at a time.'),
            why: g('Ada lapan orang: datuk, nenek, ayah, ibu, Aina, Amir, Siti dan Adam.', 'There are eight people. Siti counts too.') },
          { type: 'say', title: 'Keluarga Siti', fig: FAMILY,
            text: g(`Ini ${term('keluarga')} Siti. Ada ${term('datuk')} dan ${term('nenek')}. Ada ${term('ayah')} dan ${term('ibu')}. Ada empat orang anak.`, 'This is Siti’s family: Grandpa and Grandma, Dad and Mum, and four children.') },
          { type: 'widget', ask: g('Tekan nenek Siti.', 'Tap Siti’s grandmother.'),
            widget: { type: 'klg-keluarga', people: ['nenek', 'ayah', 'siti', 'ibu', 'datuk'], view: 'siti', target: 'nenek' },
            hint: g('Nenek perempuan, dan lebih tua daripada ibu.', 'A nenek is a woman, and older than Mum.'),
            why: g('Nenek ialah ibu kepada ayah atau ibu Siti. Rambut nenek putih.', 'Nenek is the mother of Siti’s dad or mum. Her hair is white.') },
          { type: 'widget', fig: pic('klg-datuk', 'Siti menunjuk ke arah datuknya. Datuk berambut putih, memakai cermin mata dan memegang tongkat.'),
            ask: g('Siti bercakap tentang orang ini. Bina ayat Siti.', 'Siti is talking about this man. Build what Siti says.'),
            widget: { type: 'build', words: ['Ini', 'datuk', 'saya', '.'], extra: ['ayah'],
              hint: g('Kita menyebut buku saya, bukan saya buku.', 'We say “buku saya” (my book), not “saya buku”.'),
              wrong: { ayah: g('Lihat rambutnya yang putih dan tongkatnya. Dia lebih tua daripada ayah.', 'Look at his white hair and his walking stick. He is older than Dad.') } },
            why: g('“Ini datuk saya.” Datuk ialah ayah kepada ayah atau ibu.', 'Datuk is the father of your dad or mum.') },
          { type: 'choice', text: g('Siti bercakap tentang ibunya.', 'Siti is talking about her mum.'),
            ask: g('Yang manakah betul?', 'Which one is right?'),
            options: ['ibu saya', 'saya ibu'], answer: 0, cols: true,
            wrong: { 1: g('Saya ibu bermaksud saya seorang ibu. Siti bukan seorang ibu.', '“Saya ibu” means “I am a mother”. Siti is not a mother.') },
            hint: g('Kita menyebut buku saya, bukan saya buku.', 'We say “buku saya” (my book), not “saya buku”.'),
            why: g('Ibu saya. Kata saya datang selepas ibu, seperti buku saya.', '“Ibu saya” means my mum. Saya comes after the family word.') },
          { type: 'sort', text: g('Ada kata lain untuk ayah dan ibu. Bapa sama dengan ayah. Emak sama dengan ibu.', 'There are other words for Dad and Mum. Bapa means the same as ayah. Emak means the same as ibu.'),
            ask: g('Lelaki atau perempuan?', 'A man or a woman?'), bins: ['Lelaki', 'Perempuan'],
            items: [['ayah', 0], ['emak', 1], ['bapa', 0], ['nenek', 1], ['datuk', 0], ['ibu', 1]],
            hint: g('Baca ayat di atas sekali lagi. Bapa sama dengan siapa? Emak sama dengan siapa?', 'Read the sentences above again. Who is bapa the same as? Who is emak the same as?'),
            why: g('Ayah, bapa dan datuk lelaki. Ibu, emak dan nenek perempuan.', 'Ayah, bapa and datuk are men. Ibu, emak and nenek are women.') },
          { type: 'widget', text: g('Ini keluarga Amin. Amin memanggil ayahnya bapa, dan ibunya emak.', 'This is Amin’s family. Amin calls his dad bapa, and his mum emak.'),
            ask: g('Tekan emak Amin.', 'Tap Amin’s mum.'),
            widget: { type: 'klg-keluarga', people: ['opah', 'bapa', 'amin', 'emak'], view: 'amin', target: 'emak' },
            hint: g('Emak sama dengan ibu.', 'Emak means the same as ibu.'),
            why: g('Emak sama dengan ibu. Emak Amin perempuan, dan lebih muda daripada nenek.', 'Emak means mum. Amin’s mum is a woman, younger than his grandma.') },
          { type: 'write', text: g('Sekarang ceritakan tentang keluarga kamu.', 'Now tell about your own family.'),
            ask: g('Siapakah ahli keluarga kamu? Lengkapkan ayat.', 'Who is in your family? Finish the sentence.'),
            starter: 'Ahli keluarga saya ialah', min: 2, need: [FAMWORDS],
            short: g('Tulis dua atau tiga ahli keluarga kamu.', 'Write two or three people in your family.'),
            example: 'Ahli keluarga saya ialah ayah, ibu, kakak dan saya.',
            hint: g('Siapakah yang tinggal bersama kamu di rumah?', 'Who lives with you at home?'),
            why: g('Kamu menulis kata untuk ahli keluarga, seperti ayah, ibu dan nenek.', 'You wrote family words, like ayah, ibu and nenek.') },
        ],
        takeaways: [
          g('Datuk dan nenek ialah ibu bapa kepada ayah atau ibu kita.', 'Grandpa and Grandma are the parents of our dad or mum.'),
          g('Bapa sama dengan ayah. Emak sama dengan ibu.', 'Bapa means ayah. Emak means ibu.'),
          g('Kita menyebut ibu saya, bukan saya ibu.', 'We say “ibu saya”, not “saya ibu”.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: siapakah datuk dan nenek?', 'In your own words: who are datuk and nenek?'),
          ref: g('Datuk dan nenek ialah ibu bapa kepada ayah atau ibu kita. Datuk lelaki, dan nenek perempuan.', 'Datuk and nenek are the parents of our dad or mum. Datuk is a man, and nenek is a woman.') },
      },
      {
        id: 'tua', title: 'Siapa lebih tua?', mins: 5,
        goal: g('Gunakan abang, kakak dan adik. Siapakah yang lebih tua, dan siapakah yang lebih muda?', 'Use abang, kakak and adik. Who is older, and who is younger?'),
        screens: [
          { type: 'multi', fig: UMUR,
            ask: g('Siapakah yang lebih tua daripada Siti? Pilih semua.', 'Who is older than Siti? Choose all of them.'),
            options: ['Aina', 'Amir', 'Adam'], answers: [0, 1], cols: true,
            hint: g('Lihat umur di bawah nama. Siti berumur 7 tahun.', 'Look at the ages under the names. Siti is 7.'),
            why: g('Aina berumur 12 tahun dan Amir berumur 10 tahun. Mereka lebih tua daripada Siti. Adam lebih muda.', 'Aina is 12 and Amir is 10, so they are older than Siti. Adam is younger.') },
          { type: 'say', title: 'Abang dan kakak', fig: PERANAN,
            text: g(`Amir lelaki dan lebih tua daripada Siti. Amir ${term('abang')} Siti. Aina perempuan dan lebih tua. Aina ${term('kakak')} Siti.`, 'Amir is a boy and older than Siti, so he is her abang (older brother). Aina is a girl and older, so she is her kakak (older sister).') },
          { type: 'widget', ask: g('Tekan abang Siti.', 'Tap Siti’s older brother.'),
            widget: { type: 'klg-keluarga', people: ['adam', 'aina', 'siti', 'ayah', 'amir'], view: 'siti', target: 'amir', ages: true, labels: 'all' },
            hint: g('Abang lelaki, dan lebih tua daripada Siti.', 'An abang is a boy, and older than Siti.'),
            why: g('Amir lelaki dan berumur 10 tahun. Dia lebih tua daripada Siti, jadi Amir abang Siti.', 'Amir is a boy and he is 10. He is older than Siti, so he is her abang.') },
          { type: 'choice', text: g('Aina berumur 12 tahun. Siti berumur 7 tahun.', 'Aina is 12. Siti is 7.'),
            ask: g('“Aina … saya,” kata Siti. Pilih kata yang betul.', '“Aina is my …,” says Siti. Choose the right word.'),
            options: ['kakak', 'abang', 'adik'], answer: 0, cols: true,
            wrong: { 1: g('Abang untuk lelaki. Aina perempuan.', 'Abang is for a boy. Aina is a girl.'),
              2: g('Adik lebih muda. Siapakah yang lebih tua, Aina atau Siti?', 'An adik is younger. Who is older, Aina or Siti?') },
            hint: g('Aina perempuan. Adakah dia lebih tua atau lebih muda daripada Siti?', 'Aina is a girl. Is she older or younger than Siti?'),
            why: g('Aina perempuan dan lebih tua daripada Siti. Jadi Aina kakak Siti.', 'Aina is a girl and older than Siti, so she is Siti’s kakak.') },
          { type: 'say', title: 'Adik', fig: PERANAN,
            text: g(`Adam lebih muda daripada Siti. Adam ${term('adik')} Siti. Kata adik untuk lelaki dan juga perempuan.`, 'Adam is younger than Siti, so he is her adik. Adik is for younger boys and girls.') },
          { type: 'sort', ask: g('Lebih tua atau lebih muda daripada saya?', 'Older or younger than me?'), bins: ['Lebih tua', 'Lebih muda'],
            items: [['abang', 0], ['adik lelaki', 1], ['kakak', 0], ['adik perempuan', 1], ['nenek', 0]],
            hint: g('Fikirkan Amir, Aina dan Adam. Siapakah yang lebih muda daripada Siti?', 'Think of Amir, Aina and Adam. Who is younger than Siti?'),
            why: g('Abang, kakak dan nenek lebih tua daripada kita. Adik lelaki dan adik perempuan lebih muda.', 'Abang, kakak and nenek are older than us. A younger brother or sister is younger.') },
          { type: 'widget', fig: pic('klg-cerita', 'Siti bercakap. Aina 12 tahun, Amir 10 tahun, Siti 7 tahun, Adam 3 tahun.'),
            ask: g('Siti bercerita tentang Adam. Bina ayat Siti.', 'Siti tells about Adam. Build what Siti says.'),
            widget: { type: 'build', words: ['Adik', 'saya', 'berumur', 'tiga', 'tahun', '.'], extra: ['Abang'],
              hint: g('Mulakan dengan siapa, kemudian umurnya.', 'Start with who, then the age.'),
              wrong: { Abang: g('Adam lebih muda daripada Siti. Abang lebih tua.', 'Adam is younger than Siti. An abang is older.') } },
            why: g('“Adik saya berumur tiga tahun.” Adam adik Siti, dan dia berumur tiga tahun.', 'Adam is Siti’s adik, and he is three.') },
          { type: 'choice', fig: pic('klg-adam', 'Adam bercakap tentang Siti. Adam berkata: Siti … saya.'),
            text: g('Sekarang Adam pula yang bercakap.', 'Now it is Adam who is speaking.'),
            ask: g('“Siti … saya,” kata Adam. Pilih kata yang betul.', '“Siti is my …,” says Adam. Choose the right word.'),
            options: ['kakak', 'adik', 'abang'], answer: 0, cols: true,
            wrong: { 1: g('Siti adik kepada Amir. Tetapi siapakah yang lebih tua, Siti atau Adam?', 'Siti is Amir’s adik. But who is older, Siti or Adam?'),
              2: g('Abang untuk lelaki. Siti perempuan.', 'Abang is for a boy. Siti is a girl.') },
            hint: g('Lihat umur Siti dan umur Adam.', 'Look at Siti’s age and Adam’s age.'),
            why: g('Siti lebih tua daripada Adam. Jadi kepada Adam, Siti ialah kakak.', 'Siti is older than Adam, so to Adam, Siti is kakak.') },
          { type: 'choice', fig: pic('klg-raya', 'Hari Raya. Ayah, Rahman, Siti, ibu dan Zainab. Ada ketupat.'),
            text: g('Hari Raya. Rahman ialah adik lelaki ayah. Zainab ialah kakak ibu.', 'It is Hari Raya. Rahman is Dad’s younger brother. Zainab is Mum’s older sister.'),
            ask: g('Siti memanggil Rahman …', 'Siti calls Rahman …'),
            options: ['pak cik', 'abang', 'datuk'], answer: 0, cols: true,
            wrong: { 1: g('Rahman adik kepada ayah, bukan anak ayah. Abang Siti ialah Amir.', 'Rahman is Dad’s brother, not Dad’s son. Siti’s abang is Amir.'),
              2: g('Datuk ialah ayah kepada ayah. Rahman adik ayah.', 'Datuk is Dad’s father. Rahman is Dad’s brother.') },
            hint: g('Rahman ialah adik lelaki ayah. Ada kata khas untuknya.', 'Rahman is Dad’s brother. There is a special word for him.'),
            why: g(`Adik lelaki ayah ialah ${term('pak cik')} Siti. Zainab, kakak ibu, ialah ${term('mak cik')} Siti.`, 'Dad’s brother is Siti’s pak cik (uncle). Zainab, Mum’s sister, is her mak cik (aunt).') },
        ],
        takeaways: [
          g('Abang lelaki dan lebih tua. Kakak perempuan dan lebih tua.', 'An abang is an older brother. A kakak is an older sister.'),
          g('Adik lebih muda daripada kita, lelaki atau perempuan.', 'An adik is younger than us, a boy or a girl.'),
          g('Abang atau adik lelaki ayah atau ibu ialah pak cik. Kakak atau adik perempuan mereka ialah mak cik.', 'A brother of Dad or Mum is pak cik. A sister of Dad or Mum is mak cik.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah perbezaan antara abang, kakak dan adik?', 'In your own words: what is the difference between abang, kakak and adik?'),
          ref: g('Abang lelaki dan lebih tua. Kakak perempuan dan lebih tua. Adik lebih muda daripada kita.', 'Abang is an older brother. Kakak is an older sister. Adik is younger than us.') },
      },
      {
        id: 'bilik', title: 'Bilik di rumah', mins: 5,
        goal: g('Kenali ruang tamu, bilik tidur, dapur dan bilik mandi.', 'Know the living room, bedroom, kitchen and bathroom.'),
        screens: [
          { type: 'widget', text: g('Ini rumah Siti.', 'This is Siti’s home.'),
            ask: g('Tekan setiap bilik.', 'Tap each room.'),
            widget: { type: 'klg-rumah', mode: 'lihat' },
            why: g('Rumah Siti ada ruang tamu, bilik tidur, dapur dan bilik mandi.', 'Siti’s home has a living room, a bedroom, a kitchen and a bathroom.') },
          { type: 'say', title: 'Bilik di rumah', fig: RUMAH,
            text: g(`Setiap bilik ada nama: ${term('ruang tamu')}, ${term('bilik tidur')}, ${term('dapur')} dan ${term('bilik mandi')}.`, 'Every room has a name: the living room, the bedroom, the kitchen and the bathroom.') },
          { type: 'widget', ask: g('Tekan dapur.', 'Tap the kitchen.'),
            widget: { type: 'klg-rumah', mode: 'bilik', target: 'dapur' },
            hint: g('Di dapur, kita memasak. Cari periuk.', 'In the kitchen we cook. Look for a pot.'),
            why: g('Ini dapur. Ada peti sejuk dan periuk di dapur.', 'This is the kitchen, with a fridge and a pot.') },
          { type: 'choice', fig: pic('klg-btidur', 'Sebuah bilik dengan katil, bantal, almari dan tingkap.'),
            ask: g('Bilik apakah ini?', 'Which room is this?'),
            options: ['bilik tidur', 'bilik mandi', 'ruang tamu'], answer: 0, cols: true,
            wrong: { 1: g('Bilik mandi ada sabun dan tuala. Lihat benda yang besar dalam bilik ini.', 'A bathroom has soap and a towel. Look at the big thing in this room.'),
              2: g('Ruang tamu ada sofa dan televisyen. Lihat benda yang besar dalam bilik ini.', 'A living room has a sofa and a television. Look at the big thing in this room.') },
            hint: g('Apakah benda yang besar dalam bilik ini?', 'What is the big thing in this room?'),
            why: g('Ini bilik tidur. Ada katil dan bantal untuk tidur.', 'This is a bedroom. There is a bed and a pillow for sleeping.') },
          { type: 'choice', text: g('Lihat nama bilik ini: bilik mandi.', 'Look at the name of this room: bilik mandi.'),
            ask: g('Apakah yang kita buat di bilik mandi?', 'What do we do in the bilik mandi?'),
            options: ['mandi', 'memasak', 'tidur'], answer: 0, cols: true,
            wrong: { 1: g('Kita memasak di dapur. Baca nama bilik itu sekali lagi.', 'We cook in the kitchen. Read the name of the room again.'),
              2: g('Kita tidur di bilik tidur. Baca nama bilik itu sekali lagi.', 'We sleep in the bedroom. Read the name of the room again.') },
            hint: g('Baca setiap perkataan dalam nama bilik itu.', 'Read each word in the name of the room.'),
            why: g('Kita mandi di bilik mandi. Nama bilik itu memberitahu kita apa yang kita buat di situ.', 'We bathe in the bilik mandi. The name tells us what we do there.') },
          { type: 'say', title: 'Nama bilik', fig: HOUSE,
            text: g('Bilik tidur untuk tidur. Bilik mandi untuk mandi. Di dapur, kita memasak. Di ruang tamu, kita duduk dan berehat.', 'The bedroom is for sleeping and the bathroom for bathing. We cook in the kitchen, and sit and rest in the living room.') },
          { type: 'widget', ask: g('Ayah mahu menonton televisyen. Tekan bilik itu.', 'Dad wants to watch television. Tap that room.'),
            widget: { type: 'klg-rumah', mode: 'buat', who: 'ayah', act: ['menonton televisyen', 'watches television', 'watch television'], target: 'ruang tamu' },
            hint: g('Di manakah kita duduk dan berehat?', 'Where do we sit and rest?'),
            why: g('Ayah menonton televisyen di ruang tamu. Ada sofa dan televisyen di situ.', 'Dad watches television in the living room. There is a sofa and a television there.') },
          { type: 'choice', fig: pic('klg-tetamu', 'Ayah dan seorang kawan duduk di atas sofa.'),
            text: g('Kawan ayah datang ke rumah. Dia seorang tetamu.', 'Dad’s friend comes to the house. He is a guest (tetamu).'),
            ask: g('Di manakah mereka duduk dan berbual?', 'Where do they sit and chat?'),
            options: ['di ruang tamu', 'di bilik tidur', 'di bilik mandi'], answer: 0,
            wrong: { 1: g('Bilik tidur untuk tidur. Lihat gambar. Mereka duduk di atas apa?', 'The bedroom is for sleeping. Look at the picture. What are they sitting on?'),
              2: g('Bilik mandi untuk mandi. Lihat gambar. Mereka duduk di atas apa?', 'The bathroom is for bathing. Look at the picture. What are they sitting on?') },
            hint: g('Tetamu bermaksud orang yang datang ke rumah kita. Bilik manakah yang namanya seperti tetamu?', 'A guest is someone who visits. Which room has a name like tetamu?'),
            why: g('Tetamu duduk di ruang tamu. Tamu dan tetamu sama maksudnya.', 'Guests sit in the living room, the ruang tamu. Tamu means guest.') },
          { type: 'fill', ask: g('Isi tempat kosong.', 'Fill in the gaps.'),
            template: 'Pada waktu pagi, Siti bangun di {0}. Kemudian dia mandi di {1}.',
            bank: ['bilik tidur', 'bilik mandi', 'dapur', 'ruang tamu'], answers: ['bilik tidur', 'bilik mandi'],
            wrong: { dapur: g('Kita memasak di dapur. Baca ayat itu sekali lagi.', 'We cook in the kitchen. Read the sentence again.'),
              'ruang tamu': g('Kita duduk dan berehat di ruang tamu. Baca ayat itu sekali lagi.', 'We sit and rest in the living room. Read the sentence again.'),
              'bilik mandi': g('Kita mandi di bilik mandi. Siti tidur dan bangun di bilik yang lain.', 'We bathe in the bathroom. Siti sleeps and wakes up in a different room.'),
              'bilik tidur': g('Siti tidur di bilik tidur. Di manakah dia mandi?', 'Siti sleeps in the bedroom. Where does she have a bath?') },
            hint: g('Di manakah Siti tidur? Di manakah dia mandi?', 'Where does Siti sleep? Where does she have a bath?'),
            why: g('Siti bangun di bilik tidur, kemudian dia mandi di bilik mandi.', 'Siti wakes up in the bedroom, then has a bath in the bathroom.') },
        ],
        takeaways: [
          g('Rumah ada ruang tamu, bilik tidur, dapur dan bilik mandi.', 'A home has a living room, a bedroom, a kitchen and a bathroom.'),
          g('Nama bilik memberitahu apa yang kita buat: bilik tidur untuk tidur, bilik mandi untuk mandi.', 'The name of a room tells what we do there.'),
          g('Kita memasak di dapur, dan berehat di ruang tamu.', 'We cook in the kitchen, and rest in the living room.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah yang kita buat di dapur dan di bilik tidur?', 'In your own words: what do we do in the kitchen and in the bedroom?'),
          ref: g('Kita memasak di dapur. Kita tidur di bilik tidur.', 'We cook in the kitchen. We sleep in the bedroom.') },
      },
      {
        id: 'mana', title: 'Apa di mana?', mins: 5,
        goal: g('Letakkan benda di bilik yang betul, dan gunakan kata kerja di rumah.', 'Put things in the right room, and use doing words for the home.'),
        screens: [
          { type: 'widget', ask: g('Ini peti sejuk. Di manakah peti sejuk? Tekan bilik itu.', 'This is a fridge. Where does it go? Tap the room.'),
            widget: { type: 'klg-rumah', mode: 'letak', thing: 'peti sejuk', target: 'dapur' },
            hint: g('Kita menyimpan makanan di dalam peti sejuk.', 'We keep food in the fridge.'),
            why: g('Peti sejuk di dapur. Kita menyimpan makanan di dalam peti sejuk.', 'The fridge is in the kitchen. We keep food in it.') },
          { type: 'widget', ask: g('Ini katil. Di manakah katil? Tekan bilik itu.', 'This is a bed. Where does it go? Tap the room.'),
            widget: { type: 'klg-rumah', mode: 'letak', thing: 'katil', target: 'bilik tidur' },
            hint: g('Kita tidur di atas katil.', 'We sleep on a bed.'),
            why: g('Katil di bilik tidur. Kita tidur di atas katil.', 'The bed is in the bedroom. We sleep on it.') },
          { type: 'say', title: 'Benda di rumah', fig: { type: 'klg-benda', items: ['katil', 'peti sejuk', 'sofa', 'tuala'], alt: 'Katil, peti sejuk, sofa dan tuala.' },
            text: g('Katil di bilik tidur. Peti sejuk di dapur. Sofa di ruang tamu. Tuala di bilik mandi.', 'The bed is in the bedroom, the fridge in the kitchen, the sofa in the living room and the towel in the bathroom.') },
          { type: 'sort', fig: { type: 'klg-benda', items: ['periuk', 'sabun', 'pinggan', 'berus gigi'], alt: 'Periuk, sabun, pinggan dan berus gigi.' },
            ask: g('Dapur atau bilik mandi?', 'Kitchen or bathroom?'), bins: ['Dapur', 'Bilik mandi'],
            items: [['periuk', 0], ['sabun', 1], ['kuali', 0], ['tuala', 1], ['pinggan', 0], ['berus gigi', 1]],
            hint: g('Benda manakah untuk memasak dan makan? Benda manakah untuk mandi dan menggosok gigi?', 'Which things are for cooking and eating? Which are for bathing and brushing teeth?'),
            why: g('Periuk, kuali dan pinggan di dapur. Sabun, tuala dan berus gigi di bilik mandi.', 'The pot, wok and plate go in the kitchen. The soap, towel and toothbrush go in the bathroom.') },
          { type: 'choice', fig: pic('klg-masak', 'Ibu berdiri di dapur. Ada periuk dan kuali.'),
            ask: g('Apakah yang ibu buat di dapur?', 'What is Mum doing in the kitchen?'),
            options: ['memasak', 'membaca', 'menonton televisyen'], answer: 0,
            wrong: { 1: g('Ibu tidak memegang buku. Lihat periuk di depan ibu.', 'Mum is not holding a book. Look at the pot in front of her.'),
              2: g('Tiada televisyen di dapur ini. Lihat periuk di depan ibu.', 'There is no television in this kitchen. Look at the pot in front of her.') },
            hint: g('Lihat periuk di depan ibu.', 'Look at the pot in front of Mum.'),
            why: g('Ibu memasak di dapur. Dia memasak nasi di dalam periuk.', 'Mum is cooking in the kitchen. She cooks rice in the pot.') },
          { type: 'say', title: 'Kata kerja',
            fig: grid([['dapur', 'memasak'], ['bilik tidur', 'tidur, membaca'], ['bilik mandi', 'mandi, menggosok gigi'], ['ruang tamu', 'menonton televisyen, membaca']]),
            text: g(`Memasak, tidur, mandi dan membaca ialah ${term('kata kerja')}. Kata kerja memberitahu apa yang kita buat.`, 'Cooking, sleeping, bathing and reading are doing words. A doing word tells what we do.') },
          { type: 'widget', ask: g('Amir mahu menggosok gigi. Tekan bilik itu.', 'Amir wants to brush his teeth. Tap that room.'),
            widget: { type: 'klg-rumah', mode: 'buat', who: 'amir', act: ['menggosok gigi', 'brushes his teeth', 'brush our teeth'], target: 'bilik mandi' },
            hint: g('Di manakah berus gigi?', 'Where is the toothbrush?'),
            why: g('Amir menggosok gigi di bilik mandi. Berus gigi dan sinki ada di situ.', 'Amir brushes his teeth in the bathroom, where the toothbrush and sink are.') },
          { type: 'widget', fig: pic('klg-baca', 'Datuk duduk di atas sofa di ruang tamu. Dia membaca surat khabar.'),
            ask: g('Lihat gambar. Bina ayat.', 'Look at the picture. Build a sentence.'),
            widget: { type: 'build', words: ['Datuk', 'membaca', 'surat', 'khabar', 'di', 'ruang', 'tamu', '.'], extra: ['dapur'],
              hint: g('Siapa, buat apa, kemudian di mana.', 'Who, doing what, then where.'),
              wrong: { dapur: g('Lihat gambar. Ada sofa dan televisyen di bilik itu.', 'Look at the picture. That room has a sofa and a television.') } },
            why: g('“Datuk membaca surat khabar di ruang tamu.” Siapa, buat apa, dan di mana.', 'Who, doing what, and where.') },
          { type: 'write', text: g('Sekarang tulis tentang kamu di rumah.', 'Now write about yourself at home.'),
            ask: g('Apakah yang kamu buat di rumah, dan di mana?', 'What do you do at home, and where?'),
            starter: 'Saya', min: 3, need: ['di', ['ruang', 'bilik', 'dapur']],
            short: g('Tulis apa yang kamu buat, kemudian di mana.', 'Write what you do, then where.'),
            example: 'Saya membaca buku di bilik tidur.',
            hint: g('Contohnya, di manakah kamu membaca atau tidur?', 'For example, where do you read or sleep?'),
            why: g('Ayat kamu ada kata kerja dan tempat di rumah.', 'Your sentence has a doing word and a place at home.') },
        ],
        takeaways: [
          g('Setiap benda ada tempatnya: katil di bilik tidur, peti sejuk di dapur.', 'Everything has its place: the bed in the bedroom, the fridge in the kitchen.'),
          g('Kata kerja memberitahu apa yang kita buat: memasak, tidur, mandi, membaca.', 'A doing word tells what we do.'),
          g('Kita boleh berkata siapa, buat apa dan di mana: Ibu memasak di dapur.', 'We can say who, doing what and where.'),
        ],
        say: { prompt: g('Dengan ayat kamu sendiri: apakah yang ada di dapur, dan apakah yang kita buat di sana?', 'In your own words: what is in the kitchen, and what do we do there?'),
          ref: g('Peti sejuk, periuk dan kuali ada di dapur. Kita memasak di dapur.', 'A fridge, a pot and a wok are in the kitchen. We cook there.') },
      },
    ],
    keyIdeas: [
      { id: 'datuk', text: g('<b>Datuk</b> dan <b>nenek</b> ialah ibu bapa kepada ayah atau ibu kita.', 'Grandpa and Grandma are the parents of our dad or mum.'),
        say: g('Siapakah datuk dan nenek?', 'Who are datuk and nenek?'), fig: FAMILY },
      { id: 'bapa', text: g('<b>Bapa</b> sama dengan ayah. <b>Emak</b> sama dengan ibu. Kita menyebut ibu saya, bukan saya ibu.', 'Bapa means ayah, and emak means ibu. We say “ibu saya”, not “saya ibu”.'),
        say: g('Apakah kata lain untuk ayah dan ibu?', 'What are the other words for ayah and ibu?') },
      { id: 'abang', text: g('<b>Abang</b> lelaki dan lebih tua daripada kita. <b>Kakak</b> perempuan dan lebih tua daripada kita.', 'Abang is an older brother. Kakak is an older sister.'),
        say: g('Apakah perbezaan antara abang dengan kakak?', 'What is the difference between abang and kakak?'), fig: PERANAN },
      { id: 'adik', text: g('<b>Adik</b> lebih muda daripada kita, lelaki atau perempuan. Siti adik kepada Amir, tetapi kakak kepada Adam.', 'Adik is younger than us, a boy or a girl. Siti is Amir’s adik, but Adam’s kakak.'),
        say: g('Bilakah kita menggunakan kata adik?', 'When do we use the word adik?') },
      { id: 'pakcik', text: g('Abang atau adik lelaki ayah atau ibu ialah <b>pak cik</b>. Kakak atau adik perempuan mereka ialah <b>mak cik</b>.', 'A brother of Dad or Mum is pak cik. A sister of Dad or Mum is mak cik.'),
        say: g('Siapakah pak cik dan mak cik?', 'Who are pak cik and mak cik?') },
      { id: 'bilik', text: g('Rumah ada <b>ruang tamu</b>, <b>bilik tidur</b>, <b>dapur</b> dan <b>bilik mandi</b>. Nama bilik memberitahu apa yang kita buat di situ.', 'A home has a living room, a bedroom, a kitchen and a bathroom. The name of a room tells what we do there.'),
        say: g('Apakah yang kita buat di bilik tidur dan di bilik mandi?', 'What do we do in the bedroom and the bathroom?'), fig: HOUSE },
      { id: 'benda', text: g('Setiap benda ada tempatnya: <b>katil</b> di bilik tidur, <b>peti sejuk</b> di dapur, <b>sofa</b> di ruang tamu, <b>sabun</b> di bilik mandi.', 'Everything has its place: the bed, the fridge, the sofa and the soap each have their room.'),
        say: g('Di manakah peti sejuk, dan mengapa?', 'Where is the fridge, and why?') },
    ],
    glossary: [
      { term: 'keluarga', def: g('Orang yang tinggal bersama kita, seperti ayah, ibu, abang, kakak dan adik.', 'Family: the people we live with, like Dad, Mum and our brothers and sisters.') },
      { term: 'abang', def: g('Lelaki yang lebih tua daripada kita, anak kepada ayah dan ibu kita.', 'Older brother.') },
      { term: 'kakak', def: g('Perempuan yang lebih tua daripada kita, anak kepada ayah dan ibu kita.', 'Older sister.') },
      { term: 'adik', def: g('Lelaki atau perempuan yang lebih muda daripada kita.', 'Younger brother or sister.') },
      { term: 'pak cik, mak cik', def: g('Pak cik ialah abang atau adik lelaki ayah atau ibu. Mak cik ialah kakak atau adik perempuan ayah atau ibu.', 'Uncle and aunt: a brother or sister of Dad or Mum.') },
      { term: 'kata kerja', def: g('Kata yang memberitahu apa yang kita buat: memasak, tidur, mandi, membaca.', 'A doing word (verb).') },
    ],
    quiz: [
      { type: 'choice', lesson: 'keluarga', ask: g('Emak sama dengan …', 'Emak means the same as …'),
        options: ['ibu', 'nenek', 'kakak'], answer: 0, cols: true,
        why: g('Emak sama dengan ibu. Bapa sama dengan ayah.', 'Emak means ibu. Bapa means ayah.') },
      { type: 'widget', lesson: 'keluarga', ask: g('Tekan datuk Siti.', 'Tap Siti’s grandfather.'),
        widget: { type: 'klg-keluarga', people: ['ibu', 'datuk', 'siti', 'nenek', 'ayah'], view: 'siti', target: 'datuk' },
        why: g('Datuk ialah ayah kepada ayah atau ibu Siti. Dia lelaki, dan rambutnya putih.', 'Datuk is the father of Siti’s dad or mum.') },
      { type: 'choice', lesson: 'tua', text: g('Amir lelaki dan lebih tua daripada Siti.', 'Amir is a boy and older than Siti.'),
        ask: g('Amir … Siti.', 'Amir is Siti’s …'),
        options: ['abang', 'kakak', 'adik'], answer: 0, cols: true,
        why: g('Amir lelaki dan lebih tua, jadi Amir abang Siti.', 'Amir is a boy and older, so he is Siti’s abang.') },
      { type: 'choice', lesson: 'tua', text: g('Ibu ada seorang adik lelaki.', 'Mum has a younger brother.'),
        ask: g('Siti memanggilnya …', 'Siti calls him …'),
        options: ['pak cik', 'abang', 'datuk'], answer: 0, cols: true,
        why: g('Adik lelaki ibu ialah pak cik Siti.', 'Mum’s brother is Siti’s pak cik.') },
      { type: 'widget', lesson: 'bilik', ask: g('Tekan bilik mandi.', 'Tap the bathroom.'),
        widget: { type: 'klg-rumah', mode: 'bilik', target: 'bilik mandi' },
        why: g('Ini bilik mandi. Ada sabun, tuala dan sinki.', 'This is the bathroom, with soap, a towel and a sink.') },
      { type: 'choice', lesson: 'bilik', fig: pic('klg-bdapur', 'Sebuah bilik dengan peti sejuk, periuk dan kuali.'),
        ask: g('Bilik apakah ini?', 'Which room is this?'),
        options: ['dapur', 'bilik tidur', 'ruang tamu'], answer: 0, cols: true,
        why: g('Ini dapur. Ada peti sejuk, periuk dan kuali.', 'This is the kitchen, with a fridge, a pot and a wok.') },
      { type: 'choice', lesson: 'mana', ask: g('Di manakah katil?', 'Where is the bed?'),
        options: ['di bilik tidur', 'di dapur', 'di bilik mandi'], answer: 0,
        why: g('Katil di bilik tidur. Kita tidur di atas katil.', 'The bed is in the bedroom.') },
      { type: 'fill', lesson: 'mana', ask: g('Isi tempat kosong.', 'Fill in the gap.'),
        template: 'Ayah {0} televisyen di ruang tamu.', bank: ['menonton', 'memasak', 'mandi'], answers: ['menonton'],
        why: g('Ayah menonton televisyen di ruang tamu.', 'Dad watches television in the living room.') },
    ],
    explain: [
      { q: g('Siti berkata, “Aina abang saya.” Aina perempuan, dan dia lebih tua daripada Siti. Apakah yang salah? Mengapa?', 'Siti says, “Aina abang saya.” Aina is a girl, and older than Siti. What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Siti patut berkata kakak, bukan abang.', 'Siti should say kakak, not abang.'),
          g('Abang untuk lelaki. Aina perempuan.', 'Abang is for a boy. Aina is a girl.'),
          g('Kakak ialah perempuan yang lebih tua daripada kita.', 'A kakak is a girl who is older than us.')],
        model: g('Siti patut berkata, “Aina kakak saya.” Abang untuk lelaki, tetapi Aina perempuan. Aina lebih tua daripada Siti, jadi Aina kakak Siti.', 'Siti should say, “Aina kakak saya.” Abang is for a boy, but Aina is a girl. Aina is older than Siti, so she is Siti’s kakak.') },
      { q: g('Ali menulis, “Ibu memasak di bilik mandi.” Apakah yang salah? Mengapa?', 'Ali wrote, “Ibu memasak di bilik mandi.” What is wrong? Why? You may answer in Malay or English.'),
        points: [g('Ibu memasak di dapur, bukan di bilik mandi.', 'Mum cooks in the kitchen, not the bathroom.'),
          g('Di dapur ada periuk dan kuali untuk memasak.', 'The kitchen has a pot and a wok for cooking.'),
          g('Bilik mandi untuk mandi.', 'The bathroom is for bathing.')],
        model: g('Ali patut menulis, “Ibu memasak di dapur.” Kita memasak di dapur kerana periuk dan kuali ada di situ. Bilik mandi untuk mandi.', 'Ali should write, “Ibu memasak di dapur.” We cook in the kitchen because the pot and wok are there. The bathroom is for bathing.') },
    ],
    simulate: [
      { title: 'Siapa memanggil siapa?',
        intro: g('Pilih siapa kamu. Kemudian tekan orang lain dalam keluarga, dan baca apa yang kamu panggil dia.', 'Choose who you are. Then tap someone else in the family, and read what you call them.'),
        widget: { type: 'klg-keluarga', people: ['ayah', 'ibu', 'aina', 'amir', 'siti', 'adam'], labels: 'all', ages: true, pickView: true },
        prompts: [g('Jadi Adam. Siapakah kakak kamu?', 'Be Adam. Who are your older sisters?'),
          g('Jadi Aina. Siapakah adik kamu?', 'Be Aina. Who are your younger brothers and sisters?'),
          g('Jadi Amir. Apakah yang kamu panggil Siti?', 'Be Amir. What do you call Siti?')] },
      { title: 'Susun rumah',
        intro: g('Tekan satu benda, kemudian tekan satu bilik. Letakkan setiap benda di tempatnya.', 'Tap a thing, then tap a room. Put every thing in its place.'),
        widget: { type: 'klg-rumah', mode: 'free' },
        prompts: [g('Di manakah peti sejuk?', 'Where does the fridge go?'),
          g('Letakkan katil di dapur. Apakah yang berlaku?', 'Put the bed in the kitchen. What happens?'),
          g('Bolehkah kamu meletakkan semua benda di tempatnya?', 'Can you put everything in its place?')] },
      { title: 'Keluarga dan rumah',
        intro: g('Lima soalan tentang keluarga dan rumah.', 'Five questions about the family and the home.'),
        screens: [
          { type: 'choice', text: g('Ayah ada seorang kakak.', 'Dad has an older sister.'),
            ask: g('Siti memanggilnya …', 'Siti calls her …'),
            options: ['mak cik', 'kakak', 'nenek'], answer: 0, cols: true,
            wrong: { 1: g('Dia kakak kepada ayah, bukan kakak Siti.', 'She is Dad’s older sister, not Siti’s.'),
              2: g('Nenek ialah ibu kepada ayah. Dia kakak ayah.', 'Nenek is Dad’s mother. She is Dad’s sister.') },
            hint: g('Kakak ayah ialah perempuan dalam keluarga ayah.', 'Dad’s sister is a woman in Dad’s family.'),
            why: g('Kakak atau adik perempuan ayah ialah mak cik.', 'A sister of Dad is mak cik.') },
          { type: 'widget', ask: g('Ini sabun. Di manakah sabun? Tekan bilik itu.', 'This is soap. Where does it go? Tap the room.'),
            widget: { type: 'klg-rumah', mode: 'letak', thing: 'sabun', target: 'bilik mandi' },
            hint: g('Kita menggunakan sabun semasa mandi.', 'We use soap when we bathe.'),
            why: g('Sabun di bilik mandi. Kita mandi dengan sabun.', 'Soap is in the bathroom. We bathe with soap.') },
          { type: 'choice', fig: pic('klg-gigi', 'Siti berdiri di bilik mandi. Dia memegang berus gigi.'),
            ask: g('Siti … di bilik mandi.', 'Siti is … in the bathroom.'),
            options: ['menggosok gigi', 'memasak', 'tidur'], answer: 0,
            wrong: { 1: g('Kita memasak di dapur. Lihat apa yang Siti pegang.', 'We cook in the kitchen. Look at what Siti is holding.'),
              2: g('Kita tidur di bilik tidur. Lihat apa yang Siti pegang.', 'We sleep in the bedroom. Look at what Siti is holding.') },
            hint: g('Lihat apa yang Siti pegang.', 'Look at what Siti is holding.'),
            why: g('Siti menggosok gigi di bilik mandi dengan berus gigi.', 'Siti brushes her teeth in the bathroom with a toothbrush.') },
          { type: 'choice', fig: pic('klg-tidur', 'Adam tidur di atas katil pada waktu malam.'),
            ask: g('Adam … di bilik tidur.', 'Adam is … in the bedroom.'),
            options: ['tidur', 'mandi', 'membaca'], answer: 0, cols: true,
            wrong: { 1: g('Kita mandi di bilik mandi. Lihat mata Adam.', 'We bathe in the bathroom. Look at Adam’s eyes.'),
              2: g('Adam tidak memegang buku. Lihat mata Adam.', 'Adam is not holding a book. Look at Adam’s eyes.') },
            hint: g('Lihat mata Adam. Adakah matanya terbuka?', 'Look at Adam’s eyes. Are they open?'),
            why: g('Adam tidur di atas katil di bilik tidur.', 'Adam is sleeping on the bed in the bedroom.') },
          { type: 'widget', ask: g('Sekarang Adam bercakap. Tekan abang Adam.', 'Now Adam is speaking. Tap Adam’s older brother.'),
            widget: { type: 'klg-keluarga', people: ['siti', 'amir', 'adam', 'aina'], view: 'adam', target: 'amir', ages: true },
            hint: g('Abang lelaki, dan lebih tua daripada Adam.', 'An abang is a boy, and older than Adam.'),
            why: g('Amir lelaki dan lebih tua daripada Adam. Amir abang Adam.', 'Amir is a boy and older than Adam, so he is Adam’s abang.') },
        ] },
    ],
  });
})();
