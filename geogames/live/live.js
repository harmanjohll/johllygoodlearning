/* ===========================================================================
   GeoGames Live

   GeoGames on everyone's phone at once, through the shared room layer
   (../../shared/room/). Every device builds the same questions from the same
   seed, exactly as the daily challenge does, and draws them with the game's own
   render(). Only answers, scores and timing travel between devices; the host's
   browser decides who scored what.

   Four ways to play, offered per game where they make sense:
     everyone  Kahoot style: everyone answers every question; right and fast scores most
     fastest   a race: first right answer scores most, then second and third; a miss locks you out
     buzzer    game show: buzz first to win the floor; a miss reopens the buzzers for the rest
     turns     hot seat: one player per question, the next can steal a miss for half points

   The host's screen can play, or be the big screen on the TV that shows the
   questions and the leaderboard without answering.
   =========================================================================== */

import { COUNTRIES, BY_ISO } from '../data/countries.js';
import { prepareShapes } from '../engine/geo.js';
import { el, clear, fmt, confetti, prefersReducedMotion, mulberry32 } from '../engine/ui.js';
import { sound } from '../engine/audio.js';
import { DIFFICULTY } from '../engine/session.js';
import { ALL_GAMES, GAME_BY_ID } from '../games/index.js';

const Room = window.SGRoom;

const REGIONS = [
  ['all', '🌍 The whole world'], ['europe', '🏰 Europe'], ['africa', '🦁 Africa'],
  ['asia', '🏯 Asia'], ['americas', '🗽 Americas'], ['oceania', '🏝️ Oceania'],
];
const MODES = {
  everyone: { label: 'Everyone answers', emoji: '🙋', blurb: 'Everyone answers every question on their own phone. Right and fast scores most.' },
  fastest:  { label: 'Fastest finger',   emoji: '⚡', blurb: 'A race. The first right answer scores most, then second and third. A wrong answer locks you out of that question.' },
  buzzer:   { label: 'Buzzer round',     emoji: '🔔', blurb: 'Game show rules. Buzz first to win the right to answer. Get it wrong and the buzzers open for everyone else.' },
  turns:    { label: 'Hot seat',         emoji: '🪑', blurb: 'One player answers each question while the room watches. Miss it and the next player can steal for half points.' },
};
// Globe Drop is scored by distance, so a race or a buzzer makes no sense for it.
const modesFor = gameId => gameId === 'globe-drop' ? ['everyone', 'turns'] : ['everyone', 'fastest', 'buzzer', 'turns'];
const PACE = { relaxed: 1.5, normal: 1, quick: 0.7 };
const INTRO_MS = 4000, REVEAL_MS = 7000, BUZZ_ANSWER_MS = 8000, STEAL_MS = 8000, FINAL_PAUSE_MS = 1200;

/* ── data ─────────────────────────────────────────────────────────────────── */
let data = null;
const dataReady = (async () => {
  const res = await fetch(new URL('../data/shapes.json', import.meta.url));
  if (!res.ok) throw new Error(`shapes.json returned ${res.status}`);
  data = { countries: COUNTRIES, byIso: BY_ISO, shapes: prepareShapes(await res.json()) };
})();
dataReady.catch(err => console.error('GeoGames Live: map data failed to load', err));

/* Identical on every device for the same seed and options: this mirrors Session. */
function buildQuestions(gameId, cfg, seed) {
  const game = GAME_BY_ID[gameId];
  const config = { difficulty: cfg.difficulty, region: cfg.region, rounds: cfg.rounds, timer: true, steal: true, countries: COUNTRIES, shapes: data.shapes };
  try { return game.build({ rnd: mulberry32(seed), config, countries: config.countries, shapes: config.shapes, pool: config.pool }) || []; }
  catch (err) { console.error(err); return []; }
}
const correctIdOf = q => q.correctId || (q.answer && q.answer.iso) || (q.odd && q.odd.iso) || q.winner || null;
const gameOf = (gameId, q) => q.game || GAME_BY_ID[gameId];
const scoringOf = (gameId, q) => { const g = GAME_BY_ID[gameId]; return g.scoringFor ? g.scoringFor(q) : g.scoring; };
function limitOf(gameId, q, cfg) {
  const g = GAME_BY_ID[gameId];
  const base = (g.timeLimitFor ? g.timeLimitFor(q) : g.timeLimitMs) || 15000;
  return Math.round(base * DIFFICULTY[cfg.difficulty].timeScale * (PACE[cfg.pace] || 1));
}
const ordinal = n => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');

/* ═══════════════════════════════════════════════════════════════════════════
   HOST: the rules
   ═══════════════════════════════════════════════════════════════════════════ */
let S = null;        // host state (plain JSON; saved by the room for reload recovery)
let HQ = [];         // host's copy of the questions
let timer = null;
const arm = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, Math.max(0, ms)); };
const disarm = () => { clearTimeout(timer); timer = null; };
const P = seat => S.players.find(p => p.seat === seat);
const active = () => S.players.filter(p => !p.away);

async function newGame(setup) {
  disarm();
  await dataReady;
  const o = setup.options;
  const cfg = { game: o.game, mode: o.mode, difficulty: o.difficulty, region: o.region, rounds: Number(o.rounds), pace: o.pace };
  const big = o.screen === 'big';
  S = {
    seed: (Math.random() * 2 ** 32) >>> 0, gameId: cfg.game, cfg, bigSeat: big ? setup.mySeat : -1,
    players: setup.seats.map((s, seat) => s.human && !(big && seat === setup.mySeat)
      ? { seat, name: s.name, score: 0, correct: 0, streak: 0, best: 0, away: !s.connected, last: null } : null).filter(Boolean),
    total: 0, qi: -1, phase: 'intro', phaseEnds: Date.now() + INTRO_MS,
    answers: {}, order: [], locked: [], buzz: null, steal: null, turn: -1, answerer: null, remaining: 0, deadline: 0, limit: 0,
    qmode: cfg.mode, results: null, note: '',
  };
  HQ = buildQuestions(S.gameId, cfg, S.seed);
  S.total = HQ.length;
  if (!S.total) {
    S.phase = 'final';
    S.note = 'Not enough countries for that combination. Try the whole world or a wider difficulty.';
    Room.publish(); Room.markOver(); return;
  }
  Room.publish();
  arm(INTRO_MS, () => openQuestion(0));
}

function openQuestion(i) {
  const q = HQ[i];
  S.qi = i; S.phase = 'question';
  S.answers = {}; S.order = []; S.locked = []; S.wrongPicks = []; S.buzz = null; S.steal = null; S.results = null;
  // A Globe Drop question inside a Grand Tour is played by everyone, whatever the mode.
  S.qmode = scoringOf(S.gameId, q) === 'accuracy' && (S.cfg.mode === 'fastest' || S.cfg.mode === 'buzzer') ? 'everyone' : S.cfg.mode;
  S.limit = limitOf(S.gameId, q, S.cfg);
  S.deadline = Date.now() + S.limit;
  if (S.qmode === 'turns') {
    S.answerer = nextInRotation();
    if (S.answerer == null) { closeQuestion(); return; }
  } else S.answerer = null;
  Room.publish();
  arm(S.limit, closeQuestion);
}

function nextInRotation(after = null) {
  const list = S.players;
  if (!list.some(p => !p.away)) return null;
  let idx = after == null ? S.turn : list.findIndex(p => p.seat === after);
  for (let k = 0; k < list.length; k++) {
    idx = (idx + 1) % list.length;
    if (!list[idx].away && list[idx].seat !== after) { if (after == null) S.turn = idx; return list[idx].seat; }
  }
  return null;
}

function canAnswer(seat) {
  const p = P(seat);
  if (!p || S.phase !== 'question') return false;
  if (S.qmode === 'everyone') return !S.answers[seat];
  if (S.qmode === 'fastest') return !S.answers[seat];
  if (S.qmode === 'buzzer') return !!S.buzz && S.buzz.seat === seat;
  if (S.qmode === 'turns') return S.steal ? S.steal.seat === seat : S.answerer === seat;
  return false;
}

function onAction(seat, a) {
  if (!S) return;
  if (a.type === 'next') { if (seat === Room.mySeat && S.phase === 'reveal') advance(); return; }
  if (S.phase !== 'question' || a.qi !== S.qi) return;
  const q = HQ[S.qi];
  if (a.type === 'buzz') {
    if (S.qmode !== 'buzzer' || S.buzz || !P(seat) || P(seat).away || S.locked.includes(seat)) return;
    S.remaining = Math.max(1500, S.deadline - Date.now());
    S.buzz = { seat, deadline: Date.now() + BUZZ_ANSWER_MS };
    Room.publish();
    arm(BUZZ_ANSWER_MS, () => recordAnswer(seat, { correct: false, timedOut: true }, q));
    return;
  }
  if (a.type === 'pass') { if (S.qmode === 'turns' && S.steal && S.steal.seat === seat) closeQuestion(); return; }
  if (a.type === 'answer') { if (canAnswer(seat)) recordAnswer(seat, a, q); }
}

function recordAnswer(seat, a, q) {
  const cid = correctIdOf(q);
  const accuracyScored = scoringOf(S.gameId, q) === 'accuracy';
  // Check multiple choice answers against the host's own copy of the question.
  const correct = !accuracyScored && cid != null && a.picked != null ? String(a.picked) === String(cid) : !!a.correct;
  const accuracy = accuracyScored ? Math.max(0, Math.min(1, Number(a.accuracy) || 0)) : (correct ? 1 : 0);
  const ms = Math.max(0, Math.min(S.limit, Number(a.ms) || S.limit));
  const km = a.detail && typeof a.detail.km === 'number' ? Math.round(a.detail.km) : null;
  const ans = { correct, accuracy, ms, km, picked: a.picked == null ? null : String(a.picked), stolen: !!(S.steal && S.steal.seat === seat), timedOut: !!a.timedOut };
  S.answers[seat] = ans;

  if (S.qmode === 'everyone') {
    if (active().every(p => S.answers[p.seat])) closeQuestion(); else Room.publish();
  } else if (S.qmode === 'fastest') {
    if (correct) S.order.push(seat); else S.locked.push(seat);
    if (active().every(p => S.answers[p.seat])) closeQuestion(); else Room.publish();
  } else if (S.qmode === 'buzzer') {
    S.buzz = null;
    if (correct) { closeQuestion(); return; }
    S.locked.push(seat);
    if (ans.picked != null) S.wrongPicks.push(ans.picked);
    if (active().every(p => S.locked.includes(p.seat))) { closeQuestion(); return; }
    S.deadline = Date.now() + S.remaining;          // the clock picks up where the buzz paused it
    Room.publish();
    arm(S.remaining, closeQuestion);
  } else if (S.qmode === 'turns') {
    if (correct || ans.stolen || !q.opts || q.opts.length < 2 || ans.timedOut) { closeQuestion(); return; }
    const thief = nextInRotation(seat);
    if (thief == null || thief === seat) { closeQuestion(); return; }
    S.steal = { seat: thief, deadline: Date.now() + STEAL_MS, wrong: ans.picked };
    Room.publish();
    arm(STEAL_MS, closeQuestion);
  }
}

function closeQuestion() {
  if (!S || S.phase !== 'question') return;
  disarm();
  const q = HQ[S.qi];
  const accuracyScored = scoringOf(S.gameId, q) === 'accuracy';
  const results = [];
  for (const p of S.players) {
    const a = S.answers[p.seat];
    let points = 0;
    // Streaks move for whoever was really in this question: everyone in Everyone answers,
    // the people who answered in a race or a buzzer round, the hot seat and the thief in turns.
    const involved = S.qmode === 'everyone' || (S.qmode === 'turns' ? (p.seat === S.answerer || !!(S.steal && S.steal.seat === p.seat)) : !!a);
    if (a) {
      if (accuracyScored) points = Math.round(160 * a.accuracy);
      else if (a.correct) {
        if (S.qmode === 'everyone') points = 100 + Math.round(60 * (1 - a.ms / S.limit)) + Math.min(50, p.streak * 10);
        else if (S.qmode === 'fastest') points = [150, 100, 60][S.order.indexOf(p.seat)] || 30;
        else if (S.qmode === 'buzzer') points = 150 + Math.min(50, p.streak * 10);
        else if (S.qmode === 'turns') points = a.stolen ? 60 : 100 + Math.round(60 * (1 - a.ms / S.limit)) + Math.min(50, p.streak * 10);
      }
    }
    if (involved) {
      if (a && (a.correct || (accuracyScored && a.accuracy > 0.5))) { p.streak++; p.best = Math.max(p.best, p.streak); }
      else p.streak = 0;
    }
    if (a && a.correct) p.correct++;
    p.score += points;
    p.last = { points, correct: !!(a && a.correct), answered: !!a, accuracy: a ? a.accuracy : 0, km: a ? a.km : null, picked: a ? a.picked : null, stolen: !!(a && a.stolen) };
    if (involved || a) results.push({ seat: p.seat, name: p.name, ...p.last, ms: a ? a.ms : null, order: S.order.indexOf(p.seat) });
  }
  S.results = results;
  S.phase = 'reveal';
  S.phaseEnds = Date.now() + REVEAL_MS;
  Room.publish();
  arm(REVEAL_MS, advance);
}

function advance() {
  disarm();
  if (S.qi + 1 < S.total) { openQuestion(S.qi + 1); return; }
  S.phase = 'final';
  Room.publish();
  setTimeout(() => Room.markOver(), FINAL_PAUSE_MS);
}

function onSeatStatus(seat, connected) {
  if (!S) return;
  const p = P(seat);
  if (!p) return;
  p.away = !connected;
  if (connected || S.phase !== 'question') { Room.publish(); return; }
  const q = HQ[S.qi];
  if (S.qmode === 'buzzer' && S.buzz && S.buzz.seat === seat) { recordAnswer(seat, { correct: false, timedOut: true }, q); return; }
  if (S.qmode === 'turns' && (S.answerer === seat || (S.steal && S.steal.seat === seat))) { closeQuestion(); return; }
  if ((S.qmode === 'everyone' || S.qmode === 'fastest') && active().length && active().every(x => S.answers[x.seat])) { closeQuestion(); return; }
  Room.publish();
}

function onPlayerJoined(seat, name) {
  if (!S || P(seat) || seat === S.bigSeat) return;
  S.players.push({ seat, name, score: 0, correct: 0, streak: 0, best: 0, away: false, last: null });
}

function standings() {
  return S.players.slice().sort((a, b) => b.score - a.score || b.correct - a.correct)
    .map((p, i) => ({ rank: i + 1, seat: p.seat, name: p.name, score: p.score, correct: p.correct, best: p.best, streak: p.streak, away: p.away, answered: !!S.answers[p.seat], last: p.last }));
}

function viewFor(seat) {
  const now = Date.now();
  const nameOf = s => (P(s) || {}).name || '';
  return {
    gameId: S.gameId, seed: S.seed, cfg: S.cfg, total: S.total, qi: S.qi, phase: S.phase, qmode: S.qmode,
    me: seat, big: seat === S.bigSeat, host: seat === Room.mySeat, playing: !!P(seat), note: S.note,
    remaining: S.phase === 'question' ? (S.buzz ? S.remaining : S.deadline - now) : Math.max(0, (S.phaseEnds || now) - now),
    limit: S.limit,
    canAnswer: canAnswer(seat),
    answered: !!S.answers[seat], locked: S.locked.includes(seat),
    answeredCount: S.players.filter(p => S.answers[p.seat]).length, activeCount: active().length,
    order: S.order.map(nameOf),
    buzz: S.buzz && { seat: S.buzz.seat, name: nameOf(S.buzz.seat), remaining: S.buzz.deadline - now },
    lockedNames: S.locked.map(nameOf),
    // Wrong guesses are shown to the room in a buzzer round and a steal, as on a game show.
    wrongPicks: S.qmode === 'buzzer' ? (S.wrongPicks || []) : S.steal && S.steal.wrong != null ? [S.steal.wrong] : [],
    answerer: S.answerer, answererName: S.answerer != null ? nameOf(S.answerer) : '',
    steal: S.steal && { seat: S.steal.seat, name: nameOf(S.steal.seat), remaining: S.steal.deadline - now, wrong: S.steal.wrong },
    results: S.results,
    standings: standings(),
  };
}

function snapshot() { return S; }
function onRestore(snap) {
  disarm();
  S = snap;
  dataReady.then(() => {
    HQ = buildQuestions(S.gameId, S.cfg, S.seed);
    if (S.phase === 'intro') arm(1500, () => openQuestion(0));
    else if (S.phase === 'question') {
      // Start the question's clock again from where it was, minus any buzz or steal in flight.
      S.buzz = null; S.steal = null;
      S.deadline = Date.now() + Math.max(4000, S.deadline - Date.now());
      arm(S.deadline - Date.now(), closeQuestion);
    } else if (S.phase === 'reveal') arm(3000, advance);
    Room.publish();
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN: drawn from a view on every device
   ═══════════════════════════════════════════════════════════════════════════ */
const root = document.getElementById('app');
let V = null;
let Q = null, Qkey = '';
let shown = { qi: -1, key: '' };
let handle = null, cleanups = [], submitted = false, startedLocal = 0, revealedQi = -1;
let deadlineLocal = 0, raf = 0, lastPhaseKey = '';
const ui = {};

function buildFrame() {
  ui.title = el('div', { class: 'hud-title' });
  ui.progress = el('div', { class: 'hud-progress' });
  ui.mode = el('div', { class: 'lv-mode' });
  ui.rankVal = el('strong');
  ui.rankLabel = el('span');
  ui.timerFill = el('div', { class: 'timer-fill' });
  ui.timer = el('div', { class: 'timer', 'aria-hidden': 'true' }, [ui.timerFill]);
  ui.stage = el('div', { class: 'q-stage' });
  ui.stageWrap = el('div', { class: 'lv-stage' }, [ui.stage]);
  ui.status = el('div', { class: 'lv-status', role: 'status' });
  ui.footer = el('div', { class: 'lv-footer' });
  ui.board = el('div', { class: 'lv-board' });
  ui.aside = el('aside', { class: 'lv-aside', 'aria-label': 'Leaderboard' }, [el('p', { class: 'hud-score-label', text: 'Leaderboard' }), ui.board]);
  ui.main = el('div', { class: 'lv-main' }, [
    el('header', { class: 'lv-hud' }, [
      el('div', { class: 'hud-mid' }, [ui.title, ui.progress, ui.mode]),
      el('div', { class: 'lv-rank' }, [ui.rankVal, ui.rankLabel]),
    ]),
    ui.timer, ui.stageWrap, ui.status, ui.footer,
  ]);
  ui.wrap = el('div', { class: 'lv has-aside' }, [ui.main, ui.aside]);
  clear(root).appendChild(ui.wrap);
}

async function onView(view) {
  V = view;
  if (!data) { try { await dataReady; } catch { return showLoadError(); } if (V !== view) return; }
  if (!ui.wrap || !root.contains(ui.wrap)) buildFrame();
  const key = V.gameId + ':' + V.seed + ':' + JSON.stringify(V.cfg);
  if (key !== Qkey) { Q = buildQuestions(V.gameId, V.cfg, V.seed); Qkey = key; shown = { qi: -1, key: '' }; revealedQi = -1; }
  document.body.classList.toggle('lv-big', !!V.big);
  const game = GAME_BY_ID[V.gameId];
  ui.wrap.style.setProperty('--accent', game.accent || '#4cc9f0');
  ui.title.textContent = `${game.emoji} ${game.title}`;
  ui.mode.textContent = `${MODES[V.cfg.mode].emoji} ${MODES[V.cfg.mode].label}`;
  ui.progress.textContent = V.qi >= 0 && V.phase !== 'final' ? `Question ${V.qi + 1} of ${V.total}` : '';
  renderRank();
  renderBoard();

  if (V.phase === 'intro') return renderIntro();
  if (V.phase === 'final') return renderFinal();
  renderQuestion();
  if (V.phase === 'question') renderLive();
  else if (V.phase === 'reveal') renderReveal();
}

function showLoadError() {
  clear(root).appendChild(el('div', { class: 'boot-error' }, [el('h1', { text: 'The map data did not load' }), el('p', { text: 'Check the connection and reload this page.' })]));
}

function renderRank() {
  const me = V.standings.find(s => s.seat === V.me);
  if (!me) { ui.rankVal.textContent = V.big ? '📺' : ''; ui.rankLabel.textContent = V.big ? 'big screen' : 'watching'; return; }
  ui.rankVal.textContent = fmt.int(me.score);
  ui.rankLabel.textContent = V.standings.length > 1 ? ordinal(me.rank) + ' place' : 'points';
}

function renderBoard() {
  clear(ui.board);
  for (const s of V.standings) {
    ui.board.appendChild(el('div', { class: 'lv-row' + (s.seat === V.me ? ' is-me' : '') + (s.away ? ' is-away' : '') }, [
      el('span', { class: 'rk', text: String(s.rank) }),
      el('span', { class: 'nm' }, [s.name + (s.away ? ' (away)' : ''), V.phase === 'question' && s.answered ? el('i', { class: 'ans', title: 'answered', 'aria-label': 'answered' }) : null]),
      el('span', { class: 'sc', text: fmt.int(s.score) }),
    ]));
  }
}

function resetQuestion() {
  for (const fn of cleanups) { try { fn(); } catch { /* gone */ } }
  cleanups = [];
  handle = null;
  submitted = false;
  clear(ui.stage);
}

function renderIntro() {
  ui.status.hidden = false;
  resetQuestion();
  shown = { qi: -1, key: 'intro' };
  stopClock();
  ui.timer.classList.add('is-hidden');
  ui.status.textContent = '';
  ui.status.className = 'lv-status';
  clear(ui.footer);
  const m = MODES[V.cfg.mode];
  const count = el('div', { class: 'lv-count', text: String(Math.ceil(V.remaining / 1000)) });
  ui.stage.appendChild(el('div', { class: 'lv-intro' }, [
    el('div', { class: 'big', text: m.emoji }),
    el('h2', { text: m.label }),
    el('p', { text: m.blurb }),
    V.playing ? null : el('p', { text: V.big ? 'This screen shows the questions and the scores. Answer on your phones.' : 'You are watching this round.' }),
    count,
  ]));
  const end = performance.now() + V.remaining;
  (function tick() {
    const left = Math.max(0, Math.ceil((end - performance.now()) / 1000));
    count.textContent = left ? String(left) : 'Go';
    if (left > 0 && V && V.phase === 'intro') raf = requestAnimationFrame(tick);
  })();
}

/* Draw the question once per index, with the game's own renderer. */
function renderQuestion() {
  if (shown.qi === V.qi && shown.key === Qkey) return;
  resetQuestion();
  shown = { qi: V.qi, key: Qkey };
  const q = Q[V.qi];
  if (!q) { ui.stage.appendChild(el('p', { text: 'Waiting for the next question…' })); return; }
  const game = GAME_BY_ID[V.gameId];
  ui.wrap.style.setProperty('--accent', gameOf(V.gameId, q).accent || game.accent);
  startedLocal = performance.now();
  const api = {
    shapes: data.shapes, countries: data.countries, byIso: data.byIso,
    config: { difficulty: V.cfg.difficulty, region: V.cfg.region, rounds: V.cfg.rounds, timer: true, steal: true },
    player: { id: String(V.me), name: '', emoji: '🌍', colour: '#4cc9f0' },
    index: V.qi, total: V.total,
    onCleanup: fn => cleanups.push(fn),
    submit(result) {
      if (submitted || !V || V.phase !== 'question' || !V.canAnswer) return;
      submitted = true;
      Room.act({ type: 'answer', qi: V.qi, correct: !!result.correct, picked: result.picked ?? null, accuracy: result.accuracy ?? null, detail: result.detail || null, ms: Math.round(performance.now() - startedLocal) });
      sound.click();
    },
  };
  try { handle = game.render(ui.stage, q, api) || {}; }
  catch (err) { console.error(err); ui.stage.appendChild(el('p', { text: 'This question could not be drawn.' })); }
}

function setLocked(locked) {
  ui.stageWrap.classList.toggle('is-locked', locked);
  ui.stage.inert = locked;
}

function renderLive() {
  ui.status.hidden = false;
  revealedQi = -1;
  ui.timer.classList.remove('is-hidden', 'is-spent');
  const mine = V.canAnswer && !submitted;
  setLocked(!mine);
  for (const id of V.wrongPicks || []) {
    const b = ui.stage.querySelector(`.opt[data-id="${CSS.escape(String(id))}"]`);
    if (b && !b.classList.contains('is-wrong')) { b.classList.add('is-wrong'); b.disabled = true; b.setAttribute('aria-label', (b.textContent || '') + ', already guessed wrong'); }
  }
  // The clock: the question's, or the buzz or steal window when that is what matters.
  const window_ = V.buzz ? V.buzz.remaining : V.steal ? V.steal.remaining : V.remaining;
  const total = V.buzz ? BUZZ_ANSWER_MS : V.steal ? STEAL_MS : V.limit;
  startClock(window_, total);
  clear(ui.footer);
  ui.status.className = 'lv-status';
  const m = V.qmode;
  if (V.big || !V.playing) {
    ui.status.textContent = m === 'buzzer' ? (V.buzz ? `🔔 ${V.buzz.name} buzzed in` : 'Buzzers open') + lockedLine()
      : m === 'turns' ? (V.steal ? `${V.steal.name} can steal it` : `${V.answererName} is in the hot seat`)
      : `${V.answeredCount} of ${V.activeCount} answered` + (m === 'fastest' && V.order.length ? ` · first: ${V.order[0]}` : '');
    return;
  }
  if (m === 'everyone' || m === 'fastest') {
    if (V.answered || submitted) { ui.status.textContent = m === 'fastest' && V.locked ? 'Wrong, locked out of this one' : 'Locked in. Waiting for the others…'; }
    else { ui.status.textContent = m === 'fastest' ? 'Quick! First right answer scores most' : 'Your answer'; ui.status.classList.add('is-you'); }
    ui.footer.appendChild(el('div', { class: 'lv-status' }, [
      el('span', { class: 'lv-chip', text: `${V.answeredCount} of ${V.activeCount} answered` }),
      ...(m === 'fastest' ? V.order.map((n, i) => el('span', { class: 'lv-chip is-good', text: `${ordinal(i + 1)} ${n}` })) : []),
    ]));
  } else if (m === 'buzzer') {
    if (V.buzz && V.buzz.seat === V.me) { ui.status.textContent = 'You buzzed in. Answer now!'; ui.status.classList.add('is-you'); }
    else if (V.buzz) { ui.status.textContent = `🔔 ${V.buzz.name} buzzed in`; ui.status.classList.add('is-warn'); }
    else if (V.locked) ui.status.textContent = 'You are locked out of this question' + lockedLine(true);
    else {
      ui.status.textContent = 'Know it? Buzz in first' + lockedLine();
      const b = el('button', { class: 'lv-buzz', type: 'button', text: 'BUZZ', onclick: buzz, 'aria-keyshortcuts': 'Space' });
      ui.footer.appendChild(b);
    }
  } else if (m === 'turns') {
    if (V.steal && V.steal.seat === V.me) {
      ui.status.textContent = 'Steal it! Half points, and a wrong guess costs nothing'; ui.status.classList.add('is-you');
      ui.footer.appendChild(el('button', { class: 'btn btn-ghost btn-lg', type: 'button', text: 'Pass', onclick: () => Room.act({ type: 'pass', qi: V.qi }) }));
    } else if (V.steal) { ui.status.textContent = `${V.answererName} missed. ${V.steal.name} can steal it`; ui.status.classList.add('is-warn'); }
    else if (V.answerer === V.me) { ui.status.textContent = 'You are in the hot seat'; ui.status.classList.add('is-you'); }
    else ui.status.textContent = `${V.answererName} is in the hot seat`;
  }
}

function lockedLine(skipNames) {
  if (!V.lockedNames.length || skipNames) return '';
  return ` · wrong: ${V.lockedNames.join(', ')}`;
}

function buzz() {
  if (!V || V.qmode !== 'buzzer' || V.buzz || V.locked || V.phase !== 'question') return;
  sound.pass();
  if (navigator.vibrate) { try { navigator.vibrate(40); } catch { /* not allowed */ } }
  Room.act({ type: 'buzz', qi: V.qi });
}

function renderReveal() {
  ui.status.hidden = false;
  stopClock();
  ui.timer.classList.add('is-spent');
  setLocked(true);
  const q = Q[V.qi];
  const game = gameOf(V.gameId, q);
  if (revealedQi !== V.qi) {
    revealedQi = V.qi;
    if (handle && handle.reveal) { try { handle.reveal(); } catch { /* already shown */ } }
    const mine = V.results && V.results.find(r => r.seat === V.me);
    if (mine && !V.big) {
      if (mine.correct) { sound.correct(); if (mine.points >= 140 && !prefersReducedMotion()) confetti({ count: 40, origin: [0.5, 0.4], colours: [game.accent, '#ffd166', '#ffffff'] }); }
      else if (mine.answered && scoringOf(V.gameId, q) !== 'accuracy') sound.wrong();
    }
  }
  const mine = V.results && V.results.find(r => r.seat === V.me);
  const accuracyScored = scoringOf(V.gameId, q) === 'accuracy';
  ui.status.className = 'lv-status' + (mine && mine.correct ? ' is-you' : '');
  ui.status.textContent = !V.playing ? 'The answer' : !mine ? 'Watching this one'
    : mine.correct ? `Correct! +${mine.points}` + (mine.stolen ? ' (stolen)' : '')
    : accuracyScored && mine.answered ? `${mine.km != null ? fmt.int(mine.km) + ' km away' : 'Placed'} · +${mine.points}`
    : mine.answered ? 'Not this time' : 'No answer';
  clear(ui.footer);
  const fact = game.factFor ? game.factFor(q) : '';
  const rows = (V.results || []).slice().sort((a, b) => b.points - a.points || (a.ms ?? 1e9) - (b.ms ?? 1e9));
  ui.footer.appendChild(el('div', { class: 'lv-reveal feedback' }, [
    fact ? el('div', { class: 'feedback-fact', text: fact }) : null,
    el('div', { class: 'lv-results' }, rows.map(r => el('div', { class: 'lv-res' + (r.seat === V.me ? ' is-me' : '') }, [
      el('span', { class: 'mk ' + (r.correct ? 'good' : r.answered && r.points > 0 ? 'mid' : 'bad'), 'aria-label': r.correct ? 'right' : r.answered ? 'wrong' : 'no answer', text: r.correct ? '✓' : r.answered && r.points > 0 ? '◎' : r.answered ? '✗' : '·' }),
      el('span', { class: 'nm' }, [r.name, el('small', { text: resultNote(r, accuracyScored) })]),
      el('span', { class: 'pt', text: r.points ? `+${r.points}` : '0' }),
    ]))),
    V.host ? el('button', { class: 'btn btn-primary btn-lg', type: 'button', text: V.qi + 1 >= V.total ? 'Final scores' : 'Next question', onclick: () => Room.act({ type: 'next' }) }) : null,
  ]));
}

function resultNote(r, accuracyScored) {
  if (accuracyScored) return r.km != null ? `${fmt.int(r.km)} km` : r.answered ? '' : 'no pin';
  if (!r.answered) return 'no answer';
  if (r.stolen) return 'stole it';
  if (r.order >= 0) return ordinal(r.order + 1);
  if (r.ms != null && r.correct) return (r.ms / 1000).toFixed(1) + ' s';
  return '';
}

function renderFinal() {
  resetQuestion();
  stopClock();
  shown = { qi: -1, key: 'final' };
  ui.timer.classList.add('is-hidden');
  ui.status.className = 'lv-status';
  ui.status.textContent = V.note || '';
  ui.status.hidden = !V.note;
  clear(ui.footer);
  const st = V.standings;
  const medal = ['🥇', '🥈', '🥉'];
  const podium = [st[1], st[0], st[2]].map((s, i) => s ? el('div', { class: `lv-step p${[2, 1, 3][i]}` }, [
    el('div', { class: 'medal', text: medal[[1, 0, 2][i]] }), el('div', { class: 'nm', text: s.name }), el('div', { class: 'sc', text: fmt.int(s.score) }),
  ]) : el('div'));
  const me = st.find(s => s.seat === V.me);
  ui.stage.appendChild(el('div', { class: 'lv-final' }, [
    el('h2', { text: st[0] ? `${st[0].name} wins!` : 'Game over' }),
    st.length ? el('div', { class: 'lv-podium' }, podium) : null,
    me ? el('p', { class: 'lv-mode', text: `You: ${fmt.int(me.score)} points, ${me.correct} right, best streak ${me.best}` }) : null,
    el('div', { class: 'lv-board' }, st.map(s => el('div', { class: 'lv-row' + (s.seat === V.me ? ' is-me' : '') }, [
      el('span', { class: 'rk', text: String(s.rank) }), el('span', { class: 'nm', text: s.name }), el('span', { class: 'sc', text: fmt.int(s.score) }),
    ]))),
    el('p', { class: 'lv-mode', text: V.host ? 'Play again or change the game from the bar at the top.' : 'Waiting for the host to start the next game.' }),
  ]));
  if (st[0] && st[0].seat === V.me && !prefersReducedMotion() && lastPhaseKey !== 'final' + V.seed) confetti({ count: 120 });
  lastPhaseKey = 'final' + V.seed;
}

/* ── the clock bar ───────────────────────────────────────────────────────── */
function startClock(remaining, total) {
  cancelAnimationFrame(raf);
  deadlineLocal = performance.now() + Math.max(0, remaining);
  const span = Math.max(1, total || remaining);
  ui.timerFill.style.background = 'var(--accent)';
  (function tick() {
    const left = Math.max(0, deadlineLocal - performance.now());
    const t = left / span;
    ui.timerFill.style.transform = `scaleX(${Math.min(1, t)})`;
    if (t < 0.25) ui.timerFill.style.background = '#ef476f';
    if (left > 0) raf = requestAnimationFrame(tick);
  })();
}
function stopClock() { cancelAnimationFrame(raf); }

/* ── keyboard: number keys answer, Space buzzes ──────────────────────────── */
document.addEventListener('keydown', e => {
  if (!V || V.phase !== 'question' || e.target.matches('input, textarea, select')) return;
  if (e.code === 'Space' && V.qmode === 'buzzer' && !V.buzz && !V.locked && V.playing && !V.big) { e.preventDefault(); buzz(); return; }
  if (V.canAnswer && !submitted && handle && handle.keys) handle.keys(e);
});

/* ═══════════════════════════════════════════════════════════════════════════
   ROOM
   ═══════════════════════════════════════════════════════════════════════════ */
Room.init({
  gameId: 'geogames-live',
  title: 'GeoGames Live',
  tagline: 'Quiz night on everyone’s phone. Pick a game and a way to play.',
  accent: '#4cc9f0',
  backUrl: '../index.html',
  backLabel: 'GeoGames',
  options: o => [
    { id: 'game', label: 'Game', value: 'grand-tour', choices: ALL_GAMES.map(g => [g.id, `${g.emoji} ${g.title}`]) },
    { id: 'mode', label: 'Mode', value: 'everyone', choices: modesFor(o.game).map(m => [m, `${MODES[m].emoji} ${MODES[m].label}`]),
      hint: x => (MODES[x.mode] ? MODES[x.mode].blurb : '') + (x.game === 'grand-tour' && (x.mode === 'fastest' || x.mode === 'buzzer') ? ' Globe Drop rounds are answered by everyone at once.' : '') },
    { id: 'difficulty', label: 'Difficulty', value: 'explorer', choices: Object.entries(DIFFICULTY).map(([id, d]) => [id, d.label]), hint: x => DIFFICULTY[x.difficulty] ? DIFFICULTY[x.difficulty].blurb : '' },
    { id: 'region', label: 'Region', value: 'all', choices: REGIONS },
    { id: 'rounds', label: 'Questions', value: '10', choices: [['5', '5'], ['10', '10'], ['15', '15'], ['20', '20']] },
    { id: 'pace', label: 'Clock', value: 'normal', choices: [['relaxed', 'Relaxed'], ['normal', 'Normal'], ['quick', 'Quick']] },
    { id: 'screen', label: 'This screen', value: 'play', choices: [['play', 'I am playing too'], ['big', 'Big screen for the room']],
      hint: x => x.screen === 'big' ? 'Put this device on the TV. It shows the questions and the scores; everyone answers on their own phone.' : '' },
  ],
  seatCount: () => 12,
  bots: false,
  minPlayers: 2,
  lateJoin: true,
  solo: false,
  roomHint: 'Everyone opens GeoGames Live on their own phone and joins with the code. For a TV, choose Big screen on the host.',
  onStart: newGame,
  onAction,
  onSeatStatus,
  onPlayerJoined,
  viewFor,
  onView,
  onStop: () => { disarm(); },
  snapshot,
  onRestore,
});
