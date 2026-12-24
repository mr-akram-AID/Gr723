/* singular when the amount is exactly 1 */
function cupWord(v) { return String(v) === '1' ? ' cup' : ' cups'; }
/* ============================================================
   AID Mathematics Academy · Grade 7 — t1.js
   Topic 1 · Integer and Rational Number Operations
   الدروس 1-1 → 1-10 (متطابقة مع enVision 2024)
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T1);
  }

  /* ─── أدوات ─── */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function n2s(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function sgn() { return Math.random() < 0.5 ? -1 : 1; }
  /* مجموع مُعلَّم: كل عدد سالب بين قوسين، مثل 9 + (−9) */
  function addn() {
    var p = [], i;
    for (i = 0; i < arguments.length; i++) { var v = arguments[i]; p.push(v < 0 ? '(' + n2s(v) + ')' : n2s(v)); }
    return p.join(' + ');
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function frac(n, d) {
    var s = n < 0 ? '−' : '';
    n = Math.abs(n); d = Math.abs(d);
    var g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return s + n;
    return s + n + '/' + d;
  }
  function dec2(n) { return (n < 0 ? '−' : '') + Math.abs(n).toFixed(2).replace(/0$/, ''); }
  function dec1(n) { return (n < 0 ? '−' : '') + Math.abs(n).toFixed(1); }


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
  /* يضمن 3 اختيارات غلط مختلفة عن الصحيح — بالشكل وبالقيمة — ولها حد أقصى ضد أي تكرار لا نهائي */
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
    var bump = 2;
    while (out.length < 3 && bump < 12) {
      var alt = String(ok).replace(/[0-9]+/g, function (n) { return String(parseInt(n, 10) + bump); });
      if (!seen[alt] && !seen[vkey(alt)]) { seen[alt] = 1; seen[vkey(alt)] = 1; out.push({ t: alt, d: 'The answer is ' + ok + '. Read the steps again.' }); }
      bump++;
    }
    return out;
  }

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function n1(v) { return Math.round(v * 100) / 100; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }

  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }

  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }

  var T1 = {
    id: 't1', num: 1, icon: '🧮', color: '#0d9488',
    title: 'Integer and Rational Number Operations',
    sub: 'Integers, rational numbers, adding, subtracting, multiplying and dividing',
    lessons: []
  };


  /* ═══════════ 1-1 Relate Integers and Their Opposites ═══════════ */
  T1.lessons.push({
    id: 't1la', code: '1-1', video: '00ZbaGqUo0w', title: 'Relate Integers and Their Opposites',
    sub: 'Opposites · absolute value · comparing and ordering integers',
    calc: false,
    hintA: '🧭 Opposites are two numbers the same distance from 0, on different sides: 5 and −5.',
    hintB: '👣 Absolute value means the distance from 0, so it is never negative: |−7| = 7.',
    hintC: '🗺️ On a number line the number further right is bigger. For negatives, that is the one closer to 0.',
    guide: {
      key: 'Integers are the whole numbers and their opposites: … −3, −2, −1, 0, 1, 2, 3 … The opposite of a number is the same distance from 0, on the other side. The absolute value |n| is that distance, so it is never negative.',
      rules: [
        { h: 'OPPOSITE', b: 'the same distance from 0, other side · opposite of −5 is 5' },
        { h: 'OPPOSITE OF 0', b: '0 (it is its own opposite)' },
        { h: 'ABSOLUTE VALUE', b: '|n| = distance from 0 · always ≥ 0' },
        { h: 'COMPARING', b: 'further right is greater · −2 > −7' },
        { h: 'DOUBLE NEGATIVE', b: 'the opposite of −8 is 8, written −(−8) = 8' }
      ],
      steps: [
        'Put the number on a number line first.',
        'The line shows two things at once: which side of 0 the number is on, and how far away it is.',
        'For the opposite, start at 0 and move the same distance to the other side.',
        'Only the sign changes, so the opposite of −5 is 5.',
        'For absolute value, keep the distance and drop the sign, because |n| means how far n is from 0. So |−7| = 7.',
        'If the number is 0, stop there: 0 is its own opposite and |0| = 0.',
        'To compare two numbers, look for the one further right.',
        'On the negative side that is the number closer to 0, so −2 > −7.',
        'Write the answer, then check it: the number and its opposite must be the same distance from 0.',
      ],
      ex: [
        { t: 'Opposite and absolute value of −9', s: [
          '−9 sits 9 steps to the left of 0, so its distance from 0 is 9.',
          'The opposite is the same 9 steps on the other side: 9.',
          'The absolute value keeps the distance and drops the sign: |−9| = 9.',
          'Check: −9 and 9 are both 9 steps from 0, so both answers fit.',
        ] },
        { t: 'Compare −4 and −11', s: [
          '−4 is 4 steps left of 0. −11 is 11 steps left of 0.',
          'Further left means smaller, so −11 is the smaller number.',
          'That leaves −4 as the greater one: −4 > −11.',
          'Check: −4 is closer to 0, and on the negative side closer to 0 is greater.',
        ] },
      ],
      try: ['What is the opposite of 6?', 'What is |−15|?', 'Which is greater, −8 or −3?'],
      tryAns: ['−6', '15', '−3']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var v = ri(2, 15), sg = sgn();
          var ok = n2s(-sg * v);
          return {
            q: 'What is the <b>opposite</b> of ' + n2s(sg * v) + '?',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(sg * v), d: 'That is the number itself. The opposite is on the other side of 0.' },
              { t: String(v + 1), d: 'The opposite keeps the same distance from 0: ' + n2s(sg * v) + ' is ' + v + ' away, so the opposite is ' + n2s(-sg * v) + '.' },
              { t: n2s(sg * (v + 1)), d: 'You stayed on the same side of 0 and moved one step. The opposite is the same distance on the OTHER side: ' + n2s(-sg * v) + '.' }
            ], function () { return { t: n2s(-sg * (v + 2)), d: 'Same distance from 0, other side: ' + n2s(-sg * v) + '.' }; }),
            steps: ['The number is ' + v + ' away from 0', 'The opposite is the same distance on the other side', 'Answer: ' + ok],
            fig: fig({ k: 'numberLine', a: { min: -18, max: 18, marks: [{ v: sg * v, label: n2s(sg * v) }] } })
          };
        }
        if (kind === 2) {
          var v2 = ri(3, 20), sg2 = sgn();
          var ok2 = String(v2);
          return {
            q: 'What is <b>|' + n2s(sg2 * v2) + '|</b> ?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: n2s(sg2 * v2), d: 'Absolute value is a distance, so it is never negative.' },
              { t: String(2 * v2), d: 'You doubled the distance. The distance from 0 to ' + n2s(sg2 * v2) + ' is ' + v2 + '.' },
              { t: String(v2 + 1), d: 'Count how far ' + n2s(sg2 * v2) + ' is from 0: ' + v2 + '.' }
            ], function () { return { t: String(v2 + 3), d: 'Distance from 0 is ' + v2 + ', so |' + n2s(sg2 * v2) + '| = ' + v2 + '.' }; }),
            steps: ['Absolute value = distance from 0', n2s(sg2 * v2) + ' is ' + v2 + ' units from 0', '|' + n2s(sg2 * v2) + '| = ' + v2]
          };
        }
        var a = -ri(2, 12), b = -ri(13, 20);
        if (Math.random() < 0.5) { var t2 = a; a = b; b = t2; }
        var ok3 = n2s(a > b ? a : b);
        return {
          q: 'Which is <b>greater</b>: ' + n2s(a) + ' or ' + n2s(b) + '?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: n2s(a > b ? b : a), d: 'On a number line the greater number is further RIGHT — for negatives that is the one closer to 0.' },
            { t: 'They are equal', d: 'They are at different distances from 0, so one is greater.' },
            { t: n2s(Math.abs(a > b ? b : a)), d: 'That is a positive number, but both numbers here are negative.' }
          ], function () { return { t: n2s((a > b ? b : a) - 1), d: 'The number closer to 0 on the negative side is greater.' }; }),
          steps: ['Plot both numbers', n2s(Math.max(a, b)) + ' is further right', 'So ' + ok3 + ' is greater'],
          fig: fig({ k: 'numberLine', a: { min: -22, max: 2, marks: [{ v: a, label: n2s(a) }, { v: b, label: n2s(b) }] } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var x = -ri(2, 9), y = -ri(10, 16), z = ri(1, 9);
          var arr = [x, y, z].sort(function (p, q) { return p - q; });
          var ok = arr.map(n2s).join(', ');
          return {
            q: 'Order these integers from <b>least to greatest</b>: ' + n2s(x) + ', ' + n2s(y) + ', ' + n2s(z) + '.<br><b>Which order is correct?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: arr.slice().reverse().map(n2s).join(', '), d: 'That is greatest to least. Least means the furthest LEFT on the number line.' },
              { t: [x, y, z].map(n2s).join(', '), d: 'Check the two negatives: the one further from 0 is smaller.' },
              { t: arr.slice().sort(function (p, q) { return Math.abs(p) - Math.abs(q); }).map(n2s).join(', '), d: 'Do not order by absolute value — order by position on the number line.' }
            ], function () { return { t: arr.slice().sort(function (p, q) { return Math.abs(q) - Math.abs(p); }).map(n2s).join(', '), d: 'Least to greatest: ' + ok }; }),
            steps: ['Negatives come first, and the one furthest from 0 is the smallest', 'Then the positive number', 'Order: ' + ok],
            fig: fig({ k: 'numberLine', a: { min: -20, max: 12, marks: [{ v: x, label: n2s(x) }, { v: y, label: n2s(y) }, { v: z, label: n2s(z) }] } })
          };
        }
        if (kind === 2) {
          var a = ri(2, 15), b = ri(2, 15);
          var ok2 = String(a + b);
          return {
            q: 'What is <b>|−' + a + '| + |' + b + '|</b> ?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: n2s(-a + b), d: 'The bars are absolute value: |−' + a + '| = ' + a + ', so the sum is positive.' },
              { t: n2s(-(a + b)), d: 'Both absolute values are positive, so their sum is positive.' },
              { t: String(Math.abs(a - b)), d: 'The bars do not mean subtract — find each distance from 0 and ADD.' }
            ], function () { return { t: String(a + b + 2), d: '|−' + a + '| = ' + a + ' and |' + b + '| = ' + b + ', so the sum is ' + (a + b) + '.' }; }),
            steps: ['|−' + a + '| = ' + a, '|' + b + '| = ' + b, a + ' + ' + b + ' = ' + (a + b)],
            fig: fig({ k: 'numberLine', a: { min: -(a + 2), max: b + 2, spans: [{ from: -a, to: 0 }] } })
          };
        }
        var v = ri(2, 12), sg = sgn();
        return {
          q: 'Drag the marker to <b>' + n2s(sg * v) + '</b> on the number line, then press Check.',
          ok: n2s(sg * v),
          wrong: [
            { t: n2s(-sg * v), d: 'That is the opposite. You need ' + n2s(sg * v) + '.' },
            { t: '0', d: '0 is the middle. Count ' + v + ' ticks to the ' + (sg < 0 ? 'left' : 'right') + '.' },
            { t: n2s(sg * (v + 2)), d: 'Count carefully: ' + v + ' ticks from 0, not ' + (v + 2) + '.' }
          ],
          steps: ['Start at 0', 'Move ' + v + ' ticks to the ' + (sg < 0 ? 'left (negative)' : 'right (positive)'), 'Stop at ' + n2s(sg * v)],
          inter: { kind: 'numberLine', min: -12, max: 12, step: 1, answer: sg * v, help: 'Drag the marker, then press Check.', why: 'Count from 0: ' + v + ' ticks to the ' + (sg < 0 ? 'left' : 'right') + '.' }
        };
      }
    }
  });

  /* ─── 1-1 أفكار إضافية ─── */
  function t1l1A(hard) {
    var a = -ri(2, hard ? 15 : 9), b = ri(2, hard ? 12 : 9);
    if (Math.abs(a) === Math.abs(b)) { a = a - 1; }
    var far = Math.abs(a) > Math.abs(b) ? a : b, near = Math.abs(a) > Math.abs(b) ? b : a;
    var ok = n2s(far) + ' — it is ' + Math.abs(far) + ' away from 0';
    return {
      idea: 't1l1-far',
      q: 'Which number is <b>farther from 0</b>: ' + n2s(a) + ' or ' + n2s(b) + '?',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(near) + ' — it is ' + Math.abs(near) + ' away from 0', d: 'Distance from 0 is the absolute value: |' + n2s(far) + '| = ' + Math.abs(far) + ' and |' + n2s(near) + '| = ' + Math.abs(near) + '.' },
        { t: n2s(far) + ' — it is bigger because it has the minus sign', d: 'A minus sign does not make a number farther from 0. Compare the absolute values.' },
        { t: 'They are the same distance from 0', d: '|' + n2s(a) + '| = ' + Math.abs(a) + ' and |' + n2s(b) + '| = ' + Math.abs(b) + '.' }
      ], function () { return { t: n2s(far) + ' — it is ' + (Math.abs(far) + 1) + ' away from 0', d: 'Count the units from 0: ' + Math.abs(far) + '.' }; }),
      steps: ['Absolute value = distance from 0', '|' + n2s(a) + '| = ' + Math.abs(a) + ' and |' + n2s(b) + '| = ' + Math.abs(b), n2s(far) + ' is farther from 0']
    };
  }
  function t1l1B(hard) {
    var v = ri(3, hard ? 40 : 12), unit = pick([['°C', 'temperature'], ['EGP', 'bank balance'], ['m', 'depth below sea level']]);
    var ok = unit[0] === '°C' ? v + '°C above zero' : (unit[0] === 'EGP' ? 'EGP ' + v + ' in the account' : v + ' m above sea level');
    return {
      idea: 't1l1-opposite-mean',
      q: 'A ' + unit[1] + ' is recorded as <b>' + n2s(-v) + ' ' + unit[0] + '</b>.<br><b>What does the OPPOSITE of that number mean?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(-v) + ' ' + unit[0] + ' again', d: 'The opposite of a negative number is positive: −(' + n2s(-v) + ') = ' + v + '.' },
        { t: '0 ' + unit[0], d: 'Zero is not the opposite — the opposite is the same distance on the other side of 0.' },
        { t: (v * 2) + ' ' + unit[0], d: 'The opposite keeps the same distance from 0, just the other sign: ' + v + ' ' + unit[0] + '.' }
      ], function () { return { t: (v + 1) + ' ' + unit[0] + ' more than the opposite', d: 'The opposite of ' + n2s(-v) + ' is ' + v + '.' }; }),
      steps: ['The number is ' + n2s(-v), 'Opposite means change the sign: ' + v, 'Meaning: ' + ok]
    };
  }
  function t1l1C(hard) {
    var v = ri(3, hard ? 20 : 9);
    var ok = n2s(-v) + ' and ' + v;
    return {
      idea: 't1l1-pair',
      q: 'Which pair of numbers are <b>opposites</b>?<br>One of the numbers in the pair is <b>' + n2s(-v) + '</b>.',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(-v) + ' and ' + n2s(-v), d: 'Opposites have different signs and the same distance from 0.' },
        { t: n2s(-v) + ' and 0', d: 'The opposite of ' + n2s(-v) + ' is ' + v + ', not 0.' },
        { t: n2s(-v) + ' and ' + (v + 2), d: 'Opposites are the SAME distance from 0: ' + v + ' and ' + n2s(-v) + '.' }
      ], function () { return { t: n2s(-v) + ' and ' + (v + 1), d: 'The opposite of ' + n2s(-v) + ' is ' + v + '.' }; }),
      steps: ['Opposites are the same distance from 0 with different signs', n2s(-v) + ' is ' + v + ' units left of 0', 'So its opposite is ' + v]
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l1A, t1l1B, t1l1C]);

  /* ═══════════ 1-2 Understand Rational Numbers ═══════════ */
  T1.lessons.push({
    id: 't1lb', code: '1-2', video: 'q5y77O6AKko', title: 'Understand Rational Numbers',
    sub: 'Fractions and decimals · terminating or repeating · ordering rational numbers',
    calc: true,
    hintA: '🧭 A rational number is any number you can write as a fraction of two integers, like 3/4 or −0.5.',
    hintB: '👣 To change a fraction to a decimal, divide the top number by the bottom number.',
    hintC: '🗺️ To compare two numbers, write both in the same form: both fractions, or both decimals.',
    guide: {
      key: 'A rational number is any number you can write as a fraction a/b, where a and b are integers and b is not 0. Fractions, decimals that stop, and decimals that repeat are all rational numbers.',
      rules: [
        { h: 'RATIONAL', b: 'can be written as a fraction of integers' },
        { h: 'TERMINATING', b: 'the decimal stops: 3/8 = 0.375' },
        { h: 'REPEATING', b: 'the decimal repeats: 1/3 = 0.333…' },
        { h: 'NEGATIVE FRACTIONS', b: '−3/4 = −0.75 · the sign stays in front' },
        { h: 'COMPARE', b: 'same form first, then compare' }
      ],
      steps: [
        'Ask one question first: can the number be written as a fraction with whole numbers on top and bottom? If it can, it is rational.',
        'If you are given a fraction, divide the top by the bottom to reach its decimal form. 3 ÷ 4 = 0.75.',
        'Look at the decimal you get.',
        'If it stops, it is terminating.',
        'If it repeats forever, it is repeating.',
        'Both are rational.',
        'Keep the sign in front the whole way.',
        'Only the digits change when you divide, so −3/4 = −0.75.',
        'To compare two numbers, write both in the same form first: fractions with fractions, decimals with decimals.',
        'Then compare on a number line.',
        'The number further to the right is the greater one.',
      ],
      ex: [
        { t: 'Write −3/4 as a decimal', s: [
          'The fraction means 3 divided by 4.',
          '3 ÷ 4 = 0.75, and the decimal stops there, so it is terminating.',
          'The fraction is negative, so the decimal is negative too: −0.75.',
          'Check: 0.75 × 4 = 3, so the division is correct.',
        ] },
        { t: 'Is 0.6̅ rational?', s: [
          'The bar means the 6 repeats forever: 0.666…',
          'A repeating decimal still has a fraction form.',
          'Here it is 2/3, because 2 ÷ 3 = 0.666…',
          '2 and 3 are whole numbers, so 2/3 is a fraction of two integers.',
          'Answer: yes, it is rational.',
        ] },
      ],
      try: ['Write 5/8 as a decimal.', 'Is 0.25 rational?', 'Which is greater, 0.7 or 2/3?'],
      tryAns: ['0.625', 'Yes, 1/4', '0.7']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var d = pick([2, 4, 5, 8, 10]), n = ri(1, d - 1), sg = sgn();
          var val = n / d;
          var ok = (sg < 0 ? '−' : '') + String(Math.round(val * 1000) / 1000);
          return {
            q: 'Write <b>' + n2s(sg * n) + '/' + d + '</b> as a decimal.',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(n1(-sg * val)), d: 'The fraction is ' + (sg < 0 ? 'negative' : 'positive') + ', so the decimal is too.' },
              { t: (sg < 0 ? '−' : '') + String(Math.round(d / n * 1000) / 1000), d: 'Divide the numerator by the denominator: ' + n + ' ÷ ' + d + '.' },
              { t: (sg < 0 ? '−' : '') + n + '.' + d, d: 'Do not just put the two numbers side by side — divide.' }
            ], function () { return { t: n2s(n1(sg * (val + 0.1))), d: 'Divide the numerator by the denominator: ' + n + ' ÷ ' + d + ' = ' + val + '.' }; }),
            steps: ['Divide the numerator by the denominator', n + ' ÷ ' + d + ' = ' + val, 'Keep the sign: ' + ok]
          };
        }
        if (kind === 2) {
          var ok2 = 'Yes — it is a ratio of integers';
          return {
            q: 'Is <b>0.35</b> a rational number?',
            ok: ok2,
            wrong: [
              { t: 'No — only fractions are rational', d: 'Every terminating decimal is rational: 0.35 = 35/100 = 7/20.' },
              { t: 'No — it has a decimal point', d: 'A decimal point does not make a number irrational. Write it over a power of 10.' },
              { t: 'Only if it repeats', d: 'Repeating decimals are rational too, and so are terminating ones.' }
            ],
            steps: ['0.35 means 35 hundredths', '35/100 = 7/20, a fraction of integers', 'So 0.35 is rational']
          };
        }
        var f = pick([[1, 2], [3, 4], [2, 5], [7, 10]]);
        var dec = f[0] / f[1];
        var other = n1(dec + pick([0.05, 0.1, -0.05, -0.1]));
        var ok3 = dec > other ? String(dec) : String(other);
        return {
          q: 'Which is <b>greater</b>: ' + f[0] + '/' + f[1] + ' or ' + other + '?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: ok3 === String(dec) ? String(other) : String(dec), d: 'Write the fraction as a decimal first: ' + f[0] + '/' + f[1] + ' = ' + dec + '.' },
            { t: 'They are equal', d: 'One is bigger: ' + dec + ' compared with ' + other + '.' },
            { t: ok3 === String(dec) ? 'Cannot tell without a calculator' : f[0] + '/' + f[1],
              d: ok3 === String(dec) ? 'You can tell: ' + f[0] + ' ÷ ' + f[1] + ' = ' + dec + ', and ' + dec + ' is bigger than ' + other + '.' : 'Compare values, not the way they look — ' + dec + ' vs ' + other + '.' }
          ], function () { return { t: String(n1(Math.max(dec, other) + 0.2)), d: 'Write the fraction as a decimal first: ' + f[0] + ' ÷ ' + f[1] + ' = ' + dec + ', then compare ' + dec + ' with ' + other + '.' }; }),
          steps: [f[0] + ' ÷ ' + f[1] + ' = ' + dec, 'Compare ' + dec + ' with ' + other, 'Greater: ' + ok3]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var rep = pick([[1, 3], [2, 3], [1, 6], [5, 9]]);
          var term = pick([[3, 8], [7, 20], [5, 4]]);
          var useRep = Math.random() < 0.5;
          var fr = useRep ? rep : term;
          var ok = useRep ? 'Repeating decimal' : 'Terminating decimal';
          return {
            q: 'When you write <b>' + fr[0] + '/' + fr[1] + '</b> as a decimal, what happens?',
            ok: ok,
            wrong: fill3(ok, [
              { t: useRep ? 'Terminating decimal' : 'Repeating decimal', d: fr[0] + ' ÷ ' + fr[1] + ' = ' + (fr[0] / fr[1]).toFixed(4) + '… — look at whether the division ever ends.' },
              { t: 'It is not a rational number', d: 'Every fraction of integers is rational.' },
              { t: 'It cannot be written as a decimal', d: 'Every fraction can be divided out into a decimal.' }
            ], function () { return { t: 'It becomes an integer', d: fr[0] + ' ÷ ' + fr[1] + ' does not give a whole number.' }; }),
            steps: ['Divide ' + fr[0] + ' by ' + fr[1], 'The decimal ' + (useRep ? 'never ends — a digit repeats' : 'stops after a few places'), 'So it is a ' + ok.toLowerCase()],
            fig: fig({ k: 'table', a: { head: ['Fraction', 'Decimal'], rows: [[fr[0] + '/' + fr[1], (fr[0] / fr[1]).toFixed(4) + (useRep ? '…' : '')]] } })
          };
        }
        if (kind === 2) {
          var arr = [-0.4, -0.5, -0.75];
          var ok2 = '−0.75, −0.5, −0.4';
          return {
            q: 'Order from <b>least to greatest</b>: −1/2, −0.4, −3/4.<br><b>Which order is correct?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: '−0.4, −0.5, −0.75', d: 'That is greatest to least. Least is furthest LEFT.' },
              { t: '−0.5, −0.75, −0.4', d: 'Compare the two negatives: −0.75 is further from 0, so it is smaller.' },
              { t: '−3/4, −1/2, −0.4 as written', d: 'That is the right order, but the answer must be written in one form.' }
            ], function () { return { t: '−0.75, −0.4, −0.5', d: 'Write all three as decimals: −0.5, −0.4, −0.75.' }; }),
            steps: ['−1/2 = −0.5 and −3/4 = −0.75', 'Negatives: the one furthest from 0 is smallest', 'Least to greatest: ' + ok2],
            fig: fig({ k: 'numberLine', a: { min: -1, max: 0, marks: [{ v: -0.75, label: '−0.75' }, { v: -0.5, label: '−0.5' }, { v: -0.4, label: '−0.4' }] } })
          };
        }
        var a = pick([[1, 4], [3, 5], [2, 3]]);
        var b = pick([[0.3], [0.6], [0.75]]);
        var av = a[0] / a[1], bv = b[0];
        var ok3 = av > bv ? 'greater than' : (av < bv ? 'less than' : 'equal to');
        return {
          q: 'Is <b>' + a[0] + '/' + a[1] + '</b> greater than, less than, or equal to <b>' + bv + '</b>?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: 'greater than', d: a[0] + ' ÷ ' + a[1] + ' = ' + n1(av) + ', and ' + n1(av) + (av > bv ? ' > ' : ' < ') + bv + '.' },
            { t: 'less than', d: a[0] + ' ÷ ' + a[1] + ' = ' + n1(av) + ', and ' + n1(av) + (av > bv ? ' > ' : ' < ') + bv + '.' },
            { t: 'equal to', d: n1(av) + ' and ' + bv + ' are different numbers.' },
            { t: 'It cannot be compared', d: 'Write the fraction as a decimal, then compare.' }
          ], function () { return { t: 'equal to', d: a[0] + '/' + a[1] + ' = ' + n1(av) + ', compare with ' + bv + '.' }; }),
          steps: [a[0] + ' ÷ ' + a[1] + ' ' + eqs(av), 'Compare ' + dx(av) + ' with ' + bv, a[0] + '/' + a[1] + ' is ' + ok3 + ' ' + bv]
        };
      }
    }
  });

  /* ─── 1-2 أفكار إضافية ─── */
  function t1l2A(hard) {
    /* decide which fraction terminates from the denominator alone: different thinking from dividing */
    var S = [
      { ok: '3/8', w: ['1/3', '2/9', '5/6'], why: '8 = 2 x 2 x 2, so 3/8 terminates' },
      { ok: '7/20', w: ['1/6', '5/12', '2/7'], why: '20 = 2 x 2 x 5, so 7/20 terminates' },
      { ok: '9/25', w: ['1/3', '7/12', '5/9'], why: '25 = 5 x 5, so 9/25 terminates' },
      { ok: '11/16', w: ['2/3', '5/6', '4/15'], why: '16 = 2 x 2 x 2 x 2, so 11/16 terminates' },
      { ok: '13/50', w: ['1/7', '5/18', '3/14'], why: '50 = 2 x 5 x 5, so 13/50 terminates' },
      { ok: '5/4', w: ['1/9', '2/15', '7/6'], why: '4 = 2 x 2, so 5/4 terminates' },
      { ok: '21/40', w: ['2/7', '3/11', '5/14'], why: '40 = 2 x 2 x 2 x 5, so 21/40 terminates' },
      { ok: '15/32', w: ['1/6', '4/9', '7/15'], why: '32 = 2 x 2 x 2 x 2 x 2, so 15/32 terminates' }
    ];
    var row = pick(S);
    var opts = [row.ok].concat(row.w);
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    return {
      idea: 't1l2-terminates',
      q: 'Which of these fractions has a decimal that <b>terminates</b> (stops)?<br><b>' + opts.join('</b> &nbsp; <b>') + '</b>',
      ok: row.ok,
      wrong: fill3(row.ok, row.w.map(function (t) { return { t: t, d: 'That denominator has a prime factor other than 2 or 5, so its decimal repeats.' }; }),
        function () { return { t: 'Every fraction terminates', d: 'Only fractions whose denominator is built from 2s and 5s terminate.' }; }),
      steps: ['Write each denominator in prime factors',
              'A decimal terminates only when the denominator uses 2s and 5s and nothing else',
              row.why, 'Answer: ' + row.ok]
    };
  }
  function t1l2D(hard) {
    /* ordering a mixed list of fractions and decimals: different thinking from converting one */
    var S = [
      { list: ['3/4', '0.6', '7/10'], ok: '0.6, 7/10, 3/4', why: '0.6 = 0.60, 7/10 = 0.70, 3/4 = 0.75' },
      { list: ['1/2', '0.45', '3/5'], ok: '0.45, 1/2, 3/5', why: '0.45, 0.50, 0.60' },
      { list: ['2/3', '0.7', '5/8'], ok: '5/8, 2/3, 0.7', why: '0.625, 0.666..., 0.70' },
      { list: ['4/5', '0.75', '7/8'], ok: '0.75, 4/5, 7/8', why: '0.75, 0.80, 0.875' },
      { list: ['1/4', '0.3', '2/7'], ok: '1/4, 2/7, 0.3', why: '0.25, 0.2857..., 0.30' },
      { list: ['5/6', '0.8', '9/10'], ok: '0.8, 5/6, 9/10', why: '0.80, 0.833..., 0.90' }
    ];
    var row = pick(S);
    var wrongs = [
      { t: row.list.slice().reverse().join(', '), d: 'That is the reverse order. Write each number as a decimal first.' },
      { t: row.list.join(', '), d: 'That is the order given in the question, not least to greatest.' },
      { t: row.list[1] + ', ' + row.list[0] + ', ' + row.list[2], d: 'Compare all three as decimals before ordering them.' }
    ];
    return {
      idea: 't1l2-order',
      q: 'Put these in order from <b>least to greatest</b>: <b>' + row.list.join('</b> &nbsp; <b>') + '</b>',
      ok: row.ok,
      wrong: fill3(row.ok, wrongs, function () { return { t: row.list[2] + ', ' + row.list[0] + ', ' + row.list[1], d: 'Write each one as a decimal, then order.' }; }),
      steps: ['Write every number as a decimal', row.why, 'Order them from smallest to largest', 'Answer: ' + row.ok]
    };
  }
  function t1l2B(hard) {
    var d = pick(hard ? [0.125, 0.375, 0.625, 0.875, 0.24] : [0.5, 0.25, 0.75, 0.2]);
    var den = d === 0.125 ? 8 : d === 0.375 ? 8 : d === 0.625 ? 8 : d === 0.875 ? 8 : d === 0.24 ? 25 : d === 0.2 ? 5 : 4;
    var num = Math.round(d * den);
    var ok = frac(num, den);
    return {
      idea: 't1l2-dec-to-frac',
      q: 'Write <b>' + d + '</b> as a fraction in simplest form.',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(num * 10, den * 10), d: 'That fraction is right but not in simplest form. Divide the top and bottom by their GCF.' },
        { t: frac(num, den * 10), d: 'Use the place value: ' + d + ' has ' + String(d).split('.')[1].length + ' decimal place(s), so the denominator is ' + den + '.' },
        { t: frac(num + 1, den), d: 'Count the digits: ' + d + ' = ' + num + '/' + den + ' before simplifying.' }
      ], function () { return { t: frac(num + 2, den), d: d + ' = ' + num + '/' + den + ' = ' + ok + '.' }; }),
      steps: [d + ' = ' + num + '/' + den, 'GCF of ' + num + ' and ' + den + ' is ' + gcd(num, den), 'Simplest form: ' + ok]
    };
  }
  function t1l2C(hard) {
    var pairs = hard ? [[-3, 4, -0.7], [-5, 8, -0.6], [-2, 3, -0.65]] : [[-1, 2, -0.4], [-3, 4, -0.7], [-1, 4, -0.2]];
    var pr = pick(pairs), n = pr[0], dd = pr[1], dec = pr[2];
    var fv = n / dd;
    var ok = fv > dec ? frac(n, dd) : String(dec);
    return {
      idea: 't1l2-neg-compare',
      q: 'Which is <b>greater</b>: ' + frac(n, dd) + ' or ' + String(dec) + '?',
      ok: ok,
      wrong: fill3(ok, [
        { t: fv > dec ? String(dec) : frac(n, dd), d: 'Write the fraction as a decimal: ' + frac(n, dd) + ' = ' + n1(fv) + '. On the left of 0, the number closer to 0 is greater.' },
        { t: 'They are equal', d: n1(fv) + ' is not ' + dec + '.' },
        { t: 'You cannot compare a fraction with a decimal', d: 'Write both in the same form: ' + frac(n, dd) + ' = ' + n1(fv) + '.' }
      ], function () { return { t: frac(n + 1, dd), d: frac(n, dd) + ' = ' + n1(fv) + ', and ' + n1(fv) + ' vs ' + dec + '.' }; }),
      steps: ['Write the fraction as a decimal: ' + frac(n, dd) + ' ' + eqs(fv), 'Compare ' + dx(fv) + ' with ' + dec, 'Both are negative — the one nearer 0 is greater']
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l2A, t1l2B, t1l2C, t1l2D]);

  /* ═══════════ 1-3 Add Integers ═══════════ */
  T1.lessons.push({
    id: 't1lc', code: '1-3', video: 'sK-vGUQ2ZZU', title: 'Add Integers',
    sub: 'Same and different signs · additive inverses · number-line model',
    calc: false,
    hintA: '🧭 Same signs: add and keep the sign. Different signs: subtract the smaller size from the bigger, then keep the sign of the bigger.',
    hintB: '👣 A number plus its opposite is 0: 7 + (−7) = 0.',
    hintC: '🗺️ On a number line, adding a negative moves left, and adding a positive moves right.',
    guide: {
      key: 'Same signs: add the two sizes and keep the sign. Different signs: subtract the smaller size from the bigger, then keep the sign of the bigger one.',
      rules: [
        { h: 'SAME SIGN', b: '(−4) + (−6) = −10 · 4 + 6 = 10' },
        { h: 'DIFFERENT SIGNS', b: '(−9) + 4 = −5 · the sign follows the larger absolute value' },
        { h: 'OPPOSITES', b: 'n + (−n) = 0' },
        { h: 'ADDING 0', b: 'n + 0 = n' },
        { h: 'NUMBER LINE', b: 'negative → move left · positive → move right' }
      ],
      steps: [
        'Read the two signs before you calculate anything.',
        'The signs decide which rule you use.',
        'Same signs: add the two distances from 0, then keep that shared sign. (−4) + (−6): 4 + 6 = 10, so −10.',
        'Different signs: subtract the smaller distance from the larger one, then keep the sign of the number that was further from 0. (−9) + 4: 9 − 4 = 5, and 9 is the larger, so −5.',
        'If the two numbers are opposites, stop early: they cancel and the answer is 0, because 7 + (−7) = 0.',
        'Check on a number line.',
        'Start at the first number and move right for a positive, left for a negative.',
      ],
      ex: [
        { t: '(−7) + 3', s: [
          'The signs are different, so subtract the distances: 7 − 3 = 4.',
          '7 is bigger than 3, and the 7 belongs to −7, so the answer takes the minus sign.',
          'Answer: −4.',
          'Check on the line: start at −7, move 3 steps right, and you land on −4.',
        ] },
        { t: '(−5) + (−8)', s: [
          'Both signs are minus, so add the distances: 5 + 8 = 13.',
          'Both numbers are negative, so the answer keeps the minus sign.',
          'Answer: −13.',
          'Check on the line: start at −5, move 8 steps left, and you land on −13.',
        ] },
      ],
      try: ['(−6) + 2', '(−9) + (−4)', '12 + (−12)'],
      tryAns: ['−4', '−13', '0']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 12), b = ri(2, 12), sa = sgn(), sb = sgn();
          var sum = sa * a + sb * b;
          var ok = n2s(sum);
          return {
            q: '(' + n2s(sa * a) + ') + ' + (sb < 0 ? '(' + n2s(sb * b) + ')' : b) + ' = ?',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(sa * a + b), d: 'Watch the second sign: it is ' + n2s(sb * b) + '. ' + (sa * sb < 0 ? 'Different signs → subtract the absolute values.' : 'Same signs → add the absolute values.') },
              { t: n2s(-sum), d: 'The sign follows the number with the larger absolute value: ' + (Math.abs(sa * a) > Math.abs(sb * b) ? n2s(sa * a) : n2s(sb * b)) + '.' },
              { t: n2s(sa * a - b), d: 'Careful with the sign of ' + n2s(sb * b) + '.' }
            ], function () { return { t: n2s(sum + 2), d: 'Add ' + n2s(sa * a) + ' and ' + n2s(sb * b) + ' with the sign rule — the answer is ' + ok + '. Check whether the signs are the same or different.' }; }),
            steps: [
              (sa * sb > 0 ? 'Same signs → add: ' + a + ' + ' + b + ' = ' + (a + b) : 'Different signs → subtract: ' + Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + Math.abs(a - b)),
              'The sign follows ' + (Math.abs(sa * a) > Math.abs(sb * b) ? n2s(sa * a) : (Math.abs(sa * a) === Math.abs(sb * b) ? '0 (opposites)' : n2s(sb * b))),
              'Answer: ' + ok
            ],
            fig: fig({ k: 'numberLine', a: { min: -26, max: 14, marks: [{ v: sa * a, label: n2s(sa * a) }, { v: sum, label: ok }] } })
          };
        }
        if (kind === 2) {
          var v = ri(3, 18), sg = sgn();
          var ok2 = '0';
          return {
            q: '(' + n2s(sg * v) + ') + (' + n2s(-sg * v) + ') = ?',
            ok: ok2,
            wrong: [
              { t: n2s(sg * 2 * v), d: 'These are opposites, so they cancel: n + (−n) = 0.' },
              { t: n2s(-sg * v), d: 'Opposites add to 0, not to the number itself.' },
              { t: '1', d: 'There is no 1 here — the two numbers cancel completely.' }
            ],
            steps: [n2s(sg * v) + ' and ' + n2s(-sg * v) + ' are opposites', 'Opposites add to 0', 'Answer: 0'],
            fig: fig({ k: 'numberLine', a: { min: -(v + 3), max: v + 3, marks: [{ v: sg * v, label: n2s(sg * v) }, { v: -sg * v, label: n2s(-sg * v) }] } })
          };
        }
        var t0 = ri(-10, 10), rise = ri(2, 9);
        var ok3 = n2s(t0 + rise);
        return {
          q: 'The temperature was <b>' + n2s(t0) + '°C</b> and rose by <b>' + rise + '°C</b>.<br><b>What is the new temperature?</b>',
          ok: ok3 + '°C',
          wrong: fill3(ok3 + '°C', [
            { t: n2s(t0 - rise) + '°C', d: 'Rising means adding a positive number, so move right on the number line.' },
            { t: n2s(-t0 - rise) + '°C', d: 'Start at ' + n2s(t0) + ' and add ' + rise + '.' },
            { t: rise + '°C', d: 'The rise is added to the starting temperature, not used alone.' }
          ], function () { return { t: n2s(t0 + rise + 2) + '°C', d: 'Rising means adding: ' + n2s(t0) + ' + ' + rise + ' = ' + ok3 + '°C.' }; }),
          steps: ['Start at ' + n2s(t0), 'Add ' + rise + ' (move right)', 'New temperature: ' + ok3 + '°C'],
          fig: fig({ k: 'numberLine', a: { min: Math.min(t0, t0 + rise) - 3, max: Math.max(t0, t0 + rise) + 3, marks: [{ v: t0, label: n2s(t0) }, { v: t0 + rise, label: ok3 }] } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
          var f = [sgn(), sgn(), sgn()];
          var sum = f[0] * a + f[1] * b + f[2] * c;
          var ok = n2s(sum);
          return {
            q: '(' + n2s(f[0] * a) + ') + ' + (f[1] < 0 ? '(' + n2s(f[1] * b) + ')' : b) + ' + ' + (f[2] < 0 ? '(' + n2s(f[2] * c) + ')' : c) + ' = ?',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(-sum), d: 'Add step by step: ' + addn(f[0] * a, f[1] * b) + ' = ' + n2s(f[0] * a + f[1] * b) + ', then add ' + n2s(f[2] * c) + '.' },
              { t: n2s(sum + 2), d: 'Recheck the arithmetic: ' + a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ', then apply the signs.' },
              { t: n2s(f[0] * a + f[1] * b), d: 'That is only the first two numbers. Add the third as well.' }
            ], function () { return { t: n2s(sum - 3), d: 'Work left to right: ' + addn(f[0] * a, f[1] * b) + ' = ' + n2s(f[0] * a + f[1] * b) + ', then add ' + n2s(f[2] * c) + ' to get ' + ok + '.' }; }),
            steps: ['First pair: ' + addn(f[0] * a, f[1] * b) + ' = ' + n2s(f[0] * a + f[1] * b), 'Then: ' + addn(f[0] * a + f[1] * b, f[2] * c) + ' = ' + ok, 'Answer: ' + ok]
          };
        }
        if (kind === 2) {
          var score = ri(3, 15), gain = ri(4, 12), loss = ri(3, 10);
          var net = score + gain - loss;
          var ok2 = n2s(net) + ' points';
          return {
            q: 'A game score starts at <b>' + score + '</b>. The player gains <b>' + gain + '</b> and then loses <b>' + loss + '</b>.<br><b>What is the final score?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: n2s(score + gain + loss) + ' points', d: 'A loss is a NEGATIVE change: add ' + n2s(-loss) + ', do not add +' + loss + '.' },
              { t: n2s(score - gain + loss) + ' points', d: 'The gain is positive and the loss is negative — check which sign goes with which.' },
              { t: n2s(gain - loss) + ' points', d: 'Start from the opening score of ' + score + '.' }
            ], function () { return { t: n2s(net + 2) + ' points', d: 'Start from the opening score and apply both changes: ' + score + ' + ' + gain + ' + (−' + loss + ') = ' + net + '.' }; }),
            steps: [score + ' + ' + gain + ' = ' + (score + gain), (score + gain) + ' + (−' + loss + ') = ' + net, 'Final score: ' + net]
          };
        }
        var a = ri(4, 14), b = ri(2, 10), sg = sgn();
        var ok3 = n2s(sg * a + b);
        return {
          q: 'A diver is at <b>' + n2s(sg * a) + ' m</b> (negative means below sea level) and rises <b>' + b + ' m</b>.<br><b>What is the new depth?</b>',
          ok: ok3 + ' m',
          wrong: fill3(ok3 + ' m', [
            { t: n2s(sg * a - b) + ' m', d: 'Rising means adding: ' + n2s(sg * a) + ' + ' + b + '.' },
            { t: n2s(-sg * a + b) + ' m', d: 'Keep the starting position ' + n2s(sg * a) + ' and add ' + b + '.' },
            { t: b + ' m', d: 'The rise is added to the starting depth.' }
          ], function () { return { t: n2s(sg * a + b + 2) + ' m', d: 'Rising means adding: ' + n2s(sg * a) + ' + ' + b + ' = ' + ok3 + ' m.' }; }),
          steps: ['Start at ' + n2s(sg * a) + ' m', 'Rise ' + b + ' m → add ' + b, 'New depth: ' + ok3 + ' m'],
          fig: fig({ k: 'numberLine', a: { min: Math.min(sg * a, sg * a + b) - 3, max: Math.max(sg * a, sg * a + b) + 3, marks: [{ v: sg * a, label: n2s(sg * a) }, { v: sg * a + b, label: ok3 }] } })
        };
      }
    }
  });

  /* ─── 1-3 أفكار إضافية ─── */
  function t1l3A(hard) {
    var v = ri(3, hard ? 25 : 12), sg = Math.random() < 0.5 ? -1 : 1;
    var a = sg * v;
    var ok = n2s(-a);
    return {
      idea: 't1l3-inverse',
      q: 'What number do you add to <b>' + n2s(a) + '</b> to get <b>0</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(a), d: 'Adding a number to itself doubles it. You need the opposite sign: ' + n2s(-a) + '.' },
        { t: '0', d: 'Adding 0 keeps ' + n2s(a) + '. The additive inverse is ' + n2s(-a) + '.' },
        { t: n2s(-a - 1), d: addn(a, -a) + ' = 0 exactly — that is the additive inverse.' }
      ], function () { return { t: n2s(-a + 2), d: n2s(a) + ' and ' + n2s(-a) + ' are opposites, so their sum is 0.' }; }),
      steps: ['The additive inverse has the opposite sign', 'Opposite of ' + n2s(a) + ' is ' + n2s(-a), addn(a, -a) + ' = 0']
    };
  }
  function t1l3B(hard) {
    var a = -ri(2, hard ? 20 : 9), r = ri(2, hard ? 18 : 8) * (Math.random() < 0.5 ? 1 : -1);
    var miss = r - a;
    var ok = n2s(miss);
    return {
      idea: 't1l3-missing',
      q: 'Fill the blank: <b>(' + n2s(a) + ') + ___ = ' + n2s(r) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(r + a), d: 'You added instead of subtracting. The blank = ' + n2s(r) + ' − (' + n2s(a) + ') = ' + n2s(miss) + '.' },
        { t: n2s(-miss), d: 'Check the sign: ' + addn(a, miss) + ' = ' + n2s(r) + '.' },
        { t: n2s(r), d: 'That is the answer, not the missing number. Subtract the starting number.' }
      ], function () { return { t: n2s(miss + 1), d: 'Blank = ' + n2s(r) + ' − (' + n2s(a) + ') = ' + n2s(miss) + '.' }; }),
      steps: ['Blank = total − starting number', '= ' + n2s(r) + ' − (' + n2s(a) + ')', '= ' + n2s(miss)]
    };
  }
  function t1l3C(hard) {
    var a = -ri(3, hard ? 20 : 10), b = ri(2, hard ? 15 : 9);
    var sum = a + b;
    var wrongSum = a - b;
    var ok = n2s(sum);
    return {
      idea: 't1l3-mistake',
      q: 'FIND THE MISTAKE — Ali says <b>(' + n2s(a) + ') + ' + b + ' = ' + n2s(wrongSum) + '</b>.<br><b>What is the correct sum?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(wrongSum), d: 'That is Ali\'s answer — he subtracted. Add with the signs: ' + n2s(a) + ' + ' + b + '.' },
        { t: n2s(-(a + b)), d: 'The signs differ, so the answer takes the sign of the bigger absolute value: ' + Math.abs(b) + ' > ' + Math.abs(a) + '.' },
        { t: n2s(a - b - 1), d: 'Different signs means subtract the smaller absolute value from the bigger: ' + Math.max(Math.abs(a), b) + ' − ' + Math.min(Math.abs(a), b) + ' = ' + Math.abs(sum) + '.' }
      ], function () { return { t: n2s(sum - 1), d: '|' + b + '| − |' + n2s(a) + '| = ' + Math.abs(sum) + ', and ' + b + ' is bigger, so the sum is positive.' }; }),
      steps: ['The signs are different → subtract the smaller absolute value from the bigger one',
        Math.max(Math.abs(a), b) + ' − ' + Math.min(Math.abs(a), b) + ' = ' + Math.abs(sum),
        'Keep the sign of the number with the bigger absolute value (' + n2s(Math.abs(a) > b ? a : b) + ') → ' + n2s(sum)]
    };
  }
  /* 1-3 فكرة إضافية: أي مجموع أصغر؟ (حساب أربع مجموعات ومقارنتها) */
  function t1l3D(hard) {
    var lim = hard ? 18 : 9, i, sums = [], seen = {};
    while (sums.length < 4) {
      var a = sgn() * ri(2, lim), b = sgn() * ri(2, lim), v = a + b;
      var key = a + '|' + b;
      if (seen[key]) continue;
      seen[key] = 1;
      sums.push({ a: a, b: b, v: v });
    }
    var smallest = sums[0];
    for (i = 1; i < sums.length; i++) if (sums[i].v < smallest.v) smallest = sums[i];
    var ok = addn(smallest.a, smallest.b) + ' = ' + n2s(smallest.v);
    var cands = [];
    for (i = 0; i < sums.length; i++) {
      if (sums[i] === smallest) continue;
      cands.push({ t: addn(sums[i].a, sums[i].b) + ' = ' + n2s(sums[i].v), d: 'That sum is ' + n2s(sums[i].v) + ', which is bigger than ' + n2s(smallest.v) + '.' });
    }
    return {
      idea: 't1l3-smallest',
      q: 'Which sum has the <b>smallest</b> value?<br><b>A:</b> ' + addn(sums[0].a, sums[0].b) + '<br><b>B:</b> ' + addn(sums[1].a, sums[1].b) + '<br><b>C:</b> ' + addn(sums[2].a, sums[2].b) + '<br><b>D:</b> ' + addn(sums[3].a, sums[3].b),
      ok: ok,
      wrong: fill3(ok, cands, function () { return { t: addn(sums[0].a, sums[0].b) + ' = ' + n2s(sums[0].v - 1), d: 'Work each sum out first, then compare the four answers.' }; }),
      steps: ['Work out all four: ' + addn(sums[0].a, sums[0].b) + ' = ' + n2s(sums[0].v) + ', ' + addn(sums[1].a, sums[1].b) + ' = ' + n2s(sums[1].v) + ', ' + addn(sums[2].a, sums[2].b) + ' = ' + n2s(sums[2].v) + ', ' + addn(sums[3].a, sums[3].b) + ' = ' + n2s(sums[3].v),
        'The smallest of these is ' + n2s(smallest.v), 'Answer: ' + ok]
    };
  }
  /* 1-3 فكرة إضافية: جدول نقاط — اجمع النقاط */
  function t1l3E(hard) {
    var r1 = ri(2, hard ? 18 : 9), r2 = -ri(2, hard ? 15 : 8), r3 = sgn() * ri(2, hard ? 12 : 7);
    var total = r1 + r2 + r3;
    var ok = n2s(total);
    return {
      idea: 't1l3-table',
      q: 'A game score is recorded after every round.<br><b>What is the total score after round 3?</b>',
      fig: fig({ k: 'table', a: { head: ['Round', 'Points'], rows: [['1', '+' + r1], ['2', n2s(r2)], ['3', (r3 < 0 ? n2s(r3) : '+' + r3)]] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(r1 - r2 + r3), d: 'Round 2 is ' + n2s(r2) + ' points, so add it as a negative number: ' + addn(r1, r2, r3) + '.' },
        { t: n2s(r1 + Math.abs(r2) + r3), d: 'A negative score goes down. ' + addn(r1, r2, r3) + ' = ' + n2s(total) + '.' },
        { t: n2s(total - 1), d: 'Add them in order: ' + addn(r1, r2, r3) + ' = ' + n2s(total) + '.' }
      ], function () { return { t: n2s(total + 2), d: addn(r1, r2, r3) + ' = ' + n2s(total) + '.' }; }),
      steps: ['Read the table: ' + r1 + ', ' + n2s(r2) + ', ' + n2s(r3), 'Add them: ' + addn(r1, r2, r3), 'Total = ' + n2s(total)]
    };
  }

  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l3A, t1l3B, t1l3C]);
  moreIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l3D, t1l3E]);

  /* ═══════════ 1-4 Subtract Integers ═══════════ */
  T1.lessons.push({
    id: 't1ld', code: '1-4', video: 'hsjQnySXugk', title: 'Subtract Integers',
    sub: 'Subtracting is adding the opposite · distance on the number line',
    calc: false,
    hintA: '🧭 Subtracting a number is the same as adding its opposite: 8 − 3 = 8 + (−3).',
    hintB: '👣 Two minus signs together become a plus: 5 − (−3) = 5 + 3.',
    hintC: '🗺️ Write every subtraction as an addition first, then use the addition rules.',
    guide: {
      key: 'Every subtraction can be written as adding the opposite: a − b = a + (−b). So 8 − 3 = 8 + (−3) = 5.',
      rules: [
        { h: 'REWRITE', b: 'a − b = a + (−b)' },
        { h: 'MINUS A NEGATIVE', b: '5 − (−3) = 5 + 3 = 8' },
        { h: 'MINUS A POSITIVE', b: '5 − 3 = 5 + (−3) = 2' },
        { h: 'NEGATIVE MINUS NEGATIVE', b: '(−4) − (−9) = (−4) + 9 = 5' },
        { h: 'CHECK', b: 'answer + the number subtracted = the first number' }
      ],
      steps: [
        'Do not subtract yet.',
        'Rewrite the subtraction as adding the opposite, because a − b and a + (−b) are the same number.',
        'To rewrite, change the minus sign to plus and turn the sign around of the second number: 3 − 8 becomes 3 + (−8).',
        'Now use the addition rules.',
        'Different signs: subtract the distances and keep the sign of the larger number.',
        'Watch the double minus: 5 − (−3) becomes 5 + 3, because the opposite of −3 is 3.',
        'Check by adding back: your answer plus the number you subtracted must give the first number.',
      ],
      ex: [
        { t: '3 − 8', s: [
          'Rewrite: 3 − 8 = 3 + (−8).',
          'The minus becomes plus and 8 becomes −8.',
          'The signs are different, so subtract the distances: 8 − 3 = 5.',
          '8 is bigger and it belongs to −8, so the answer is negative: −5.',
          'Check: −5 + 8 = 3, which is the number we started with.',
        ] },
        { t: '(−4) − (−9)', s: [
          'Rewrite: (−4) − (−9) = (−4) + 9. The second minus flips −9 to 9.',
          'The signs are different, so subtract the distances: 9 − 4 = 5.',
          '9 is bigger and it is positive, so the answer is positive: 5.',
          'Check: 5 + (−9) = −4, which is the number we started with.',
        ] },
      ],
      try: ['6 − 9', '(−5) − 3', '(−2) − (−7)'],
      tryAns: ['−3', '−8', '5']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 14), b = ri(2, 12), sa = sgn(), sb = sgn();
          var diff = sa * a - sb * b;
          var ok = n2s(diff);
          return {
            q: '(' + n2s(sa * a) + ') − ' + (sb < 0 ? '(' + n2s(sb * b) + ')' : b) + ' = ?',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(sa * a + sb * b), d: 'Subtracting is adding the OPPOSITE: ' + addn(sa * a, -sb * b) + '.' },
              { t: n2s(-diff), d: 'Check: ' + addn(diff, sb * b) + ' should equal ' + n2s(sa * a) + '.' },
              { t: n2s(sa * a + b), d: 'Two signs: you have ' + n2s(sa * a) + ' minus ' + n2s(sb * b) + '.' }
            ], function () { return { t: n2s(diff + 3), d: 'Rewrite: ' + addn(sa * a, -sb * b) + ' = ' + ok + '.' }; }),
            steps: ['Rewrite: ' + addn(sa * a, -sb * b), (sa * -sb > 0 ? 'Same signs → add: ' + (a + b) : 'Different signs → subtract: ' + Math.abs(a - b)), 'Answer: ' + ok],
            fig: fig({ k: 'numberLine', a: { min: Math.min(sa * a, diff) - 3, max: Math.max(sa * a, diff) + 3, marks: [{ v: sa * a, label: n2s(sa * a) }, { v: diff, label: ok }] } })
          };
        }
        if (kind === 2) {
          var a2 = ri(3, 12), b2 = ri(2, 9);
          var ok2 = n2s(a2 + b2);
          return {
            q: a2 + ' − (−' + b2 + ') = ?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: n2s(a2 - b2), d: 'Minus a negative becomes plus: ' + a2 + ' + ' + b2 + '.' },
              { t: n2s(-(a2 + b2)), d: 'Two negatives in a row make a positive: ' + a2 + ' − (−' + b2 + ') = ' + a2 + ' + ' + b2 + '.' },
              { t: n2s(b2 - a2), d: 'Start at ' + a2 + ' and ADD ' + b2 + '.' }
            ], function () { return { t: n2s(a2 + b2 + 2), d: a2 + ' − (−' + b2 + ') = ' + a2 + ' + ' + b2 + ' = ' + ok2 + '.' }; }),
            steps: ['Minus a negative → plus', a2 + ' + ' + b2 + ' = ' + ok2, 'Answer: ' + ok2],
            fig: fig({ k: 'numberLine', a: { min: -3, max: a2 + b2 + 3, marks: [{ v: a2, label: String(a2) }, { v: a2 + b2, label: ok2 }] } })
          };
        }
        var lo = ri(2, 9), hi = ri(3, 12);
        var ok3 = n2s(-lo - hi);
        return {
          q: '(−' + lo + ') − ' + hi + ' = ?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: n2s(hi - lo), d: 'Subtracting a positive moves LEFT from −' + lo + '.' },
            { t: n2s(lo - hi), d: 'Both numbers push the result negative: −' + lo + ' − ' + hi + '.' },
            { t: n2s(lo + hi), d: 'The answer is negative: you start below 0 and move further left.' }
          ], function () { return { t: n2s(-lo - hi - 2), d: '(−' + lo + ') + (−' + hi + ') = ' + ok3 + '.' }; }),
          steps: ['Rewrite: (−' + lo + ') + (−' + hi + ')', 'Same signs → add: ' + lo + ' + ' + hi + ' = ' + (lo + hi), 'Both negative → ' + ok3],
          fig: fig({ k: 'numberLine', a: { min: -lo - hi - 3, max: 3, marks: [{ v: -lo, label: '−' + lo }, { v: -lo - hi, label: ok3 }] } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 9), b = ri(2, 9);
          var ok = n2s(-a + b);
          return {
            q: '(−' + a + ') − (−' + b + ') = ?',
            ok: ok,
            wrong: fill3(ok, [
              { t: n2s(-a - b), d: 'Minus a negative becomes plus: (−' + a + ') + ' + b + '.' },
              { t: n2s(a - b), d: 'Keep the first number negative: (−' + a + ') + ' + b + '.' },
              { t: n2s(-(a + b)), d: 'The two negatives do not add here — one is being subtracted, which turns it around.' }
            ], function () { return { t: n2s(-a + b + 2), d: 'Minus a negative becomes plus: rewrite as (−' + a + ') + ' + b + ' = ' + ok + '.' }; }),
            steps: ['Rewrite: (−' + a + ') + ' + b, 'Different signs → subtract: ' + Math.max(a, b) + ' − ' + Math.min(a, b) + ' = ' + Math.abs(a - b), 'Sign follows ' + (a > b ? '−' + a : b) + ' → ' + ok],
            fig: fig({ k: 'numberLine', a: { min: -a - 3, max: Math.max(b, 0) + 3, marks: [{ v: -a, label: '−' + a }, { v: -a + b, label: ok }] } })
          };
        }
        if (kind === 2) {
          var high = ri(5, 20), low = -ri(2, 12);
          var diff = high - low;
          var ok2 = diff + '°';
          return {
            q: 'The high temperature was <b>' + high + '°C</b> and the low was <b>' + n2s(low) + '°C</b>.<br><b>What is the difference between them?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: (high + low) + '°', d: 'Difference means subtract: ' + high + ' − (' + n2s(low) + ').' },
              { t: Math.abs(high + low) + '°', d: 'Minus a negative becomes plus: ' + high + ' + ' + Math.abs(low) + '.' },
              { t: Math.abs(low) + '°', d: 'That is only the low temperature. Subtract to find the gap.' }
            ], function () { return { t: (diff + 2) + '°', d: high + ' − (' + n2s(low) + ') = ' + high + ' + ' + Math.abs(low) + ' = ' + diff + '.' }; }),
            steps: ['Difference = high − low', high + ' − (' + n2s(low) + ') = ' + high + ' + ' + Math.abs(low), '= ' + diff + '°'],
            fig: fig({ k: 'numberLine', a: { min: low - 3, max: high + 3, marks: [{ v: low, label: n2s(low) }, { v: high, label: String(high) }] } })
          };
        }
        var a3 = ri(3, 10), b3 = ri(3, 10), c3 = ri(2, 8);
        var val = a3 - b3 - c3;
        var ok3 = n2s(val);
        return {
          q: a3 + ' − ' + b3 + ' − ' + c3 + ' = ?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: n2s(a3 - b3 + c3), d: 'The last sign is minus: subtract ' + c3 + ' as well.' },
            { t: n2s(a3 + b3 - c3), d: 'The middle sign is minus: ' + a3 + ' − ' + b3 + ' first.' },
            { t: n2s(-val), d: 'Work left to right: ' + a3 + ' − ' + b3 + ' = ' + (a3 - b3) + ', then subtract ' + c3 + '.' }
          ], function () { return { t: n2s(val + 2), d: a3 + ' − ' + b3 + ' = ' + (a3 - b3) + ', then ' + (a3 - b3) + ' − ' + c3 + ' = ' + ok3 + '.' }; }),
          steps: [a3 + ' − ' + b3 + ' = ' + (a3 - b3), (a3 - b3) + ' − ' + c3 + ' = ' + ok3, 'Answer: ' + ok3]
        };
      }
    }
  });

  /* ─── 1-4 أفكار إضافية ─── */
  function t1l4A(hard) {
    var a = ri(2, hard ? 20 : 9), b = -ri(2, hard ? 18 : 9);
    var ok = a + ' + ' + Math.abs(b);
    return {
      idea: 't1l4-rewrite',
      q: 'Rewrite <b>' + a + ' − (' + n2s(b) + ')</b> as an <b>addition</b> expression.',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + ' + (' + n2s(b) + ')', d: 'Subtracting a negative is ADDING: a − (−b) = a + b.' },
        { t: a + ' − ' + Math.abs(b), d: 'The minus before the bracket turns the sign around of ' + n2s(b) + '.' },
        { t: Math.abs(b) + ' − ' + a, d: 'Keep the first number first: ' + a + ' − (' + n2s(b) + ') = ' + ok + '.' }
      ], function () { return { t: a + ' + ' + (Math.abs(b) + 1), d: 'a − (−b) becomes a + b: ' + a + ' + ' + Math.abs(b) + '.' }; }),
      steps: ['Subtracting is adding the opposite', a + ' − (' + n2s(b) + ') = ' + a + ' + ' + Math.abs(b), 'The value is ' + (a - b)]
    };
  }
  function t1l4B(hard) {
    var a = -ri(2, hard ? 25 : 10), b = ri(2, hard ? 25 : 10);
    if (a === b) b = b + 3;
    var ok = Math.abs(a - b);
    return {
      idea: 't1l4-distance',
      q: 'How far apart are <b>' + n2s(a) + '</b> and <b>' + n2s(b) + '</b> on the number line?',
      ok: String(ok),
      wrong: fill3(String(ok), [
        { t: String(a + b), d: 'Distance is the difference: ' + n2s(b) + ' − (' + n2s(a) + ') = ' + ok + '.' },
        { t: String(Math.abs(a) + Math.abs(b) + 1), d: 'Count the units between them: ' + n2s(a) + ' → 0 is ' + Math.abs(a) + ', then 0 → ' + n2s(b) + ' is ' + Math.abs(b) + '.' },
        { t: String(Math.abs(a - b) + 1), d: 'The difference ' + n2s(b) + ' − (' + n2s(a) + ') = ' + ok + '.' }
      ], function () { return { t: String(ok + 2), d: 'Subtract the two numbers and take the positive result: ' + ok + '.' }; }),
      steps: ['Distance = bigger − smaller', n2s(b) + ' − (' + n2s(a) + ') = ' + (b - a), '= ' + ok + ' units']
    };
  }
  function t1l4C(hard) {
    var b = -ri(2, hard ? 20 : 8), r = ri(2, hard ? 15 : 8) * (Math.random() < 0.5 ? 1 : -1);
    var miss = r + b;
    var ok = n2s(miss);
    return {
      idea: 't1l4-missing',
      q: 'Fill the blank: <b>___ − (' + n2s(b) + ') = ' + n2s(r) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(r - b), d: 'The blank = ' + n2s(r) + ' + (' + n2s(b) + ') = ' + n2s(miss) + '.' },
        { t: n2s(-miss), d: 'Check: ' + n2s(miss) + ' − (' + n2s(b) + ') = ' + n2s(r) + '.' },
        { t: n2s(r), d: 'That is the result, not the missing number. Add ' + n2s(b) + ' to it.' }
      ], function () { return { t: n2s(miss + 1), d: 'Blank = result + the number you subtract: ' + n2s(r) + ' + (' + n2s(b) + ') = ' + n2s(miss) + '.' }; }),
      steps: ['Blank = result + the subtracted number', '= ' + n2s(r) + ' + (' + n2s(b) + ')', '= ' + n2s(miss)]
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l4A, t1l4B, t1l4C]);

  /* ═══════════ 1-5 Add and Subtract Rational Numbers ═══════════ */
  T1.lessons.push({
    id: 't1le', code: '1-5', video: 'rebDQaOd2cU', title: 'Add and Subtract Rational Numbers',
    sub: 'Fractions and decimals with signs · common denominators',
    calc: true,
    hintA: '🧭 Same signs: add and keep the sign. Different signs: subtract and keep the sign of the bigger size. The same rule works for fractions.',
    hintB: '👣 Before you add or subtract fractions, make the bottom numbers the same.',
    hintC: '🗺️ For decimals, line up the decimal points, then use the same sign rules.',
    guide: {
      key: 'Add and subtract rational numbers with the same sign rules as integers. For fractions, make the bottom numbers the same first. For decimals, line up the decimal points.',
      rules: [
        { h: 'SAME SIGN', b: '−1/4 + (−2/4) = −3/4' },
        { h: 'DIFFERENT SIGNS', b: 'subtract and keep the sign of the larger absolute value' },
        { h: 'COMMON DENOMINATOR', b: 'needed before adding or subtracting fractions' },
        { h: 'DECIMALS', b: 'line up the points, then apply the sign rule' },
        { h: 'SUBTRACT = ADD OPPOSITE', b: 'a − b = a + (−b) works for fractions too' }
      ],
      steps: [
        'First check what kind of number you have.',
        'Fractions need a common denominator; decimals only need their points lined up.',
        'For fractions, make the denominators the same before you touch the tops.',
        'Multiply the top and the bottom of a fraction by the same number, because that changes how it looks and not what it is worth.',
        'For decimals, write one number above the other with the points in a column, then add or subtract the digits.',
        'Now use the sign rules.',
        'Same signs: add the sizes and keep the sign.',
        'Different signs: subtract the smaller size from the larger and keep the sign of the larger.',
        'If the question has a subtraction, turn it into adding the opposite first, because a − b = a + (−b).',
        'Simplify the answer by dividing the top and the bottom by the same number, and keep the sign in front.',
      ],
      ex: [
        { t: '−1/4 + 3/4', s: [
          'Both denominators are 4, so they already match.',
          'Nothing to change.',
          'Add the tops and keep the bottom: (−1 + 3)/4.',
          '−1 + 3: different signs, so 3 − 1 = 2, and 3 is larger and positive, so 2.',
          'The answer is 2/4.',
          'Simplify: divide the top and the bottom by 2, so 2/4 = 1/2.',
        ] },
        { t: '0.7 + (−1.2)', s: [
          'The signs are different, so the answer takes the sign of the larger size. 1.2 is larger and it is negative.',
          'Subtract the smaller from the larger: 1.2 − 0.7 = 0.5.',
          'Keep the minus from the larger number: −0.5.',
          'Check: −0.5 + 1.2 = 0.7, which is the number we started with.',
        ] },
      ],
      try: ['−3/5 − 1/5', '0.4 + (−0.9)', '−1/2 + 1/4'],
      tryAns: ['−4/5', '−0.5', '−1/4']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var d = pick([4, 5, 6, 8]), a = ri(1, d - 1), b = ri(1, d - 1);
          var num = -a + b;
          var ok = frac(num, d);
          return {
            q: '(−' + a + '/' + d + ') + ' + b + '/' + d + ' = ?',
            ok: ok,
            wrong: fill3(ok, [
              { t: frac(-a - b, d), d: 'The second fraction is positive, so add it: −' + a + ' + ' + b + '.' },
              { t: frac(a + b, d), d: 'The first fraction is negative — keep its sign.' },
              { t: frac(num, d * 2), d: 'The denominators are already the same, so add only the numerators.' }
            ], function () { return { t: frac(num + 1, d), d: 'Same denominator: (−' + a + ' + ' + b + ')/' + d + ' = ' + ok + '.' }; }),
            steps: ['Denominators are the same: ' + d, 'Add the numerators: −' + a + ' + ' + b + ' = ' + num, 'Answer: ' + ok]
          };
        }
        if (kind === 2) {
          var a2 = ri(1, 9), b2 = ri(1, 9);
          var val = a2 / 10 - b2 / 10;
          var ok2 = n2s(n1(val));
          return {
            q: a2 / 10 + ' − ' + b2 / 10 + ' = ?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: n2s(n1((a2 + b2) / 10)), d: 'Subtract the decimals: ' + (a2 / 10) + ' − ' + (b2 / 10) + '.' },
              { t: n2s(n1(-(a2 - b2) / 10)), d: 'Check the sign: ' + (a2 / 10) + ' is larger than ' + (b2 / 10) + ', so the answer is positive.' },
              { t: n2s(n1((b2 - a2) / 10)), d: 'Subtract in the right order: ' + (a2 / 10) + ' − ' + (b2 / 10) + '.' }
            ], function () { return { t: n2s(n1(val + 0.1)), d: 'Line up the decimal points and subtract: ' + (a2 / 10) + ' − ' + (b2 / 10) + ' = ' + ok2 + '.' }; }),
            steps: ['Line up the decimal points', (a2 / 10) + ' − ' + (b2 / 10) + ' = ' + ok2, 'Answer: ' + ok2]
          };
        }
        var d3 = pick([3, 4, 5, 6]), n3 = ri(1, d3 - 1);
        var ok3 = frac(-(n3 + (d3 - n3)), d3);
        return {
          q: '−' + n3 + '/' + d3 + ' − ' + (d3 - n3) + '/' + d3 + ' = ?',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: frac(n3 + (d3 - n3), d3), d: 'Both fractions are subtracted from a negative start, so the answer is negative.' },
            { t: frac(-n3 + (d3 - n3), d3), d: 'Subtracting a positive fraction moves further negative.' },
            { t: frac(-(d3 - n3), d3), d: 'Subtract the second numerator too: −' + n3 + ' − ' + (d3 - n3) + ' = −' + d3 + '.' }
          ], function () { return { t: frac(-(d3 - n3) + 1, d3), d: '(−' + n3 + ' − ' + (d3 - n3) + ')/' + d3 + ' = ' + ok3 + '.' }; }),
          steps: ['Same denominator: ' + d3, 'Subtract the numerators: −' + n3 + ' − ' + (d3 - n3) + ' = −' + d3, 'Answer: ' + ok3]
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var ok = '−1/2';
          return {
            q: '(−2/3) + 1/6 = ?',
            ok: ok,
            wrong: [
              { t: '−1/3', d: 'Common denominator 6: −4/6 + 1/6 = −3/6, which simplifies to −1/2.' },
              { t: '−5/6', d: 'The second fraction is ADDED, so −4/6 + 1/6, not −4/6 − 1/6.' },
              { t: '1/2', d: 'The negative fraction is larger in absolute value, so the answer stays negative.' }
            ],
            steps: ['Common denominator 6: −2/3 = −4/6', '−4/6 + 1/6 = −3/6', 'Simplify: −1/2']
          };
        }
        if (kind === 2) {
          var a = pick([1.25, 1.5, 2.25, 0.75]), b = pick([0.5, 0.25, 0.75]);
          var val = a + b;
          var ok2 = String(val);
          return {
            q: a + ' − (−' + b + ') = ?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: String(n1(a - b)), d: 'Minus a negative becomes plus: ' + a + ' + ' + b + '.' },
              { t: String(n1(-(a + b))), d: 'Both numbers are positive here, so the answer is positive.' },
              { t: String(n1(b - a)), d: 'Start at ' + a + ' and add ' + b + '.' }
            ], function () { return { t: String(n1(val + 0.25)), d: a + ' + ' + b + ' = ' + ok2 + '.' }; }),
            steps: ['Rewrite: ' + a + ' + ' + b, 'Line up the decimal points', '= ' + ok2],
            fig: fig({ k: 'numberLine', a: { min: 0, max: Math.ceil(val) + 1, marks: [{ v: a, label: String(a) }, { v: val, label: ok2 }] } })
          };
        }
        var base = pick([2, 3, 4]), n = ri(1, 3), d = pick([5, 6, 8]);
        var start = -n / d;
        var val2 = start + base;
        var ok3 = frac(base * d - n, d);
        return {
          q: 'A diver is at <b>−' + n + '/' + d + ' km</b> and rises <b>' + base + ' km</b>.<br><b>What is the new position?</b>',
          ok: ok3 + ' km',
          wrong: fill3(ok3 + ' km', [
            { t: frac(-(base * d + n), d) + ' km', d: 'Rising means adding a positive: −' + n + '/' + d + ' + ' + base + '.' },
            { t: frac(base * d - n, d * 2) + ' km', d: 'Use the common denominator ' + d + ', not ' + (d * 2) + '.' },
            { t: frac(n, d) + ' km', d: 'Add the rise to the starting position.' }
          ], function () { return { t: frac(base * d - n + 1, d) + ' km', d: '−' + n + '/' + d + ' + ' + base + ' = ' + ok3 + ' km.' }; }),
            steps: ['Write ' + base + ' as ' + (base * d) + '/' + d, '−' + n + '/' + d + ' + ' + (base * d) + '/' + d, '= ' + ok3 + ' km'],
          fig: fig({ k: 'numberLine', a: { min: Math.floor(start) - 1, max: base + 1, marks: [{ v: start, label: '−' + n + '/' + d }, { v: val2, label: ok3 }] } })
        };
      }
    }
  });

  /* ─── 1-5 أفكار إضافية ─── */
  function t1l5A(hard) {
    var pr = pick(hard ? [[-3, 4, 5, 6], [-5, 6, 1, 4], [-7, 8, 3, 4]] : [[-1, 2, 1, 3], [-1, 4, 1, 2], [-2, 3, 1, 6]]);
    var a = pr[0], b = pr[1], c = pr[2], d = pr[3];
    var l = b * d / gcd(b, d);
    var ok = 'Rewrite both fractions with denominator ' + l;
    return {
      idea: 't1l5-first-step',
      q: 'What is the <b>first step</b> to compute <b>(' + frac(a, b) + ') + ' + frac(c, d) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Add the numerators and add the denominators', d: 'Denominators are not added. Find a common denominator first: ' + l + '.' },
        { t: 'Multiply the two fractions', d: 'This is addition, not multiplication. Make the denominators match.' },
        { t: 'Change the sign of the second fraction', d: 'Changing signs belongs to subtraction. Here both fractions are added.' }
      ], function () { return { t: 'Divide both fractions by ' + l, d: 'The LCM of ' + b + ' and ' + d + ' is ' + l + ' — rewrite both fractions over it.' }; }),
      steps: ['The denominators are different', 'LCM of ' + b + ' and ' + d + ' is ' + l, 'Rewrite both over ' + l + ', then add']
    };
  }
  function t1l5B(hard) {
    var dec = pick(hard ? [0.75, 0.4, 0.6] : [0.5, 0.25, 0.75]);
    var fr = pick(hard ? [[1, 4], [3, 8], [1, 8]] : [[1, 4], [1, 2], [3, 4]]);
    var val = Math.round((dec + fr[0] / fr[1]) * 1000) / 1000;
    var ok = String(val);
    return {
      idea: 't1l5-mixed-forms',
      q: 'Compute <b>' + dec + ' + ' + frac(fr[0], fr[1]) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n1(dec + fr[0] / fr[1] + 0.5)), d: 'Write both in the same form: ' + frac(fr[0], fr[1]) + ' = ' + n1(fr[0] / fr[1]) + ', then add.' },
        { t: String(n1(dec * fr[0] / fr[1])), d: 'The sign is +, so add — do not multiply.' },
        { t: String(n1(dec - fr[0] / fr[1])), d: 'This is addition: ' + dec + ' + ' + n1(fr[0] / fr[1]) + '.' }
      ], function () { return { t: String(n1(val + 0.25)), d: frac(fr[0], fr[1]) + ' = ' + n1(fr[0] / fr[1]) + ', and ' + dec + ' + ' + n1(fr[0] / fr[1]) + ' = ' + val + '.' }; }),
      steps: ['Write the fraction as a decimal: ' + frac(fr[0], fr[1]) + (Math.abs(fr[0] / fr[1] - n1(fr[0] / fr[1])) < 1e-9 ? ' = ' : ' \u2248 ') + n1(fr[0] / fr[1]), dec + ' + ' + n1(fr[0] / fr[1]), '= ' + val]
    };
  }
  function t1l5C(hard) {
    var start = -(ri(2, hard ? 9 : 5) + 0.5), rise = n1(ri(5, hard ? 40 : 20) / 4);
    var val = n1(start + rise);
    var ok = n2s(val) + '°C';
    return {
      idea: 't1l5-context',
      q: 'The temperature was <b>' + n2s(start) + '°C</b> and rose by <b>' + rise + '°C</b>.<br><b>What is the new temperature?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(n1(start - rise)) + '°C', d: 'It ROSE, so add: ' + n2s(start) + ' + ' + rise + '.' },
        { t: n2s(n1(-start + rise)) + '°C', d: 'Keep the starting number: ' + n2s(start) + ' + ' + rise + ' = ' + n2s(val) + '.' },
        { t: n2s(n1(start + rise + 1)) + '°C', d: n2s(start) + ' + ' + rise + ' = ' + n2s(val) + '.' }
      ], function () { return { t: n2s(n1(val - 0.5)) + '°C', d: 'Add the rise: ' + n2s(start) + ' + ' + rise + ' = ' + n2s(val) + '.' }; }),
      steps: ['Rising means adding', n2s(start) + ' + ' + rise, '= ' + n2s(val) + '°C']
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l5A, t1l5B, t1l5C]);

  /* ═══════════ 1-6 Multiply Integers ═══════════ */
  T1.lessons.push({
    id: 't1l1', code: '1-6', video: '2cCduBUYMFw', title: 'Multiply Integers',
    sub: 'Sign rules · Multiplying positive and negative integers',
    calc: false,
    hintA: '🧭 Multiply the two numbers first, then decide the sign at the end.',
    hintB: '👣 Same signs give a positive answer. Different signs give a negative answer.',
    hintC: '🗺️ Multiply first: 6 × 4 = 24. Then count the minus signs: an even count gives +, an odd count gives −. So (−6) × 4 = −24.',
    guide: {
      key: 'Multiply the two sizes first. Then use the sign rule: same signs give +, different signs give −. So (−6) × 4 = −24.',
      rules: [
        { h: 'SAME SIGNS → (+)', b: '3 × 4 = 12 · (−3) × (−4) = 12' },
        { h: 'DIFFERENT → (−)', b: '3 × (−4) = −12 · (−3) × 4 = −12' },
        { h: 'COUNT NEGATIVES', b: 'Even number of (−) → positive · Odd number of (−) → negative' },
        { h: 'SPECIAL RULES', b: 'n × 0 = 0 · n × 1 = n · n × (−1) = −n' }
      ],
      steps: [
        'Cover the signs with your finger and multiply the two numbers as if they were both positive. 6 × 4 = 24.',
        'Now decide the sign, and nothing else.',
        'Same signs give a positive answer, different signs give a negative answer.',
        'If there are more than two numbers, count the minus signs: an even count gives positive, an odd count gives negative.',
        'Put the sign in front of the product and read the whole answer back: (−6) × 4 = −24.',
        'Check with division: the product divided by one of the numbers must give the other one.',
      ],
      ex: [
        { t: '(−6) × 4', s: [
          'Ignore the signs and multiply: 6 × 4 = 24.',
          'The signs are different, one minus and one plus, so the answer is negative.',
          'Put the minus in front: (−6) × 4 = −24.',
          'Check: −24 ÷ 4 = −6, which is the number we started with.',
        ] },
        { t: '(−7) × (−5)', s: [
          'Ignore the signs and multiply: 7 × 5 = 35.',
          'Both signs are minus, so the two negatives undo each other and the answer is positive.',
          'Answer: (−7) × (−5) = 35.',
          'Check: 35 ÷ (−5) = −7, which is the number we started with.',
        ] },
      ],
      try: ['(−9) × 3', '(−8) × (−6)', '7 × (−5)'],
      tryAns: ['−27', '48', '−35']
    },
    gen: {
      easy: function () {
        var a = ri(3, 12), b = ri(3, 12), sa = sgn(), sb = sgn();
        var s = sa * sb, mag = a * b, n = s * mag;
        var wrongs = [
          { t: n2s(-n), d: 'You found ' + a + ' × ' + b + ' = ' + mag + ' correctly — but check the signs: same signs → (+), different signs → (−).' },
          { t: n2s(s * (mag + a)), d: 'Careful: ' + a + ' × ' + b + ' = ' + mag + '. Recheck the multiplication.' },
          { t: n2s(s * (mag - b)), d: 'Careful: ' + a + ' × ' + b + ' = ' + mag + '. Recheck the multiplication.' }
        ];
        return {
          q: '(' + n2s(sa * a) + ') × ' + (sb < 0 ? '(' + n2s(sb * b) + ')' : b) + ' = ?',
          ok: n2s(n),
          wrong: fill3(n2s(n), wrongs, function () { return { t: n2s(s * (mag + ri(2, 5))), d: 'Recheck: ' + a + ' × ' + b + ' = ' + mag + ' and watch the sign rule.' }; }),
          steps: [
            'Multiply the absolute values: ' + a + ' × ' + b + ' = ' + mag,
            s > 0 ? 'Same signs → positive' : 'Different signs → negative',
            'Answer: ' + n2s(n)
          ]
        };
      },
      medium: function () {
        if (Math.random() < 0.3) {
          var v = ri(2, 12);
          if (Math.random() < 0.5) {
            return {
              q: '(' + n2s(-v) + ') × (−1) = ?',
              ok: n2s(v),
              wrong: [
                { t: n2s(-v), d: 'Multiplying by (−1) turns the sign around: (−' + v + ') × (−1) = +' + v + '.' },
                { t: '−1', d: 'The answer is the number itself with its sign flipped, not (−1).' },
                { t: '1', d: 'Multiplying by (−1) gives the opposite of the number: +' + v + '.' }
              ],
              steps: ['n × (−1) = −n, so (−' + v + ') × (−1) = ' + v, 'A negative times a negative is positive']
            };
          }
          return {
            q: v + ' × 0 = ?',
            ok: '0',
            wrong: [
              { t: n2s(v), d: 'Any number multiplied by 0 is 0.' },
              { t: '1', d: 'That rule is for × 1: n × 1 = n. For × 0 the answer is always 0.' },
              { t: n2s(-v), d: 'Any number multiplied by 0 is 0 — the sign never matters.' }
            ],
            steps: ['n × 0 = 0 for every number', 'Answer: 0']
          };
        }
        var a = ri(2, 6), b = ri(2, 6), c = ri(2, 6);
        var negs = ri(1, 3);
        var f = [sgn(), sgn(), sgn()];
        var negCount = (f[0] < 0) + (f[1] < 0) + (f[2] < 0);
        while (negCount !== negs) { f[ri(0, 2)] = -f[ri(0, 2)]; negCount = (f[0] < 0) + (f[1] < 0) + (f[2] < 0); }
        var s = f[0] * f[1] * f[2], mag = a * b * c, n = s * mag;
        var qs = '(' + n2s(f[0] * a) + ') × ' + (f[1] < 0 ? '(' + n2s(f[1] * b) + ')' : b) + ' × ' + (f[2] < 0 ? '(' + n2s(f[2] * c) + ')' : c);
        return {
          q: qs + ' = ?',
          ok: n2s(n),
          wrong: fill3(n2s(n), [
            { t: n2s(-n), d: 'Count the negative signs: ' + negs + (negs % 2 === 0 ? ' (even) → the answer is positive.' : ' (odd) → the answer is negative.') },
            { t: n2s(s * (mag + a)), d: 'Multiply two numbers first: ' + a + ' × ' + b + ' = ' + (a * b) + ', then × ' + c + ' = ' + mag + '.' },
            { t: n2s(s * (mag - c)), d: 'Recheck: ' + a + ' × ' + b + ' × ' + c + ' = ' + mag + '.' }
          ], function () { return { t: n2s(s * (mag + ri(2, 6))), d: 'Multiply step by step, then apply the sign rule (' + negs + ' negatives → ' + (negs % 2 === 0 ? '+' : '−') + ').' }; }),
          steps: [
            'First two: ' + n2s(f[0] * a) + ' × ' + n2s(f[1] * b) + ' = ' + n2s(f[0] * f[1] * a * b),
            'Then: ' + n2s(f[0] * f[1] * a * b) + ' × ' + n2s(f[2] * c) + ' = ' + n2s(n),
            negs + ' negative sign(s) → ' + (negs % 2 === 0 ? 'positive' : 'negative')
          ]
        };
      }
    }
  });

  /* ─── 1-6 أفكار إضافية ─── */
  function t1l6A(hard) {
    var negs = hard ? 3 : 2, vals = [], i;
    for (i = 0; i < negs; i++) vals.push(-ri(2, 9));
    for (i = negs; i < 3; i++) vals.push(ri(2, 9));
    var prod = vals[0] * vals[1] * vals[2];
    var ok = (prod > 0 ? 'Positive' : 'Negative') + ' — ' + negs + ' negative factor' + (negs > 1 ? 's' : '');
    return {
      idea: 't1l6-sign',
      q: 'Without multiplying, is <b>(' + vals.join(') × (') + ')</b> positive or negative?',
      ok: ok,
      wrong: fill3(ok, [
        { t: prod > 0 ? 'Negative' : 'Positive', d: 'Count the negative factors: ' + negs + '. An ' + (negs % 2 ? 'odd' : 'even') + ' number of negatives gives a ' + (prod > 0 ? 'positive' : 'negative') + ' product.' },
        { t: 'Zero', d: 'None of the factors is 0, so the product is not 0.' },
        { t: 'You cannot tell without multiplying', d: 'The sign depends only on how many negative factors there are.' }
      ], function () { return { t: (prod > 0 ? 'Negative' : 'Positive') + ' because of the first factor', d: 'Count the minus signs: ' + negs + ' → ' + (prod > 0 ? 'positive' : 'negative') + '.' }; }),
      steps: ['Count the negative factors: ' + negs, negs % 2 ? 'Odd count → negative product' : 'Even count → positive product', 'The product is ' + prod]
    };
  }
  function t1l6B(hard) {
    var a = -ri(2, hard ? 15 : 9), q2 = ri(2, hard ? 12 : 9) * (Math.random() < 0.5 ? 1 : -1);
    var prod = a * q2, miss = prod / a;
    var ok = n2s(miss);
    return {
      idea: 't1l6-missing',
      q: 'Fill the blank: <b>(' + n2s(a) + ') × ___ = ' + n2s(prod) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(-miss), d: 'Check the sign: ' + n2s(a) + ' × ' + n2s(miss) + ' = ' + n2s(prod) + '.' },
        { t: n2s(prod), d: 'That is the product. Divide it by ' + n2s(a) + '.' },
        { t: n2s(prod - a), d: 'Divide, do not subtract: ' + n2s(prod) + ' ÷ ' + n2s(a) + ' = ' + n2s(miss) + '.' }
      ], function () { return { t: n2s(miss + 1), d: 'Blank = product ÷ factor = ' + n2s(prod) + ' ÷ ' + n2s(a) + ' = ' + n2s(miss) + '.' }; }),
      steps: ['Blank = product ÷ known factor', '= ' + n2s(prod) + ' ÷ ' + n2s(a), '= ' + n2s(miss)]
    };
  }
  function t1l6C(hard) {
    var cand = [], guard = 0;
    function rollPair() { return [ri(2, hard ? 9 : 6) * (Math.random() < 0.5 ? -1 : 1), ri(2, hard ? 9 : 6) * (Math.random() < 0.5 ? -1 : 1)]; }
    function allDifferent(list) { var seen = {}, j, v; for (j = 0; j < list.length; j++) { v = list[j][0] * list[j][1]; if (seen[v]) { return false; } seen[v] = 1; } return true; }
    do { cand = [rollPair(), rollPair(), rollPair()]; guard++; } while (!allDifferent(cand) && guard < 80);
    cand.sort(function (x, y) { return (y[0] * y[1]) - (x[0] * x[1]); });
    var best = cand[0], vals = cand.map(function (c) { return c[0] * c[1]; });
    var ok = '(' + n2s(best[0]) + ')(' + n2s(best[1]) + ') = ' + n2s(best[0] * best[1]);
    var others = cand.slice(1).map(function (c) { return { t: '(' + n2s(c[0]) + ')(' + n2s(c[1]) + ') = ' + n2s(c[0] * c[1]), d: 'Multiply each pair: ' + c[0] + ' × ' + c[1] + ' = ' + (c[0] * c[1]) + ', which is less than ' + (best[0] * best[1]) + '.' }; });
    return {
      idea: 't1l6-greatest',
      q: 'Which product has the <b>greatest</b> value?',
      ok: ok,
      wrong: fill3(ok, others.concat([{ t: 'All three products are equal', d: 'Multiply each pair and compare: ' + vals.join(', ') + '.' }]), function () { return { t: '(' + n2s(best[0] + 1) + ')(' + n2s(best[1]) + ') = ' + n2s((best[0] + 1) * best[1]), d: 'The largest product is ' + (best[0] * best[1]) + '.' }; }),
      steps: ['Multiply each pair', 'Products: ' + vals.join(', '), 'Greatest = ' + (best[0] * best[1])]
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l6A, t1l6B, t1l6C]);

  /* ═══════════ 1-7 Multiply Rational Numbers ═══════════ */
  T1.lessons.push({
    id: 't1l2', code: '1-7', video: 'xidstvmf--Y', title: 'Multiply Rational Numbers',
    sub: 'Fractions, mixed numbers and decimals',
    calc: false,
    hintA: '🧭 Change every number to a fraction first, then multiply top × top and bottom × bottom.',
    hintB: '👣 Decide the sign first (same signs +, different signs −), then multiply.',
    hintC: '🗺️ Top × top and bottom × bottom, then fix the sign. Simplify at the end.',
    guide: {
      key: 'Write every number as a fraction, then multiply top × top and bottom × bottom. Use the same sign rule as integers: same signs +, different signs −.',
      rules: [
        { h: 'MULTIPLY FRACTIONS', b: 'a/b × c/d = (a×c) / (b×d)' },
        { h: 'SIGN RULE', b: 'Same signs → (+) · Different signs → (−)' },
        { h: 'CONVERT FIRST', b: '1½ = 3/2 · 0.4 = 2/5' },
        { h: 'SIMPLIFY', b: 'Divide top and bottom by the GCF' }
      ],
      steps: [
        'Change every number into a fraction first.',
        'A mixed number becomes top-heavy, and a decimal becomes a fraction over 10 or 100: 1½ = 3/2 and 0.4 = 2/5.',
        'Decide the sign before you multiply.',
        'Same signs give positive, different signs give negative.',
        'Look for a number on top and a number on the bottom that share a factor, and divide both by it.',
        'Cancelling now keeps the numbers small.',
        'Multiply top by top and bottom by bottom.',
        'Nothing else changes.',
        'Simplify the answer if the top and the bottom still share a factor, and write the sign in front.',
      ],
      ex: [
        { t: '(−2/3) × 9/10', s: [
          'Both numbers are already fractions, so nothing to convert.',
          'One sign is minus and one is plus, so the answer is negative.',
          'Cancel first: 9 and 3 share 3, so 9 becomes 3 and 3 becomes 1.',
          'Then 2 and 10 share 2, so 2 becomes 1 and 10 becomes 5.',
          'Multiply what is left: top 1 × 3 = 3, bottom 1 × 5 = 5.',
          'Answer with the sign: −3/5.',
        ] },
        { t: '(−0.4) × 0.3', s: [
          'Multiply the digits and forget the points for now: 4 × 3 = 12.',
          'Count the decimal places: 0.4 has one, 0.3 has one, so the answer needs two.',
          'Put the point two places in, so 12 becomes 0.12.',
          'The signs are different, so the answer is negative: −0.12.',
        ] },
      ],
      try: ['3/4 × (−8/9)', '(−1 1/2) × 4/5', '(−0.5) × (−0.6)'],
      tryAns: ['−2/3', '−6/5', '0.3']
    },
    gen: {
      easy: function () {
        if (Math.random() < 0.4) {
          var a = ri(2, 9), b = ri(2, 9);
          var s = sgn();
          var prod = s * a * b / 100;
          var strp = (s < 0 ? '−' : '') + '0.' + String(a * b < 10 ? '0' : '').replace('undefined', '') + String(a * b);
          strp = (s < 0 ? '−' : '') + (a * b < 10 ? '0.' + '0' + a * b : '0.' + a * b);
          return {
            q: '(' + (s < 0 ? '−' : '') + '0.' + a + ') × 0.' + b + ' = ?',
            ok: strp,
            wrong: fill3(strp, [
              { t: (s < 0 ? '' : '−') + (a * b < 10 ? '0.0' + a * b : '0.' + a * b), d: 'You multiplied ' + a + ' × ' + b + ' = ' + (a * b) + ' correctly, but check the sign rule.' },
              { t: (s < 0 ? '−' : '') + (a * b < 10 ? a * b : a * b) / 10, d: 'Count decimal places: 0.' + a + ' has 1 and 0.' + b + ' has 1 → the product needs 2 decimal digits.' },
              { t: (s < 0 ? '−' : '') + '0.' + (a + b < 10 ? '0' + (a + b) : a + b), d: 'You added the numbers instead of multiplying: ' + a + ' × ' + b + ' = ' + (a * b) + '.' }
            ], function () {
              var v = a * b + 1;
              return { t: (s < 0 ? '−' : '') + '0.' + (v < 10 ? '0' + v : v), d: 'Multiply ' + a + ' × ' + b + ' first, then place 2 decimal digits.' };
            }),
            steps: [
              'Signs: ' + (s < 0 ? 'different → (−)' : 'both positive → (+)'),
              'Multiply 4-digits: ' + a + ' × ' + b + ' = ' + (a * b),
              'Decimal places: 1 + 1 = 2 → ' + strp
            ]
          };
        }
        var b = ri(2, 9), d = ri(2, 9), a = ri(1, b - 1), c = ri(1, d - 1);
        var s = sgn();
        var num = s * a * c, den = b * d;
        var ans = frac(num, den);
        return {
          q: '(' + (s < 0 ? '−' : '') + a + '/' + b + ') × ' + c + '/' + d + ' = ?',
          ok: ans,
          wrong: fill3(ans, [
            { t: frac(-num, den), d: 'You multiplied correctly — but check the sign: ' + (s < 0 ? 'different signs → (−)' : 'same signs → (+)') + '.' },
            { t: frac(s * a * d, b * c), d: 'You multiplied top×bottom and bottom×top — that turns it around. Multiply Top × Top and Bottom × Bottom.' },
            { t: frac(s * (a + c), b + d), d: 'You added the fractions instead of multiplying.' }
          ], function () { return { t: frac(num * 2, den), d: 'Multiply Top × Top and Bottom × Bottom, then simplify.' }; }),
          steps: [
            s < 0 ? 'Different signs → negative' : 'Same signs → positive',
            'Top × Top: ' + a + ' × ' + c + ' = ' + (a * c) + ' · Bottom × Bottom: ' + b + ' × ' + d + ' = ' + (b * d),
            'Simplify: ' + ans
          ]
        };
      },
      medium: function () {
        var r17 = Math.random();
        if (r17 < 0.35) {
          var d17 = pick([2, 3, 4]), n17 = ri(1, d17 - 1);
          var b17 = pick([2, 3, 4]), c17 = ri(1, b17 - 1);
          var num17 = n17 * c17, den17 = d17 * b17;
          var ok17 = frac(num17, den17) + ' cup';
          return {
            q: 'A recipe uses <b>' + n17 + '/' + d17 + ' cup</b> of oil for one batch.<br><b>How much oil for ' + c17 + '/' + b17 + ' of a batch?</b>',
            ok: ok17,
            wrong: fill3(ok17, [
              { t: frac(n17 * b17, d17 * c17) + ' cup', d: 'Multiply straight across: ' + n17 + '/' + d17 + ' × ' + c17 + '/' + b17 + ' — do not turn the second fraction upside down.' },
              { t: frac(n17 + c17, d17 + b17) + ' cup', d: 'Fractions are MULTIPLIED here, not added: numerators together, denominators together.' },
              { t: frac(n17, d17) + ' cup', d: 'That is one full batch. ' + c17 + '/' + b17 + ' of a batch is less than a whole batch.' }
            ], function () { return { t: frac(num17 + 1, den17) + ' cup', d: 'Multiply: ' + n17 + '/' + d17 + ' × ' + c17 + '/' + b17 + ' = ' + num17 + '/' + den17 + ' = ' + frac(num17, den17) + '.' }; }),
            steps: ['Multiply numerators and denominators: ' + n17 + ' × ' + c17 + ' over ' + d17 + ' × ' + b17, '= ' + num17 + '/' + den17, 'Simplify: ' + frac(num17, den17) + ' cup']
          };
        }
        if (r17 < 0.7) {
          var k17 = pick([2, 3, 4, 5]), sg17 = sgn();
          var val17 = sg17 * k17 / 2;
          var okTxt = (Math.abs(val17) === Math.floor(Math.abs(val17))) ? n2s(val17) : n2s(sg17 * k17) + '/2';
          return {
            q: '(' + n2s(sg17) + '/2) × ' + k17 + ' = ?',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: n2s(-sg17 * k17) + '/' + 2, d: 'Check the sign: ' + n2s(sg17) + '/2 × ' + k17 + ' keeps the sign of the fraction.' },
              { t: n2s(sg17 * k17) + '/' + (2 * k17), d: 'Multiplying by a whole number multiplies only the numerator: ' + n2s(sg17) + ' × ' + k17 + ' over 2.' },
              { t: n2s(sg17) + '/' + (2 * k17), d: 'The whole number multiplies the top, not the bottom.' }
            ], function () { return { t: n2s(sg17 * (k17 + 2)) + '/2', d: 'Multiply the numerator: ' + n2s(sg17) + ' × ' + k17 + ' = ' + n2s(sg17 * k17) + ', so the answer is ' + okTxt + '.' }; }),
            steps: ['Write ' + k17 + ' as ' + k17 + '/1', 'Multiply: ' + n2s(sg17) + ' × ' + k17 + ' over 2 × 1', 'Answer: ' + okTxt]
          };
        }
        var w = ri(1, 3), n = ri(1, 3), dd = n + ri(1, 3);
        var p = ri(1, 5), q = p + ri(1, 5);
        var s = sgn();
        var num = s * (w * dd + n) * p, den = dd * q;
        var ans = frac(num, den);
        var mix = (s < 0 ? '−' : '') + w + ' ' + n + '/' + dd;
        return {
          q: '(' + mix + ') × ' + p + '/' + q + ' = ?',
          ok: ans,
          wrong: [
            { t: frac(-num, den), d: 'Check the sign rule: ' + (s < 0 ? 'different signs → the product is negative' : 'same signs → the product is positive') + '.' },
            { t: frac(s * w * p, q), d: 'You multiplied only the whole-number part. Convert the mixed number first: ' + mix + ' = ' + (s < 0 ? '−' : '') + (w * dd + n) + '/' + dd + '.' },
            { t: frac(s * ((w * dd + n) * q + dd * p), den), d: 'You added instead of multiplying.' }
          ],
          steps: [
            'Convert: ' + mix + ' = ' + (s < 0 ? '−' : '') + (w * dd + n) + '/' + dd,
            'Multiply: ' + (s < 0 ? '−' : '') + (w * dd + n) + ' × ' + p + ' = ' + (num < 0 ? '−' : '') + Math.abs(num) + ' tops, ' + dd + ' × ' + q + ' = ' + den + ' bottoms',
            'Simplify: ' + ans
          ]
        };
      }
    }
  });

  /* ─── 1-7 أفكار إضافية ─── */
  function t1l7A(hard) {
    var a = pick([4, 6, 8]), b = pick([9, 12]), c = pick([3, 2]), d = pick([8, 10]);
    var g1 = gcd(a, d), g2 = gcd(c, b);
    var parts = [];
    if (g1 > 1) parts.push('divide ' + a + ' and ' + d + ' by ' + g1);
    if (g2 > 1) parts.push('divide ' + c + ' and ' + b + ' by ' + g2);
    var ok = parts.length ? 'Divide a top and a bottom by the same number first' : 'Multiply straight across — nothing cancels';
    return {
      idea: 't1l7-simplify-first',
      q: 'What is the <b>best first step</b> for <b>(' + a + '/' + b + ') × (' + c + '/' + d + ')</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Multiply the numerators and the denominators first, then simplify', d: 'You can, but the numbers get big. Divide a top and a bottom by the same number first: ' + a + ' with ' + d + ', and ' + c + ' with ' + b + '.' },
        { t: 'Find a common denominator for the two fractions first', d: 'Common denominators are for adding. Multiplying fractions needs no common denominator.' },
        { t: 'Turn the second fraction upside down and then multiply', d: 'Turning a fraction upside down belongs to division. This is multiplication.' }
      ], function () { return { t: 'Add the numerators and keep the denominator', d: 'Multiplication, not addition — simplify diagonally first.' }; }),
      steps: ['Divide first: ' + a + ' with ' + d + ' (GCF ' + g1 + '), ' + c + ' with ' + b + ' (GCF ' + g2 + ')', 'Then multiply straight across', 'Answer: ' + frac(a * c, b * d)]
    };
  }
  function t1l7B(hard) {
    var w = ri(1, 2), n = ri(1, 2), d = n + ri(1, 2);
    var m = pick([[2, 3], [1, 2], [3, 4], [2, 5]]);
    var val = (w * d + n) / d * m[0] / m[1];
    var ok = frac((w * d + n) * m[0], d * m[1]);
    return {
      idea: 't1l7-mixed',
      q: 'Compute <b>(' + w + ' ' + n + '/' + d + ') × (' + m[0] + '/' + m[1] + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(w * n * m[0], d * m[1]), d: 'Convert the mixed number first: ' + w + ' ' + n + '/' + d + ' = ' + (w * d + n) + '/' + d + '.' },
        { t: frac(w * d + n, d + m[0] * m[1]), d: 'Multiply the fractions — do not add the denominators.' },
        { t: frac((w * d + n) * m[1], d * m[0]), d: 'You turned the second fraction upside down. Multiplication keeps it as it is.' }
      ], function () { return { t: frac((w * d + n) * m[0] + 1, d * m[1]), d: 'Change ' + w + ' ' + n + '/' + d + ' to ' + (w * d + n) + '/' + d + ', then multiply.' }; }),
      steps: ['Mixed → fraction: ' + w + ' ' + n + '/' + d + ' = ' + (w * d + n) + '/' + d, 'Multiply: ' + (w * d + n) + '/' + d + ' × ' + m[0] + '/' + m[1], '= ' + ok]
    };
  }
  function t1l7C(hard) {
    var a = ri(1, 3), b = a + ri(1, 3), c = ri(1, 3), d = c + ri(1, 3);
    var val = (a * c) / (b * d);
    var ok = frac(a * c, b * d);
    return {
      idea: 't1l7-negative',
      q: 'Compute <b>(−' + a + '/' + b + ') × (−' + c + '/' + d + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '−' + frac(a * c, b * d), d: 'Negative × negative = positive, so the answer has no minus sign.' },
        { t: frac(a * d, b * c), d: 'Multiply straight across: ' + a + ' × ' + c + ' over ' + b + ' × ' + d + '.' },
        { t: frac(a + c, b + d), d: 'Add numerators only when adding. Here multiply: ' + a + ' × ' + c + ' = ' + (a * c) + '.' }
      ], function () { return { t: '−' + frac(a * c + 1, b * d), d: 'Two negatives give a positive: ' + frac(a * c, b * d) + '.' }; }),
      steps: ['Negative × negative = positive', 'Multiply: ' + a + '/' + b + ' × ' + c + '/' + d + ' = ' + (a * c) + '/' + (b * d), 'Simplify: ' + ok]
    };
  }
  function t1l7E(hard) {
    var n = hard ? ri(4, 5) : ri(3, 4), i, neg = 0, parts = [];
    for (i = 0; i < n; i++) {
      var mag = ri(2, hard ? 9 : 6), sg = Math.random() < 0.5 ? -1 : 1;
      if (sg < 0) neg++;
      parts.push(sg < 0 ? '(' + n2s(-mag) + ')' : String(mag));
    }
    var ok = neg % 2 === 1 ? 'Negative' : 'Positive';
    return {
      idea: 't1l7-sign',
      q: 'Without multiplying, what is the <b>sign</b> of the product?<br><b>' + parts.join(' × ') + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: neg % 2 === 1 ? 'Positive' : 'Negative', d: 'Count the negative factors: there are ' + neg + '. An odd number of negatives gives a negative product; an even number gives a positive one.' },
        { t: 'Zero', d: 'No factor is 0, so the product is not 0.' },
        { t: 'It depends on the sizes of the numbers', d: 'Only the signs decide. ' + neg + ' negative factor(s) → ' + (neg % 2 === 1 ? 'negative' : 'positive') + '.' }
      ], function () { return { t: neg % 2 === 1 ? 'Positive' : 'Negative', d: 'There are ' + neg + ' negative factors.' }; }),
      steps: ['Count the negative factors: ' + neg, neg % 2 === 1 ? 'An odd number of negatives → the product is negative' : 'An even number of negatives → the product is positive', 'Sign: ' + ok]
    };
  }
  /* 1-7 فكرة إضافية: أي حاصل ضرب موجب؟ */
  function t1l7F(hard) {
    var a = ri(2, 9), b = ri(2, 9), c = ri(2, 7);
    var ok = '(' + n2s(-a) + ') × (' + n2s(-b) + ')';
    return {
      idea: 't1l7-which-positive',
      q: 'Which product is <b>positive</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + n2s(-a) + ') × ' + b, d: 'One negative factor makes the product negative.' },
        { t: a + ' × (' + n2s(-b) + ')', d: 'One negative factor makes the product negative.' },
        { t: '(' + n2s(-a) + ') × ' + b + ' × (' + n2s(-c) + ') × (' + n2s(-b) + ')', d: 'That has three negative factors, so the product is negative.' }
      ], function () { return { t: '(' + n2s(-a) + ') × (' + n2s(-b) + ') × (' + n2s(-c) + ')', d: 'Three negatives give a negative product. Two negatives give a positive one.' }; }),
      steps: ['A product is positive when the number of negative factors is even', 'Two negatives: (' + n2s(-a) + ') × (' + n2s(-b) + ') = +' + (a * b), 'Positive answer: ' + ok]
    };
  }

  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l7A, t1l7B, t1l7C, t1l7D]);
  moreIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l7E, t1l7F]);

  /* ═══════════ 1-8 Divide Integers ═══════════ */
  T1.lessons.push({
    id: 't1l3', code: '1-8', video: 'Nzn-ALsFtkw', title: 'Divide Integers',
    sub: 'Sign rules · Fact families · Division with zero',
    calc: false,
    hintA: '🧭 Division uses the same sign rules as multiplication.',
    hintB: '👣 Divide the sizes first, then choose the sign: same signs give +, different signs give −.',
    hintC: '🗺️ 0 ÷ any number = 0. Any number ÷ 0 has no answer; we say it is undefined.',
    guide: {
      key: 'Division is the opposite of multiplication, so the sign rules are the same. Divide the sizes, then choose the sign: same signs +, different signs −.',
      rules: [
        { h: 'SAME SIGNS → (+)', b: '12 ÷ 4 = 3 · (−12) ÷ (−4) = 3' },
        { h: 'DIFFERENT → (−)', b: '12 ÷ (−4) = −3 · (−12) ÷ 4 = −3' },
        { h: 'ZERO ÷ n = 0', b: '0 ÷ (−5) = 0' },
        { h: 'n ÷ 0 = UNDEFINED', b: 'You can never divide by zero' }
      ],
      steps: [
        'Divide the two numbers as if both were positive, because the sign is decided separately.',
        'Choose the sign with the same rule as multiplication: same signs give positive, different signs give negative.',
        'Write the sign in front of the quotient, then check by multiplying back: quotient × divisor must give the dividend.',
        'If the top number is 0, the answer is 0, because nothing is being shared out.',
        'If the bottom number is 0, stop and write undefined.',
        'No number times 0 can give the top number, so there is no answer.',
      ],
      ex: [
        { t: '(−48) ÷ 6', s: [
          'Ignore the signs and divide: 48 ÷ 6 = 8.',
          'The signs are different, so the answer is negative.',
          'Answer: (−48) ÷ 6 = −8.',
          'Check: −8 × 6 = −48, which is the number we started with.',
        ] },
        { t: '(−36) ÷ (−9)', s: [
          'Ignore the signs and divide: 36 ÷ 9 = 4.',
          'Both signs are minus, so the answer is positive.',
          'Answer: (−36) ÷ (−9) = 4.',
          'Check: 4 × (−9) = −36, which is the number we started with.',
        ] },
      ],
      try: ['(−35) ÷ 5', '(−63) ÷ (−7)', '40 ÷ (−8)'],
      tryAns: ['−7', '9', '−5']
    },
    gen: {
      easy: function () {
        var dvs = ri(3, 9), qt = ri(3, 12);
        while (qt === dvs) { qt = ri(3, 12); }
        var s = sgn();
        var dvd = s * dvs * qt;
        var useFam = Math.random() < 0.5;
        var q = useFam
          ? 'Since ' + n2s(s * qt) + ' × ' + dvs + ' = ' + n2s(dvd) + ', what is ' + n2s(dvd) + ' ÷ ' + dvs + ' = ?'
          : n2s(dvd) + ' ÷ ' + dvs + ' = ?';
        return {
          q: q,
          ok: n2s(s * qt),
          wrong: fill3(n2s(s * qt), [
            { t: n2s(-s * qt), d: 'Division follows the SAME sign rules as multiplication: ' + (s > 0 ? 'same signs → (+)' : 'different signs → (−)') + '.' },
            { t: n2s(s * dvs), d: 'You divided by the wrong number — the divisor is ' + dvs + ', so ' + Math.abs(dvd) + ' ÷ ' + dvs + ' = ' + qt + '.' },
            { t: n2s(s * (qt + 2)), d: 'Recheck: ' + Math.abs(dvd) + ' ÷ ' + dvs + ' = ' + qt + ' (because ' + qt + ' × ' + dvs + ' = ' + Math.abs(dvd) + ').' }
          ], function () { return { t: n2s(s * (qt + 1)), d: 'Check with the fact family: ' + qt + ' × ' + dvs + ' = ' + Math.abs(dvd) + '.' }; }),
          steps: [
            'Divide absolute values: ' + Math.abs(dvd) + ' ÷ ' + dvs + ' = ' + qt,
            s > 0 ? 'Same signs → positive' : 'Different signs → negative',
            'Answer: ' + n2s(s * qt)
          ]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.35) {
          var NW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
          var a = ri(3, 12);
          if (Math.random() < 0.5) {
            return {
              q: '0 ÷ (' + n2s(-a) + ') = ?',
              ok: 'Always zero',
              wrong: [
                { t: 'Undefined', d: 'Undefined is when you divide BY zero. Here zero is the dividend, so the answer is 0.' },
                { t: 'Minus ' + NW[a], d: 'Zero divided by ANY non-zero number is 0 — the sign of the divisor changes nothing.' },
                { t: 'Always one', d: '0 ÷ n = 0 for every non-zero n — not 1.' }
              ],
              steps: ['Zero divided by any non-zero number is 0', 'Answer: 0']
            };
          }
          return {
            q: '(' + n2s(-a) + ') ÷ 0 = ?',
            ok: 'Undefined',
            wrong: [
              { t: 'Always zero', d: 'That rule is 0 ÷ n = 0. Here you are dividing BY zero — which is never allowed.' },
              { t: 'Minus ' + NW[a], d: 'You cannot divide by zero at all — the answer is Undefined.' },
              { t: 'Always one', d: 'n ÷ 0 has no answer — it is Undefined.' }
            ],
            steps: ['Dividing by zero is never allowed', 'Answer: Undefined']
          };
        }
        var dvs = ri(6, 12), qt = ri(6, 15);
        while (qt === dvs) { qt = ri(6, 15); }
        var sd = sgn(), sv = sgn();          /* علامة المقاموع وعلامة القاسم مستقلين */
        var dvd = sd * dvs * qt;
        var div = sv * dvs;
        var same = sd * sv > 0;
        var ansV = sd * sv * qt;
        return {
          q: n2s(dvd) + ' ÷ ' + (sv < 0 ? '(' + n2s(div) + ')' : n2s(div)) + ' = ?',
          ok: n2s(ansV),
          wrong: fill3(n2s(ansV), [
            { t: n2s(-ansV), d: 'Check the signs: ' + (same ? 'same signs → the quotient is positive' : 'different signs → the quotient is negative') + '.' },
            { t: n2s(sd * dvs), d: 'Careful: ' + Math.abs(dvd) + ' ÷ ' + Math.abs(dvs) + ' = ' + qt + '.' },
            { t: n2s(sd * sv * (qt - 3)), d: 'Recheck the division: ' + qt + ' × ' + Math.abs(dvs) + ' = ' + Math.abs(dvd) + '.' }
          ], function () { return { t: n2s(sd * sv * (qt + 1)), d: 'Check: ' + qt + ' × ' + dvs + ' = ' + Math.abs(dvd) + '.' }; }),
          steps: [
            'Divide absolute values: ' + Math.abs(dvd) + ' ÷ ' + Math.abs(dvs) + ' = ' + qt,
            same ? 'Same signs → positive' : 'Different signs → negative',
            'Check: ' + n2s(ansV) + ' × ' + n2s(div) + ' = ' + n2s(dvd)
          ]
        };
      }
    }
  });

  /* ─── 1-8 أفكار إضافية ─── */
  function t1l8A(hard) {
    var v = ri(3, hard ? 20 : 9);
    var ok = v + ' ÷ 0';
    return {
      idea: 't1l8-undefined',
      q: 'Which division is <b>undefined</b> (has no answer)?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '0 ÷ ' + v, d: '0 divided by a non-zero number is 0 — that is defined.' },
        { t: n2s(-v) + ' ÷ ' + v, d: 'A negative divided by a positive is defined: it equals −1.' },
        { t: v + ' ÷ ' + n2s(-v), d: 'That is also defined: −1.' }
      ], function () { return { t: '0 ÷ 0 + ' + v, d: 'Dividing BY zero has no answer. ' + v + ' ÷ 0 is undefined.' }; }),
      steps: ['You can divide 0 by a number: 0 ÷ ' + v + ' = 0', 'You cannot divide a number by 0', v + ' ÷ 0 is undefined']
    };
  }
  function t1l8B(hard) {
    var q2 = ri(2, hard ? 12 : 9) * (Math.random() < 0.5 ? 1 : -1);
    var a = ri(2, hard ? 15 : 9) * (Math.random() < 0.5 ? 1 : -1);
    var prod = q2 * a, miss = q2;
    var ok = n2s(miss);
    return {
      idea: 't1l8-missing',
      q: 'Fill the blank: <b>(' + n2s(prod) + ') ÷ ___ = ' + n2s(a) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(-miss), d: 'Check: ' + n2s(prod) + ' ÷ ' + n2s(miss) + ' = ' + n2s(a) + '.' },
        { t: n2s(prod), d: 'That is the dividend. Divide it by ' + n2s(a) + '.' },
        { t: n2s(prod * a), d: 'To undo a division, divide the other way: ' + n2s(prod) + ' ÷ ' + n2s(a) + '.' }
      ], function () { return { t: n2s(miss + 1), d: 'Blank = ' + n2s(prod) + ' ÷ ' + n2s(a) + ' = ' + n2s(miss) + '.' }; }),
      steps: ['Blank = dividend ÷ quotient', '= ' + n2s(prod) + ' ÷ ' + n2s(a), '= ' + n2s(miss)]
    };
  }
  function t1l8C(hard) {
    var a = ri(2, hard ? 15 : 9), b = ri(2, hard ? 12 : 8);
    var negs = hard ? 2 : 1;
    var val = negs === 2 ? a / b : -a / b;
    var ok = negs === 2 ? 'Positive' : 'Negative';
    return {
      idea: 't1l8-sign',
      q: 'Without dividing, is <b>' + (negs === 2 ? '(' + n2s(-a) + ') ÷ (' + n2s(-b) + ')' : '(' + n2s(-a) + ') ÷ ' + b) + '</b> positive or negative?',
      ok: ok + (negs === 2 ? ' — two negative signs' : ' — one negative sign'),
      wrong: fill3(ok + (negs === 2 ? ' — two negative signs' : ' — one negative sign'), [
        { t: (negs === 2 ? 'Negative' : 'Positive') + ' — because of the first number', d: 'Count the negative signs: ' + negs + '. An ' + (negs % 2 ? 'odd' : 'even') + ' number gives a ' + (negs % 2 ? 'negative' : 'positive') + ' answer.' },
        { t: 'Zero', d: 'Neither number is 0, so the quotient is not 0.' },
        { t: 'You cannot tell without dividing', d: 'The sign depends only on the signs of the two numbers.' }
      ], function () { return { t: (negs === 2 ? 'Negative' : 'Positive'), d: 'Same signs give a positive quotient; different signs give a negative one.' }; }),
      steps: ['Count the negative signs: ' + negs, negs % 2 ? 'Odd → negative quotient' : 'Even → positive quotient', 'The quotient is ' + n2s(Math.round(val * 100) / 100)]
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l8A, t1l8B, t1l8C]);

  /* ═══════════ 1-9 Divide Rational Numbers ═══════════ */
  T1.lessons.push({
    id: 't1l4', code: '1-9', video: 'sYyZ8LKGoMU', title: 'Divide Rational Numbers',
    sub: 'Keep – Change – Flip · Reciprocals',
    calc: false,
    hintA: '🧭 Dividing by a fraction is the same as multiplying by its reciprocal (the fraction turned upside down).',
    hintB: '👣 Keep the first fraction, change ÷ to ×, turn the second fraction upside down, then multiply.',
    hintC: '🗺️ Keep the first fraction, change ÷ to ×, turn the second one upside down: 3/4 ÷ (−9/8) = 3/4 × (−8/9). Then multiply and fix the sign.',
    guide: {
      key: 'Dividing by a fraction is the same as multiplying by its reciprocal (the fraction turned upside down). Example: 3/4 ÷ 2/5 = 3/4 × 5/2.',
      rules: [
        { h: 'KEEP', b: 'the first fraction stays the same' },
        { h: 'CHANGE', b: '÷ becomes ×' },
        { h: 'FLIP', b: 'the second fraction (swap top and bottom)' },
        { h: 'RECIPROCAL', b: '3/4 ↔ 4/3 · the sign stays' }
      ],
      steps: [
        'Leave the first fraction exactly as it is.',
        'The number you are dividing by is the only one that changes.',
        'Turn the division sign into a multiplication sign, because dividing by a number is the same as multiplying by its reciprocal.',
        'Turn the second fraction upside down upside down.',
        'The sign stays with the number, so −9/8 becomes −8/9.',
        'Now multiply: decide the sign first, then cancel common factors, then top × top and bottom × bottom.',
        'Simplify the answer, and check by multiplying back: answer × the number you divided by must give the first fraction.',
      ],
      ex: [
        { t: '3/4 ÷ (−9/8)', s: [
          'Keep the first fraction: 3/4.',
          'Change ÷ to × and turn the second fraction upside down: (−9/8) becomes (−8/9), so the question is 3/4 × (−8/9).',
          'The signs are different, so the answer will be negative.',
          'Cancel: 3 and 9 share 3, so 3 becomes 1 and 9 becomes 3. Then 4 and 8 share 4, so 4 becomes 1 and 8 becomes 2.',
          'Multiply what is left: top 1 × 2 = 2, bottom 1 × 3 = 3.',
          'Answer with the sign: −2/3.',
        ] },
        { t: '(−5/6) ÷ (−10/3)', s: [
          'Keep the first fraction: −5/6.',
          'Change ÷ to × and turn the second fraction upside down: (−10/3) becomes (−3/10).',
          'Both signs are minus, so the answer will be positive.',
          'Cancel: 5 and 10 share 5, so 5 becomes 1 and 10 becomes 2. Then 3 and 6 share 3, so 3 becomes 1 and 6 becomes 2.',
          'Multiply: top 1 × 1 = 1, bottom 2 × 2 = 4.',
          'Answer: 1/4.',
        ] },
      ],
      try: ['2/5 ÷ 4/15', '(−7/8) ÷ 7/2', '(−4) ÷ (−2/3)'],
      tryAns: ['3/2', '−1/4', '6']
    },
    gen: {
      easy: function () {
        if (Math.random() < 0.35) {
          var b = ri(2, 9), a = ri(1, b - 1), s = sgn();
          return {
            q: 'What is the reciprocal of ' + (s < 0 ? '−' : '') + a + '/' + b + ' ?',
            ok: (s < 0 ? '−' : '') + b + '/' + a,
            wrong: [
              { t: (s < 0 ? '−' : '') + a + '/' + b, d: 'That is the SAME fraction — the reciprocal swaps the top and the bottom.' },
              { t: (s < 0 ? '' : '−') + b + '/' + a, d: 'You swapped correctly, but the reciprocal keeps the same sign.' },
              { t: (s < 0 ? '' : '−') + a + '/' + b, d: 'You only changed the sign — the reciprocal means top and bottom swap places.' }
            ],
            steps: [
              'Reciprocal = swap the numerator and the denominator',
              (s < 0 ? '−' : '') + a + '/' + b + ' → ' + (s < 0 ? '−' : '') + b + '/' + a
            ]
          };
        }
        var b = ri(2, 9), d = ri(2, 9), a = ri(1, b - 1), c = ri(1, d - 1);
        while (a * d === b * c) { b = ri(3, 9); d = ri(3, 9); a = ri(1, b - 1); c = ri(1, d - 1); }   /* ممنوع كسرين متساويين */
        var s = sgn();
        var num = s * a * d, den = b * c;
        var ans = frac(num, den);
        return {
          q: '(' + (s < 0 ? '−' : '') + a + '/' + b + ') ÷ ' + c + '/' + d + ' = ?',
          ok: ans,
          wrong: [
            { t: frac(s * a * c, b * d), d: 'You multiplied instead of using Keep–Change–Flip: ÷ ' + c + '/' + d + ' means × ' + d + '/' + c + '.' },
            { t: frac(-num, den), d: 'Check the sign: ' + (s < 0 ? 'different signs → (−)' : 'same signs → (+)') + '.' },
            { t: frac(s * b * c, a * d), d: 'You flipped the FIRST fraction — Keep the first, Flip the second (the divisor).' }
          ],
          steps: [
            'Keep – Change – Flip: ' + (s < 0 ? '−' : '') + a + '/' + b + ' × ' + d + '/' + c,
            'Multiply: ' + (a * d) + '/' + (b * c) + (s < 0 ? ' with a (−) sign' : ''),
            'Simplify: ' + ans
          ]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.5) {
          var w = ri(2, 9), p = ri(2, 7), q = p + ri(1, 5);
          var s = sgn();
          var num = s * w * q, den = p;
          var ans = frac(num, den);
          return {
            q: '(' + n2s(s * w) + ') ÷ ' + p + '/' + q + ' = ?',
            ok: ans,
            wrong: [
              { t: frac(s * w * p, q), d: 'You multiplied by the fraction — dividing by ' + p + '/' + q + ' means multiplying by its reciprocal ' + q + '/' + p + '.' },
              { t: frac(-num, den), d: 'Watch the sign: ' + (s < 0 ? 'different signs → (−)' : 'same signs → (+)') + '.' },
              { t: frac(s * p, w * q), d: 'The whole number stays as it is — only the DIVISOR flips: ' + n2s(s * w) + ' × ' + q + '/' + p + '.' }
            ],
            steps: [
              'Keep – Change – Flip: ' + n2s(s * w) + ' × ' + q + '/' + p,
              'Multiply: ' + Math.abs(w * q) + ' × 1 tops, 1 × ' + p + ' bottoms' + (s < 0 ? ', sign (−)' : ''),
              'Answer: ' + ans
            ]
          };
        }
        var b = ri(3, 9), a = ri(1, b - 1), w = ri(2, 7);
        var s = sgn();
        var num = s * a, den = b * w;
        var ans = frac(num, den);
        return {
          q: '(' + (s < 0 ? '−' : '') + a + '/' + b + ') ÷ ' + w + ' = ?',
          ok: ans,
          wrong: [
            { t: frac(s * a * w, b), d: 'You multiplied by the whole number — dividing by ' + w + ' means the bottom is multiplied by ' + w + '.' },
            { t: frac(-num, den), d: 'Check the sign rule before answering.' },
            { t: frac(s * b * w, a), d: 'You turned the first fraction upside down — the FIRST fraction stays; dividing by ' + w + ' multiplies the denominator.' }
          ],
          steps: [
            (s < 0 ? '−' : '') + a + '/' + b + ' ÷ ' + w + ' = ' + (s < 0 ? '−' : '') + a + '/' + (b * w),
            'Sign: ' + (s < 0 ? '(−)' : '(+)'),
            'Simplify: ' + ans
          ]
        };
      }
    }
  });

  /* ─── 1-9 أفكار إضافية ─── */
  function t1l9A(hard) {
    var w = ri(1, hard ? 3 : 2), n = ri(1, 3), d = n + ri(1, 3);
    var imp = w * d + n;
    var ok = frac(d, imp);
    return {
      idea: 't1l9-reciprocal',
      q: 'What is the <b>reciprocal</b> of <b>' + w + ' ' + n + '/' + d + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(imp, d), d: 'That is the number itself as a fraction. A reciprocal turns it around: ' + d + '/' + imp + '.' },
        { t: frac(d, n), d: 'Change the whole mixed number first: ' + w + ' ' + n + '/' + d + ' = ' + imp + '/' + d + ', then flip.' },
        { t: frac(1, imp), d: 'Flip the fraction ' + imp + '/' + d + ' → ' + d + '/' + imp + '.' }
      ], function () { return { t: frac(d + 1, imp), d: w + ' ' + n + '/' + d + ' = ' + imp + '/' + d + ', so the reciprocal is ' + d + '/' + imp + '.' }; }),
      steps: ['Mixed → fraction: ' + w + ' ' + n + '/' + d + ' = ' + imp + '/' + d, 'Turn it upside down (swap top and bottom)', 'Reciprocal = ' + ok]
    };
  }
  function t1l9B(hard) {
    var a = ri(1, 3), b = a + ri(1, 3), c = ri(1, 3), d = c + ri(1, 3);
    var ok = frac(a * d, b * c);
    var bad = frac(a * c, b * d);
    return {
      idea: 't1l9-flip',
      q: 'FIND THE MISTAKE — Ali wrote <b>(' + a + '/' + b + ') ÷ (' + c + '/' + d + ') = (' + a + '/' + b + ') × (' + c + '/' + d + ') = ' + bad + '</b>.<br><b>What is the correct answer?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: bad, d: 'That is Ali\'s answer — he multiplied instead of flipping. Keep–change–FLIP: ' + a + '/' + b + ' × ' + d + '/' + c + '.' },
        { t: frac(b * c, a * d), d: 'Flip only the second fraction: ' + a + '/' + b + ' × ' + d + '/' + c + '.' },
        { t: frac(a + d, b + c), d: 'Do not add. Keep–change–flip then multiply: ' + ok + '.' }
      ], function () { return { t: frac(a * d + 1, b * c), d: a + '/' + b + ' × ' + d + '/' + c + ' = ' + ok + '.' }; }),
      steps: ['Keep the first, change ÷ to ×, flip the second', a + '/' + b + ' × ' + d + '/' + c, '= ' + ok]
    };
  }
  function t1l9C(hard) {
    var d = pick(hard ? [3, 4, 6, 8] : [2, 3, 4]), whole = d * ri(2, hard ? 8 : 5);
    var ok = String(whole * d) + ' servings';
    return {
      idea: 't1l9-servings',
      q: 'How many <b>1/' + d + '-cup</b> servings are in <b>' + whole + ' cups</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(whole / d) + ' servings', d: 'You divided the cups by ' + d + '. Each serving is 1/' + d + ' of a cup, so one cup holds ' + d + ' servings: multiply.' },
        { t: String(whole - d) + ' servings', d: 'Subtracting does not count the servings. Divide: ' + whole + ' × ' + d + '.' },
        { t: '1/' + d + ' of a serving', d: 'Each serving is smaller than a cup, so there are MORE than ' + whole + ' servings.' }
      ], function () { return { t: String(whole / d + 1) + ' servings', d: whole + ' ÷ 1/' + d + ' = ' + whole + ' × ' + d + ' = ' + (whole * d) + '.' }; }),
      steps: ['Servings = total ÷ size of one serving', whole + ' ÷ 1/' + d + ' = ' + whole + ' × ' + d, '= ' + (whole * d) + ' servings']
    };
  }
  function t1l9D(hard) {
    var b = pick([2, 3, 4]), r = ri(2, hard ? 9 : 6), miss = r / b;
    var ok = frac(r, b);
    return {
      idea: 't1l9-missing',
      q: 'Fill the blank: <b>___ ÷ 1/' + b + ' = ' + r + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(r * b), d: 'That is ' + r + ' × ' + b + '. The blank divided by 1/' + b + ' equals ' + r + ', so the blank is ' + r + ' ÷ ' + b + '.' },
        { t: frac(1, r * b), d: 'Multiply the result by the divisor: ' + r + ' × 1/' + b + '.' },
        { t: String(r), d: 'Check: ' + r + ' ÷ 1/' + b + ' = ' + (r * b) + ', not ' + r + '.' }
      ], function () { return { t: frac(r + 1, b), d: 'Blank = ' + r + ' × 1/' + b + ' = ' + ok + '.' }; }),
      steps: ['Blank = result × divisor', '= ' + r + ' × 1/' + b, '= ' + ok]
    };
  }
  /* 1-9 فكرة إضافية: إشارة القسمة قبل الحساب */
  function t1l9E(hard) {
    var a = ri(2, hard ? 12 : 7), b = ri(2, hard ? 9 : 6);
    var sa = sgn(), sb = sgn();
    var top = sa * a, bot = sb * b;
    var ok = (sa * sb > 0) ? 'Positive' : 'Negative';
    return {
      idea: 't1l9-sign',
      q: 'Without dividing, is the quotient <b>positive</b> or <b>negative</b>?<br><b>(' + n2s(top) + ') ÷ (' + n2s(bot) + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (sa * sb > 0) ? 'Negative' : 'Positive', d: 'Same signs give a positive quotient; different signs give a negative one. Here the signs are ' + (sa * sb > 0 ? 'the same' : 'different') + '.' },
        { t: 'Zero', d: 'Neither number is 0, so the quotient is not 0.' },
        { t: 'It depends on which number is bigger', d: 'Size does not change the sign — only the signs do.' }
      ], function () { return { t: (sa * sb > 0) ? 'Negative' : 'Positive', d: 'The two numbers are ' + n2s(top) + ' and ' + n2s(bot) + ' — ' + (sa * sb > 0 ? 'same sign' : 'different signs') + '.' }; }),
      steps: ['The signs are ' + (sa * sb > 0 ? 'the same' : 'different'), sa * sb > 0 ? 'Same signs → positive quotient' : 'Different signs → negative quotient', 'Answer: ' + ok]
    };
  }
  /* 1-9 فكرة إضافية: جدول — كم قطعة تطلع من الشريط؟ */
  function t1l9F(hard) {
    var den = pick(hard ? [4, 6, 8] : [2, 3, 4]);
    var num = pick([3, 5, 7, 9]);
    if (num === den) num = num + 2;
    var pieceDen = den * 2;
    var total = (num / den) / (1 / pieceDen);
    var ok = String(total);
    return {
      idea: 't1l9-pieces',
      q: 'A ribbon is <b>' + num + '/' + den + ' m</b> long. It is cut into pieces of <b>1/' + pieceDen + ' m</b> each.<br><b>How many pieces are there?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(num * pieceDen), d: 'That multiplies by the wrong number. Divide the length by the piece size: ' + num + '/' + den + ' ÷ 1/' + pieceDen + ' = ' + num + '/' + den + ' × ' + pieceDen + '.' },
        { t: String(num + pieceDen), d: 'Adding the numbers does not count the pieces. Divide the length by the piece size.' },
        { t: String(total / 2), d: 'Each piece is 1/' + pieceDen + ' m, so multiply by ' + pieceDen + ': ' + num + '/' + den + ' × ' + pieceDen + ' = ' + total + '.' }
      ], function () { return { t: String(total + 1), d: num + '/' + den + ' × ' + pieceDen + ' = ' + total + '.' }; }),
      steps: ['Number of pieces = total length ÷ piece length', num + '/' + den + ' ÷ 1/' + pieceDen + ' = ' + num + '/' + den + ' × ' + pieceDen, '= ' + total + ' pieces']
    };
  }

  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l9A, t1l9B, t1l9C, t1l9D]);
  moreIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l9E, t1l9F]);

  /* ═══════════ 1-10 Solve Problems with Rational Numbers ═══════════ */
  T1.lessons.push({
    id: 't1l5', code: '1-10', video: 'n4XzpuZdAQM', title: 'Solve Problems Involving Rational Numbers',
    sub: 'Real-life word problems · Read, Plan, Solve, Check',
    calc: true,
    hintA: '🧭 Read the story and decide: multiply or divide? "each ... for ..." means multiply. "shared equally" means divide.',
    hintB: '👣 Write the plan as one expression with the right signs (drop = negative), then calculate and check the answer.',
    hintC: '🗺️ Name the sign first: spend, fall, drop and debt are negative. Gain, rise and deposit are positive. Then write one expression and solve it.',
    guide: {
      key: 'Word problems use positive and negative numbers for money, temperature and height. Write the story as one expression with the right signs, then solve it.',
      rules: [
        { h: '+ KEY WORDS', b: 'total · more than · gain · rise · deposit' },
        { h: '− KEY WORDS', b: 'less than · loss · fall · spend · debt · drop' },
        { h: '× KEY WORDS', b: 'each · per · of · groups · every' },
        { h: '÷ KEY WORDS', b: 'shared equally · split · each gets' }
      ],
      steps: [
        'Read the story twice.',
        'The first time for what happens, the second time to underline the numbers and what each one measures.',
        'Decide the sign each word carries: spending, falling, a drop and a debt are negative; gaining, rising and a deposit are positive.',
        'Decide the operation from the words: each, per and every mean multiply; shared equally and split mean divide.',
        'Write one expression with the signs already in place, then solve it with the integer and fraction rules you know.',
        'Put the unit on the answer and check that it makes sense: a fall in temperature must come out negative, a distance must come out positive.',
      ],
      ex: [
        { t: 'Temperature drops 3.5°C every hour for 4 hours', s: [
          'Drops means the change is negative, so one hour is −3.5°C.',
          'Every hour for 4 hours means four of those changes, so multiply: (−3.5) × 4.',
          'Ignore the signs and multiply: 3.5 × 4 = 14.',
          'The signs are different, so the answer is negative: −14.',
          'Answer: the temperature changes by −14°C, which means it fell 14°C.',
        ] },
        { t: 'A debt of EGP 135 shared among 5 friends', s: [
          'A debt is money owed, so write it as negative: −135.',
          'Shared among 5 means divide by 5, so the expression is (−135) ÷ 5.',
          'Ignore the signs and divide: 135 ÷ 5 = 27.',
          'The signs are different, so the answer is negative: −27.',
          'Answer: each friend owes EGP 27, written −EGP 27.',
        ] },
      ],
      try: ['A diver descends 2.5 m/min for 6 min — change in depth?', '3/4 L of juice split equally into 6 cups'],
      tryAns: ['−15 m', '1/8 L each']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.34) {
          var rate = ri(2, 9), hrs = ri(3, 8);
          return {
            q: 'The temperature drops ' + rate + '°C every hour. What is the total change after ' + hrs + ' hours?',
            ok: n2s(-rate * hrs) + '°C',
            wrong: [
              { t: rate * hrs + '°C', d: 'A DROP is negative — the change is (−' + rate + ') × ' + hrs + '.' },
              { t: n2s(-(rate + hrs)) + '°C', d: 'You added — "every hour for ' + hrs + ' hours" means multiply: ' + rate + ' × ' + hrs + '.' },
              { t: n2s(-rate) + '°C', d: 'That is the change in ONE hour — multiply by ' + hrs + ' hours.' }
            ],
            steps: ['A drop is negative: (−' + rate + ') × ' + hrs, 'Multiply: ' + rate + ' × ' + hrs + ' = ' + (rate * hrs), 'Total change = ' + n2s(-rate * hrs) + '°C']
          };
        }
        if (r < 0.67) {
          var fr = ri(3, 6), debt = fr * ri(9, 30);
          return {
            q: 'A debt of EGP ' + debt + ' is shared equally among ' + fr + ' friends. What is each friend\'s change in money?',
            ok: '−EGP ' + (debt / fr),
            wrong: [
              { t: 'EGP ' + (debt / fr), d: 'A debt is NEGATIVE money — so the answer is −' + (debt / fr) + '.' },
              { t: '−EGP ' + debt, d: 'Sharing equally means divide by ' + fr + ', not keep the whole debt.' },
              { t: '−EGP ' + (debt * fr), d: 'You multiplied — "shared equally among ' + fr + '" means ÷ ' + fr + '.' }
            ],
            steps: ['Debt is negative: (−' + debt + ') ÷ ' + fr, 'Different signs → negative', 'Each friend: −EGP ' + (debt / fr)]
          };
        }
        var cups = ri(4, 8), num = ri(1, 3), den = num + ri(1, 3);
        var g = gcd(num * 1, den * cups) || 1;
        var ans = frac(num, den * cups);
        return {
          q: 'Ali has ' + num + '/' + den + ' L of juice and pours it equally into ' + cups + ' cups. How much juice is in each cup?',
          ok: ans + ' L',
          wrong: fill3(ans + ' L', [
            { t: frac(num * cups, den) + ' L', d: 'You multiplied — "pours equally into ' + cups + ' cups" means divide by ' + cups + '.' },
            { t: '1/' + cups + ' L', d: 'That is the number of cups — divide the juice: ' + num + '/' + den + ' ÷ ' + cups + '.' },
            { t: frac(den, num * cups) + ' L', d: 'You turned the first fraction upside down — keep it, and divide by ' + cups + '.' }
          ], function () { return { t: frac(num, den * cups * 2) + ' L', d: 'Divide the juice: ' + num + '/' + den + ' ÷ ' + cups + '.' }; }),
          steps: [
            'Plan: ' + num + '/' + den + ' ÷ ' + cups + ' = ' + num + '/' + (den * cups),
            'Simplify: ' + ans,
            'Each cup: ' + ans + ' L'
          ]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.3) {
          var rate = ri(15, 45) / 10, min = ri(4, 9);
          var val = -(Math.round(rate * min * 10) / 10);
          return {
            q: 'A diver descends ' + dec1(rate) + ' m every minute. What is the change in depth after ' + min + ' minutes?',
            ok: dec1(val) + ' m',
            wrong: fill3(dec1(val) + ' m', [
              { t: dec1(-val) + ' m', d: 'Descending means going DOWN — the change in depth is negative.' },
              { t: dec1(-(rate + min)) + ' m', d: 'You added — "every minute for ' + min + ' minutes" means multiply.' },
              { t: dec1(-Math.abs(val) - 1) + ' m', d: 'Recheck: ' + dec1(rate) + ' × ' + min + ' = ' + dec1(Math.abs(val)) + '.' }
            ], function () { return { t: dec1(-Math.abs(val) - 2) + ' m', d: 'Recheck: ' + dec1(rate) + ' × ' + min + ' = ' + dec1(Math.abs(val)) + '.' }; }),
            steps: ['Descend = negative: (−' + dec1(rate) + ') × ' + min, 'Multiply: ' + dec1(rate) + ' × ' + min + ' = ' + dec1(Math.abs(val)), 'Change = ' + dec1(val) + ' m']
          };
        }
        if (r < 0.6) {
          var rate2 = ri(12, 40), days = ri(5, 9);
          return {
            q: 'Omar spends EGP ' + rate2 + ' every day for ' + days + ' days. What is the net change in his money?',
            ok: '−EGP ' + (rate2 * days),
            wrong: [
              { t: 'EGP ' + (rate2 * days), d: 'SPENDING is negative — the net change is −' + (rate2 * days) + '.' },
              { t: '−EGP ' + (rate2 + days), d: 'You added — "every day for ' + days + ' days" means multiply.' },
              { t: '−EGP ' + (rate2 * days + rate2), d: 'That is ' + (days + 1) + ' days — the problem says ' + days + ' days only.' }
            ],
            steps: ['Spending is negative: (−' + rate2 + ') × ' + days, 'Multiply: ' + rate2 + ' × ' + days + ' = ' + (rate2 * days), 'Net change = −EGP ' + (rate2 * days)]
          };
        }
        var n = ri(1, 3), d = n + ri(1, 2);
        var w = ri(2, 3), hn = ri(1, 2), hd = hn + ri(1, 2);
        var num = n * (w * hd + hn), den = d * hd;
        var ans = frac(num, den);
        return {
          q: 'A recipe uses ' + n + '/' + d + ' cup of sugar. How much sugar is needed for ' + w + ' ' + hn + '/' + hd + ' batches?',
          ok: ans + cupWord(ans),
          wrong: [
            { t: frac(n + w * hd + hn, d + hd) + cupWord(frac(n + w * hd + hn, d + hd)), d: 'You added the amounts — "for ' + w + ' ' + hn + '/' + hd + ' batches" means MULTIPLY.' },
            { t: frac(n * (w * hd - hn), den) + cupWord(frac(n * (w * hd - hn), den)), d: 'Convert the batches correctly: ' + w + ' ' + hn + '/' + hd + ' = ' + (w * hd + hn) + '/' + hd + '.' },
            { t: frac(n * hd, d * (w * hd + hn)) + cupWord(frac(n * hd, d * (w * hd + hn))), d: 'You divided — the sugar per batch times the number of batches means multiply.' }
          ],
          steps: [
            'Convert: ' + w + ' ' + hn + '/' + hd + ' = ' + (w * hd + hn) + '/' + hd,
            'Multiply: ' + n + '/' + d + ' × ' + (w * hd + hn) + '/' + hd + ' = ' + num + '/' + den,
            'Simplify: ' + ans + ' cups'
          ]
        };
      }
    }
  });
  /* ─── 1-10 أفكار إضافية ─── */
  function t1l10A(hard) {
    var rate = ri(4, hard ? 25 : 12), mins = ri(2, 6), rise = ri(5, hard ? 40 : 20);
    var val = -rate * mins + rise;
    var ok = n2s(val) + ' m';
    return {
      idea: 't1l10-two-steps',
      q: 'A submarine descends <b>' + rate + ' m every minute</b> for <b>' + mins + ' minutes</b>, then rises <b>' + rise + ' m</b>.<br><b>What is its net change in depth?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: n2s(-rate * mins) + ' m', d: 'You stopped after the descent. Add the rise of ' + rise + ' m.' },
        { t: n2s(-rate * mins - rise) + ' m', d: 'Rising means ADD ' + rise + ', not subtract it.' },
        { t: n2s(-rate - mins + rise) + ' m', d: 'Descending ' + rate + ' m every minute for ' + mins + ' minutes multiplies: −' + rate + ' × ' + mins + '.' }
      ], function () { return { t: n2s(val + 1) + ' m', d: 'Descent: −' + rate + ' × ' + mins + ' = ' + n2s(-rate * mins) + ', then + ' + rise + ' = ' + n2s(val) + '.' }; }),
      steps: ['Descent: −' + rate + ' × ' + mins + ' = ' + n2s(-rate * mins) + ' m', 'Rise: +' + rise + ' m', 'Net change: ' + n2s(val) + ' m']
    };
  }
  function t1l10B(hard) {
    var a = -ri(2, 8), b = ri(2, 8), c = -ri(2, 8);
    var sum = a + b + c;
    var ok = frac(sum, 3) + '°C';
    return {
      idea: 't1l10-average',
      q: 'Daily temperature changes were <b>' + n2s(a) + '°C</b>, <b>' + n2s(b) + '°C</b> and <b>' + n2s(c) + '°C</b>.<br><b>What is the average change per day?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: frac(Math.abs(sum), 3) + '°C', d: 'Add with the signs first: ' + addn(a, b, c) + ' = ' + n2s(sum) + '.' },
        { t: n2s(sum) + '°C', d: 'That is the total for 3 days. Divide by 3 for the average.' },
        { t: frac(sum, 2) + '°C', d: 'There are 3 days, so divide by 3.' }
      ], function () { return { t: frac(sum + 1, 3) + '°C', d: 'Sum = ' + n2s(sum) + ', average = ' + n2s(sum) + ' ÷ 3.' }; }),
      steps: ['Sum: ' + addn(a, b, c) + ' = ' + n2s(sum), 'Average = sum ÷ 3', '= ' + ok]
    };
  }
  function t1l10C(hard) {
    var debt = ri(2, hard ? 25 : 9) * 10, fr = pick(hard ? [2, 4, 5, 8] : [2, 4, 5]);
    var ok = '−' + debt + ' ÷ ' + fr;
    return {
      idea: 't1l10-choose-expression',
      q: 'A debt of <b>EGP ' + debt + '</b> is shared equally among <b>' + fr + ' friends</b>.<br><b>Which expression gives each friend\'s change in money?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: debt + ' ÷ ' + fr, d: 'A debt is a NEGATIVE change: the answer must be −' + (debt / fr) + '.' },
        { t: '−' + debt + ' × ' + fr, d: 'Sharing means dividing, not multiplying.' },
        { t: '−' + debt + ' + ' + fr, d: 'Sharing equally divides by the number of friends.' }
      ], function () { return { t: '−' + (debt + fr) + ' ÷ ' + fr, d: 'Each share = −' + debt + ' ÷ ' + fr + ' = −' + (debt / fr) + '.' }; }),
      steps: ['A debt is negative: −' + debt, 'Shared equally → divide by ' + fr, 'Each change = −' + debt + ' ÷ ' + fr + ' = −' + (debt / fr)]
    };
  }
  addIdeas(T1.lessons[T1.lessons.length - 1].gen, [t1l10A, t1l10B, t1l10C]);


  /* ═══════════ extra ideas for the thin levels (16 Dec 2026) ═══════════
     Real questions on the lesson's own topic, chosen to be different KINDS of
     thinking (reason about the sign, spot the error, read a story, compare),
     not the same drill with new numbers. */
  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function LbyCode(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }
  function sn(n) { return (n < 0 ? '\u2212' + Math.abs(n) : String(n)); }
  function gcf(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fr(p, q) {
    if (q < 0) { p = -p; q = -q; }
    var g = gcf(p, q); p = p / g; q = q / g;
    if (q === 1) return sn(p);
    return (p < 0 ? '\u2212' : '') + Math.abs(p) + '/' + q;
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

  /* ---- 1-4 Subtract Integers ---- */
  function t1x4A() {                       /* read a story: how much did it change */
    var night = -ri(2, 12), noon = ri(1, 12), ch = noon - night;
    var okTxt = sn(ch) + '\u00b0C';
    return {
      idea: 't1x4-change',
      q: 'The temperature was <b>' + sn(night) + '\u00b0C</b> at night and <b>' + sn(noon) + '\u00b0C</b> by noon.<br><b>How much did the temperature change?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: sn(-ch) + '\u00b0C', d: 'The change is new temperature minus old: ' + sn(noon) + ' \u2212 (' + sn(night) + ').' },
        { t: sn(noon + night) + '\u00b0C', d: 'That adds the two readings. Change means subtract.' },
        { t: sn(Math.abs(night)) + '\u00b0C', d: 'That is the size of the starting reading, not the change.' },
        { t: sn(noon) + '\u00b0C', d: 'That is the noon reading on its own.' },
        { t: sn(ch + 1) + '\u00b0C', d: 'Subtract carefully: ' + sn(noon) + ' \u2212 (' + sn(night) + ').' }
      ]),
      steps: ['Change = noon \u2212 night = ' + sn(noon) + ' \u2212 (' + sn(night) + ')',
              'Subtracting a negative is adding: ' + sn(noon) + ' + ' + Math.abs(night),
              'Change = ' + okTxt]
    };
  }
  function t1x4B() {                       /* spot the error */
    var a = ri(3, 12), b = -ri(2, 9), right = a - b, wrong = a + b;
    var okTxt = 'They subtracted ' + Math.abs(b) + ' instead of adding it';
    return {
      idea: 't1x4-error',
      q: 'A student wrote <b>' + a + ' \u2212 (' + sn(b) + ') = ' + wrong + '</b>.<br><b>What went wrong?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'They added ' + Math.abs(b) + ' instead of subtracting it', d: 'The number being subtracted is negative, so ' + a + ' \u2212 (' + sn(b) + ') = ' + a + ' + ' + Math.abs(b) + ' = ' + right + '.' },
        { t: 'Nothing — the answer is correct', d: 'Check it: ' + a + ' \u2212 (' + sn(b) + ') = ' + a + ' + ' + Math.abs(b) + ' = ' + right + ', not ' + wrong + '.' },
        { t: 'They made a mistake with the order of operations', d: 'There is only one operation here. The slip is in the sign.' },
        { t: 'They forgot to keep the answer negative', d: 'The size is wrong too, not only the sign.' }
      ]),
      steps: ['Subtracting a negative adds its size: ' + a + ' \u2212 (' + sn(b) + ') = ' + a + ' + ' + Math.abs(b),
              'That gives ' + right + ', but the student wrote ' + wrong,
              'The student subtracted the ' + Math.abs(b) + ' instead of adding it']
    };
  }
  function t1x4C() {                       /* reason about the sign, no computing */
    var a = ri(2, 15), b = -ri(2, 15), v = a - b;
    var okTxt = v > 0 ? 'Positive' : 'Negative';
    return {
      idea: 't1x4-sign',
      q: 'Without working out the number, is <b>' + a + ' \u2212 (' + sn(b) + ')</b> positive or negative?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: v > 0 ? 'Negative' : 'Positive', d: 'Subtracting a negative is adding: ' + a + ' + ' + Math.abs(b) + ', and that is ' + okTxt.toLowerCase() + '.' },
        { t: 'Zero', d: 'The two distances from 0 do not cancel: ' + a + ' + ' + Math.abs(b) + ' is not 0.' },
        { t: 'It could be either', d: 'Both numbers are known, so the sign is known: ' + a + ' + ' + Math.abs(b) + '.' }
      ]),
      steps: ['Subtracting a negative is the same as adding: ' + a + ' + ' + Math.abs(b),
              'Two positive amounts add up, so the result is ' + okTxt.toLowerCase(),
              'Answer: ' + okTxt]
    };
  }
  function t1x4D() {                       /* which subtraction is greater */
    var a = ri(3, 12), b = ri(2, 9), withNeg = a - (-b), plain = a - b;
    var okTxt = a + ' \u2212 (\u2212' + b + ')';
    return {
      idea: 't1x4-compare',
      q: 'Which is <b>greater</b>: <b>' + a + ' \u2212 (\u2212' + b + ')</b> or <b>' + a + ' \u2212 ' + b + '</b>?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: a + ' \u2212 ' + b, d: 'The first one adds ' + b + ' (' + withNeg + '), the second subtracts it (' + plain + ').' },
        { t: 'They are equal', d: 'One adds ' + b + ' and the other subtracts it, so they differ by ' + (2 * b) + '.' },
        { t: 'You cannot compare them', d: 'Work both out: ' + withNeg + ' and ' + plain + '.' }
      ]),
      steps: [a + ' \u2212 (\u2212' + b + ') = ' + a + ' + ' + b + ' = ' + withNeg,
              a + ' \u2212 ' + b + ' = ' + plain,
              withNeg + ' is greater, so the answer is ' + okTxt]
    };
  }
  moreIdeas(LbyCode(T1, '1-4').gen, [t1x4A, t1x4B, t1x4C, t1x4D]);

  /* ---- 1-5 Add and Subtract Rational Numbers ---- */
  function t1x5A() {                       /* sign reasoning with fractions */
    var den = pick([4, 5, 8, 10]), p = ri(1, den - 1), q = ri(1, den - 1);
    if (p === q) q = (q % (den - 1)) + 1;
    var val = (p - q) / den;
    if (val === 0) q = q + 1;
    var okTxt = val > 0 ? 'Positive' : 'Negative';
    return {
      idea: 't1x5-sign',
      q: 'Without working it out, is <b>' + fr(p, den) + ' \u2212 ' + fr(q, den) + '</b> positive or negative?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: val > 0 ? 'Negative' : 'Positive', d: 'Compare the numerators over the same denominator ' + den + ': ' + p + ' \u2212 ' + q + ' = ' + (p - q) + '.' },
        { t: 'Zero', d: 'The numerators are different: ' + p + ' \u2212 ' + q + ' = ' + (p - q) + '.' },
        { t: 'It could be either', d: 'Same denominator, so just compare ' + p + ' and ' + q + '.' }
      ]),
      steps: ['Same denominator ' + den + ', so compare the numerators: ' + p + ' \u2212 ' + q + ' = ' + (p - q),
              (p - q) + ' is ' + (p - q > 0 ? 'positive' : 'negative'),
              'Answer: ' + okTxt]
    };
  }
  function t1x5B() {                       /* which expression matches the story */
    var start = pick([2.5, 3.5, 4.25, 5.5]), drop = pick([4.5, 5.25, 6.5]);
    var end = n1(start - drop);
    var okTxt = end + ' \u2212 ' + start;
    return {
      idea: 't1x5-story',
      q: 'The temperature was <b>' + start + '\u00b0C</b> and is now <b>' + end + '\u00b0C</b>.<br><b>Which expression gives the change in temperature?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: start + ' \u2212 ' + end, d: 'Change = new \u2212 old = ' + end + ' \u2212 ' + start + '; that gives ' + n1(end - start) + '.' },
        { t: start + ' + ' + end, d: 'Adding the two readings does not give a change.' },
        { t: drop + ' \u2212 ' + start, d: 'Use the two readings in the question: ' + end + ' and ' + start + '.' },
        { t: end + ' + ' + start, d: 'Change means subtract the old reading from the new one.' }
      ]),
      steps: ['Change = new temperature \u2212 old temperature',
              'New = ' + end + ', old = ' + start,
              'So the expression is ' + okTxt + ' = ' + n1(end - start)]
    };
  }
  function t1x5C() {                       /* compare two negative fractions */
    var den = pick([4, 5, 8, 10]), p = ri(1, den - 1), q = ri(1, den - 1);
    if (p === q) q = (q % (den - 1)) + 1;
    var x = -p / den, y = -q / den;
    var bigger = x > y ? fr(-p, den) : fr(-q, den);
    var smaller = x > y ? fr(-q, den) : fr(-p, den);
    return {
      idea: 't1x5-negCompare',
      q: 'Which is <b>greater</b>: <b>' + fr(-p, den) + '</b> or <b>' + fr(-q, den) + '</b>?',
      ok: bigger,
      wrong: wrongPick(bigger, [
        { t: smaller, d: 'On the left of 0 the number closer to 0 is greater. Sizes: ' + dx(Math.abs(x)) + ' and ' + dx(Math.abs(y)) + '.' },
        { t: 'They are equal', d: 'The two sizes are different: ' + dx(Math.abs(x)) + ' and ' + dx(Math.abs(y)) + '.' },
        { t: 'You cannot compare two negative fractions', d: 'Any two numbers can be compared on the number line.' },
        { t: fr(-(p + q), den), d: 'Compare the two fractions given, do not combine them.' }
      ]),
      steps: ['Both are negative, so the one nearer 0 is greater',
              'Sizes: ' + dx(Math.abs(x)) + ' and ' + dx(Math.abs(y)),
              'Answer: ' + bigger]
    };
  }
  moreIdeas(LbyCode(T1, '1-5').gen, [t1x5A, t1x5B, t1x5C]);

  /* ---- 1-6 Multiply Integers ---- */
  function t1x6A() {                       /* three factors */
    var a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
    var pat = pick([[-1, 1, -1], [1, -1, -1], [-1, -1, 1], [1, 1, -1], [-1, -1, -1], [1, -1, 1]]);
    var parts = [a * pat[0], b * pat[1], c * pat[2]];
    var val = parts[0] * parts[1] * parts[2];
    var negs = pat.filter(function (x) { return x < 0; }).length;
    var okTxt = sn(val);
    return {
      idea: 't1x6-three',
      q: 'Compute <b>(' + sn(parts[0]) + ') \u00d7 (' + sn(parts[1]) + ') \u00d7 (' + sn(parts[2]) + ')</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: sn(-val), d: negs + ' negative sign' + (negs === 1 ? '' : 's') + ' gives a ' + (negs % 2 ? 'negative' : 'positive') + ' product.' },
        { t: sn(parts[0] + parts[1] + parts[2]), d: 'Multiply the three numbers, do not add them.' },
        { t: sn(val * 2), d: 'Multiply all three: ' + Math.abs(parts[0]) + ' \u00d7 ' + Math.abs(parts[1]) + ' \u00d7 ' + Math.abs(parts[2]) + '.' },
        { t: sn(Math.abs(val) + 1), d: 'Multiply the sizes, then fix the sign.' },
        { t: sn(-Math.abs(val) - 1), d: 'Multiply the sizes, then fix the sign.' }
      ]),
      steps: ['Count the negative signs: ' + negs + ' \u2192 ' + (negs % 2 ? 'negative product' : 'positive product'),
              'Multiply the sizes: ' + Math.abs(parts[0]) + ' \u00d7 ' + Math.abs(parts[1]) + ' \u00d7 ' + Math.abs(parts[2]) + ' = ' + Math.abs(val),
              'Answer: ' + okTxt]
    };
  }
  function t1x6B() {                       /* spot the error */
    var a = ri(2, 9), b = ri(2, 9);
    var okTxt = 'Two negatives give a positive product';
    return {
      idea: 't1x6-error',
      q: 'A student wrote <b>(' + sn(-a) + ') \u00d7 (' + sn(-b) + ') = ' + sn(-a * b) + '</b>.<br><b>What went wrong?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'They multiplied the numbers wrongly', d: a + ' \u00d7 ' + b + ' = ' + a * b + ' is right; only the sign is wrong.' },
        { t: 'Nothing — the answer is correct', d: 'A negative times a negative is positive: (' + sn(-a) + ') \u00d7 (' + sn(-b) + ') = ' + a * b + '.' },
        { t: 'They forgot to add the numbers first', d: 'This question multiplies; there is nothing to add.' },
        { t: 'They used the wrong power of ten', d: 'These are whole numbers, so no place value is involved.' }
      ]),
      steps: ['Same signs multiply to a positive: (' + sn(-a) + ') \u00d7 (' + sn(-b) + ') = +' + (a * b),
              'The student wrote ' + sn(-a * b) + ', keeping a minus that should not be there',
              'Answer: ' + okTxt]
    };
  }
  function t1x6C() {                       /* powers */
    var a = ri(2, 9), sq = a * a, cube = a * a * a, askCube = pick([0, 1]) === 1;
    var okTxt = askCube ? sn(-cube) : sn(sq);
    return {
      idea: 't1x6-power',
      q: askCube ? ('What is <b>(' + sn(-a) + ')\u00b3</b>?') : ('What is <b>(' + sn(-a) + ')\u00b2</b>?'),
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: askCube ? sn(cube) : sn(-sq), d: 'A negative number to an ' + (askCube ? 'odd' : 'even') + ' power is ' + (askCube ? 'negative' : 'positive') + '.' },
        { t: sn(askCube ? -a * 3 : -a * 2), d: 'A power is repeated multiplication, not multiplication by 2 or 3.' },
        { t: sn(askCube ? a * 3 : a * 2), d: 'Multiply ' + sn(-a) + ' by itself' + (askCube ? ' three times' : ' twice') + '.' },
        { t: sn(askCube ? -(sq) : -cube), d: 'Check the power: ' + (askCube ? 'cube' : 'square') + ' of ' + Math.abs(a) + '.' },
        { t: sn(askCube ? sq : cube), d: 'Check which power the question asks for.' }
      ]),
      steps: [askCube ? 'Write it out: (' + sn(-a) + ') \u00d7 (' + sn(-a) + ') \u00d7 (' + sn(-a) + ')' : 'Write it out: (' + sn(-a) + ') \u00d7 (' + sn(-a) + ')',
              askCube ? 'Two negatives make a positive, and the third makes it negative' : 'A negative times a negative is positive',
              'Answer: ' + okTxt]
    };
  }
  moreIdeas(LbyCode(T1, '1-6').gen, [t1x6A, t1x6B, t1x6C]);

  /* ---- 1-8 Divide Integers (medium) ---- */
  function t1x8A() {
    var per = ri(2, 15), mins = ri(2, 10), total = -per * mins;
    var okTxt = sn(-per) + ' m';
    return {
      idea: 't1x8-rate',
      q: 'A diver\u2019s depth changed by <b>' + sn(total) + ' m</b> over <b>' + mins + ' minutes</b> at a steady rate.<br><b>What was the change each minute?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: sn(per) + ' m', d: 'The total change is negative and the minutes are positive, so the rate is negative.' },
        { t: sn(total) + ' m', d: 'That is the whole change over ' + mins + ' minutes. Divide by the minutes.' },
        { t: sn(-(per * mins)) + ' m', d: 'Divide: ' + sn(total) + ' \u00f7 ' + mins + ' = ' + sn(-per) + '.' },
        { t: sn(total + mins) + ' m', d: 'Divide the change by the number of minutes.' },
        { t: sn(-per - 1) + ' m', d: 'Divide exactly: ' + Math.abs(total) + ' \u00f7 ' + mins + '.' }
      ]),
      steps: ['Rate = total change \u00f7 minutes = ' + sn(total) + ' \u00f7 ' + mins,
              'Different signs give a negative quotient: ' + Math.abs(total) + ' \u00f7 ' + mins + ' = ' + per,
              'Change each minute = ' + okTxt]
    };
  }
  function t1x8C() {
    var c = pick([2, 3, 4, 5, 6]), a = ri(2, 9), b = c * ri(1, 3);
    var okTxt = sn((a * b) / c);
    return {
      idea: 't1x8-twoStep',
      q: 'Compute <b>(' + sn(-a) + ' \u00d7 ' + b + ') \u00f7 (' + sn(-c) + ')</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: sn(-(a * b) / c), d: 'A negative divided by a negative is positive.' },
        { t: sn(a * b * c), d: 'Do the multiplication first, then divide by ' + c + '.' },
        { t: sn(-a * b * c), d: 'The two negatives cancel: (' + sn(-a * b) + ') \u00f7 (' + sn(-c) + ').' },
        { t: sn(a * b - c), d: 'Divide, do not subtract.' },
        { t: sn(-(a * b) / c - 1), d: 'Divide exactly: ' + Math.abs(a * b) + ' \u00f7 ' + c + '.' }
      ]),
      steps: ['Multiply first: (' + sn(-a) + ') \u00d7 ' + b + ' = ' + sn(-a * b),
              'Divide: ' + sn(-a * b) + ' \u00f7 (' + sn(-c) + ') \u2014 same signs give a positive',
              'Answer: ' + okTxt]
    };
  }
  moreIdeas(LbyCode(T1, '1-8').gen, [t1x8A, t1x8C]);

  /* ══════════ أفكار إضافية · توبيك 1 (الجولة الثانية) ══════════ */

  /* ---- 1-1 ---- */
  function t1l1D(hard) {
    var v = ri(3, hard ? 60 : 20);
    var k = pick([
      ['A submarine is <b>' + v + ' m below sea level</b>.', 'its position'],
      ['The temperature is <b>' + v + ' degrees below zero</b>.', 'the temperature'],
      ['An account is <b>EGP ' + v + ' overdrawn</b>.', 'the balance'],
      ['A lift goes <b>' + v + ' floors down</b> from the ground floor.', 'the floor it stops at']
    ]);
    var ok = sn(-v);
    return {
      idea: 't1l1-situation',
      q: k[0] + '<br><b>Which integer shows ' + k[1] + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(v), d: 'That is the size only. “Down” and “below” mean negative, so the answer is ' + sn(-v) + '.' },
        { t: '0', d: '0 is the starting level. The value is ' + v + ' below it: ' + sn(-v) + '.' },
        { t: sn(-(v + 2)), d: 'The size is ' + v + ', so the integer is ' + sn(-v) + '.' }
      ], function () { return { t: sn(-(v + 1)), d: v + ' below zero is ' + sn(-v) + '.' }; }),
      steps: ['Below zero means negative', v + ' below zero = ' + sn(-v), 'Answer: ' + sn(-v)]
    };
  }
  function t1l1E(hard) {
    var v = ri(3, hard ? 50 : 15);
    var ok = '|' + sn(-v) + '| = |' + v + '| = ' + v;
    return {
      idea: 't1l1-same-abs',
      q: 'Which statement about <b>' + sn(-v) + '</b> and <b>' + v + '</b> is true?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '|' + sn(-v) + '| is bigger, because of the minus sign', d: 'The minus sign does not change the distance: |' + sn(-v) + '| = ' + v + '.' },
        { t: '|' + v + '| is bigger, because ' + v + ' is positive', d: 'Both numbers are ' + v + ' away from 0, so both absolute values are ' + v + '.' },
        { t: '|' + sn(-v) + '| = ' + sn(-v), d: 'Absolute value is a distance. It is never negative: |' + sn(-v) + '| = ' + v + '.' }
      ], function () { return { t: '|' + sn(-v) + '| = ' + (v + 1), d: sn(-v) + ' is ' + v + ' away from 0.' }; }),
      steps: ['|' + sn(-v) + '| = ' + v, '|' + v + '| = ' + v, 'The two distances are equal']
    };
  }
  function t1l1F(hard) {
    var mags = [], i;
    while (mags.length < 4) { var m = ri(3, hard ? 40 : 12); if (mags.indexOf(m) < 0) mags.push(m); }
    var nums = mags.map(function (m) { return sgn() * m; });
    var bi = mags.indexOf(Math.max.apply(null, mags));
    var ok = sn(nums[bi]) + ' — it is ' + mags[bi] + ' away from 0';
    var ws = [];
    for (i = 0; i < 4; i++) {
      if (i === bi) continue;
      ws.push({ t: sn(nums[i]) + ' — it is ' + mags[i] + ' away from 0', d: 'Compare the distances: |' + sn(nums[i]) + '| = ' + mags[i] + ' and |' + sn(nums[bi]) + '| = ' + mags[bi] + '.' });
    }
    return {
      idea: 't1l1-greatest-abs',
      q: 'Which number has the <b>greatest absolute value</b>?<br>' + nums.map(function (n) { return '<b>' + sn(n) + '</b>'; }).join(' · '),
      ok: ok,
      wrong: ws,
      steps: ['Absolute value = distance from 0', nums.map(function (n) { return '|' + sn(n) + '| = ' + Math.abs(n); }).join(', '), 'The biggest distance is ' + mags[bi] + ', so the answer is ' + sn(nums[bi])]
    };
  }
  function t1l1G(hard) {
    var a = ri(3, hard ? 30 : 12), b = a + ri(1, 6);
    var ok = sn(-a) + ' — it is ' + a + ' away from 0';
    return {
      idea: 't1l1-closer-zero',
      q: 'Which number is <b>closer to 0</b>: ' + sn(-a) + ' or ' + sn(-b) + '?',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-b) + ' — it is ' + b + ' away from 0', d: 'Compare the distances: ' + a + ' is smaller than ' + b + ', so ' + sn(-a) + ' is closer to 0.' },
        { t: 'They are the same distance from 0', d: '|' + sn(-a) + '| = ' + a + ' and |' + sn(-b) + '| = ' + b + '. The distances are different.' },
        { t: sn(-b) + ' — the bigger number is always closer', d: 'Both are negative. The one nearer 0 has the smaller distance: ' + a + '.' }
      ], function () { return { t: sn(-(a + 1)), d: a + ' is smaller than ' + b + ', so ' + sn(-a) + ' is closer to 0.' }; }),
      steps: ['|' + sn(-a) + '| = ' + a, '|' + sn(-b) + '| = ' + b, a + ' < ' + b + ', so ' + sn(-a) + ' is closer to 0']
    };
  }
  moreIdeas(LbyCode(T1, '1-1').gen, [t1l1D, t1l1E, t1l1F, t1l1G]);

  /* ---- 1-2 ---- */
  function t1l2D(hard) {
    var pairs = hard ? [[3, 8], [7, 20], [9, 25], [5, 8], [11, 40]] : [[1, 4], [3, 4], [1, 5], [7, 10], [3, 5]];
    var p = pick(pairs), n = p[0], d = p[1], val = n / d;
    var ok = String(val);
    return {
      idea: 't1l2-frac-dec',
      q: 'Which decimal is equal to <b>' + n + '/' + d + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n * d), d: 'Multiplying does not give a decimal. Divide: ' + n + ' ÷ ' + d + ' = ' + ok + '.' },
        { t: String(Math.round((val + 0.1) * 1000) / 1000), d: 'Divide the top by the bottom: ' + n + ' ÷ ' + d + ' = ' + ok + '.' },
        { t: String(Math.round((val - 0.02) * 1000) / 1000), d: 'Divide exactly: ' + n + ' ÷ ' + d + ' = ' + ok + '.' }
      ], function () { return { t: String(Math.round((val + 0.05) * 1000) / 1000), d: n + ' ÷ ' + d + ' = ' + ok + '.' }; }),
      steps: ['Divide the top by the bottom: ' + n + ' ÷ ' + d, n + ' ÷ ' + d + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t1l2E(hard) {
    var hardSets = [
      [{ f: '5/9', rep: true, why: '5 ÷ 9 = 0.555… and it keeps going' },
       { f: '7/20', rep: false, why: '7 ÷ 20 = 0.35 and it stops' },
       { f: '9/25', rep: false, why: '9 ÷ 25 = 0.36 and it stops' },
       { f: '3/8', rep: false, why: '3 ÷ 8 = 0.375 and it stops' }],
      [{ f: '4/11', rep: true, why: '4 ÷ 11 = 0.3636… and it keeps going' },
       { f: '5/8', rep: false, why: '5 ÷ 8 = 0.625 and it stops' },
       { f: '3/20', rep: false, why: '3 ÷ 20 = 0.15 and it stops' },
       { f: '7/25', rep: false, why: '7 ÷ 25 = 0.28 and it stops' }],
      [{ f: '7/12', rep: true, why: '7 ÷ 12 = 0.58333… and it keeps going' },
       { f: '9/40', rep: false, why: '9 ÷ 40 = 0.225 and it stops' },
       { f: '11/20', rep: false, why: '11 ÷ 20 = 0.55 and it stops' },
       { f: '13/25', rep: false, why: '13 ÷ 25 = 0.52 and it stops' }]
    ];
    var easySets = [
      [{ f: '1/3', rep: true, why: '1 ÷ 3 = 0.333… and it keeps going' },
       { f: '3/4', rep: false, why: '3 ÷ 4 = 0.75 and it stops' },
       { f: '1/5', rep: false, why: '1 ÷ 5 = 0.2 and it stops' },
       { f: '7/10', rep: false, why: '7 ÷ 10 = 0.7 and it stops' }],
      [{ f: '2/3', rep: true, why: '2 ÷ 3 = 0.666… and it keeps going' },
       { f: '1/8', rep: false, why: '1 ÷ 8 = 0.125 and it stops' },
       { f: '1/4', rep: false, why: '1 ÷ 4 = 0.25 and it stops' },
       { f: '3/5', rep: false, why: '3 ÷ 5 = 0.6 and it stops' }],
      [{ f: '5/6', rep: true, why: '5 ÷ 6 = 0.8333… and it keeps going' },
       { f: '2/5', rep: false, why: '2 ÷ 5 = 0.4 and it stops' },
       { f: '3/8', rep: false, why: '3 ÷ 8 = 0.375 and it stops' },
       { f: '1/2', rep: false, why: '1 ÷ 2 = 0.5 and it stops' }],
      [{ f: '1/9', rep: true, why: '1 ÷ 9 = 0.111… and it keeps going' },
       { f: '1/4', rep: false, why: '1 ÷ 4 = 0.25 and it stops' },
       { f: '7/10', rep: false, why: '7 ÷ 10 = 0.7 and it stops' },
       { f: '3/4', rep: false, why: '3 ÷ 4 = 0.75 and it stops' }]
    ];
    var set = pick(hard ? hardSets : easySets);
    var okItem = set.filter(function (x) { return x.rep; })[0];
    var ws = set.filter(function (x) { return !x.rep; }).map(function (x) { return { t: x.f, d: x.why + '. A decimal that stops is not repeating.' }; });
    return {
      idea: 't1l2-repeating',
      q: 'Which fraction is a <b>repeating decimal</b>?',
      ok: okItem.f,
      wrong: ws,
      steps: ['Divide the top by the bottom', okItem.why, 'Answer: ' + okItem.f]
    };
  }
  function t1l2F(hard) {
    var x = ri(1, 8) / 10, y = Math.round((x + pick([0.05, 0.1, 0.2, 0.3])) * 100) / 100;
    var ok = sn(-x);
    return {
      idea: 't1l2-neg-dec',
      q: 'Which number is <b>greater</b>: <b>' + sn(-x) + '</b> or <b>' + sn(-y) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-y), d: 'For negatives the one closer to 0 is greater. ' + sn(-x) + ' is ' + x + ' from 0, ' + sn(-y) + ' is ' + y + '.' },
        { t: 'They are equal', d: 'The distances are different: ' + x + ' and ' + y + ', so the numbers are different.' },
        { t: 'Neither — negatives cannot be compared', d: 'Negatives sit on the number line. ' + sn(-x) + ' is to the right of ' + sn(-y) + '.' }
      ], function () { return { t: sn(-(Math.round((x - 0.1) * 100) / 100)), d: sn(-x) + ' is ' + x + ' from 0, so it is greater than ' + sn(-y) + '.' }; }),
      steps: ['Distance from 0: ' + x + ' and ' + y, 'The smaller distance is the greater negative', 'Answer: ' + sn(-x)]
    };
  }
  function t1l2G(hard) {
    var a = ri(2, 7) / 10, b = Math.round((a + 0.1) * 10) / 10;
    var mid = Math.round((a + b) / 2 * 100) / 100;
    var ok = String(mid);
    return {
      idea: 't1l2-between',
      q: 'Which number is <b>between</b> ' + a + ' and ' + b + '?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b), d: b + ' is the end of the range, not between. The middle is ' + ok + '.' },
        { t: String(a), d: a + ' is the start of the range, not between. The middle is ' + ok + '.' },
        { t: String(Math.round((b + 0.1) * 100) / 100), d: 'That is bigger than ' + b + '. Between ' + a + ' and ' + b + ' is ' + ok + '.' }
      ], function () { return { t: String(Math.round((a + 0.01) * 100) / 100 + 0.1), d: a + ' < ' + ok + ' < ' + b + '.' }; }),
      steps: [a + ' < ? < ' + b, 'The middle of ' + a + ' and ' + b + ' is ' + ok, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-2').gen, [t1l2D, t1l2E, t1l2F, t1l2G]);

  /* ---- 1-3 ---- */
  function t1l3D(hard) {
    var a = -ri(2, hard ? 20 : 9), b = ri(2, hard ? 20 : 9), c = -ri(2, hard ? 15 : 9);
    var s = a + b + c, ok = sn(s);
    return {
      idea: 't1l3-three',
      q: 'Add: <b>' + addn(a, b, c) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(a + b), d: 'You stopped after two numbers. Add the third too: ' + sn(a + b) + ' + ' + sn(c) + ' = ' + ok + '.' },
        { t: sn(-s), d: 'Check the signs. The total is ' + ok + ', not ' + sn(-s) + '.' },
        { t: sn(s + 2), d: 'Add step by step: ' + sn(a) + ' + ' + sn(b) + ' = ' + sn(a + b) + ', then ' + sn(a + b) + ' + ' + sn(c) + ' = ' + ok + '.' }
      ], function () { return { t: sn(s + 1), d: sn(a) + ' + ' + sn(b) + ' = ' + sn(a + b) + ', and ' + sn(a + b) + ' + ' + sn(c) + ' = ' + ok + '.' }; }),
      steps: [sn(a) + ' + ' + sn(b) + ' = ' + sn(a + b), sn(a + b) + ' + ' + sn(c) + ' = ' + sn(s), 'Answer: ' + ok]
    };
  }
  function t1l3E(hard) {
    var k = ri(2, hard ? 15 : 8);
    var opts = [
      { t: sn(-(k + 5)) + ' + ' + k, v: -5 },
      { t: (k + 5) + ' + ' + sn(-k), v: 5 },
      { t: (k + 3) + ' + ' + (k + 4), v: 2 * k + 7 },
      { t: sn(-k) + ' + ' + (k + 6), v: 6 }
    ];
    var ok = opts[0].t;
    var ws = opts.slice(1).map(function (o) { return { t: o.t, d: 'That sum is ' + sn(o.v) + ', not negative. ' + opts[0].t + ' = ' + sn(-5) + '.' }; });
    return {
      idea: 't1l3-which-negative',
      q: 'Which sum is <b>negative</b>?',
      ok: ok,
      wrong: ws,
      steps: ['The negative number is bigger in size: ' + (k + 5) + ' > ' + k, sn(-(k + 5)) + ' + ' + k + ' = ' + sn(-5), 'Answer: ' + ok]
    };
  }
  function t1l3F(hard) {
    var t0 = -ri(3, hard ? 20 : 9), up = ri(2, hard ? 15 : 8), down = ri(2, hard ? 12 : 6);
    var mid = t0 + up, end = mid - down, ok = sn(end) + '°C';
    return {
      idea: 't1l3-weather',
      q: 'At 6 a.m. the temperature was <b>' + sn(t0) + '°C</b>. It rose <b>' + up + '°C</b> by noon, then fell <b>' + down + '°C</b> by evening.<br><b>What was the temperature in the evening?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(t0 - up - down) + '°C', d: 'Rising means add. ' + sn(t0) + ' + ' + up + ' = ' + sn(mid) + '.' },
        { t: sn(end + 2) + '°C', d: 'Step by step: ' + sn(t0) + ' + ' + up + ' = ' + sn(mid) + ', then ' + sn(mid) + ' − ' + down + ' = ' + sn(end) + '.' },
        { t: sn(mid) + '°C', d: 'That is the noon temperature. Then it fell ' + down + '°C: ' + sn(mid) + ' − ' + down + ' = ' + sn(end) + '.' }
      ], function () { return { t: sn(end + 1) + '°C', d: sn(mid) + ' − ' + down + ' = ' + sn(end) + '.' }; }),
      steps: [sn(t0) + ' + ' + up + ' = ' + sn(mid), sn(mid) + ' − ' + down + ' = ' + sn(end), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-3').gen, [t1l3D, t1l3E, t1l3F]);

  /* ---- 1-4 ---- */
  function t1l4D(hard) {
    var a = ri(2, hard ? 18 : 9), b = -ri(2, hard ? 15 : 9), c = ri(2, hard ? 12 : 8);
    var s = a - b - c, ok = sn(s);
    return {
      idea: 't1l4-chain',
      q: 'Compute <b>' + sn(a) + ' − (' + sn(b) + ') − ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(a + b - c), d: 'Minus a negative means plus: ' + sn(a) + ' − (' + sn(b) + ') = ' + sn(a - b) + '.' },
        { t: sn(a - b + c), d: 'The last step subtracts ' + c + ': ' + sn(a - b) + ' − ' + c + ' = ' + ok + '.' },
        { t: sn(-s), d: 'Check the signs. ' + sn(a - b) + ' − ' + c + ' = ' + ok + '.' }
      ], function () { return { t: sn(s + 1), d: sn(a) + ' − (' + sn(b) + ') = ' + sn(a - b) + ', then ' + sn(a - b) + ' − ' + c + ' = ' + ok + '.' }; }),
      steps: ['Minus ' + sn(b) + ' is plus ' + sn(-b) + ': ' + sn(a) + ' + ' + sn(-b) + ' = ' + sn(a - b), sn(a - b) + ' − ' + c + ' = ' + sn(s), 'Answer: ' + ok]
    };
  }
  function t1l4E(hard) {
    var k = ri(2, hard ? 12 : 7);
    var opts = [
      { t: k + ' − (−' + (k + 3) + ')', v: 2 * k + 3 },
      { t: k + ' − ' + (k + 3), v: -3 },
      { t: '−' + k + ' − ' + (k + 3), v: -2 * k - 3 },
      { t: '−' + k + ' − (−' + (k + 3) + ')', v: 3 }
    ];
    var ok = opts[0].t;
    var ws = opts.slice(1).map(function (o) { return { t: o.t, d: 'That one equals ' + sn(o.v) + '. ' + opts[0].t + ' = ' + sn(2 * k + 3) + '.' }; });
    return {
      idea: 't1l4-greatest',
      q: 'Which expression has the <b>greatest</b> value?',
      ok: ok,
      wrong: ws,
      steps: ['Minus a negative adds: ' + k + ' − (−' + (k + 3) + ') = ' + k + ' + ' + (k + 3), k + ' + ' + (k + 3) + ' = ' + (2 * k + 3), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-4').gen, [t1l4D, t1l4E]);

  /* ---- 1-5 ---- */
  function t1l5D(hard) {
    var d = pick([4, 6, 8, 10, 12]);
    var n1 = ri(1, d - 1), n2 = ri(1, d - 1);
    var ok = fr(n1 + n2, d);
    return {
      idea: 't1l5-minus-negative',
      q: 'Compute <b>' + fr(n1, d) + ' − (' + fr(-n2, d) + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(n1 - n2, d), d: 'Minus a negative is plus: ' + fr(n1, d) + ' + ' + fr(n2, d) + ' = ' + ok + '.' },
        { t: fr(-(n1 + n2), d), d: 'Both parts are positive here. The answer is ' + ok + '.' },
        { t: fr(n1 + n2, d * 2), d: 'The denominators are both ' + d + '. Add the tops: ' + n1 + ' + ' + n2 + ' = ' + (n1 + n2) + '.' }
      ], function () { return { t: fr(n1 + n2 + 1, d), d: fr(n1, d) + ' + ' + fr(n2, d) + ' = ' + ok + '.' }; }),
      steps: ['Minus ' + fr(-n2, d) + ' is plus ' + fr(n2, d), fr(n1, d) + ' + ' + fr(n2, d) + ' = ' + fr(n1 + n2, d), 'Answer: ' + ok]
    };
  }
  function t1l5E(hard) {
    var opts = hard
      ? [[-0.75, 0.5, '1/2'], [-0.4, 0.75, '3/4'], [-1.25, 0.5, '1/2'], [-2.5, 0.75, '3/4'], [-1.6, 0.25, '1/4'], [-0.9, 0.5, '1/2'], [-3.25, 0.5, '1/2'], [-0.35, 0.25, '1/4']]
      : [[-0.25, 0.5, '1/2'], [-0.5, 0.25, '1/4'], [-0.6, 0.5, '1/2'], [-0.75, 0.25, '1/4'], [-1.25, 0.5, '1/2'], [-0.4, 0.75, '3/4'], [-2.5, 0.25, '1/4'], [-0.8, 0.5, '1/2']];
    var o = pick(opts), a = o[0], f = o[1], fs = o[2];
    var v = Math.round((a + f) * 100) / 100, ok = dec2(v);
    return {
      idea: 't1l5-mixed-form',
      q: 'Compute <b>' + dec2(a) + ' + ' + fs + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: dec2(Math.round((a - f) * 100) / 100), d: 'The fraction is added, not subtracted: ' + dec2(a) + ' + ' + dec2(f) + ' = ' + ok + '.' },
        { t: dec2(Math.round((-(Math.abs(a) + f)) * 100) / 100), d: 'The fraction is positive, so it moves the answer towards 0: ' + ok + '.' },
        { t: dec2(Math.round((a + f + 0.5) * 100) / 100), d: fs + ' = ' + dec2(f) + '. Then ' + dec2(a) + ' + ' + dec2(f) + ' = ' + ok + '.' }
      ], function () { return { t: dec2(Math.round((a + f - 0.25) * 100) / 100), d: fs + ' = ' + dec2(f) + ', so the answer is ' + ok + '.' }; }),
      steps: [fs + ' = ' + dec2(f), dec2(a) + ' + ' + dec2(f) + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t1l5F(hard) {
    var t0 = -(ri(2, hard ? 12 : 6) + pick([0.5, 0.25, 0.75])), ch = pick([0.25, 0.5, 0.75, 1.25, 1.5]);
    var end = Math.round((t0 + ch) * 100) / 100, ok = dec2(end) + '°C';
    return {
      idea: 't1l5-freezer',
      q: 'A freezer was at <b>' + dec2(t0) + '°C</b>. The door was left open and the temperature rose <b>' + ch + '°C</b>.<br><b>What is the new temperature?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: dec2(Math.round((t0 - ch) * 100) / 100) + '°C', d: 'Rising means add: ' + dec2(t0) + ' + ' + ch + ' = ' + dec2(end) + '.' },
        { t: dec2(Math.round((t0 + ch + 0.5) * 100) / 100) + '°C', d: 'Add exactly ' + ch + ': ' + dec2(t0) + ' + ' + ch + ' = ' + dec2(end) + '.' },
        { t: dec2(t0) + '°C', d: 'The temperature changed. Add ' + ch + ': ' + dec2(t0) + ' + ' + ch + ' = ' + dec2(end) + '.' }
      ], function () { return { t: dec2(Math.round((end + 0.25) * 100) / 100) + '°C', d: dec2(t0) + ' + ' + ch + ' = ' + dec2(end) + '.' }; }),
      steps: ['Start at ' + dec2(t0), 'Add ' + ch + ': ' + dec2(t0) + ' + ' + ch + ' = ' + dec2(end), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-5').gen, [t1l5D, t1l5E, t1l5F]);

  /* ---- 1-6 ---- */
  function t1l6D(hard) {
    var k = ri(2, hard ? 9 : 6);
    var opts = [
      { t: '(−' + k + ') × ' + (k + 1) + ' × (−2)', negs: 2 },
      { t: '(−' + k + ') × (−' + (k + 1) + ') × (−2)', negs: 3 },
      { t: k + ' × ' + (k + 1) + ' × 2', negs: 0 },
      { t: '(−' + k + ') × (−' + (k + 1) + ') × 2', negs: 2 }
    ];
    var ok = opts[1].t;
    var ws = opts.filter(function (o, i) { return i !== 1; }).map(function (o) {
      return { t: o.t, d: o.negs === 0 ? 'There is no negative number, so the product is positive.' : 'It has ' + o.negs + ' negative numbers. An even count gives a positive product.' };
    });
    return {
      idea: 't1l6-which-negative',
      q: 'Which product is <b>negative</b>?',
      ok: ok,
      wrong: ws,
      steps: ['Count the negative numbers', 'An odd count gives a negative product', ok + ' has 3 negatives → negative']
    };
  }
  function t1l6E(hard) {
    var f = ri(2, hard ? 12 : 8), q = ri(2, hard ? 12 : 9);
    var prod = -f * q, ok = String(q);
    return {
      idea: 't1l6-missing',
      q: 'Fill the blank: <b>(−' + f + ') × ? = ' + sn(prod) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(-q), d: 'A negative times a negative is positive. The product is negative, so ? is ' + q + '.' },
        { t: String(prod), d: 'Divide: ' + sn(prod) + ' ÷ (−' + f + ') = ' + ok + '.' },
        { t: String(f), d: 'That is the other factor. ' + sn(prod) + ' ÷ (−' + f + ') = ' + ok + '.' }
      ], function () { return { t: String(q + 1), d: sn(prod) + ' ÷ (−' + f + ') = ' + ok + '.' }; }),
      steps: ['? = ' + sn(prod) + ' ÷ (−' + f + ')', Math.abs(prod) + ' ÷ ' + f + ' = ' + q + ', and the signs differ → negative product', 'Answer: ' + ok]
    };
  }
  function t1l6F(hard) {
    var loss = ri(2, hard ? 15 : 8), mins = ri(3, hard ? 12 : 6);
    var ok = sn(-loss * mins) + ' litres';
    return {
      idea: 't1l6-repeat-loss',
      q: 'A tank loses <b>' + loss + ' litres</b> every minute.<br><b>What is the change after ' + mins + ' minutes?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-loss) + ' litres', d: 'That is one minute. Multiply by ' + mins + ': −' + loss + ' × ' + mins + ' = ' + sn(-loss * mins) + '.' },
        { t: String(loss * mins) + ' litres', d: 'The tank is losing water, so the change is negative: ' + ok + '.' },
        { t: sn(-(loss + mins)) + ' litres', d: 'Multiply, do not add: ' + loss + ' × ' + mins + ' = ' + (loss * mins) + '.' }
      ], function () { return { t: sn(-(loss * mins + loss)) + ' litres', d: '−' + loss + ' × ' + mins + ' = ' + sn(-loss * mins) + '.' }; }),
      steps: ['Loss each minute: ' + sn(-loss), 'Multiply: ' + sn(-loss) + ' × ' + mins + ' = ' + sn(-loss * mins), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-6').gen, [t1l6D, t1l6E, t1l6F]);

  /* ---- 1-7 ---- */
  function t1l7D(hard) {
    var a = ri(1, 5), b = ri(2, 6), c = ri(1, 5), d = ri(2, 6);
    var ok = fr(a * c, b * d);
    return {
      idea: 't1l7-two-neg-frac',
      q: 'Compute <b>(' + fr(-a, b) + ') × (' + fr(-c, d) + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(-(a * c), b * d), d: 'Two negatives make a positive: ' + fr(-a, b) + ' × ' + fr(-c, d) + ' = ' + ok + '.' },
        { t: fr(a * c, b + d), d: 'Multiply the bottoms: ' + b + ' × ' + d + ' = ' + (b * d) + '.' },
        { t: fr(a + c, b + d), d: 'Multiply tops and bottoms, do not add: ' + a + ' × ' + c + ' = ' + (a * c) + ' and ' + b + ' × ' + d + ' = ' + (b * d) + '.' }
      ], function () { return { t: fr(a * c + 1, b * d), d: a + ' × ' + c + ' = ' + (a * c) + ', ' + b + ' × ' + d + ' = ' + (b * d) + ', so the answer is ' + ok + '.' }; }),
      steps: ['Same signs → positive answer', a + ' × ' + c + ' = ' + (a * c) + ' and ' + b + ' × ' + d + ' = ' + (b * d), (a * c) + '/' + (b * d) + ' = ' + ok]
    };
  }
  function t1l7E(hard) {
    var a = ri(1, 4), b = ri(2, 6), c = ri(1, 4), d = ri(2, 6), e = ri(1, 4), f = ri(2, 6);
    var ok = fr(a * c * e, b * d * f);
    return {
      idea: 't1l7-three-frac',
      q: 'Compute <b>(' + fr(-a, b) + ') × (' + fr(-c, d) + ') × ' + fr(e, f) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(-(a * c * e), b * d * f), d: 'Two negatives make a positive, and the third fraction is positive: ' + ok + '.' },
        { t: fr(a * c * e, b + d + f), d: 'Multiply the bottoms: ' + b + ' × ' + d + ' × ' + f + ' = ' + (b * d * f) + '.' },
        { t: fr(a + c + e, b + d + f), d: 'Multiply tops and bottoms: ' + a + ' × ' + c + ' × ' + e + ' = ' + (a * c * e) + '.' }
      ], function () { return { t: fr(a * c * e + 1, b * d * f), d: a + ' × ' + c + ' × ' + e + ' = ' + (a * c * e) + ', so the answer is ' + ok + '.' }; }),
      steps: ['2 negatives → positive', 'Tops: ' + a + ' × ' + c + ' × ' + e + ' = ' + (a * c * e), 'Bottoms: ' + b + ' × ' + d + ' × ' + f + ' = ' + (b * d * f), 'Answer: ' + ok]
    };
  }
  function t1l7F(hard) {
    var n = ri(1, 3), d = pick([2, 3, 4]), hours = pick([2, 3, 4]);
    var rate = fr(-n, d);
    var ok = fr(-n * hours, d) + '°C';
    return {
      idea: 't1l7-rate',
      q: 'The temperature changes by <b>' + rate + '°C</b> every hour.<br><b>What is the total change after ' + hours + ' hours?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: rate + '°C', d: 'That is one hour. Multiply by ' + hours + ': ' + rate + ' × ' + hours + ' = ' + fr(-n * hours, d) + '.' },
        { t: fr(n * hours, d) + '°C', d: 'The change is a fall, so the total is negative: ' + ok + '.' },
        { t: fr(-n, d * hours) + '°C', d: 'Multiply by ' + hours + ', do not divide: ' + rate + ' × ' + hours + ' = ' + fr(-n * hours, d) + '.' }
      ], function () { return { t: fr(-(n * hours + 1), d) + '°C', d: rate + ' × ' + hours + ' = ' + fr(-n * hours, d) + '.' }; }),
      steps: ['Change each hour: ' + rate, 'Multiply by ' + hours + ': ' + rate + ' × ' + hours + ' = ' + fr(-n * hours, d), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-7').gen, [t1l7E, t1l7F]);

  /* ---- 1-8 (الجولة الثانية) ---- */
  function t1x8D(hard) {
    var b = ri(2, hard ? 6 : 4), c = pick([2, 3, 4, 5, 6]);
    var a = c * ri(1, hard ? 4 : 3);          /* a ÷ c is a whole number, so the chain lands exactly */
    var s = a / c;                             /* (−ab) ÷ b = −a, then −a ÷ (−c) = a/c */
    var ok = sn(s);
    return {
      idea: 't1x8-chain',
      q: 'Compute <b>(−' + (a * b) + ') ÷ ' + b + ' ÷ (−' + c + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-s), d: 'Two negatives in the last step make a positive: ' + sn(-(a * b)) + ' ÷ ' + b + ' = ' + sn(-a) + ', then ' + sn(-a) + ' ÷ (−' + c + ') = ' + ok + '.' },
        { t: sn(s * c), d: 'Divide by ' + c + ' as well: ' + sn(-a) + ' ÷ (−' + c + ') = ' + ok + '.' },
        { t: sn(-a * b), d: 'That is the start. Divide by ' + b + ' then by ' + c + ' to get ' + ok + '.' }
      ], function () { return { t: sn(s + 1), d: sn(-(a * b)) + ' ÷ ' + b + ' = ' + sn(-a) + ', then ' + sn(-a) + ' ÷ (−' + c + ') = ' + ok + '.' }; }),
      steps: ['First: ' + sn(-(a * b)) + ' ÷ ' + b + ' = ' + sn(-a), 'Then: ' + sn(-a) + ' ÷ (−' + c + ') = ' + ok, 'Answer: ' + ok]
    };
  }
  function t1x8E(hard) {
    var per = ri(3, hard ? 40 : 15), people = ri(2, hard ? 8 : 4);
    var total = -per * people, ok = sn(-per) + ' EGP';
    return {
      idea: 't1x8-debt',
      q: 'A debt of <b>' + sn(total) + ' EGP</b> is split equally among <b>' + people + ' people</b>.<br><b>What is each person\u2019s share?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(per) + ' EGP', d: 'The debt is negative and the people are positive, so each share is negative: ' + ok + '.' },
        { t: sn(total) + ' EGP', d: 'That is the whole debt. Divide by ' + people + ': ' + sn(total) + ' ÷ ' + people + ' = ' + sn(-per) + '.' },
        { t: sn(-(per + people)) + ' EGP', d: 'Divide, do not add: ' + Math.abs(total) + ' ÷ ' + people + ' = ' + per + '.' }
      ], function () { return { t: sn(-(per + 1)) + ' EGP', d: Math.abs(total) + ' ÷ ' + people + ' = ' + per + ', so each share is ' + sn(-per) + ' EGP.' }; }),
      steps: ['Share = ' + sn(total) + ' ÷ ' + people, Math.abs(total) + ' ÷ ' + people + ' = ' + per + ', and the signs differ → negative', 'Answer: ' + ok]
    };
  }
  function t1x8F(hard) {
    var q = ri(2, hard ? 12 : 9), f = ri(2, hard ? 12 : 8);
    var prod = -q * f, ok = sn(-f);
    return {
      idea: 't1x8-missing-divisor',
      q: 'Fill the blank: <b>' + sn(prod) + ' ÷ ? = ' + q + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(f), d: 'The product is negative and the quotient is positive, so ? must be negative: ' + ok + '.' },
        { t: sn(prod), d: 'Divide: ' + sn(prod) + ' ÷ ' + q + ' = ' + ok + '.' },
        { t: sn(-q), d: 'That is the quotient. ? = ' + sn(prod) + ' ÷ ' + q + ' = ' + ok + '.' }
      ], function () { return { t: sn(-(f + 1)), d: sn(prod) + ' ÷ ' + q + ' = ' + ok + '.' }; }),
      steps: ['? = ' + sn(prod) + ' ÷ ' + q, Math.abs(prod) + ' ÷ ' + q + ' = ' + f + ', and a negative ÷ positive is negative', 'Answer: ' + ok]
    };
  }
  function t1x8G(hard) {
    var a = ri(2, hard ? 12 : 8), b = ri(2, hard ? 9 : 6);
    var opts = [
      { t: sn(-(a * b)) + ' ÷ ' + b, v: -a },
      { t: sn(-(a * b)) + ' ÷ (−' + b + ')', v: a },
      { t: (a * b) + ' ÷ ' + b, v: a },
      { t: sn(-a * b - a) + ' ÷ ' + b, v: -a - 1 }
    ];
    var ok = opts[0].t;
    var ws = opts.slice(1).map(function (o) { return { t: o.t, d: 'That one equals ' + sn(o.v) + '. ' + opts[0].t + ' = ' + sn(-a) + '.' }; });
    return {
      idea: 't1x8-same-quotient',
      q: 'Which expression has the <b>same value</b> as <b>' + sn(-a) + '</b>?',
      ok: ok,
      wrong: ws,
      steps: [sn(-(a * b)) + ' ÷ ' + b + ' = ' + sn(-a), 'Same signs → positive, different signs → negative', 'Answer: ' + ok + ' = ' + sn(-a)]
    };
  }
  moreIdeas(LbyCode(T1, '1-8').gen, [t1x8D, t1x8E, t1x8F, t1x8G]);

  /* ---- 1-9 ---- */
  function t1l9D(hard) {
    var a = ri(1, 5), b = ri(2, 6), n = ri(2, hard ? 6 : 4);
    var ok = fr(a, b * n);
    return {
      idea: 't1l9-frac-whole',
      q: 'Compute <b>' + fr(a, b) + ' ÷ ' + n + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(a * n, b), d: 'Dividing makes it smaller. Multiply the bottom by ' + n + ': ' + fr(a, b * n) + '.' },
        { t: fr(a, b + n), d: 'Multiply the bottom by ' + n + ', do not add: ' + b + ' × ' + n + ' = ' + (b * n) + '.' },
        { t: fr(b, a * n), d: 'Keep the top, multiply the bottom: ' + fr(a, b * n) + '.' }
      ], function () { return { t: fr(a + 1, b * n), d: a + '/' + (b * n) + ' = ' + ok + '.' }; }),
      steps: ['Divide by ' + n + ' = multiply the bottom by ' + n, b + ' × ' + n + ' = ' + (b * n), 'Answer: ' + ok]
    };
  }
  function t1l9E(hard) {
    var pairs = hard ? [[-0.75, 0.25], [-1.2, 0.4], [-0.9, 0.3], [-1.5, 0.5]] : [[-0.8, 0.2], [-0.6, 0.3], [-0.5, 0.25], [-0.9, 0.45]];
    var p = pick(pairs), a = p[0], b = p[1], v = Math.round((a / b) * 100) / 100, ok = sn(v);
    return {
      idea: 't1l9-dec-div',
      q: 'Compute <b>' + dec2(a) + ' ÷ ' + dec2(b) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-v), d: 'A negative divided by a positive is negative, so the answer is ' + ok + '.' },
        { t: sn(Math.round((a * b) * 100) / 100), d: 'Divide, do not multiply: ' + dec2(a) + ' ÷ ' + dec2(b) + ' = ' + ok + '.' },
        { t: sn(Math.round((a - b) * 100) / 100), d: 'Divide, do not subtract: ' + dec2(a) + ' ÷ ' + dec2(b) + ' = ' + ok + '.' }
      ], function () { return { t: sn(v + 1), d: dec2(a) + ' ÷ ' + dec2(b) + ' = ' + ok + '.' }; }),
      steps: ['Different signs → negative answer', Math.abs(a) + ' ÷ ' + b + ' = ' + Math.abs(v), 'Answer: ' + ok]
    };
  }
  function t1l9F(hard) {
    var whole = ri(2, hard ? 6 : 4), den = pick([4, 2]);
    var total = whole + 0.5;
    var ok = String(Math.round(total / (1 / den)));
    var unit = '1/' + den;
    return {
      idea: 't1l9-servings',
      q: 'A jug holds <b>' + total + ' cups</b>. Each serving is <b>' + unit + ' cup</b>.<br><b>How many servings are there?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round(total * den)), d: 'Divide by ' + unit + ': ' + total + ' ÷ ' + unit + ' = ' + ok + '.' },
        { t: String(whole), d: 'There is a half cup extra. ' + total + ' ÷ ' + unit + ' = ' + ok + '.' },
        { t: String(Math.round(total)), d: 'Divide, do not round first: ' + total + ' ÷ ' + unit + ' = ' + ok + '.' }
      ], function () { return { t: String(Number(ok) + 1), d: total + ' ÷ ' + unit + ' = ' + ok + '.' }; }),
      steps: ['Servings = ' + total + ' ÷ ' + unit, total + ' ÷ ' + unit + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-9').gen, [t1l9D, t1l9E, t1l9F]);

  /* ---- 1-10 ---- */
  function t1l10D(hard) {
    var s0 = -(ri(5, hard ? 30 : 15) + 0.5), up = ri(2, hard ? 10 : 6) + 0.5, down = ri(2, hard ? 8 : 5) + 0.25;
    var v = Math.round((s0 + up - down) * 100) / 100, ok = dec2(v) + ' m';
    return {
      idea: 't1l10-diver',
      q: 'A diver is at <b>' + dec2(s0) + ' m</b>. She rises <b>' + up + ' m</b>, then descends <b>' + down + ' m</b>.<br><b>What is her depth now?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: dec2(Math.round((s0 - up - down) * 100) / 100) + ' m', d: 'Rising means add: ' + dec2(s0) + ' + ' + up + ' = ' + dec2(Math.round((s0 + up) * 100) / 100) + '.' },
        { t: dec2(Math.round((s0 + up) * 100) / 100) + ' m', d: 'That is after the rise. Then she goes down ' + down + ': ' + dec2(Math.round((s0 + up) * 100) / 100) + ' − ' + down + ' = ' + dec2(v) + '.' },
        { t: dec2(Math.round((v + 1) * 100) / 100) + ' m', d: 'Step by step: ' + dec2(s0) + ' + ' + up + ' − ' + down + ' = ' + dec2(v) + '.' }
      ], function () { return { t: dec2(Math.round((v - 1) * 100) / 100) + ' m', d: dec2(s0) + ' + ' + up + ' − ' + down + ' = ' + dec2(v) + '.' }; }),
      steps: [dec2(s0) + ' + ' + up + ' = ' + dec2(Math.round((s0 + up) * 100) / 100), dec2(Math.round((s0 + up) * 100) / 100) + ' − ' + down + ' = ' + dec2(v), 'Answer: ' + ok]
    };
  }
  function t1l10E(hard) {
    var start = -ri(2, hard ? 8 : 5), up = ri(2, hard ? 10 : 6), down = ri(1, hard ? 6 : 4);
    var ok = sn(start) + ' + ' + up + ' − ' + down;
    return {
      idea: 't1l10-expression',
      q: 'A lift starts at floor <b>' + sn(start) + '</b>, goes up <b>' + up + ' floors</b>, then down <b>' + down + ' floors</b>.<br><b>Which expression gives the final floor?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(start) + ' − ' + up + ' − ' + down, d: 'Going up means add: ' + sn(start) + ' + ' + up + '.' },
        { t: sn(start) + ' + ' + up + ' + ' + down, d: 'Going down means subtract: ' + sn(start) + ' + ' + up + ' − ' + down + '.' },
        { t: up + ' − ' + down, d: 'The starting floor ' + sn(start) + ' must be in the expression.' }
      ], function () { return { t: sn(start) + ' − ' + up + ' + ' + down, d: 'Up is plus and down is minus: ' + ok + '.' }; }),
      steps: ['Start at ' + sn(start), 'Up ' + up + ' → ' + sn(start) + ' + ' + up, 'Down ' + down + ' → ' + ok]
    };
  }
  function t1l10F(hard) {
    var a = -ri(3, hard ? 20 : 9), b = ri(2, hard ? 15 : 9);
    var ok = sn(a + b), bad = sn(-(a + b));
    return {
      idea: 't1l10-error',
      q: 'Sara solved <b>' + sn(a) + ' + ' + b + '</b> and wrote <b>' + bad + '</b>.<br><b>What is the correct answer?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: bad, d: 'That is Sara\u2019s answer. Add carefully: ' + sn(a) + ' + ' + b + ' = ' + ok + '.' },
        { t: sn(Math.abs(a) + b), d: 'The numbers have different signs, so subtract: ' + b + ' − ' + Math.abs(a) + ' = ' + (b - Math.abs(a)) + '.' },
        { t: sn(a - b), d: 'The second number is positive, so add it: ' + sn(a) + ' + ' + b + ' = ' + ok + '.' }
      ], function () { return { t: sn(a + b + 1), d: sn(a) + ' + ' + b + ' = ' + ok + '.' }; }),
      steps: ['Different signs → subtract the sizes: ' + b + ' − ' + Math.abs(a) + ' = ' + (b - Math.abs(a)), 'The bigger size is positive, so the answer is positive: ' + ok, 'Answer: ' + ok]
    };
  }
  function t1l10G(hard) {
    var a = ri(1, 3), b = ri(2, 5), c = ri(1, 3), d = ri(2, 5);
    var prod = fr(-a * c, b * d);
    var ok = fr(-a * c * 4 + b * d, b * d * 4);
    return {
      idea: 't1l10-frac-chain',
      q: 'Compute <b>(' + fr(-a, b) + ') × ' + fr(c, d) + ' + 1/4</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(a * c, b * d), d: 'One factor is negative, so the product is negative: ' + prod + '.' },
        { t: prod, d: 'The product is right, but 1/4 must be added too: ' + prod + ' + 1/4 = ' + ok + '.' },
        { t: fr(-a * c + 1, b * d + 4), d: 'Add 1/4 as a fraction, not top to top: ' + prod + ' + 1/4 = ' + ok + '.' }
      ], function () { return { t: fr(-a * c * 4 + b * d + 1, b * d * 4), d: prod + ' + 1/4 = ' + ok + '.' }; }),
      steps: ['Multiply: ' + fr(-a, b) + ' × ' + fr(c, d) + ' = ' + prod, prod + ' + 1/4 = ' + ok, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-10').gen, [t1l10D, t1l10E, t1l10F, t1l10G]);

  /* ---- أفكار إضافية بأسئلة بشكل جديد (الجولة الثالثة) ---- */
  function t1l1H(hard) {
    var a = -ri(3, hard ? 40 : 12), b = -ri(1, hard ? 30 : 9), c = ri(1, hard ? 30 : 9);
    if (b === a) { b = b - 2; }
    var arr = [a, b, c].sort(function (x, y) { return x - y; });
    var ok = arr.map(sn).join(', ');
    var bad1 = [arr[0], arr[2], arr[1]].map(sn).join(', ');
    var bad2 = [arr[2], arr[1], arr[0]].map(sn).join(', ');
    var bad3 = [arr[1], arr[0], arr[2]].map(sn).join(', ');
    return {
      idea: 't1l1-order',
      q: 'Order these numbers from <b>least to greatest</b>: ' + [a, b, c].map(function (n) { return '<b>' + sn(n) + '</b>'; }).join(', '),
      ok: ok,
      wrong: fill3(ok, [
        { t: bad1, d: 'That puts ' + sn(arr[2]) + ' in the middle. ' + sn(arr[2]) + ' is the greatest, so it goes last.' },
        { t: bad2, d: 'That goes from greatest to least. Least is ' + sn(arr[0]) + '.' },
        { t: bad3, d: 'The first number must be the smallest: ' + sn(arr[0]) + '.' }
      ], function () { return { t: bad2, d: 'Start with the smallest: ' + sn(arr[0]) + ', then ' + sn(arr[1]) + ', then ' + sn(arr[2]) + '.' }; }),
      steps: ['Negatives are less than positives', 'The negative with the bigger size is smaller: ' + sn(arr[0]), 'Least to greatest: ' + ok]
    };
  }
  function t1l1I(hard) {
    var k = ri(3, hard ? 40 : 12), n = ri(2, 5), d = ri(2, 5);
    while (n % d === 0) { d = d + 1; }
    var ok = n + '/' + d;
    return {
      idea: 't1l1-not-integer',
      q: 'Which of these is <b>not</b> an integer?',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-k), d: sn(-k) + ' is a whole number with a minus sign, so it is an integer.' },
        { t: '0', d: '0 is a whole number, so it is an integer.' },
        { t: String(k + 2), d: String(k + 2) + ' is a whole number, so it is an integer.' }
      ], function () { return { t: fr(n + 1, d), d: 'A fraction that is not a whole number is not an integer: ' + ok + '.' }; }),
      steps: ['Integers are whole numbers and their opposites: … −2, −1, 0, 1, 2 …', ok + ' is a fraction between two whole numbers', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-1').gen, [t1l1H, t1l1I]);

  function t1l2H(hard) {
    var set = hard
      ? [[2.75, '2 3/4'], [4.75, '4 3/4'], [3.25, '3 1/4'], [5.2, '5 1/5']]
      : [[1.5, '1 1/2'], [2.25, '2 1/4'], [3.75, '3 3/4'], [1.2, '1 1/5']];
    var p = pick(set), ok = p[1];
    return {
      idea: 't1l2-mixed-dec',
      q: 'Write <b>' + p[0] + '</b> as a mixed number.',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(p[0]).replace('.', '/'), d: 'The decimal point is not a fraction bar. ' + p[0] + ' = ' + ok + '.' },
        { t: String(Math.floor(p[0])) + ' 1/2', d: 'The part after the point is not always 1/2. ' + p[0] + ' = ' + ok + '.' },
        { t: String(Math.ceil(p[0])), d: 'That drops the fraction. ' + p[0] + ' = ' + ok + '.' }
      ], function () { return { t: String(Math.floor(p[0])) + ' 1/3', d: p[0] + ' = ' + ok + '.' }; }),
      steps: ['The whole part is ' + Math.floor(p[0]), 'The decimal part is ' + (Math.round((p[0] - Math.floor(p[0])) * 100) / 100), p[0] + ' = ' + ok]
    };
  }
  function t1l2I(hard) {
    var vals = [], v;
    while (vals.length < 4) {
      v = -ri(1, 9) / 10;
      if (vals.indexOf(v) < 0) vals.push(v);
    }
    vals.push(-ri(1, 9) / 100);
    vals.sort(function (x, y) { return x - y; });
    var shown = vals.slice(0, 4);
    var ok = String(shown[0]);
    var ws = shown.slice(1).map(function (x) { return { t: String(x), d: 'For negatives the number farthest from 0 is the smallest: ' + ok + '.' }; });
    return {
      idea: 't1l2-smallest',
      q: 'Which number is the <b>smallest</b>?<br>' + shown.map(function (x) { return '<b>' + String(x) + '</b>'; }).join(' · '),
      ok: ok,
      wrong: ws,
      steps: ['All four numbers are negative', 'The one farthest from 0 is the smallest: ' + ok, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-2').gen, [t1l2H, t1l2I]);

  function t1l3G(hard) {
    var a = -ri(2, hard ? 20 : 9), b = ri(2, hard ? 20 : 9);
    var ok = sn(b) + ' + (' + sn(a) + ')';
    return {
      idea: 't1l3-same-sum',
      q: 'Which expression has the <b>same value</b> as <b>' + sn(a) + ' + ' + sn(b) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-a) + ' + ' + sn(b), d: 'That changes the sign of ' + sn(a) + '. ' + sn(a) + ' + ' + sn(b) + ' = ' + sn(a + b) + '.' },
        { t: sn(a) + ' + ' + sn(-b), d: 'That changes the sign of ' + sn(b) + '. The sum is ' + sn(a + b) + '.' },
        { t: sn(-a) + ' + ' + sn(-b), d: 'Both signs changed. The sum is ' + sn(a + b) + '.' }
      ], function () { return { t: sn(b) + ' − ' + sn(-a), d: 'Order does not change a sum: ' + sn(a) + ' + ' + sn(b) + ' = ' + sn(b) + ' + ' + sn(a) + '.' }; }),
      steps: ['Order does not change a sum', sn(a) + ' + ' + sn(b) + ' = ' + sn(b) + ' + ' + sn(a), 'Both equal ' + sn(a + b)]
    };
  }
  function t1l3H(hard) {
    var start = -ri(50, hard ? 400 : 200), dep = ri(50, hard ? 500 : 250), wd = ri(20, hard ? 300 : 150);
    var end = start + dep - wd, ok = sn(end) + ' EGP';
    return {
      idea: 't1l3-bank',
      q: 'An account has <b>' + sn(start) + ' EGP</b>. The owner deposits <b>' + dep + ' EGP</b> and then withdraws <b>' + wd + ' EGP</b>.<br><b>What is the balance now?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(start - dep + wd) + ' EGP', d: 'A deposit adds: ' + sn(start) + ' + ' + dep + ' = ' + sn(start + dep) + '.' },
        { t: sn(start + dep) + ' EGP', d: 'That is before the withdrawal. Then ' + sn(start + dep) + ' − ' + wd + ' = ' + sn(end) + '.' },
        { t: sn(end + 100) + ' EGP', d: 'Step by step: ' + sn(start) + ' + ' + dep + ' − ' + wd + ' = ' + sn(end) + '.' }
      ], function () { return { t: sn(end - 50) + ' EGP', d: sn(start) + ' + ' + dep + ' − ' + wd + ' = ' + sn(end) + '.' }; }),
      steps: [sn(start) + ' + ' + dep + ' = ' + sn(start + dep), sn(start + dep) + ' − ' + wd + ' = ' + sn(end), 'Answer: ' + ok]
    };
  }
  function t1l3I(hard) {
    var a = -ri(3, hard ? 25 : 12), b = ri(1, Math.abs(a) - 1);
    var ok = 'Negative';
    return {
      idea: 't1l3-sign-first',
      q: 'Without adding, is <b>' + sn(a) + ' + ' + b + '</b> positive or negative?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Positive', d: 'The negative number is bigger in size: ' + Math.abs(a) + ' > ' + b + ', so the sum is negative.' },
        { t: 'Zero', d: 'The sizes are different: ' + Math.abs(a) + ' and ' + b + '. The sum is ' + sn(a + b) + '.' },
        { t: 'It cannot be known', d: 'Compare the sizes: ' + Math.abs(a) + ' > ' + b + ', so the sum is negative.' }
      ], function () { return { t: 'Positive, because ' + b + ' is positive', d: Math.abs(a) + ' is bigger than ' + b + ', so the sum is negative.' }; }),
      steps: ['Compare the sizes: ' + Math.abs(a) + ' and ' + b, Math.abs(a) + ' > ' + b + ', so the negative wins', 'The sum is negative']
    };
  }
  moreIdeas(LbyCode(T1, '1-3').gen, [t1l3G, t1l3H, t1l3I]);

  function t1l6G(hard) {
    var a = ri(2, hard ? 12 : 9), b = ri(2, hard ? 12 : 9);
    var p = -a * b;
    var ok = '(−' + a + ') and ' + b;
    return {
      idea: 't1l6-factor-pair',
      q: 'Which two numbers multiply to <b>' + sn(p) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(−' + a + ') and (−' + b + ')', d: 'Two negatives give a positive product: (−' + a + ') × (−' + b + ') = ' + (a * b) + '.' },
        { t: a + ' and ' + b, d: 'Both are positive, so the product is positive: ' + (a * b) + '.' },
        { t: '(−' + a + ') and (−' + (b + 1) + ')', d: 'That product is positive and is not ' + sn(p) + '.' }
      ], function () { return { t: '(−' + (a + 1) + ') and ' + b, d: '(−' + a + ') × ' + b + ' = ' + sn(p) + '.' }; }),
      steps: ['A negative product needs different signs', a + ' × ' + b + ' = ' + (a * b), 'So (−' + a + ') × ' + b + ' = ' + sn(p)]
    };
  }
  moreIdeas(LbyCode(T1, '1-6').gen, [t1l6G]);

  function t1l7G(hard) {
    var a = ri(1, 5), b = ri(2, 6);
    var ok = '(' + fr(-a, b) + ') × ' + fr(a + 1, b);
    return {
      idea: 't1l7-which-negative',
      q: 'Which product is <b>negative</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + fr(-a, b) + ') × ' + fr(-(a + 1), b), d: 'Two negatives give a positive product.' },
        { t: fr(a, b) + ' × ' + fr(a + 1, b), d: 'Both fractions are positive, so the product is positive.' },
        { t: '(' + fr(-a, b) + ') × ' + fr(-(a + 1), b) + ' × ' + fr(1, 2), d: 'Two negatives give a positive product, and × 1/2 keeps it positive.' }
      ], function () { return { t: fr(a, b) + ' × ' + fr(a + 1, b) + ' × ' + fr(1, 3), d: 'All three are positive. One negative fraction gives a negative product: ' + ok + '.' }; }),
      steps: ['Count the negative fractions', 'An odd count gives a negative product', ok + ' has 1 negative → negative']
    };
  }
  function t1l7H(hard) {
    var b = ri(2, 6), a = ri(1, b - 1), d = ri(2, 5), c = ri(1, d - 1);
    var ok = fr(a * c, b * d) + ' cup';
    return {
      idea: 't1l7-recipe',
      q: 'A recipe needs <b>' + fr(a, b) + ' cup</b> of milk. You make <b>' + fr(c, d) + '</b> of the recipe.<br><b>How much milk do you need?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(a + c, b + d) + ' cup', d: 'Multiply, do not add: ' + a + ' × ' + c + ' = ' + (a * c) + ' and ' + b + ' × ' + d + ' = ' + (b * d) + '.' },
        { t: fr(a, b) + ' cup', d: 'That is the whole recipe. Take ' + fr(c, d) + ' of it: ' + fr(a, b) + ' × ' + fr(c, d) + ' = ' + fr(a * c, b * d) + '.' },
        { t: fr(a * d, b * c) + ' cup', d: 'Multiply straight across: ' + a + '/' + b + ' × ' + c + '/' + d + ' = ' + (a * c) + '/' + (b * d) + '.' }
      ], function () { return { t: fr(a * c + 1, b * d) + ' cup', d: fr(a, b) + ' × ' + fr(c, d) + ' = ' + fr(a * c, b * d) + '.' }; }),
      steps: ['Multiply the two fractions', a + ' × ' + c + ' = ' + (a * c) + ' and ' + b + ' × ' + d + ' = ' + (b * d), 'Answer: ' + ok]
    };
  }
  function t1l7I(hard) {
    var b = ri(3, 6), a = ri(1, b - 1), c = a + 1, d = b;
    var v1 = (a * c) / (b * d), v2 = (a * (c + 1)) / (b * d);
    var bigger = v2 > v1 ? '(' + fr(a, b) + ') × ' + fr(c + 1, d) : '(' + fr(a, b) + ') × ' + fr(c, d);
    var ok = bigger;
    return {
      idea: 't1l7-compare',
      q: 'Which product is <b>greater</b>: <b>(' + fr(a, b) + ') × ' + fr(c, d) + '</b> or <b>(' + fr(a, b) + ') × ' + fr(c + 1, d) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: bigger === ok ? '(' + fr(a, b) + ') × ' + fr(c, d) : '(' + fr(a, b) + ') × ' + fr(c + 1, d), d: 'Both have the same first factor. The bigger second factor gives the bigger product: ' + fr(c + 1, d) + ' > ' + fr(c, d) + '.' },
        { t: 'They are equal', d: 'The second factors are different: ' + fr(c, d) + ' and ' + fr(c + 1, d) + '.' },
        { t: 'Neither — both are negative', d: 'Both products are positive: ' + fr(a, b) + ' × ' + fr(c, d) + ' = ' + fr(a * c, b * d) + '.' }
      ], function () { return { t: '(' + fr(a, b) + ') × ' + fr(c + 2, d), d: 'Compare ' + fr(c, d) + ' with ' + fr(c + 1, d) + '.' }; }),
      steps: ['Same first factor: ' + fr(a, b), 'Bigger second factor → bigger product', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-7').gen, [t1l7G, t1l7H, t1l7I]);

  function t1l9G(hard) {
    var whole = ri(1, hard ? 4 : 2), num = 1, den = pick([2, 4, 3]);
    var top = whole * den + num;
    var ok = String(top);
    return {
      idea: 't1l9-mixed-div',
      q: 'Compute <b>' + whole + ' ' + num + '/' + den + ' ÷ 1/' + den + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(whole), d: 'The extra ' + num + '/' + den + ' makes one more: ' + top + ' ÷ 1 = ' + ok + '.' },
        { t: String(top * den), d: 'Dividing by 1/' + den + ' means multiplying by ' + den + ': ' + top + '/' + den + ' × ' + den + ' = ' + ok + '.' },
        { t: fr(top, den * den), d: 'Multiply by ' + den + ', do not divide: ' + top + '/' + den + ' × ' + den + ' = ' + ok + '.' }
      ], function () { return { t: String(top + 1), d: whole + ' ' + num + '/' + den + ' = ' + top + '/' + den + ', and ' + top + '/' + den + ' ÷ 1/' + den + ' = ' + ok + '.' }; }),
      steps: [whole + ' ' + num + '/' + den + ' = ' + top + '/' + den, 'Divide by 1/' + den + ' = multiply by ' + den, top + '/' + den + ' × ' + den + ' = ' + ok]
    };
  }
  function t1l9H(hard) {
    var piece = pick([2, 3, 4]), total = piece * ri(2, hard ? 8 : 5);
    var ok = String(total / piece);
    return {
      idea: 't1l9-pieces',
      q: 'How many <b>' + piece + '/4 m</b> pieces can be cut from a rope of <b>' + total + '/4 m</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(total), d: 'That is the length in quarters. Each piece uses ' + piece + ' of them: ' + total + ' ÷ ' + piece + ' = ' + ok + '.' },
        { t: String(total * piece), d: 'Divide, do not multiply: ' + total + ' ÷ ' + piece + ' = ' + ok + '.' },
        { t: String(Math.round(total / 4)), d: 'Work in quarters: ' + total + ' quarters ÷ ' + piece + ' = ' + ok + ' pieces.' }
      ], function () { return { t: String(Number(ok) + 1), d: total + ' ÷ ' + piece + ' = ' + ok + '.' }; }),
      steps: ['Both lengths are in quarters: ' + total + ' and ' + piece, 'Divide: ' + total + ' ÷ ' + piece + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t1l9I(hard) {
    var k = ri(2, hard ? 6 : 4);
    var opts = [
      { t: fr(1, 2) + ' ÷ ' + fr(1, k), v: k / 2 },
      { t: fr(1, 2) + ' ÷ ' + k, v: 1 / (2 * k) },
      { t: fr(1, 4) + ' ÷ ' + fr(1, 2), v: 0.5 },
      { t: fr(3, 4) + ' ÷ ' + fr(3, 2), v: 0.5 }
    ];
    var ok = opts[0].t;
    var ws = opts.slice(1).map(function (o) { return { t: o.t, d: 'That one equals ' + (Math.round(o.v * 100) / 100) + '. ' + opts[0].t + ' = ' + (Math.round(opts[0].v * 100) / 100) + '.' }; });
    return {
      idea: 't1l9-greatest',
      q: 'Which division has the <b>greatest</b> value?',
      ok: ok,
      wrong: ws,
      steps: ['Dividing by a fraction smaller than 1 makes the answer bigger', fr(1, 2) + ' ÷ ' + fr(1, k) + ' = ' + fr(1, 2) + ' × ' + k + '/1', 'Answer: ' + ok]
    };
  }
  function t1l9J(hard) {
    var P = pick([[2, 3, 4, 9], [3, 4, 2, 9], [2, 5, 3, 10], [1, 2, 3, 8], [4, 5, 2, 5], [3, 8, 1, 4]]);
    var a = P[0], b = P[1], c = P[2], d = P[3];
    var ok = fr(a * d, b * c);
    return {
      idea: 't1l9-fill-div',
      q: 'Fill the blank: <b>' + fr(a, b) + ' ÷ ? = ' + fr(c, d) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(c, d), d: 'That is the answer. ? = ' + fr(a, b) + ' ÷ ' + fr(c, d) + ' = ' + ok + '.' },
        { t: fr(a * c, b * d), d: 'Multiply by the reciprocal of ' + fr(c, d) + ': ' + fr(a, b) + ' × ' + fr(d, c) + ' = ' + ok + '.' },
        { t: fr(b * c, a * d), d: 'Turn the second fraction upside down the right way: ' + fr(a, b) + ' × ' + fr(d, c) + ' = ' + ok + '.' }
      ], function () { return { t: fr(a * d + 1, b * c), d: fr(a, b) + ' ÷ ' + fr(c, d) + ' = ' + ok + '.' }; }),
      steps: ['? = ' + fr(a, b) + ' ÷ ' + fr(c, d), '= ' + fr(a, b) + ' × ' + fr(d, c), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-9').gen, [t1l9G, t1l9H, t1l9I, t1l9J]);

  function t1l10H(hard) {
    var warm = ri(15, hard ? 45 : 35), cold = -ri(2, hard ? 25 : 12);
    var ok = String(warm - cold) + '°C';
    return {
      idea: 't1l10-warmer',
      q: 'The temperature is <b>' + warm + '°C</b> in Cairo and <b>' + sn(cold) + '°C</b> in Moscow.<br><b>How much warmer is Cairo?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(warm + cold) + '°C', d: 'Subtract the temperatures: ' + warm + ' − (' + sn(cold) + ') = ' + warm + ' + ' + Math.abs(cold) + '.' },
        { t: String(Math.abs(cold) - warm) + '°C', d: 'Cairo is the warmer one, so the difference is positive: ' + ok + '.' },
        { t: String(warm) + '°C', d: 'That is Cairo only. Subtract Moscow too: ' + warm + ' − (' + sn(cold) + ') = ' + ok + '.' }
      ], function () { return { t: String(warm - cold + 1) + '°C', d: warm + ' − (' + sn(cold) + ') = ' + warm + ' + ' + Math.abs(cold) + ' = ' + ok + '.' }; }),
      steps: ['Difference = ' + warm + ' − (' + sn(cold) + ')', '= ' + warm + ' + ' + Math.abs(cold), 'Answer: ' + ok]
    };
  }
  function t1l10I(hard) {
    var a = -ri(50, hard ? 400 : 200), b = ri(50, hard ? 500 : 250), c = -ri(20, hard ? 300 : 150);
    var s = a + b + c, ok = sn(s) + ' EGP';
    return {
      idea: 't1l10-total',
      q: 'A shop made <b>' + sn(a) + ' EGP</b> in January, <b>' + b + ' EGP</b> in February and <b>' + sn(c) + ' EGP</b> in March.<br><b>What is the total?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(a + b) + ' EGP', d: 'You left out March. ' + sn(a + b) + ' + ' + sn(c) + ' = ' + sn(s) + '.' },
        { t: sn(Math.abs(a) + b + Math.abs(c)) + ' EGP', d: 'The losses are negative. ' + sn(a) + ' + ' + b + ' + ' + sn(c) + ' = ' + sn(s) + '.' },
        { t: sn(-s) + ' EGP', d: 'Check the signs: ' + sn(a) + ' + ' + b + ' = ' + sn(a + b) + ', then ' + sn(a + b) + ' + ' + sn(c) + ' = ' + sn(s) + '.' }
      ], function () { return { t: sn(s + 10) + ' EGP', d: sn(a) + ' + ' + b + ' + ' + sn(c) + ' = ' + sn(s) + '.' }; }),
      steps: [sn(a) + ' + ' + b + ' = ' + sn(a + b), sn(a + b) + ' + ' + sn(c) + ' = ' + sn(s), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-10').gen, [t1l10H, t1l10I]);

  /* ---- سد فجوات الأشكال (الجولة الرابعة) ---- */
  function t1l5G(hard) {
    var d = pick([4, 6, 8, 10]), n1 = ri(1, d - 1), n2 = ri(1, d - 1);
    var ok = fr(n1, d) + ' + (' + fr(-n2, d) + ')';
    return {
      idea: 't1l5-same-value',
      q: 'Which expression has the <b>same value</b> as <b>' + fr(n1, d) + ' − ' + fr(n2, d) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(-n1, d) + ' + ' + fr(n2, d), d: 'Both signs changed. The value is ' + fr(n1 - n2, d) + '.' },
        { t: fr(n1, d) + ' + ' + fr(n2, d), d: 'That adds instead of subtracts: ' + fr(n1, d) + ' + ' + fr(n2, d) + ' = ' + fr(n1 + n2, d) + '.' },
        { t: fr(n2, d) + ' − ' + fr(n1, d), d: 'That is the opposite: ' + fr(n2 - n1, d) + ', not ' + fr(n1 - n2, d) + '.' }
      ], function () { return { t: fr(-n1, d) + ' − ' + fr(n2, d), d: 'Subtracting is adding the opposite: ' + fr(n1, d) + ' − ' + fr(n2, d) + ' = ' + fr(n1, d) + ' + (' + fr(-n2, d) + ').' }; }),
      steps: ['Subtracting a number is adding its opposite', fr(n1, d) + ' − ' + fr(n2, d) + ' = ' + fr(n1, d) + ' + (' + fr(-n2, d) + ')', 'Both equal ' + fr(n1 - n2, d)]
    };
  }
  function t1l5H(hard) {
    var a = -(ri(1, hard ? 9 : 4) + 0.5), b = Math.round((a - ri(1, hard ? 5 : 3) * 0.25) * 100) / 100;
    var v = Math.round((a - b) * 100) / 100, ok = dec2(v);
    return {
      idea: 't1l5-how-much-greater',
      q: 'What is the difference between <b>' + dec2(a) + '</b> and <b>' + dec2(b) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: dec2(Math.round((b - a) * 100) / 100), d: 'The first number is the greater one, so the answer is positive: ' + dec2(a) + ' − (' + dec2(b) + ') = ' + ok + '.' },
        { t: dec2(Math.round((a + b) * 100) / 100), d: 'Subtract, do not add: ' + dec2(a) + ' − (' + dec2(b) + ') = ' + ok + '.' },
        { t: dec2(Math.abs(b)), d: 'That is the size of the second number. The difference is ' + ok + '.' }
      ], function () { return { t: dec2(Math.round((v + 0.25) * 100) / 100), d: dec2(a) + ' − (' + dec2(b) + ') = ' + ok + '.' }; }),
      steps: ['Difference = ' + dec2(a) + ' − (' + dec2(b) + ')', '= ' + dec2(a) + ' + ' + dec2(-b), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-5').gen, [t1l5G, t1l5H]);
  function t1l5I(hard) {
    var a = -Math.round((ri(1, hard ? 12 : 6) * 0.25) * 100) / 100, b = Math.round((ri(1, hard ? 8 : 4) * 0.5) * 100) / 100;
    var v = Math.round((a + b) * 100) / 100, ok = dec2(v) + ' EGP';
    return {
      idea: 't1l5-stock',
      q: 'A share fell <b>' + dec2(Math.abs(a)) + ' EGP</b> on Sunday and rose <b>' + dec2(b) + ' EGP</b> on Monday.<br><b>What is the net change?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: dec2(Math.round((-Math.abs(a) - b) * 100) / 100) + ' EGP', d: 'A rise is positive: ' + dec2(a) + ' + ' + dec2(b) + ' = ' + dec2(v) + '.' },
        { t: dec2(Math.round((Math.abs(a) + b) * 100) / 100) + ' EGP', d: 'The fall is negative: ' + dec2(a) + ' + ' + dec2(b) + ' = ' + dec2(v) + '.' },
        { t: dec2(a) + ' EGP', d: 'That is Sunday only. Add Monday too: ' + dec2(a) + ' + ' + dec2(b) + ' = ' + dec2(v) + '.' }
      ], function () { return { t: dec2(Math.round((v + 0.25) * 100) / 100) + ' EGP', d: dec2(a) + ' + ' + dec2(b) + ' = ' + dec2(v) + '.' }; }),
      steps: ['Fall: ' + dec2(a) + ' EGP, rise: ' + dec2(b) + ' EGP', dec2(a) + ' + ' + dec2(b) + ' = ' + dec2(v), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-5').gen, [t1l5I]);


  function t1l7J(hard) {
    var b = ri(2, 6), a = ri(1, b - 1), c = ri(1, 3), d = ri(2, 5);
    var ok = fr(-b * c, a * d);
    return {
      idea: 't1l7-missing-factor',
      q: 'Fill the blank: <b>(' + fr(-a, b) + ') × ? = ' + fr(c, d) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(-a * c, b * d), d: 'That is the product with ' + fr(c, d) + '. Divide instead: ' + fr(c, d) + ' ÷ ' + fr(-a, b) + ' = ' + ok + '.' },
        { t: fr(a * d, b * c), d: 'The answer must be negative: ' + ok + '.' },
        { t: fr(-a, b), d: 'That is the first factor. ? = ' + fr(c, d) + ' ÷ ' + fr(-a, b) + ' = ' + ok + '.' }
      ], function () { return { t: fr(-b * c + 1, a * d), d: fr(c, d) + ' ÷ ' + fr(-a, b) + ' = ' + ok + '.' }; }),
      steps: ['? = ' + fr(c, d) + ' ÷ ' + fr(-a, b), '= ' + fr(c, d) + ' × ' + fr(-b, a), 'Answer: ' + ok]
    };
  }
  function t1l7K(hard) {
    var k = ri(2, hard ? 9 : 6);
    var ok = fr(k, k + 1) + ' × ' + fr(k + 1, k);
    return {
      idea: 't1l7-closest-one',
      q: 'Which product is <b>closest to 1</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: fr(1, 2) + ' × ' + fr(3, 4), d: 'That product is ' + fr(3, 8) + ', far from 1.' },
        { t: fr(2, 3) + ' × ' + fr(3, 4), d: 'That product is ' + fr(1, 2) + ', far from 1.' },
        { t: fr(1, 4) + ' × ' + fr(4, 5), d: 'That product is ' + fr(1, 5) + ', far from 1.' }
      ], function () { return { t: fr(1, 3) + ' × ' + fr(1, 4), d: 'Look for two fractions that are reciprocals: ' + ok + ' = 1.' }; }),
      steps: ['A product is 1 when the fractions are reciprocals', fr(k, k + 1) + ' × ' + fr(k + 1, k) + ' = 1', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-7').gen, [t1l7J, t1l7K]);

  function t1x8H(hard) {
    var a = ri(2, hard ? 12 : 8), b = ri(2, hard ? 9 : 6);
    var ok = '(' + sn(-a * b) + ') ÷ ' + b;
    return {
      idea: 't1x8-which-negative',
      q: 'Which quotient is <b>negative</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + sn(-a * b) + ') ÷ (' + sn(-b) + ')', d: 'Two negatives give a positive quotient: ' + sn(-a * b) + ' ÷ (' + sn(-b) + ') = ' + a + '.' },
        { t: sn(a * b) + ' ÷ ' + b, d: 'Both are positive, so the quotient is positive: ' + a + '.' },
        { t: '(' + sn(-a * b) + ') ÷ (' + sn(-(b + 1)) + ')', d: 'Two negatives give a positive quotient.' }
      ], function () { return { t: sn(a * b) + ' ÷ (' + sn(-b) + ')', d: 'That quotient is ' + sn(-a) + ', which is negative.' }; }),
      steps: ['Count the negative numbers', 'One negative and one positive gives a negative quotient', ok + ' has different signs → negative']
    };
  }
  function t1x8I(hard) {
    var f = ri(2, hard ? 12 : 8), times = ri(2, hard ? 12 : 7);
    var ok = String(times);
    return {
      idea: 't1x8-how-many-times',
      q: 'How many times does <b>' + sn(-f) + '</b> fit into <b>' + sn(-f * times) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: sn(-times), d: 'Both numbers are negative, so the quotient is positive: ' + times + '.' },
        { t: String(f * times), d: 'That is the number itself. Divide by ' + f + ': ' + (f * times) + ' ÷ ' + f + ' = ' + times + '.' },
        { t: String(times + 1), d: sn(-f * times) + ' ÷ (' + sn(-f) + ') = ' + times + '.' }
      ], function () { return { t: String(times - 1), d: sn(-f * times) + ' ÷ (' + sn(-f) + ') = ' + times + '.' }; }),
      steps: ['Divide: ' + sn(-f * times) + ' ÷ (' + sn(-f) + ')', 'Same signs → positive: ' + (f * times) + ' ÷ ' + f + ' = ' + times, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T1, '1-8').gen, [t1x8H, t1x8I]);

  hook();
})();
