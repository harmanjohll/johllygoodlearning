/* NasLearn · Malay · Kata ganti nama diri (Primary 2 tatabahasa)
   Personal pronouns: saya for the one speaking (polite, the word to use with
   teachers and adults); kamu and awak for the one listening; dia for one
   other person; mereka for more than one other person; kami and kita for we,
   where kami leaves out the listener and kita includes the listener; and a
   pronoun replacing a name so it is not repeated.
   Topic scenes (prefix gn): children talking, with a speech bubble from the
   one who speaks and a name under each child. Topic CSS: gn-say, gn-name,
   gn-big, gn-ring, gn-div, gn-look, gn-pen. */
(function () {
  'use strict';
  const S = window.Studio;
  const term = (t) => `<span class="term">${t}</span>`;
  const g = (t) => `<span class="gloss">${t}</span>`;
  const box = (h) => `<div class="figbox">${h}</div>`;
  const line = (h) => box(`<div class="sx-line">${h}</div>`);
  const hl = (t) => `<span class="hl">${t}</span>`;
  const pic = (scene, alt) => ({ type: 'pic', scene, alt });
  /** A note for every word in a mark sentence that is not the answer. */
  const notes = (words, msg, extra) => Object.assign(Object.fromEntries(words.map((w) => [w, msg])), extra || {});

  S.css('b-ganti', `
.pic-svg .gn-say{font:700 15px var(--text);fill:var(--ink);text-anchor:middle}
.pic-svg .gn-name{font:700 13.5px var(--text);fill:var(--ink2);text-anchor:middle}
.pic-svg .gn-big{font:700 23px var(--text);fill:var(--subj);text-anchor:middle}
.pic-svg .gn-ring{fill:none;stroke:var(--subj);stroke-width:2.4;stroke-dasharray:7 5}
.pic-svg .gn-div{stroke:var(--line2);stroke-width:1.6;stroke-dasharray:3 4}
.pic-svg .gn-look{fill:none;stroke:var(--ink3);stroke-width:2;stroke-dasharray:2 6;stroke-linecap:round}
.pic-svg .gn-pen{fill:none;stroke:var(--kin);stroke-width:4.5;stroke-linecap:round}
`);

  /* ---------- scenes: who speaks, who listens ---------- */
  const P = S.PERSON;
  const FLOOR = 150;
  const GR = `<line class="ground" x1="10" y1="${FLOOR}" x2="330" y2="${FLOOR}"/>`;
  const kid = (x, o) => P(x, FLOOR, (o && o.k) || 0.95, o || {});
  const nm = (x, t) => `<text class="gn-name" x="${x}" y="168">${t}</text>`;
  /** A speech bubble with its tail on the head of the child at x (scale k). */
  function bub(x, k, txt) {
    const w = Math.max(64, Math.round(txt.length * 8.4 + 30));
    const cx = Math.max(w / 2 + 6, Math.min(334 - w / 2, x));
    const y = 8, h = 34, r = 12, L = cx - w / 2, R = cx + w / 2, b = y + h;
    const ty = Math.round(FLOOR - 84 * k);
    const t1 = Math.max(L + r, Math.min(x - 7, R - r - 14)), t2 = t1 + 14;
    return `<path class="paper" d="M${L + r} ${y}H${R - r}A${r} ${r} 0 0 1 ${R} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${R - r} ${b}H${t2}L${x} ${ty}L${t1} ${b}H${L + r}A${r} ${r} 0 0 1 ${L} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${L + r} ${y}Z"/>`
      + `<text class="gn-say" x="${cx}" y="${y + 22}">${txt}</text>`;
  }
  const ball = (x, y, r) => `<circle class="kin" cx="${x}" cy="${y}" r="${r || 8}"/>`;
  const TEACH = 1.15;

  const saya = (t) => GR + kid(95) + ball(130, 142) + kid(245, { hair: 'long' }) + bub(95, 0.95, t) + nm(95, 'Ali') + nm(245, 'Siti');
  const kamu = (t) => GR + kid(95) + '<rect class="paper" x="104" y="100" width="36" height="27" rx="2"/><circle class="kin" cx="115" cy="109" r="4"/><path class="ink" d="M107 124l9-8 7 5 6-6 8 9"/>'
    + kid(245, { hair: 'long' }) + bub(245, 0.95, t) + nm(95, 'Ali') + nm(245, 'Siti');
  const cikgu = (t) => GR + kid(100) + P(245, FLOOR, TEACH, { hair: 'long' }) + bub(100, 0.95, t) + nm(100, 'Amin') + nm(245, 'Cikgu Rahmah');
  const cikgu2 = (t) => GR + kid(55, { hair: 'long' }) + kid(112, { hair: 'long' }) + P(262, FLOOR, TEACH, { hair: 'long' }) + bub(55, 0.95, t) + nm(55, 'Siti') + nm(112, 'Mira') + nm(262, 'Cikgu Rahmah');
  const dia = (t) => GR + kid(55, { hair: 'long' }) + kid(135, { armUp2: true }) + P(282, FLOOR, 0.78, { run: true })
    + '<path class="gn-look" d="M166 86Q214 66 258 92"/>' + bub(135, 0.95, t) + nm(55, 'Siti') + nm(135, 'Ali') + nm(282, 'Amin');
  const kakak = (t) => GR + kid(55) + kid(135, { hair: 'long', armUp2: true }) + P(282, FLOOR, 1.05, { hair: 'long', armUp: true })
    + '<path class="gn-look" d="M166 86Q210 70 248 84"/>' + bub(135, 0.95, t) + nm(55, 'Ali') + nm(135, 'Siti') + nm(282, 'Mira');
  const mereka = (t) => GR + kid(45, { hair: 'long' }) + kid(120, { armUp2: true })
    + P(215, FLOOR, 0.72, { run: true }) + P(262, FLOOR, 0.72, { hair: 'long' }) + P(308, FLOOR, 0.72) + ball(240, 145, 6)
    + '<path class="gn-look" d="M150 86Q178 74 200 94"/>' + bub(120, 0.95, t) + nm(45, 'Siti') + nm(120, 'Ali');
  const kami = (t) => GR + kid(70) + kid(124) + ball(150, 128) + kid(278, { hair: 'long' }) + bub(70, 0.95, t) + nm(70, 'Ali') + nm(124, 'Amin') + nm(278, 'Siti');
  const kita = (t) => GR + kid(105) + kid(168) + kid(231, { hair: 'long' }) + ball(290, 142) + bub(105, 0.95, t) + nm(105, 'Ali') + nm(168, 'Amin') + nm(231, 'Siti');
  const kelas = (t) => GR + P(70, FLOOR, TEACH, { hair: 'long', armUp2: true }) + P(198, FLOOR, 0.72) + P(246, FLOOR, 0.72, { hair: 'long' }) + P(294, FLOOR, 0.72)
    + bub(70, TEACH, t) + nm(70, 'Cikgu Rahmah') + nm(246, 'murid');
  const swimmer = (x) => `<g transform="translate(${x - 170} 0)"><circle class="paper" cx="170" cy="96" r="13"/><path class="dye" d="M158 92c2-9 8-12 12-12s10 3 12 12c-4-3-8-4-12-4s-8 1-12 4z"/><path class="ink" d="M150 110l-18-24M190 110l18-24"/></g>`;
  const panel = (cx, title, inRing) => {
    const xs = [cx - 50, cx - 4, cx + 48], k = 0.72, fl = 136;
    const last = inRing === 3 ? xs[2] : xs[1];
    const ring = `<ellipse class="gn-ring" cx="${(xs[0] + last) / 2}" cy="104" rx="${(last - xs[0]) / 2 + 26}" ry="42"/>`;
    return `<text class="gn-big" x="${cx}" y="30">${title}</text><line class="ground" x1="${cx - 74}" y1="${fl}" x2="${cx + 74}" y2="${fl}"/>`
      + P(xs[0], fl, k) + P(xs[1], fl, k, { hair: 'long' }) + P(xs[2], fl, k) + ring
      + ['saya', 'dia', 'kamu'].map((t, i) => `<text class="gn-name" x="${xs[i]}" y="164">${t}</text>`).join('');
  };

  S.scene('gn-saya', saya('Saya suka bermain bola.'));
  S.scene('gn-kamu', kamu('Kamu pandai melukis.'));
  S.scene('gn-pensel', GR + kid(105, { armUp2: true }) + '<path class="gn-pen" d="M124 96l9 -24M132 98l12 -21"/>' + kid(245, { hair: 'long' }) + bub(105, 0.95, '…') + nm(105, 'Ali') + nm(245, 'Siti'));
  S.scene('gn-cikgu', cikgu('… sudah siap, cikgu.'));
  S.scene('gn-buku', GR + kid(105, { hair: 'long' }) + kid(240) + '<rect class="dye" x="250" y="104" width="26" height="30" rx="2"/><path class="ink" d="M263 106v26"/>' + bub(105, 0.95, '…') + nm(105, 'Siti') + nm(240, 'Ali'));
  S.scene('gn-beri', GR + kid(110, { hair: 'long', armUp2: true }) + ball(138, 82, 9) + kid(248) + bub(110, 0.95, 'Amin, ini bola …') + nm(110, 'Mira') + nm(248, 'Amin'));
  S.scene('gn-dia', dia('Dia suka berlari.'));
  S.scene('gn-dia-q', dia('… suka berlari.'));
  S.scene('gn-kakak', kakak('… kakak saya.'));
  S.scene('gn-mereka', mereka('Mereka bermain bola.'));
  S.scene('gn-mereka-q', mereka('… bermain bola.'));
  S.scene('gn-renang', '<circle class="kin" cx="292" cy="34" r="16"/><rect class="soft" x="10" y="100" width="320" height="52" rx="6"/><path class="ink" d="M20 114q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".7"/>'
    + swimmer(125) + swimmer(215) + nm(125, 'Ali') + nm(215, 'Amin'));
  S.scene('gn-kantin', GR + kid(120) + kid(220, { hair: 'long' })
    + '<rect class="fill" x="70" y="112" width="200" height="10" rx="2"/><path class="ink" d="M84 122v28M256 122v28"/><path class="paper" d="M104 112a16 10 0 0 0 32 0z"/><path class="paper" d="M204 112a16 10 0 0 0 32 0z"/>'
    + nm(120, 'Amin') + nm(220, 'Mira'));
  S.scene('gn-kami', kami('Kami hendak bermain bola.'));
  S.scene('gn-kami-q', kami('… hendak bermain bola.'));
  S.scene('gn-kita', kita('Mari kita bermain bola.'));
  S.scene('gn-kita-q', kita('Mari … bermain bola.'));
  S.scene('gn-kamikita', panel(85, 'kami', 2) + '<line class="gn-div" x1="170" y1="12" x2="170" y2="164"/>' + panel(255, 'kita', 3));
  S.scene('gn-cikgu2', cikgu2('… sudah makan, cikgu.'));
  S.scene('gn-rumah', GR + '<rect class="fill" x="200" y="66" width="120" height="84"/><path class="dye" d="M190 68L260 28L330 68Z"/><rect class="paper" x="243" y="100" width="34" height="50"/>'
    + P(260, FLOOR, 1.1, { hair: 'long' }) + P(72, FLOOR, 0.9, { run: true }) + P(128, FLOOR, 0.72, { hair: 'long', run: true }) + nm(72, 'Ali') + nm(128, 'adik') + nm(260, 'Emak'));
  S.scene('gn-kelas', kelas('Hari ini … akan belajar.'));
  S.scene('gn-bola', GR + P(150, FLOOR, 1, { run: true }) + ball(212, 141, 9) + '<path class="ink" d="M236 136h16M232 146h12" opacity=".6"/>' + nm(150, 'Ali'));
  S.scene('gn-kenal', GR + kid(110, { armUp: true }) + kid(245, { hair: 'long' }) + bub(110, 0.95, 'Nama saya Ali.') + nm(110, 'Ali') + nm(245, 'Mira'));
  S.scene('gn-lukis', GR + kid(132, { hair: 'long', armUp2: true }) + '<path class="ink" d="M182 150l14-82M250 150l-14-82M216 108v42"/><rect class="paper" x="172" y="52" width="88" height="58" rx="2"/><circle class="kin" cx="192" cy="68" r="7"/><path class="dye" d="M176 106q22-24 44-6q16-12 36 6z"/>' + nm(132, 'Siti'));
  S.scene('gn-pantai', '<circle class="kin" cx="292" cy="36" r="16"/><rect class="soft" x="10" y="96" width="320" height="54" rx="4"/><path class="ink" d="M20 108q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" opacity=".6"/>'
    + GR + P(95, FLOOR, 1.1) + P(150, FLOOR, 1.05, { hair: 'long' }) + P(205, FLOOR, 0.75, { armUp: true, armUp2: true }));

  const SAYA = pic('gn-saya', 'Ali bercakap kepada Siti. Ali berkata: Saya suka bermain bola.');
  const KAMU = pic('gn-kamu', 'Ali memegang lukisan. Siti berkata kepada Ali: Kamu pandai melukis.');
  const CIKGU = pic('gn-cikgu', 'Amin bercakap kepada Cikgu Rahmah.');
  const DIA = pic('gn-dia', 'Ali bercakap kepada Siti dan menunjuk ke arah Amin yang sedang berlari. Ali berkata: Dia suka berlari.');
  const MEREKA = pic('gn-mereka', 'Ali bercakap kepada Siti dan menunjuk tiga orang kawan yang bermain bola. Ali berkata: Mereka bermain bola.');
  const KAMIKITA = pic('gn-kamikita', 'Dua gambar. Kami: saya dan dia dalam bulatan, kamu di luar. Kita: saya, dia dan kamu dalam bulatan.');

  window.Studio.topic({
    id: 'b-ganti', subject: 'malay', title: 'Kata ganti nama diri',
    unit: 'Tatabahasa',
    blurb: 'Kenali saya, kamu, awak, dia, mereka, kami dan kita. Pilih kata yang betul untuk orang yang bercakap, orang yang mendengar dan orang lain.'
      + g('Meet the Malay words for I, you, he or she, they and we. Choose the right one for the speaker, the listener and other people.'),
    badge: { name: 'Pandai berbual', glyph: 'say' },
    lessons: [
      {
        id: 'saya', title: 'Saya dan kamu', mins: 5,
        goal: 'Gunakan saya untuk diri sendiri, dan kamu atau awak untuk orang yang mendengar.' + g('Use saya for yourself, and kamu or awak for the person listening.'),
        screens: [
          { type: 'choice', fig: SAYA,
            ask: 'Ali berkata, “Saya suka bermain bola.” Siapakah yang suka bermain bola?' + g('Ali says, “Saya suka bermain bola.” Who likes playing football?'),
            options: ['Ali', 'Siti'], answer: 0, cols: true,
            wrong: { 1: 'Siti sedang mendengar. Lihat siapa yang bercakap.' + g('Siti is listening. Look at who is speaking.') },
            hint: 'Lihat gambar. Siapakah yang bercakap?' + g('Look at the picture. Who is speaking?'),
            why: 'Ali yang bercakap. Apabila Ali berkata saya, dia bercakap tentang dirinya.' + g('Ali is speaking. When Ali says saya, he is talking about himself.') },
          { type: 'say', title: 'Saya', fig: SAYA,
            text: `${term('Saya')} ialah orang yang bercakap. Kita menggunakan kata saya untuk diri sendiri.` + g('Saya means I or me: the person speaking. We use it for ourselves.') },
          { type: 'choice', fig: KAMU,
            ask: 'Siti berkata kepada Ali, “Kamu pandai melukis.” Siapakah yang pandai melukis?' + g('Siti says to Ali, “Kamu pandai melukis.” Who is good at drawing?'),
            options: ['Ali', 'Siti'], answer: 0, cols: true,
            wrong: { 1: 'Siti yang bercakap. Untuk dirinya, Siti akan berkata saya.' + g('Siti is speaking. For herself, Siti would say saya.') },
            hint: 'Siti bercakap kepada siapa?' + g('Who is Siti talking to?'),
            why: 'Siti bercakap kepada Ali. Kamu ialah Ali, orang yang mendengar.' + g('Siti is talking to Ali. Kamu is Ali, the person listening.') },
          { type: 'say', title: 'Kamu dan awak', fig: KAMU,
            text: [`${term('Kamu')} dan ${term('awak')} ialah orang yang mendengar. Kita menggunakan kamu atau awak dengan kawan.` + g('Kamu and awak mean you: the person listening. We use them with friends.'),
              `Saya, kamu dan awak ialah ${term('kata ganti nama diri')}.` + g('These words are personal pronouns.')] },
          { type: 'fill', fig: pic('gn-pensel', 'Ali memegang dua batang pensel dan bercakap kepada Siti.'),
            ask: 'Ali bercakap kepada Siti. Isi tempat kosong.' + g('Ali is talking to Siti. Fill in the gaps.'),
            template: '“Siti, {0} ada dua batang pensel. Ini untuk {1}.”', bank: ['saya', 'kamu', 'awak'], answers: ['saya', ['kamu', 'awak']], reuse: true,
            wrong: { kamu: 'Kamu ialah Siti, orang yang mendengar. Siapakah yang ada dua batang pensel?' + g('Kamu is Siti, the listener. Who has two pencils?'),
              awak: 'Awak ialah Siti, orang yang mendengar. Siapakah yang ada dua batang pensel?' + g('Awak is Siti, the listener. Who has two pencils?'),
              saya: 'Ali memberikan pensel kepada Siti. Siti ialah orang yang mendengar.' + g('Ali is giving a pencil to Siti. Siti is the person listening.') },
            hint: 'Siapakah yang bercakap, dan siapakah yang mendengar?' + g('Who is speaking, and who is listening?'),
            why: 'Ali yang bercakap, jadi dia berkata saya. Siti yang mendengar, jadi Ali berkata kamu atau awak.' + g('Ali is speaking, so he says saya. Siti is listening, so Ali says kamu or awak.') },
          { type: 'choice', fig: CIKGU, text: 'Amin bercakap kepada Cikgu Rahmah.' + g('Amin is talking to his teacher, Cikgu Rahmah.'),
            ask: '“… sudah siap, cikgu.” Kata manakah yang sopan dan betul?' + g('“… have finished, teacher.” Which word is polite and right?'),
            options: ['Saya', 'Aku', 'Kamu'], answer: 0, cols: true,
            wrong: { 1: 'Kita menggunakan aku dengan kawan rapat sahaja. Dengan guru, kita memilih kata yang lebih sopan.' + g('We use aku only with close friends. With a teacher, we choose a more polite word.'),
              2: 'Kamu ialah orang yang mendengar, iaitu cikgu. Siapakah yang sudah siap?' + g('Kamu is the person listening, the teacher. Who has finished?') },
            hint: 'Amin bercakap tentang dirinya kepada orang dewasa.' + g('Amin is talking about himself to an adult.'),
            why: 'Saya ialah kata yang sopan. Kita menggunakan saya dengan guru dan orang dewasa.' + g('Saya is polite. We use it with teachers and other adults.') },
          { type: 'choice', text: 'Amin mahu bertanya kepada Cikgu Rahmah.' + g('Amin wants to ask Cikgu Rahmah something.'),
            ask: 'Ayat manakah yang sopan?' + g('Which sentence is polite?'),
            options: ['Cikgu sudah makan?', 'Kamu sudah makan?', 'Awak sudah makan?'], answer: 0,
            wrong: { 1: 'Kita menggunakan kamu dengan kawan. Untuk guru, ada cara yang lebih sopan.' + g('We use kamu with friends. For a teacher, there is a more polite way.'),
              2: 'Kita menggunakan awak dengan kawan. Untuk guru, ada cara yang lebih sopan.' + g('We use awak with friends. For a teacher, there is a more polite way.') },
            hint: 'Bagaimanakah kamu memanggil guru kamu di sekolah?' + g('What do you call your teacher at school?'),
            why: 'Kita memanggil guru dengan panggilan cikgu, bukan kamu atau awak. Ini lebih sopan.' + g('We call a teacher cikgu, not kamu or awak. It is more polite.') },
          { type: 'widget', fig: pic('gn-buku', 'Siti bercakap kepada Ali. Ali memegang sebuah buku.'),
            ask: 'Siti suka buku Ali. Siti berkata kepada Ali. Bina ayat Siti.' + g('Siti likes Ali’s book. She tells Ali. Build what Siti says.'),
            widget: { type: 'build', words: ['Saya', 'suka', 'buku', 'kamu', '.'], extra: ['Kamu'],
              wrong: { Kamu: 'Siti yang suka buku itu. Siapakah yang bercakap?' + g('Siti is the one who likes the book. Who is speaking?') } },
            why: '“Saya suka buku kamu.” Saya ialah Siti, yang bercakap. Kamu ialah Ali, yang mendengar.' + g('Saya is Siti, who is speaking. Kamu is Ali, who is listening.') },
          { type: 'choice', fig: pic('gn-beri', 'Mira memegang bola dan bercakap kepada Amin. Mira berkata: Amin, ini bola …'),
            text: 'Ini bola Amin. Mira memberikan bola itu kepada Amin.' + g('This is Amin’s ball. Mira gives it back to Amin.'),
            ask: '“Amin, ini bola …” Kata manakah yang betul?' + g('“Amin, this is … ball.” Which word is right?'),
            options: ['awak', 'saya'], answer: 0, cols: true,
            wrong: { 1: 'Bola itu bukan milik Mira. Mira bercakap kepada siapa?' + g('The ball is not Mira’s. Who is Mira talking to?') },
            hint: 'Bola itu milik siapa?' + g('Whose ball is it?'),
            why: 'Bola itu milik Amin, orang yang mendengar. Jadi Mira berkata awak. Kamu pun betul.' + g('The ball is Amin’s, and Amin is listening. So Mira says awak. Kamu is right too.') },
        ],
        takeaways: [
          'Saya ialah orang yang bercakap.' + g('Saya means I: the person speaking.'),
          'Kamu dan awak ialah orang yang mendengar.' + g('Kamu and awak mean you: the person listening.'),
          'Dengan guru, kita menggunakan saya dan memanggil guru cikgu.' + g('With a teacher, we say saya, and we call the teacher cikgu.'),
        ],
        say: { prompt: 'Dengan ayat kamu sendiri: bilakah kita menggunakan saya, dan bilakah kita menggunakan kamu?' + g('In your own words: when do we use saya, and when do we use kamu?'),
          ref: 'Saya untuk orang yang bercakap. Kamu untuk orang yang mendengar.' + g('Saya is for the person speaking. Kamu is for the person listening.') },
      },
      {
        id: 'dia', title: 'Dia dan mereka', mins: 5,
        goal: 'Gunakan dia untuk seorang lain, dan mereka untuk lebih daripada seorang.' + g('Use dia for one other person, and mereka for more than one.'),
        screens: [
          { type: 'choice', fig: DIA,
            ask: 'Ali berkata kepada Siti, “Dia suka berlari.” Siapakah dia?' + g('Ali says to Siti, “Dia suka berlari.” Who is dia?'),
            options: ['Amin', 'Siti', 'Ali'], answer: 0, cols: true,
            wrong: { 1: 'Siti sedang mendengar. Untuk Siti, Ali akan berkata kamu.' + g('Siti is listening. For Siti, Ali would say kamu.'),
              2: 'Ali yang bercakap. Untuk dirinya, Ali akan berkata saya.' + g('Ali is speaking. For himself, Ali would say saya.') },
            hint: 'Ali menunjuk ke arah siapa?' + g('Who is Ali pointing at?'),
            why: 'Dia ialah Amin. Amin tidak bercakap dan tidak mendengar. Ali bercerita tentang Amin.' + g('Dia is Amin. Amin is not speaking or listening. Ali is telling Siti about him.') },
          { type: 'say', title: 'Dia', fig: DIA,
            text: `${term('Dia')} ialah orang lain, seorang sahaja. Dia bukan orang yang bercakap, dan bukan orang yang mendengar.` + g('Dia means he or she: one other person, not the speaker and not the listener.') },
          { type: 'choice', fig: pic('gn-kakak', 'Siti bercakap kepada Ali dan menunjuk ke arah Mira.'),
            ask: 'Siti bercakap kepada Ali tentang Mira. “… kakak saya.” Kata manakah yang betul?' + g('Siti is telling Ali about Mira. “… is my big sister.” Which word is right?'),
            options: ['Dia', 'Kamu', 'Saya'], answer: 0, cols: true,
            wrong: { 1: 'Kamu ialah orang yang mendengar, iaitu Ali. Siti bercakap tentang Mira.' + g('Kamu is the listener, Ali. Siti is talking about Mira.'),
              2: 'Saya ialah Siti, orang yang bercakap. Siti bercakap tentang Mira.' + g('Saya is Siti, the speaker. Siti is talking about Mira.') },
            hint: 'Siti bercerita tentang orang lain.' + g('Siti is telling about someone else.'),
            why: 'Mira ialah orang lain, seorang sahaja. Jadi Siti berkata dia. Dia untuk lelaki dan juga perempuan.' + g('Mira is one other person, so Siti says dia. Dia is for boys and girls.') },
          { type: 'choice', fig: pic('gn-mereka-q', 'Ali bercakap kepada Siti dan menunjuk tiga orang kawan yang bermain bola.'),
            ask: 'Ali menunjuk tiga orang kawan. “… bermain bola.” Kata manakah yang betul?' + g('Ali points at three friends. “… are playing football.” Which word is right?'),
            options: ['Mereka', 'Dia', 'Kamu'], answer: 0, cols: true,
            wrong: { 1: 'Dia untuk seorang sahaja. Kira berapa orang yang bermain.' + g('Dia is for one person only. Count how many are playing.'),
              2: 'Kamu ialah orang yang mendengar, iaitu Siti. Siti tidak bermain bola.' + g('Kamu is the listener, Siti. Siti is not playing football.') },
            hint: 'Berapa orang yang bermain bola?' + g('How many children are playing football?'),
            why: 'Tiga orang kawan itu lebih daripada seorang. Jadi Ali berkata mereka.' + g('Three friends are more than one person. So Ali says mereka.') },
          { type: 'say', title: 'Mereka', fig: MEREKA,
            text: `${term('Mereka')} ialah orang lain, lebih daripada seorang. Seorang: dia. Dua orang atau lebih: mereka.` + g('Mereka means they: more than one other person. One person: dia. Two or more: mereka.') },
          { type: 'sort', ask: 'Dia atau mereka?' + g('Dia or mereka?'), bins: ['Dia', 'Mereka'],
            items: [['Ali', 0], ['Siti dan Mira', 1], ['adik saya', 0], ['emak dan ayah', 1], ['abang saya', 0], ['tiga orang murid', 1]],
            hint: 'Kira orangnya. Seorang, atau lebih daripada seorang?' + g('Count the people. One, or more than one?'),
            why: 'Ali seorang sahaja, jadi dia. Siti dan Mira dua orang, jadi mereka.' + g('Ali is one person, so dia. Siti and Mira are two people, so mereka.') },
          { type: 'fill', fig: pic('gn-renang', 'Ali dan Amin berenang di kolam renang.'),
            ask: 'Pilih kata yang betul.' + g('Choose the right word.'),
            template: 'Ali dan Amin suka berenang. Setiap petang, {0} pergi ke kolam renang.', bank: ['mereka', 'dia', 'kamu'], answers: ['mereka'],
            wrong: { dia: 'Dia untuk seorang sahaja. Ali dan Amin berapa orang?' + g('Dia is for one person only. How many are Ali and Amin?'),
              kamu: 'Kamu ialah orang yang mendengar. Di sini kita bercerita tentang Ali dan Amin.' + g('Kamu is the listener. Here we are telling about Ali and Amin.') },
            hint: 'Ali dan Amin: seorang, atau lebih daripada seorang?' + g('Ali and Amin: one person, or more than one?'),
            why: 'Ali dan Amin dua orang. Jadi kita menggunakan mereka.' + g('Ali and Amin are two people. So we use mereka.') },
          { type: 'widget', fig: pic('gn-kantin', 'Amin dan Mira makan di kantin.'),
            text: 'Amin dan Mira di kantin.' + g('Amin and Mira are at the canteen.'),
            ask: 'Bina ayat tentang Amin dan Mira.' + g('Build a sentence about Amin and Mira.'),
            widget: { type: 'build', words: ['Mereka', 'makan', 'nasi', 'goreng', '.'], extra: ['Dia'],
              wrong: { Dia: 'Dia untuk seorang sahaja. Berapa orang yang makan?' + g('Dia is for one person only. How many are eating?') } },
            why: '“Mereka makan nasi goreng.” Amin dan Mira dua orang, jadi kita menggunakan mereka.' + g('Amin and Mira are two people, so we use mereka.') },
          { type: 'choice', text: 'Emak dan ayah pergi ke pasar.' + g('Mum and Dad go to the market.'),
            ask: 'Ayat manakah yang sesuai selepas itu?' + g('Which sentence comes next?'),
            options: ['Mereka membeli ikan.', 'Dia membeli ikan.', 'Kamu membeli ikan.'], answer: 0,
            wrong: { 1: 'Dia untuk seorang sahaja. Emak dan ayah berapa orang?' + g('Dia is for one person only. How many are Mum and Dad?'),
              2: 'Kamu ialah orang yang mendengar. Kita bercerita tentang emak dan ayah.' + g('Kamu is the listener. We are telling about Mum and Dad.') },
            hint: 'Emak dan ayah: seorang, atau lebih daripada seorang?' + g('Mum and Dad: one person, or more than one?'),
            why: 'Emak dan ayah dua orang. Jadi kita berkata, “Mereka membeli ikan.”' + g('Mum and Dad are two people. So we say, “Mereka membeli ikan.”') },
        ],
        takeaways: [
          'Dia ialah orang lain, seorang sahaja: lelaki atau perempuan.' + g('Dia means he or she: one other person, a boy or a girl.'),
          'Mereka ialah orang lain, lebih daripada seorang.' + g('Mereka means they: more than one other person.'),
          'Kira orangnya. Seorang: dia. Dua orang atau lebih: mereka.' + g('Count the people. One is dia; two or more is mereka.'),
        ],
        say: { prompt: 'Dengan ayat kamu sendiri: apakah perbezaan antara dia dengan mereka?' + g('In your own words: what is the difference between dia and mereka?'),
          ref: 'Dia untuk seorang lain. Mereka untuk lebih daripada seorang.' + g('Dia is for one other person. Mereka is for more than one.') },
      },
      {
        id: 'kami', title: 'Kami atau kita', mins: 5,
        goal: 'Pilih kami atau kita. Adakah orang yang mendengar termasuk?' + g('Choose kami or kita. Is the person listening included?'),
        screens: [
          { type: 'choice', fig: pic('gn-kami', 'Ali dan Amin berdiri bersama. Siti berdiri jauh. Ali berkata kepada Siti: Kami hendak bermain bola.'),
            ask: 'Ali berkata kepada Siti, “Kami hendak bermain bola.” Siapakah yang akan bermain?' + g('Ali says to Siti, “Kami hendak bermain bola.” Who will play?'),
            options: ['Ali dan Amin', 'Ali, Amin dan Siti', 'Siti sahaja'], answer: 0,
            wrong: { 1: 'Lihat siapa yang berdiri bersama Ali. Adakah Siti bersama mereka?' + g('Look at who is standing with Ali. Is Siti with them?'),
              2: 'Siti sedang mendengar. Ali bercakap tentang dirinya juga.' + g('Siti is listening. Ali is talking about himself too.') },
            hint: 'Siapakah yang berdiri bersama Ali?' + g('Who is standing with Ali?'),
            why: 'Kami ialah Ali dan Amin. Siti, orang yang mendengar, tidak termasuk.' + g('Kami is Ali and Amin. Siti, the listener, is not included.') },
          { type: 'choice', fig: pic('gn-kita', 'Ali, Amin dan Siti berdiri bersama. Ali berkata: Mari kita bermain bola.'),
            ask: 'Kali ini Ali berkata kepada Siti, “Mari kita bermain bola.” Siapakah yang akan bermain?' + g('This time Ali says to Siti, “Mari kita bermain bola.” Who will play?'),
            options: ['Ali, Amin dan Siti', 'Ali dan Amin', 'Siti sahaja'], answer: 0,
            wrong: { 1: 'Ali berkata mari. Dia mengajak Siti. Adakah Siti ikut?' + g('Ali says mari, which means come. He is inviting Siti. Does Siti join in?'),
              2: 'Ali dan Amin juga akan bermain. Lihat gambar.' + g('Ali and Amin will play too. Look at the picture.') },
            hint: 'Siapakah yang berdiri bersama Ali sekarang?' + g('Who is standing with Ali now?'),
            why: 'Kita ialah Ali, Amin dan Siti. Siti, orang yang mendengar, termasuk.' + g('Kita is Ali, Amin and Siti. Siti, the listener, is included.') },
          { type: 'say', title: 'Kami dan kita', fig: KAMIKITA,
            text: [`${term('Kami')}: saya dan orang lain. Orang yang mendengar tidak termasuk.` + g('Kami means we, without the listener.'),
              `${term('Kita')}: saya dan orang yang mendengar juga.` + g('Kita means we, with the listener.')] },
          { type: 'sort', ask: 'Kamu ialah orang yang mendengar. Kami atau kita?' + g('You are the listener. Kami or kita?'), bins: ['Kami', 'Kita'],
            items: [['saya dan kamu', 1], ['saya dan emak saya', 0], ['saya, kamu dan Ali', 1], ['saya dan abang saya', 0]],
            hint: 'Adakah kamu, orang yang mendengar, termasuk?' + g('Are you, the listener, included?'),
            why: 'Jika kamu termasuk, pilih kita. Jika kamu tidak termasuk, pilih kami.' + g('If you are included, choose kita. If you are not, choose kami.') },
          { type: 'choice', fig: pic('gn-cikgu2', 'Siti dan Mira bercakap kepada Cikgu Rahmah.'),
            text: 'Siti dan Mira sudah makan. Siti bercakap kepada Cikgu Rahmah.' + g('Siti and Mira have eaten. Siti is talking to Cikgu Rahmah.'),
            ask: '“… sudah makan, cikgu.” Kata manakah yang betul?' + g('“… have eaten, teacher.” Which word is right?'),
            options: ['Kami', 'Kita'], answer: 0, cols: true,
            wrong: { 1: 'Kita termasuk orang yang mendengar. Adakah cikgu makan bersama Siti dan Mira?' + g('Kita includes the listener. Did the teacher eat with Siti and Mira?') },
            hint: 'Siapakah yang mendengar? Adakah dia makan bersama Siti dan Mira?' + g('Who is listening? Did she eat with Siti and Mira?'),
            why: 'Cikgu tidak makan bersama Siti dan Mira. Orang yang mendengar tidak termasuk, jadi Siti berkata kami.' + g('The teacher did not eat with them. The listener is not included, so Siti says kami.') },
          { type: 'choice', text: 'Amin mengajak Ali pergi ke kantin bersama.' + g('Amin asks Ali to go to the canteen with him.'),
            ask: '“Ali, mari … pergi ke kantin.” Kata manakah yang betul?' + g('“Ali, let’s … go to the canteen.” Which word is right?'),
            options: ['kita', 'kami', 'mereka'], answer: 0, cols: true,
            wrong: { 1: 'Amin mengajak Ali. Adakah Ali, orang yang mendengar, termasuk?' + g('Amin is inviting Ali. Is Ali, the listener, included?'),
              2: 'Mereka untuk orang lain. Amin dan Ali sendiri yang akan pergi.' + g('Mereka is for other people. Amin and Ali are the ones going.') },
            hint: 'Siapakah yang akan pergi ke kantin?' + g('Who will go to the canteen?'),
            why: 'Amin dan Ali akan pergi bersama. Ali, orang yang mendengar, termasuk. Jadi Amin berkata kita.' + g('Amin and Ali will go together. Ali, the listener, is included. So Amin says kita.') },
          { type: 'fill', text: 'Siti dan Mira hendak ke taman. Siti berkata kepada Ali:' + g('Siti and Mira are going to the park. Siti says to Ali:'),
            ask: 'Isi tempat kosong dengan kami atau kita.' + g('Fill in the gaps with kami or kita.'),
            template: '“Ali, {0} hendak ke taman. Mari {1} pergi bersama.”', bank: ['kami', 'kita'], answers: ['kami', 'kita'], reuse: true,
            wrong: { kita: 'Pada mulanya, Siti bercakap tentang dirinya dan Mira sahaja. Adakah Ali termasuk?' + g('At first, Siti talks only about herself and Mira. Is Ali included?'),
              kami: 'Mari bermaksud Siti mengajak Ali. Adakah Ali termasuk sekarang?' + g('Mari means Siti is inviting Ali. Is Ali included now?') },
            hint: 'Ayat pertama: adakah Ali termasuk? Ayat kedua: Siti mengajak Ali.' + g('First sentence: is Ali included? Second sentence: Siti invites Ali.'),
            why: 'Pada mulanya, Ali tidak termasuk, jadi kami. Kemudian Siti mengajak Ali, jadi kita.' + g('At first, Ali is not included, so kami. Then Siti invites Ali, so kita.') },
          { type: 'widget', fig: pic('gn-rumah', 'Ali dan adik pulang ke rumah. Emak berdiri di pintu.'),
            text: 'Ali dan adik pulang dari sekolah. Emak menunggu di rumah.' + g('Ali and his little sister come home from school. Mum is waiting at home.'),
            ask: 'Ali bercakap kepada emak. Bina ayat Ali.' + g('Ali speaks to Mum. Build what Ali says.'),
            widget: { type: 'build', words: ['Emak', ',', 'kami', 'sudah', 'pulang', '.'], extra: ['kita'],
              wrong: { kita: 'Emak tidak pulang bersama Ali dan adik. Adakah emak termasuk?' + g('Mum did not come home with Ali and his sister. Is Mum included?') } },
            why: '“Emak, kami sudah pulang.” Kami ialah Ali dan adik. Emak, orang yang mendengar, tidak termasuk.' + g('Kami is Ali and his sister. Mum, the listener, is not included.') },
          { type: 'choice', fig: pic('gn-kelas', 'Cikgu Rahmah bercakap kepada murid dalam kelas.'),
            text: 'Cikgu Rahmah bercakap kepada murid dalam kelas.' + g('Cikgu Rahmah talks to the pupils in her class.'),
            ask: '“Hari ini … akan belajar tentang haiwan.” Kata manakah yang betul?' + g('“Today … will learn about animals.” Which word is right?'),
            options: ['kita', 'kami', 'mereka'], answer: 0, cols: true,
            wrong: { 1: 'Kami tidak termasuk orang yang mendengar. Adakah murid juga akan belajar?' + g('Kami leaves out the listeners. Will the pupils learn too?'),
              2: 'Mereka untuk orang lain. Cikgu bercakap terus kepada murid di hadapannya.' + g('Mereka is for other people. The teacher is talking straight to the pupils in front of her.') },
            hint: 'Siapakah yang akan belajar? Adakah murid yang mendengar termasuk?' + g('Who will learn? Are the pupils who are listening included?'),
            why: 'Cikgu dan murid akan belajar bersama. Murid yang mendengar termasuk, jadi cikgu berkata kita.' + g('The teacher and pupils will learn together. The pupils listening are included, so she says kita.') },
        ],
        takeaways: [
          'Kami: saya dan orang lain, tanpa orang yang mendengar.' + g('Kami means we, without the listener.'),
          'Kita: saya dan orang yang mendengar juga.' + g('Kita means we, with the listener.'),
          'Tanya diri sendiri: adakah orang yang mendengar termasuk?' + g('Ask yourself: is the listener included?'),
        ],
        say: { prompt: 'Dengan ayat kamu sendiri: apakah perbezaan antara kami dengan kita?' + g('In your own words: what is the difference between kami and kita?'),
          ref: 'Kami tidak termasuk orang yang mendengar. Kita termasuk orang yang mendengar.' + g('Kami leaves out the listener. Kita includes the listener.') },
      },
      {
        id: 'ganti', title: 'Ganti nama dalam ayat', mins: 5,
        goal: 'Gantikan nama dengan kata ganti nama diri yang betul, dan bina ayat.' + g('Replace a name with the right pronoun, and build sentences.'),
        screens: [
          { type: 'choice', fig: pic('gn-bola', 'Ali berlari dan menendang bola.'),
            ask: 'Ayat manakah yang lebih baik?' + g('Which one sounds better?'),
            options: ['Ali suka bola. Ali bermain setiap hari.', 'Ali suka bola. Dia bermain setiap hari.'], answer: 1,
            wrong: { 0: 'Nama Ali disebut dua kali. Bunyinya berulang.' + g('The name Ali is said twice. It sounds repeated.') },
            hint: 'Kira berapa kali nama Ali disebut.' + g('Count how many times the name Ali is said.'),
            why: 'Dia menggantikan nama Ali. Kita tidak perlu menyebut nama Ali sekali lagi.' + g('Dia takes the place of Ali’s name. We do not need to say Ali again.') },
          { type: 'say', title: 'Ganti nama', fig: line(`Ali suka bola. ${hl('Dia')} bermain setiap hari.`),
            text: 'Kata ganti nama diri menggantikan nama. Jadi kita tidak perlu menyebut nama yang sama berulang kali.' + g('A personal pronoun takes the place of a name, so we do not repeat the same name.') },
          { type: 'widget', ask: 'Tekan kata yang menggantikan nama Mira.' + g('Tap the word that takes the place of Mira’s name.'),
            widget: { type: 'mark', text: 'Mira pergi ke sekolah. Dia membawa beg baru.', answers: [4], what: 'pronoun',
              notes: notes(['pergi', 'ke', 'sekolah', 'membawa', 'beg', 'baru'], 'Kata ini bukan kata ganti nama diri. Siapakah yang membawa beg?' + g('This word is not a pronoun. Who is carrying the bag?'),
                { Mira: 'Mira ialah nama. Cari kata yang menggantikan nama itu.' + g('Mira is a name. Find the word that takes its place.') }) },
            hint: 'Siapakah yang membawa beg baru?' + g('Who is carrying a new bag?'),
            why: 'Dia menggantikan nama Mira. Dia ialah Mira.' + g('Dia takes the place of Mira’s name. Dia is Mira.') },
          { type: 'choice', fig: pic('gn-kenal', 'Ali melambai kepada Mira. Ali berkata: Nama saya Ali.'),
            text: 'Ali bercerita tentang dirinya.' + g('Ali is telling about himself.'),
            ask: '“Nama saya Ali. … berumur tujuh tahun.” Kata manakah yang betul?' + g('“My name is Ali. … am seven years old.” Which word is right?'),
            options: ['Saya', 'Dia', 'Mereka'], answer: 0, cols: true,
            wrong: { 1: 'Dia untuk orang lain. Ali bercerita tentang dirinya sendiri.' + g('Dia is for someone else. Ali is telling about himself.'),
              2: 'Mereka untuk lebih daripada seorang. Ali bercerita tentang dirinya seorang.' + g('Mereka is for more than one. Ali is telling about himself alone.') },
            hint: 'Ali bercerita tentang siapa?' + g('Who is Ali telling about?'),
            why: 'Ali bercerita tentang dirinya, jadi dia berkata saya.' + g('Ali is telling about himself, so he says saya.') },
          { type: 'fill', ask: 'Pilih kata yang menggantikan abang saya.' + g('Choose the word that takes the place of my big brother.'),
            template: 'Abang saya tinggi. {0} suka bermain bola keranjang.', bank: ['Dia', 'Mereka', 'Kamu'], answers: ['Dia'],
            wrong: { Mereka: 'Mereka untuk lebih daripada seorang. Berapa orang abang dalam ayat ini?' + g('Mereka is for more than one. How many big brothers are in this sentence?'),
              Kamu: 'Kamu ialah orang yang mendengar. Ayat ini bercerita tentang abang saya.' + g('Kamu is the listener. This sentence tells about my big brother.') },
            hint: 'Abang saya: seorang, atau lebih daripada seorang?' + g('My big brother: one person, or more than one?'),
            why: 'Abang saya ialah orang lain, seorang sahaja. Jadi kita menggunakan dia.' + g('My big brother is one other person. So we use dia.') },
          { type: 'widget', fig: pic('gn-lukis', 'Siti melukis gambar.'),
            text: 'Siti suka melukis.' + g('Siti likes drawing.'),
            ask: 'Bina ayat seterusnya. Jangan sebut nama Siti lagi.' + g('Build the next sentence. Do not say Siti’s name again.'),
            widget: { type: 'build', words: ['Dia', 'melukis', 'setiap', 'hari', '.'], extra: ['Mereka'],
              wrong: { Mereka: 'Mereka untuk lebih daripada seorang. Siti seorang sahaja.' + g('Mereka is for more than one. Siti is one person.') } },
            why: '“Dia melukis setiap hari.” Dia menggantikan nama Siti.' + g('Dia takes the place of Siti’s name.') },
          { type: 'choice', text: 'Siti bercakap kepada Mira tentang Ali dan Amin.' + g('Siti is talking to Mira about Ali and Amin.'),
            ask: '“Ali dan Amin kawan saya. … tinggal di Bedok.” Kata manakah yang betul?' + g('“Ali and Amin are my friends. … live in Bedok.” Which word is right?'),
            options: ['Mereka', 'Kami', 'Dia'], answer: 0, cols: true,
            wrong: { 1: 'Kami termasuk orang yang bercakap. Adakah Siti tinggal bersama Ali dan Amin?' + g('Kami includes the speaker. Does Siti live with Ali and Amin?'),
              2: 'Dia untuk seorang sahaja. Berapa orang kawan Siti dalam ayat ini?' + g('Dia is for one person only. How many of Siti’s friends are in this sentence?') },
            hint: 'Ali dan Amin: berapa orang? Adakah Siti termasuk?' + g('Ali and Amin: how many? Is Siti included?'),
            why: 'Ali dan Amin ialah dua orang lain. Siti tidak termasuk, jadi dia berkata mereka.' + g('Ali and Amin are two other people. Siti is not included, so she says mereka.') },
          { type: 'widget', fig: pic('gn-pantai', 'Ayah, emak dan seorang anak di pantai.'),
            text: 'Kamu pergi ke pantai bersama keluarga. Kemudian kamu bercerita kepada kawan.' + g('You went to the beach with your family. Then you tell a friend about it.'),
            ask: 'Bina ayat kamu.' + g('Build your sentence.'),
            widget: { type: 'build', words: ['Kami', 'bermain', 'di', 'pantai', '.'], extra: ['Kita'],
              wrong: { Kita: 'Kawan kamu tidak pergi ke pantai. Adakah dia termasuk?' + g('Your friend did not go to the beach. Is your friend included?') } },
            why: '“Kami bermain di pantai.” Kawan kamu yang mendengar tidak pergi, jadi kami.' + g('Your friend, who is listening, did not go, so kami.') },
          { type: 'write', text: 'Sekarang tulis tentang diri kamu.' + g('Now write about yourself.'),
            starter: 'Saya suka', ask: 'Lengkapkan ayat ini.' + g('Finish this sentence.'), min: 1,
            short: 'Tambahkan apa yang kamu suka.' + g('Add what you like.'),
            example: 'Saya suka makan nasi lemak.',
            hint: 'Apakah yang kamu suka makan atau buat?' + g('What do you like eating or doing?'),
            why: 'Kamu bercerita tentang diri kamu, jadi kamu menggunakan saya.' + g('You are telling about yourself, so you use saya.') },
        ],
        takeaways: [
          'Kata ganti nama diri menggantikan nama.' + g('A personal pronoun takes the place of a name.'),
          'Seorang lain: dia. Lebih daripada seorang: mereka.' + g('One other person: dia. More than one: mereka.'),
          'Untuk diri sendiri, gunakan saya.' + g('For yourself, use saya.'),
        ],
        say: { prompt: 'Dengan ayat kamu sendiri: mengapakah kita menggunakan kata ganti nama diri?' + g('In your own words: why do we use personal pronouns?'),
          ref: 'Kata ganti nama diri menggantikan nama. Jadi kita tidak perlu menyebut nama yang sama berulang kali.' + g('A pronoun takes the place of a name, so we do not repeat the same name.') },
      },
    ],
    keyIdeas: [
      { id: 'saya', text: '<b>Saya</b> ialah orang yang bercakap. Saya ialah kata yang sopan. Kita menggunakan saya dengan guru dan orang dewasa.' + g('Saya means I: the person speaking. It is polite, so we use it with teachers and adults.'),
        say: 'Siapakah saya, dan bilakah kita menggunakannya?' + g('Who is saya, and when do we use it?') },
      { id: 'kamu', text: '<b>Kamu</b> dan <b>awak</b> ialah orang yang mendengar. Kita menggunakannya dengan kawan. Kita memanggil guru dengan panggilan cikgu.' + g('Kamu and awak mean you: the person listening. We use them with friends. We call a teacher cikgu.'),
        say: 'Siapakah kamu dalam perbualan?' + g('Who is kamu in a conversation?') },
      { id: 'dia', text: '<b>Dia</b> ialah orang lain, seorang sahaja: lelaki atau perempuan.' + g('Dia means he or she: one other person, a boy or a girl.'),
        say: 'Siapakah dia?' + g('Who is dia?') },
      { id: 'mereka', text: '<b>Mereka</b> ialah orang lain, lebih daripada seorang: Ali dan Siti, emak dan ayah.' + g('Mereka means they: more than one other person, like Ali and Siti, or Mum and Dad.'),
        say: 'Bilakah kita menggunakan mereka?' + g('When do we use mereka?') },
      { id: 'kamikita', text: '<b>Kami</b>: saya dan orang lain, tanpa orang yang mendengar. <b>Kita</b>: saya dan orang yang mendengar juga.' + g('Kami means we, without the listener. Kita means we, with the listener.'),
        say: 'Apakah perbezaan antara kami dengan kita?' + g('What is the difference between kami and kita?'), fig: KAMIKITA },
      { id: 'ganti', text: 'Kata ganti nama diri <b>menggantikan nama</b>. Ali suka bola. Dia bermain setiap hari.' + g('A personal pronoun takes the place of a name, so we do not repeat it.'),
        say: 'Apakah tugas kata ganti nama diri?' + g('What job does a personal pronoun do?') },
    ],
    glossary: [
      { term: 'kata ganti nama diri', def: 'Kata yang menggantikan nama orang: saya, kamu, awak, dia, mereka, kami dan kita.' + g('A word that takes the place of a person’s name. A personal pronoun.') },
      { term: 'saya', def: 'Orang yang bercakap. Saya ialah kata yang sopan.' + g('I or me: the person speaking. It is polite.') },
      { term: 'kamu, awak', def: 'Orang yang mendengar. Kita menggunakannya dengan kawan.' + g('You: the person listening. We use them with friends.') },
      { term: 'dia', def: 'Orang lain, seorang sahaja: lelaki atau perempuan.' + g('He or she: one other person.') },
      { term: 'mereka', def: 'Orang lain, lebih daripada seorang.' + g('They: more than one other person.') },
      { term: 'kami', def: 'Saya dan orang lain, tanpa orang yang mendengar.' + g('We, without the listener.') },
      { term: 'kita', def: 'Saya dan orang yang mendengar juga.' + g('We, with the listener.') },
    ],
    quiz: [
      { type: 'choice', lesson: 'saya', text: 'Amin bercakap kepada guru besar.' + g('Amin is talking to the principal.'),
        ask: '“… murid Darjah Dua.” Kata manakah yang betul?' + g('“… am a Primary 2 pupil.” Which word is right?'),
        options: ['Saya', 'Aku', 'Dia'], answer: 0, cols: true,
        why: 'Amin bercakap tentang dirinya kepada orang dewasa. Saya ialah kata yang sopan.' + g('Amin is talking about himself to an adult. Saya is polite.') },
      { type: 'choice', lesson: 'saya', text: 'Mira menyanyi dengan baik. Siti berkata kepada Mira:' + g('Mira sings well. Siti says to Mira:'),
        ask: '“… pandai menyanyi.” Kata manakah yang betul?' + g('“… are good at singing.” Which word is right?'),
        options: ['Kamu', 'Saya', 'Mereka'], answer: 0, cols: true,
        why: 'Mira ialah orang yang mendengar, jadi Siti berkata kamu.' + g('Mira is the listener, so Siti says kamu.') },
      { type: 'fill', lesson: 'dia', ask: 'Pilih kata yang betul.' + g('Choose the right word.'),
        template: 'Ayah saya seorang doktor. {0} bekerja di hospital.', bank: ['Dia', 'Mereka', 'Kita'], answers: ['Dia'],
        why: 'Ayah ialah orang lain, seorang sahaja. Jadi kita menggunakan dia.' + g('Dad is one other person. So we use dia.') },
      { type: 'choice', lesson: 'dia', text: 'Amin dan Ali berlari di padang.' + g('Amin and Ali run on the field.'),
        ask: 'Ayat manakah yang sesuai selepas itu?' + g('Which sentence comes next?'),
        options: ['Mereka berlari dengan laju.', 'Dia berlari dengan laju.', 'Kita berlari dengan laju.'], answer: 0,
        why: 'Amin dan Ali ialah dua orang lain, jadi kita menggunakan mereka.' + g('Amin and Ali are two other people, so we use mereka.') },
      { type: 'choice', lesson: 'kami', text: 'Ali dan abangnya hendak pulang. Amin masih bermain. Ali berkata kepada Amin:' + g('Ali and his big brother are going home. Amin is still playing. Ali says to Amin:'),
        ask: '“… hendak pulang sekarang.” Kata manakah yang betul?' + g('“… are going home now.” Which word is right?'),
        options: ['Kami', 'Kita'], answer: 0, cols: true,
        why: 'Amin tidak pulang bersama Ali dan abangnya. Orang yang mendengar tidak termasuk, jadi kami.' + g('Amin is not going home with them. The listener is not included, so kami.') },
      { type: 'choice', lesson: 'kami', text: 'Siti mengajak Mira menyanyi bersama.' + g('Siti asks Mira to sing with her.'),
        ask: '“Mira, mari … menyanyi.” Kata manakah yang betul?' + g('“Mira, let’s … sing.” Which word is right?'),
        options: ['kita', 'kami', 'mereka'], answer: 0, cols: true,
        why: 'Siti mengajak Mira, orang yang mendengar. Jadi Siti berkata kita.' + g('Siti is inviting Mira, the listener. So she says kita.') },
      { type: 'sort', lesson: 'kami', ask: 'Kamu ialah orang yang mendengar. Kami atau kita?' + g('You are the listener. Kami or kita?'), bins: ['Kami', 'Kita'],
        items: [['saya, kamu dan Mira', 1], ['saya dan ayah saya', 0], ['kamu dan saya', 1], ['saya dan kakak saya', 0]],
        why: 'Jika kamu termasuk, pilih kita. Jika kamu tidak termasuk, pilih kami.' + g('If you are included, choose kita. If you are not, choose kami.') },
      { type: 'widget', lesson: 'ganti', ask: 'Tekan kata yang menggantikan nama Ali dan Amin.' + g('Tap the word that takes the place of Ali and Amin.'),
        widget: { type: 'mark', text: 'Ali dan Amin pergi ke sekolah. Mereka naik bas.', answers: [6], what: 'pronoun' },
        why: 'Mereka menggantikan nama Ali dan Amin.' + g('Mereka takes the place of Ali and Amin.') },
    ],
    explain: [
      { q: 'Ali dan Amin sudah makan. Ali berkata kepada Siti, “Kita sudah makan.” Siti belum makan. Apakah yang salah? Mengapa?'
          + g('Ali and Amin have eaten. Ali says to Siti, “Kita sudah makan.” Siti has not eaten. What is wrong? Why?'),
        points: ['Ali patut berkata kami, bukan kita.' + g('Ali should say kami, not kita.'),
          'Siti, orang yang mendengar, tidak makan bersama Ali dan Amin.' + g('Siti, the listener, did not eat with Ali and Amin.'),
          'Kami tidak termasuk orang yang mendengar.' + g('Kami leaves out the listener.')],
        model: 'Ali patut berkata, “Kami sudah makan.” Siti belum makan, jadi Siti tidak termasuk. Kami tidak termasuk orang yang mendengar, tetapi kita termasuk orang yang mendengar.'
          + g('Ali should say, “Kami sudah makan.” Siti has not eaten, so she is not included. Kami leaves out the listener, but kita includes the listener.') },
      { q: 'Siti menulis, “Ali dan Amin suka bola. Dia bermain setiap hari.” Apakah yang salah? Mengapa?'
          + g('Siti wrote, “Ali dan Amin suka bola. Dia bermain setiap hari.” What is wrong? Why?'),
        points: ['Dia patut diganti dengan mereka.' + g('Dia should be changed to mereka.'),
          'Ali dan Amin ialah dua orang.' + g('Ali and Amin are two people.'),
          'Dia untuk seorang sahaja. Mereka untuk lebih daripada seorang.' + g('Dia is for one person only. Mereka is for more than one.')],
        model: 'Siti patut menulis, “Mereka bermain setiap hari.” Ali dan Amin ialah dua orang. Dia untuk seorang sahaja, tetapi mereka untuk lebih daripada seorang.'
          + g('Siti should write, “Mereka bermain setiap hari.” Ali and Amin are two people. Dia is for one person only, but mereka is for more than one.') },
    ],
    simulate: [
      { title: 'Siapakah yang bercakap?',
        intro: 'Lihat siapa yang bercakap, dan kepada siapa. Kemudian pilih kata yang betul.' + g('Look at who is speaking, and to whom. Then choose the right word.'),
        screens: [
          { type: 'choice', fig: pic('gn-dia-q', 'Ali bercakap kepada Siti dan menunjuk ke arah Amin yang sedang berlari.'),
            ask: 'Ali bercakap kepada Siti tentang Amin. Kata manakah yang betul?' + g('Ali is talking to Siti about Amin. Which word is right?'),
            options: ['Dia', 'Kamu', 'Mereka'], answer: 0, cols: true,
            wrong: { 1: 'Kamu ialah orang yang mendengar, iaitu Siti. Ali bercakap tentang Amin.' + g('Kamu is the listener, Siti. Ali is talking about Amin.'),
              2: 'Mereka untuk lebih daripada seorang. Amin seorang sahaja.' + g('Mereka is for more than one. Amin is one person.') },
            hint: 'Amin: seorang, atau lebih daripada seorang?' + g('Amin: one person, or more than one?'),
            why: 'Amin ialah orang lain, seorang sahaja. Jadi Ali berkata dia.' + g('Amin is one other person. So Ali says dia.') },
          { type: 'choice', fig: pic('gn-kami-q', 'Ali dan Amin berdiri bersama. Siti berdiri jauh. Ali bercakap kepada Siti.'),
            ask: 'Ali dan Amin hendak bermain. Siti tidak ikut. Kata manakah yang betul?' + g('Ali and Amin are going to play. Siti is not joining. Which word is right?'),
            options: ['Kami', 'Kita'], answer: 0, cols: true,
            wrong: { 1: 'Kita termasuk orang yang mendengar. Adakah Siti ikut bermain?' + g('Kita includes the listener. Is Siti joining the game?') },
            hint: 'Adakah Siti, orang yang mendengar, termasuk?' + g('Is Siti, the listener, included?'),
            why: 'Siti tidak ikut, jadi Ali berkata kami.' + g('Siti is not joining, so Ali says kami.') },
          { type: 'choice', fig: pic('gn-kita-q', 'Ali, Amin dan Siti berdiri bersama. Ali bercakap kepada Siti.'),
            ask: 'Ali mengajak Siti bermain bersama. Kata manakah yang betul?' + g('Ali invites Siti to play with them. Which word is right?'),
            options: ['kita', 'kami'], answer: 0, cols: true,
            wrong: { 1: 'Ali mengajak Siti. Adakah Siti termasuk sekarang?' + g('Ali is inviting Siti. Is Siti included now?') },
            hint: 'Siapakah yang akan bermain?' + g('Who will play?'),
            why: 'Siti termasuk, jadi Ali berkata kita.' + g('Siti is included, so Ali says kita.') },
          { type: 'choice', text: 'Mira bercakap kepada emak.' + g('Mira is talking to Mum.'),
            ask: '“Emak, … lapar.” Kata manakah yang betul?' + g('“Mum, … am hungry.” Which word is right?'),
            options: ['saya', 'aku', 'kamu'], answer: 0, cols: true,
            wrong: { 1: 'Kita menggunakan aku dengan kawan rapat sahaja. Mira bercakap kepada emak.' + g('We use aku only with close friends. Mira is talking to Mum.'),
              2: 'Kamu ialah emak, orang yang mendengar. Siapakah yang lapar?' + g('Kamu would be Mum, the listener. Who is hungry?') },
            hint: 'Mira bercakap tentang dirinya kepada orang dewasa.' + g('Mira is talking about herself to an adult.'),
            why: 'Mira bercakap tentang dirinya kepada emak. Saya ialah kata yang sopan.' + g('Mira is talking about herself to Mum. Saya is polite.') },
          { type: 'choice', text: 'Amin bercerita tentang Ali dan Siti.' + g('Amin is telling about Ali and Siti.'),
            ask: '“… duduk di sebelah saya.” Kata manakah yang betul?' + g('“… sit next to me.” Which word is right?'),
            options: ['Mereka', 'Dia', 'Kita'], answer: 0, cols: true,
            wrong: { 1: 'Dia untuk seorang sahaja. Ali dan Siti berapa orang?' + g('Dia is for one person only. How many are Ali and Siti?'),
              2: 'Kita termasuk orang yang mendengar. Amin bercerita tentang orang lain.' + g('Kita includes the listener. Amin is telling about other people.') },
            hint: 'Ali dan Siti: seorang, atau lebih daripada seorang?' + g('Ali and Siti: one person, or more than one?'),
            why: 'Ali dan Siti ialah dua orang lain. Jadi Amin berkata mereka.' + g('Ali and Siti are two other people. So Amin says mereka.') },
        ] },
      { title: 'Bina ayat',
        intro: 'Bina setiap ayat. Ada satu kata yang tidak sesuai.' + g('Build each sentence. One word does not belong.'),
        screens: [
          { type: 'widget', ask: 'Siti bercakap tentang Mira.' + g('Siti is talking about Mira.'),
            widget: { type: 'build', words: ['Dia', 'kawan', 'baik', 'saya', '.'], extra: ['Mereka'],
              wrong: { Mereka: 'Mereka untuk lebih daripada seorang. Mira seorang sahaja.' + g('Mereka is for more than one. Mira is one person.') } },
            why: '“Dia kawan baik saya.” Mira ialah orang lain, seorang sahaja.' + g('Mira is one other person.') },
          { type: 'widget', ask: 'Amin mengajak Ali.' + g('Amin invites Ali.'),
            widget: { type: 'build', words: ['Mari', 'kita', 'pergi', 'ke', 'taman', '.'], extra: ['kami'],
              wrong: { kami: 'Amin mengajak Ali. Adakah Ali termasuk?' + g('Amin is inviting Ali. Is Ali included?') } },
            why: '“Mari kita pergi ke taman.” Ali, orang yang mendengar, termasuk.' + g('Ali, the listener, is included.') },
          { type: 'widget', ask: 'Amin bercakap kepada cikgu.' + g('Amin talks to his teacher.'),
            widget: { type: 'build', words: ['Saya', 'mahu', 'membaca', 'buku', 'ini', '.'], extra: ['Aku'],
              wrong: { Aku: 'Kita menggunakan aku dengan kawan rapat sahaja. Amin bercakap kepada cikgu.' + g('We use aku only with close friends. Amin is talking to his teacher.') } },
            why: '“Saya mahu membaca buku ini.” Saya ialah kata yang sopan.' + g('Saya is polite.') },
          { type: 'widget', ask: 'Siti bercerita tentang emak dan ayah.' + g('Siti tells about Mum and Dad.'),
            widget: { type: 'build', words: ['Mereka', 'pergi', 'ke', 'pasar', '.'], extra: ['Dia'],
              wrong: { Dia: 'Dia untuk seorang sahaja. Emak dan ayah berapa orang?' + g('Dia is for one person only. How many are Mum and Dad?') } },
            why: '“Mereka pergi ke pasar.” Emak dan ayah dua orang.' + g('Mum and Dad are two people.') },
          { type: 'widget', ask: 'Ali bercerita kepada Siti tentang dirinya dan adiknya.' + g('Ali tells Siti about himself and his little sister.'),
            widget: { type: 'build', words: ['Kami', 'suka', 'makan', 'roti', '.'], extra: ['Kita'],
              wrong: { Kita: 'Kita termasuk Siti, orang yang mendengar. Adakah Ali bercerita tentang Siti?' + g('Kita includes Siti, the listener. Is Ali telling about Siti?') } },
            why: '“Kami suka makan roti.” Kami ialah Ali dan adiknya. Siti tidak termasuk.' + g('Kami is Ali and his sister. Siti is not included.') },
        ] },
    ],
  });
})();
