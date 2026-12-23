/* =========================================================
   Secondary Studio: reading a typed number
   A right number must never be marked wrong because of how it was
   typed. Until version 147 it was: "45°", "$80", "12 cm", "1 1/2"
   and "1,000,000" could not be read, so each was counted as a miss,
   and the same number was then shown to him as the answer.
   Studio.readNumber(text, unit) reads what a person would read:
     { v }          the number, whatever unit, symbol or words came with it
     { v, pct }     the same, typed with a % sign that the question did not ask for
     { ask }        nothing that can be marked: the line says what to change.
                    It is never counted as a try (see S.play in lesson.js).
   unit is the unit printed beside the box, if there is one. A number typed
   with a different unit (12 m where the box says cm) is asked about, not marked.
   Load before lesson.js. tools/marktest.cjs holds it to all of this.
   ========================================================= */
(function () {
  'use strict';
  const S = window.Studio;

  const VULGAR = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };
  const SUP = { '²': '2', '³': '3' };
  /** Every way of writing a unit that he is likely to use, and the one name it stands for here. */
  const UNITS = [
    ['cm', 'cms', 'centimetre', 'centimetres', 'centimeter', 'centimeters'], ['mm', 'mms', 'millimetre', 'millimetres', 'millimeter', 'millimeters'],
    ['m', 'metre', 'metres', 'meter', 'meters'], ['km', 'kms', 'kilometre', 'kilometres', 'kilometer', 'kilometers'],
    ['cm2', 'sqcm', 'squarecm', 'squarecentimetres', 'squarecentimeters', 'cmsquared', 'centimetressquared'], ['mm2', 'sqmm', 'squaremm', 'squaremillimetres', 'mmsquared'],
    ['m2', 'sqm', 'squarem', 'squaremetres', 'squaremeters', 'msquared', 'metressquared'], ['km2', 'sqkm', 'squarekm', 'squarekilometres', 'kmsquared'], ['ha', 'hectare', 'hectares'],
    ['cm3', 'cc', 'cubiccm', 'cubiccentimetres', 'cubiccentimeters', 'cmcubed', 'centimetrescubed', 'ml', 'mls', 'millilitre', 'millilitres', 'milliliters'], ['mm3', 'cubicmm', 'mmcubed'],
    ['m3', 'cubicm', 'cubicmetres', 'cubicmeters', 'mcubed', 'metrescubed'], ['litres', 'l', 'litre', 'liter', 'liters', 'dm3'],
    ['g', 'gm', 'gms', 'gram', 'grams', 'gramme', 'grammes'], ['kg', 'kgs', 'kilo', 'kilos', 'kilogram', 'kilograms'], ['mg', 'milligram', 'milligrams'], ['tonnes', 'tonne', 't'],
    ['s', 'sec', 'secs', 'second', 'seconds'], ['min', 'mins', 'minute', 'minutes'], ['h', 'hr', 'hrs', 'hour', 'hours'], ['days', 'day'], ['weeks', 'week'], ['months', 'month'], ['years', 'year', 'yr', 'yrs'],
    ['°', 'degree', 'degrees', 'deg', 'degs'], ['°c', 'c', 'degc', 'degreec', 'degreesc', 'celsius', 'degreescelsius', 'degreecelsius', '°celsius'], ['°f', 'f', 'degf', 'degreesf', 'fahrenheit', 'degreesfahrenheit'],
    ['%', 'percent', 'percentage'], ['dollars', '$', 'dollar', 's$', 'sgd'], ['cents', 'cent', '¢'],
    ['n', 'newton', 'newtons'], ['j', 'joule', 'joules'], ['w', 'watt', 'watts'], ['kw', 'kilowatt', 'kilowatts'], ['kwh', 'kilowatthour', 'kilowatthours'], ['v', 'volt', 'volts'], ['a', 'amp', 'amps', 'ampere', 'amperes'], ['ω', 'ohm', 'ohms'],
    ['km/h', 'kmh', 'kmph', 'kph', 'kmperh', 'kmperhour', 'km/hr', 'km/hour', 'kilometresperhour', 'kmh1'], ['m/s', 'ms', 'mps', 'mpers', 'mpersecond', 'm/sec', 'metrespersecond'],
    ['g/cm3', 'gpercm3', 'g/cc', 'gramspercm3'], ['kg/m3', 'kgperm3'], ['n/cm2', 'npercm2', 'newtonspercm2'], ['n/m2', 'nperm2'],
    ['times', 'time', '×', 'x'],
  ];
  const NAME = {}; UNITS.forEach((row) => row.forEach((w) => { NAME[w] = row[0]; }));
  const plain = (u) => String(u || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
  /** A unit with its spaces, dots and capitals gone, and small raised figures brought down: cm², cm^2 and sq cm all meet here. */
  const squash = (u) => plain(u).toLowerCase().replace(/[²³]/g, (c) => SUP[c]).replace(/º|˚/g, '°').replace(/Ω/g, 'ω').replace(/[\s.^\u00a0\u202f\u2009]/g, '');
  const nameOf = (u) => NAME[squash(u)] || '';

  const ONE = 'Type one number, such as 12, 4.5 or 3/4.';
  const N = '\\d+(?:\\.\\d*)?(?:e[+-]?\\d+)?|\\.\\d+';
  const HEAD = new RegExp(`^(-?)\\s*(?:(\\d+)\\s+(\\d+)\\s*/\\s*(\\d+)|(${N})\\s*/\\s*(-?)\\s*(${N})|(${N}))`, 'i');
  const LEAD = /^(?:the\s+)?(?:answer|ans|it|total)?\s*(?:is|=|:)?\s*(?:about|approximately|approx\.?|around|roughly|nearly|~|≈)?\s*/i;

  S.readNumber = (text, unit) => {
    let t = String(text == null ? '' : text).replace(/[\uff10-\uff19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\uff0e/g, '.').replace(/\uff0c/g, ',')
      .replace(/[\u00a0\u202f\u2009\u3000\t]/g, ' ').replace(/[\u2212\u2010-\u2015\ufe63\uff0d\u00ad]/g, '-').replace(/[\u2044\u2215\uff0f]/g, '/')
      .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (c) => ` ${VULGAR[c]}`).trim();
    if (!t) return { ask: ONE };
    // "x = 7", "= 7" and "3 × 4 = 12" all end with the answer
    if (t.includes('=')) { const side = t.split('=').map((x) => x.trim()).filter(Boolean); t = /\d/.test(side[side.length - 1] || '') ? side[side.length - 1] : side[0] || ''; }
    t = t.replace(LEAD, '').replace(/^(?:minus|negative)\s+/i, '-').replace(/^\+\s*/, '').trim();
    const inBrackets = t.match(/^\(\s*([^()]+)\s*\)$/); if (inBrackets) t = inBrackets[1].trim();
    let front = ''; // a money sign goes in front: $80, −$5, S$1.20
    t = t.replace(/^(-?)\s*(s?\$|£|€)\s*(-?)/i, (_, a, sign, b) => { front = sign.toLowerCase(); return a || b; });
    // commas and spaces that only group thousands; any other comma is asked about, since 2,5 could mean 2.5 or 25
    t = t.replace(/\d{1,3}(?:,\d{3})+(?![\d,])/, (m) => m.replace(/,/g, '')).replace(/(^|[^\d.])(\d{1,3}(?: \d{3})+)(?![\d/]| *\/)/, (_, a, m) => a + m.replace(/ /g, ''));
    if (/\d\s*,\s*\d/.test(t)) return { ask: 'Is that comma a decimal point? Type a point instead, as in 2.5.' };
    t = t.replace(/(\d\.\d+)((?: \d+)+)(?![\d/])/, (_, a, b) => a + b.replace(/ /g, '')); // 0.333 333
    const m = t.match(HEAD);
    if (!m) return { ask: ONE };
    const sg = m[1] ? -1 : 1;
    let v = m[2] != null ? sg * (+m[2] + +m[3] / +m[4]) : m[5] != null ? sg * (m[6] ? -1 : 1) * +m[5] / +m[7] : sg * +m[8];
    if (!Number.isFinite(v)) return { ask: ONE };
    let tail = t.slice(m[0].length).replace(/^(?:\.\.+|…)/, '').trim().replace(/[!?,;]+$/, '').replace(/(^|[^.])\.$/, '$1').trim();
    if (front) { if (tail && nameOf(tail) !== 'dollars') return { ask: ONE }; tail = front; }
    if (!tail) return { v };
    const own = squash(unit), got = squash(tail), mine = NAME[own] || own, theirs = NAME[got] || got;
    // the first word of a longer unit will do (beats, for beats a minute), but a distance is not a pace: km is asked about where the box says km a day
    const cut = plain(unit).toLowerCase().startsWith(plain(tail).toLowerCase() + ' ') && !(NAME[got] && /^\s+(?:an?|per|each|every)\s/i.test(plain(unit).slice(plain(tail).length)));
    if (own && (got === own || theirs === mine || cut)) return { v };
    if (theirs === '%' && !own) return { v, pct: true };
    const big = tail.match(/^(hundred|thousand|million|billion)\b\s*(.*)$/i);
    if (big && !/^(hundred|thousand|million|billion)/i.test(plain(unit))) { v *= { hundred: 100, thousand: 1e3, million: 1e6, billion: 1e9 }[big[1].toLowerCase()]; tail = big[2]; if (!tail) return { v }; return S.readNumber(`${v} ${tail}`, unit); }
    if (NAME[got]) return !own && got !== 'x' ? { v } : own ? { ask: `You typed ${S.esc ? S.esc(tail) : tail}, and this answer is in ${plain(unit)}. Work it out in ${plain(unit)}, then type the number.` } : { ask: ONE };
    // words after the number (12 pupils, 3 sides) do no harm; anything with more figures or signs in it is a sum still to be done
    if (/^[a-z][a-z'’ ./]+[a-z.]$/i.test(tail) && !/\b(and|or|to|half|quarter|dozen|plus|minus|times|by|point)\b/i.test(tail)) return { v };
    if (/^[\d ]+$/.test(tail)) return { ask: 'There is a gap in that number. Type it without spaces.' };
    return { ask: /[\d+×÷*^/:-]/.test(tail) ? 'Finish the working first, then type one number.' : ONE };
  };
})();
