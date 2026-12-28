/* ============================================================
   AID Mathematics Academy · Grade 7 — t7.js
   Topic 7 · Probability
   Lessons 7-1 → 7-7 (enVision Mathematics © 2024, Grade 7)
   Likelihood, theoretical and experimental probability,
   probability models, compound events and simulations.
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T7);
  }

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function s(v) { return String(v).replace('-', '−'); }
  function n1(v) { return Math.round(v * 100) / 100; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function apx(v, key) { return (Math.abs(v - key) < 1e-9 ? '= ' + String(key) : '\u2248 ' + String(key)); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function frac(n, d) { var g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; }
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }


  /* مفتاح رقمي للاختيار: يمنع اختيارين بنفس القيمة (1/2 و 2/4، أو 0.71 و 0.710) */
  var UNIT_RE = /^(cm|mm|m|km|in|ft|yd|mi|miles?|feet|foot|inch(?:es)?|meters?|centimet(?:er|re)s?|kilomet(?:er|re)s?|kg|g|mg|lb|oz|l|ml|lit(?:er|re)s?|units?|square units|cubic units|degrees?|\u00b0|dollars?|EGP|USD|hours?|hrs?|minutes?|min|seconds?|sec|days?|weeks?|months?|years?|times|points|items|marbles?|beads?|tickets?|pages?|cups?|servings?|students?|people|persons?|each|per|a|an|of)$/i;
  function vkey(t) {
    var s = String(t).replace(/\u2212/g, '-').replace(/,/g, '').trim();
    var v = null, rest = '', mm;
    mm = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)(.*)$/);
    if (mm) { v = (Number(mm[1]) < 0 ? -1 : 1) * (Math.abs(Number(mm[1])) + Number(mm[2]) / Number(mm[3])); rest = mm[4]; }
    if (v === null) {
      mm = s.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)(.*)$/);
      if (mm) { v = Number(mm[1]) / Number(mm[2]); rest = mm[3]; }
    }
    if (v === null) {
      mm = s.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
      if (mm) { v = Number(mm[1]); rest = mm[2]; }
    }
    if (v === null || !isFinite(v)) return 't:' + s.toLowerCase();
    rest = rest.trim();
    if (rest.charAt(0) === '%') v = v / 100;
    var w = rest.replace(/^%\s*/, '').trim();
    if (/\d/.test(w)) return 't:' + s.toLowerCase();
    if (w && !UNIT_RE.test(w.split(/\s+/)[0])) return 't:' + s.toLowerCase();
    return 'v:' + (Math.round(v * 1e6) / 1e6);
  }
  function fill3(ok, ws, fallback) {
    var seen = {}, out = [], i, tries = 0;
    seen[String(ok)] = 1; seen[vkey(ok)] = 1;
    for (i = 0; i < ws.length && out.length < 3; i++) {
      var t = String(ws[i].t), vk = vkey(t);
      if (!seen[t] && !seen[vk]) { seen[t] = 1; seen[vk] = 1; out.push(ws[i]); }
    }
    while (out.length < 3 && tries < 40) {
      tries++;
      var f = fallback();
      if (f && !seen[String(f.t)] && !seen[vkey(f.t)]) { seen[String(f.t)] = 1; seen[vkey(f.t)] = 1; out.push(f); }
    }
    /* آخر حل: نفس أرقام الإجابة مزاحة — عشان السؤال يفضل بأربع اختيارات */
    var bump = 2;
    while (out.length < 3 && bump < 12) {
      var alt = String(ok).replace(/[0-9]+/g, function (n) { return String(parseInt(n, 10) + bump); });
      if (!seen[alt] && !seen[vkey(alt)]) { seen[alt] = 1; seen[vkey(alt)] = 1; out.push({ t: alt, d: 'The answer is ' + ok + '. Read the steps again.' }); }
      bump++;
    }
    return out;
  }

  var T7 = {
    id: 't7', num: 7, icon: '🎲', color: '#b39ddb',
    title: 'Probability',
    sub: 'Likelihood, theoretical and experimental probability, compound events',
    lessons: []
  };

  /* ─────────── 7-1 Understand Likelihood and Probability ─────────── */
  T7.lessons.push({
    id: 't7l1', code: '7-1', video: 'S9AAlLtU5ek', title: 'Understand Likelihood and Probability',
    sub: 'Impossible → certain · the 0 to 1 scale · complements',
    calc: false,
    hintA: '🧭 Probability is a number from 0 to 1. 0 means impossible, 1 means certain, and 0.5 is an even chance.',
    hintB: '👣 The chance of an event NOT happening is 1 minus its chance: P(not A) = 1 − P(A).',
    hintC: '🗺️ The answer is a number between 0 and 1 — never negative and never more than 1.',
    guide: {
      key: 'Probability is a number from 0 to 1 that says how likely an event is. 0 means impossible, 1 means certain. An event and its complement add to 1.',
      rules: [
        { h: 'IMPOSSIBLE', b: 'P = 0' },
        { h: 'CERTAIN', b: 'P = 1' },
        { h: 'EVEN CHANCE', b: 'P = 0.5 = 1/2' },
        { h: 'LIKELIHOOD WORDS', b: 'unlikely (below 0.5) · likely (above 0.5) · certain · impossible' },
        { h: 'COMPLEMENT', b: 'P(not A) = 1 − P(A)' }
      ],
      steps: [
        'Ask what could happen.',
        'Probability is a number from 0 to 1 that measures how likely an event is, and both ends of that scale have names.',
        'Put the event on the scale: 0 means it cannot happen at all, 1 means it must happen, and 0.5 means an even chance either way.',
        'Turn the number into a word, because questions often ask for the word: below 0.5 is unlikely, above 0.5 is likely, and exactly 0.5 is an even chance.',
        'If the question gives the probability of the event and asks about the opposite, subtract from 1, because the two together cover everything that can happen.',
        'Write the answer with the word and the number, and check that it sits between 0 and 1, since nothing outside that range is a probability.',
      ],
      ex: [
        { t: 'P(rain) = 0.35. Find P(no rain).', s: [
          'Rain and no rain are the only two things that can happen, so their probabilities add to 1.',
          'Subtract the rain from 1: 1 − 0.35.',
          '1 − 0.35 = 0.65, so P(no rain) = 0.65.',
          'Describe it in words: 0.65 is more than 0.5, so no rain is likely.',
        ] },
        { t: 'A bag has 3 red and 7 blue. Describe P(red).', s: [
          'Count the balls in the bag: 3 red and 7 blue makes 10 altogether.',
          'The probability of red is the red ones over the total: 3/10.',
          'Write it as a decimal: 3 ÷ 10 = 0.3.',
          'Describe it: 0.3 is less than 0.5, so pulling a red is unlikely.',
        ] },
      ],
      try: ['P(win) = 1/8. Find P(not win).', 'Which is more likely: P = 0.7 or P = 0.55?'],
      tryAns: ['7/8', 'P = 0.7']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var v = pick([0.05, 0.1, 0.25, 0.35, 0.45]), word = 'Unlikely';
          var v2 = pick([0.55, 0.6, 0.75, 0.9, 0.95]), word2 = 'Likely';
          var use = Math.random() < 0.5 ? v : v2, ans = use === v ? word : word2;
          return {
            idea: 't7l1-word',
            q: 'The probability of an event is <b>' + use + '</b>.<br><b>Which word best describes it?</b>',
            ok: ans,
            wrong: fill3(ans, [
              { t: ans === 'Likely' ? 'Unlikely' : 'Likely', d: use + ' is ' + (use > 0.5 ? 'greater' : 'less') + ' than 0.5, so it is ' + (use > 0.5 ? 'more' : 'less') + ' likely than not.' },
              { t: 'Impossible', d: 'That word means a probability of exactly 0, and ' + use + ' is not 0.' },
              { t: 'Certain', d: 'That word means a probability of exactly 1, and ' + use + ' is not 1.' }
            ], function () { return { t: 'Even chance', d: 'An even chance is exactly 0.5. ' + use + ' is not 0.5.' }; }),
            steps: [use + ' is ' + (use > 0.5 ? 'greater than' : 'less than') + ' 0.5', 'Above 0.5 → likely · below 0.5 → unlikely', 'Answer: ' + ans],
            fig: fig({ k: 'probScale', a: { marks: [{ v: use, label: '' + use }] } })
          };
        }
        if (kind === 2) {
          var r = ri(2, 6), b = ri(5, 12);
          if (r >= b) r = b - 1;
          var p = n1(r / (r + b));
          return {
            idea: 't7l1-bag-p',
            q: 'A bag holds ' + r + ' red and ' + b + ' blue marbles. One is picked at random.<br><b>What is P(red)?</b>',
            ok: s(p),
            wrong: fill3(s(p), [
              { t: s(n1(b / (r + b))), d: 'That is P(blue). Red is ' + r + ' of the ' + (r + b) + ' marbles.' },
              { t: s(r), d: 'That is how many red marbles there are, not the probability. Divide by the total.' },
              { t: s(n1(r / b)), d: 'Divide by the TOTAL (' + (r + b) + '), not by the number of blue marbles.' }
            ], function () { return { t: s(n1(p + 0.1)), d: 'P(red) = red ÷ total = ' + r + ' ÷ ' + (r + b) + '.' }; }),
            steps: ['Total marbles: ' + r + ' + ' + b + ' = ' + (r + b), 'P(red) = ' + r + '/' + (r + b), '= ' + p],
            fig: fig({ k: 'probScale', a: { marks: [{ v: p, label: p }] } })
          };
        }
        var pr = pick([0.2, 0.35, 0.4, 0.65, 0.8]);
        var comp = n1(1 - pr);
        return {
          idea: 't7l1-complement',
          q: 'The probability that it rains tomorrow is <b>' + pr + '</b>.<br><b>What is the probability that it does not rain?</b>',
          ok: s(comp),
          wrong: fill3(s(comp), [
            { t: s(pr), d: 'That is P(rain). The complement is 1 − ' + pr + '.' },
            { t: s(n1(1 + pr)), d: 'Probabilities never exceed 1. Subtract from 1 instead of adding.' },
            { t: s(n1(pr / 2)), d: 'Halving is not the complement. P(not A) = 1 − P(A).' }
          ], function () { return { t: s(n1(comp + 0.1)), d: '1 − ' + pr + ' = ' + comp + '.' }; }),
          steps: ['An event and its complement add to 1', 'P(no rain) = 1 − ' + pr, '= ' + comp]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          /* bags whose P(red) lands exactly on a 0.05 tick of the number line */
          var bag = pick([[1, 4], [2, 8], [3, 7], [4, 6], [5, 15], [6, 14], [8, 12], [4, 16]]);
          var r = bag[0], b = bag[1];
          var p = r / (r + b);
          return {
            idea: 't7l1-numline',
            q: 'A bag holds ' + r + ' red and ' + b + ' blue marbles. One marble is picked at random.<br><b>Drag the marker to P(red).</b>',
            ok: s(p),
            wrong: [
              { t: s(n1(b / (r + b))), d: 'That is P(blue). Red is ' + r + ' of ' + (r + b) + '.' },
              { t: p === 0.5 ? '0.45' : '0.5', d: 'An even chance is 0.5. There are ' + r + ' red out of ' + (r + b) + ', so P(red) = ' + p + '.' },
              { t: '1', d: 'Certain would mean every marble is red. Only ' + r + ' of ' + (r + b) + ' are red.' }
            ],
            steps: ['P(red) = ' + r + ' ÷ ' + (r + b), '= ' + n1(r / (r + b)), 'On the scale: ' + p],
            inter: { kind: 'numberLine', min: 0, max: 1, step: 0.05, answer: p, help: 'Drag the marker to the probability, then press Check.', why: 'P(red) = red marbles ÷ all marbles.' },
            fig: fig({ k: 'probScale', a: { ticks: [0, 0.25, 0.5, 0.75, 1] } })
          };
        }
        if (kind === 2) {
          var a = ri(2, 5), at = ri(6, 10), c = ri(2, 5), ct = ri(6, 10);
          if (a >= at) a = at - 1;
          if (c >= ct) c = ct - 1;
          var pa = a / at, pc = c / ct, guard = 0;
          while (Math.abs(pa - pc) < 1e-9 && guard < 50) { guard++; c = ri(2, 5); ct = ri(6, 10); if (c >= ct) c = ct - 1; pc = c / ct; }
          var more = pa > pc ? 'Bag A' : 'Bag B';
          return {
            idea: 't7l1-table-compare',
            q: 'The table shows two bags of marbles.<br><b>From which bag is a red marble more likely?</b>',
            fig: fig({ k: 'table', a: { head: ['Bag', 'Red', 'Total'], rows: [['A', a, at], ['B', c, ct]], colw: 80 } }),
            ok: more,
            wrong: fill3(more, [
              { t: more === 'Bag A' ? 'Bag B' : 'Bag A', d: 'Compare the fractions: A = ' + a + '/' + at + ' ≈ ' + n1(pa) + ', B = ' + c + '/' + ct + ' ≈ ' + n1(pc) + '.' },
              { t: 'The bag with more red marbles', d: 'Counting red marbles alone ignores the other marbles. Compare the probabilities.' },
              { t: 'They are equally likely', d: 'The two probabilities are different: ' + n1(pa) + ' and ' + n1(pc) + '.' }
            ], function () { return { t: 'You cannot tell from the information', d: 'You have both counts, so divide red by total in each bag.' }; }),
            steps: ['Bag A: ' + a + ' ÷ ' + at + ' ' + eqs(pa), 'Bag B: ' + c + ' ÷ ' + ct + ' ' + eqs(pc), more + ' has the greater probability']
          };
        }
        var d = pick([4, 5, 8, 10]), n = ri(1, d - 1);
        var okTxt = (d - n) + '/' + d;
        return {
          idea: 't7l1-spinner-comp',
          q: 'A spinner has ' + d + ' equal sections and ' + n + ' of them are gold.<br><b>What is P(not gold)?</b>',
          ok: okTxt,
          wrong: fill3(okTxt, [
            { t: n + '/' + d, d: 'That is P(gold). The complement is 1 − ' + n + '/' + d + '.' },
            { t: (d - n) + '/' + (d - n), d: 'That would be certain. Count the sections that are NOT gold out of all ' + d + ' sections.' },
            { t: n + '/' + (d - n), d: 'Put the number of non-gold sections over the TOTAL number of sections, ' + d + '.' }
          ], function () { return { t: (d - n + 1) + '/' + d, d: 'Non-gold sections: ' + d + ' − ' + n + ' = ' + (d - n) + ', out of ' + d + '.' }; }),
          steps: ['Non-gold sections: ' + d + ' − ' + n + ' = ' + (d - n), 'P(not gold) = ' + (d - n) + '/' + d, 'Check: ' + n + '/' + d + ' + ' + (d - n) + '/' + d + ' = 1'],
          fig: fig({ k: 'spinner', a: { sections: (function () { var arr = [], i; for (i = 0; i < d; i++) arr.push({ label: i < n ? 'G' : 'W', weight: 1 }); return arr; })() } })
        };
      }
    }
  });

  /* ─────────── 7-2 Understand Theoretical Probability ─────────── */
  T7.lessons.push({
    id: 't7l2', code: '7-2', video: 'XxS3ZWXGnJw', title: 'Understand Theoretical Probability',
    sub: 'Favourable outcomes ÷ total outcomes · sample space',
    calc: false,
    hintA: '🧭 Theoretical probability = the outcomes you want ÷ all possible outcomes.',
    hintB: '👣 List every outcome that could happen first, then count the ones you want.',
    hintC: '🗺️ The answer is a fraction — check whether it simplifies.',
    guide: {
      key: 'Theoretical probability is what should happen: favourable outcomes ÷ all possible outcomes. A fair coin: 1 ÷ 2 = 1/2.',
      rules: [
        { h: 'FORMULA', b: 'P = favourable ÷ total' },
        { h: 'NUMBER CUBE', b: 'Six outcomes: 1, 2, 3, 4, 5, 6 · P(even) = 3/6 = 1/2' },
        { h: 'COIN', b: 'Two outcomes: heads, tails · P(heads) = 1/2' },
        { h: 'EQUAL SECTIONS', b: 'A spinner with 8 equal sections: P(one section) = 1/8' },
        { h: 'SIMPLIFY', b: '3/6 = 1/2 · 2/8 = 1/4' }
      ],
      steps: [
        'Write the sample space first: every single outcome that could happen, with nothing left out.',
        'Count how many outcomes are in that list.',
        'That number is the bottom of the fraction.',
        'Count only the outcomes that fit what the question asks for.',
        'That number is the top of the fraction.',
        'Write the probability as favourable over total, then simplify by dividing the top and the bottom by the same number.',
        'Check the answer makes sense: it must be between 0 and 1, and a fraction with the top bigger than the bottom is a mistake.',
      ],
      ex: [
        { t: 'P(a number greater than 4) on a number cube', s: [
          'Write the sample space: 1, 2, 3, 4, 5, 6, which is 6 outcomes.',
          'Count the ones greater than 4: 5 and 6, which is 2 outcomes.',
          'Write favourable over total: 2/6.',
          'Simplify by dividing the top and bottom by 2: 2/6 = 1/3.',
          'Check: 1/3 is between 0 and 1, and the top is smaller than the bottom.',
        ] },
        { t: 'P(blue) on a spinner with 4 blue and 4 gold equal sections', s: [
          'Write the sample space: the spinner has 8 equal sections altogether, so there are 8 outcomes.',
          'Count the blue ones: 4 outcomes.',
          'Write favourable over total: 4/8.',
          'Simplify by dividing the top and bottom by 4: 4/8 = 1/2.',
          'Check: half the spinner is blue, and 1/2 is exactly an even chance.',
        ] },
      ],
      try: ['P(an odd number) on a number cube', 'A bag has 5 green and 3 yellow. P(yellow)?'],
      tryAns: ['1/2', '3/8']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var n = pick([4, 6, 8]), g = ri(1, n - 1);
          var okTxt = frac(g, n);
          return {
            q: 'A spinner has ' + n + ' equal sections and ' + g + ' of them are gold.<br><b>What is P(gold)?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: frac(n - g, n), d: 'That is P(not gold). Count the gold sections over the total.' },
              { t: frac(1, n), d: 'That is the probability of ONE section. There are ' + g + ' gold sections.' },
              { t: frac(g, n - g), d: 'Put the gold sections over ALL ' + n + ' sections, not over the non-gold ones.' }
            ], function () { return { t: frac(g + 1, n), d: 'P = gold ÷ total = ' + g + '/' + n + '.' }; }),
            steps: ['Favourable (gold): ' + g, 'Total sections: ' + n, 'P(gold) = ' + g + '/' + n + (okTxt !== g + '/' + n ? ' = ' + okTxt : '')],
            fig: fig({ k: 'spinner', a: { sections: (function () { var arr = [], i; for (i = 0; i < n; i++) arr.push({ label: i < g ? 'G' : 'W', weight: 1 }); return arr; })() } })
          };
        }
        if (kind === 2) {
          var target = pick([2, 3, 4, 5, 6]);
          return {
            q: 'A fair number cube is rolled once.<br><b>What is P(rolling a ' + target + ')?</b>',
            ok: '1/6',
            wrong: [
              { t: target === 6 ? '1/3' : '1/' + target, d: 'The total number of outcomes is always 6 on a number cube, whatever the target.' },
              { t: '6/1', d: 'Probability is favourable ÷ total, so it is 1/6 — less than 1.' },
              { t: target + '/6', d: 'Only ONE face shows ' + target + ', so the numerator is 1.' }
            ],
            steps: ['Sample space: 1, 2, 3, 4, 5, 6 → 6 outcomes', 'Favourable: only ' + target + ' → 1 outcome', 'P = 1/6']
          };
        }
        var evens = ['even number', 'odd number', 'number greater than 4', 'number less than 3'];
        var which = pick(evens), fav = which === 'even number' ? 3 : (which === 'odd number' ? 3 : (which === 'number greater than 4' ? 2 : 2));
        var ok3 = frac(fav, 6);
        return {
          q: 'A fair number cube is rolled once.<br><b>What is P(' + which + ')?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: frac(fav + 1, 6), d: 'Count the faces that fit: ' + fav + ' of 6.' },
            { t: frac(fav, 5), d: 'A cube has 6 faces, so the denominator is 6.' },
            { t: frac(6, fav), d: 'Favourable goes on top: ' + fav + '/6.' }
          ], function () { return { t: frac(1, 6), d: 'Count the faces that fit and put that over 6.' }; }),
          steps: ['Sample space: 1, 2, 3, 4, 5, 6', 'Favourable outcomes: ' + fav, 'P = ' + fav + '/6' + (ok3 !== fav + '/6' ? ' = ' + ok3 : '')]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var r = ri(3, 7), g = ri(3, 7), b = ri(2, 5);
          var okTxt = frac(r, r + g + b);
          return {
            q: 'A bag holds ' + r + ' red, ' + g + ' green and ' + b + ' blue marbles.<br><b>What is P(red)?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: frac(r, g + b), d: 'The denominator is ALL the marbles: ' + r + ' + ' + g + ' + ' + b + ' = ' + (r + g + b) + '.' },
              { t: frac(g + b, r + g + b), d: 'That is P(not red). Count the red ones over the total.' },
              { t: frac(r + g, r + g + b), d: 'That counts red and green. Only red is favourable.' }
            ], function () { return { t: frac(r, r + g + b + 1), d: 'Red ÷ all marbles.' }; }),
            steps: ['Total marbles: ' + (r + g + b), 'Favourable (red): ' + r, 'P(red) = ' + r + '/' + (r + g + b) + (okTxt !== r + '/' + (r + g + b) ? ' = ' + okTxt : '')],
            fig: fig({ k: 'table', a: { head: ['Red', 'Green', 'Blue'], rows: [['' + r, '' + g, '' + b]] } })
          };
        }
        if (kind === 2) {
          return {
            q: 'A fair number cube is rolled once.<br><b>What is P(not a multiple of 3)?</b>',
            ok: '2/3',
            wrong: [
              { t: '1/3', d: 'That is P(a multiple of 3): 3 and 6. The question asks for NOT a multiple.' },
              { t: '5/6', d: 'Multiples of 3 on a cube are 3 and 6, so 4 faces are NOT multiples: 1, 2, 4, 5.' },
              { t: '1/2', d: 'Four of the six faces are not multiples of 3, so P = 4/6 = 2/3, not 1/2.' }
            ],
            steps: ['Multiples of 3 on a cube: 3, 6 → 2 outcomes', 'Not multiples: 1, 2, 4, 5 → 4 outcomes', 'P = 4/6 = 2/3']
          };
        }
        var n = pick([6, 8, 10, 12]), m = ri(2, n - 2);
        var ok3 = frac(n - m, n);
        return {
          q: 'A spinner has ' + n + ' equal sections, numbered 1 to ' + n + '.<br><b>What is P(a number greater than ' + m + ')?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: frac(m, n), d: 'That counts the numbers up to ' + m + '. You want the numbers greater than ' + m + '.' },
            { t: frac(n - m + 1, n), d: 'The number ' + m + ' itself is not greater than ' + m + ', so do not count it.' },
            { t: frac(n - m, m), d: 'The denominator is all ' + n + ' sections.' }
          ], function () { return { t: frac(n - m - 1, n), d: 'Numbers greater than ' + m + ' out of ' + n + '.' }; }),
          steps: ['Numbers greater than ' + m + ': ' + (n - m) + ' of them', 'P = ' + (n - m) + '/' + n + (ok3 !== (n - m) + '/' + n ? ' = ' + ok3 : ''), 'Simplify the fraction']
        };
      }
    }
  });

  /* ─────────── 7-3 Understand Experimental Probability ─────────── */
  T7.lessons.push({
    id: 't7l3', code: '7-3', video: 'BqrA1Vsxa6U', title: 'Understand Experimental Probability',
    sub: 'Relative frequency · comparing with theoretical probability',
    calc: true,
    hintA: '🧭 Experimental probability comes from what actually happened: successes ÷ trials.',
    hintB: '👣 More trials make the experimental probability closer to the theoretical one, but they are rarely exactly equal.',
    hintC: '🗺️ The answer is a fraction or decimal from the data you were given, not the theoretical value.',
    guide: {
      key: 'Experimental probability is what did happen: successes ÷ trials. More trials usually bring it closer to the theoretical probability.',
      rules: [
        { h: 'EXPERIMENTAL', b: 'P = successes ÷ trials' },
        { h: 'THEORETICAL', b: 'P = favourable ÷ total possible' },
        { h: 'MORE TRIALS', b: 'Experimental probability settles near the theoretical value' },
        { h: 'PREDICT', b: 'experimental probability × number of trials' },
        { h: 'NOT EXACT', b: 'They are rarely equal — that is not an error' }
      ],
      steps: [
        'Find the number of successes first: how many times the outcome you want actually happened in the experiment.',
        'Find the number of trials: how many times the experiment was run in total, which includes the failures.',
        'Divide the successes by the trials, because experimental probability is what really happened, not what should happen.',
        'Write the answer as a fraction or a decimal, and simplify the fraction if it simplifies.',
        'Compare it with the theoretical probability and say why they differ: chance makes them close but rarely equal, and more trials bring them closer.',
        'If the question asks you to predict, multiply the experimental probability by the new number of trials.',
      ],
      ex: [
        { t: 'A coin lands heads 18 times in 30 flips.', s: [
          'Count the successes: heads came up 18 times.',
          'Count the trials: the coin was flipped 30 times.',
          'Divide: 18 ÷ 30 = 0.6, so the experimental probability of heads is 0.6.',
          'Compare with the theory: a coin should give 0.5, and 0.6 is close to it.',
          'Say why they differ: chance makes the two rarely equal, and more flips would bring 0.6 closer to 0.5.',
        ] },
        { t: 'A spinner lands on red 12 times in 60 spins. Predict reds in 200 spins.', s: [
          'Count the successes: red came up 12 times.',
          'Count the trials: there were 60 spins.',
          'Divide: 12 ÷ 60 = 0.2, so red comes up about 0.2 of the time.',
          'Multiply by the new number of spins: 0.2 × 200 = 40.',
          'Answer: about 40 reds, and about matters because this is a prediction from an experiment.',
        ] },
      ],
      try: ['A cube lands on 4 in 9 of 50 rolls. Find the experimental probability.', 'P(red) is 0.2. Predict reds in 200 spins.'],
      tryAns: ['9/50 = 0.18', '40']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var trials = pick([20, 25, 30, 40, 50]), hit = ri(Math.round(trials * 0.2), Math.round(trials * 0.7));
          var p = n1(hit / trials);
          return {
            q: 'A coin is flipped ' + trials + ' times and lands on heads ' + hit + ' times.<br><b>What is the experimental probability of heads?</b>',
            ok: s(p),
            wrong: fill3(s(p), [
              { t: '0.5', d: 'That is the theoretical probability. Experimental probability comes from what actually happened: ' + hit + ' ÷ ' + trials + '.' },
              { t: s(hit), d: 'That is the count of heads, not the probability. Divide by the number of flips.' },
              { t: s(n1((trials - hit) / trials)), d: 'That is the experimental probability of TAILS.' }
            ], function () { return { t: s(n1(p + 0.1)), d: 'heads ÷ flips = ' + hit + ' ÷ ' + trials + '.' }; }),
            steps: ['Successes: ' + hit, 'Trials: ' + trials, 'Experimental P = ' + hit + '/' + trials + ' ' + apx(hit / trials, p)],
            fig: fig({ k: 'table', a: { head: ['Heads', 'Flips'], rows: [['' + hit, '' + trials]] } })
          };
        }
        if (kind === 2) {
          var n2 = pick([100, 200, 250, 400]), pp = pick([0.2, 0.25, 0.3, 0.4, 0.6]);
          var pred = Math.round(pp * n2);
          return {
            q: 'Experimental P(gold) = <b>' + pp + '</b>.<br><b>About how many golds in ' + n2 + ' spins?</b>',
            ok: s(pred),
            wrong: fill3(s(pred), [
              { t: s(n2), d: 'That would be every spin. Multiply the probability by the number of spins.' },
              { t: s(Math.round((1 - pp) * n2)), d: 'That predicts the NOT gold spins.' },
              { t: s(Math.round(pp * 100)), d: 'Multiply by the number of spins (' + n2 + '), not by 100.' }
            ], function () { return { t: s(pred + 10), d: 'Multiply the probability by the spins: ' + pp + ' × ' + n2 + ' = ' + pred + '.' }; }),
            steps: ['Experimental P(gold) = ' + pp, 'Multiply by the spins: ' + pp + ' × ' + n2, '= ' + pred + ' golds']
          };
        }
        var ok3 = 'The experimental probability gets closer to the theoretical probability';
        return {
          q: '10 flips give 7 heads; 500 flips give 253 heads.<br><b>What happens as trials increase?</b>',
          ok: ok3,
          wrong: [
            { t: 'The experimental probability becomes exactly the theoretical probability', d: 'It gets close, but it is rarely exactly equal.' },
            { t: 'The experimental probability moves further from the theoretical probability', d: 'More trials make the result steadier, not wilder.' },
            { t: 'The theoretical probability changes', d: 'Theoretical probability is fixed by the sample space. Only the experimental value moves.' }
          ],
          steps: ['10 flips: 7/10 = 0.7 (far from 0.5)', '500 flips: 253/500 ≈ 0.506 (very close to 0.5)', 'More trials → closer to the theoretical value']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var trials = pick([12, 16, 20]), secs = pick([4, 5, 6]);
          return {
            q: 'Spin the spinner ' + trials + ' times. The tally table records every result as you spin.<br><b>Spin all ' + trials + ' times, then check the table.</b>',
            ok: 'All ' + trials + ' spins recorded',
            wrong: [
              { t: 'Only some spins recorded', d: 'Every spin must be recorded or the experimental probability is wrong.' },
              { t: 'More than ' + trials + ' spins recorded', d: 'Stop when the table reaches ' + trials + ' spins.' },
              { t: 'Theoretical values instead of counts', d: 'The table records what actually happened, not what should happen.' }
            ],
            steps: ['Spin exactly ' + trials + ' times', 'Each spin adds one tally to its section', 'Experimental P = count ÷ ' + trials],
            inter: {
              kind: 'spinner', spins: trials,
              sections: (function () { var arr = [], i; for (i = 0; i < secs; i++) arr.push({ label: String.fromCharCode(65 + i), weight: 1 }); return arr; })()
            },
            fig: fig({ k: 'spinner', a: { sections: (function () { var arr = [], i; for (i = 0; i < secs; i++) arr.push({ label: String.fromCharCode(65 + i), weight: 1 }); return arr; })() } })
          };
        }
        if (kind === 2) {
          var n = pick([40, 50, 60]), hit = ri(8, 20);
          var exp = n1(hit / n), theo = pick([0.2, 0.25, 0.3]);
          var th = Math.round(theo * n);
          return {
            q: 'Theoretical P(gold) = <b>' + theo + '</b>, but ' + hit + ' golds in ' + n + ' spins.<br><b>Which is true?</b>',
            ok: 'That is normal: ' + exp + ' is not yet ' + theo,
            wrong: [
              { t: 'The spinner must be unfair', d: 'One run of ' + n + ' spins differing from ' + theo + ' is normal variation, not proof of unfairness.' },
              { t: 'The theoretical probability is wrong', d: 'Theoretical probability comes from the equal sections; it does not change because of one experiment.' },
              { t: 'The experimental probability should be exactly ' + theo, d: 'It gets close with many trials, but it is rarely exactly equal.' }
            ],
            steps: ['Experimental P = ' + hit + '/' + n + ' ' + apx(hit / n, exp), 'Theoretical P = ' + theo + ' (about ' + th + ' golds in ' + n + ' spins)', 'A gap this size is normal variation']
          };
        }
        var ok3 = 'Repeat the experiment with many more trials';
        return {
          q: 'After 10 spins the experimental probability is 0.7.<br><b>How can it be made more reliable?</b>',
          ok: ok3,
          wrong: [
            { t: 'Use the theoretical probability instead and stop', d: 'That does not test the spinner. More trials make the experimental value reliable.' },
            { t: 'Spin 10 more times and add the results', d: '20 trials is still very few. Many more trials are needed.' },
            { t: 'Change the number of sections on the spinner', d: 'Changing the spinner changes the experiment itself.' }
          ],
          steps: ['10 trials is a very small sample', 'More trials make the relative frequency settle', 'Repeat with many more spins']
        };
      }
    }
  });

  /* ─────────── 7-4 Use Probability Models ─────────── */
  T7.lessons.push({
    id: 't7l4', code: '7-4', video: 'mVZLa07fu3I', title: 'Use Probability Models',
    sub: 'Fair models · predicting counts · choosing a model',
    calc: true,
    hintA: '🧭 A probability model lists the outcomes and their probabilities. A fair model gives every outcome the same probability.',
    hintB: '👣 Predict a count by multiplying the model\'s probability by the number of trials.',
    hintC: '🗺️ The probabilities in a model must add to exactly 1.',
    guide: {
      key: 'A probability model gives every outcome its probability. The probabilities must add to 1. A fair model gives every outcome the same probability.',
      rules: [
        { h: 'MODEL', b: 'Outcome → probability, and they add to 1' },
        { h: 'FAIR', b: 'Every outcome has the same probability' },
        { h: 'PREDICT', b: 'probability × trials' },
        { h: 'CHECK A MODEL', b: 'Do the probabilities add to 1? Does the data match it?' },
        { h: 'UNFAIR SPINNER', b: 'A bigger section has a bigger probability' }
      ],
      steps: [
        'Write the model out as a list of outcomes with a probability next to each one, so you can see the whole thing at once.',
        'Add the probabilities up.',
        'They must come to exactly 1, because something has to happen, and if they do not, the model is wrong.',
        'Decide whether it is fair by looking at the probabilities: fair means every outcome has the same probability.',
        'To predict a count, multiply the probability of the outcome by the number of trials.',
        'Compare the prediction with the real data, because a model that keeps missing the data is not a good model.',
      ],
      ex: [
        { t: 'A model says P(red) = 0.3. Predict reds in 250 spins.', s: [
          'The model gives the probability of red: 0.3.',
          'Multiply it by the number of spins: 0.3 × 250.',
          '0.3 × 250 = 75, so predict about 75 reds.',
          'The word about matters, because a prediction from a model is not an exact count.',
        ] },
        { t: 'Is a spinner with sections 1/4, 1/4, 1/2 fair?', s: [
          'Check the total first: 1/4 + 1/4 + 1/2 = 1, so the model adds up correctly.',
          'Now compare the sections with each other, because fair means equal.',
          '1/2 is bigger than 1/4, so one outcome is twice as likely as the others.',
          'Answer: not fair, because the sections are not equal, and the spinner will land on the big one more often.',
        ] },
      ],
      try: ['A model has P(A) = 0.45 and P(B) = 0.3. What is P(C)?', 'P(gold) = 0.35. Predict golds in 200 spins.'],
      tryAns: ['0.25', '70']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var n = pick([4, 5, 6, 8]);
          var fair = Math.random() < 0.5;
          var secs = [];
          for (var i = 0; i < n; i++) secs.push({ label: String.fromCharCode(65 + i), weight: fair ? 1 : (i === 0 ? 2 : 1) });
          var okTxt = fair ? 'Fair — every section has the same probability' : 'Not fair — one section is bigger than the others';
          return {
            q: 'Look at the spinner.<br><b>Is this a fair probability model?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: fair ? 'Not fair — one section is bigger than the others' : 'Fair — every section has the same probability', d: fair ? 'All ' + n + ' sections are equal here, so every outcome has probability 1/' + n + '.' : 'One section is bigger, so its probability is greater than the others.' },
              { t: 'It cannot be decided from a spinner', d: 'Section sizes give the probabilities directly: equal sections → equal probabilities.' },
              { t: 'Fair — because there are ' + n + ' outcomes', d: 'The number of outcomes alone does not make a model fair; the probabilities must be equal.' }
            ], function () { return { t: 'Fair — because a spinner always is', d: 'A spinner is fair only when its sections are equal.' }; }),
            steps: ['Count the sections: ' + n, fair ? 'All sections are equal → each has probability 1/' + n : 'One section is larger → its probability is larger', 'Answer: ' + (fair ? 'fair' : 'not fair')],
            fig: fig({ k: 'spinner', a: { sections: secs } })
          };
        }
        if (kind === 2) {
          var p = pick([0.2, 0.25, 0.3, 0.4, 0.6]), trials = pick([50, 100, 200, 250]);
          var pred = Math.round(p * trials);
          return {
            q: 'A probability model gives P(gold) = <b>' + p + '</b>.<br><b>How many golds do you predict in ' + trials + ' spins?</b>',
            ok: s(pred),
            wrong: fill3(s(pred), [
              { t: s(trials), d: 'That predicts every spin is gold. Multiply by the probability.' },
              { t: s(Math.round((1 - p) * trials)), d: 'That predicts the spins that are NOT gold.' },
              { t: s(Math.round(p * 10)), d: 'Multiply by the number of spins (' + trials + ').' }
            ], function () { return { t: s(pred + 5), d: p + ' × ' + trials + ' = ' + pred + '.' }; }),
            steps: ['P(gold) = ' + p, 'Multiply by the spins: ' + p + ' × ' + trials, '= ' + pred]
          };
        }
        var a = pick([0.3, 0.35, 0.4]), b = pick([0.25, 0.2, 0.15]);
        var c = n1(1 - a - b);
        return {
          q: 'A model has three outcomes A, B and C. P(A) = ' + a + ' and P(B) = ' + b + '.<br><b>What is P(C)?</b>',
          ok: s(c),
          wrong: fill3(s(c), [
            { t: s(n1(a + b)), d: 'That is P(A) + P(B). The three probabilities must add to 1, so subtract from 1.' },
            { t: s(n1(1 - a)), d: 'That leaves out P(B). Subtract both A and B from 1.' },
            { t: s(n1(1 + a + b)), d: 'Probabilities cannot exceed 1. Subtract from 1 instead of adding.' }
          ], function () { return { t: s(n1(c + 0.05)), d: '1 − ' + a + ' − ' + b + ' = ' + c + '.' }; }),
          steps: ['All three probabilities add to 1', 'P(C) = 1 − ' + a + ' − ' + b, '= ' + c]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var r = ri(3, 6), g = ri(2, 5);
          var pr = n1(r / (r + g));
          return {
            q: 'Bag: ' + r + ' red, ' + g + ' green. A model says P(red) = ' + pr + '.<br><b>Reds predicted in 300 draws?</b>',
            ok: s(Math.round(pr * 300)),
            wrong: fill3(s(Math.round(pr * 300)), [
              { t: s(r), d: 'That is the number of red marbles in the bag, not the prediction for 300 draws.' },
              { t: s(Math.round((1 - pr) * 300)), d: 'That predicts the green draws.' },
              { t: s(Math.round(pr * 100)), d: 'Multiply by 300 draws, not by 100.' }
            ], function () { return { t: s(Math.round(pr * 300) + 15), d: 'Multiply P(red) by the draws: ' + pr + ' × 300 = ' + Math.round(pr * 300) + '.' }; }),
            steps: ['P(red) = ' + pr, 'Prediction = ' + pr + ' × 300', '= ' + Math.round(pr * 300) + ' reds']
          };
        }
        if (kind === 2) {
          var okTxt = 'A model with P(gold) = 0.25';
          return {
            q: 'In 200 spins, a spinner landed on gold 50 times.<br><b>Which probability model fits this data best?</b>',
            ok: okTxt,
            wrong: [
              { t: 'A model with P(gold) = 0.5', d: '0.5 × 200 = 100 golds expected, but only 50 happened. Too high.' },
              { t: 'A model with P(gold) = 0.1', d: '0.1 × 200 = 20 golds expected, but 50 happened. Too low.' },
              { t: 'Any model, because probability is random', d: 'A model is judged by how well it predicts the data: 50 ÷ 200 = 0.25.' }
            ],
            steps: ['Experimental probability = 50/200 = 0.25', 'The model whose P(gold) is nearest 0.25 fits best', 'Answer: P(gold) = 0.25']
          };
        }
        var n = pick([4, 5, 6]);
        var pb = n1(2 / (n + 2));
        var sp = [], si;
        for (si = 0; si < n; si++) sp.push({ label: '', weight: 1, color: '#2dd4bf' });
        sp.push({ label: 'large', weight: 2, color: '#d2a44d' });
        return {
          q: 'A spinner: ' + n + ' equal sections plus one twice as likely.<br><b>Is it fair, and what is P(large)?</b>',
          fig: fig({ k: 'spinner', a: { sections: sp } }),
          ok: 'Not fair — the large section has probability ' + pb,
          wrong: [
            { t: 'Fair — the large section has probability ' + pb, d: 'A fair model needs equal probabilities. A bigger section is not fair.' },
            { t: 'Not fair — the large section has probability 1/' + n, d: 'That is the probability of one equal section, not of the doubled one.' },
            { t: 'Fair — every section has probability 1/' + (n + 1), d: 'The large section is twice as likely, so the probabilities are not equal.' }
          ],
          steps: ['The large section counts double', 'Total weight: ' + n + ' + 2 = ' + (n + 2), 'P(large) = 2/' + (n + 2) + ' \u2248 ' + pb, 'Not fair, because the probabilities are not equal']
        };
      }
    }
  });

  /* ─────────── 7-5 Determine Outcomes of Compound Events ─────────── */
  T7.lessons.push({
    id: 't7l5', code: '7-5', video: 'eqhYxlQQLAU', title: 'Determine Outcomes of Compound Events',
    sub: 'Sample spaces · tree diagrams · tables · counting principle',
    calc: false,
    hintA: '🧭 A compound event uses two or more things at once (a coin and a cube, two spinners, an outfit).',
    hintB: '👣 Count the outcomes by multiplying: choices in the first event × choices in the second.',
    hintC: '🗺️ A tree diagram or a table lists every outcome once — count the branches or the cells.',
    guide: {
      key: 'A compound event joins two or more events. The sample space is every possible combination. Multiply the choices to count it: 6 × 6 = 36.',
      rules: [
        { h: 'COUNTING', b: 'outcomes = first × second' },
        { h: 'COIN + CUBE', b: '2 × 6 = 12 outcomes' },
        { h: 'TWO COINS', b: '2 × 2 = 4 outcomes: HH, HT, TH, TT' },
        { h: 'OUTFITS', b: '3 shirts × 4 pairs of pants = 12 outfits' },
        { h: 'TABLE', b: 'Rows = one event, columns = the other' }
      ],
      steps: [
        'Identify the two things happening together, because a compound event always combines two or more separate events.',
        'Count the outcomes of the first event and write the number down.',
        'Count the outcomes of the second event and write that number down too.',
        'Multiply the two numbers, because every outcome of the first event can pair with every outcome of the second.',
        'If you need to list them, use a table or a tree diagram: rows for one event, columns or branches for the other.',
        'Check the list for repeats and for missing pairs, because a sample space must have every combination exactly once.',
      ],
      ex: [
        { t: 'A coin is flipped and a cube is rolled.', s: [
          'The first event is the coin, which has 2 outcomes: heads and tails.',
          'The second event is the cube, which has 6 outcomes: 1, 2, 3, 4, 5, 6.',
          'Multiply them, because each coin result pairs with each cube result: 2 × 6 = 12.',
          'Answer: there are 12 outcomes in the sample space.',
        ] },
        { t: 'Two coins are flipped. List the sample space.', s: [
          'Each coin has 2 outcomes, so the count is 2 × 2 = 4.',
          'List them in order and keep the coins separate: heads-heads, heads-tails, tails-heads, tails-tails.',
          'Heads-tails and tails-heads are two different outcomes, because the two coins are different objects.',
          'Answer: 4 outcomes, and the list has no repeats.',
        ] },
      ],
      try: ['3 shirts and 4 pairs of pants — how many outfits?', 'A spinner with 4 sections and a cube — how many outcomes?'],
      tryAns: ['12', '24']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = pick([2, 3, 4]), b = pick([2, 3, 5, 6]);
          var okTxt = String(a * b);
          return {
            idea: 't7l5-count',
            q: 'A spinner has ' + a + ' sections, a cube ' + b + ' faces.<br><b>How many outcomes for one spin and roll?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: String(a + b), d: 'Adding counts the events separately. Multiply to count the combinations.' },
              { t: String(a * b + a), d: 'Multiply the two counts: ' + a + ' × ' + b + '.' },
              { t: String(Math.max(a, b)), d: 'Every section can pair with every face, so the count is much bigger.' }
            ], function () { return { t: String(a * b - 1), d: 'Every section pairs with every face: ' + a + ' × ' + b + ' = ' + (a * b) + '.' }; }),
            steps: ['First event: ' + a + ' outcomes', 'Second event: ' + b + ' outcomes', 'Multiply: ' + a + ' × ' + b + ' = ' + (a * b) + ' outcomes'],
            fig: fig({ k: 'table', a: { head: (function () { var h = ['Spin \\ Roll'], i; for (i = 1; i <= b; i++) h.push(String(i)); return h; })(), rows: (function () { var rows = [], i, j; for (i = 0; i < a; i++) { var row = [String.fromCharCode(65 + i)]; for (j = 1; j <= b; j++) row.push(String.fromCharCode(65 + i) + j); rows.push(row); } return rows; })() } })
          };
        }
        if (kind === 2) {
          return {
            idea: 't7l5-space',
            q: 'Two coins are flipped.<br><b>How many outcomes are in the sample space?</b>',
            ok: '4',
            wrong: [
              { t: '2', d: 'That is the outcomes of ONE coin. Two coins give 2 × 2 combinations.' },
              { t: '3', d: 'HT and TH are different outcomes, so there are 4: HH, HT, TH, TT.' },
              { t: '8', d: 'Each coin has 2 outcomes: 2 × 2 = 4.' }
            ],
            steps: ['Coin 1: H or T', 'Coin 2: H or T', 'List: HH, HT, TH, TT → 4 outcomes'],
            fig: fig({ k: 'table', a: { head: ['Coin 2 →', 'H', 'T'], rows: [['H', 'HH', 'HT'], ['T', 'TH', 'TT']] } })
          };
        }
        var sh = ri(2, 4), pa = ri(2, 5);
        var ok3 = String(sh * pa);
        return {
          idea: 't7l5-count',
          q: 'A student has ' + sh + ' shirts and ' + pa + ' pairs of pants.<br><b>How many different outfits can be made?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: String(sh + pa), d: 'Each shirt works with every pair of pants, so multiply.' },
            { t: String(sh * pa + 1), d: 'Multiply the two counts exactly: ' + sh + ' × ' + pa + '.' },
            { t: String(Math.max(sh, pa)), d: 'That is just the larger group. Every shirt pairs with every pant.' }
          ], function () { return { t: String(sh * pa - 2), d: sh + ' × ' + pa + ' = ' + (sh * pa) + '.' }; }),
          steps: ['Shirts: ' + sh, 'Pants: ' + pa, 'Outfits: ' + sh + ' × ' + pa + ' = ' + (sh * pa)]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var okTxt = '6';
          return {
            idea: 't7l5-dice',
            q: 'Two number cubes are rolled and their sums are recorded.<br><b>How many of the outcomes give a sum of 7?</b>',
            ok: okTxt,
            wrong: [
              { t: '1', d: 'Several pairs give 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1.' },
              { t: '3', d: 'The order matters: 1+6 and 6+1 are different outcomes.' },
              { t: '7', d: 'Count the pairs that give 7 — there are 6, not 7.' }
            ],
            steps: ['Pairs that give 7: 1+6, 2+5, 3+4, 4+3, 5+2, 6+1', 'That is 6 outcomes', 'Out of 36 outcomes in total'],
            fig: fig({ k: 'table', a: { head: ['+', '1', '2', '3', '4', '5', '6'], rows: (function () { var rows = [], i, j; for (i = 1; i <= 6; i++) { var row = [String(i)]; for (j = 1; j <= 6; j++) row.push(String(i + j)); rows.push(row); } return rows; })() } })
          };
        }
        if (kind === 2) {
          var n1v = pick([2, 3, 4]), n2v = pick([3, 4, 5]);
          var ok3 = String(n1v * n2v);
          return {
            idea: 't7l5-count',
            q: 'A deli has ' + n1v + ' breads and ' + n2v + ' fillings.<br><b>How many sandwiches, one of each?</b>',
            ok: ok3,
            wrong: fill3(ok3, [
              { t: String(n1v + n2v), d: 'Each bread pairs with each filling, so multiply.' },
              { t: String(n1v * n2v + n2v), d: 'Multiply the two counts exactly: ' + n1v + ' × ' + n2v + '.' },
              { t: String(n2v), d: 'Every bread works with every filling.' }
            ], function () { return { t: String(n1v * n2v - 1), d: n1v + ' × ' + n2v + ' = ' + (n1v * n2v) + '.' }; }),
            steps: ['Breads: ' + n1v, 'Fillings: ' + n2v, 'Sandwiches: ' + n1v + ' × ' + n2v + ' = ' + (n1v * n2v)],
fig: fig({ k: 'table', a: { head: ['Bread', 'Filling'], rows: [['1', '1'], ['2', '2'], ['3', '3']] } })
          };
        }
        var okTxt2 = '12';
        return {
          idea: 't7l5-count',
          q: 'Flip a coin, spin a 4-section spinner, roll a cube.<br><b>How many outcomes in all?</b>',
          ok: '48',
          wrong: [
            { t: '12', d: 'That is only 2 × 6. The spinner adds another factor of 4.' },
            { t: '10', d: 'Adding gives 2 + 4 + 6 = 12, but combinations multiply.' },
            { t: '24', d: 'That is 4 × 6 and leaves out the coin. Include all three events.' }
          ],
          steps: ['Coin: 2', 'Spinner: 4', 'Cube: 6', '2 × 4 × 6 = 48 outcomes']
        };
      }
    }
  });

  /* ─────────── 7-6 Find Probabilities of Compound Events ─────────── */
  T7.lessons.push({
    id: 't7l6', code: '7-6', video: 'S_QhBUpWKlY', title: 'Find Probabilities of Compound Events',
    sub: 'Independent events · multiply probabilities · sums of two cubes',
    calc: false,
    hintA: '🧭 For independent events, multiply: P(A and B) = P(A) × P(B).',
    hintB: '👣 Count the favourable outcomes in the sample space, then divide by the total number of outcomes.',
    hintC: '🗺️ "And" usually means multiply. Check the fraction simplifies.',
    guide: {
      key: 'Two events are independent when one does not change the other. Multiply their probabilities: 1/2 × 1/3 = 1/6.',
      rules: [
        { h: 'INDEPENDENT', b: 'P(A and B) = P(A) × P(B)' },
        { h: 'COIN + CUBE', b: 'P(H and 3) = 1/2 × 1/6 = 1/12' },
        { h: 'TWO COINS', b: 'P(two heads) = 1/2 × 1/2 = 1/4' },
        { h: 'TWO CUBES', b: '36 outcomes · P(sum 7) = 6/36 = 1/6' },
        { h: 'SAMPLE SPACE', b: 'favourable ÷ all outcomes also works' }
      ],
      steps: [
        'Decide first whether the two events affect each other.',
        'If one result cannot change the other, they are independent, and that is what allows multiplying.',
        'Write the probability of each event on its own, as a fraction with the favourable outcomes on top.',
        'Multiply the two fractions: top times top, bottom times bottom.',
        'The word and in the question is the signal to multiply.',
        'Simplify the answer by dividing the top and the bottom by the same number, and check that it is between 0 and 1.',
        'If the question is about two dice or two spinners, you can also list the sample space, count the outcomes you want and divide by the total, which gives the same answer.',
      ],
      ex: [
        { t: 'P(heads and a 3)', s: [
          'The coin and the cube do not affect each other, so the events are independent and the probabilities multiply.',
          'P(heads) = 1/2 and P(3) = 1/6.',
          'Multiply: (1 × 1) over (2 × 6) = 1/12.',
          'Answer: 1/12, which is already as simple as it gets.',
        ] },
        { t: 'P(sum of 7) with two cubes', s: [
          'Two cubes give 6 × 6 = 36 equally likely outcomes, so list the pairs that add to 7.',
          'They are 1 and 6, 2 and 5, 3 and 4, 4 and 3, 5 and 2, 6 and 1, which is 6 outcomes.',
          'Write favourable over total: 6/36.',
          'Simplify by dividing the top and the bottom by 6: 6/36 = 1/6.',
          'Check: 1/6 is between 0 and 1, and 6 of the 36 pairs really do add to 7.',
        ] },
      ],
      try: ['P(two tails) with two coins', 'P(red then red) when P(red) = 1/4 each time'],
      tryAns: ['1/4', '1/16']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var face = ri(1, 6), side = pick(['heads', 'tails']);
          var okTxt = '1/12';
          return {
idea: 't7l6-multiply',
            q: 'A coin is flipped and a number cube is rolled.<br><b>What is P(' + side + ' and a ' + face + ')?</b>',
            ok: okTxt,
            wrong: [
              { t: '1/8', d: 'Multiply: 1/2 × 1/6. That is 1/12, not 1/8.' },
              { t: '1/6', d: 'That ignores the coin. Multiply both probabilities.' },
              { t: '1/2', d: 'That is only the coin. Include the cube as well.' }
            ],
            steps: ['P(' + side + ') = 1/2', 'P(' + face + ') = 1/6', '1/2 × 1/6 = 1/12']
          };
        }
        if (kind === 2) {
          return {
idea: 't7l6-multiply',
            q: 'Two coins are flipped.<br><b>What is P(two heads)?</b>',
            ok: '1/4',
            wrong: [
              { t: '1/2', d: 'That is one coin. Two heads needs both: 1/2 × 1/2.' },
              { t: '1/3', d: 'The outcomes are HH, HT, TH, TT — four, not three.' },
              { t: '1/8', d: '1/8 would need three coins. Two coins give four outcomes, and only HH works.' }
            ],
            steps: ['Sample space: HH, HT, TH, TT', 'Favourable: HH → 1 outcome', 'P = 1/4'],
            fig: fig({ k: 'table', a: { head: ['Coin 2 →', 'H', 'T'], rows: [['H', 'HH', 'HT'], ['T', 'TH', 'TT']] } })
          };
        }
        var p1 = pick([[1, 2], [1, 4], [1, 3]]), p2 = pick([[1, 2], [1, 5], [1, 6]]);
        var ok3 = frac(p1[0] * p2[0], p1[1] * p2[1]);
        var cand = [
          { t: frac(p1[0] * p2[0], p1[1] + p2[1]), d: 'The denominators multiply too: ' + p1[1] + ' × ' + p2[1] + ' = ' + (p1[1] * p2[1]) + '.' },
          { t: frac(p1[0] + p2[0], p1[1] + p2[1]), d: 'Do not add the fractions. For AND you multiply them.' },
          { t: frac(p1[0] + p2[0], p1[1] * p2[1]), d: 'Adding the numerators is for OR. For AND, multiply the numerators.' },
          { t: frac(p1[0], p1[1] * p2[1]), d: 'Multiply both numerators and both denominators: ' + p1[0] + '/' + p1[1] + ' × ' + p2[0] + '/' + p2[1] + '.' },
          { t: frac(p1[0] * p2[0], p1[1] * p2[1] + 1), d: 'Multiply the denominators exactly: ' + p1[1] + ' × ' + p2[1] + ' = ' + (p1[1] * p2[1]) + '.' },
          { t: frac(p1[0] * p2[0] + 1, p1[1] * p2[1]), d: 'Multiply the numerators exactly: ' + p1[0] + ' × ' + p2[0] + ' = ' + (p1[0] * p2[0]) + '.' }
        ];
        var used = {}; used[ok3] = 1;
        var wrongs = [];
        cand.forEach(function (c) { if (!used[c.t] && wrongs.length < 3) { used[c.t] = 1; wrongs.push(c); } });
        /* لو الاختيارات اتكررت: نكمّل باختيار مختلف بدل ما السؤال يبقى بثلاثة */
        var extra = 1;
        while (wrongs.length < 3 && extra < 10) {
          var t2 = frac(p1[0] * p2[0] + extra, p1[1] * p2[1]);
          if (!used[t2]) { used[t2] = 1; wrongs.push({ t: t2, d: 'Multiply both numerators and both denominators: ' + p1[0] + '/' + p1[1] + ' × ' + p2[0] + '/' + p2[1] + '.' }); }
          extra++;
        }
        return {
idea: 't7l6-multiply',
          q: 'Two independent events: P(A) = ' + frac(p1[0], p1[1]) + ' and P(B) = ' + frac(p2[0], p2[1]) + '.<br><b>What is P(A and B)?</b>',
          ok: ok3,
          wrong: wrongs,
          steps: ['Independent → multiply', frac(p1[0], p1[1]) + ' × ' + frac(p2[0], p2[1]), '= ' + ok3]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var sum = pick([5, 6, 7, 8]);
          var counts = { 5: 4, 6: 5, 7: 6, 8: 5 };
          var c = counts[sum], okTxt = frac(c, 36);
          return {
            q: 'Two number cubes are rolled. The table shows every sum.<br><b>What is P(a sum of ' + sum + ')?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: frac(c + 1, 36), d: 'Count the cells showing ' + sum + ': there are ' + c + '.' },
              { t: frac(c, 12), d: 'Two cubes give 6 × 6 = 36 outcomes, so the denominator is 36.' },
              { t: frac(1, 6), d: 'Only one sum out of the 11 possible sums is not how probability works here — count outcomes out of 36.' }
            ], function () { return { t: frac(c - 1, 36), d: 'Count the cells with ' + sum + ' and divide by 36.' }; }),
            steps: ['Total outcomes: 6 × 6 = 36', 'Cells showing ' + sum + ': ' + c, 'P = ' + c + '/36' + (okTxt !== c + '/36' ? ' = ' + okTxt : '')],
            fig: fig({ k: 'table', a: { head: ['+', '1', '2', '3', '4', '5', '6'], rows: (function () { var rows = [], i, j; for (i = 1; i <= 6; i++) { var row = [String(i)]; for (j = 1; j <= 6; j++) row.push(String(i + j)); rows.push(row); } return rows; })() } })
          };
        }
        if (kind === 2) {
          var okTxt2 = '1/8';
          return {
            q: 'A coin is flipped three times.<br><b>What is P(three heads)?</b>',
            ok: okTxt2,
            wrong: [
              { t: '1/6', d: 'Three flips give 2 × 2 × 2 = 8 outcomes, not 6.' },
              { t: '1/3', d: 'Multiply: 1/2 × 1/2 × 1/2.' },
              { t: '3/8', d: '3/8 counts three heads in three flips as three ways. Only HHH is favourable.' }
            ],
            steps: ['Each flip: P(H) = 1/2', '1/2 × 1/2 × 1/2', '= 1/8']
          };
        }
        var g = pick([2, 3]), n = pick([5, 6]);
        var ok3 = frac(g * g, n * n);
        return {
          q: 'Bag: ' + g + ' gold, ' + (n - g) + ' silver. Draw, replace, draw again.<br><b>What is P(gold then gold)?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: frac(g, n * n), d: 'Multiply both probabilities: (' + g + '/' + n + ') × (' + g + '/' + n + ').' },
            { t: frac(2 * g, n), d: 'That adds the probabilities. For AND, multiply.' },
            { t: frac(g * g, n), d: 'The denominators multiply too: ' + n + ' × ' + n + '.' }
          ], function () { return { t: frac(g, n), d: 'Multiply the two draws: (' + g + '/' + n + ') × (' + g + '/' + n + ') = ' + ok3 + '.' }; }),
          steps: ['With replacement, the two draws are independent', 'P(gold) = ' + g + '/' + n + ' each time', '(' + g + '/' + n + ') × (' + g + '/' + n + ') = ' + ok3]
        };
      }
    }
  });

  /* ─────────── 7-7 Simulate Compound Events ─────────── */
  T7.lessons.push({
    id: 't7l7', code: '7-7', video: 'RvcppzOCswE', title: 'Simulate Compound Events',
    sub: 'Designing simulations · random digits · estimating probability',
    calc: false,
    hintA: '🧭 A simulation uses something easy to repeat (coins, digits, a cube) to model a real situation.',
    hintB: '👣 Match the model to the real probabilities: a 50% event → coin; a 1 in 6 event → cube; 30% → 3 of the 10 digits.',
    hintC: '🗺️ Run many trials, then count the successes and divide by the number of trials.',
    guide: {
      key: 'A simulation models a real situation with something easy to repeat. Use a model with the same probabilities, run many trials, then take successes ÷ trials.',
      rules: [
        { h: 'COIN', b: 'models two equally likely outcomes' },
        { h: 'NUMBER CUBE', b: 'models six equally likely outcomes' },
        { h: 'RANDOM DIGITS 0-9', b: '10 digits · 3 digits model 30%' },
        { h: 'MANY TRIALS', b: 'the estimate gets closer to the real probability' },
        { h: 'ESTIMATE', b: 'successes ÷ trials' }
      ],
      steps: [
        'Read the real situation and write down the probability you need to model, as a fraction or a percent.',
        'Choose something easy to repeat that has the same probability: a coin for a half, a cube for one in six, the digits 0 to 9 for tenths.',
        'Decide exactly what counts as a success in your model, and write the rule down so the counting is not guesswork.',
        'Run many trials, and keep them all, because a handful of trials gives a wild estimate.',
        'Count the successes and divide by the number of trials.',
        'That fraction is your estimate of the real probability.',
        'Say that it is an estimate, and explain that more trials would bring it closer to the real value.',
      ],
      ex: [
        { t: 'Model a free throw with 60% success.', s: [
          'The probability to model is 60%, which is 6 out of 10.',
          'The digits 0 to 9 give ten equally likely results, which fits tenths perfectly.',
          'Decide the success rule: the digits 0, 1, 2, 3, 4 and 5 count as a score, which is 6 of the 10 digits.',
          'Each trial is one random digit, and the digits 6 to 9 count as a miss.',
          'Run many trials, then divide the successes by the trials to estimate the free throw rate.',
        ] },
        { t: '12 successes in 40 trials.', s: [
          'Count the successes: 12.',
          'Count the trials: 40.',
          'Divide: 12 ÷ 40 = 0.3.',
          'Answer: the estimated probability is 0.3, which is 30%.',
          'Say it as an estimate, because a simulation gives a value close to the real probability, not the exact one.',
        ] },
      ],
      try: ['Model a 1-in-6 event.', 'Estimate the probability from 15 successes in 50 trials.'],
      tryAns: ['Roll a number cube — one face counts as success (1 of 6)', '0.3']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var okTxt = 'Flip a coin once for every single marble in the bag';
          return {
            q: 'A player makes about half her free throws.<br><b>Best simulation for the next shot?</b>',
            ok: okTxt,
            wrong: [
              { t: 'Roll a number cube and call 6 a success', d: 'A cube gives 1 in 6, about 17%, not 50%.' },
              { t: 'Draw a card from a deck', d: 'A deck has 52 cards with many different probabilities; a coin matches 50% exactly.' },
              { t: 'Spin a spinner with 5 equal sections', d: 'Five equal sections give 20% each, not 50%.' }
            ],
            steps: ['About half → probability 0.5', 'A coin has two equally likely outcomes', 'Flip a coin: heads = makes the shot'],
            fig: fig({ k: 'probScale', a: { marks: [{ v: 0.5, label: '0.5' }] } })
          };
        }
        if (kind === 2) {
          var pct = pick([30, 40, 60, 70]), digits = pct / 10;
          var okTxt2 = 'Digits ' + (function () { var a = [], i; for (i = 0; i < digits; i++) a.push(i); return a.join(', '); })();
          return {
            q: 'Random digits 0-9. The event has probability <b>' + pct + '%</b>.<br><b>Which digits count as a success?</b>',
            ok: okTxt2,
            wrong: fill3(okTxt2, [
              { t: 'Digits ' + (function () { var a = [], i; for (i = 1; i <= digits; i++) a.push(i); return a.join(', '); })(),
                d: 'Starting at 1 instead of 0 leaves out one digit: ' + pct + '% is ' + digits + ' of the ten digits 0 to 9.' },
              { t: 'Digit 0 only', d: 'One digit is 10%.' },
              { t: 'All ten digits', d: 'That would be 100% — the event would always happen.' }
            ], function () { return { t: 'Digits 0 to ' + (digits - 2), d: pct + '% is ' + digits + ' of the 10 digits.' }; }),
            steps: [pct + '% = ' + digits + '/10', 'Use ' + digits + ' of the ten digits', 'Digits 0 to ' + (digits - 1) + ' count as a success']
          };
        }
        var trials = pick([20, 25, 40, 50]), hit = ri(5, Math.round(trials * 0.7));
        var p = n1(hit / trials);
        return {
          q: 'A simulation runs ' + trials + ' trials and records ' + hit + ' successes.<br><b>What probability does the simulation estimate?</b>',
          ok: s(p),
          wrong: fill3(s(p), [
            { t: s(hit), d: 'That is the number of successes. Divide by the trials.' },
            { t: s(n1((trials - hit) / trials)), d: 'That estimates the FAILURES.' },
            { t: s(n1(hit / 10)), d: 'Divide by the number of trials (' + trials + '), not by 10.' }
          ], function () { return { t: s(n1(p + 0.1)), d: 'successes ÷ trials = ' + hit + ' ÷ ' + trials + '.' }; }),
          steps: ['Successes: ' + hit, 'Trials: ' + trials, 'Estimate = ' + hit + '/' + trials + ' ' + apx(hit / trials, p)]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var okTxt = 'Roll a cube, one face is a success';
          return {
            q: 'Bag: 1 gold, 5 silver. Draw and replace, 30 times.<br><b>Which simulation fits one draw?</b>',
            ok: okTxt,
            wrong: [
              { t: 'Flip a coin once for every single marble in the bag', d: 'A coin gives 50%. Gold is 1 of 6, about 17%.' },
              { t: 'Use random digits and call 0 a success', d: 'One digit out of ten is 10%, not 1 out of 6.' },
              { t: 'Spin a spinner with 4 equal sections', d: 'Four sections give 25% each, not 1/6.' }
            ],
            steps: ['P(gold) = 1/6', 'A cube has six equally likely outcomes', 'Roll a cube: one face = gold'],
            fig: fig({ k: 'probScale', a: { ticks: [0, 1 / 6, 0.5, 1], marks: [{ v: 1 / 6, label: '1/6' }] } })
          };
        }
        if (kind === 2) {
          var okTxt2 = 'About 1/6 — six equally likely faces';
          return {
            q: 'A student simulates a 1-in-6 event by rolling a cube 60 times and gets 8 successes.<br><b>What should she conclude?</b>',
            ok: okTxt2,
            wrong: [
              { t: 'The probability is 8/60, so the model is wrong', d: '8/60 ≈ 0.13 is close to 1/6 ≈ 0.17 for 60 trials. That is normal variation.' },
              { t: 'The probability is 0.5', d: 'A cube has six faces, not two.' },
              { t: 'She should stop after 8 successes', d: 'Stopping early biases the result. Run all the planned trials.' }
            ],
            steps: ['8/60 ≈ 0.13', 'Theoretical value: 1/6 ≈ 0.17', 'With 60 trials a small gap is normal — the model is fine']
          };
        }
        var t2 = pick([100, 200]), dg = pick([[3, 30], [4, 40], [5, 50]]);
        var expect = Math.round(dg[1] / 100 * t2);
        return {
          q: 'Random digits 0-9, 0-' + (dg[0] - 1) + ' count as successes, <b>' + t2 + '</b> trials.<br><b>About how many successes?</b>',
          ok: s(expect),
          wrong: fill3(s(expect), [
            { t: s(t2), d: 'That expects every trial to succeed.' },
            { t: s(dg[0]), d: 'That is the number of winning digits, not the expected successes.' },
            { t: s(Math.round((100 - dg[1]) / 100 * t2)), d: 'That predicts the failures.' }
          ], function () { return { t: s(expect + 20), d: dg[1] + '% of ' + t2 + ' = ' + expect + '.' }; }),
          steps: [dg[0] + ' of 10 digits = ' + dg[1] + '%', dg[1] + '% × ' + t2 + ' trials', '= ' + expect + ' successes']
        };
      }
    }
  });

  /* ══════════════════════════════════════════════════════════
     Extra idea generators (distinct ideas per lesson)
     ══════════════════════════════════════════════════════════ */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }

  /* 7-1 likelihood */
  function t7l1A(hard) {
    /* name the likelihood of an event; the word follows from its probability */
    var easyList = [
      ['rolling a 6 on a number cube', 'Unlikely'],
      ['rolling a number greater than 4 on a number cube', 'Unlikely'],
      ['picking a heart from a standard deck of cards', 'Unlikely'],
      ['a coin landing on heads', 'Equally likely as not'],
      ['picking a red card from a standard deck of cards', 'Equally likely as not'],
      ['rolling an even number on a number cube', 'Equally likely as not'],
      ['rolling a number greater than 1 on a number cube', 'Likely'],
      ['picking a card that is not a heart from a standard deck', 'Likely'],
      ['rolling a number less than 7 on a number cube', 'Certain'],
      ['rolling a 7 on a number cube', 'Impossible']
    ];
    var medList = [
      ['picking a vowel from the word MATHEMATICS', 'Unlikely'],
      ['picking the letter T from the word MATHEMATICS', 'Unlikely'],
      ['picking a diamond from a standard deck of cards', 'Unlikely'],
      ['rolling a number less than 5 on a number cube', 'Likely'],
      ['picking a card that is not a spade from a standard deck', 'Likely'],
      ['picking a blue marble from a bag that holds only red marbles', 'Impossible'],
      ['rolling a number greater than 6 on a number cube', 'Impossible'],
      ['picking a marble from a bag that holds only marbles', 'Certain'],
      ['rolling a number that is either even or odd on a number cube', 'Certain']
    ];
    var row = pick(hard ? medList : easyList), ev = row[0], ok = row[1];
    return {
      idea: 't7l1-likelyword',
      q: 'Describe the likelihood of <b>' + ev + '</b>.',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Certain', d: 'Certain means it must happen every time, so the probability is 1. Here other results are possible.' },
        { t: 'Impossible', d: 'Impossible means it can never happen, so the probability is 0. This result can happen.' },
        { t: 'Equally likely as not', d: 'Equally likely as not means a probability of exactly 1/2. This event does not sit at 1/2.' },
        { t: 'Likely', d: 'Likely means the probability is more than 1/2. Count how many results fit.' },
        { t: 'Unlikely', d: 'Unlikely means the probability is less than 1/2. Count how many results fit.' }
      ], function () { return { t: 'Likely', d: 'Count the results that fit and compare with all the results.' }; }),
      steps: ['Compare how many results fit with how many results there are',
              'Below 1/2 is unlikely, exactly 1/2 is an even chance, above 1/2 is likely',
              'Answer: ' + ok]
    };
  }
  function t7l1B(hard) {
    var easyList = [
      ['rolling a 7 on a number cube', '0'],
      ['rolling a number less than 7 on a number cube', '1'],
      ['picking a green ball from a bag that holds only red balls', '0'],
      ['picking a red ball from a bag that holds only red balls', '1'],
      ['spinning an 8 on a spinner numbered 1 to 6', '0'],
      ['spinning a number from 1 to 6 on a spinner numbered 1 to 6', '1'],
      ['rolling a number less than 1 on a number cube', '0'],
      ['picking a letter from the word CAT that is not in the alphabet', '0']
    ];
    var medList = [
      ['picking a marble that is red or blue from a bag of 5 red and 5 blue marbles', '1'],
      ['rolling a number greater than 6 on a number cube', '0'],
      ['picking a day of the week that starts with the letter Q', '0'],
      ['picking a day of the week from Monday to Sunday', '1'],
      ['picking a card that is neither red nor black from a standard deck', '0'],
      ['picking a card that is red or black from a standard deck', '1']
    ];
    var row = pick(hard ? medList : easyList), ev = row[0], ok = row[1];
    return {
      idea: 't7l1-zeroone',
      q: 'What is the probability of <b>' + ev + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1/6', d: 'A probability of 1/6 means exactly one of six equally likely results fits. Count how many fit here.' },
        { t: '6', d: 'Probability is never greater than 1.' },
        { t: '1/2', d: '1/2 is the chance when exactly half the results fit.' }
      ], function () { return { t: ok === '0' ? '1/7' : '7/6', d: 'Compare the results that fit with all the results.' }; }),
      steps: [ok === '0' ? 'No result fits this event' : 'Every possible result fits this event',
              'A probability of 0 means impossible, and 1 means certain',
              'Answer: ' + ok]
    };
  }
  function t7l1C(hard) {
    var pairs = [
      ['rolling an even number on a number cube', 'rolling a 2 on a number cube', 'A'],
      ['picking a consonant from the word MATH', 'picking the letter M from the word MATH', 'A'],
      ['rolling a number greater than 4 on a number cube', 'rolling a 6 on a number cube', 'A'],
      ['picking a red card from a deck', 'picking the ace of spades from a deck', 'A'],
      ['picking a face card from a deck', 'picking a king from a deck', 'A'],
      ['rolling an odd number on a number cube', 'rolling a number greater than 4 on a number cube', 'A'],
      ['picking a vowel from the word MATHEMATICS', 'picking the letter T from the word MATHEMATICS', 'A'],
      ['picking a heart from a deck', 'picking a spade from a deck', 'They are equally likely'],
      ['rolling a number less than 3 on a number cube', 'rolling a number greater than 4 on a number cube', 'They are equally likely'],
      ['picking a queen from a deck', 'picking a club from a deck', 'B']
    ];
    var row = pick(pairs), evA = row[0], evB = row[1], ok = row[2];
    return {
      idea: 't7l1-compare',
      q: 'Which event is <b>more likely</b>?<br><b>A:</b> ' + evA + '<br><b>B:</b> ' + evB,
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A', d: 'Count how many results fit each event. The one with more of them is more likely.' },
        { t: 'B', d: 'Count how many results fit each event. The one with more of them is more likely.' },
        { t: 'They are equally likely', d: 'The two events do not fit the same number of results.' }
      ], function () { return { t: 'Neither, both are impossible', d: 'Both events can happen, so compare how many results fit each one.' }; }),
      steps: ['Count the results that fit event A', 'Count the results that fit event B',
              'The event with more results that fit is more likely', 'Answer: ' + ok]
    };
  }

  /* 7-2 theoretical probability */
  function t7l2A(hard) {
    var f = pick([[1, 6], [2, 6], [3, 6], [4, 6], [5, 6]]);
    var ok = frac(f[0], f[1]);
    return {
      idea: 't7l2-simple',
      q: 'A number cube is rolled once. What is the probability of rolling a number <b>greater than ' + (6 - f[0]) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(f[0], 6 - f[0]), d: 'Divide the results that fit by ALL results, not by the results that do not fit.' },
        { t: String(f[0]), d: 'A probability is a fraction of the whole, not a count.' },
        { t: frac(6 - f[0], 6), d: 'That is the probability of the opposite event (the complement).' }
      ], function () { return { t: frac(f[0] + 1, 6), d: 'Count the numbers greater than ' + (6 - f[0]) + ' again.' }; }),
      steps: ['Results that fit: ' + f[0] + ' of them', 'All equally likely results: 6', 'Probability = ' + f[0] + '/6 = ' + ok]
    };
  }
  function t7l2B(hard) {
    var d0 = ri(4, 10), p = [ri(1, d0 - 1), d0];
    var comp = frac(p[1] - p[0], p[1]);
    return {
      idea: 't7l2-complement',
      q: 'The probability that it rains tomorrow is <b>' + frac(p[0], p[1]) + '</b>. What is the probability that it does <b>not</b> rain?',
      ok: comp,
      wrong: fill3(comp, [
        { t: frac(p[0], p[1]), d: 'That is the probability that it DOES rain. You want the other outcome.' },
        { t: '1', d: 'The two outcomes together make 1, so neither one alone can be 1 unless the other is 0.' },
        { t: '0', d: 'Not raining is possible, so its probability is not 0.' }
      ], function () { return { t: frac(p[1], p[0]), d: 'Use 1 minus the given probability, then simplify.' }; }),
      steps: ['The two outcomes must add to 1', '1 − ' + frac(p[0], p[1]) + ' = ' + comp]
    };
  }
  function t7l2C(hard) {
    var s = pick([['A spinner has 5 equal sections numbered 1 to 5. It lands on 1', 1, 5],
      ['A bag has 4 red and 6 blue marbles. You pick red', 4, 10],
      ['A letter is picked from the word LEVEL. It is an L', 2, 5],
      ['A bag has 3 green and 5 yellow counters. You pick green', 3, 8],
      ['A spinner has 8 equal sections numbered 1 to 8. It lands on an even number', 4, 8],
      ['A letter is picked from the word BANANA. It is an A', 3, 6],
      ['A bag has 2 red, 3 blue and 5 white marbles. You pick white', 5, 10],
      ['A spinner has 6 equal sections: 2 red, 3 blue and 1 green. It lands on blue', 3, 6],
      ['A letter is picked from the word SUCCESS. It is an S', 3, 7],
      ['A bag has 7 red and 3 blue marbles. You pick blue', 3, 10]]);
    var ok = frac(s[1], s[2]);
    return {
      idea: 't7l2-context',
      q: s[0].replace('. ', '.<br>') + '. What is the theoretical probability?',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(s[2] - s[1], s[2]), d: 'That is the probability of the other outcome, not this one.' },
        { t: frac(s[1], s[2] - s[1]), d: 'Divide by the TOTAL number of equally likely outcomes.' },
        { t: String(s[1]), d: 'A probability is a fraction of the whole, not a count of outcomes.' }
      ], function () { return { t: frac(1, s[2]), d: 'Count how many outcomes fit, then divide by all outcomes: ' + s[1] + '/' + s[2] + '.' }; }),
      steps: ['Favourable outcomes: ' + s[1], 'All equally likely outcomes: ' + s[2], 'Probability = ' + s[1] + '/' + s[2] + ' = ' + ok]
    };
  }

  /* 7-3 experimental probability */
  function t7l3A(hard) {
    var tr = pick([50, 80, 100]), hit = pick([12, 20, 35]);
    var ok = frac(hit, tr);
    return {
      idea: 't7l3-count',
      q: 'A player took <b>' + tr + ' shots</b> and scored <b>' + hit + '</b> times.<br><b>What is the experimental probability of scoring?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(tr - hit, tr), d: 'That is the experimental probability of MISSING.' },
        { t: frac(hit, tr - hit), d: 'Divide by all the trials, not only the misses.' },
        { t: String(hit), d: 'A probability is a fraction of the trials, not a count.' }
      ], function () { return { t: frac(tr, hit), d: 'It is successes ÷ all trials, so the fraction is less than 1.' }; }),
      steps: ['Successes: ' + hit, 'Trials: ' + tr, 'Experimental probability = ' + hit + '/' + tr + ' = ' + ok]
    };
  }
  function t7l3B(hard) {
    var tr = pick([60, 90, 120]), hit = pick([15, 30, 45]);
    var expect = Math.round(hit / tr * 200);
    return {
      idea: 't7l3-predict',
      q: 'In <b>' + tr + ' trials</b> an event happened <b>' + hit + '</b> times. At that rate, about how many times will it happen in <b>200 trials</b>?',
      ok: String(expect),
      wrong: fill3(String(expect), [
        { t: String(hit), d: 'That is the count in the smaller number of trials. Scale it up to 200.' },
        { t: String(200 - expect), d: 'That is the number of times it does NOT happen.' },
        { t: String(Math.round(tr / hit * 200)), d: 'Multiply by the probability, do not divide by it.' }
      ], function () { return { t: String(expect + tr), d: 'Multiply 200 by the experimental probability ' + frac(hit, tr) + '.' }; }),
      steps: ['Experimental probability = ' + hit + '/' + tr + ' = ' + frac(hit, tr), 'Multiply by 200 trials', 'About ' + expect + ' times']
    };
  }
  function t7l3C(hard) {
    var n1 = pick([10, 15, 20, 25, 30]), h1 = ri(2, 6);
    var n2 = pick([300, 400, 600, 900]);
    var ok = 'It gets closer to the theoretical probability';
    return {
      idea: 't7l3-moreTrials',
      q: 'You roll a number cube <b>' + n1 + ' times</b> and get a 6 <b>' + h1 + ' times</b>. Then you roll it <b>' + n2 + ' times</b>.<br><b>What happens to the experimental probability of rolling a 6 as the number of trials increases?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'It stays exactly the same, however many times you roll', d: 'With more trials the result settles near the theoretical value, so it changes and then settles.' },
        { t: 'It always goes up, and never comes down again', d: 'It can move either way. It settles near the theoretical probability.' },
        { t: 'It becomes 0 once you have rolled enough times', d: 'A 6 keeps appearing, so its experimental probability does not fall to 0.' }
      ], function () { return { t: 'It moves further from the theoretical probability', d: 'More trials pull the experimental probability TOWARDS the theoretical one.' }; }),
      steps: ['Theoretical probability of a 6 is 1/6', n1 + ' rolls gave ' + h1 + ' sixes, which can be far from 1/6', 'With ' + n2 + ' rolls the experimental probability settles near 1/6']
    };
  }

  /* 7-4 probability models */
  function t7l4A(hard) {
    var n = pick([20, 30, 40]), k = pick([3, 4, 5]);
    var expect = Math.round(n * k / 10);
    return {
      idea: 't7l4-expected',
      q: 'A probability model says the chance of a win is <b>' + frac(k, 10) + '</b>. You play <b>' + n + ' times</b>.<br><b>About how many wins should you expect?</b>',
      ok: String(expect),
      wrong: fill3(String(expect), [
        { t: String(n - expect), d: 'That is the expected number of losses.' },
        { t: String(k), d: 'That is the numerator of the probability, not a count of wins.' },
        { t: String(n), d: 'Not every play wins, so it is not all ' + n + '.' }
      ], function () { return { t: String(expect + n), d: 'Multiply the number of plays by the probability of a win.' }; }),
      steps: ['Expected wins = probability × number of plays', frac(k, 10) + ' × ' + n + ' = ' + expect]
    };
  }
  function t7l4B(hard) {
    var k = pick([3, 4, 5, 6, 7]);
    var tr = pick([100, 150, 200, 300]);
    var pred = Math.round(tr * k / 10);
    var got = Math.round(pred * pick([0.25, 0.3, 0.4]));
    var ok = 'Not a good fit — the results are far from the prediction';
    return {
      idea: 't7l4-fit',
      q: 'A model says a spinner lands on blue with probability <b>' + frac(k, 10) + '</b>. In <b>' + tr + ' spins</b> blue came up <b>' + got + '</b> times.<br><b>What does this tell you about the model?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The model is a good fit, because both are possible', d: 'The model predicts about ' + pred + ' blues. Getting ' + got + ' is far from that.' },
        { t: 'The spinner must be a fair one, with equal parts', d: 'A spinner matching the model would give about ' + pred + ' blues in ' + tr + ' spins.' },
        { t: 'You need many more spins before the model can be checked at all', d: tr + ' spins is already many trials, and the gap is large.' }
      ], function () { return { t: 'The model is wrong because ' + got + ' is not exactly ' + pred, d: 'Compare ' + got + ' with the predicted ' + pred + ' out of ' + tr + '.' }; }),
      steps: ['Predicted blues = ' + frac(k, 10) + ' × ' + tr + ' = ' + pred, 'Observed blues = ' + got, got + ' is far from ' + pred + ', so the model does not fit']
    };
  }
  function t7l4C(hard) {
    var sets = [
      { p: [0.4, 0.4, 0.3] }, { p: [0.5, 0.2, 0.3] }, { p: [0.2, 0.2, 0.2] },
      { p: [0.25, 0.25, 0.5] }, { p: [0.6, 0.3, 0.2] }, { p: [0.1, 0.4, 0.5] },
      { p: [0.7, 0.2, 0.2] }, { p: [0.3, 0.3, 0.4] }, { p: [0.45, 0.45, 0.2] },
      { p: [0.35, 0.35, 0.35] }
    ];
    var row = pick(sets);
    var tot = Math.round((row.p[0] + row.p[1] + row.p[2]) * 100) / 100;
    var valid = tot === 1;
    var ok = valid ? 'Valid — the three probabilities add to exactly 1'
                   : 'Not a valid model, because the probabilities add to ' + tot + ', not 1';
    var wrong = valid ? [
      { t: 'Not a valid model, because the probabilities do not add to 1', d: 'Add them: ' + row.p[0] + ' + ' + row.p[1] + ' + ' + row.p[2] + ' = 1 exactly.' },
      { t: 'Valid, but only because there are three outcomes', d: 'The number of outcomes is not the test. The total of the probabilities is, and here it is 1.' },
      { t: 'Not valid, because one probability is larger than the others', d: 'Unequal probabilities are allowed. The total is what must be 1.' }
    ] : [
      { t: 'Valid, because every probability is between 0 and 1', d: 'Each one is fine, but the total must also be exactly 1. Here it is ' + tot + '.' },
      { t: 'Valid, because there are three outcomes', d: 'Three outcomes is not the test. The total of the probabilities is, and it is ' + tot + '.' },
      { t: 'Not valid, because two outcomes have the same probability', d: 'Equal probabilities are allowed. The problem is the total, ' + tot + '.' }
    ];
    return {
      idea: 't7l4-valid',
      q: 'A model for a spinner gives P(red) = <b>' + row.p[0] + '</b>, P(blue) = <b>' + row.p[1] + '</b>, P(green) = <b>' + row.p[2] + '</b>.<br><b>Is this a valid probability model?</b>',
      ok: ok,
      wrong: fill3(ok, wrong, function () { return { t: valid ? 'Not valid, because the probabilities are not equal' : 'Valid, because the probabilities are all below 1', d: 'Add the probabilities: they must total exactly 1. Here they total ' + tot + '.' }; }),
      steps: [row.p[0] + ' + ' + row.p[1] + ' + ' + row.p[2] + ' = ' + tot, 'A valid model must total exactly 1', valid ? 'It does, so the model is valid' : 'It does not, so the model is not valid']
    };
  }

  /* 7-5 outcomes of compound events */
  function t7l5A(hard) {
    var a = pick([4, 5, 6]), b = pick([2, 3, 4]);
    return {
      idea: 't7l5-count',
      q: 'You spin a spinner with <b>' + a + ' equal sections</b> and roll a number cube.<br><b>How many outcomes are in the sample space?</b>',
      ok: String(a * 6),
      wrong: fill3(String(a * 6), [
        { t: String(a + 6), d: 'Count pairs, so MULTIPLY the number of choices instead of adding them.' },
        { t: String(a), d: 'That counts only the spinner results, not the pairs.' },
        { t: '6', d: 'That counts only the cube results, not the pairs.' }
      ], function () { return { t: String(a * b), d: 'A number cube has 6 results, so multiply the spinner sections by 6.' }; }),
      steps: ['Spinner results: ' + a, 'Cube results: 6', 'Total outcomes = ' + a + ' × 6 = ' + (a * 6)]
    };
  }
  function t7l5B(hard) {
    /* write out a whole sample space: a different task from counting the combinations */
    var S = [
      { q: 'A coin is flipped and a number cube is rolled.', ok: 'H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6',
        w: [['H1, H2, H3, H4, H5, H6, T1, T2, T3, T4, T5, T6, T7', 'That leaves out the results 4, 5 and 6 on the cube.'],
            ['H, T, 1, 2, 3, 4, 5, 6, and every pair of them', 'These are the separate results, not the pairs. The sample space lists the PAIRS.'],
            ['H1, T6, and nothing else at all', 'That lists only two of the twelve pairs.']],
        steps: ['Each outcome is a pair: coin result then cube result', '2 coin results × 6 cube results = 12 pairs', 'List all 12 pairs'] },
      { q: 'Two coins are flipped.', ok: 'HH, HT, TH, TT',
        w: [['HH, TT', 'HT and TH are also possible, so the list needs all four.'],
            ['H, T', 'Those are the results of ONE coin. Two coins give pairs.'],
            ['HH, HT, TT', 'TH is missing: the second coin can land heads while the first is tails.']],
        steps: ['Each outcome is a pair of results', '2 × 2 = 4 pairs', 'List all 4 pairs'] },
      { q: 'A spinner with 3 equal sections numbered 1, 2, 3 is spun and a coin is flipped.', ok: '1H, 1T, 2H, 2T, 3H, 3T',
        w: [['1H, 2H, 3H', 'That leaves out the tails results.'],
            ['1, 2, 3, H, T', 'Those are the separate results, not the pairs.'],
            ['1H, 2T, 3H', 'Every section can land with either side of the coin, so there are 6 pairs.']],
        steps: ['Each outcome is a pair: section then coin side', '3 sections × 2 sides = 6 pairs', 'List all 6 pairs'] },
      { q: 'A spinner with 2 equal sections numbered 1 and 2 is spun twice.', ok: '11, 12, 21, 22',
        w: [['11, 12, 22, 23', '12 and 21 are also possible, so the list needs all four.'],
            ['1, 2, 11, 22', 'That is one spin. Two spins give pairs.'],
            ['11, 12, 21, 11', '21 is missing: the first spin can be 2 while the second is 1.']],
        steps: ['Each outcome is a pair of spins', '2 × 2 = 4 pairs', 'List all 4 pairs'] },
      { q: 'A number cube is rolled and a coin is flipped.', ok: '1H, 1T, 2H, 2T, 3H, 3T, 4H, 4T, 5H, 5T, 6H, 6T',
        w: [['1H, 2H, 3H, 4H, 5H, 6H', 'That leaves out every tails result.'],
            ['H, T, 1, 2, 3, 4, 5, 6, and every pair of them', 'Those are the separate results, not the pairs.'],
            ['1H, 6T', 'That lists only two of the twelve pairs.']],
        steps: ['Each outcome is a pair: cube result then coin side', '6 cube results × 2 sides = 12 pairs', 'List all 12 pairs'] },
      { q: 'A bag holds one red and one blue marble, and one is drawn and put back, then another is drawn.', ok: 'RR, RB, BR, BB',
        w: [['RR, BB', 'RB and BR are also possible, so the list needs all four.'],
            ['R, B', 'That is one draw. Two draws give pairs.'],
            ['RR, RB, BB', 'BR is missing: the first draw can be blue while the second is red.']],
        steps: ['Each outcome is a pair of colours', '2 × 2 = 4 pairs', 'List all 4 pairs'] }
    ];
    var row = pick(S);
    return {
      idea: 't7l5-list',
      q: row.q + '<br><b>Which list shows the full sample space?</b>',
      ok: row.ok,
      wrong: fill3(row.ok, row.w.map(function (w) { return { t: w[0], d: w[1] }; }),
        function () { return { t: 'There is no way to list it', d: 'Every pair of results is one outcome, and they can all be written down.' }; }),
      steps: row.steps.concat(['Answer: ' + row.ok])
    };
  }
  function t7l5C(hard) {
    var breads = ri(2, hard ? 6 : 4), fills = ri(3, hard ? 6 : 5);
    var ok = String(breads * fills);
    return {
      idea: 't7l5-count',
      q: 'A sandwich shop offers <b>' + breads + ' breads</b> and <b>' + fills + ' fillings</b>.<br><b>How many different sandwiches can you make, using one bread and one filling?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(breads + fills), d: 'Multiply the choices instead of adding them: ' + breads + ' × ' + fills + '.' },
        { t: String(fills), d: 'Each of the ' + fills + ' fillings can go with EITHER bread, so the count is larger.' },
        { t: String(breads), d: 'That counts only the breads.' }
      ], function () { return { t: String(breads * fills + breads), d: 'Count one bread with one filling: ' + breads + ' × ' + fills + '.' }; }),
      steps: ['Each bread can be paired with each of the 4 fillings', '2 × 4 = 8 sandwiches']
    };
  }

  /* 7-6 probabilities of compound events */
  function t7l6A(hard) {
    /* at least one: the complement way round, which is different thinking from multiplying */
    var S = [
      { q: 'A coin is flipped twice.', want: 'at least one head', miss: frac(1, 4), ok: frac(3, 4),
        steps: ['P(no heads on both flips) = 1/2 × 1/2 = 1/4', 'At least one head is the complement', '1 − 1/4 = 3/4'] },
      { q: 'A coin is flipped three times.', want: 'at least one head', miss: frac(1, 8), ok: frac(7, 8),
        steps: ['P(no heads at all) = 1/2 × 1/2 × 1/2 = 1/8', 'At least one head is the complement', '1 − 1/8 = 7/8'] },
      { q: 'A number cube is rolled twice.', want: 'at least one 6', miss: frac(25, 36), ok: frac(11, 36),
        steps: ['P(not a 6) on one roll = 5/6', 'P(no 6 in two rolls) = 5/6 × 5/6 = 25/36', 'At least one 6 = 1 − 25/36 = 11/36'] },
      { q: 'A number cube is rolled twice.', want: 'at least one even number', miss: frac(1, 4), ok: frac(3, 4),
        steps: ['P(odd) on one roll = 1/2', 'P(odd both times) = 1/2 × 1/2 = 1/4', 'At least one even = 1 − 1/4 = 3/4'] },
      { q: 'A spinner with 4 equal sections has one red section and is spun twice.', want: 'at least one red', miss: frac(9, 16), ok: frac(7, 16),
        steps: ['P(not red) on one spin = 3/4', 'P(no red in two spins) = 3/4 × 3/4 = 9/16', 'At least one red = 1 − 9/16 = 7/16'] },
      { q: 'A bag holds 2 gold and 3 silver marbles. One is drawn, put back, then another is drawn.', want: 'at least one gold', miss: frac(9, 25), ok: frac(16, 25),
        steps: ['P(silver) on one draw = 3/5', 'P(silver both times) = 3/5 × 3/5 = 9/25', 'At least one gold = 1 − 9/25 = 16/25'] }
    ];
    var row = pick(S);
    return {
      idea: 't7l6-atleast',
      q: row.q + '<br><b>What is the probability of ' + row.want + '?</b>',
      ok: row.ok,
      wrong: fill3(row.ok, [
        { t: row.miss, d: 'That is the chance of NONE at all. At least one is everything else.' },
        { t: '1/2', d: 'Half is only right when there are two equally likely single results. Work it out from the complement.' },
        { t: frac(1, 2) === row.ok ? '1/4' : '1/2', d: 'Use 1 minus the probability that it never happens.' }
      ], function () { return { t: row.miss, d: 'Find the chance of none, then subtract from 1.' }; }),
      steps: row.steps.concat(['Answer: ' + row.ok])
    };
  }
  function t7l6B(hard) {
    var a = pick([[1, 2], [1, 3], [2, 3]]), b = pick([[1, 4], [1, 6], [3, 4]]);
    var ok = frac(a[0] * b[0], a[1] * b[1]);
    return {
      idea: 't7l6-multiply',
      q: 'P(A) = <b>' + frac(a[0], a[1]) + '</b> and P(B) = <b>' + frac(b[0], b[1]) + '</b>. A and B are independent.<br><b>What is P(A and B)?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), d: 'That is P(A or B) for mutually exclusive events. For independent events you multiply.' },
        { t: frac(a[0], a[1]) + ' + ' + frac(b[0], b[1]), d: 'That is adding. Independent events multiply.' },
        { t: frac(a[0] + b[0], a[1] + b[1]), d: 'Adding numerators and denominators is not a rule for probability.' }
      ], function () { return { t: frac(b[0], b[1]), d: 'Multiply the two probabilities together.' }; }),
      steps: ['Independent events: P(A and B) = P(A) × P(B)', frac(a[0], a[1]) + ' × ' + frac(b[0], b[1]) + ' = ' + ok]
    };
  }
  function t7l6C(hard) {
    /* without replacement: the second probability changes */
    var S = [[2, 3], [3, 2], [1, 4], [4, 1], [2, 5], [5, 2], [3, 4], [4, 3]];
    var pr = pick(S), gold = pr[0], silver = pr[1], tot = gold + silver;
    var ok = frac(gold * (gold - 1), tot * (tot - 1));
    return {
      idea: 't7l6-replace',
      q: 'A bag holds <b>' + gold + ' gold</b> and <b>' + silver + ' silver</b> marbles. One is drawn and <b>not put back</b>, then another is drawn.<br><b>What is P(gold then gold)?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(gold * gold, tot * tot), d: 'That is the WITH-replacement answer. Without replacement the bag holds one fewer marble and one fewer gold on the second draw.' },
        { t: frac(gold, tot), d: 'That is the chance of gold on the first draw only.' },
        { t: frac(gold - 1, tot - 1), d: 'That is only the second draw. Multiply it by the first.' }
      ], function () { return { t: frac(gold, tot) + ' × ' + frac(gold, tot), d: 'The second draw has one fewer gold and one fewer marble in all.' }; }),
      steps: ['First draw: ' + gold + ' of ' + tot + ' gold, so ' + frac(gold, tot),
              'Second draw: ' + (gold - 1) + ' of ' + (tot - 1) + ' gold, so ' + frac(gold - 1, tot - 1),
              'Multiply: ' + frac(gold, tot) + ' × ' + frac(gold - 1, tot - 1) + ' = ' + ok]
    };
  }

  /* 7-7 simulate compound events */
  function t7l6D(hard) {
    /* counting how many outcomes fit is different thinking from multiplying two probabilities */
    var S = [
      { q: 'A coin is flipped three times.', want: 'exactly two heads', num: 3, den: 8, steps: ['The 8 outcomes are HHH, HHT, HTH, THH, HTT, THT, TTH, TTT', 'Exactly two heads: HHT, HTH, THH, which is 3 outcomes', 'P = 3/8'] },
      { q: 'A coin is flipped twice.', want: 'exactly one head', num: 2, den: 4, steps: ['The 4 outcomes are HH, HT, TH, TT', 'Exactly one head: HT and TH, which is 2 outcomes', 'P = 2/4 = 1/2'] },
      { q: 'A coin is flipped four times.', want: 'exactly one head', num: 4, den: 16, steps: ['There are 2 × 2 × 2 × 2 = 16 outcomes', 'Exactly one head: the head can be in any of the 4 flips, so 4 outcomes', 'P = 4/16 = 1/4'] },
      { q: 'A coin is flipped three times.', want: 'exactly one head', num: 3, den: 8, steps: ['The 8 outcomes are HHH, HHT, HTH, THH, HTT, THT, TTH, TTT', 'Exactly one head: HTT, THT, TTH, which is 3 outcomes', 'P = 3/8'] },
      { q: 'A number cube is rolled twice.', want: 'exactly one 6', num: 10, den: 36, steps: ['There are 6 × 6 = 36 outcomes', 'A 6 on the first roll only: 5 outcomes; a 6 on the second only: 5 outcomes', 'So 10 outcomes fit', 'P = 10/36 = 5/18'] },
      { q: 'Two coins are flipped.', want: 'exactly one tail', num: 2, den: 4, steps: ['The 4 outcomes are HH, HT, TH, TT', 'Exactly one tail: HT and TH, which is 2 outcomes', 'P = 2/4 = 1/2'] }
    ];
    var row = pick(S), ok = frac(row.num, row.den);
    return {
      idea: 't7l6-exactly',
      q: row.q + '<br><b>What is the probability of ' + row.want + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(1, row.den), d: 'That counts only ONE of the outcomes that fit. Count them all.' },
        { t: frac(row.den - row.num, row.den), d: 'That is everything else. Count the outcomes that DO fit.' },
        { t: frac(row.num, row.den + 1), d: 'The bottom is the whole sample space: ' + row.den + '.' }
      ], function () { return { t: frac(1, 2), d: 'Count the outcomes that fit, then divide by all ' + row.den + ' outcomes.' }; }),
      steps: row.steps.concat(['Answer: ' + ok])
    };
  }
  function t7l7A(hard) {
    /* choosing a simulation that fits the situation */
    var S = [
      { want: 'getting two 6s when two number cubes are rolled', ok: 'Roll two number cubes and check for 6 on both',
        w: ['Roll one number cube and check for 6', 'Roll two number cubes and add the numbers', 'Flip a coin twice and count the heads'],
        d: ['One cube cannot show two 6s.', 'Adding the numbers gives a sum, not two separate 6s.', 'A coin has two sides, not six faces.'] },
      { want: 'a family with 2 children both being girls, if boys and girls are equally likely', ok: 'Flip a coin twice, calling heads a girl',
        w: ['Flip a coin once', 'Roll a number cube twice', 'Roll one number cube once'],
        d: ['One flip models one child only.', 'A cube has six faces, not two equally likely results.', 'That models one child with six possible results.'] },
      { want: 'picking a red marble from a bag of 3 red and 7 blue, with replacement', ok: 'Use a spinner with 3 red and 7 blue equal sections',
        w: ['Use a spinner with 1 red and 1 blue equal section', 'Flip a coin once for every single marble in the bag', 'Roll a number cube once and count how many sixes'],
        d: ['That gives 1 in 2, not 3 in 10.', 'A coin gives two equally likely results, not 3 in 10.', 'A cube has six faces, not ten outcomes.'] },
      { want: 'a number cube landing on a number greater than 4', ok: 'Use a spinner with 2 winning and 4 losing equal sections',
        w: ['Use a spinner with 1 winning and 5 losing equal sections', 'Flip two coins and count the heads', 'Roll two number cubes and add the two numbers'],
        d: ['That gives 1 in 6, not 2 in 6.', 'Two coins give four outcomes, not six equally likely ones.', 'That models a sum, not a single roll.'] },
      { want: 'a basketball player scoring 3 times in a row if she scores 40% of the time', ok: 'Use a spinner that lands on score 40% of the time, and spin it three times',
        w: ['Spin a spinner that lands on score 40% of the time once', 'Flip three coins', 'Roll a number cube three times'],
        d: ['One spin models one shot, not three.', 'Coins are 50-50, not 40%.', 'A cube gives six results, not a 40% chance.'] }
    ];
    var row = pick(S);
    return {
      idea: 't7l7-design',
      q: 'You want to simulate the probability of <b>' + row.want + '</b>.<br><b>Which simulation fits?</b>',
      ok: row.ok,
      wrong: fill3(row.ok, row.w.map(function (t, i) { return { t: t, d: row.d[i] }; }),
        function () { return { t: 'Roll a number cube once and count how many sixes', d: 'The model must have the same number of equally likely results as the real situation.' }; }),
      steps: ['Write down the real situation and its equally likely results', 'Choose a model with the same results, in the same proportion',
              'Answer: ' + row.ok]
    };
  }
  function t7l7B(hard) {
    var tr = pick([20, 25, 40, 50, 80, 100]), hit = 0, i;
    do { hit = ri(1, tr - 1); } while (Math.abs(hit / tr - 0.5) < 0.02);
    var ok = frac(hit, tr);
    return {
      idea: 't7l7-fromSim',
      q: 'A simulation of <b>' + tr + ' trials</b> gave the event <b>' + hit + ' times</b>.<br><b>What probability does the simulation suggest?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(tr - hit, tr), d: 'That is the chance the event does NOT happen. Use the number of times it did.' },
        { t: String(hit), d: 'That is a count, not a probability. Divide by the number of trials.' },
        { t: frac(tr, hit), d: 'A probability cannot be greater than 1. Put the successes on top.' }
      ], function () { return { t: frac(1, 2), d: 'Divide the successes by the trials: ' + hit + ' ÷ ' + tr + '.' }; }),
      steps: ['Simulated probability = successes ÷ trials', hit + ' ÷ ' + tr + ' = ' + ok]
    };
  }
  function t7l7C(hard) {
    var tr = pick([20, 40, 50, 100]), hit = pick([6, 8, 10, 12, 15, 20]);
    if (hit >= tr) hit = tr - 5;
    var target = pick([200, 400, 500]);
    var ok = String(Math.round(hit / tr * target));
    return {
      idea: 't7l7-predict',
      q: 'A simulation gave the event <b>' + hit + ' times in ' + tr + ' trials</b>.<br><b>About how many times would you expect it in ' + target + ' trials?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(target - Math.round(hit / tr * target)), d: 'That is the number of times you expect it NOT to happen.' },
        { t: String(hit), d: 'That is the count in the smaller run. Scale it up.' },
        { t: String(target), d: 'Not every trial gives the event. Multiply by the simulated probability.' }
      ], function () { return { t: String(target), d: 'Multiply ' + target + ' by ' + frac(hit, tr) + '.' }; }),
      steps: ['Simulated probability = ' + hit + ' ÷ ' + tr + ' = ' + frac(hit, tr),
              'Multiply by the new number of trials: ' + target + ' × ' + frac(hit, tr), 'About ' + ok + ' times']
    };
  }
  function t7l7D(hard) {
    /* counting successes in a string of random digits */
    var cut = pick([2, 3, 4, 5]), n = pick([10, 15, 20, 25]);
    var digits = [], i, hit = 0;
    for (i = 0; i < n; i++) { var d0 = ri(0, 9); if (d0 < cut) hit++; digits.push(d0); }
    return {
      idea: 't7l7-digits',
      q: 'A simulation uses random digits, and a digit below <b>' + cut + '</b> counts as a success.<br>Digits: <b>' + digits.join(' ') + '</b><br><b>How many of the ' + n + ' trials were successes?</b>',
      ok: String(hit),
      wrong: fill3(String(hit), [
        { t: String(n - hit), d: 'Those are the trials that were NOT successes. Count the digits below ' + cut + '.' },
        { t: String(hit + 1), d: 'Count again: only the digits 0 to ' + (cut - 1) + ' count.' },
        { t: String(cut), d: 'That is the cut-off number, not how many digits were below it.' }
      ], function () { return { t: String(n), d: 'A success is a digit 0 to ' + (cut - 1) + '. Count them.' }; }),
      steps: ['A success is a digit 0 to ' + (cut - 1), 'Count them in the list: ' + hit, 'Answer: ' + hit + ' successes out of ' + n]
    };
  }

  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  addIdeas(T7.lessons[0].gen, [t7l1A, t7l1B, t7l1C]);
  addIdeas(T7.lessons[1].gen, [t7l2A, t7l2B, t7l2C]);
  addIdeas(T7.lessons[2].gen, [t7l3A, t7l3B, t7l3C]);
  addIdeas(T7.lessons[3].gen, [t7l4A, t7l4B, t7l4C]);
  addIdeas(T7.lessons[4].gen, [t7l5A, t7l5B, t7l5C, t7l5D]);
  addIdeas(T7.lessons[5].gen, [t7l6A, t7l6B, t7l6C, t7l6D]);
  addIdeas(T7.lessons[6].gen, [t7l7A, t7l7B, t7l7C, t7l7D]);
  function LbyCode(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }
  function wrongPick(okTxt, cands) {
    var seen = {}, out = [], i;
    seen[String(okTxt)] = 1;
    for (i = 0; i < cands.length && out.length < 3; i++) {
      if (!cands[i] || cands[i].t == null) continue;
      var t = String(cands[i].t);
      if (seen[t]) continue;
      seen[t] = 1;
      out.push(cands[i]);
    }
    return out;
  }

  /* ---- 7-5 Determine Outcomes of Compound Events: counting principle, spinner + cube, dice sums ---- */
  function t7x5A() {
    var breads = ri(2, 6), fills = ri(3, 9), cheese = pick([0, 0, 2, 3]);
    var total = breads * fills * (cheese ? cheese : 1);
    var okTxt = String(total);
    return {
      idea: 't7l5-count',
      q: 'A sandwich shop offers <b>' + breads + ' breads</b> and <b>' + fills + ' fillings</b>' +
         (cheese ? (' and <b>' + cheese + ' cheeses</b>') : '') +
         '.<br><b>How many different sandwiches can be made with one of each?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(breads + fills + (cheese || 0)), d: 'Add the choices only to count a list; the counting principle multiplies them.' },
        { t: String(breads * fills), d: cheese ? ('The ' + cheese + ' cheeses multiply in as well: ' + breads + ' \u00d7 ' + fills + ' \u00d7 ' + cheese + '.') : 'Multiply the two choices.' },
        { t: String(total + breads), d: 'Multiply: ' + breads + (cheese ? ' \u00d7 ' + fills + ' \u00d7 ' + cheese : ' \u00d7 ' + fills) + '.' },
        { t: String(total * 2), d: 'Count each choice once: ' + breads + (cheese ? ' \u00d7 ' + fills + ' \u00d7 ' + cheese : ' \u00d7 ' + fills) + '.' }
      ]),
      steps: ['Every bread pairs with every filling' + (cheese ? ' and every cheese' : ''),
              'Multiply the choices: ' + breads + ' \u00d7 ' + fills + (cheese ? ' \u00d7 ' + cheese : '') + ' = ' + total,
              'Answer: ' + okTxt + ' sandwiches']
    };
  }
  function t7x5B() {
    var s = ri(2, 8), total = 6 * s;
    var okTxt = String(total);
    return {
      idea: 't7l5-count',
      q: 'A spinner has <b>' + s + ' equal sections</b> and a number cube is rolled.<br><b>How many outcomes are in the sample space?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(s + 6), d: 'Add only lists the outcomes; the counting principle multiplies them.' },
        { t: String(s), d: 'That counts the spinner alone. Each of the 6 cube faces pairs with it.' },
        { t: String(6), d: 'That counts the cube alone. Each of the ' + s + ' sections pairs with it.' },
        { t: String(total + 6), d: 'Multiply: ' + s + ' \u00d7 6.' }
      ]),
      steps: ['The spinner has ' + s + ' outcomes, the cube has 6',
              'Multiply: ' + s + ' \u00d7 6 = ' + total,
              'Answer: ' + okTxt + ' outcomes']
    };
  }
  function t7x5C() {
    var k = ri(2, 12);
    var counts = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]; /* sums 2..12 */
    var n = counts[k - 2];
    var okTxt = String(n);
    return {
      idea: 't7l5-dice',
      q: 'Two number cubes are rolled.<br><b>How many of the 36 outcomes give a sum of ' + k + '?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(n + 1), d: 'Count the pairs that add to ' + k + ' in a 6 by 6 table.' },
        { t: String(Math.max(1, n - 1)), d: 'Count the pairs that add to ' + k + ' in a 6 by 6 table.' },
        { t: String(k), d: 'The sum is not the count of outcomes; list the pairs.' },
        { t: String(36 - n), d: 'That is how many outcomes do NOT give ' + k + '.' }
      ]),
      steps: ['List the pairs of faces that add to ' + k,
              'Count them: there ' + (n === 1 ? 'is 1 pair' : 'are ' + n + ' pairs'),
              'Answer: ' + okTxt + ' of the 36 outcomes']
    };
  }
  moreIdeas(LbyCode(T7, '7-5').gen, [t7x5A, t7x5B, t7x5C]);

  /* ═══════════ task labels + extra tasks (15 Dec 2026, pack 2) ═══════════
     The old 7-5 generators had no idea label, so the quiz builder treated
     "a deli has…", "a sandwich shop offers…" and "flip a coin, spin, roll"
     as three different ideas when they are one task: multiply the choices.
     They now carry the same label as the labelled generators, so the builder
     spreads the tasks apart instead of spreading one task across wordings. */
  function t7l5D(hard) {
    /* comparing two sums is different thinking from counting the outcomes of one */
    var W = { 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1 };
    var pr = pick([[7, 12], [6, 10], [8, 4], [9, 5], [7, 2], [5, 11], [10, 4], [12, 3]]);
    var a = pr[0], b = pr[1];
    var ok = W[a] === W[b] ? 'They are equally likely' : (W[a] > W[b] ? 'A sum of ' + a : 'A sum of ' + b);
    return {
      idea: 't7l5-compare',
      q: 'Two number cubes are rolled.<br><b>Which is more likely: a sum of ' + a + ' or a sum of ' + b + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A sum of ' + a, d: 'A sum of ' + a + ' comes up ' + W[a] + ' time(s) out of 36; a sum of ' + b + ' comes up ' + W[b] + '.' },
        { t: 'A sum of ' + b, d: 'A sum of ' + b + ' comes up ' + W[b] + ' time(s) out of 36; a sum of ' + a + ' comes up ' + W[a] + '.' },
        { t: 'They are equally likely', d: 'Count the pairs: ' + a + ' has ' + W[a] + ' and ' + b + ' has ' + W[b] + ', so they are not equal.' }
      ], function () { return { t: 'You cannot tell without rolling', d: 'Count the pairs that give each sum: ' + a + ' gives ' + W[a] + ', ' + b + ' gives ' + W[b] + '.' }; }),
      steps: ['Count the pairs that give ' + a + ': ' + W[a] + ' of the 36 outcomes',
              'Count the pairs that give ' + b + ': ' + W[b] + ' of the 36 outcomes',
              W[a] === W[b] ? 'Both counts are the same, so neither is more likely' : 'The bigger count is more likely',
              'Answer: ' + ok]
    };
  }
  function mediumIdeas(G, fns) {
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function wrongPick(okTxt, cands) {
    var seen = {}, out = [], i;
    seen[String(okTxt)] = 1;
    for (i = 0; i < cands.length && out.length < 3; i++) {
      if (!cands[i] || cands[i].t == null) continue;
      var t = String(cands[i].t);
      if (seen[t]) continue;
      seen[t] = 1;
      out.push(cands[i]);
    }
    return out;
  }
  function sn2(n) { return (n < 0 ? '\u2212' + Math.abs(n) : String(n)); }

  /* ---- 7-5: two more tasks (complement counting, counting by property) ---- */
  var DICECOUNT = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]; /* sums 2..12 */
  function t7y5A() {                       /* complement */
    var k = pick([4, 5, 6, 7, 8, 9, 10]);
    var n = DICECOUNT[k - 2], rest = 36 - n;
    var okTxt = String(rest);
    return {
      idea: 't7l5-dice',
      q: 'Two number cubes are rolled.<br><b>How many of the 36 outcomes do NOT give a sum of ' + k + '?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(n), d: 'That is how many DO give ' + k + '. The question asks for the rest: 36 \u2212 ' + n + '.' },
        { t: String(36), d: 'Some outcomes do give ' + k + ', so the answer is less than 36.' },
        { t: String(36 - n + 1), d: 'Subtract from 36: 36 \u2212 ' + n + ' = ' + rest + '.' },
        { t: String(n + 6), d: 'Count the ' + k + ' outcomes first, then subtract from 36.' }
      ]),
      steps: ['Count the outcomes that give ' + k + ': ' + n,
              'The whole sample space has 36 outcomes',
              'Not ' + k + ' = 36 \u2212 ' + n + ' = ' + okTxt]
    };
  }
  function t7y5B() {                       /* count by a property */
    var mode = pick(['even', 'greater', 'same']);
    var n, label;
    if (mode === 'even') { n = 18; label = 'an even sum'; }
    else if (mode === 'greater') { var k = pick([8, 9, 10]); n = 36 - (k - 1) * (k - 2) / 2; label = 'a sum greater than ' + k; }
    else { n = 6; label = 'the same number on both cubes'; }
    var okTxt = String(n);
    return {
      idea: 't7l5-dice',
      q: 'Two number cubes are rolled.<br><b>How many of the 36 outcomes give ' + label + '?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(36 - n), d: 'That is the opposite count. The question asks for the ones that do give ' + label + '.' },
        { t: String(n + 2), d: 'List the pairs in the 6 by 6 table that give ' + label + '.' },
        { t: String(Math.max(1, n - 2)), d: 'List the pairs in the 6 by 6 table that give ' + label + '.' },
        { t: String(n * 2), d: 'The sample space only has 36 outcomes in total.' }
      ]),
      steps: ['List the pairs in the 6 by 6 table that give ' + label,
              'Count them: ' + n,
              'Answer: ' + okTxt + ' of the 36 outcomes']
    };
  }
  moreIdeas(LbyCode(T7, '7-5').gen, [t7y5A, t7y5B]);

  /* ---- 7-6 medium: three more tasks ---- */
  function t7y6A() {                       /* complement probability */
    var a = ri(1, 5), b = ri(1, 6), den = a + b;
    if (a === b) b = (b % 6) + 1;
    den = a + b;
    var okTxt = frac(b, den);
    return {
      idea: 't7l6-not',
      q: 'A bag holds <b>' + a + ' gold</b> and <b>' + b + ' silver</b> marbles. One is picked.<br><b>What is P(not gold)?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: frac(a, den), d: 'That is P(gold). P(not gold) = 1 \u2212 ' + frac(a, den) + '.' },
        { t: frac(a, den) === frac(b, den) ? frac(a, den + 1) : frac(a, den), d: 'The two probabilities add to 1, so subtract from 1.' },
        { t: frac(b, a), d: 'The bottom is the total number of marbles: ' + den + '.' },
        { t: frac(a + b, den), d: 'A probability cannot be more than 1.' }
      ]),
      steps: ['P(gold) = ' + a + '/' + den,
              'P(not gold) = 1 \u2212 ' + a + '/' + den,
              'Answer: ' + okTxt]
    };
  }
  function t7y6B() {                       /* draw, replace, draw */
    var g = ri(1, 4), s = ri(2, 6);
    if (g === s) s = s + 1;
    var tot = g + s;
    var okTxt = frac(g * s, tot * tot);
    return {
      idea: 't7l6-multiply',
      q: 'A bag holds <b>' + g + ' gold</b> and <b>' + s + ' silver</b> marbles. One is drawn, put back, then another is drawn.<br><b>What is P(gold then silver)?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: frac(g * s, tot * (tot - 1)), d: 'The marble is put back, so the second draw still has ' + tot + ' marbles.' },
        { t: frac(g + s, tot * 2), d: 'Multiply the two probabilities: ' + frac(g, tot) + ' \u00d7 ' + frac(s, tot) + '.' },
        { t: frac(s, tot), d: 'That is only the second draw. Multiply by the first.' },
        { t: frac(g, tot), d: 'That is only the first draw. Multiply by the second.' }
      ]),
      steps: ['P(gold) = ' + g + '/' + tot,
              'With replacement, P(silver) = ' + s + '/' + tot,
              'Multiply: ' + okTxt]
    };
  }
  function t7y6C() {                       /* three independent events */
    var side = pick([4, 5, 6, 8]);
    var okTxt = frac(1, 2 * 6 * side);
    return {
      idea: 't7l6-three',
      q: 'A coin is flipped, a number cube is rolled, and a spinner with <b>' + side + ' equal sections</b> is spun.<br><b>What is P(heads, then a 6, then the first section)?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: frac(1, 2 + 6 + side), d: 'Independent events multiply, they do not add: 1/2 \u00d7 1/6 \u00d7 1/' + side + '.' },
        { t: frac(1, 6 * side), d: 'That leaves out the coin: 1/2 \u00d7 1/6 \u00d7 1/' + side + '.' },
        { t: frac(1, 2 * side), d: 'That leaves out the cube: 1/2 \u00d7 1/6 \u00d7 1/' + side + '.' },
        { t: frac(1, 2 * 6), d: 'That leaves out the spinner: 1/2 \u00d7 1/6 \u00d7 1/' + side + '.' }
      ]),
      steps: ['P(heads) = 1/2, P(6) = 1/6, P(first section) = 1/' + side,
              'Independent events multiply: 1/2 \u00d7 1/6 \u00d7 1/' + side + ' = 1/' + (2 * 6 * side),
              'Answer: ' + okTxt]
    };
  }
  mediumIdeas(LbyCode(T7, '7-6').gen, [t7y6A, t7y6B, t7y6C]);

  /* ---- 7-7 medium: three more tasks ---- */
  function t7y7A() {                       /* read a simulation result */
    var trials = pick([20, 25, 40, 50]), hits = ri(4, trials - 4);
    var okTxt = frac(hits, trials);
    return {
      idea: 't7l7-result',
      q: 'A simulation ran <b>' + trials + ' trials</b> and the event happened <b>' + hits + ' times</b>.<br><b>What probability does the simulation estimate?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: frac(trials - hits, trials), d: 'That estimates the event NOT happening. Use the times it happened.' },
        { t: frac(hits, trials - hits), d: 'Divide by the number of trials (' + trials + '), not by the failures.' },
        { t: frac(trials, hits), d: 'A probability is at most 1, so the smaller number goes on top.' },
        { t: frac(1, trials), d: 'Count the successes: ' + hits + ' out of ' + trials + '.' }
      ]),
      steps: ['Estimated probability = successes \u00f7 trials',
              hits + ' \u00f7 ' + trials + ' = ' + okTxt,
              'Answer: ' + okTxt]
    };
  }
  function t7y7B() {                       /* count successes in random digits */
    var trials = pick([10, 20, 25]), success = ri(1, 4), digits = [];
    var hits = 0;
    for (var i = 0; i < trials; i++) { var d = ri(0, 9); digits.push(d); if (d < success) hits++; }
    if (hits === 0) { digits[0] = 0; hits = 1; }
    var okTxt = String(hits);
    return {
      idea: 't7l7-digits',
      q: 'A simulation uses random digits, and a digit below <b>' + success + '</b> counts as a success.<br>Digits: <b>' + digits.join(' ') + '</b><br><b>How many of the ' + trials + ' trials were successes?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: String(trials - hits), d: 'Count the digits that are below ' + success + ', not the ones above.' },
        { t: String(hits + 1), d: 'Count carefully: only the digits 0 to ' + (success - 1) + ' count.' },
        { t: String(Math.max(1, hits - 1)), d: 'Count carefully: only the digits 0 to ' + (success - 1) + ' count.' },
        { t: String(trials), d: 'Not every digit is below ' + success + '.' }
      ]),
      steps: ['A success is a digit 0 to ' + (success - 1),
              'Count them in the list: ' + hits,
              'Answer: ' + okTxt + ' successes out of ' + trials]
    };
  }
  function t7y7C() {                       /* is the model fair? */
    var trials = pick([20, 40, 50]), expectHalf = trials / 2, got = Math.round(expectHalf + pick([-1, 1]) * (trials >= 40 ? 6 : 4));
    var close = Math.abs(got - expectHalf) <= trials * 0.15;
    var okTxt = close ? 'Yes - the result is close to what the model predicts' : 'No - the result is far from what the model predicts';
    return {
      idea: 't7l7-fair',
      q: 'A model says a coin is fair, so heads should come up half the time. In <b>' + trials + ' flips</b> heads came up <b>' + got + ' times</b>.<br><b>Does the result fit the model?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: close ? 'No - the result is far from what the model predicts' : 'Yes - the result is close to what the model predicts', d: 'The model predicts ' + expectHalf + ' heads; the run gave ' + got + '.' },
        { t: 'You cannot tell from one simulation', d: 'One run of ' + trials + ' is enough to see whether the result is in the expected range.' },
        { t: 'The model must be wrong because the counts are not equal', d: 'A fair coin rarely lands exactly ' + expectHalf + ' and ' + expectHalf + '; small gaps are normal.' }
      ]),
      steps: ['The model predicts half of ' + trials + ' = ' + expectHalf + ' heads',
              'The run gave ' + got + ' heads, a gap of ' + Math.abs(got - expectHalf),
              'That gap is ' + (close ? 'small enough to fit the model' : 'too large to fit the model')]
    };
  }
  mediumIdeas(LbyCode(T7, '7-7').gen, [t7y7A, t7y7B, t7y7C]);

  /* ══════════ أفكار إضافية · توبيك 7 ══════════ */
  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function LbyCode(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }

  /* ---- 7-1 ---- */
  function t7n1A(hard) {
    var r = ri(1, 4), b = r + ri(3, hard ? 12 : 8);
    var ok = 'Unlikely';
    return {
      idea: 't7n1-likely',
      q: 'A bag has <b>' + r + ' red</b> and <b>' + b + ' blue</b> beads. One bead is taken without looking.<br><b>Is red likely or unlikely?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Likely', d: 'There are only ' + r + ' red beads and ' + b + ' blue ones, so red is unlikely.' },
        { t: 'Certain', d: 'Certain means it must happen. Blue beads are also in the bag.' },
        { t: 'Impossible', d: 'There are ' + r + ' red beads, so red can happen — it is just unlikely.' }
      ], function () { return { t: 'Equally likely', d: r + ' red and ' + b + ' blue are not equal, so red is unlikely.' }; }),
      steps: ['Red beads: ' + r, 'Blue beads: ' + b, b + ' > ' + r + ', so red is unlikely']
    };
  }
  function t7n1B(hard) {
    var S = pick([
      { ok: 'Rolling a 7 on a normal die', w: ['Rolling a number less than 7 on a normal die', 'Rolling an even number on a normal die, any time', 'Rolling a 3 on a normal die'], why: 'A normal die only has the faces 1 to 6, so a 7 can never come up.' },
      { ok: 'Getting a 3 when one coin is flipped', w: ['Getting heads when one coin is flipped', 'Getting tails when one coin is flipped', 'Getting heads or tails when one coin is flipped'], why: 'A coin only has two sides, heads and tails, so a 3 can never come up.' },
      { ok: 'Spinning a 5 on a spinner numbered 1 to 4', w: ['Spinning a 2 on a spinner numbered 1 to 4', 'Spinning an even number on a spinner numbered 1 to 4', 'Spinning a 1 on a spinner numbered 1 to 4'], why: 'The spinner only has the numbers 1 to 4, so a 5 can never come up.' },
      { ok: 'Picking a green marble from a bag of red and blue marbles', w: ['Picking a red marble from a bag of red and blue marbles', 'Picking a blue marble from a bag of red and blue marbles', 'Picking a marble from a bag of red and blue marbles'], why: 'There are only red and blue marbles in the bag, so green is impossible.' }
    ]);
    var ok = S.ok;
    return {
      idea: 't7n1-impossible',
      q: 'Which event is <b>impossible</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: S.w[0], d: S.why },
        { t: S.w[1], d: S.why },
        { t: S.w[2], d: S.why }
      ], function () { return { t: S.w[0], d: S.why }; }),
      steps: ['Look at what is actually in the situation', S.why, 'So that event can never happen: impossible']
    };
  }
  function t7n1C(hard) {
    var S = pick([
      { ok: 'Rolling a number less than 7 on a normal die', w: ['Rolling a 6 on a normal die, first time', 'Rolling an even number on a normal die, any time', 'Rolling a 1 on the very first roll of a die'], why: 'A die always shows 1 to 6, and every one of those is less than 7.' },
      { ok: 'Getting heads or tails when one coin is flipped', w: ['Getting heads when one coin is flipped', 'Getting tails when one coin is flipped', 'Getting heads twice when one coin is flipped'], why: 'Every flip of a coin is either heads or tails, so one of them must happen.' },
      { ok: 'Spinning a number less than 5 on a spinner numbered 1 to 4', w: ['Spinning a 4 on a spinner numbered 1 to 4', 'Spinning an even number on a spinner numbered 1 to 4', 'Spinning a 1 on a spinner numbered 1 to 4'], why: 'The spinner only shows 1 to 4, and all of those are less than 5.' },
      { ok: 'Picking a red or a blue marble from a bag of red and blue marbles', w: ['Picking a red marble from a bag of red and blue marbles', 'Picking a blue marble from a bag of red and blue marbles', 'Picking two marbles from a bag of red and blue marbles'], why: 'The bag holds only red and blue marbles, so the pick must be one of them.' }
    ]);
    var ok = S.ok;
    return {
      idea: 't7n1-certain',
      q: 'Which event is <b>certain</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: S.w[0], d: 'That is only one of the possible results, so it is not certain.' },
        { t: S.w[1], d: 'That is only some of the possible results, so it is not certain.' },
        { t: S.w[2], d: 'That is only one of the possible results, so it is not certain.' }
      ], function () { return { t: S.w[0], d: 'A certain event must cover every possible result.' }; }),
      steps: ['List every possible result', S.why, 'So that event always happens: certain']
    };
  }
  function t7n1D(hard) {
    var pool = ['0', '0.1', '1/4', '0.3', '1/2', '0.6', '3/4', '0.9', '1'];
    var vals = { '0': 0, '0.1': 0.1, '1/4': 0.25, '0.3': 0.3, '1/2': 0.5, '0.6': 0.6, '3/4': 0.75, '0.9': 0.9, '1': 1 };
    var a1 = pick(pool), a2 = pick(pool), a3 = pick(pool);
    if (a1 === a2 || a2 === a3 || a1 === a3) { a1 = '0'; a2 = '1/2'; a3 = '1'; }
    var sorted = [a1, a2, a3].sort(function (x, y) { return vals[x] - vals[y]; });
    var ok = sorted.join(', then ');
    return {
      idea: 't7n1-order-likelihood',
      q: 'Order these probabilities from <b>least likely to most likely</b>: <b>' + a1 + '</b>, <b>' + a2 + '</b>, <b>' + a3 + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: [a3, a2, a1].join(', then '), d: 'That is most likely first. 0 means impossible.' },
        { t: [a2, a1, a3].join(', then '), d: '0 is impossible, so it comes first.' },
        { t: [a1, a3, a2].join(', then '), d: '1 is certain, so it comes last.' }
      ], function () { return { t: [a2, a3, a1].join(', then '), d: '0 = impossible, 1/2 = even chance, 1 = certain.' }; }),
      steps: ['0 means impossible', '1/2 means an even chance', '1 means certain']
    };
  }
  function t7n1E(hard) {
    var p = pick([0.8, 0.7, 0.9, 0.6, 0.75]);
    var ok = String(Math.round((1 - p) * 100) / 100);
    return {
      idea: 't7n1-complement',
      q: 'The probability that it rains tomorrow is <b>' + p + '</b>.<br><b>What is the probability that it does NOT rain?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(p), d: 'That is the chance of rain. The two chances add to 1: 1 − ' + p + ' = ' + ok + '.' },
        { t: '1', d: '1 means certain. The chance it does not rain is 1 − ' + p + ' = ' + ok + '.' },
        { t: '0', d: '0 means impossible. It can happen, so the chance is ' + ok + '.' }
      ], function () { return { t: String(Math.round((1 - p) * 100) / 100 + 0.1), d: '1 − ' + p + ' = ' + ok + '.' }; }),
      steps: ['The two probabilities add to 1', '1 − ' + p + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n1F(hard) {
    var ok = 'No — a probability is always from 0 to 1';
    return {
      idea: 't7n1-valid',
      q: 'Can the probability of an event be <b>1.5</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — if the event is very likely to happen', d: 'The biggest possible probability is 1. 1.5 is impossible.' },
        { t: 'Yes — it just means the same as 150 percent', d: 'A probability cannot be more than 1, so not 150%.' },
        { t: 'Only when the event is quite impossible', d: 'Impossible is 0. 1.5 is not allowed at all.' }
      ], function () { return { t: 'Yes — for a certain event', d: 'A certain event has probability 1, not 1.5.' }; }),
      steps: ['Probability runs from 0 (impossible) to 1 (certain)', '1.5 is bigger than 1', 'So it is not a probability']
    };
  }
  moreIdeas(LbyCode(T7, '7-1').gen, [t7n1A, t7n1B, t7n1C, t7n1D, t7n1E, t7n1F]);

  /* ---- 7-2 ---- */
  function t7n2A(hard) {
    var r = ri(1, hard ? 9 : 5), b = r + ri(2, hard ? 12 : 6);
    var total = r + b;
    var g = 1; for (var i = 2; i <= Math.min(r, total); i++) if (r % i === 0 && total % i === 0) g = i;
    var ok = (r / g) + '/' + (total / g);
    return {
      idea: 't7n2-p-red',
      q: 'A bag has <b>' + r + ' red</b> and <b>' + b + ' blue</b> beads.<br><b>What is the probability of drawing red?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: r + '/' + b, d: 'The bottom is the total: ' + r + ' + ' + b + ' = ' + total + '.' },
        { t: b + '/' + total, d: 'That is the probability of blue. Red is ' + r + ' out of ' + total + '.' },
        { t: r + '/' + (total + r), d: 'The total is ' + total + ', so the answer is ' + r + '/' + total + '.' }
      ], function () { return { t: (r + 1) + '/' + total, d: 'Red is ' + r + ' out of ' + total + ' = ' + ok + '.' }; }),
      steps: ['Red beads: ' + r, 'Total beads: ' + r + ' + ' + b + ' = ' + total, 'Probability = ' + r + '/' + total + ' = ' + ok]
    };
  }
  function t7n2B(hard) {
    var kind = pick(['an even number', 'an odd number', 'a prime number', 'a number greater than 4', 'a number less than 3']);
    var half = (kind === 'an even number' || kind === 'an odd number' || kind === 'a prime number');
    var ok = half ? '1/2' : '1/3';
    var ws = half
      ? [{ t: '1/6', d: 'Count the faces that work: three of the six faces, so 3/6 = 1/2.' },
         { t: '3/3', d: '3/3 would be certain. Only half the faces work.' },
         { t: '2/6', d: 'Three faces work, not two: 3/6 = 1/2.' }]
      : [{ t: '1/6', d: 'Two faces work, so 2/6 = 1/3.' },
         { t: '2/3', d: 'Two faces out of six, not four: 2/6 = 1/3.' },
         { t: '3/6', d: 'That is 1/2. Count again: two faces work out of six.' }];
    return {
      idea: 't7n2-even-die',
      q: 'A normal die is rolled once.<br><b>What is the probability of ' + kind + '?</b>',
      ok: ok,
      wrong: fill3(ok, ws, function () { return { t: half ? '2/6' : '1/4', d: 'Count the faces that work out of six.' }; }),
      steps: ['Even faces: 2, 4, 6 → 3 faces', 'All faces: 6', 'Probability = 3/6 = 1/2']
    };
  }
  function t7n2C(hard) {
    var parts = pick([8, 10, 12, 6, 5]);
    var sh = ri(1, parts - 1);
    var g = 1; for (var i = 2; i <= Math.min(sh, parts); i++) if (sh % i === 0 && parts % i === 0) g = i;
    var ok = (sh / g) + '/' + (parts / g);
    return {
      idea: 't7n2-spinner',
      q: 'A spinner has <b>' + parts + ' equal parts</b> and <b>' + sh + '</b> of them are shaded.<br><b>What is the probability of landing on a shaded part?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sh + '/' + (parts - sh), d: 'The bottom is all the parts: ' + parts + '.' },
        { t: (parts - sh) + '/' + parts, d: 'That is the unshaded part. Shaded is ' + sh + ' out of ' + parts + '.' },
        { t: '1/' + parts, d: sh + ' parts are shaded, so the answer is ' + sh + '/' + parts + '.' }
      ], function () { return { t: (sh + 1) + '/' + parts, d: 'Shaded parts: ' + sh + ' out of ' + parts + '.' }; }),
      steps: ['Shaded parts: ' + sh, 'All parts: ' + parts, 'Probability = ' + sh + '/' + parts + ' = ' + ok]
    };
  }
  function t7n2D(hard) {
    var r = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6);
    var total = r + b;
    var g = 1; for (var i = 2; i <= Math.min(b, total); i++) if (b % i === 0 && total % i === 0) g = i;
    var ok = (b / g) + '/' + (total / g);
    return {
      idea: 't7n2-not-red',
      q: 'A bag has <b>' + r + ' red</b> and <b>' + b + ' blue</b> beads.<br><b>What is the probability of NOT drawing red?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: r + '/' + total, d: 'That is the probability of red. Not red means blue: ' + b + ' out of ' + total + '.' },
        { t: b + '/' + r, d: 'The bottom is the total: ' + r + ' + ' + b + ' = ' + total + '.' },
        { t: '1/' + total, d: 'Blue beads are ' + b + ' out of ' + total + '.' }
      ], function () { return { t: (b + 1) + '/' + total, d: 'Blue is ' + b + ' out of ' + total + '.' }; }),
      steps: ['Not red = blue beads: ' + b, 'Total: ' + r + ' + ' + b + ' = ' + total, 'Probability = ' + b + '/' + total + ' = ' + ok]
    };
  }
  function t7n2E(hard) {
    var P = pick([
      { a: 'roll a die', na: 6, b: 'flip a coin', nb: 2 },
      { a: 'spin a spinner with 4 equal parts', na: 4, b: 'flip a coin', nb: 2 },
      { a: 'roll a die', na: 6, b: 'spin a spinner with 5 equal parts', nb: 5 },
      { a: 'flip two coins', na: 4, b: 'roll a die', nb: 6 },
      { a: 'spin a spinner with 8 equal parts', na: 8, b: 'flip a coin', nb: 2 }
    ]);
    var ok = String(P.na * P.nb);
    return {
      idea: 't7n2-count-outcomes',
      q: 'You ' + P.a + ' and ' + P.b + '.<br><b>How many different outcomes are possible?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(P.na + P.nb), d: 'Multiply the choices, do not add: ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' },
        { t: String(P.na), d: 'That is the first one alone. Both count: ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' },
        { t: String(P.nb), d: 'That is the second one alone. ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' }
      ], function () { return { t: String(P.na * P.nb + P.nb), d: P.na + ' × ' + P.nb + ' = ' + ok + ' outcomes.' }; }),
      steps: ['First: ' + P.na + ' outcomes', 'Second: ' + P.nb + ' outcomes', 'Multiply: ' + P.na + ' × ' + P.nb + ' = ' + ok]
    };
  }
  function t7n2F(hard) {
    var ok = '1';
    return {
      idea: 't7n2-certain-value',
      q: 'What is the probability of a <b>certain</b> event?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '0', d: '0 means impossible. A certain event always happens, so it is 1.' },
        { t: '1/2', d: '1/2 is an even chance, not certain.' },
        { t: '100', d: 'Probabilities run from 0 to 1. Certain is 1 (which is 100%).' }
      ], function () { return { t: '2', d: 'The biggest probability is 1.' }; }),
      steps: ['Probability runs from 0 to 1', '0 = impossible, 1 = certain', 'Answer: 1']
    };
  }
  moreIdeas(LbyCode(T7, '7-2').gen, [t7n2A, t7n2B, t7n2C, t7n2D, t7n2E, t7n2F]);

  /* ---- 7-3 ---- */
  function t7n3A(hard) {
    var trials = pick([50, 60, 80, 100]), hits = Math.round(trials * pick([0.4, 0.45, 0.55, 0.6]));
    var ok = String(Math.round((hits / trials) * 100) / 100);
    return {
      idea: 't7n3-coin',
      q: 'A coin is flipped <b>' + trials + ' times</b> and lands on heads <b>' + hits + ' times</b>.<br><b>What is the experimental probability of heads?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '0.5', d: 'That is the theoretical value. Use the results: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(hits), d: 'That is the number of heads. Divide by the trials: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(Math.round((trials / hits) * 100) / 100), d: 'Divide heads by trials, not the other way: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' }
      ], function () { return { t: String(Math.round((hits / trials) * 100) / 100 + 0.1), d: hits + ' ÷ ' + trials + ' = ' + ok + '.' }; }),
      steps: ['Successes: ' + hits, 'Trials: ' + trials, 'Probability = ' + hits + ' ÷ ' + trials + ' = ' + ok]
    };
  }
  function t7n3B(hard) {
    var trials = pick([40, 50, 60, 80]), hits = Math.round(trials * pick([0.2, 0.25, 0.3, 0.35]));
    var ok = String(Math.round((hits / trials) * 100) / 100);
    return {
      idea: 't7n3-spinner',
      q: 'A spinner landed on red <b>' + hits + ' times</b> in <b>' + trials + ' spins</b>.<br><b>What is the experimental probability of red?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(hits), d: 'Divide by the number of spins: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(Math.round((trials / hits) * 100) / 100), d: 'Divide red by the total spins: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(Math.round((hits / trials) * 100)), d: 'That is the percent. A probability is written as a number from 0 to 1: ' + ok + '.' }
      ], function () { return { t: String(Math.round((hits / trials) * 100) / 100 + 0.05), d: hits + ' ÷ ' + trials + ' = ' + ok + '.' }; }),
      steps: ['Red: ' + hits + ' times', 'Spins: ' + trials, 'Probability = ' + hits + ' ÷ ' + trials + ' = ' + ok]
    };
  }
  function t7n3C(hard) {
    var ok = 'More trials — the estimate gets closer to the truth';
    return {
      idea: 't7n3-more-trials',
      q: 'A student wants a better estimate of the probability of getting a 6 on a die.<br><b>What should the student do?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Roll the die only 10 times and use that answer', d: 'Fewer trials give a wilder estimate. Use many more.' },
        { t: 'Use a different die, even one you have not checked', d: 'Changing the die changes the question. Run more trials with the same die.' },
        { t: 'Stop as soon as you roll the first 6 and use that', d: 'Stopping when you like the result is biased. Keep a full count.' }
      ], function () { return { t: 'Count only the 6s', d: 'Count all trials too: successes ÷ trials.' }; }),
      steps: ['Experimental probability = successes ÷ trials', 'With few trials the answer changes a lot', 'More trials bring it closer to the true probability']
    };
  }
  function t7n3D(hard) {
    var trials = pick([100, 200, 300, 400]);
    var ok = String(trials / 2);
    return {
      idea: 't7n3-expected-heads',
      q: 'A fair coin is flipped <b>' + trials + ' times</b>.<br><b>About how many heads should you expect?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(trials), d: 'That is every flip. Heads is about half: ' + trials + ' ÷ 2 = ' + ok + '.' },
        { t: String(trials / 4), d: 'The probability of heads is 1/2, so about ' + ok + '.' },
        { t: 'Exactly ' + ok, d: 'About ' + ok + ' — the real count will be close, not exact.' }
      ], function () { return { t: String(trials / 2 + 10), d: 'Half of ' + trials + ' is ' + ok + '.' }; }),
      steps: ['Probability of heads = 1/2', trials + ' × 1/2 = ' + ok, 'Answer: about ' + ok]
    };
  }
  function t7n3E(hard) {
    var n = pick([5, 10, 20, 50]);
    var ok = 'No — a small number of trials can miss the event';
    return {
      idea: 't7n3-zero-trials',
      q: 'An event has probability 0 in <b>' + n + ' trials</b>.<br><b>Does that prove the event is impossible?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — it never happened in those ' + n + ' trials', d: n + ' trials is very few. More trials could produce the event.' },
        { t: 'Yes — a probability of 0 always means impossible', d: 'An experimental probability of 0 after ' + n + ' trials is only an estimate.' },
        { t: 'Only if all ' + n + ' trials were completely fair', d: 'Even fair trials can miss a rare event in only ' + n + ' tries.' }
      ], function () { return { t: 'Yes — after ' + n + ' trials', d: n + ' trials is too few to prove anything is impossible.' }; }),
      steps: ['Experimental probability = successes ÷ trials', '0 successes in ' + n + ' trials gives 0', 'But ' + n + ' trials is a small sample, so it is not proof']
    };
  }
  function t7n3F(hard) {
    var n = pick([20, 30, 50, 100]);
    var a = ri(2, 9), b = Math.max(1, a - pick([2, 3, 4]));
    var ok = 'Random variation — each set of trials can differ';
    return {
      idea: 't7n3-different-results',
      q: 'Two students each roll a die <b>' + n + ' times</b>. One gets <b>' + a + ' sixes</b> and the other gets <b>' + b + '</b>.<br><b>Why are the results different?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'One of them must have made a counting mistake', d: 'Both can be right. Random results differ from one set of trials to another.' },
        { t: 'The die must be loaded towards sixes', d: 'There is no evidence of that. Small samples vary a lot.' },
        { t: 'The probability itself changed between the two', d: 'The real probability stays 1/6. The estimates differ because of chance.' }
      ], function () { return { t: 'One student counted wrong', d: 'Random variation explains it: ' + a + ' and ' + b + ' can both happen in ' + n + ' rolls.' }; }),
      steps: ['Each set of ' + n + ' rolls is a sample', 'Samples vary', 'So different counts are expected']
    };
  }
  moreIdeas(LbyCode(T7, '7-3').gen, [t7n3A, t7n3B, t7n3C, t7n3D, t7n3E, t7n3F]);

  /* ---- 7-4 ---- */
  function t7n4A(hard) {
    var a = pick([0.2, 0.3, 0.1, 0.4]), b = pick([0.3, 0.2, 0.4, 0.1]);
    var c = Math.round((1 - a - b) * 100) / 100;
    var ok = String(c);
    return {
      idea: 't7n4-missing-probability',
      q: 'A model has three outcomes: P(A) = <b>' + a + '</b>, P(B) = <b>' + b + '</b>, P(C) = <b>?</b><br>The probabilities must add to 1.<br><b>What is P(C)?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round((a + b) * 100) / 100), d: 'That is P(A) + P(B). Subtract from 1: 1 − ' + (Math.round((a + b) * 100) / 100) + ' = ' + ok + '.' },
        { t: '1', d: 'The three probabilities must add to 1, so P(C) = ' + ok + '.' },
        { t: '0', d: 'A + B = ' + (Math.round((a + b) * 100) / 100) + ', so C takes the rest: ' + ok + '.' }
      ], function () { return { t: String(Math.round((c + 0.1) * 100) / 100), d: '1 − ' + a + ' − ' + b + ' = ' + ok + '.' }; }),
      steps: ['P(A) + P(B) = ' + a + ' + ' + b + ' = ' + (Math.round((a + b) * 100) / 100), 'P(C) = 1 − ' + (Math.round((a + b) * 100) / 100) + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n4B(hard) {
    var a = pick([0.5, 0.6, 0.4]), b = pick([0.3, 0.2]), c = Math.round((1 - a - b) * 100) / 100;
    var ok = 'No — the outcomes are not equally likely';
    return {
      idea: 't7n4-fair',
      q: 'A model gives P(A) = <b>' + a + '</b>, P(B) = <b>' + b + '</b>, P(C) = <b>' + c + '</b>.<br><b>Is the model fair?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — because the three probabilities add to 1', d: 'They do add to 1, but a fair model needs equal probabilities: ' + a + ', ' + b + ' and ' + c + ' are not equal.' },
        { t: 'Yes — there are three outcomes, so it is fair', d: 'Fair means equal chances. Here the chances are different.' },
        { t: 'No — the three probabilities do not add to 1', d: 'They do add to 1: ' + a + ' + ' + b + ' + ' + c + ' = 1. The problem is that they are not equal.' }
      ], function () { return { t: 'Yes — every probability is positive', d: 'Fair needs equal probabilities, and these are not equal.' }; }),
      steps: ['Add them: ' + a + ' + ' + b + ' + ' + c + ' = 1', 'A fair model has equal probabilities', a + ', ' + b + ' and ' + c + ' are not equal, so it is not fair']
    };
  }
  function t7n4C(hard) {
    var n = pick([4, 5, 10, 8]);
    var ok = '1/' + n;
    return {
      idea: 't7n4-equal-outcomes',
      q: 'A model has <b>' + n + ' equally likely outcomes</b>.<br><b>What is the probability of each outcome?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n), d: 'A probability cannot be bigger than 1. It is 1 ÷ ' + n + ' = ' + ok + '.' },
        { t: '1', d: '1 is certain. Each outcome is one of ' + n + ': ' + ok + '.' },
        { t: '1/' + (n + 1), d: 'There are ' + n + ' outcomes: 1 ÷ ' + n + ' = ' + ok + '.' }
      ], function () { return { t: '1/' + (n - 1), d: '1 ÷ ' + n + ' = ' + ok + '.' }; }),
      steps: ['Equally likely means they share the probability equally', '1 ÷ ' + n + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n4D(hard) {
    var tri = pick([[0.2, 0.3, 0.6], [0.5, 0.4, 0.3], [0.6, 0.5, 0.1], [0.4, 0.4, 0.4]]);
    var tot = Math.round((tri[0] + tri[1] + tri[2]) * 10) / 10;
    var ok = 'No — they add to more than 1';
    return {
      idea: 't7n4-sum-not-one',
      q: 'A model gives the probabilities <b>' + tri[0] + '</b>, <b>' + tri[1] + '</b> and <b>' + tri[2] + '</b>.<br><b>Is it a valid probability model?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — every number is between 0 and 1', d: 'Each one is fine, but together they add to ' + tot + ', not 1.' },
        { t: 'Yes — there are three outcomes, so it is fair', d: 'The number of outcomes does not matter. The total must be 1.' },
        { t: 'No — one of them is too big', d: 'No single value is too big. The total ' + tot + ' is the problem.' }
      ], function () { return { t: 'Yes — because the three probabilities add to 1', d: tri.join(' + ') + ' = ' + tot + ', which is more than 1.' }; }),
      steps: ['Add them: ' + tri.join(' + ') + ' = ' + tot, 'A model must add to 1', tot + ' > 1, so it is not valid']
    };
  }
  function t7n4E(hard) {
    var good = pick([[0.5, 0.25, 0.25], [0.4, 0.3, 0.3], [0.2, 0.5, 0.3], [0.6, 0.2, 0.2], [0.1, 0.4, 0.5], [0.7, 0.2, 0.1]]);
    var ok = good.join(', ') + ' — they add to 1';
    return {
      idea: 't7n4-which-valid',
      q: 'Which set of probabilities is a <b>valid model</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '0.5, 0.5, 0.5 — every value is allowed', d: 'They add to 1.5, which is more than 1.' },
        { t: '0.6, 0.5, 0.1 — they are all less than 1', d: 'They add to 1.2, which is more than 1.' },
        { t: '1.2, 0.1, 0.1 — the total is 1.4', d: 'A probability cannot be bigger than 1, and the total must be 1.' }
      ], function () { return { t: '0.7, 0.2, 0.2 — they are all positive', d: '0.7 + 0.2 + 0.2 = 1.1, not 1.' }; }),
      steps: ['Each probability must be from 0 to 1', 'All of them together must add to 1', good.join(' + ') + ' = 1, so that set is valid']
    };
  }
  function t7n4F(hard) {
    var a = pick([0.1, 0.2, 0.3]), b = pick([0.2, 0.3]), c = pick([0.1, 0.2]);
    var d = Math.round((1 - a - b - c) * 100) / 100;
    var ok = String(d);
    return {
      idea: 't7n4-four-outcomes',
      q: 'Four outcomes have P(A) = <b>' + a + '</b>, P(B) = <b>' + b + '</b>, P(C) = <b>' + c + '</b>.<br><b>What must P(D) be?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round((a + b + c) * 100) / 100), d: 'That is the sum of the first three. P(D) = 1 − ' + (Math.round((a + b + c) * 100) / 100) + ' = ' + ok + '.' },
        { t: '0.25', d: '0.25 would make them equal, but they are not equal: P(D) = ' + ok + '.' },
        { t: '1', d: 'All four must add to 1, so P(D) = ' + ok + '.' }
      ], function () { return { t: String(Math.round((d + 0.1) * 100) / 100), d: '1 − ' + (Math.round((a + b + c) * 100) / 100) + ' = ' + ok + '.' }; }),
      steps: ['Add the first three: ' + a + ' + ' + b + ' + ' + c + ' = ' + (Math.round((a + b + c) * 100) / 100), 'P(D) = 1 − ' + (Math.round((a + b + c) * 100) / 100) + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T7, '7-4').gen, [t7n4A, t7n4B, t7n4C, t7n4D, t7n4E, t7n4F]);

  /* ---- 7-5 ---- */
  function t7n5A(hard) {
    var P = pick([
      { a: 'a coin', na: 2, b: 'a normal die', nb: 6 },
      { a: 'a normal die', na: 6, b: 'a second normal die', nb: 6 },
      { a: 'a coin', na: 2, b: 'a spinner with 8 equal parts', nb: 8 },
      { a: 'a spinner with 4 equal parts', na: 4, b: 'a normal die', nb: 6 },
      { a: 'a spinner with 5 equal parts', na: 5, b: 'a normal die', nb: 6 }
    ]);
    var ok = String(P.na * P.nb);
    return {
      idea: 't7n5-two-dice',
      q: 'You use <b>' + P.a + '</b> and <b>' + P.b + '</b>.<br><b>How many outcomes are in the sample space?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(P.na + P.nb), d: 'Adding does not count combinations. Multiply: ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' },
        { t: String(P.na), d: 'That is only the first one. Both count: ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' },
        { t: String(2 * (P.na + P.nb)), d: 'Multiply the outcomes, do not add and double: ' + P.na + ' × ' + P.nb + ' = ' + ok + '.' }
      ], function () { return { t: String(P.na * P.nb + P.na), d: P.na + ' × ' + P.nb + ' = ' + ok + ' outcomes.' }; }),
      steps: ['First: ' + P.na + ' outcomes', 'Second: ' + P.nb + ' outcomes', P.na + ' × ' + P.nb + ' = ' + ok]
    };
  }
  function t7n5B(hard) {
    var n = pick([2, 3, 4]);
    var ok = n === 2 ? '4' : (n === 3 ? '8' : '16');
    var W = { 2: 'Two', 3: 'Three', 4: 'Four' }[n];
    return {
      idea: 't7n5-two-coins',
      q: W + ' coins are flipped.<br><b>How many outcomes are possible?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '2', d: 'That is one coin. Each extra coin doubles the outcomes: 2^' + n + ' = ' + ok + '.' },
        { t: String(n + 1), d: 'Count every order, not just how many heads: ' + ok + ' outcomes.' },
        { t: String(n === 4 ? 8 : 6), d: 'Double each time, do not add: 2^' + n + ' = ' + ok + '.' }
      ], function () { return { t: String(n * n), d: '2^' + n + ' = ' + ok + ' outcomes.' }; }),
      steps: ['Each coin: 2 outcomes', n + ' coins: 2 × 2' + (n >= 3 ? ' × 2' : '') + (n === 4 ? ' × 2' : ''), '2^' + n + ' = ' + ok]
    };
  }
  function t7n5C(hard) {
    var spin = pick([4, 5, 6, 8]);
    var ok = String(6 * spin);
    return {
      idea: 't7n5-die-spinner',
      q: 'You roll a die and spin a spinner with <b>' + spin + ' equal parts</b>.<br><b>How many outcomes are possible?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(6 + spin), d: 'Multiply, do not add: 6 × ' + spin + ' = ' + ok + '.' },
        { t: String(spin), d: 'That is the spinner alone. 6 × ' + spin + ' = ' + ok + '.' },
        { t: '6', d: 'That is the die alone. 6 × ' + spin + ' = ' + ok + '.' }
      ], function () { return { t: String(6 * spin + spin), d: '6 × ' + spin + ' = ' + ok + '.' }; }),
      steps: ['Die: 6 outcomes', 'Spinner: ' + spin + ' outcomes', '6 × ' + spin + ' = ' + ok]
    };
  }
  function t7n5D(hard) {
    var breads = pick([2, 3, 4]), fills = pick([3, 4, 5]);
    var ok = String(breads * fills);
    return {
      idea: 't7n5-sandwich',
      q: 'A shop sells <b>' + breads + ' kinds of bread</b> and <b>' + fills + ' kinds of filling</b>.<br><b>How many different sandwiches can you make?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(breads + fills), d: 'Multiply, do not add: ' + breads + ' × ' + fills + ' = ' + ok + '.' },
        { t: String(breads), d: 'Each bread can take any filling: ' + breads + ' × ' + fills + ' = ' + ok + '.' },
        { t: String(fills), d: 'Each filling can go with any bread: ' + breads + ' × ' + fills + ' = ' + ok + '.' }
      ], function () { return { t: String(breads * fills + breads), d: breads + ' × ' + fills + ' = ' + ok + '.' }; }),
      steps: ['Breads: ' + breads, 'Fillings: ' + fills, breads + ' × ' + fills + ' = ' + ok]
    };
  }
  function t7n5E(hard) {
    var k = pick([4, 5, 6, 7, 8, 9, 10]);
    var cnt = { 4: 3, 5: 4, 6: 5, 7: 6, 8: 5, 9: 4, 10: 3 }[k];
    var ok = String(cnt);
    return {
      idea: 't7n5-sum-seven',
      q: 'Two dice are rolled.<br><b>How many outcomes give a total of ' + k + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(k), d: 'The total is not the count. List the pairs that add to ' + k + ' — there are ' + cnt + '.' },
        { t: String(cnt + 1), d: 'Count the pairs again, including both orders — there are ' + cnt + '.' },
        { t: String(36 - cnt), d: 'That is how many do NOT give ' + k + '. There are 36 outcomes in all.' }
      ], function () { return { t: String(cnt - 1), d: 'List every pair that adds to ' + k + ': there are ' + cnt + ' of them.' }; }),
      steps: ['List every pair that adds to ' + k, 'Count them, and count both orders', 'That is ' + cnt + ' outcomes']
    };
  }
  function t7n5F(hard) {
    var side = pick(['heads', 'tails']);
    var cond = pick([{ n: 'an even number', list: [2, 4, 6] }, { n: 'an odd number', list: [1, 3, 5] }, { n: 'a number greater than 4', list: [5, 6] }]);
    var ok = String(cond.list.length);
    return {
      idea: 't7n5-coin-die',
      q: 'You flip a coin and roll a die.<br><b>How many outcomes have ' + side + ' AND ' + cond.n + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '6', d: 'That is every face of the die. ' + side + ' is fixed, so only the faces that are ' + cond.n + ' count.' },
        { t: '12', d: 'That is all the outcomes (2 × 6). Only ' + ok + ' have ' + side + ' and ' + cond.n + '.' },
        { t: '2', d: 'The faces that are ' + cond.n + ' are ' + cond.list.join(', ') + ' — that is ' + ok + '.' }
      ], function () { return { t: String(cond.list.length + 1), d: cond.list.join(', ') + ' — that is ' + ok + ' outcomes.' }; }),
      steps: [side + ' is fixed', 'Faces that are ' + cond.n + ': ' + cond.list.join(', '), 'So ' + ok + ' outcomes']
    };
  }
  moreIdeas(LbyCode(T7, '7-5').gen, [t7n5A, t7n5B, t7n5C, t7n5D, t7n5E, t7n5F]);

  /* ---- 7-6 ---- */
  function t7n6A(hard) {
    var a = pick([0.4, 0.5, 0.2, 0.3]), b = pick([0.5, 0.4, 0.6]);
    var ok = String(Math.round(a * b * 100) / 100);
    return {
      idea: 't7n6-multiply-decimals',
      q: 'A and B are independent. P(A) = <b>' + a + '</b> and P(B) = <b>' + b + '</b>.<br><b>What is P(A and B)?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round((a + b) * 100) / 100), d: 'For independent events multiply, do not add: ' + a + ' × ' + b + ' = ' + ok + '.' },
        { t: String(a), d: 'Both events must happen: ' + a + ' × ' + b + ' = ' + ok + '.' },
        { t: String(Math.round((a - b) * 100) / 100), d: 'Multiply: ' + a + ' × ' + b + ' = ' + ok + '.' }
      ], function () { return { t: String(Math.round(a * b * 100) / 100 + 0.1), d: a + ' × ' + b + ' = ' + ok + '.' }; }),
      steps: ['Independent events: multiply the probabilities', a + ' × ' + b + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n6B(hard) {
    var n = pick([2, 3]), face = pick(['heads', 'tails']);
    var ok = n === 2 ? '1/4' : '1/8';
    var ws = n === 2
      ? [{ t: '1/2', d: 'That is one coin. Multiply both: 1/2 × 1/2 = 1/4.' },
         { t: '1/3', d: 'The outcomes are HH, HT, TH, TT, so 1 out of 4.' },
         { t: '2/4', d: 'Only HH works: 1/2 × 1/2 = 1/4.' }]
      : [{ t: '1/4', d: 'Three coins, not two: 1/2 × 1/2 × 1/2 = 1/8.' },
         { t: '1/6', d: 'There are 8 outcomes, not 6: 1/2 × 1/2 × 1/2 = 1/8.' },
         { t: '3/8', d: 'Only one of the 8 outcomes is all ' + face + '.' }];
    return {
      idea: 't7n6-two-coins',
      q: (n === 2 ? 'Two' : 'Three') + ' fair coins are flipped.<br><b>What is the probability of ' + (n === 2 ? 'two ' : 'three ') + face + '?</b>',
      ok: ok,
      wrong: fill3(ok, ws, function () { return { t: n === 2 ? '1/8' : '1/4', d: 'Multiply 1/2 once for each coin.' }; }),
      steps: ['P(' + face + ') on one coin = 1/2', (n === 2 ? '1/2 × 1/2 = 1/4' : '1/2 × 1/2 × 1/2 = 1/8'), 'Answer: ' + ok]
    };
  }
  function t7n6C(hard) {
    var f = pick([1, 2, 3, 4, 5, 6]);
    var ok = '1/36';
    return {
      idea: 't7n6-double-six',
      q: 'A die is rolled twice.<br><b>What is the probability of a ' + f + ' and then another ' + f + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1/6', d: 'That is one roll. Both rolls count: 1/6 × 1/6 = 1/36.' },
        { t: '2/6', d: 'Multiply, do not add: 1/6 × 1/6 = 1/36.' },
        { t: '1/12', d: '6 × 6 = 36 outcomes, and only one is 6 then 6.' }
      ], function () { return { t: '1/18', d: '1/6 × 1/6 = 1/36.' }; }),
      steps: ['P(6) on one roll = 1/6', '1/6 × 1/6 = 1/36', 'Answer: 1/36']
    };
  }
  function t7n6D(hard) {
    var C = pick([
      { a: '1/2', b: '1/3', ok: '1/6', sum: '5/6', w1: '2/5', w2: '1/5' },
      { a: '1/2', b: '1/4', ok: '1/8', sum: '3/4', w1: '2/6', w2: '1/6' },
      { a: '1/3', b: '1/3', ok: '1/9', sum: '2/3', w1: '2/6', w2: '1/6' },
      { a: '1/4', b: '1/2', ok: '1/8', sum: '3/4', w1: '1/6', w2: '2/8' },
      { a: '1/2', b: '1/5', ok: '1/10', sum: '7/10', w1: '2/7', w2: '1/7' }
    ]);
    return {
      idea: 't7n6-fractions',
      q: 'A and B are independent. P(A) = <b>' + C.a + '</b> and P(B) = <b>' + C.b + '</b>.<br><b>What is P(A and B)?</b>',
      ok: C.ok,
      wrong: fill3(C.ok, [
        { t: C.sum, d: 'Multiply, do not add: ' + C.a + ' × ' + C.b + ' = ' + C.ok + '.' },
        { t: C.w1, d: 'Multiply the fractions: ' + C.a + ' × ' + C.b + ' = ' + C.ok + '.' },
        { t: C.w2, d: 'Both must happen, so multiply: ' + C.a + ' × ' + C.b + ' = ' + C.ok + '.' }
      ], function () { return { t: C.a, d: C.a + ' × ' + C.b + ' = ' + C.ok + '.' }; }),
      steps: ['Multiply: ' + C.a + ' × ' + C.b, 'Multiply the tops, then the bottoms', 'Answer: ' + C.ok]
    };
  }
  function t7n6E(hard) {
    var ok = 'Yes — one does not change the other';
    return {
      idea: 't7n6-independent-check',
      q: 'You roll a die and flip a coin.<br><b>Are the two events independent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — both are random', d: 'Being random does not stop them being independent. The die result does not change the coin.' },
        { t: 'No — they happen at the same time', d: 'Happening together is fine. Independence means one does not change the other.' },
        { t: 'Only if the coin is fair', d: 'Fairness is not the point. The die does not affect the coin.' }
      ], function () { return { t: 'No — the die has more outcomes', d: 'Different numbers of outcomes do not matter. The events do not affect each other.' }; }),
      steps: ['The die result does not change the coin result', 'So the events do not affect each other', 'They are independent']
    };
  }
  moreIdeas(LbyCode(T7, '7-6').gen, [t7n6A, t7n6B, t7n6C, t7n6D, t7n6E]);

  /* ---- 7-7 ---- */
  function t7n7A(hard) {
    var trials = pick([60, 120, 180, 240]);
    var ok = String(trials / 6);
    return {
      idea: 't7n7-expected-successes',
      q: 'A die is used to simulate an event with probability <b>1/6</b>.<br>You run <b>' + trials + ' trials</b>.<br><b>About how many successes do you expect?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(trials), d: 'That is every trial. Only 1 in 6 succeeds: ' + trials + ' ÷ 6 = ' + ok + '.' },
        { t: String(trials / 3), d: 'The probability is 1/6, not 1/3: ' + trials + ' ÷ 6 = ' + ok + '.' },
        { t: '6', d: 'Multiply: ' + trials + ' × 1/6 = ' + ok + '.' }
      ], function () { return { t: String(trials / 6 + 6), d: trials + ' × 1/6 = ' + ok + '.' }; }),
      steps: ['Expected = trials × probability', trials + ' × 1/6 = ' + ok, 'Answer: about ' + ok]
    };
  }
  function t7n7B(hard) {
    var p = pick([20, 25, 30, 40, 60, 75]);
    var ok = 'A whole number from 1 to 100, success if it is ' + p + ' or less';
    return {
      idea: 't7n7-choose-model',
      q: 'Which simulation models an event with probability <b>' + p + '%</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A random whole number from 1 to ' + p + ', success on every one', d: 'That makes every trial a success. Use 1 to 100 and count ' + p + ' of them.' },
        { t: 'A coin flip, with heads counted as success and nothing else', d: 'A coin gives 50%, not ' + p + '%.' },
        { t: 'A die showing a 6, which happens about one time in six', d: 'That is 1/6 ≈ 17%, not ' + p + '%.' }
      ], function () { return { t: 'A random number from 1 to 6', d: '1 to 6 gives 1/6. Use 1 to 100 with ' + p + ' successes.' }; }),
      steps: [p + '% means ' + p + ' out of 100', 'Use a random number from 1 to 100', 'Success if the number is ' + p + ' or less']
    };
  }
  function t7n7C(hard) {
    var trials = pick([50, 60, 80, 100]), hits = Math.round(trials * pick([0.2, 0.3, 0.4]));
    var ok = String(Math.round((hits / trials) * 100) / 100);
    return {
      idea: 't7n7-estimate',
      q: 'A simulation gives <b>' + hits + ' successes</b> in <b>' + trials + ' trials</b>.<br><b>What probability does it estimate?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(hits), d: 'Divide by the trials: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(Math.round((trials / hits) * 100) / 100), d: 'Divide successes by trials: ' + hits + ' ÷ ' + trials + ' = ' + ok + '.' },
        { t: String(trials), d: 'That is the number of trials. The estimate is ' + ok + '.' }
      ], function () { return { t: String(Math.round((hits / trials) * 100) / 100 + 0.05), d: hits + ' ÷ ' + trials + ' = ' + ok + '.' }; }),
      steps: ['Estimate = successes ÷ trials', hits + ' ÷ ' + trials + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n7D(hard) {
    var ok = 'The estimate gets closer to the real probability';
    return {
      idea: 't7n7-why-many-trials',
      q: 'Why should a simulation use <b>many trials</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'It makes the simulation run much faster', d: 'More trials take longer. They are used because the estimate gets closer to the truth.' },
        { t: 'It slowly changes the real probability itself', d: 'The real probability never changes. More trials give a better estimate of it.' },
        { t: 'It removes any need for a model at all', d: 'A model is still needed. More trials only improve the estimate.' }
      ], function () { return { t: 'It makes the answer exact', d: 'More trials make the estimate closer, not exact.' }; }),
      steps: ['Each trial is random', 'With few trials the estimate changes a lot', 'Many trials bring it close to the real probability']
    };
  }
  function t7n7E(hard) {
    var T = pick([
      { p: '1/2', ok: 'A random whole number 1 or 2, success on 1', w: ['A random whole number from 1 to 6', 'A random whole number from 1 to 3', 'A random whole number from 1 to 100, success on 50'], fb: 'A random number from 1 to 10' },
      { p: '1/4', ok: 'A random whole number from 1 to 4, success on 1', w: ['A random whole number from 1 to 6', 'A random whole number from 1 to 3', 'A random whole number from 1 to 100, success on 50'], fb: 'A random number from 1 to 2' },
      { p: '1/5', ok: 'A random whole number from 1 to 5, success on 1', w: ['A random whole number from 1 to 6', 'A random whole number from 1 to 3', 'A random whole number from 1 to 100, success on 50'], fb: 'A random number from 1 to 10' },
      { p: '1/10', ok: 'A random whole number from 1 to 10, success on 1', w: ['A random whole number from 1 to 6', 'A random whole number from 1 to 3', 'A random whole number from 1 to 100, success on 50'], fb: 'A random number from 1 to 5' }
    ]);
    return {
      idea: 't7n7-coin-model',
      q: 'Which simulation models an event with probability <b>' + T.p + '</b>?',
      ok: T.ok,
      wrong: fill3(T.ok, [
        { t: T.w[0], d: 'That gives 1/6, not ' + T.p + '.' },
        { t: T.w[1], d: 'That gives 1/3, not ' + T.p + '.' },
        { t: T.w[2], d: 'That gives 1/100, not ' + T.p + '.' }
      ], function () { return { t: T.fb, d: 'You need ' + T.p + ' of the outcomes to count as success.' }; }),
      steps: ['The simulation must give the same probability', 'Model: ' + T.ok, 'So the chance matches ' + T.p]
    };
  }
  moreIdeas(LbyCode(T7, '7-7').gen, [t7n7A, t7n7B, t7n7C, t7n7D, t7n7E]);
  function t7n6F(hard) {
    var a = pick([0.6, 0.5, 0.4, 0.3]), b = pick([0.5, 0.4, 0.2]);
    var ok = String(Math.round(a * b * 100) / 100);
    return {
      idea: 't7n6-both-happen',
      q: 'Two independent events have probabilities <b>' + a + '</b> and <b>' + b + '</b>.<br><b>What is the probability that both happen?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round((a + b) * 100) / 100), d: 'Multiply for "both": ' + a + ' × ' + b + ' = ' + ok + '.' },
        { t: String(a), d: 'Both must happen, so multiply: ' + a + ' × ' + b + ' = ' + ok + '.' },
        { t: String(Math.round((1 - a * b) * 100) / 100), d: 'That is the probability that not both happen. Both = ' + ok + '.' }
      ], function () { return { t: String(Math.round(a * b * 100) / 100 + 0.1), d: a + ' × ' + b + ' = ' + ok + '.' }; }),
      steps: ['Independent events: multiply', a + ' × ' + b + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t7n6G(hard) {
    var den = pick([4, 5, 3, 2]);
    var ok = '1/' + (den * den);
    return {
      idea: 't7n6-twice-same',
      q: 'A spinner lands on red <b>1/' + den + '</b> of the time. You spin it twice.<br><b>What is the probability of red and then red?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1/' + den, d: 'That is one spin. Multiply both: 1/' + den + ' × 1/' + den + ' = 1/' + (den * den) + '.' },
        { t: '2/' + den, d: 'Multiply, do not add: 1/' + den + ' × 1/' + den + ' = 1/' + (den * den) + '.' },
        { t: '1/' + (2 * den), d: 'Multiply the tops and the bottoms: 1 × 1 = 1 and ' + den + ' × ' + den + ' = ' + (den * den) + '.' }
      ], function () { return { t: '1/' + (den * den + 1), d: '1/' + den + ' × 1/' + den + ' = 1/' + (den * den) + '.' }; }),
      steps: ['Both spins are independent', '1/' + den + ' × 1/' + den + ' = 1/' + (den * den), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T7, '7-6').gen, [t7n6F, t7n6G]);

  hook();
})();
