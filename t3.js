/* ============================================================
   AID Mathematics Academy · Grade 7 — t3.js
   Topic 3 · Analyze & Solve Percent Problems
   Lessons 3-1 to 3-6 (matches the uploaded workbook)
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T3);
  }

  /* ─── helpers ─── */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function fstr(n, d) {
    var s = n < 0 ? '−' : '';
    n = Math.abs(n); d = Math.abs(d);
    var g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return s + n;
    if (n > d) return s + Math.floor(n / d) + ' ' + (n % d) + '/' + d;
    return s + n + '/' + d;
  }
  function money(n) { return 'EGP ' + n; }

  /* ─── drawn figures: every table and diagram is real SVG from fig.js ─── */
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }
  function r2(v) { return Math.round(v * 100) / 100; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }


  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }
  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }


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
    var bump = 2;
    while (out.length < 3 && bump < 12) {
      var alt = String(ok).replace(/[0-9]+/g, function (n) { return String(parseInt(n, 10) + bump); });
      if (!seen[alt] && !seen[vkey(alt)]) { seen[alt] = 1; seen[vkey(alt)] = 1; out.push({ t: alt, d: 'The answer is ' + ok + '. Read the steps again.' }); }
      bump++;
    }
    return out;
  }

  var T3 = {
    id: 't3', num: 3, icon: '💰', color: '#16a34a',
    title: 'Analyze & Solve Percent Problems',
    sub: 'Percents, proportions, change, markup, markdown and interest',
    lessons: []
  };

  /* ═══════════ 3-1 Analyze Percents of Numbers ═══════════ */
  T3.lessons.push({
    id: 't3l1', code: '3-1', video: 'f543P76D1Xk', title: 'Analyze Percents of Numbers',
    sub: 'Benchmarks · Mental math moves · Percent of a whole',
    calc: true,
    hintA: '🧭 Percent means "out of 100". To find a percent of a number, multiply: part = percent × whole.',
    hintB: '👣 Write the percent as a decimal first: 25% = 0.25. Then multiply. Or use 10%, 25% and 50% as easy steps.',
    hintC: '🗺️ Percent as a decimal, then multiply by the whole. 10% is ÷ 10, 50% is ÷ 2, 25% is ÷ 4: 25% of 80 = 80 ÷ 4 = 20.',
    guide: {
      key: 'A percent means "out of 100". To find a percent of a number, multiply: part = percent × whole. Example: 25% of 80 = 0.25 × 80 = 20.',
      fig: fig({k:'pctBar', a:{segs:[{pct:50,value:'÷ 2'},{pct:25,value:'÷ 4'},{pct:10,value:'÷ 10'}], light:true}}),
      rules: [
        { h: 'PERCENT = OUT OF 100', b: '45% = 45/100 = 0.45 · 7% = 0.07' },
        { h: 'BENCHMARKS', b: '50% = half · 25% = quarter · 10% = ÷ 10 · 5% = half of 10%' },
        { h: 'THE MULTIPLY MOVE', b: 'part = percent × whole: 30% of 80 = 0.3 × 80 = 24' },
        { h: 'MORE THAN 100%', b: 'The part beats the whole: 150% of 40 = 60 (40 + half of 40)' }
      ],
      steps: [
        'Write the percent as a decimal first by moving the point two places to the left, because a percent is a fraction out of 100: 30% becomes 0.30.',
        'Multiply the decimal by the whole number.',
        'That one multiplication gives the part.',
        'If the numbers are friendly, use a benchmark instead: 50% is half, 25% is a quarter, 10% is divide by 10. It is faster and harder to get wrong.',
        'Build awkward percents from benchmarks: 15% is 10% plus 5%, and 5% is half of 10%.',
        'Check the answer against a benchmark. 30% of 80 must sit between 10% of 80 and 50% of 80, so 24 is the right size.',
      ],
      ex: [
        { t: 'Find 30% of 80.', s: [
          'Write the percent as a decimal: 30% = 0.30.',
          'Multiply by the whole: 0.30 × 80 = 24.',
          'Answer: 24.',
          'Check with a benchmark: 10% of 80 = 8, and 30% is three of those, so 3 × 8 = 24.',
        ] },
        { t: 'Find 15% of 60.', s: [
          '15% is not a friendly benchmark on its own, so build it from two that are.',
          '10% of 60 is 6, because dividing by 10 is easy.',
          '5% is half of 10%, so 5% of 60 = 6 ÷ 2 = 3.',
          'Add the two parts: 6 + 3 = 9.',
          'Answer: 15% of 60 = 9.',
        ] },
        { t: 'Find 125% of 40.', s: [
          'Write the percent as a decimal: 125% = 1.25.',
          'Multiply by the whole: 1.25 × 40 = 50.',
          'Answer: 50, which is more than 40, and that is expected because 125% is more than the whole.',
          'Check by splitting: 100% of 40 = 40 and 25% of 40 = 10, so 40 + 10 = 50.',
        ] },
      ],
      try: ['Find 40% of 90.', 'Find 65% of 200.', 'Find 150% of 24.'],
      tryAns: ['36', '130', '36']
    },
    gen: {
      easy: function () {
        var r0 = Math.random();
        if (r0 < 0.3) {
          /* find the percent: part is what percent of the whole */
          var p0, W0, part0, gd = 0;
          do { p0 = pick([5, 10, 20, 25, 40, 50, 60, 75, 80]); W0 = ri(4, 40); gd++; } while ((p0 * W0) % 100 !== 0 && gd < 200);
          if ((p0 * W0) % 100 !== 0) { p0 = 50; W0 = 20; }
          part0 = (p0 * W0) / 100;
          var ok0 = p0 + '%';
          return {
            q: '<b>' + part0 + '</b> is what percent of <b>' + W0 + '</b>?',
            fig: fig({ k: 'tape', a: { parts: [{ label: String(part0), w: part0 }, { label: '?', w: W0 - part0 }], total: String(W0), caption: 'the part inside the whole' } }),
            ok: ok0,
            wrong: fill3(ok0, [
              { t: String(part0) + '%', d: 'The part itself is not the percent. Divide the part by the whole: ' + part0 + ' ÷ ' + W0 + ' = ' + (p0 / 100) + '.' },
              { t: (100 - p0) + '%', d: 'That is the percent that is NOT taken. The part given is ' + p0 + '%.' },
              { t: String(W0) + '%', d: 'The whole is always 100%, not ' + W0 + '%.' }
            ], function () { return { t: (p0 + 5) + '%', d: 'part ÷ whole = ' + part0 + ' ÷ ' + W0 + ' = ' + (p0 / 100) + ' = ' + p0 + '%.' }; }),
            steps: ['Percent = part ÷ whole', part0 + ' ÷ ' + W0 + ' = ' + (p0 / 100), (p0 / 100) + ' = ' + p0 + '%']
          };
        }
        if (r0 < 0.55) {
          /* find the whole */
          var p1, W1, gd1 = 0;
          do { p1 = pick([10, 20, 25, 40, 50, 60, 75]); W1 = ri(4, 40); gd1++; } while ((p1 * W1) % 100 !== 0 && gd1 < 200);
          if ((p1 * W1) % 100 !== 0) { p1 = 50; W1 = 20; }
          var part1 = (p1 * W1) / 100;
          var ok1 = String(W1);
          return {
            q: '<b>' + part1 + '</b> is <b>' + p1 + '%</b> of what number?',
            fig: fig({ k: 'pctBar', a: { pct: p1, pctLabel: String(part1), wholeLabel: 'whole = ?' } }),
            ok: ok1,
            wrong: fill3(ok1, [
              { t: String(part1), d: 'That is the part, not the whole. Divide by the percent: ' + part1 + ' ÷ ' + (p1 / 100) + '.' },
              { t: String(part1 + p1), d: 'Do not add the percent. Divide the part by the decimal form of the percent.' },
              { t: String(W1 + part1), d: 'The whole is bigger than the part, but not by adding — divide ' + part1 + ' by ' + (p1 / 100) + '.' }
            ], function () { return { t: String(W1 + 2), d: 'whole = part ÷ percent = ' + part1 + ' ÷ ' + (p1 / 100) + ' = ' + W1 + '.' }; }),
            steps: ['whole = part ÷ percent', part1 + ' ÷ ' + (p1 / 100), '= ' + W1]
          };
        }
        /* Find p% of W — clean integers only */
        var p, W, part, guard = 0;
        do {
          p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 75, 80, 90]);
          W = ri(20, 90);
          guard++;
        } while ((p * W) % 100 !== 0 && guard < 200);
        if ((p * W) % 100 !== 0) { p = 50; W = 2 * Math.ceil(W / 2); }
        part = (p * W) / 100;
        var ok = String(part);
        var dec = p >= 10 ? '0.' + p : '0.0' + p;
        return {
          q: 'Find ' + p + '% of ' + W + '.',
            fig: fig({ k: 'pctBar', a: { pct: p, whole: W } }),
          ok: ok,
          wrong: fill3(ok, [
            { t: String((p * W) / 10), d: p + '% = ' + dec + ', not ' + (p / 10) + '. Move the decimal point TWO places left: ' + dec + ' × ' + W + ' = ' + part + '.' },
            { t: String(W - part), d: 'That subtracts the part from the whole. The part itself is ' + dec + ' × ' + W + ' = ' + part + '.' },
            { t: String(W * p), d: 'You used ' + p + ' as a whole number. ' + p + '% = ' + dec + ', so multiply by ' + dec + ', not by ' + p + '.' }
          ], function () { return { t: String(part + ri(3, 15)), d: dec + ' × ' + W + ' = ' + part + '.' }; }),
          steps: [p + '% = ' + dec, dec + ' × ' + W + ' = ' + part, 'Check: 10% of ' + W + ' = ' + (W / 10) + ' — does your answer fit?']
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.28) {
          /* more than 100% */
          var p1 = pick([105, 110, 125, 140, 150, 160, 175, 200]), W1 = ri(2, 48);
          if ((p1 * W1) % 100 !== 0) { W1 = 4 * Math.ceil(W1 / 4); }
          if ((p1 * W1) % 100 !== 0) { W1 = 20; }
          var part1 = (p1 * W1) / 100;
          var ok1 = String(part1);
          return {
            q: 'Find ' + p1 + '% of ' + W1 + '.',
            fig: fig({ k: 'pctBar', a: { pct: p1, max: 200, whole: W1 } }),
            ok: ok1,
            wrong: fill3(ok1, [
              { t: String(part1 / 10), d: p1 + '% = ' + (p1 / 100) + '. Multiply: ' + (p1 / 100) + ' × ' + W1 + ' = ' + part1 + '.' },
              { t: String(part1 - W1), d: 'You removed the whole. The part GREW past the whole: ' + part1 + '.' },
              { t: String(W1), d: W1 + ' is 100% of itself — ' + p1 + '% is MORE than 100%.' }
            ], function () { return { t: String(part1 + ri(3, 12)), d: (p1 / 100) + ' × ' + W1 + ' = ' + part1 + '.' }; }),
            steps: [p1 + '% = ' + (p1 / 100) + ' (more than 1 whole)', (p1 / 100) + ' × ' + W1 + ' = ' + part1, 'Check: 100% = ' + W1 + ' and the extra ' + (p1 - 100) + '% = ' + ((p1 - 100) * W1 / 100)]
          };
        }
        if (r < 0.55) {
          /* word problem: class survey */
          var W2 = pick([20, 25, 40, 50, 60, 80, 200]);
          var p2 = pick([10, 20, 25, 40, 50, 60, 55, 75]);
          while ((p2 * W2) % 100 !== 0) { p2 = pick([10, 20, 25, 40, 50]); }
          var part2 = (p2 * W2) / 100;
          var ok2 = part2 + ' girls';
          return {
            q: 'In a class of ' + W2 + ' students, ' + p2 + '% are girls. How many girls are there?',
            fig: fig({ k: 'pctBar', a: { segs: [{ pct: p2, label: 'girls', value: '?' }, { pct: 100 - p2, label: 'boys' }] } }),
            ok: ok2,
            wrong: fill3(ok2, [
              { t: (W2 - part2) + ' girls', d: 'That is the BOYS count (the remaining ' + (100 - p2) + '%). Girls: ' + (p2 / 100) + ' × ' + W2 + '.' },
              { t: part2 / 10 + ' girls', d: 'Check the decimal: ' + p2 + '% = ' + (p2 / 100) + ' → × ' + W2 + ' = ' + part2 + '.' },
              { t: (part2 + W2) + ' girls', d: 'The part can never exceed the whole here — ' + p2 + '% of ' + W2 + ' = ' + part2 + '.' }
            ], function () { return { t: (part2 + ri(3, 10)) + ' girls', d: (p2 / 100) + ' × ' + W2 + ' = ' + part2 + '.' }; }),
            steps: ['Part = percent × whole', (p2 / 100) + ' × ' + W2 + ' = ' + part2, 'Answer: ' + part2 + ' girls']
          };
        }
        if (r < 0.75) {
          /* find the mistake: decimal placement */
          var p3 = pick([4, 6, 7, 8, 9]);
          var W3 = pick([100, 200, 300, 400, 500]);
          var real = (p3 * W3) / 100;
          var his = real * 10;
          var ok3 = real + ' — ' + p3 + '% = 0.0' + p3 + ', not 0.' + p3;
          return {
            q: 'FIND THE MISTAKE — Hassan wrote: ' + p3 + '% = 0.' + p3 + ', so ' + p3 + '% of ' + W3 + ' = ' + his + '. What is the correct answer?',
            fig: fig({ k: 'pctBar', a: { pct: p3, whole: W3, note: 'the shaded slice is what ' + p3 + '% really is' } }),
            ok: ok3,
            wrong: fill3(ok3, [
              { t: his + ' — Hassan is right', d: '0.' + p3 + ' is ' + (p3 * 10) + '%! ' + p3 + '% = 0.0' + p3 + ' (two places left).' },
              { t: real / 10 + ' — the point moves three places', d: 'Percent means hundredths: ' + p3 + '% = ' + p3 + '/100 = 0.0' + p3 + '.' },
              { t: (real + 1) + ' — round up', d: 'Exactly: 0.0' + p3 + ' × ' + W3 + ' = ' + real + '.' }
            ], function () { return { t: (real + ri(2, 9)) + ' — recheck', d: '0.0' + p3 + ' × ' + W3 + ' = ' + real + '.' }; }),
            steps: [p3 + '% = ' + p3 + '/100 = 0.0' + p3, '0.0' + p3 + ' × ' + W3 + ' = ' + real, 'Hassan moved the point only ONE place — it moves TWO']
          };
        }
        /* complementary percents */
        var W4 = pick([200, 300, 400, 500, 600, 800]);
        var a4 = pick([26, 38, 42, 46, 34, 22, 55]), b4 = pick([18, 24, 30, 12, 20, 15]);
        var rest = 100 - a4 - b4;
        while (rest < 5 || rest > 40) { a4 = pick([26, 38, 42, 46]); b4 = pick([18, 24, 30]); rest = 100 - a4 - b4; }
        var part4 = (rest * W4) / 100;
        var ok4 = part4 + ' people';
        return {
          q: 'In a survey of ' + W4 + ' people, ' + a4 + '% chose tea and ' + b4 + '% chose coffee. The rest chose juice. How many chose juice?',
            fig: fig({ k: 'pctBar', a: { segs: [{ pct: a4, label: 'tea' }, { pct: b4, label: 'coffee' }, { pct: rest, label: 'juice', value: '?' }] } }),
          ok: ok4,
          wrong: fill3(ok4, [
            { t: ((a4 + b4) * W4 / 100) + ' people', d: 'That is tea + coffee. The rest = 100% − ' + a4 + '% − ' + b4 + '% = ' + rest + '%.' },
            { t: (100 - rest) + ' people', d: 'That is a percent, not a count. ' + rest + '% of ' + W4 + ' = ' + part4 + '.' },
            { t: (a4 * W4 / 100) + ' people', d: 'That is only the tea drinkers — find the REMAINING percent first: ' + rest + '%.' }
          ], function () { return { t: (part4 + ri(4, 20)) + ' people', d: 'Rest = ' + rest + '% → ' + rest + '% of ' + W4 + '.' }; }),
          steps: ['Rest of the people: 100% − ' + a4 + '% − ' + b4 + '% = ' + rest + '%', rest + '% of ' + W4 + ' = ' + (rest / 100) + ' × ' + W4, 'Answer: ' + part4 + ' people']
        };
      }
    }
  });

  /* ─── 3-1 أفكار إضافية ─── */
  function t3l1A(hard) {
    var p1 = pick([25, 20, 50, 75]), w1 = pick([80, 120, 200]), p2 = pick([10, 40, 30]), w2 = pick([60, 90, 150]);
    var v1 = p1 * w1 / 100, v2 = p2 * w2 / 100;
    if (v1 === v2) { w2 = w2 + 30; v2 = p2 * w2 / 100; }
    var ok = (v1 > v2 ? p1 + '% of ' + w1 : p2 + '% of ' + w2) + ' = ' + (v1 > v2 ? v1 : v2);
    return {
      idea: 't3l1-compare',
      q: 'Which is <b>greater</b>: ' + p1 + '% of ' + w1 + ' or ' + p2 + '% of ' + w2 + '?',
      ok: ok,
      wrong: fill3(ok, [
        { t: (v1 > v2 ? p2 + '% of ' + w2 : p1 + '% of ' + w1) + ' = ' + Math.min(v1, v2), d: 'A bigger percent does not always win. Compute both: ' + p1 + '% of ' + w1 + ' = ' + v1 + ' and ' + p2 + '% of ' + w2 + ' = ' + v2 + '.' },
        { t: 'They are equal', d: v1 + ' is not ' + v2 + '.' },
        { t: 'You cannot compare a percent with a whole number', d: 'Both are amounts of the same kind: ' + v1 + ' and ' + v2 + '.' }
      ], function () { return { t: (v1 > v2 ? p1 : p2) + '% of ' + (v1 > v2 ? w1 : w2) + ' = ' + (Math.max(v1, v2) + 5), d: 'Compute each: ' + v1 + ' and ' + v2 + '.' }; }),
      steps: [p1 + '% of ' + w1 + ' = ' + v1, p2 + '% of ' + w2 + ' = ' + v2, 'The greater amount is ' + Math.max(v1, v2)]
    };
  }
  function t3l1C(hard) {
    var p = pick([20, 25, 40, 60, 75]), w = pick([200, 240, 300, 400]);
    var ok = String(p * w / 100);
    return {
      idea: 't3l1-bar',
      q: 'The bar shows <b>' + p + '%</b> of a whole. The whole is <b>' + w + '</b>.<br><b>What is the shaded part?</b>',
      fig: fig({ k: 'pctBar', a: { pct: p, whole: w } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(w - p * w / 100), d: 'That is the UNSHADED part. The shaded part is ' + p + '% of ' + w + '.' },
        { t: String(p), d: 'That is the percent, not the amount. ' + p + '% of ' + w + ' = ' + (p * w / 100) + '.' },
        { t: String(w), d: 'That is the whole bar. The shaded part is only ' + p + '% of it.' }
      ], function () { return { t: String(p * w / 100 + 10), d: p + '% of ' + w + ' = ' + (p * w / 100) + '.' }; }),
      steps: ['The whole bar is ' + w, p + '% of ' + w + ' = ' + w + ' × ' + p + '/100', '= ' + ok]
    };
  }
  /* 3-1 فكرة إضافية: شبكة المئة — الطالب يقرأ النسبة من الشكل ويحسب المقدار */
  function t3l1D(hard) {
    var p = pick(hard ? [7, 13, 18, 22, 27, 34, 46, 58, 63, 71] : [10, 20, 25, 30, 40, 50, 60, 75]);
    var w = pick(hard ? [200, 300, 400, 500, 800] : [100, 200, 300, 400]);
    var part = p * w / 100;
    var ok = String(part);
    return {
      idea: 't3l1-grid',
      q: 'The grid is shaded to show <b>' + p + '%</b> of the whole.<br>The whole is <b>' + w + '</b>. <b>How much is shaded?</b>',
      fig: fig({ k: 'hundredGrid', a: { pct: p, label: p + ' squares out of 100' } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(w), d: 'That is the whole grid. Only ' + p + ' squares out of 100 are shaded.' },
        { t: String(p), d: 'That is the percent, not the amount. ' + p + '% of ' + w + ' = ' + (p / 100) + ' × ' + w + '.' },
        { t: String(w - part), d: 'That is the UNSHADED part. The shaded part is ' + p + '% of ' + w + '.' }
      ], function () { return { t: String(part + 10), d: p + '% = ' + (p / 100) + ', so ' + (p / 100) + ' × ' + w + ' = ' + part + '.' }; }),
      steps: ['The grid is out of 100, so ' + p + ' squares = ' + p + '%', p + '% = ' + (p / 100), (p / 100) + ' × ' + w + ' = ' + part]
    };
  }
  /* 3-1 فكرة إضافية: النسبة نفسها من الجهتين (40% من 60 = 60% من 40) */
  function t3l1E(hard) {
    var a = pick(hard ? [25, 35, 45, 65] : [20, 25, 30, 40, 50]);
    var b = pick([30, 40, 50, 60, 80]);
    while (b === a) b = pick([30, 40, 50, 60, 80]);
    var v = a * b / 100;
    if (v !== Math.round(v)) { a = 40; b = 50; v = 20; }
    var ok = 'They are equal — both give ' + v;
    return {
      idea: 't3l1-swap',
      q: 'Shop A takes <b>' + a + '%</b> off an item priced <b>' + b + '</b>.<br>Shop B takes <b>' + b + '%</b> off an item priced <b>' + a + '</b>.<br><b>Which discount is bigger?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Shop A — its discount is bigger', d: 'Work both out: ' + a + '% of ' + b + ' = ' + v + ' and ' + b + '% of ' + a + ' = ' + v + '. Multiplying works either way round.' },
        { t: 'Shop B — its discount is bigger', d: 'Work both out: ' + b + '% of ' + a + ' = ' + v + ' and ' + a + '% of ' + b + ' = ' + v + '. They match.' },
        { t: 'You cannot tell without knowing the prices', d: 'Both prices are given, and both discounts come to ' + v + '.' }
      ], function () { return { t: 'Shop A by EGP 5', d: a + '% of ' + b + ' = ' + v + ' and ' + b + '% of ' + a + ' = ' + v + '.' }; }),
      steps: ['Shop A: ' + a + '% of ' + b + ' = ' + (a / 100) + ' × ' + b + ' = ' + v,
        'Shop B: ' + b + '% of ' + a + ' = ' + (b / 100) + ' × ' + a + ' = ' + v,
        'Both discounts are ' + v + ', so neither is bigger']
    };
  }

  /* 3-5 فكرة إضافية: جدول صنفين — أي صنف نسبة الربح فيه أكبر؟ */
  /* 3-1 فكرة إضافية: النسبة وأشكالها */
  function t3l1F(hard) {
    var p = pick([10, 20, 25, 40, 50, 60, 75]);
    var ok = p + '/100';
    var simp = { 10: '1/10', 20: '1/5', 25: '1/4', 40: '2/5', 50: '1/2', 60: '3/5', 75: '3/4' }[p];
    return {
      idea: 't3l1-fraction',
      q: 'Which fraction is the same as <b>' + p + '%</b>?',
      ok: simp || ok,
      wrong: fill3(ok + (simp ? ' = ' + simp : ''), [
        { t: p + '/10', d: 'Percent means out of 100, not out of 10: ' + p + '% = ' + p + '/100.' },
        { t: '100/' + p, d: 'That is the fraction upside down. ' + p + '% = ' + p + '/100.' },
        { t: (2 * p) + '/100', d: p + '% is ' + p + ' parts out of 100, not ' + (2 * p) + ' parts.' }
      ], function () { return { t: p + '/1000', d: p + '% = ' + p + '/100' + (simp ? ' = ' + simp : '') + '.' }; }),
      steps: ['Percent means out of 100', p + '% = ' + p + '/100', simp ? 'Simplify: ' + p + '/100 = ' + simp : 'That is already in simplest form']
    };
  }
  /* 3-1 فكرة إضافية: نص النسبة بالنص */
  function t3l1G(hard) {
    var W = pick([40, 60, 80, 120, 200]);
    var half = W * 0.5, quarter = W * 0.25;
    var ok = String(quarter);
    return {
      idea: 't3l1-halving',
      q: '<b>50% of ' + W + ' = ' + half + '</b><br>Use that to find <b>25% of ' + W + '</b>.',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(half * 2), d: '25% is half of 50%, so the answer is half of ' + half + '.' },
        { t: String(Math.round(W * 0.75)), d: 'That is 75% of ' + W + '. 25% is a quarter.' },
        { t: String(W - quarter), d: 'That is the part left after taking 25% away, not 25% itself.' }
      ], function () { return { t: String(quarter + 10), d: '25% is half of 50%: ' + half + ' ÷ 2 = ' + quarter + '.' }; }),
      steps: ['25% is half of 50%', 'Half of ' + half + ' = ' + quarter, 'So 25% of ' + W + ' = ' + quarter]
    };
  }
  /* 3-1 فكرة إضافية: كام فاضل بعد الخصم؟ */
  function t3l1H(hard) {
    var p = pick([10, 15, 20, 25, 30, 40, 60]);
    var ok = (100 - p) + '%';
    return {
      idea: 't3l1-left',
      q: 'A price is cut by <b>' + p + '%</b>.<br><b>What percent of the price is left?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: p + '%', d: 'That is the part taken off. The whole is 100%, so what is left is 100 − ' + p + '.' },
        { t: (100 + p) + '%', d: 'That is more than the whole. Subtract: 100 − ' + p + '.' },
        { t: (p / 2) + '%', d: 'The percent taken off is ' + p + '%, so subtract it from 100.' }
      ], function () { return { t: (100 - p + 10) + '%', d: '100% − ' + p + '% = ' + (100 - p) + '%.' }; }),
      steps: ['The whole price is 100%', '100% − ' + p + '% = ' + (100 - p) + '%', 'So ' + (100 - p) + '% of the price is left']
    };
  }

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l1A, t3l1C, t3l1D, t3l1E]);
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l1F, t3l1G, t3l1H]);

  /* ═══════════ 3-2 Connect Percent and Proportion ═══════════ */
  T3.lessons.push({
    id: 't3l2', code: '3-2', video: 'HDM96ZFwyzI', title: 'Connect Percent and Proportion',
    sub: 'part/whole = n/100 · Cross products · Three question types',
    calc: true,
    hintA: '🧭 Every percent sentence is a proportion: part/whole = percent/100. The percent always goes over 100.',
    hintB: '👣 Label first: the number after "is" is the part, the number after "of" is the whole. Then multiply across the equal sign.',
    hintC: '🗺️ part/whole = n/100. The number after "is" is the part, the number after "of" is the whole, then multiply across.',
    guide: {
      key: 'Every percent sentence can be written as a proportion: part/whole = percent/100. Use cross products to find the number that is missing.',
      fig: fig({k:'table', a:{head:['proportion','cross products'], rows:[['15/60 = p/100','15 × 100 = 60 × p'],['1500 = 60p','p = 25']], colw:150, light:true}}),
      rules: [
        { h: 'THE PROPORTION', b: 'part/whole = n/100 — the percent always sits over 100: 12 out of 48 → 12/48 = n/100' },
        { h: 'CROSS PRODUCTS', b: 'part × 100 = whole × n: 12 × 100 = 48 × n → n = 25' },
        { h: 'IS / OF MAP', b: 'The number after "is" is the part; the number after "of" is the whole: 8 is 20% of 40' },
        { h: 'THREE QUESTIONS', b: 'Same proportion, different unknown: the part, the percent, or the whole' }
      ],
      steps: [
        'Label the story first.',
        'The number after is is the part, the number after of is the whole, and the percent goes over 100.',
        'Write the proportion with the labels in place: part over whole equals the percent over 100. Leave the unknown as a letter where it belongs.',
        'Cross multiply.',
        'Multiply the part by 100, and the whole by the percent.',
        'Solve the small equation you get by dividing both sides by the number in front of the letter.',
        'Write the answer in the right form: a plain number if you found the part or the whole, and a percent with the % sign if you found the percent.',
        'Check by putting the answer back: the part divided by the whole must give the percent over 100.',
      ],
      ex: [
        { t: 'What is 30% of 40?', s: [
          'Label it: 30 is the percent and 40 is the whole, because it comes after of.',
          'The part is the unknown.',
          'Write the proportion: part over 40 equals 30 over 100.',
          'Cross multiply: part × 100 = 40 × 30, so part × 100 = 1,200.',
          'Divide both sides by 100: part = 12.',
          'Answer: 30% of 40 is 12.',
        ] },
        { t: '12 is what percent of 48?', s: [
          'Label it: 12 is the part, because it comes after is, and 48 is the whole, because it comes after of.',
          'Write the proportion: 12 over 48 equals n over 100.',
          'Cross multiply: 12 × 100 = 48 × n, so 1,200 = 48n.',
          'Divide both sides by 48: n = 1,200 ÷ 48 = 25.',
          'Answer: 12 is 25% of 48.',
        ] },
        { t: '15 is 60% of what number?', s: [
          'Label it: 15 is the part and 60 is the percent, so the whole is the unknown.',
          'Write the proportion: 15 over w equals 60 over 100.',
          'Cross multiply: 15 × 100 = 60 × w, so 1,500 = 60w.',
          'Divide both sides by 60: w = 1,500 ÷ 60 = 25.',
          'Check: 60% of 25 = 0.6 × 25 = 15, which is the part we started with.',
        ] },
      ],
      try: ['What is 45% of 60?', '18 is what percent of 72?', '21 is 35% of what number?'],
      tryAns: ['27', '25%', '60']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.34) {
          /* find the part */
          var W = pick([20, 25, 40, 50, 60, 80, 100, 120, 150, 200]);
          var p = pick([10, 20, 25, 30, 40, 50, 60, 75]);
          while ((p * W) % 100 !== 0) { p = pick([10, 20, 25, 50]); }
          var part = (p * W) / 100;
          var ok = String(part);
          return {
            q: 'What is ' + p + '% of ' + W + '?  (Use a proportion: part/' + W + ' = ' + p + '/100)',
            fig: fig({ k: 'doubleLine', a: { whole: W, pct: p, value: '?' } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: String(W - part), d: 'That is the remaining ' + (100 - p) + '%. Cross multiply: part × 100 = ' + W + ' × ' + p + '.' },
              { t: String((p * W) / 10), d: 'Check the cross products: ' + W + ' × ' + p + ' = ' + (W * p) + ', then ÷ 100 = ' + part + '.' },
              { t: String(part + 10), d: 'Cross multiply: ' + W + ' × ' + p + ' = ' + (W * p) + ' → ÷ 100 = ' + part + '.' }
            ], function () { return { t: String(part + ri(3, 12)), d: 'part = ' + W + ' × ' + p + ' ÷ 100 = ' + part + '.' }; }),
            steps: ['Proportion: part/' + W + ' = ' + p + '/100', 'Cross multiply: part × 100 = ' + W + ' × ' + p + ' = ' + (W * p), 'part = ' + (W * p) + ' ÷ 100 = ' + part]
          };
        }
        if (r < 0.67) {
          /* find the percent */
          var W2 = pick([20, 25, 40, 50, 60, 80, 90, 100, 120, 150, 200, 48]);
          var p2 = pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80]);
          while ((p2 * W2) % 100 !== 0) { p2 = pick([10, 20, 25, 50]); }
          var part2 = (p2 * W2) / 100;
          var ok2 = p2 + '%';
          return {
            q: part2 + ' is what percent of ' + W2 + '?',
            fig: fig({ k: 'doubleLine', a: { whole: W2, value: part2 } }),
            ok: ok2,
            wrong: fill3(ok2, [
              { t: (100 - p2) + '%', d: 'Cross multiply: ' + part2 + ' × 100 = ' + (part2 * 100) + ' and ' + W2 + ' × n → n = ' + p2 + '.' },
              { t: (p2 + 10) + '%', d: part2 + '/' + W2 + ' = n/100 → n = ' + part2 + ' × 100 ÷ ' + W2 + ' = ' + p2 + '.' },
              { t: Math.round(part2 * 100 / (W2 - part2)) + '%', d: 'That compares to the remaining part. Use the WHOLE: n = ' + part2 + ' × 100 ÷ ' + W2 + ' = ' + p2 + '.' }
            ], function () { return { t: (p2 + ri(5, 15)) + '%', d: part2 + ' × 100 ÷ ' + W2 + ' = ' + p2 + '.' }; }),
            steps: ['Proportion: ' + part2 + '/' + W2 + ' = n/100', 'Cross multiply: ' + part2 + ' × 100 = ' + W2 + ' × n', 'n = ' + (part2 * 100) + ' ÷ ' + W2 + ' = ' + p2 + ' → ' + p2 + '%']
          };
        }
        /* find the whole */
        var p3 = pick([10, 20, 25, 40, 50, 60, 75, 5]);
        var W3 = pick([20, 25, 40, 50, 60, 80, 100, 120, 200]);
        while ((p3 * W3) % 100 !== 0) { p3 = pick([10, 20, 25, 50]); }
        var part3 = (p3 * W3) / 100;
        var ok3 = String(W3);
        return {
          q: part3 + ' is ' + p3 + '% of what number?',
            fig: fig({ k: 'pctBar', a: { pct: p3, pctLabel: String(part3), wholeLabel: 'whole = ?' } }),
          ok: ok3,
          wrong: fill3(ok3, [
            { t: String(part3 * 100 / p3 / 10), d: 'Cross multiply: ' + part3 + ' × 100 = ' + (part3 * 100) + ' = ' + p3 + ' × whole → whole = ' + W3 + '.' },
            { t: String(part3 + p3), d: 'Solve ' + p3 + ' × whole = ' + (part3 * 100) + ' → whole = ' + (part3 * 100) + ' ÷ ' + p3 + '.' },
            { t: String(part3 * p3), d: 'Proportion: ' + part3 + '/w = ' + p3 + '/100 → w = ' + (part3 * 100) + ' ÷ ' + p3 + '.' }
          ], function () { return { t: String(W3 + ri(5, 20)), d: 'Check: ' + p3 + '% of ' + W3 + ' = ' + part3 + '.' }; }),
          steps: ['Proportion: ' + part3 + '/w = ' + p3 + '/100', 'Cross multiply: ' + part3 + ' × 100 = ' + p3 + ' × w', 'w = ' + (part3 * 100) + ' ÷ ' + p3 + ' = ' + W3]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.3) {
          /* word: percent from counts */
          var W = pick([40, 45, 48, 50, 60, 72, 80, 90, 120, 150]);
          var p = pick([40, 50, 60, 70, 75, 80, 25, 20]);
          while ((p * W) % 100 !== 0) { p = pick([40, 50, 60, 75, 80]); }
          var won = (p * W) / 100;
          var ok = p + '%';
          return {
            q: 'A team won ' + won + ' of its ' + W + ' games. What percent of the games did it win?',
            fig: fig({ k: 'doubleLine', a: { whole: W, value: won } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: (100 - p) + '%', d: 'That is the losing percent. won/total = n/100 → ' + won + ' × 100 ÷ ' + W + '.' },
              { t: (p + 10) + '%', d: won + '/' + W + ' = n/100 → n = ' + won + ' × 100 ÷ ' + W + ' = ' + p + '.' },
              { t: (p - 10) + '%', d: 'Cross multiply: ' + W + ' × n = ' + won + ' × 100 = ' + (won * 100) + ' → n = ' + p + '.' }
            ], function () { return { t: (p + ri(5, 15)) + '%', d: 'n = ' + won + ' × 100 ÷ ' + W + ' = ' + p + '.' }; }),
            steps: ['Proportion: ' + won + '/' + W + ' = n/100', 'Cross multiply: ' + W + ' × n = ' + won + ' × 100', 'n = ' + (won * 100) + ' ÷ ' + W + ' = ' + p + ' → ' + p + '%']
          };
        }
        if (r < 0.55) {
          /* word: part from percent */
          var Q = pick([40, 48, 50, 60, 80, 100, 120, 200]);
          var p2 = pick([25, 50, 60, 70, 75, 80, 85, 90]);
          while ((p2 * Q) % 100 !== 0) { p2 = pick([25, 50, 75]); }
          var right = (p2 * Q) / 100;
          var ok2 = right + ' questions';
          return {
            q: 'A test has ' + Q + ' questions. A student answered ' + p2 + '% of them correctly. How many questions did she answer correctly?',
            fig: fig({ k: 'pctBar', a: { pct: p2, whole: Q } }),
            ok: ok2,
            wrong: fill3(ok2, [
              { t: (Q - right) + ' questions', d: 'That is the wrong count (' + (100 - p2) + '%). Right: ' + p2 + '% of ' + Q + '.' },
              { t: (right / 10) + ' questions', d: p2 + '% = ' + (p2 / 100) + ' → ' + (p2 / 100) + ' × ' + Q + ' = ' + right + '.' },
              { t: (right + 5) + ' questions', d: 'Proportion: part/' + Q + ' = ' + p2 + '/100 → part = ' + right + '.' }
            ], function () { return { t: (right + ri(3, 10)) + ' questions', d: (p2 / 100) + ' × ' + Q + ' = ' + right + '.' }; }),
            steps: ['Proportion: part/' + Q + ' = ' + p2 + '/100', 'part = ' + Q + ' × ' + p2 + ' ÷ 100', 'part = ' + right + ' questions']
          };
        }
        if (r < 0.8) {
          /* find-the-mistake: proportion set up backwards */
          var part3 = pick([8, 9, 12, 10, 6]);
          var W3 = part3 * pick([2, 4, 5, 10]); /* part/W clean percent */
          var realPct = (part3 * 100) / W3;
          var ok3 = realPct + '% — ' + part3 + '/' + W3 + ' = n/100';
          return {
            q: 'FIND THE MISTAKE — For "' + part3 + ' is what percent of ' + W3 + '?", Ali wrote ' + part3 + '/100 = n/' + W3 + ' and got a strange answer. What is the correct percent?',
            fig: fig({ k: 'doubleLine', a: { whole: W3, value: part3 } }),
            ok: ok3,
            wrong: fill3(ok3, [
              { t: (Math.round(W3 * 10000 / part3) / 100) + '% — ' + W3 + '/' + part3 + ' = n/100', d: 'The part goes on top and the whole on the bottom: ' + part3 + '/' + W3 + ' = n/100.' },
              { t: (realPct + 10) + '% — ' + part3 + '/' + W3 + ' = n/100', d: 'The setup is right, the division is not: ' + part3 + ' × 100 ÷ ' + W3 + ' = ' + realPct + '.' },
              { t: Math.round(part3 * 100 / W3) / 10 + '% — ' + part3 + '/' + W3 + ' = n/100', d: 'Check the value: ' + part3 + '/' + W3 + ' = n/100 → n = ' + realPct + '.' }
            ], function () { return { t: (realPct + ri(5, 15)) + '% — ' + part3 + '/' + W3 + ' = n/100', d: part3 + '/' + W3 + ' = n/100 → n = ' + realPct + '.' }; }),
            steps: ['The part goes on top, the whole on the bottom: ' + part3 + '/' + W3 + ' = n/100, ' + part3 + '/100 = n/' + W3, 'Cross multiply: ' + part3 + ' × 100 = ' + W3 + ' × n', 'n = ' + (part3 * 100) + ' ÷ ' + W3 + ' = ' + realPct + ' → ' + realPct + '%']
          };
        }
        /* girls/boys percent of class */
        var g = pick([12, 16, 18, 20, 24, 30]);
        var b = g + pick([2, 4, 6, 8, 10]);
        var tot = g + b;
        while ((g * 100) % tot !== 0 || (b * 100) % tot !== 0) { g = pick([12, 15, 20, 25]); b = g + pick([3, 5, 10, 15]); tot = g + b; }
        var gp = (g * 100) / tot, bp = (b * 100) / tot;
        var ok4 = gp + '% girls · ' + bp + '% boys';
        return {
          q: 'A class has ' + g + ' girls and ' + b + ' boys. What percent of the class is girls, and what percent is boys?',
            fig: fig({ k: 'pctBar', a: { noPct: true, segs: [{ pct: Math.round(g / (g + b) * 1000) / 10, label: 'girls', value: String(g) }, { pct: Math.round(b / (g + b) * 1000) / 10, label: 'boys', value: String(b) }] } }),
          ok: ok4,
          wrong: fill3(ok4, [
            { t: bp + '% girls · ' + gp + '% boys', d: 'You swapped them: girls are ' + g + ' of ' + tot + ' → ' + g + ' × 100 ÷ ' + tot + ' = ' + gp + '%.' },
            { t: (gp + 10) + '% girls · ' + (bp - 10) + '% boys', d: 'Girls: ' + g + '/' + tot + ' = n/100 → n = ' + gp + '. Boys: ' + b + '/' + tot + ' → ' + bp + '.' },
            { t: g + '% girls · ' + b + '% boys', d: 'Those are counts, not percents. Divide by the total ' + tot + ' and × 100.' }
          ], function () { return { t: (gp + 5) + '% girls · ' + (bp - 5) + '% boys', d: 'Girls ' + g + ' ÷ ' + tot + ' × 100 = ' + gp + '%.' }; }),
          steps: ['Total: ' + g + ' + ' + b + ' = ' + tot + ' students', 'Girls: ' + g + '/' + tot + ' = n/100 → n = ' + gp + '%', 'Boys: ' + b + '/' + tot + ' = n/100 → n = ' + bp + '%']
        };
      }
    }
  });

  /* ─── 3-2 أفكار إضافية ─── */
  function t3l2A(hard) {
    var whole = pick([20, 25, 40, 50]), part = Math.round(whole * pick([30, 45, 60]) / 100);
    var ok = part + '/' + whole + ' = n/100';
    return {
      idea: 't3l2-write',
      q: '<b>' + part + '</b> is what percent of <b>' + whole + '</b>?<br><b>Which proportion solves it?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: whole + '/' + part + ' = n/100', d: 'Part over whole, not whole over part: the part is ' + part + '.' },
        { t: part + '/100 = n/' + whole, d: 'The percent always goes over 100: part/whole = n/100.' },
        { t: part + '/' + whole + ' = 100/n', d: 'Keep 100 under n: ' + part + '/' + whole + ' = n/100.' }
      ], function () { return { t: part + '/' + whole + ' = ' + whole + '/100', d: 'part/whole = percent/100 → ' + ok + '.' }; }),
      steps: ['Part = ' + part + ', whole = ' + whole, 'Write part/whole = n/100', ok]
    };
  }
  function t3l2B(hard) {
    var part = pick([12, 18, 24, 30]), whole = pick([40, 50, 60, 80]);
    var ok = String(whole);
    return {
      idea: 't3l2-whole',
      q: 'In the statement <b>"' + part + ' is ' + Math.round(part / whole * 100) + '% of ' + whole + '"</b>, which number is the <b>whole</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(part), d: 'That is the PART — it comes after "is". The whole comes after "of".' },
        { t: Math.round(part / whole * 100) + '%', d: 'That is the percent. The whole is the amount you take the percent OF.' },
        { t: '100', d: '100 belongs to the percent side of the proportion, not to the amounts.' }
      ], function () { return { t: String(whole + 10), d: 'The whole follows the word "of": ' + whole + '.' }; }),
      steps: ['"of" points to the whole', 'The whole here is ' + whole, 'Part = ' + part + ', percent = ' + Math.round(part / whole * 100) + '%']
    };
  }
  function t3l2C(hard) {
    var p = pick([20, 25, 40, 50]), whole = pick([40, 60, 80, 120]);
    var part = p * whole / 100;
    var ok = String(part);
    return {
      idea: 't3l2-table',
      q: 'The table shows parts, wholes and percents.<br><b>What number belongs in the shaded cell?</b>',
      fig: fig({ k: 'table', a: { head: ['Part', 'Whole', 'Percent'], rows: [[String(p * 2), String(whole * 2), '25%'], ['?', String(whole), p + '%']], colw: 96, hi: ['1,0'] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(whole), d: 'That is the whole. The part is only ' + p + '% of it.' },
        { t: String(p), d: 'That is the percent, not the amount.' },
        { t: String(part + whole / 10), d: p + '% of ' + whole + ' = ' + whole + ' × ' + p + '/100 = ' + part + '.' }
      ], function () { return { t: String(part + 5), d: 'Part = percent × whole ÷ 100 = ' + p + ' × ' + whole + ' ÷ 100 = ' + part + '.' }; }),
      steps: ['Part = ' + p + '% of ' + whole, '= ' + whole + ' × ' + p + '/100', '= ' + part]
    };
  }
  /* 3-2 فكرة إضافية: أي تناسب صح؟ */
  function t3l2D(hard) {
    var W = pick([20, 25, 40, 50, 80, 200]), p = pick([15, 20, 25, 30, 40, 60, 75]);
    var A = W * p / 100;
    if (A !== Math.round(A)) { W = 40; p = 25; A = 10; }
    var ok = A + '/' + W + ' = ' + p + '/100';
    return {
      idea: 't3l2-which-proportion',
      q: '<b>' + A + '</b> out of <b>' + W + '</b> students chose football.<br><b>Which proportion finds the percent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: W + '/' + A + ' = ' + p + '/100', d: 'The part is on top and the whole is at the bottom: ' + A + '/' + W + '.' },
        { t: A + '/' + W + ' = 100/' + p, d: 'The percent goes over 100, not 100 over the percent.' },
        { t: A + '/100 = ' + p + '/' + W, d: 'The whole pairs with 100: ' + A + '/' + W + ' = ' + p + '/100.' }
      ], function () { return { t: W + '/' + A + ' = 100/' + p, d: 'Part over whole = percent over 100: ' + A + '/' + W + ' = ' + p + '/100.' }; }),
      steps: ['Part = ' + A + ', whole = ' + W, 'Write part/whole = percent/100: ' + A + '/' + W + ' = ' + p + '/100', 'So the percent is ' + p + '%']
    };
  }
  /* 3-2 فكرة إضافية: أي نصيب أكبر؟ */
  function t3l2E(hard) {
    var w1 = pick([20, 25, 40, 50]), a1 = pick([5, 8, 10, 12, 15]);
    var w2 = pick([20, 25, 40, 50]), a2 = pick([5, 8, 10, 12, 15]);
    var p1 = a1 / w1 * 100, p2 = a2 / w2 * 100, guard = 0;
    while (guard < 200 && (Math.abs(p1 - p2) < 5 || a1 > w1 || a2 > w2 || a1 === a2)) {
      w1 = pick([20, 25, 40, 50]); a1 = pick([5, 8, 10, 12, 15]);
      w2 = pick([20, 25, 40, 50]); a2 = pick([5, 8, 10, 12, 15]);
      p1 = a1 / w1 * 100; p2 = a2 / w2 * 100; guard++;
    }
    if (Math.abs(p1 - p2) < 5 || a1 > w1 || a2 > w2) { w1 = 20; a1 = 12; w2 = 50; a2 = 10; p1 = 60; p2 = 20; }
    var first = p1 > p2;
    var ok = first ? 'Group A — ' + Math.round(p1) + '%' : 'Group B — ' + Math.round(p2) + '%';
    return {
      idea: 't3l2-bigger-share',
      q: 'Group A: <b>' + a1 + ' out of ' + w1 + '</b> chose tea.<br>Group B: <b>' + a2 + ' out of ' + w2 + '</b> chose tea.<br><b>Which group has the bigger share?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: first ? 'Group B — ' + Math.round(p2) + '%' : 'Group A — ' + Math.round(p1) + '%', d: 'A: ' + a1 + ' ÷ ' + w1 + ' ≈ ' + Math.round(p1) + '%, B: ' + a2 + ' ÷ ' + w2 + ' ≈ ' + Math.round(p2) + '%.' },
        { t: 'The same share', d: Math.round(p1) + '% is not ' + Math.round(p2) + '%. Divide each part by its whole.' },
        { t: 'The group with more students', d: 'A bigger group can have a smaller share. Compare part ÷ whole.' }
      ], function () { return { t: 'Group A — ' + (Math.round(p1) + 5) + '%', d: 'A: ' + a1 + ' ÷ ' + w1 + ' ≈ ' + Math.round(p1) + '%, B: ' + a2 + ' ÷ ' + w2 + ' ≈ ' + Math.round(p2) + '%.' }; }),
      steps: ['Group A: ' + a1 + ' ÷ ' + w1 + ' ≈ ' + Math.round(p1) + '%', 'Group B: ' + a2 + ' ÷ ' + w2 + ' ≈ ' + Math.round(p2) + '%', 'Bigger share: ' + ok]
    };
  }
  /* 3-2 فكرة إضافية: اكمل التناسب */
  function t3l2F(hard) {
    var W = pick([20, 25, 40, 50, 80]), A = pick([4, 6, 8, 10, 12, 15]);
    if (A > W) { W = 50; A = 10; }
    var n = A * 100 / W;
    var ok = String(Math.round(n * 100) / 100);
    return {
      idea: 't3l2-fill-proportion',
      q: 'Complete the proportion:<br><b>' + A + '/' + W + ' = n/100</b><br><b>What is n?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(W), d: 'That is the whole, not n. Multiply both sides by 100: n = ' + A + ' × 100 ÷ ' + W + '.' },
        { t: String(Math.round(W * 100 / A * 100) / 100), d: 'You divided the whole by the part. It is part ÷ whole × 100.' },
        { t: String(A), d: 'That is the part itself. Multiply it by 100 and divide by ' + W + '.' }
      ], function () { return { t: String(Math.round(n) + 5), d: 'n = ' + A + ' × 100 ÷ ' + W + ' = ' + ok + '.' }; }),
      steps: ['n = part × 100 ÷ whole', 'n = ' + A + ' × 100 ÷ ' + W, 'n = ' + ok + ', so the percent is ' + ok + '%']
    };
  }
  /* 3-2 فكرة إضافية: أي جملة صح؟ */
  function t3l2G(hard) {
    var W = pick([20, 25, 40, 50, 60, 80]), p = pick([10, 20, 25, 40, 50, 75]);
    var A = W * p / 100;
    if (A !== Math.round(A)) { W = 40; p = 25; A = 10; }
    var ok = A + ' is ' + p + '% of ' + W;
    var c1 = W + ' is ' + p + '% of ' + A;
    var c2 = p + '% of ' + A + ' is ' + W;
    var c3 = A + ' is ' + W + '% of ' + p;
    var bad = [c1, c2, c3];
    return {
      idea: 't3l2-true-statement',
      q: 'Only one sentence is true.<br><b>Which one?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: c1, d: p + '% of ' + A + ' = ' + (Math.round(p * A) / 100) + ', not ' + W + '. The whole is the bigger number here.' },
        { t: c2, d: p + '% of ' + A + ' = ' + (Math.round(p * A) / 100) + ', not ' + W + '.' },
        { t: c3, d: W + '% of ' + p + ' = ' + (Math.round(W * p) / 100) + ', not ' + A + '.' }
      ], function () { return { t: W + ' is ' + (100 - p) + '% of ' + A, d: 'Check it: ' + p + '% of ' + W + ' = ' + A + ', so ' + ok + '.' }; }),
      steps: ['Test the true one: ' + p + '% of ' + W + ' = ' + (p / 100) + ' × ' + W + ' = ' + A, 'So ' + A + ' is ' + p + '% of ' + W, 'The other sentences put the part and the whole in the wrong places']
    };
  }

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l2A, t3l2B, t3l2C]);
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l2D, t3l2E, t3l2F, t3l2G]);

  /* ═══════════ 3-3 Represent and Use the Percent Equation ═══════════ */
  T3.lessons.push({
    id: 't3l3', code: '3-3', video: 'CIe7nkKGPh0', title: 'Represent and Use the Percent Equation',
    sub: 'Part = Percent × Whole · Finding any missing value',
    calc: true,
    hintA: '🧭 One equation does it all: A = r × W. A is the part, r is the percent as a decimal, W is the whole.',
    hintB: '👣 Find what is missing: A = r × W, or r = A ÷ W, or W = A ÷ r. If r is missing, × 100 at the end.',
    hintC: '🗺️ A = r × W with r as a decimal. If the percent is missing: r = A ÷ W then × 100. If the whole is missing: W = A ÷ r.',
    guide: {
      key: 'A percent problem can be one equation: part = rate × whole, written A = r × W. Write the percent as a decimal, then solve for the missing number.',
      fig: fig({k:'doubleLine', a:{whole:80, pct:35, value:28, light:true}}),
      rules: [
        { h: 'THE EQUATION', b: 'A = r × W — A is the part, r the percent as a decimal, W the whole: 8% of 325 = 0.08 × 325 = 26' },
        { h: 'FIND THE PERCENT', b: 'r = A ÷ W, then × 100: 42 ÷ 56 = 0.75 → 75%' },
        { h: 'FIND THE WHOLE', b: 'W = A ÷ r: 27 ÷ 0.18 = 150' },
        { h: 'DECIMAL FIRST', b: '6% → 0.06 · 125% → 1.25 · 0.5% → 0.005 — convert before multiplying' }
      ],
      steps: [
        'Name the three values before you calculate: the part A, the percent r as a decimal, and the whole W.',
        'Look at the question to see which one is missing.',
        'That choice decides the form of the equation you write.',
        'If the part is missing, multiply: A = r × W.',
        'If the percent is missing, divide the part by the whole, then multiply by 100 to turn the decimal into a percent.',
        'If the whole is missing, divide the part by the decimal percent: W = A ÷ r.',
        'Check the answer with the equation you started from, because putting the number back shows at once whether the division was upside down.',
      ],
      ex: [
        { t: 'What is 24% of 150?', s: [
          'The part is missing, so this is a multiply question.',
          'Write the percent as a decimal: 24% = 0.24.',
          'Multiply: A = 0.24 × 150.',
          'A = 36, so 24% of 150 is 36.',
        ] },
        { t: '42 is what percent of 56?', s: [
          'The percent is missing, so this is a divide question.',
          'Divide the part by the whole: r = 42 ÷ 56 = 0.75.',
          'Multiply by 100 to write it as a percent: 0.75 × 100 = 75%.',
          'Check: 75% of 56 = 0.75 × 56 = 42, which is the part we started with.',
        ] },
        { t: '27 is 18% of what number?', s: [
          'The whole is missing, so this is a divide question too, but the other way round.',
          'Write the percent as a decimal: 18% = 0.18.',
          'Divide the part by the decimal: W = 27 ÷ 0.18.',
          'W = 150, so 27 is 18% of 150.',
          'Check: 18% of 150 = 0.18 × 150 = 27, which is the part we started with.',
        ] },
      ],
      try: ['Find 8% of 325.', '51 is what percent of 60?', '36 is 45% of what number?'],
      tryAns: ['26', '85%', '80']
    },
    gen: {
      easy: function () { return T33IDEAS[ri(0, T33IDEAS.length - 1)](0); },
      medium: function () { return T33IDEAS[ri(0, T33IDEAS.length - 1)](1); }
    }
  });

  /* ═══════════ 3-3 exam-style question bank ═══════════ */
  /* ═══════════ 3-3 exam-style question bank: part, whole, percent in real situations ═══════════
     Every question is one real situation and one unknown: the part (A = r × W),
     the whole (W = A ÷ r) or the percent (r = A ÷ W × 100). */
  var T33W = [160, 200, 240, 260, 300, 400, 500];

  /* find the PART */
  function t33a(hard) {
    var W = pick(hard ? [240, 300, 400, 500] : [160, 200, 240]);
    var r = pick([15, 20, 25, 35, 45]), A = W * r / 100, ok = String(A);
    return t35q('t3l3-part-students',
      'In a school of <b>' + W + ' students</b>, <b>' + r + '%</b> chose football.<br><b>How many students chose football?</b>',
      ok,
      [{ t: String(W - A), d: 'That is how many did NOT choose football. The part is ' + r + '% of ' + W + ' = ' + A + '.' },
       { t: String(Math.round(W / (r / 100))), d: 'Percent of a number means multiply: ' + (r / 100) + ' × ' + W + ' = ' + A + '.' },
       { t: String(W + A), d: 'A part of the school cannot be more than the whole. Multiply: ' + (r / 100) + ' × ' + W + ' = ' + A + '.' }],
      ['The part is missing, so multiply: A = r × W',
       'r = ' + r + '% = ' + (r / 100),
       'A = ' + (r / 100) + ' × ' + W + ' = ' + A,
       'Check: ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ' = ' + r + '%']);
  }
  function t33b(hard) {
    var W = pick(hard ? [260, 300, 400] : [160, 200, 240]);
    var r = pick([20, 25, 40, 45, 60]), A = W * r / 100, ok = String(A);
    return t35q('t3l3-part-tickets',
      'A cinema sold <b>' + r + '%</b> of its <b>' + W + ' tickets</b> online.<br><b>How many tickets were sold online?</b>',
      ok,
      [{ t: String(W - A), d: 'That is the number sold at the door. Online sales are ' + r + '% of ' + W + ' = ' + A + '.' },
       { t: String(W + A), d: 'A part cannot be bigger than the whole ' + W + '. Multiply: ' + (r / 100) + ' × ' + W + '.' },
       { t: String(Math.round(W / (r / 100))), d: 'Multiply the decimal percent by the whole: ' + (r / 100) + ' × ' + W + ' = ' + A + '.' }],
      ['A = r × W with r = ' + (r / 100),
       'A = ' + (r / 100) + ' × ' + W + ' = ' + A,
       A + ' tickets were sold online']);
  }
  function t33c(hard) {
    var W = pick(hard ? [250, 400] : [200, 240]);
    var r = pick([15, 20, 25, 30, 60]), A = W * r / 100, ok = String(A);
    return t35q('t3l3-part-water',
      'A tank holds <b>' + W + ' litres</b> and is <b>' + r + '%</b> full.<br><b>How many litres of water are in it?</b>',
      ok,
      [{ t: String(W - A), d: 'That is the empty space. The water is ' + r + '% of ' + W + ' = ' + A + ' litres.' },
       { t: String(W + A), d: 'The water cannot be more than the tank. Multiply: ' + (r / 100) + ' × ' + W + '.' },
       { t: String(Math.round(W / (r / 100))), d: 'Use A = r × W: ' + (r / 100) + ' × ' + W + ' = ' + A + '.' }],
      ['A = ' + (r / 100) + ' × ' + W,
       'A = ' + A + ' litres',
       'Check: ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ' = ' + r + '%']);
  }
  function t33d(hard) {
    var W = pick([400, 800]), r = pick([5, 15, 25]), A = W * r / 100, ok = String(A);
    return t35q('t3l3-part-savings',
      'A boy spent <b>' + r + '%</b> of his <b>EGP ' + W + '</b> savings.<br><b>How much did he spend?</b>',
      ok,
      [{ t: 'EGP ' + (W - A), d: 'That is what he has left. He spent ' + r + '% of ' + W + ' = EGP ' + A + '.' },
       { t: 'EGP ' + (W + A), d: 'He cannot spend more than he had. Multiply: ' + (r / 100) + ' × ' + W + '.' },
       { t: 'EGP ' + r, d: 'The percent is not money. ' + r + '% of ' + W + ' = EGP ' + A + '.' }],
      ['A = ' + (r / 100) + ' × ' + W,
       'A = EGP ' + A,
       'Check: ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ' = ' + r + '%']);
  }
  function t33e(hard) {
    var W = pick([200, 400]), r = pick([15, 20, 30]), charge = W * r / 100, ok = 'EGP ' + charge;
    return t35q('t3l3-part-charge',
      'A meal costs <b>EGP ' + W + '</b> and the restaurant adds a <b>' + r + '% service charge</b>.<br><b>How much is the service charge?</b>',
      ok,
      [{ t: 'EGP ' + (W + charge), d: 'That is the whole bill. The charge alone is ' + r + '% of ' + W + ' = EGP ' + charge + '.' },
       { t: 'EGP ' + r, d: 'A percent is not money. ' + r + '% of ' + W + ' = EGP ' + charge + '.' },
       { t: 'EGP ' + (W - charge), d: 'A charge is added, so it is ' + r + '% of ' + W + ' = EGP ' + charge + '.' }],
      ['Charge = ' + (r / 100) + ' × ' + W,
       'Charge = EGP ' + charge,
       'The bill becomes ' + W + ' + ' + charge + ' = EGP ' + (W + charge)]);
  }
  function t33f(hard) {
    var W = pick([200, 400]), r = pick([110, 120, 130, 150]), price = W * r / 100, ok = 'EGP ' + price;
    return t35q('t3l3-part-above100',
      'A shop prices an item at <b>' + r + '% of what it paid</b>. The shop paid <b>EGP ' + W + '</b>.<br><b>What is the price on the label?</b>',
      ok,
      [{ t: 'EGP ' + (price - W), d: 'That is only the part above the cost. The price is ' + r + '% of ' + W + ' = EGP ' + price + '.' },
       { t: 'EGP ' + W, d: 'The price is ' + r + '% of the cost, so it is not the same as the cost.' },
       { t: 'EGP ' + (W - price), d: 'A percent above 100 makes a bigger number, not a smaller one: ' + (r / 100) + ' × ' + W + '.' }],
      ['A = r × W with r = ' + (r / 100),
       'A = ' + (r / 100) + ' × ' + W + ' = EGP ' + price,
       'A percent above 100 gives a part bigger than the whole']);
  }
  function t33g(hard) {
    var W = 8000, r = pick([0.5, 1.5, 2.5]), A = W * r / 100, ok = String(A);
    return t35q('t3l3-part-small',
      'A lab has <b>' + W + ' bacteria</b> and <b>' + r + '%</b> of them are resistant.<br><b>How many are resistant?</b>',
      ok,
      [{ t: String(W * r), d: 'Convert first: ' + r + '% = ' + (r / 100) + '. Then multiply by ' + W + ' = ' + A + '.' },
       { t: String(W), d: 'Only ' + r + '% are resistant, not all of them. ' + (r / 100) + ' × ' + W + ' = ' + A + '.' },
       { t: String(Math.round(W / (r / 100))), d: 'A percent of a number is smaller than the number here. ' + (r / 100) + ' × ' + W + ' = ' + A + '.' }],
      ['Write the percent as a decimal: ' + r + '% = ' + (r / 100),
       'A = ' + (r / 100) + ' × ' + W + ' = ' + A,
       A + ' bacteria are resistant']);
  }

  /* find the WHOLE */
  function t33h(hard) {
    var W = pick(hard ? [240, 300, 400] : [120, 160, 200]);
    var r = pick([10, 15, 20, 25, 40]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-class',
      '<b>' + A + ' students</b> in a class play chess, which is <b>' + r + '%</b> of the class.<br><b>How many students are in the class?</b>',
      ok,
      [{ t: String(Math.round(A * r / 100)), d: 'The whole is missing, so divide: W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(A + Math.round(A * r / 100)), d: 'W = A ÷ r: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(A), d: A + ' is only the part who play chess. The class is the whole: ' + A + ' ÷ ' + (r / 100) + '.' }],
      ['The whole is missing, so W = A ÷ r',
       'r = ' + r + '% = ' + (r / 100),
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A]);
  }
  function t33i(hard) {
    var W = pick([35, 40, 45, 60]), r = pick([20, 40, 60]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-games',
      'A team won <b>' + A + ' games</b>, which is <b>' + r + '%</b> of the games it played.<br><b>How many games did it play?</b>',
      ok,
      [{ t: String(Math.round(A / (r / 100)) + 5), d: 'Divide the part by the decimal percent: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(A), d: A + ' is the games won, not the games played.' },
       { t: String(Math.round(A * (r / 100))), d: 'The whole is bigger than the part, so divide: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' }],
      ['W = A ÷ r',
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A + ' games']);
  }
  function t33j(hard) {
    var W = pick([300, 400, 500]), r = pick([60, 70, 75]), A = W * r / 100, ok = 'EGP ' + W;
    return t35q('t3l3-whole-sale',
      'In a sale a jacket costs <b>EGP ' + A + '</b>, which is <b>' + r + '%</b> of the regular price.<br><b>What is the regular price?</b>',
      ok,
      [{ t: 'EGP ' + (A + Math.round(W * (100 - r) / 100)), d: 'Divide instead: ' + A + ' ÷ ' + (r / 100) + ' = EGP ' + W + '.' },
       { t: 'EGP ' + A, d: 'EGP ' + A + ' is the sale price. The regular price is the whole: ' + A + ' ÷ ' + (r / 100) + '.' },
       { t: 'EGP ' + Math.round(A * (r / 100)), d: 'W = A ÷ r: ' + A + ' ÷ ' + (r / 100) + ' = EGP ' + W + '.' }],
      ['W = A ÷ r',
       'W = ' + A + ' ÷ ' + (r / 100) + ' = EGP ' + W,
       'Check: ' + r + '% of ' + W + ' = EGP ' + A]);
  }
  function t33k(hard) {
    var W = pick([1200, 1500, 2000]), r = pick([60, 75, 80]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-stock',
      'A school used <b>' + A + ' sheets of paper</b>, which is <b>' + r + '%</b> of its stock.<br><b>How many sheets were in the stock?</b>',
      ok,
      [{ t: String(A), d: A + ' is what was used. The stock is the whole: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(Math.round(A * (r / 100))), d: 'W = A ÷ r: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(W - A), d: 'That is what is left. The stock was the whole: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' }],
      ['W = A ÷ r',
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A]);
  }
  function t33l(hard) {
    var W = 600, r = pick([2.5, 5]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-decimal-percent',
      '<b>' + A + '</b> is <b>' + r + '%</b> of what number?',
      ok,
      [{ t: String(A * (r / 100)), d: 'Divide the part by the decimal percent: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(A), d: A + ' is the part. The whole is ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(Math.round(A / (r / 100)) + 10), d: 'W = A ÷ r = ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' }],
      [r + '% = ' + (r / 100),
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A]);
  }
  function t33m(hard) {
    var W = pick([320, 400, 500]), r = pick([60, 75, 80]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-seats',
      '<b>' + A + ' people</b> came to the show, which is <b>' + r + '%</b> of the seats.<br><b>How many seats are there?</b>',
      ok,
      [{ t: String(A), d: A + ' is the people who came. The seats are the whole: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(W - A), d: 'That is the empty seats. The whole is ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(Math.round(A * (r / 100))), d: 'W = A ÷ r: ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' }],
      ['W = A ÷ r',
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A]);
  }
  function t33n(hard) {
    var W = pick([48, 64, 80]), r = pick([50, 75]), A = W * r / 100, ok = String(W);
    return t35q('t3l3-whole-marks',
      'A student scored <b>' + A + ' marks</b>, which is <b>' + r + '%</b> of the total.<br><b>What is the total number of marks?</b>',
      ok,
      [{ t: String(A), d: A + ' is the marks scored. The total is ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(Math.round(A / (r / 100)) + 4), d: 'W = A ÷ r = ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' },
       { t: String(W - A), d: 'That is the marks lost. The total is ' + A + ' ÷ ' + (r / 100) + ' = ' + W + '.' }],
      ['W = A ÷ r',
       'W = ' + A + ' ÷ ' + (r / 100) + ' = ' + W,
       'Check: ' + r + '% of ' + W + ' = ' + A]);
  }

  /* find the PERCENT */
  function t33o(hard) {
    var W = pick([80, 100, 120, 200]), r = pick([20, 25, 40, 50, 75]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-seats',
      '<b>' + A + ' of the ' + W + ' seats</b> in a hall are taken.<br><b>What percent of the seats are taken?</b>',
      ok,
      [{ t: Math.round(A / W * 100) + '% of the seats left', d: 'Divide the part by the whole: ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ' = ' + r + '%.' },
       { t: A + '%', d: A + ' is the number of seats, not a percent. ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: (r + 10) + '%', d: 'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ', so the percent is ' + r + '%.' }],
      ['The percent is missing, so r = A ÷ W',
       'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%']);
  }
  function t33p(hard) {
    var W = pick([180, 200, 400]), r = pick([15, 25, 35, 45]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-phones',
      'A shop sold <b>' + A + ' of its ' + W + ' phones</b>.<br><b>What percent of the phones did it sell?</b>',
      ok,
      [{ t: Math.round(W / A * 100) + '%', d: 'Divide the part by the whole, not the other way: ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: A + '%', d: A + ' is a number of phones. The percent is ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: (r + 10) + '%', d: 'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ', so the percent is ' + r + '%.' }],
      ['r = A ÷ W',
       'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%']);
  }
  function t33q_(hard) {
    var W = pick([200, 250, 400]), r = pick([20, 40, 60, 70]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-survey',
      'In a survey of <b>' + W + ' people</b>, <b>' + A + '</b> said yes.<br><b>What percent said yes?</b>',
      ok,
      [{ t: Math.round(W / A * 100) + '%', d: 'Part ÷ whole: ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: A + '%', d: A + ' is how many people, not a percent. ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: (r + 10) + '%', d: 'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ', so the percent is ' + r + '%.' }],
      ['r = A ÷ W',
       'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%']);
  }
  function t33r(hard) {
    var W = pick([160, 240, 400]), r = pick([10, 15, 20, 25]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-profit',
      'A shop made a profit of <b>EGP ' + A + '</b> on an item that cost it <b>EGP ' + W + '</b>.<br><b>What percent of the cost is the profit?</b>',
      ok,
      [{ t: Math.round(W / A * 100) + '%', d: 'Divide the profit by the cost: ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: 'EGP ' + A, d: 'EGP ' + A + ' is the profit in money. As a percent of the cost it is ' + r + '%.' },
       { t: (r + 5) + '%', d: 'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ', so the profit is ' + r + '% of the cost.' }],
      ['r = profit ÷ cost',
       'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%']);
  }
  function t33s(hard) {
    var W = pick([80, 100, 120, 200]), r = pick([110, 125, 150]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-above100',
      'Last year a club had <b>' + W + ' members</b>. This year it has <b>' + A + '</b>.<br><b>This year\'s members are what percent of last year\'s?</b>',
      ok,
      [{ t: Math.round((A - W) / W * 100) + '%', d: 'The question asks for this year as a percent of last year, not the increase: ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: r - 100 + '%', d: 'That is only the increase. This year is ' + A + ' ÷ ' + W + ' × 100 = ' + r + '% of last year.' },
       { t: Math.round(W / A * 100) + '%', d: 'Part ÷ whole = ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' }],
      ['r = A ÷ W = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%',
       'A percent above 100 means this year is bigger than last year']);
  }
  function t33t(hard) {
    var W = pick([200, 300, 400, 500]), r = pick([20, 30, 45]), A = W * r / 100, ok = r + '%';
    return t35q('t3l3-percent-attendance',
      '<b>' + A + ' of the ' + W + ' people</b> invited came to the party.<br><b>What percent of the invited people came?</b>',
      ok,
      [{ t: Math.round(W / A * 100) + '%', d: 'Part ÷ whole: ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: A + '%', d: A + ' is a number of people. The percent is ' + A + ' ÷ ' + W + ' × 100 = ' + r + '%.' },
       { t: (r + 10) + '%', d: 'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100) + ', so the percent is ' + r + '%.' }],
      ['r = A ÷ W',
       'r = ' + A + ' ÷ ' + W + ' = ' + (r / 100),
       '× 100 → ' + r + '%']);
  }

  var T33IDEAS = [t33a, t33b, t33c, t33d, t33e, t33f, t33g, t33h, t33i, t33j,
                  t33k, t33l, t33m, t33n, t33o, t33p, t33q_, t33r, t33s, t33t].map(t35safe);

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, T33IDEAS.slice(0, 10));
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, T33IDEAS.slice(10));

  /* ═══════════ 3-4 Solve Percent Change and Percent Error Problems ═══════════ */
  T3.lessons.push({
    id: 't3l4', code: '3-4', video: 'knzz5br1gjk', title: 'Solve Percent Change and Percent Error Problems',
    sub: 'New − old · Divide by the base · Accuracy',
    calc: true,
    hintA: '🧭 Percent change = change ÷ original × 100. The change is new − old.',
    hintB: '👣 Always divide by the ORIGINAL value, never by the new one.',
    hintC: '🗺️ Change ÷ original × 100. From 80 to 100 the change is 20, so 20 ÷ 80 = 25%.',
    guide: {
      key: 'Percent change compares the change with the ORIGINAL value: change ÷ original × 100. Percent error compares the error with the EXACT value: error ÷ exact × 100.',
      fig: fig({k:'table', a:{head:['change','original','% change'], rows:[['+12','60','+20%']], colw:120, hi:['0,2'], light:true}}),
      rules: [
        { h: 'PERCENT CHANGE', b: '% change = (change/original) × 100 — the change is new − old: 80 → 100 is 20/80 = 25% increase' },
        { h: 'INCREASE OR DECREASE', b: 'New > original → increase · New < original → decrease: 45 → 36 = 20% decrease' },
        { h: 'PERCENT ERROR', b: '% error = (|measured − exact|/exact) × 100 — always use the exact value as the base' },
        { h: 'BASE RULE', b: 'Always divide by the original (or exact) — never by the new value: 80 → 100 is +25%, not +20%' }
      ],
      steps: [
        'Find the change first by subtracting the old value from the new one.',
        'The sign tells you which way it moved: positive is an increase, negative is a decrease.',
        'Decide which number is the base.',
        'The base is the original value, the one you started from, never the new value.',
        'Divide the change by the base.',
        'That gives a decimal, which is the change as a fraction of where you started.',
        'Multiply by 100 to write it as a percent, and say increase or decrease in words.',
        'For percent error the moves are the same, but the change is the difference between the measured value and the exact value, and the base is always the exact value.',
        'Check by applying your percent to the base: the original times (1 plus the percent) must give the new value.',
      ],
      ex: [
        { t: 'A value changes from 80 to 100. Find the percent of change.', s: [
          'Find the change: 100 − 80 = 20, and it is positive, so this is an increase.',
          'The base is the original value, 80.',
          'Divide: 20 ÷ 80 = 0.25.',
          'Multiply by 100: 0.25 × 100 = 25, so the answer is a 25% increase.',
          'Check: 80 × 1.25 = 100, which is the new value.',
        ] },
        { t: 'A value changes from 45 to 36. Find the percent of change.', s: [
          'Find the change: 36 − 45 = −9, and the minus means a decrease.',
          'The base is the original value, 45.',
          'Divide the size of the change by the base: 9 ÷ 45 = 0.2.',
          'Multiply by 100: 0.2 × 100 = 20, so the answer is a 20% decrease.',
          'Check: 45 × 0.8 = 36, which is the new value.',
        ] },
        { t: 'A bag is labeled 250 g. A scale reads 260 g. Find the percent error.', s: [
          'Find the error: 260 − 250 = 10 g.',
          'The size is what matters, so use 10.',
          'The base is the exact value on the label, 250 g.',
          'Divide: 10 ÷ 250 = 0.04.',
          'Multiply by 100: 0.04 × 100 = 4, so the percent error is 4%.',
          'Check: 4% of 250 = 0.04 × 250 = 10, which is the error we found.',
        ] },
      ],
      try: ['Find the percent of change: 50 → 65.', 'Find the percent of change: 200 → 150.', 'Exact 80, measured 84 — find the percent error.'],
      tryAns: ['30% increase', '25% decrease', '5% error']
    },
    gen: {
      easy: function () { return T34IDEAS[ri(0, T34IDEAS.length - 1)](0); },
      medium: function () { return T34IDEAS[ri(0, T34IDEAS.length - 1)](1); }
    }
  });

  /* ═══════════ 3-4 exam-style question bank ═══════════ */
  /* ═══════════ 3-4 exam-style question bank: percent change and percent error ═══════════
     Every question is a real situation with real numbers: an increase, a decrease,
     a measurement error, or "did it go up or down, and by what percent". */
  function t34inc(say, oldv, p, unit) {
    var ch = oldv * p / 100, now = oldv + ch, ok = p + '% increase';
    return t35q('t34-inc-' + say, 'The <b>' + say.replace(/-/g, ' ') + '</b> went from <b>' + unit(oldv) + '</b> to <b>' + unit(now) + '</b>.<br><b>What is the percent increase?</b>', ok,
      [{ t: p + '% decrease', d: 'The value went UP, from ' + oldv + ' to ' + now + '.' },
       { t: Math.round(ch / now * 100) + '% increase', d: 'Divide by the ORIGINAL value: ' + ch + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
       { t: unit(ch), d: 'That is the increase itself. As a percent it is ' + ch + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' }],
      ['Increase = ' + now + ' − ' + oldv + ' = ' + ch,
       'Divide by the original: ' + ch + ' ÷ ' + oldv + ' = ' + (p / 100),
       '× 100 → ' + p + '% increase']);
  }
  function t34dec(say, oldv, p, unit) {
    var ch = oldv * p / 100, now = oldv - ch, ok = p + '% decrease';
    return t35q('t34-dec-' + say, 'The <b>' + say.replace(/-/g, ' ') + '</b> fell from <b>' + unit(oldv) + '</b> to <b>' + unit(now) + '</b>.<br><b>What is the percent decrease?</b>', ok,
      [{ t: p + '% increase', d: 'The value went DOWN, from ' + oldv + ' to ' + now + '.' },
       { t: Math.round(ch / now * 100) + '% decrease', d: 'Divide by the ORIGINAL value: ' + ch + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
       { t: unit(ch), d: 'That is the fall itself. As a percent it is ' + ch + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' }],
      ['Decrease = ' + oldv + ' − ' + now + ' = ' + ch,
       'Divide by the original: ' + ch + ' ÷ ' + oldv + ' = ' + (p / 100),
       '× 100 → ' + p + '% decrease']);
  }
  function t34err(say, exact, p, unit) {
    var err = exact * p / 100, meas = exact + err, ok = p + '% error';
    return t35q('t34-err-' + say, 'The exact ' + say.replace(/-/g, ' ') + ' is <b>' + unit(exact) + '</b>, but the measurement gives <b>' + unit(meas) + '</b>.<br><b>What is the percent error?</b>', ok,
      [{ t: Math.round(err / meas * 100) + '% error', d: 'Divide by the EXACT value: ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%.' },
       { t: unit(err), d: 'That is the size of the error. As a percent it is ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%.' },
       { t: (p + 5) + '% error', d: 'Error = ' + meas + ' − ' + exact + ' = ' + err + ', then ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%.' }],
      ['Error = ' + meas + ' − ' + exact + ' = ' + err,
       'Divide by the exact value: ' + err + ' ÷ ' + exact + ' = ' + (p / 100),
       '× 100 → ' + p + '% error']);
  }
  function t34num(n) { return String(n); }
  function t34egp(n) { return 'EGP ' + n; }

  var T34IDEAS = [
    function (hard) { return t34inc('school-population', pick(hard ? [2500, 4000, 5000] : [200, 400, 500]), pick([10, 20, 25, 50]), t34num); },
    function (hard) { return t34inc('number-of-visitors', pick(hard ? [800, 1200, 2000] : [200, 400, 500]), pick([15, 20, 40]), t34num); },
    function (hard) { return t34inc('monthly-salary', pick([1200, 1600, 2000]), pick([10, 25, 50]), t34egp); },
    function (hard) { return t34inc('test-score', pick([40, 60, 80]), pick([25, 50]), t34num); },
    function (hard) { return t34inc('shop-sales', pick([400, 800, 1000]), pick([15, 20, 30]), t34egp); },
    function (hard) { return t34dec('price-of-a-phone', pick([400, 600, 800]), pick([10, 20, 25]), t34egp); },
    function (hard) { return t34dec('weight', pick([80, 100, 120]), pick([10, 20, 25]), t34num); },
    function (hard) { return t34dec('number-of-members', pick([200, 300, 400]), pick([15, 25, 50]), t34num); },
    function (hard) { return t34dec('fuel-in-a-tank', pick([300, 400, 600]), pick([10, 20, 40]), t34num); },
    function (hard) { return t34dec('value-of-a-car', pick([2000, 4000, 8000]), pick([15, 20, 25]), t34egp); },
    function (hard) { return t34err('weight-of-a-bag', pick([200, 400, 500]), pick([2, 4, 5, 10]), function (n) { return n + ' g'; }); },
    function (hard) { return t34err('length-of-a-table', pick([300, 400, 500]), pick([2, 4, 5]), function (n) { return n + ' cm'; }); },
    function (hard) { return t34err('volume-of-a-bottle', pick([800, 1000, 2000]), pick([5, 10, 20]), function (n) { return n + ' ml'; }); },
    function (hard) { return t34err('number-of-people', pick([200, 400, 600]), pick([5, 10, 25]), t34num); },
    function (hard) { return t34err('cost-of-a-trip', pick([1200, 2000, 4000]), pick([5, 10, 25]), t34egp); },
    /* did it go up or down, and by what percent */
    function (hard) {
      var oldv = pick([60, 80, 100, 200]), p = pick([10, 20, 25, 50]);
      var up = Math.random() < 0.5, now = up ? oldv + oldv * p / 100 : oldv - oldv * p / 100;
      var ok = p + '% ' + (up ? 'increase' : 'decrease');
      return t35q('t34-direction',
        'A shop\'s weekly profit went from <b>EGP ' + oldv + '</b> to <b>EGP ' + now + '</b>.<br><b>Did it go up or down, and by what percent?</b>',
        ok,
        [{ t: p + '% ' + (up ? 'decrease' : 'increase'), d: 'It went ' + (up ? 'UP' : 'DOWN') + ': ' + oldv + ' → ' + now + '.' },
         { t: 'EGP ' + Math.abs(now - oldv), d: 'That is the change in pounds. As a percent it is ' + Math.abs(now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
         { t: (p + 10) + '% ' + (up ? 'increase' : 'decrease'), d: Math.abs(now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' }],
        ['Change = ' + Math.abs(now - oldv) + ' ÷ ' + oldv + ' = ' + (p / 100),
         '× 100 → ' + p + '%',
         'The value went ' + (up ? 'up, so it is an increase' : 'down, so it is a decrease')]);
    },
    /* which of two changes is bigger */
    function (hard) {
      var o1 = pick([200, 300, 400]), p1 = pick([10, 20, 25]);
      var o2 = pick([400, 500, 800]), p2 = p1 + pick([10, 15, 20]);
      if (p2 > 60) { p2 = p1 - 10; }
      var n1 = o1 + o1 * p1 / 100, n2 = o2 + o2 * p2 / 100;
      var ok = 'Item B — ' + p2 + '% against ' + p1 + '%';
      return t35q('t34-compare',
        'Two prices rose this week.<br><b>Item A:</b> EGP ' + o1 + ' → EGP ' + n1 + ' · <b>Item B:</b> EGP ' + o2 + ' → EGP ' + n2 + '<br><b>Which had the bigger percent increase?</b>',
        ok,
        [{ t: 'Item A — ' + p1 + '% against ' + p2 + '%', d: 'A: ' + (n1 - o1) + ' ÷ ' + o1 + ' × 100 = ' + p1 + '% · B: ' + (n2 - o2) + ' ÷ ' + o2 + ' × 100 = ' + p2 + '%.' },
         { t: 'Item A — it rose by more pounds', d: 'More pounds on a bigger price can be a smaller percent. Compare increase ÷ original.' },
         { t: 'Item B — it is the bigger price', d: 'A bigger price does not mean a bigger percent. B: ' + p2 + '%, A: ' + p1 + '%.' }],
        ['A: ' + (n1 - o1) + ' ÷ ' + o1 + ' × 100 = ' + p1 + '%',
         'B: ' + (n2 - o2) + ' ÷ ' + o2 + ' × 100 = ' + p2 + '%',
         'Item B has the bigger percent increase']);
    },
    /* a small percent change */
    function (hard) {
      var oldv = pick([500, 800, 1000]), p = pick([1, 2, 5]), now = oldv + oldv * p / 100, ok = p + '% increase';
      return t35q('t34-small-change',
        'A shop sold <b>' + oldv + ' items</b> last month and <b>' + now + '</b> this month.<br><b>What is the percent increase?</b>',
        ok,
        [{ t: (now - oldv) + '% increase', d: (now - oldv) + ' is the number of extra items. The percent is ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
         { t: Math.round((now - oldv) / now * 100) + '% increase', d: 'Divide by the ORIGINAL month: ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
         { t: (p + 10) + '% increase', d: 'Increase = ' + (now - oldv) + ', then ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' }],
        ['Increase = ' + now + ' − ' + oldv + ' = ' + (now - oldv),
         'Divide by the original: ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%',
         'A small percent change is still a percent change']);
    },
    /* a big percent change */
    function (hard) {
      var oldv = pick([20, 40, 50]), p = pick([100, 150, 200]), now = oldv + oldv * p / 100, ok = p + '% increase';
      return t35q('t34-big-change',
        'A village had <b>' + oldv + ' shops</b> five years ago and has <b>' + now + '</b> now.<br><b>What is the percent increase?</b>',
        ok,
        [{ t: Math.round((now - oldv) / now * 100) + '% increase', d: 'Divide by the original number: ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' },
         { t: (now - oldv) + '% increase', d: (now - oldv) + ' is how many more shops. As a percent of the original it is ' + p + '%.' },
         { t: (p + 50) + '% increase', d: 'Increase = ' + (now - oldv) + ', then ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%.' }],
        ['Increase = ' + now + ' − ' + oldv + ' = ' + (now - oldv),
         'Divide by the original: ' + (now - oldv) + ' ÷ ' + oldv + ' × 100 = ' + p + '%',
         'A percent can be more than 100 when the value more than doubles']);
    },
    /* percent error where the measurement comes out low */
    function (hard) {
      var exact = pick([100, 200, 400]), p = pick([5, 10, 20]), err = exact * p / 100, meas = exact - err, ok = p + '% error';
      return t35q('t34-err-low',
        'A box should hold exactly <b>' + exact + ' pens</b>, but the count gives <b>' + meas + '</b>.<br><b>What is the percent error?</b>',
        ok,
        [{ t: Math.round(err / meas * 100) + '% error', d: 'Divide by the EXACT value: ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%.' },
         { t: err + '% error', d: err + ' is the size of the error. As a percent of the exact value it is ' + p + '%.' },
         { t: (p + 5) + '% error', d: 'Error = ' + exact + ' − ' + meas + ' = ' + err + ', then ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%.' }],
        ['Error = ' + exact + ' − ' + meas + ' = ' + err,
         'Divide by the exact value: ' + err + ' ÷ ' + exact + ' × 100 = ' + p + '%',
         'Percent error is always about the size of the miss']);
    }
  ].map(t35safe);

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, T34IDEAS.slice(0, 10));
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, T34IDEAS.slice(10));

  /* ═══════════ 3-5 Solve Markup and Markdown Problems ═══════════ */
  T3.lessons.push({
    id: 't3l5', code: '3-5', video: 'DFX4jENF__Q', title: 'Solve Markup and Markdown Problems',
    sub: 'Cost → selling price · Regular → sale price · Profit',
    calc: true,
    hintA: '🧭 A markup percent acts on the cost. A discount percent acts on the regular price. Always ask: percent of what?',
    hintB: '👣 One multiply does it: increase → × (1 + r), decrease → × (1 − r). Selling = cost + markup. Sale = regular − discount.',
    hintC: '🗺️ Markup adds to the cost, discount comes off the regular price. +25% → × 1.25, −20% → × 0.8.',
    guide: {
      key: 'A markup adds to the cost to get the selling price. A markdown (discount) takes an amount off the regular price. Each percent acts on its own starting amount.',
      fig: fig({k:'tape', a:{parts:[{label:'cost', value:'40', w:4},{label:'markup 25%', value:'10', w:1}], totalLabel:'selling price = 50', caption:'the markup percent acts on the cost', light:true}}),
      rules: [
        { h: 'MARKUP', b: 'selling price = cost + markup · markup = markup% × cost: cost 200, markup 40% → 200 × 1.4 = 280' },
        { h: 'MARKDOWN (DISCOUNT)', b: 'sale price = regular − discount · discount = discount% × regular: 350 with 20% off → 350 × 0.8 = 280' },
        { h: 'ONE-MULTIPLY SHORTCUT', b: 'Increase → × (1 + r): +25% → × 1.25 · Decrease → × (1 − r): −30% → × 0.7' },
        { h: 'PROFIT', b: 'profit = selling price − cost: sell 208 − cost 160 = profit 48' }
      ],
      steps: [
        'Ask first: percent of what? For a markup the base is the cost the shop paid; for a discount the base is the regular price.',
        'Find the amount of the change by multiplying the percent, as a decimal, by that base.',
        'Add the change to the base for a markup, or subtract it for a discount.',
        'That gives the price the customer pays.',
        'Use the one-step shortcut when you are confident: a 25% markup is multiply by 1.25, and a 30% discount is multiply by 0.70.',
        'If the question gives the two prices and asks for the percent, subtract to find the change, then divide by the base and multiply by 100.',
        'Check the size of the answer: a markup must be bigger than the cost, and a discount must be smaller than the regular price.',
      ],
      ex: [
        { t: 'A shop buys a vase for EGP 200 and marks it up 40%. Find the selling price.', s: [
          'The percent acts on the cost, so the base is EGP 200.',
          'Find the markup: 0.40 × 200 = EGP 80.',
          'Add it to the cost: 200 + 80 = EGP 280.',
          'Answer: the selling price is EGP 280.',
          'Check with the shortcut: 200 × 1.4 = 280, the same answer.',
        ] },
        { t: 'A jacket\'s regular price is EGP 350 with a 20% discount. Find the sale price.', s: [
          'The percent acts on the regular price, so the base is EGP 350.',
          'Find the discount: 0.20 × 350 = EGP 70.',
          'Subtract it from the regular price: 350 − 70 = EGP 280.',
          'Answer: the sale price is EGP 280.',
          'Check with the shortcut: 350 × 0.8 = 280, the same answer.',
        ] },
        { t: 'A shirt costs EGP 160 and sells for EGP 208. Find the markup percent.', s: [
          'Find the change first: 208 − 160 = EGP 48.',
          'The base is the cost, EGP 160, because a markup is measured on the cost.',
          'Divide: 48 ÷ 160 = 0.3.',
          'Multiply by 100: 0.3 × 100 = 30, so the markup is 30%.',
          'Check: 160 × 1.3 = 208, which is the selling price.',
        ] },
      ],
      try: ['Cost EGP 300, markup 25% — find the selling price.', 'Regular EGP 480, discount 25% — find the sale price.', 'Cost EGP 250, selling EGP 300 — find the markup percent.'],
      tryAns: ['EGP 375', 'EGP 360', '20%']
    },
    gen: {
      easy: function () { return T35IDEAS[ri(0, T35IDEAS.length - 1)](0); },
      medium: function () { return T35IDEAS[ri(0, T35IDEAS.length - 1)](1); }
    }
  });

  /* ═══════════ 3-5 exam-style question bank ═══════════ */
  /* ═══════════ 3-5 rewrite: real exam-style markup and markdown problems ═══════════
     Every idea below is a full exam-style question of one of these shapes:
       · cost + markup%      → selling price
       · selling + markup%   → cost            (reverse)
       · two prices          → the percent, and whether it is a markup or a discount
       · regular + discount% → sale price
       · sale + discount%    → regular price   (reverse)
       · a real situation    → percent increase or percent decrease
     Numbers are whole pounds, four choices, one correct, no two equal choices. */
  function t35nudge(ok) {
    return String(ok).replace(/[0-9]+/, function (n) { return String(parseInt(n, 10) + ri(10, 40)); });
  }
  function t35q(idea, q, ok, w, steps, figo) {
    var ws = fill3(ok, w, function () { return { t: t35nudge(ok), d: 'The answer is ' + ok + '. Read the steps again.' }; });
    /* every choice prints as a whole number: no decimals in a distractor */
    ws = ws.map(function (x) {
      return { t: String(x.t).replace(/(\d+)\.(\d+)/g, function (m, a, b) { return String(Math.round(Number(m))); }), d: x.d };
    });
    return {
      idea: idea, q: q, ok: ok,
      wrong: ws,
      steps: steps, fig: figo || ''
    };
  }
  var T35C = [80, 120, 160, 200, 240, 300, 360, 400, 480, 600];
  var T35M = [10, 15, 20, 25, 30, 40, 50];

  /* 1 · cost + markup% → selling price */
  function t35a(hard) {
    var C = pick(hard ? [240, 300, 360, 400, 480, 600] : T35C);
    var m = pick(hard ? [15, 25, 35, 45] : T35M);
    var mk = C * m / 100, SP = C + mk, ok = 'EGP ' + SP;
    return t35q('t3l5-markup-price',
      'A shop buys a <b>coffee machine for EGP ' + C + '</b> and adds a <b>' + m + '% markup</b>.<br><b>What is the selling price?</b>',
      ok,
      [{ t: 'EGP ' + mk, d: 'That is the markup amount only. Add it to the cost: ' + C + ' + ' + mk + ' = ' + SP + '.' },
       { t: 'EGP ' + (C - mk), d: 'A markup raises the price, so add the markup: ' + C + ' + ' + mk + ' = ' + SP + '.' },
       { t: 'EGP ' + (C + m), d: 'The markup is ' + m + '% of ' + C + ' = EGP ' + mk + ', not EGP ' + m + '.' }],
      ['Markup = ' + m + '% of ' + C + ' = ' + (m / 100) + ' × ' + C + ' = EGP ' + mk,
       'Selling price = cost + markup = ' + C + ' + ' + mk + ' = EGP ' + SP,
       'Selling price = EGP ' + SP + ' (shortcut: ' + C + ' × ' + (1 + m / 100) + ')'],
      fig({ k: 'tape', a: { parts: [{ label: 'cost', value: String(C), w: 4 }, { label: 'markup ' + m + '%', value: String(mk), w: 1 }], totalLabel: 'selling price = ' + SP, caption: 'the markup acts on the cost', light: true } }));
  }

  /* 2 · selling price + markup% → cost (reverse) */
  function t35b(hard) {
    var C = pick(hard ? [240, 320, 400, 480] : [80, 160, 200, 300]);
    var m = pick([25, 20, 50, 10]);
    var SP = C + C * m / 100, ok = 'EGP ' + C;
    return t35q('t3l5-markup-cost',
      'A shop sells a <b>desk for EGP ' + SP + '</b> after adding a <b>' + m + '% markup</b> to what it paid.<br><b>What did the shop pay for the desk?</b>',
      ok,
      [{ t: 'EGP ' + (SP - C * m / 100), d: 'The markup was ' + m + '% of the COST, not of the selling price. Divide: ' + SP + ' ÷ ' + (1 + m / 100) + ' = ' + C + '.' },
       { t: 'EGP ' + (SP - C * m / 100), d: 'Subtracting the markup percent of the cost is not enough — undo the markup: ' + SP + ' ÷ ' + (1 + m / 100) + ' = ' + C + '.' },
       { t: 'EGP ' + SP, d: 'EGP ' + SP + ' is the selling price. The cost is the smaller number the markup was added to.' }],
      ['The selling price is cost + ' + m + '% of cost = cost × ' + (1 + m / 100),
       'So cost = ' + SP + ' ÷ ' + (1 + m / 100) + ' = EGP ' + C,
       'Check: ' + C + ' + ' + m + '% of ' + C + ' = ' + C + ' + ' + (C * m / 100) + ' = EGP ' + SP]);
  }

  /* 3 · cost + selling price → markup percent */
  function t35c(hard) {
    var C = pick(hard ? [240, 300, 400, 480] : [80, 120, 200, 300]);
    var m = pick([10, 20, 25, 50]);
    var mk = C * m / 100, SP = C + mk, ok = m + '% markup';
    return t35q('t3l5-markup-percent',
      'A shop pays <b>EGP ' + C + '</b> for a lamp and sells it for <b>EGP ' + SP + '</b>.<br><b>What is the markup percent?</b>',
      ok,
      [{ t: Math.round(mk / SP * 100) + '% markup', d: 'The markup percent is measured on the COST: ' + mk + ' ÷ ' + C + ' × 100 = ' + m + '%.' },
       { t: 'EGP ' + mk, d: 'EGP ' + mk + ' is the markup in pounds. The question asks for the percent: ' + mk + ' ÷ ' + C + ' × 100.' },
       { t: (m + 10) + '% markup', d: 'Markup = ' + SP + ' − ' + C + ' = EGP ' + mk + ', then ' + mk + ' ÷ ' + C + ' × 100 = ' + m + '%.' }],
      ['Markup = ' + SP + ' − ' + C + ' = EGP ' + mk,
       'Divide by the cost: ' + mk + ' ÷ ' + C + ' = ' + (m / 100),
       '× 100 → ' + m + '% markup']);
  }

  /* 4 · regular + sale price → discount percent */
  function t35d(hard) {
    var R = pick(hard ? [240, 360, 400, 480, 600] : [80, 120, 200, 300]);
    var d = pick([10, 20, 25, 50]);
    var cut = R * d / 100, S = R - cut, ok = d + '% discount';
    return t35q('t3l5-discount-percent',
      'A <b>jacket with a regular price of EGP ' + R + '</b> is on sale for <b>EGP ' + S + '</b>.<br><b>What is the discount percent?</b>',
      ok,
      [{ t: Math.round(cut / S * 100) + '% discount', d: 'The discount is measured on the REGULAR price: ' + cut + ' ÷ ' + R + ' × 100 = ' + d + '%.' },
       { t: 'EGP ' + cut, d: 'EGP ' + cut + ' is the money taken off. The percent is ' + cut + ' ÷ ' + R + ' × 100 = ' + d + '%.' },
       { t: (d + 10) + '% discount', d: 'Discount = ' + R + ' − ' + S + ' = EGP ' + cut + ', then ' + cut + ' ÷ ' + R + ' × 100 = ' + d + '%.' }],
      ['Discount = ' + R + ' − ' + S + ' = EGP ' + cut,
       'Divide by the regular price: ' + cut + ' ÷ ' + R + ' = ' + (d / 100),
       '× 100 → ' + d + '% discount']);
  }

  /* 5 · two prices → percent, and say whether it is a markup or a discount */
  function t35e(hard) {
    var base = pick(hard ? [240, 300, 400, 480] : [80, 120, 200, 300]);
    var p = pick([10, 20, 25, 50]);
    var up = Math.random() < 0.5;
    var now = up ? base + base * p / 100 : base - base * p / 100;
    var ch = Math.abs(now - base);
    var ok = p + '% ' + (up ? 'markup' : 'discount');
    var other = p + '% ' + (up ? 'discount' : 'markup');
    return t35q('t3l5-markup-or-discount',
      'A shop\'s price for a <b>bag</b> changed from <b>EGP ' + base + '</b> to <b>EGP ' + now + '</b>.<br><b>What is the percent change, and is it a markup or a discount?</b>',
      ok,
      [{ t: other, d: 'The price went ' + (up ? 'UP' : 'DOWN') + ', from ' + base + ' to ' + now + ', so it is a ' + (up ? 'markup' : 'discount') + '.' },
       { t: 'EGP ' + ch, d: 'EGP ' + ch + ' is the change in pounds. The percent is ' + ch + ' ÷ ' + base + ' × 100 = ' + p + '%.' },
       { t: (p + 10) + '% ' + (up ? 'markup' : 'discount'), d: 'Change = ' + ch + ', then ' + ch + ' ÷ ' + base + ' × 100 = ' + p + '%.' }],
      ['Change = ' + Math.max(base, now) + ' − ' + Math.min(base, now) + ' = EGP ' + ch,
       'Divide by the original price: ' + ch + ' ÷ ' + base + ' = ' + (p / 100),
       '× 100 → ' + p + '%, and the price went ' + (up ? 'up, so it is a markup' : 'down, so it is a discount')]);
  }

  /* 6 · regular + discount% → sale price */
  function t35f(hard) {
    var R = pick(hard ? [240, 320, 400, 480, 600] : [80, 120, 200, 300]);
    var d = pick(T35M), cut = R * d / 100, S = R - cut, ok = 'EGP ' + S;
    return t35q('t3l5-discount-price',
      'A <b>pair of shoes</b> has a regular price of <b>EGP ' + R + '</b> and is on sale at <b>' + d + '% off</b>.<br><b>What is the sale price?</b>',
      ok,
      [{ t: 'EGP ' + cut, d: 'That is the discount amount. Subtract it: ' + R + ' − ' + cut + ' = EGP ' + S + '.' },
       { t: 'EGP ' + (R + cut), d: 'A discount lowers the price: ' + R + ' − ' + cut + ' = EGP ' + S + '.' },
       { t: 'EGP ' + (R - d), d: 'The discount is ' + d + '% of ' + R + ' = EGP ' + cut + ', not EGP ' + d + '.' }],
      ['Discount = ' + d + '% of ' + R + ' = ' + (d / 100) + ' × ' + R + ' = EGP ' + cut,
       'Sale price = regular − discount = ' + R + ' − ' + cut + ' = EGP ' + S,
       'Sale price = EGP ' + S + ' (shortcut: ' + R + ' × ' + (1 - d / 100) + ')'],
      fig({ k: 'pctBar', a: { noPct: true, segs: [{ pct: 100 - d, label: 'sale price', value: '?' }, { pct: d, label: 'discount' }] } }));
  }

  /* 7 · sale price + discount% → regular price (reverse) */
  function t35g(hard) {
    var R = pick(hard ? [240, 320, 400, 480] : [80, 160, 200, 300]);
    var d = pick([20, 25, 50, 10]), S = R - R * d / 100, ok = 'EGP ' + R;
    return t35q('t3l5-discount-regular',
      'In a <b>' + d + '% off sale</b> a <b>table</b> costs <b>EGP ' + S + '</b>.<br><b>What was its regular price?</b>',
      ok,
      [{ t: 'EGP ' + (S + Math.round(R * d / 100)), d: 'The discount was ' + d + '% of the REGULAR price, not of the sale price. Divide: ' + S + ' ÷ ' + (1 - d / 100) + ' = ' + R + '.' },
       { t: 'EGP ' + (S + R * d / 100), d: 'Work backwards with division: ' + S + ' ÷ ' + (1 - d / 100) + ' = EGP ' + R + '.' },
       { t: 'EGP ' + S, d: 'EGP ' + S + ' is the sale price. The regular price is bigger than the sale price.' }],
      ['The sale price is the regular price minus ' + d + '% of it: regular × ' + (1 - d / 100) + ' = ' + S,
       'So regular = ' + S + ' ÷ ' + (1 - d / 100) + ' = EGP ' + R,
       'Check: ' + R + ' − ' + d + '% of ' + R + ' = ' + R + ' − ' + (R * d / 100) + ' = EGP ' + S]);
  }

  /* 8 · markup amount + markup% → cost */
  function t35h(hard) {
    var C = pick(hard ? [240, 320, 400] : [80, 160, 200, 300]);
    var m = pick([20, 25, 50, 10]), mk = C * m / 100, ok = 'EGP ' + C;
    return t35q('t3l5-markup-amount-cost',
      'A shop adds a <b>' + m + '% markup</b> to a <b>bicycle</b>, and the markup comes to <b>EGP ' + mk + '</b>.<br><b>What did the bicycle cost the shop?</b>',
      ok,
      [{ t: 'EGP ' + (mk + mk * m / 100), d: 'The markup is ' + m + '% of the cost, so cost = ' + mk + ' ÷ ' + (m / 100) + ' = ' + C + '.' },
       { t: 'EGP ' + (mk * m), d: 'Multiply out wrongly there. ' + m + '% of the cost is ' + mk + ', so the cost is ' + mk + ' ÷ ' + (m / 100) + ' = ' + C + '.' },
       { t: 'EGP ' + mk, d: 'EGP ' + mk + ' is only the markup. The cost is the amount the markup was taken from.' }],
      ['Markup = ' + m + '% of the cost = EGP ' + mk,
       'Cost = ' + mk + ' ÷ ' + (m / 100) + ' = EGP ' + C,
       'Check: ' + m + '% of ' + C + ' = EGP ' + mk]);
  }

  /* 9 · money saved + discount% → regular price */
  function t35i(hard) {
    var R = pick(hard ? [240, 320, 400, 480] : [80, 160, 200, 300]);
    var d = pick([20, 25, 50, 10]), save = R * d / 100, ok = 'EGP ' + R;
    return t35q('t3l5-savings-regular',
      'A customer saves <b>EGP ' + save + '</b> on a <b>phone</b> in a <b>' + d + '% off sale</b>.<br><b>What was the regular price?</b>',
      ok,
      [{ t: 'EGP ' + (save + Math.round(R * d / 100)), d: 'The saving is ' + d + '% of the regular price: ' + save + ' ÷ ' + (d / 100) + ' = ' + R + '.' },
       { t: 'EGP ' + Math.round(save * 1.5), d: 'The saving is only ' + d + '% of the regular price, so the regular price is ' + save + ' ÷ ' + (d / 100) + ' = ' + R + '.' },
       { t: 'EGP ' + save, d: 'EGP ' + save + ' is what the customer saved, not the regular price.' }],
      ['Saving = ' + d + '% of the regular price = EGP ' + save,
       'Regular price = ' + save + ' ÷ ' + (d / 100) + ' = EGP ' + R,
       'Check: ' + d + '% of ' + R + ' = EGP ' + save]);
  }

  /* 10 · old and new value → percent increase */
  function t35j(hard) {
    var old = pick(hard ? [240, 300, 400, 480] : [80, 120, 200, 300]);
    var p = pick([10, 20, 25, 50]), now = old + old * p / 100, ok = p + '% increase';
    return t35q('t3l5-increase-percent',
      'The number of students in a club went from <b>' + old + '</b> to <b>' + now + '</b>.<br><b>What is the percent increase?</b>',
      ok,
      [{ t: Math.round((now - old) / now * 100) + '% increase', d: 'Percent change is measured on the ORIGINAL number: ' + (now - old) + ' ÷ ' + old + ' × 100 = ' + p + '%.' },
       { t: (now - old) + '% increase', d: '' + (now - old) + ' is the increase in students, not a percent.' },
       { t: (p + 10) + '% increase', d: 'Increase = ' + now + ' − ' + old + ' = ' + (now - old) + ', then ' + (now - old) + ' ÷ ' + old + ' × 100 = ' + p + '%.' }],
      ['Increase = ' + now + ' − ' + old + ' = ' + (now - old),
       'Divide by the original: ' + (now - old) + ' ÷ ' + old + ' = ' + (p / 100),
       '× 100 → ' + p + '% increase']);
  }

  /* 11 · old and new value → percent decrease */
  function t35k(hard) {
    var old = pick(hard ? [240, 300, 400, 480] : [80, 120, 200, 300]);
    var p = pick([10, 20, 25, 50]), now = old - old * p / 100, ok = p + '% decrease';
    return t35q('t3l5-decrease-percent',
      'The price of a <b>laptop</b> fell from <b>EGP ' + old + '</b> to <b>EGP ' + now + '</b>.<br><b>What is the percent decrease?</b>',
      ok,
      [{ t: Math.round((old - now) / now * 100) + '% decrease', d: 'Percent change is measured on the ORIGINAL price: ' + (old - now) + ' ÷ ' + old + ' × 100 = ' + p + '%.' },
       { t: 'EGP ' + (old - now), d: 'EGP ' + (old - now) + ' is the fall in pounds. The percent is ' + (old - now) + ' ÷ ' + old + ' × 100.' },
       { t: (p + 10) + '% decrease', d: 'Fall = ' + old + ' − ' + now + ' = ' + (old - now) + ', then ' + (old - now) + ' ÷ ' + old + ' × 100 = ' + p + '%.' }],
      ['Decrease = ' + old + ' − ' + now + ' = ' + (old - now),
       'Divide by the original: ' + (old - now) + ' ÷ ' + old + ' = ' + (p / 100),
       '× 100 → ' + p + '% decrease']);
  }

  /* 12 · percent increase applied in a real situation */
  function t35l(hard) {
    var old = pick(hard ? [240, 320, 400, 480] : [80, 120, 200, 300]);
    var p = pick(T35M), add = old * p / 100, now = old + add, ok = 'EGP ' + now;
    return t35q('t3l5-increase-apply',
      'A <b>monthly bus pass</b> costs <b>EGP ' + old + '</b>. The company raises the price by <b>' + p + '%</b>.<br><b>What is the new price?</b>',
      ok,
      [{ t: 'EGP ' + add, d: 'That is only the increase. Add it: ' + old + ' + ' + add + ' = EGP ' + now + '.' },
       { t: 'EGP ' + (old - add), d: 'The price went UP by ' + p + '%, so add: ' + old + ' + ' + add + ' = EGP ' + now + '.' },
       { t: 'EGP ' + (old + p), d: 'The increase is ' + p + '% of ' + old + ' = EGP ' + add + ', not EGP ' + p + '.' }],
      ['Increase = ' + p + '% of ' + old + ' = EGP ' + add,
       'New price = ' + old + ' + ' + add + ' = EGP ' + now,
       'Shortcut: ' + old + ' × ' + (1 + p / 100) + ' = ' + now]);
  }

  /* 13 · percent decrease applied in a real situation */
  function t35m(hard) {
    var old = pick(hard ? [240, 320, 400, 480] : [80, 120, 200, 300]);
    var p = pick(T35M), cut = old * p / 100, now = old - cut, ok = 'EGP ' + now;
    return t35q('t3l5-decrease-apply',
      'A <b>television</b> that cost <b>EGP ' + old + '</b> is reduced by <b>' + p + '%</b> in a clearance sale.<br><b>What is the new price?</b>',
      ok,
      [{ t: 'EGP ' + cut, d: 'That is only the reduction. Subtract it: ' + old + ' − ' + cut + ' = EGP ' + now + '.' },
       { t: 'EGP ' + (old + cut), d: 'A reduction lowers the price: ' + old + ' − ' + cut + ' = EGP ' + now + '.' },
       { t: 'EGP ' + (old - p), d: 'The reduction is ' + p + '% of ' + old + ' = EGP ' + cut + ', not EGP ' + p + '.' }],
      ['Reduction = ' + p + '% of ' + old + ' = EGP ' + cut,
       'New price = ' + old + ' − ' + cut + ' = EGP ' + now,
       'Shortcut: ' + old + ' × ' + (1 - p / 100) + ' = ' + now]);
  }

  /* 14 · compare two percent changes */
  function t35n(hard) {
    var a0 = pick([200, 240, 300, 400]), p1 = pick([10, 20, 25, 50]);
    var b0 = pick([160, 200, 320, 480]), p2 = p1 + pick([10, 15, 20]);
    if (p2 > 60) p2 = p1 - 10;
    var a1 = a0 + a0 * p1 / 100, b1 = b0 + b0 * p2 / 100;
    var ok = 'Item B — ' + p2 + '% against ' + p1 + '%';
    return t35q('t3l5-compare-change',
      'Two items went up in price this week.<br><b>Item A:</b> EGP ' + a0 + ' → EGP ' + a1 + ' · <b>Item B:</b> EGP ' + b0 + ' → EGP ' + b1 + '<br><b>Which item had the greater percent increase?</b>',
      ok,
      [{ t: 'Item A — ' + p1 + '% against ' + p2 + '%', d: 'A: ' + (a1 - a0) + ' ÷ ' + a0 + ' = ' + p1 + '% · B: ' + (b1 - b0) + ' ÷ ' + b0 + ' = ' + p2 + '%.' },
       { t: 'They are the same', d: p1 + '% is not ' + p2 + '%. Divide each increase by its own original price.' },
       { t: 'Item A — it went up by more pounds', d: 'More pounds on a bigger price can be a smaller percent. Compare increase ÷ original.' }],
      ['A: increase ' + (a1 - a0) + ' ÷ ' + a0 + ' × 100 = ' + p1 + '%',
       'B: increase ' + (b1 - b0) + ' ÷ ' + b0 + ' × 100 = ' + p2 + '%',
       'Item B has the greater percent increase']);
  }

  /* 15 · markup then discount on the new price */
  function t35o(hard) {
    var C = pick([200, 240, 300, 400]);
    var m = pick([20, 25, 50]), d = pick([10, 20, 25]);
    var SP = C + C * m / 100, F = SP - SP * d / 100, ok = 'EGP ' + F;
    return t35q('t3l5-markup-then-discount',
      'A shop buys a <b>watch for EGP ' + C + '</b> and marks it up <b>' + m + '%</b>. It then offers a <b>' + d + '% discount</b> on that marked price.<br><b>What does the customer pay?</b>',
      ok,
      [{ t: 'EGP ' + (C + C * (m - d) / 100), d: 'The percents act on different amounts: ' + C + ' × ' + (1 + m / 100) + ' × ' + (1 - d / 100) + ' = ' + F + '.' },
       { t: 'EGP ' + SP, d: 'That is the marked price. Apply the ' + d + '% discount to it: ' + SP + ' × ' + (1 - d / 100) + ' = ' + F + '.' },
       { t: 'EGP ' + C, d: 'The percents do not cancel. Work in order: ' + C + ' → ' + SP + ' → ' + F + '.' }],
      ['After the markup: ' + C + ' × ' + (1 + m / 100) + ' = EGP ' + SP,
       'After the discount: ' + SP + ' × ' + (1 - d / 100) + ' = EGP ' + F,
       'The customer pays EGP ' + F]);
  }

  /* 16 · two successive discounts — is the total the sum? */
  function t35p(hard) {
    var P = pick([200, 240, 300, 400]);
    var d1 = pick([10, 20]), d2 = pick([10, 20]);
    var a1 = P - P * d1 / 100, a2 = a1 - a1 * d2 / 100;
    var tot = Math.round((1 - a2 / P) * 100);
    var ok = 'No — ' + tot + '%';
    return t35q('t3l5-two-discounts',
      'A <b>bag</b> priced at <b>EGP ' + P + '</b> is reduced by <b>' + d1 + '%</b>, then the new price is reduced by <b>' + d2 + '%</b>.<br><b>Is the total discount ' + (d1 + d2) + '%?</b>',
      ok,
      [{ t: 'Yes — ' + (d1 + d2) + '%', d: 'The second ' + d2 + '% comes off the LOWER price: ' + a1 + ' × ' + (1 - d2 / 100) + ' = ' + a2 + '.' },
       { t: 'No — ' + (d1 + d2 + 5) + '%', d: 'Work it out: ' + P + ' → ' + a1 + ' → ' + a2 + ', so ' + tot + '% came off in total.' },
       { t: 'Yes — ' + (d1 + d2) + '% is right', d: 'Percents of different amounts do not add. The final price is ' + a2 + '.' }],
      ['First reduction: ' + P + ' − ' + d1 + '% = EGP ' + a1,
       'Second reduction: ' + a1 + ' − ' + d2 + '% = EGP ' + a2,
       'Total discount = (' + P + ' − ' + a2 + ') ÷ ' + P + ' × 100 = ' + tot + '%']);
  }

  /* 17 · quantity at a discount */
  function t35r(hard) {
    var R = pick([80, 120, 160, 200]), d = pick([10, 20, 25, 50]), n = pick([4, 5, 6, 10]);
    var S = R - R * d / 100, total = S * n, ok = 'EGP ' + total;
    return t35q('t3l5-quantity-discount',
      'A <b>school</b> buys <b>' + n + ' dictionaries</b> at <b>EGP ' + R + '</b> each with <b>' + d + '% off</b> the whole order.<br><b>What does the school pay?</b>',
      ok,
      [{ t: 'EGP ' + (R * n), d: 'That is the full price before the discount. Apply ' + d + '% off: ' + (R * n) + ' × ' + (1 - d / 100) + ' = ' + total + '.' },
       { t: 'EGP ' + (R - R * d / 100), d: 'That is the price of ONE book. Multiply by ' + n + ': ' + S + ' × ' + n + ' = ' + total + '.' },
       { t: 'EGP ' + (R * n - d), d: 'The discount is ' + d + '% of the order, not EGP ' + d + ': ' + (R * n) + ' × ' + (1 - d / 100) + ' = ' + total + '.' }],
      ['Sale price of one: ' + R + ' × ' + (1 - d / 100) + ' = EGP ' + S,
       'Total for ' + n + ': ' + S + ' × ' + n + ' = EGP ' + total,
       'Or: ' + (R * n) + ' × ' + (1 - d / 100) + ' = EGP ' + total]);
  }

  /* 18 · two shops, markup on different costs */
  function t35s(hard) {
    var cA = pick([160, 200, 240]), mA = pick([25, 30, 40]);
    var cB = pick([120, 180, 300]), mB = pick([20, 25, 50]);
    var sA = cA + cA * mA / 100, sB = cB + cB * mB / 100;
    if (sA === sB) { cB = 200; mB = 20; sB = cB + cB * mB / 100; }
    var lower = sA < sB ? 'Shop A' : 'Shop B';
    var diff = Math.abs(sA - sB);
    var ok = lower + ' — EGP ' + diff + ' lower';
    return t35q('t3l5-two-shops',
      'Two shops sell the <b>same fan</b>. <b>Shop A</b> pays EGP ' + cA + ' and marks it up ' + mA + '%. <b>Shop B</b> pays EGP ' + cB + ' and marks it up ' + mB + '%.<br><b>Whose selling price is lower, and by how much?</b>',
      ok,
      [{ t: (sA < sB ? 'Shop B' : 'Shop A') + ' — EGP ' + diff + ' lower', d: 'Shop A sells at ' + sA + ' and Shop B at ' + sB + '.' },
       { t: lower + ' — EGP ' + Math.round(diff / 2) + ' lower', d: 'The prices are EGP ' + sA + ' and EGP ' + sB + ', so the difference is EGP ' + diff + '.' },
       { t: lower + ' — it has the smaller markup percent', d: 'A smaller percent on a bigger cost can still be more money. Compare the two selling prices: ' + sA + ' and ' + sB + '.' }],
      ['Shop A: ' + cA + ' × ' + (1 + mA / 100) + ' = EGP ' + sA,
       'Shop B: ' + cB + ' × ' + (1 + mB / 100) + ' = EGP ' + sB,
       lower + ' is lower by EGP ' + diff]);
  }

  /* 19 · better deal: percent off vs a flat amount off */
  function t35t(hard) {
    var R = pick([200, 240, 300, 400]);
    var d = pick([10, 20, 25]), flat = pick([20, 30, 50, 60]);
    var withPct = R - R * d / 100, withFlat = R - flat;
    if (withPct === withFlat) { flat = flat + 10; withFlat = R - flat; }
    var best = withPct < withFlat ? 'Shop A' : 'Shop B';
    var diff = Math.abs(withPct - withFlat);
    var ok = best + ' — EGP ' + diff + ' cheaper';
    return t35q('t3l5-better-deal',
      'A <b>backpack</b> has a regular price of <b>EGP ' + R + '</b>. Shop A takes <b>' + d + '% off</b>; Shop B takes <b>EGP ' + flat + ' off</b>.<br><b>Which is the better deal, and by how much?</b>',
      ok,
      [{ t: (withPct < withFlat ? 'Shop B' : 'Shop A') + ' — EGP ' + diff + ' cheaper', d: 'Shop A: ' + R + ' − ' + (R * d / 100) + ' = ' + withPct + '. Shop B: ' + R + ' − ' + flat + ' = ' + withFlat + '.' },
       { t: best + ' — EGP ' + Math.round(diff / 2) + ' cheaper', d: 'The two prices are EGP ' + withPct + ' and EGP ' + withFlat + ', so the gap is EGP ' + diff + '.' },
       { t: 'Shop A — EGP 0 cheaper', d: 'One gives EGP ' + (R * d / 100) + ' off and the other EGP ' + flat + ' off — not the same.' }],
      ['Shop A: ' + R + ' − ' + d + '% = EGP ' + withPct,
       'Shop B: ' + R + ' − EGP ' + flat + ' = EGP ' + withFlat,
       best + ' is cheaper by EGP ' + diff]);
  }

  /* 20 · selling price + markup% → the markup in pounds */
  function t35u(hard) {
    var C = pick([160, 200, 240, 320]);
    var m = pick([20, 25, 50]), SP = C + C * m / 100, ok = 'EGP ' + (C * m / 100);
    return t35q('t3l5-markup-amount-from-price',
      'A <b>printer</b> sells for <b>EGP ' + SP + '</b>, which includes a <b>' + m + '% markup</b> on the cost.<br><b>How much is the markup in pounds?</b>',
      ok,
      [{ t: 'EGP ' + Math.round(SP * m / 100), d: 'The markup is ' + m + '% of the COST, not of the selling price. Cost = ' + SP + ' ÷ ' + (1 + m / 100) + ' = ' + C + '.' },
       { t: 'EGP ' + SP, d: 'EGP ' + SP + ' is the selling price. The markup is the part added to the cost.' },
       { t: 'EGP ' + C, d: 'EGP ' + C + ' is the cost. The markup is ' + SP + ' − ' + C + ' = EGP ' + (C * m / 100) + '.' }],
      ['Cost = ' + SP + ' ÷ ' + (1 + m / 100) + ' = EGP ' + C,
       'Markup = ' + SP + ' − ' + C + ' = EGP ' + (C * m / 100),
       'Check: ' + m + '% of ' + C + ' = EGP ' + (C * m / 100)]);
  }

  function t35safe(f) {
    return function (hard) {
      for (var i = 0; i < 40; i++) {
        var q = f(hard);
        var all = String(q.ok) + ' ' + (q.wrong || []).map(function (w) { return w.t; }).join(' ');
        if (!/\d\.\d/.test(all)) return q;
      }
      return f(hard);
    };
  }
  var T35IDEAS = [t35a, t35b, t35c, t35d, t35e, t35f, t35g, t35h, t35i, t35j,
                  t35k, t35l, t35m, t35n, t35o, t35p, t35r, t35s, t35t, t35u].map(t35safe);

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, T35IDEAS.slice(0, 10));
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, T35IDEAS.slice(10));

  /* ═══════════ 3-6 Solve Simple Interest Problems ═══════════ */
  T3.lessons.push({
    id: 't3l6', code: '3-6', video: 'vPuau-BfMeo', title: 'Solve Simple Interest Problems',
    sub: 'I = Prt · Principal, rate and time · Total amount',
    calc: true,
    hintA: '🧭 Simple interest is the same every year: I = P × r × t. P is the money you start with, r the yearly rate as a decimal, t the time in years.',
    hintB: '👣 Change the numbers first: 6% → 0.06 and 9 months → 0.75 year. Then I = P × r × t and A = P + I.',
    hintC: '🗺️ I = P × r × t. Turn the percent into a decimal and the months into part of a year (6 months = 0.5) before multiplying.',
    guide: {
      key: 'Simple interest is the same amount every year: I = P × r × t. P is the principal (the money you start with), r is the yearly rate as a decimal, and t is the time in years.',
      fig: fig({k:'table', a:{head:['P','r','t','I = P·r·t'], rows:[['500','0.04','3','60']], colw:92, hi:['0,3'], light:true}}),
      rules: [
        { h: 'THE FORMULA', b: 'I = P × r × t: 2,000 × 0.05 × 3 = 300' },
        { h: 'TOTAL AMOUNT', b: 'A = P + I: 2,000 + 300 = 2,300' },
        { h: 'FIND r OR t', b: 'r = I ÷ (P × t) · t = I ÷ (P × r): I = 240, P = 1,500, t = 2 → r = 0.08 = 8%' },
        { h: 'SAME EVERY YEAR', b: 'Simple interest adds the same I each year — it does not grow on itself: 100 at 10% → +10, +10, +10…' }
      ],
      steps: [
        'Write down the three values and convert before you substitute anything: the rate as a decimal, and the time in years.',
        'To convert the rate, move the point two places left: 6% becomes 0.06.',
        'To convert the time, remember that months are fractions of a year: 6 months is 0.5 year and 9 months is 0.75 year.',
        'Substitute into I = P × r × t and multiply one step at a time, writing down the result after each multiplication.',
        'If the question asks for the total amount, add the interest to the principal: A = P + I.',
        'If the interest is given and the rate or the time is missing, rearrange: r = I ÷ (P × t) or t = I ÷ (P × r).',
      ],
      ex: [
        { t: 'EGP 2,000 is deposited at 5% simple interest for 3 years. Find the interest and the total amount.', s: [
          'List what you have: P = 2,000, r = 5% = 0.05, t = 3 years.',
          'Substitute: I = 2,000 × 0.05 × 3.',
          'Multiply in steps: 2,000 × 0.05 = 100, then 100 × 3 = 300.',
          'So the interest is EGP 300.',
          'The total amount is principal plus interest: 2,000 + 300 = EGP 2,300.',
        ] },
        { t: 'EGP 4,500 is invested at 4% for 6 months. Find the interest.', s: [
          'List what you have: P = 4,500 and r = 4% = 0.04.',
          'Convert the time: 6 months is half a year, so t = 0.5.',
          'Substitute: I = 4,500 × 0.04 × 0.5.',
          'Multiply in steps: 4,500 × 0.04 = 180, then 180 × 0.5 = 90.',
          'So the interest is EGP 90.',
        ] },
        { t: 'EGP 1,500 earns EGP 240 of interest in 2 years. Find the rate.', s: [
          'The rate is missing, so rearrange the formula: r = I ÷ (P × t).',
          'Work out the bottom first: P × t = 1,500 × 2 = 3,000.',
          'Divide: r = 240 ÷ 3,000 = 0.08.',
          'Turn the decimal into a percent: 0.08 × 100 = 8%.',
          'Check: 1,500 × 0.08 × 2 = 240, which is the interest we were given.',
        ] },
      ],
      try: ['P = EGP 800 at 6% for 5 years. Find I.', 'P = EGP 2,000 at 3% for 9 months. Find I.', 'P = EGP 5,000, t = 4 years, I = EGP 800. Find r.'],
      tryAns: ['EGP 240', 'EGP 45', '4%']
    },
    gen: {
      easy: function () {
        var ri6 = Math.random();
        if (ri6 < 0.35) {
          var P0 = pick([200, 400, 500, 600, 800]), r0 = pick([2, 3, 4, 5]), y0 = pick([2, 3, 4]);
          var I0 = P0 * r0 * y0 / 100;
          var ok6 = r0 + '%';
          return {
            q: 'EGP <b>' + P0 + '</b> earns <b>EGP ' + I0 + '</b> of simple interest in <b>' + y0 + ' years</b>.<br><b>What is the annual interest rate?</b>',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P0), '?', y0 + ' yr', String(I0)]], hi: ['0,1'] } }),
            ok: ok6,
            wrong: fill3(ok6, [
              { t: (r0 * y0) + '%', d: 'That is the rate for the whole ' + y0 + ' years. Divide by the years to get one year.' },
              { t: (Math.round(I0 / P0 * 1000) / 10) + '%', d: 'That is the total interest as a percent of the principal. Divide it by ' + y0 + ' years.' },
              { t: (r0 + 1) + '%', d: 'Use I = P × r × t and solve for r: ' + I0 + ' ÷ (' + P0 + ' × ' + y0 + ').' }
            ], function () { return { t: (r0 + 2) + '%', d: 'r = I ÷ (P × t) = ' + I0 + ' ÷ (' + P0 + ' × ' + y0 + ') = ' + (r0 / 100) + ' = ' + r0 + '%.' }; }),
            steps: ['I = P × r × t', I0 + ' = ' + P0 + ' × r × ' + y0, 'r = ' + I0 + ' ÷ ' + (P0 * y0) + ' = ' + (r0 / 100) + ' → ' + r0 + '%']
          };
        }
        if (ri6 < 0.7) {
          var P1 = pick([300, 400, 500, 600]), r1 = pick([3, 4, 5, 6]), y1 = pick([2, 3, 4]);
          var I1 = P1 * r1 * y1 / 100;
          var ok7 = y1 + ' years';
          return {
            q: 'EGP <b>' + P1 + '</b> is invested at <b>' + r1 + '%</b> simple interest. It earns <b>EGP ' + I1 + '</b>.<br><b>How many years did it take?</b>',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P1), r1 + '%', '?', String(I1)]], hi: ['0,2'] } }),
            ok: ok7,
            wrong: fill3(ok7, [
              { t: (y1 * r1) + ' years', d: 'Do not multiply the years by the rate. Solve I = P × r × t for t.' },
              { t: (y1 + 1) + ' years', d: 'One year earns ' + (P1 * r1 / 100) + ', so divide ' + I1 + ' by that.' },
              { t: (Math.round(I1 / P1 * 100)) + ' years', d: 'Divide by the interest for ONE year (' + (P1 * r1 / 100) + '), not by the principal.' }
            ], function () { return { t: (y1 + 2) + ' years', d: 't = I ÷ (P × r) = ' + I1 + ' ÷ (' + P1 + ' × ' + (r1 / 100) + ') = ' + y1 + ' years.' }; }),
            steps: ['One year of interest: ' + P1 + ' × ' + (r1 / 100) + ' = EGP ' + (P1 * r1 / 100), 'Years: ' + I1 + ' ÷ ' + (P1 * r1 / 100), '= ' + y1 + ' years']
          };
        }
        /* I = Prt — P is a multiple of 100, so I is always a clean integer */
        var P = 100 * ri(8, 60), r = ri(2, 9), t = ri(2, 5);
        var I = (P * r * t) / 100;
        var ok = 'EGP ' + I;
        return {
          q: money(P) + ' is deposited at ' + r + '% simple interest for ' + t + ' years. Find the interest I.',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P), r + '%', String(t), '?']], hi: ['0,3'] } }),
          ok: ok,
          wrong: fill3(ok, [
            { t: 'EGP ' + (P * r * t), d: 'You forgot to convert the rate: ' + r + '% = ' + (r / 100) + '. I = ' + P + ' × ' + (r / 100) + ' × ' + t + '.' },
            { t: 'EGP ' + (P + I), d: 'That is the TOTAL amount A = P + I. The interest alone is ' + I + '.' },
            { t: 'EGP ' + ((P * r) / 100), d: 'That is one year of interest only — multiply by ' + t + ' years.' }
          ], function () { return { t: 'EGP ' + (I + ri(30, 120)), d: 'I = ' + P + ' × ' + (r / 100) + ' × ' + t + ' = ' + I + '.' }; }),
          steps: ['P = ' + P + ', r = ' + r + '% = ' + (r / 100) + ', t = ' + t, 'I = P × r × t = ' + P + ' × ' + (r / 100) + ' × ' + t, 'I = ' + money(I)]
        };
      },
      medium: function () {
        var r0 = Math.random();
        if (r0 < 0.22) {
          /* months conversion */
          var m = pick([3, 6, 9]);
          var P2 = 100 * ri(10, 40);
          var r2 = ri(2, 8);
          /* I = P·r·(m/12)/100 = P·r·m/1200 — integer iff P·r·m mult of 1200; P mult 100 → r·m mult 12 */
          while ((r2 * m) % 12 !== 0) { r2 = ri(2, 12); }
          var I2 = (P2 * r2 * m) / 1200;
          var ok = 'EGP ' + I2;
          return {
            q: money(P2) + ' is invested at ' + r2 + '% simple interest for ' + m + ' months. Find the interest.',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P2), r2 + '%', m + ' months', '?']], hi: ['0,2', '0,3'] } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: 'EGP ' + ((P2 * r2 * (m / 12)) / 10), d: 'Convert the months FIRST: ' + m + ' months = ' + (m / 12) + ' year, then I = ' + P2 + ' × ' + (r2 / 100) + ' × ' + (m / 12) + '.' },
              { t: 'EGP ' + ((P2 * r2) / 100), d: 'That is ONE year of interest — ' + m + ' months is only ' + (m / 12) + ' of a year.' },
              { t: 'EGP ' + ((P2 * r2 * m) / 100), d: 'The time must be in YEARS: ' + m + ' months = ' + (m / 12) + ' year.' }
            ], function () { return { t: 'EGP ' + (I2 + ri(10, 60)), d: 'I = ' + P2 + ' × ' + (r2 / 100) + ' × ' + (m / 12) + ' = ' + I2 + '.' }; }),
            steps: [m + ' months = ' + (m / 12) + ' year', 'I = ' + P2 + ' × ' + (r2 / 100) + ' × ' + (m / 12), 'I = ' + money(I2)]
          };
        }
        if (r0 < 0.44) {
          /* total amount */
          var P3 = 100 * ri(10, 50), r3 = ri(2, 9), t3 = ri(2, 6);
          var I3 = (P3 * r3 * t3) / 100;
          var A3 = P3 + I3;
          var ok2 = 'EGP ' + A3;
          return {
            q: money(P3) + ' is deposited at ' + r3 + '% simple interest for ' + t3 + ' years. Find the TOTAL amount after ' + t3 + ' years.',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'principal' }, { label: 'interest' }], totalLabel: 'total A = ?' } }),
            ok: ok2,
            wrong: fill3(ok2, [
              { t: 'EGP ' + I3, d: 'That is the INTEREST only. Total = P + I = ' + P3 + ' + ' + I3 + '.' },
              { t: 'EGP ' + (P3 + r3), d: 'The interest is ' + P3 + ' × ' + (r3 / 100) + ' × ' + t3 + ' = ' + I3 + ', then ADD it.' },
              { t: 'EGP ' + (P3 * 2), d: 'Money does not double here — compute I = Prt first: I = ' + I3 + '.' }
            ], function () { return { t: 'EGP ' + (A3 + ri(50, 200)), d: 'A = ' + P3 + ' + ' + I3 + ' = ' + A3 + '.' }; }),
            steps: ['I = ' + P3 + ' × ' + (r3 / 100) + ' × ' + t3 + ' = ' + money(I3), 'A = P + I = ' + P3 + ' + ' + I3, 'A = ' + money(A3)]
          };
        }
        if (r0 < 0.66) {
          /* find the rate */
          var P4 = 100 * ri(10, 50), t4 = ri(2, 5), r4 = ri(2, 9);
          var I4 = (P4 * r4 * t4) / 100;
          var ok3 = r4 + '%';
          return {
            q: money(P4) + ' earns ' + money(I4) + ' of interest in ' + t4 + ' years. Find the rate r.',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P4), '?', String(t4), String(I4)]], hi: ['0,1'] } }),
            ok: ok3,
            wrong: fill3(ok3, [
              { t: (r4 * 100) + '%', d: 'r = I ÷ (P × t) = ' + I4 + ' ÷ ' + (P4 * t4) + ' = ' + (r4 / 100) + ' — a decimal. × 100 → ' + r4 + '%.' },
              { t: (r4 + t4) + '%', d: 'r = ' + I4 + ' ÷ (' + P4 + ' × ' + t4 + ') = ' + (r4 / 100) + '.' },
              { t: (r4 + 2) + '%', d: 'Check: ' + P4 + ' × ' + (r4 / 100) + ' × ' + t4 + ' = ' + I4 + '.' }
            ], function () { return { t: (r4 + ri(1, 4)) + '%', d: 'r = ' + I4 + ' ÷ ' + (P4 * t4) + ' × 100.' }; }),
            steps: ['r = I ÷ (P × t)', 'r = ' + I4 + ' ÷ (' + P4 + ' × ' + t4 + ') = ' + I4 + ' ÷ ' + (P4 * t4), 'r = ' + (r4 / 100) + ' → ' + r4 + '%']
          };
        }
        if (r0 < 0.85) {
          /* find the time */
          var P5 = 100 * ri(6, 30), r5 = ri(2, 10), t5 = ri(2, 8);
          var I5 = (P5 * r5 * t5) / 100;
          var ok4 = t5 + ' years';
          return {
            q: money(P5) + ' at ' + r5 + '% simple interest earns ' + money(I5) + '. Find the time t.',
            fig: fig({ k: 'table', a: { head: ['P', 'r', 't', 'I'], rows: [[String(P5), r5 + '%', '?', String(I5)]], hi: ['0,2'] } }),
            ok: ok4,
            wrong: fill3(ok4, [
              { t: (I5 / r5) + ' years', d: 't = I ÷ (P × r) = ' + I5 + ' ÷ (' + P5 + ' × ' + r5 + ') — the principal is missing from your division.' },
              { t: (t5 + 1) + ' years', d: 'Check: ' + P5 + ' × ' + (r5 / 100) + ' × ' + (t5 + 1) + ' ≠ ' + I5 + '.' },
              { t: (I5 / P5) + ' years', d: 't = I ÷ (P × r) = ' + I5 + ' ÷ (' + P5 + ' × ' + (r5 / 100) + ') = ' + t5 + '.' }
            ], function () { return { t: (t5 + ri(1, 3)) + ' years', d: 'Check: ' + P5 + ' × ' + (r5 / 100) + ' × ' + t5 + ' = ' + I5 + '.' }; }),
            steps: ['t = I ÷ (P × r)', 't = ' + I5 + ' ÷ (' + P5 + ' × ' + (r5 / 100) + ')', 't = ' + t5 + ' years']
          };
        }
        /* doubling time */
        var r6 = pick([2, 4, 5, 8, 10, 20, 25]);
        var ok5 = (100 / r6) + ' years';
        return {
          q: 'How long does it take for money to DOUBLE at ' + r6 + '% simple interest per year?',
          ok: ok5,
          wrong: fill3(ok5, [
            { t: r6 + ' years', d: 'Interest per year is ' + r6 + '% of P — to collect 100% of P you need 100 ÷ ' + r6 + ' years.' },
            { t: (100 / (r6 * 2)) + ' years', d: 'Each year adds ' + r6 + '% — you need 100 ÷ ' + r6 + ' years, not half of that.' },
            { t: (100 - r6) + ' years', d: 'Set I = P: P × ' + (r6 / 100) + ' × t = P → t = 100 ÷ ' + r6 + '.' }
          ], function () { return { t: (100 / r6 + ri(1, 5)) + ' years', d: 't = 100 ÷ ' + r6 + '.' }; }),
          steps: ['To double: I must equal P', 'P × ' + (r6 / 100) + ' × t = P  →  t = 1 ÷ ' + (r6 / 100), 't = ' + (100 / r6) + ' years']
        };
      }
    }
  });

  /* ─── quality pass: a wrong answer never explains itself with a bare calculation ─── */
  var RULE3 = {
    '3-1': 'Percent means per 100 — multiply the percent as a decimal by the whole.',
    '3-2': 'Set up part/whole = p/100 and solve the proportion.',
    '3-3': 'Use part = percent × whole, or whole = part ÷ percent.',
    '3-4': 'Percent of change = (new − old) ÷ old × 100.',
    '3-5': 'A discount is subtracted from the price; a markup is added to it.',
    '3-6': 'I = P × r × t, with the rate as a decimal and the time in years.'
  };
  T3.lessons.forEach(function (L) {
    ['easy', 'medium'].forEach(function (k) {
      if (!L.gen || !L.gen[k]) return;
      var orig = L.gen[k];
      L.gen[k] = function () {
        var q = orig();
        (q.wrong || []).forEach(function (w) {
          if (typeof w.d === 'string' && w.d.length < 26) {
            w.d = (RULE3[L.code] || 'Re-read the question and follow the steps.') + ' Your working: ' + w.d;
          }
        });
        return q;
      };
    });
  });
  /* ─── 3-6 أفكار إضافية ─── */
  function t3l6A(hard) {
    /* name the part of I = P r t that a letter stands for */
    var S = [
      { L: 't', ok: 'Time in years',
        w: [['The total amount paid back', 'The total is P + I. t is the time in years.'],
            ['The interest rate as a percent', 'The rate is r. t is the time.'],
            ['The principal', 'The principal is P. t is the time in years.']] },
      { L: 'P', ok: 'The principal (the money at the start)',
        w: [['The interest earned', 'Interest is I. P is the money you start with.'],
            ['The percent rate', 'The rate is r. P is the principal.'],
            ['The time in years', 'Time is t. P is the principal.']] },
      { L: 'r', ok: 'The interest rate as a decimal',
        w: [['The principal', 'The principal is P. r is the rate.'],
            ['The interest earned', 'Interest is I. r is the rate.'],
            ['The total amount paid back', 'The total is P + I. r is the rate.']] },
      { L: 'I', ok: 'The interest earned',
        w: [['The principal', 'The principal is P. I is the interest.'],
            ['The time in years', 'Time is t. I is the interest.'],
            ['The interest rate', 'The rate is r. I is the interest.']] }
    ];
    var row = pick(S);
    return {
      idea: 't3l6-parts',
      q: 'In the simple interest formula <b>I = P r t</b>, what does <b>' + row.L + '</b> stand for?',
      ok: row.ok,
      wrong: fill3(row.ok, row.w.map(function (w) { return { t: w[0], d: w[1] }; }),
        function () { return { t: 'The total amount paid back', d: 'The total is P + I. Match the letter to its part.' }; }),
      steps: ['I = interest, P = principal, r = rate, t = time', row.L + ' is ' + row.ok]
    };
  }
  function t3l6B(hard) {
    var m = pick([2, 3, 4, 6, 8, 9, 10, 15, 18, 20, 21, 24]);
    var ok = String(r2(m / 12)) + ' years';
    return {
      idea: 't3l6-months',
      q: 'An investment runs for <b>' + m + ' months</b>.<br><b>What is t in years, for I = P r t?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(m) + ' years', d: 't must be in YEARS. Divide the months by 12.' },
        { t: String(m * 12) + ' years', d: 'That multiplies. 12 months = 1 year, so divide by 12.' },
        { t: String(r2(m / 100)) + ' years', d: 'Divide by 12, not 100: ' + m + ' ÷ 12 = ' + r2(m / 12) + '.' }
      ], function () { return { t: String(r2(m / 12) + 1) + ' years', d: m + ' months ÷ 12 = ' + r2(m / 12) + ' years.' }; }),
      steps: ['12 months = 1 year', 't = ' + m + ' ÷ 12', '= ' + ok]
    };
  }
  function t3l6C(hard) {
    var p = pick([600, 800, 1200]), r = pick([4, 5, 6]), t = pick([2, 3]);
    var i = p * r * t / 100, total = p + i;
    var ok = 'EGP ' + p;
    return {
      idea: 't3l6-principal',
      q: 'An account earns <b>EGP ' + i + '</b> of interest, and the total in the account is now <b>EGP ' + total + '</b>.<br><b>What was the principal?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'EGP ' + total, d: 'That includes the interest. Subtract it: ' + total + ' − ' + i + '.' },
        { t: 'EGP ' + (total + i), d: 'The principal is the total MINUS the interest.' },
        { t: 'EGP ' + (i * t), d: 'Interest alone is not the principal. Principal = total − interest.' }
      ], function () { return { t: 'EGP ' + (p + 100), d: 'Principal = ' + total + ' − ' + i + ' = ' + p + '.' }; }),
      steps: ['Total = principal + interest', 'Principal = ' + total + ' − ' + i, '= EGP ' + p]
    };
  }
  /* 3-6 فكرة إضافية: أي قانون تستخدم؟ */
  function t3l6D(hard) {
    var ok = 'I = P × r × t';
    return {
      idea: 't3l6-which-formula',
      q: 'You know the principal, the yearly rate and the time.<br><b>Which formula gives the simple interest?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'I = P + r + t', d: 'Interest is a product: principal × rate × time.' },
        { t: 'I = P × r ÷ t', d: 'Time multiplies the interest, it does not divide it.' },
        { t: 'I = (P + r) × t', d: 'Add nothing to the principal first. Multiply P × r × t.' }
      ], function () { return { t: 'I = P ÷ (r × t)', d: 'Simple interest: I = P × r × t.' }; }),
      steps: ['Simple interest is principal × rate × time', 'I = P × r × t', 'Rate as a decimal, time in years']
    };
  }
  /* 3-6 فكرة إضافية: ارجع للمبلغ الأصلي */
  function t3l6E(hard) {
    var P = pick([400, 500, 600, 800, 1000, 1200]), r = pick([0.05, 0.06, 0.08, 0.1]), t = pick([2, 3, 4]);
    var I = P * r * t;
    var ok = 'EGP ' + P;
    return {
      idea: 't3l6-find-principal',
      q: 'An account earned <b>EGP ' + I + '</b> in simple interest after <b>' + t + ' years</b> at <b>' + (r * 100) + '%</b> a year.<br><b>What was the principal?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'EGP ' + Math.round(I / t), d: 'You must also divide by the rate: P = I ÷ (r × t).' },
        { t: 'EGP ' + Math.round(I * t), d: 'Multiplying by the time goes the wrong way. Divide: P = I ÷ (r × t).' },
        { t: 'EGP ' + Math.round(P + I), d: 'That is the principal plus the interest. The question asks for the principal alone.' }
      ], function () { return { t: 'EGP ' + (P + 100), d: 'P = ' + I + ' ÷ (' + r + ' × ' + t + ') = ' + P + '.' }; }),
      steps: ['I = P × r × t, so P = I ÷ (r × t)', 'P = ' + I + ' ÷ (' + r + ' × ' + t + ') = ' + I + ' ÷ ' + (r * t), 'P = EGP ' + P]
    };
  }
  /* 3-6 فكرة إضافية: الشهور لسنين */
  function t3l6F(hard) {
    var m = pick([3, 4, 6, 8, 9, 18, 21]);
    var ok = String(Math.round(m / 12 * 100) / 100);
    return {
      idea: 't3l6-months-to-years',
      q: 'In <b>I = P × r × t</b>, the time must be in years.<br><b>' + m + ' months = ___ years</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(m), d: 'Months are not years. Divide by 12: ' + m + ' ÷ 12 = ' + ok + '.' },
        { t: String(m * 12), d: 'Multiplying goes the wrong way. A year has 12 months, so divide.' },
        { t: String(Math.round(m / 10 * 100) / 100), d: 'Divide by 12, not 10: ' + m + ' ÷ 12 = ' + ok + '.' }
      ], function () { return { t: String(Math.round(m / 24 * 100) / 100), d: m + ' months ÷ 12 = ' + ok + ' years.' }; }),
      steps: ['1 year = 12 months', 't = ' + m + ' ÷ 12', 't = ' + ok + ' years']
    };
  }
  /* 3-6 فكرة إضافية: جدول حسابين — مين فايدته أكتر؟ */
  function t3l6G(hard) {
    var P1 = pick([500, 800, 1000]), r1 = pick([0.05, 0.08, 0.1]), t1 = pick([2, 3]);
    var P2 = pick([600, 900, 1200]), r2 = pick([0.04, 0.06, 0.09]), t2 = pick([2, 3]);
    var I1 = P1 * r1 * t1, I2 = P2 * r2 * t2, guard = 0;
    while (guard < 100 && Math.abs(I1 - I2) < 10) { r2 = pick([0.04, 0.06, 0.09]); I2 = P2 * r2 * t2; guard++; }
    var first = I1 > I2;
    var ok = first ? 'Account A — EGP ' + I1 : 'Account B — EGP ' + I2;
    return {
      idea: 't3l6-table',
      q: 'The table shows two savings accounts.<br><b>Which account earns more simple interest?</b>',
      fig: fig({ k: 'table', a: { head: ['Account', 'Principal', 'Rate', 'Years'], rows: [['A', 'EGP ' + P1, (r1 * 100) + '%', String(t1)], ['B', 'EGP ' + P2, (r2 * 100) + '%', String(t2)]] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: first ? 'Account B — EGP ' + I2 : 'Account A — EGP ' + I1, d: 'A: ' + P1 + ' × ' + r1 + ' × ' + t1 + ' = ' + I1 + ', B: ' + P2 + ' × ' + r2 + ' × ' + t2 + ' = ' + I2 + '.' },
        { t: 'They earn the same', d: I1 + ' is not ' + I2 + '.' },
        { t: 'The account with the bigger principal', d: 'A bigger principal at a lower rate can earn less. Work both out.' }
      ], function () { return { t: 'Account A — EGP ' + (I1 + 50), d: 'A = ' + I1 + ', B = ' + I2 + '.' }; }),
      steps: ['A: ' + P1 + ' × ' + r1 + ' × ' + t1 + ' = EGP ' + I1, 'B: ' + P2 + ' × ' + r2 + ' × ' + t2 + ' = EGP ' + I2, 'More interest: ' + ok]
    };
  }

  addIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l6A, t3l6B, t3l6C]);
  moreIdeas(T3.lessons[T3.lessons.length - 1].gen, [t3l6D, t3l6E, t3l6F, t3l6G]);


  hook();
})();
