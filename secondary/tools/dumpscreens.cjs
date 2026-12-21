// Print every lesson screen of a topic as plain text, in order: its type, title, text, question, options (the right one
// marked *), and a short summary of any figure or interactive, then the quiz with the lesson each item belongs to.
// Used to audit whether each question can be answered from what the student has been given so far.
// usage: node dumpscreens.cjs <topic id> [lesson id]
const path = require('path');
global.window = global;
const S = { TOPICS: {}, topic(t) { S.TOPICS[t.id] = t; }, widget() {}, css() {}, el() {}, esc: (s) => s, onTheme() {}, reducedMotion() { return true; }, shuffled: (a) => a, clamp: (v, a, b) => Math.max(a, Math.min(b, v)), decHTML: () => 0, decRow: () => ({}), longDiv: () => ({}), potato: {}, alg: { it: (s) => s } };
window.Studio = S;
const tid = process.argv[2], only = process.argv[3];
require(path.join(__dirname, '..', 'app', 'topics', tid + '.js'));
const T = S.TOPICS[tid];
const strip = (s) => (Array.isArray(s) ? s.map(strip).join(' ') : typeof s === 'object' && s ? JSON.stringify(s) : String(s == null ? '' : s)).replace(/<[^>]+>/g, '').replace(/&nbsp;|&thinsp;/g, ' ').replace(/\s+/g, ' ').trim();
const figSum = (f) => {
  if (!f) return '';
  const c = Object.assign({}, f);
  const keep = ['type', 'mode', 'era', 'month', 'clip', 'from', 'to', 'kind', 'name', 'task', 'answer', 'target'];
  const out = {};
  keep.forEach((k) => { if (k in c) out[k] = c[k]; });
  if (c.events) out.events = c.events.map((e) => (e.y ? e.y + ': ' : '') + strip(e.t)).slice(0, 8);
  if (c.sources) out.sources = c.sources.map((x) => strip(x.title || x.name || x.origin || '').slice(0, 80));
  if (c.quote) out.quote = strip(c.quote).slice(0, 300);
  if (c.tellers) out.tellers = c.tellers.map((x) => strip(x.name));
  return JSON.stringify(out).slice(0, 500);
};
const opts = (sc) => {
  const o = sc.options || sc.choices;
  if (!o) return '';
  const right = new Set([].concat(sc.answers !== undefined ? sc.answers : sc.answer !== undefined ? sc.answer : sc.correct !== undefined ? sc.correct : []));
  return o.map((x, i) => (right.has(i) ? '*' : '') + strip(x)).join(' / ');
};
const line = (sc, i) => {
  const parts = [`${i + 1}. [${sc.type}${sc.widget ? ':' + (sc.widget.type || '') : ''}] ${strip(sc.title)}`];
  if (sc.text) parts.push('   TEXT: ' + strip(sc.text));
  if (sc.fig) parts.push('   FIG: ' + figSum(sc.fig));
  if (sc.widget) parts.push('   WIDGET: ' + figSum(sc.widget));
  if (sc.ask) parts.push('   ASK: ' + strip(sc.ask));
  const o = opts(sc); if (o) parts.push('   OPTIONS: ' + o);
  if (sc.items) parts.push('   ITEMS: ' + strip(sc.items.map((x) => (Array.isArray(x) ? `${strip(x[0])} -> ${x[1]}` : typeof x === 'object' ? (x.t || x.text || '') + (x.bin !== undefined ? ' -> ' + x.bin : x.b !== undefined ? ' -> ' + x.b : '') : x)).join(' | ')).slice(0, 700));
  if (sc.template) parts.push('   FILL: ' + strip(sc.template) + (sc.bank ? '   BANK: ' + strip(sc.bank) : ''));
  if (sc.bins) parts.push('   BINS: ' + strip(sc.bins));
  if (sc.answer !== undefined && !sc.options && !sc.template) parts.push('   ANSWER: ' + strip(sc.answer));
  if (sc.why) parts.push('   WHY: ' + strip(sc.why).slice(0, 300));
  return parts.join('\n');
};
console.log(`TOPIC ${tid}: ${strip(T.title || T.name || '')}\n${strip(T.blurb || '')}`);
(T.lessons || []).forEach((L, li) => {
  if (only && L.id !== only) return;
  console.log(`\n=== LESSON ${li + 1} (${L.id}): ${strip(L.title)}`);
  (L.screens || []).forEach((sc, i) => console.log(line(sc, i)));
});
if (!only && T.quiz) {
  console.log('\n=== QUIZ');
  T.quiz.forEach((q, i) => console.log(`q${i + 1} (lesson ${q.lesson || '?'}) ` + line(q, i).replace(/^\d+\. /, '')));
}
