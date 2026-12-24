/* ============================================================
   AID Mathematics Academy · Grade 7 — t5.js
   Topic 5 · Solve Problems Using Equations & Inequalities
   الدروس 5-1 → 5-7 (متطابقة مع كتاب الشغل المرفوع)
   ============================================================ */
(function () {
  'use strict';

  /* ─── أدوات ─── */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function n2s(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmtnum(n) {
    if (Number.isInteger(n)) return n2s(n);
    return (n < 0 ? '−' : '') + Math.abs(n).toFixed(1).replace(/\.0$/, '');
  }
  /* يضمن 3 اختيارات غلط مختلفة عن الصحيح — ولها حد أقصى ضد أي تكرار لا نهائي */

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
      if (!ws[i]) continue;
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
  /* معامل 1 يُكتب x، ومعامل −1 يُكتب −x، والحد الثابت صفر يُحذف */
  function co(c, v) { return c === 1 ? v : (c === -1 ? '-' + v : c + v); }
  function lin(c, v, k) {
    var s = c === 0 ? '' : co(c, v);
    if (k === 0) return s || '0';
    if (!s) return (k < 0 ? '−' + Math.abs(k) : String(k));
    return s + (k < 0 ? ' − ' + Math.abs(k) : ' + ' + k);
  }
  function near(ok, d) {
    ok = String(ok);
    var m = ok.match(/^(.*?)([0-9]+)(\s*)$/);
    if (m) { return { t: m[1] + (parseInt(m[2], 10) + 1), d: d }; }
    return { t: ok.replace(/([0-9]+)(?=[^0-9]*$)/, function (n) { return String(parseInt(n, 10) + 1); }), d: d };
  }

  /* ─── أدوات المتباينات ─── */
  var SYMS = ['<', '>', '≤', '≥'];
  function flipS(s) { return s === '<' ? '>' : (s === '>' ? '<' : (s === '≤' ? '≥' : '≤')); }
  function tightS(s) { return s === '<' ? '≤' : (s === '>' ? '≥' : (s === '≤' ? '<' : '>')); }
  function openS(s) { return s === '<' || s === '>'; }
  function symWord(s) {
    return s === '<' ? 'less than' : (s === '>' ? 'greater than' : (s === '≤' ? 'less than or equal to' : 'greater than or equal to'));
  }
  /* المجموعة القياسية: قلب الإشارة / قيمة غلط / الاتنين مع بعض */
  function ineqWs(v, S, badV, dFlip, dVal) {
    var vTxt = 'x ' + S + ' ' + n2s(v), fTxt = 'x ' + flipS(S) + ' ' + n2s(v);
    return [
      { t: fTxt, d: dFlip },
      { t: 'x ' + S + ' ' + n2s(badV), d: dVal },
      { t: 'x ' + flipS(S) + ' ' + n2s(badV), d: 'Two fixes are needed: the sign must be ' + S + ' (not ' + flipS(S) + ') and the value must be ' + n2s(v) + '.' }
    ];
  }

  /* ─── drawn figures: every table and diagram is real SVG from fig.js ─── */
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }

  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }

  var T5 = {
    id: 't5', num: 5, icon: '⚖️', color: '#ea580c',
    title: 'Solve Problems Using Equations & Inequalities',
    sub: 'Writing and solving equations and inequalities step by step',
    lessons: []
  };

  /* ═══════════ 5-1 Write Two-Step Equations ═══════════ */
  T5.lessons.push({
    id: 't5l1', code: '5-1', video: 'rM1pYL53IuM', title: 'Write Two-Step Equations',
    sub: 'Rate · Fixed amount · Total',
    calc: false,
    hintA: '🧭 Name the letter first. Find the rate (each, per: it multiplies the letter) and the fixed amount (fee, spent). Then set them equal to the total.',
    hintB: '👣 Key words: is / equals / total → = · each / per → × · plus / fee → + · minus / spent → −. Write rate × letter ± fixed = total.',
    hintC: '🗺️ Rate × letter + fixed = total: EGP 20 a month plus EGP 50 to join, total EGP 170 → 20m + 50 = 170.',
    guide: {
      key: 'A two-step equation has two operations. Name the variable, find the rate (each, per) and the fixed amount: cost = 5x + 20.',
      fig: fig({k:'tape', a:{parts:[{label:'30 per ticket', value:'30t', w:3},{label:'fee', value:'15', w:1}], totalLabel:'total = 150', caption:'rate × number + fixed = total', light:true}}),
      rules: [
        { h: 'RATE (EACH / PER)', b: '4x + 10 = 34 → the amount for one unit; it multiplies the variable' },
        { h: 'FIXED AMOUNT', b: 'a one-time amount (fee, deposit, start) → added or subtracted' },
        { h: 'KEY WORDS', b: 'is / equals / total → = · each / per → × · plus / fee → + · minus / spent → −' },
        { h: 'WATCH OUT', b: '"5 less than x" means x − 5 — it comes FROM the other amount' }
      ],
      steps: [
        'Name the unknown first and write it down with its unit: let m be the number of months, let k be the kilometres.',
        'Everything else follows from that.',
        'Find the rate, the amount that belongs to one unit.',
        'Words like each, per and every tell you this number multiplies the variable.',
        'Find the fixed amount, the one that happens once: a joining fee, a starting amount, a deposit.',
        'It does not multiply anything.',
        'Decide whether the fixed amount is added or taken away.',
        'A fee is added to the bill; money already spent is taken from what you had.',
        'Write the equation in one line: rate times variable, plus or minus the fixed amount, equals the total.',
        'Read your equation back as a sentence and check it against the story, because a wrong sign shows up at once when you say it in words.',
      ],
      ex: [
        { t: 'A gym charges EGP 50 to join plus EGP 20 per month. Mona paid EGP 170 in total (m = months).', s: [
          'Name the unknown: m is the number of months, and that is what we are looking for.',
          'Find the rate: EGP 20 per month, so each month adds 20m.',
          'Find the fixed amount: the joining fee of EGP 50, paid once.',
          'The fee is added to the monthly cost, and the total is 170.',
          'Write it: 20m + 50 = 170.',
        ] },
        { t: 'Sara had EGP 90. She bought 3 books at price p and has EGP 24 left.', s: [
          'Name the unknown: p is the price of one book.',
          'Find the rate: 3 books at p each cost 3p, and that money leaves her.',
          'Find the fixed amount: she started with EGP 90.',
          'Because the books are bought, 3p is subtracted from 90, and what is left is 24.',
          'Write it: 90 − 3p = 24.',
        ] },
      ],
      try: ['A taxi charges EGP 8 plus EGP 3 per km. The fare is EGP 29. Write an equation for the km k.', 'Twice a number minus 5 equals 11. Write an equation.', 'Ali had EGP 60 and spent EGP 7 on each of s snacks. He has EGP 25 left. Write an equation.'],
      tryAns: ['8 + 3k = 29', '2n − 5 = 11', '60 − 7s = 25']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var a = ri(2, 9), b = ri(2, 9), x = ri(2, 9);
          while (b === a) { b = ri(2, 9); }
          var T = a * x + b;
          return {
            q: 'Write an equation: "' + a + ' times a number n, plus ' + b + ', equals ' + T + '."',
            fig: fig({ k: 'tiles', a: { x: a, unit: b, xlabel: 'n', caption: a + 'n + ' + b + ' = ' + T } }),
            ok: a + 'n + ' + b + ' = ' + T,
            wrong: [
              { t: b + 'n + ' + a + ' = ' + T, d: '"times n" uses the ' + a + ' → ' + a + 'n. The ' + b + ' stands alone as the constant: ' + a + 'n + ' + b + '.' },
              { t: a + '(n + ' + b + ') = ' + T, d: 'Only n is multiplied by ' + a + ' — the "plus ' + b + '" comes after: ' + a + 'n + ' + b + '.' },
              { t: a + 'n − ' + b + ' = ' + T, d: '"plus" means ADD: ' + a + 'n + ' + b + ' = ' + T + '.' }
            ],
            steps: ['"times n" → ' + a + 'n', '"plus ' + b + '" → + ' + b, '"equals ' + T + '" → = ' + T, 'Equation: ' + a + 'n + ' + b + ' = ' + T]
          };
        }
        if (mode === 2) {
          var k = ri(3, 9), m = ri(2, 9), less = Math.random() < 0.5;
          var tot = less ? (2 * m - k) : (2 * m + k);
          if (tot < 1) { tot = 2 * m + k; less = false; }
          var okE = '2n ' + (less ? '− ' : '+ ') + k + ' = ' + tot;
          return {
            q: 'Write an equation: "' + (less ? k + ' less than' : k + ' more than') + ' twice a number n is ' + tot + '."',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'n' }, { label: 'n' }, { label: (less ? '−' : '+') + k }], total: String(tot) } }),
            ok: okE,
            wrong: [
              { t: '2(n ' + (less ? '− ' : '+ ') + k + ') = ' + tot, d: '"Twice" multiplies ONLY the n: 2n, and then the ' + k + ' comes ' + (less ? 'off' : 'on') + ': ' + okE + '.' },
              { t: '2n ' + (less ? '+ ' : '− ') + k + ' = ' + tot, d: (less ? '"LESS than" means subtract' : '"MORE than" means add') + ' the ' + k + ': ' + okE + '.' },
              { t: k + 'n ' + (less ? '− ' : '+ ') + '2 = ' + tot, d: '"Twice" = 2 times → 2n. The ' + k + ' is the alone number: ' + okE + '.' }
            ],
            steps: ['"twice n" → 2n', '"' + (less ? k + ' less than" → − ' + k : k + ' more than" → + ' + k) + '', '"is" → = ' + tot, 'Equation: ' + okE]
          };
        }
        var d = ri(2, 6), kk = ri(2, 9), c = ri(2, 9), TT = kk + c;
        var okF = 'y/' + d + ' + ' + c + ' = ' + TT;
        return {
          q: 'Write an equation: "A number y divided by ' + d + ', plus ' + c + ', equals ' + TT + '."',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'y/' + d }, { label: '+' + c }], total: String(TT) } }),
          ok: okF,
          wrong: [
            { t: d + 'y + ' + c + ' = ' + TT, d: '"divided by ' + d + '" puts the ' + d + ' on the BOTTOM: y/' + d + ' — not ' + d + 'y.' },
            { t: 'y/' + d + ' − ' + c + ' = ' + TT, d: '"plus ' + c + '" means ADD: ' + okF + '.' },
            { t: '(y + ' + c + ')/' + d + ' = ' + TT, d: 'Only the y is divided by ' + d + '. The +' + c + ' comes AFTER the division: ' + okF + '.' }
          ],
          steps: ['"y divided by ' + d + '" → y/' + d, '"plus ' + c + '" → + ' + c, '"equals" → = ' + TT, 'Equation: ' + okF]
        };
      },
      medium: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var R = ri(2, 6) * 5, F = ri(2, 10) * 10, mm = ri(2, 9);
          while (F === R) { F = ri(2, 10) * 10; }
          var T = R * mm + F;
          var okE = R + 'm + ' + F + ' = ' + T;
          return {
            q: 'A phone plan costs EGP ' + R + ' per month plus a EGP ' + F + ' setup fee. After m months the total is EGP ' + T + '.<br>Which equation finds m?',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'months × ' + R }, { label: 'fee ' + F }], totalLabel: 'EGP ' + T } }),
            ok: okE,
            wrong: [
              { t: F + 'm + ' + R + ' = ' + T, d: 'The MONTHLY rate multiplies m: ' + R + 'm. The setup fee is the fixed ' + F + ' → ' + okE + '.' },
              { t: R + '(m + ' + F + ') = ' + T, d: 'Only the months are multiplied by ' + R + ' — the fee is added after: ' + okE + '.' },
              { t: R + 'm − ' + F + ' = ' + T, d: 'The setup fee is ADDED on top: ' + okE + '.' }
            ],
            steps: ['Rate: EGP ' + R + ' per month → ' + R + 'm', 'Fixed: EGP ' + F + ' setup fee → + ' + F, 'Total: EGP ' + T + ' → = ' + T, 'Equation: ' + okE]
          };
        }
        if (mode === 2) {
          var p = ri(5, 20), N = ri(3, 6), L = ri(5, 30);
          while (N * p === L) { L = ri(5, 30); }
          var H = N * p + L;
          var okH = H + ' − ' + N + 't = ' + L;
          return {
            q: 'Tarek had EGP ' + H + '. After buying ' + N + ' tickets at EGP ' + p + ' each (price t), he has EGP ' + L + ' left.<br>Which equation finds t?',
            fig: fig({ k: 'tape', a: { parts: [{ label: N + ' tickets × t' }, { label: 'left ' + L }], totalLabel: 'EGP ' + H } }),
            ok: okH,
            wrong: [
              { t: H + ' + ' + N + 't = ' + L, d: 'Buying tickets SPENDS money, so the ' + N + 't is subtracted: ' + okH + '.' },
              { t: N + 't = ' + L, d: 'EGP ' + L + ' is what is LEFT, not the cost of the tickets. Start from what he had: ' + okH + '.' },
              { t: H + ' − ' + N + 't = ' + (H - L), d: 'The right side is what is LEFT (EGP ' + L + '), not what was spent on tickets.' }
            ],
            steps: ['Start from what he had: ' + H, 'Spend: ' + N + ' tickets × t → subtract ' + N + 't', 'What is left: ' + L, 'Equation: ' + okH]
          };
        }
        if (mode === 3) {
          var Rd = ri(1, 6) * 5, h = ri(2, 9), W = ri(5, 30) * 10;
          while (Rd * h === W) { W = ri(5, 30) * 10; }
          var V = Rd * h + W;
          var okV = V + ' − ' + Rd + 'h = ' + W;
          return {
            q: 'A pool holds ' + V + ' L. It loses ' + Rd + ' L every hour. After h hours it holds ' + W + ' L.<br>Which equation finds h?',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'lost ' + Rd + 'h' }, { label: 'left ' + W }], totalLabel: V + ' L' } }),
            ok: okV,
            wrong: [
              { t: V + ' + ' + Rd + 'h = ' + W, d: 'The pool is LOSING water — the ' + Rd + 'h is subtracted: ' + okV + '.' },
              { t: V + ' − ' + Rd + 'h = ' + (V - W), d: 'The right side is what it HOLDS after h hours (' + W + ' L), not what was lost.' },
              { t: V + ' − h/' + Rd + ' = ' + W, d: 'It loses ' + Rd + ' L EACH hour → ' + Rd + ' × h, so subtract ' + Rd + 'h: ' + okV + '.' }
            ],
            steps: ['Start from the full pool: ' + V + ' L', 'Lose: ' + Rd + ' L each hour → − ' + Rd + 'h', 'After h hours it holds ' + W + ' L', 'Equation: ' + okV]
          };
        }
        var a = ri(2, 9), Fx = ri(2, 9) * 10, n = ri(2, 9), TT = a * n + Fx;
        var testN = Math.random() < 0.5 ? n : n + 1;
        var val = a * testN + Fx;
        var isSol = val === TT;
        var yes = 'Yes — ' + a + '(' + testN + ') + ' + Fx + ' = ' + val + ' = ' + TT + ' ✓';
        var no = isSol
          ? 'No — ' + a + ' + ' + testN + ' + ' + Fx + ' = ' + (a + testN + Fx) + ' ≠ ' + TT
          : 'No — ' + a + '(' + testN + ') + ' + Fx + ' = ' + val + ' ≠ ' + TT;
        return {
          q: 'A school trip costs EGP ' + a + ' per student plus EGP ' + Fx + ' for the bus: ' + a + 's + ' + Fx + ' = ' + TT + '.<br>Is s = ' + testN + ' a solution of this equation?',
          fig: fig({k:'balance', a:{left: a + 's + ' + Fx, right: String(TT), op: '='}}),
            fig: fig({ k: 'table', a: { head: ['s', a + 's + ' + Fx, 'total'], rows: [[String(testN), '?', String(TT)]], hi: ['0,1'] } }),
          ok: isSol ? yes : no,
          wrong: [
            { t: isSol ? no : yes, d: 'Substitute and compare: ' + a + '(' + testN + ') + ' + Fx + ' = ' + val + ', and the total is ' + TT + ' — they ' + (isSol ? 'MATCH' : 'do NOT match') + '.' },
            { t: 'Yes — any value of s makes it true', d: 'An equation is true only for values that make both sides match. Here ' + a + 's + ' + Fx + ' = ' + TT + ' gives exactly one solution.' },
            { t: 'No — you must solve for s first', d: 'Checking does not need solving: just substitute s = ' + testN + ' and compare with ' + TT + '.' }
          ],
          steps: [
            'Substitute s = ' + testN + ': ' + a + '(' + testN + ') + ' + Fx,
            'Compute: ' + (a * testN) + ' + ' + Fx + ' = ' + val,
            'Compare with the total ' + TT + ' → ' + (isSol ? 'match ✓ — it IS a solution' : 'no match — it is NOT a solution')
          ]
        };
      }
    }
  });

  /* ─── 5-1 أفكار إضافية ─── */
  function t5l1A(hard) {
    var fee = ri(5, hard ? 45 : 20), rate = ri(2, hard ? 15 : 8);
    var ok = 'EGP ' + fee + ' — the fixed amount';
    return {
      idea: 't5l1-fixed',
      q: 'A phone plan costs <b>EGP ' + fee + ' to start</b> plus <b>EGP ' + rate + ' per month</b>.<br><b>Which number is the FIXED amount?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'EGP ' + rate + ' — the monthly rate', d: 'That changes with the number of months. The fixed amount is paid once: EGP ' + fee + '.' },
        { t: 'EGP ' + (fee + rate) + ' — the first month', d: 'That mixes the fee with one month. The fixed amount alone is EGP ' + fee + '.' },
        { t: 'EGP ' + (rate * 3) + ' — three months', d: 'The fixed amount never changes: EGP ' + fee + '.' }
      ], function () { return { t: 'EGP ' + (fee + 10), d: 'The fixed amount is the one-time charge: EGP ' + fee + '.' }; }),
      steps: ['Fixed = paid once, does not change', 'Rate = paid every month', 'Fixed amount = EGP ' + fee]
    };
  }
  function t5l1B(hard) {
    var fee = ri(4, hard ? 30 : 15), rate = ri(2, hard ? 12 : 7), m1 = 2, m2 = 5, m3 = 7;
    var ok = 'c = ' + rate + 'm + ' + fee;
    return {
      idea: 't5l1-table',
      q: 'The table shows the total cost c for m months.<br><b>Which equation models the table?</b>',
      fig: fig({ k: 'table', a: { head: ['Months m', 'Cost c'], rows: [[String(m1), String(rate * m1 + fee)], [String(m2), String(rate * m2 + fee)], [String(m3), String(rate * m3 + fee)]], colw: 108 } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: 'c = ' + (rate + fee) + 'm', d: 'Check m = ' + m1 + ': ' + (rate + fee) + ' × ' + m1 + ' = ' + ((rate + fee) * m1) + ', not ' + (rate * m1 + fee) + '.' },
        { t: 'c = ' + rate + 'm', d: 'With m = ' + m1 + ' that gives ' + (rate * m1) + '. The EGP ' + fee + ' start-up is missing.' },
        { t: 'c = ' + fee + 'm + ' + rate, d: 'The monthly rate multiplies m, and the start-up is added once.' }
      ], function () { return { t: 'c = ' + rate + 'm + ' + (fee + 5), d: 'Each month adds ' + rate + ', and the start is ' + fee + '.' }; }),
      steps: ['Each month adds the same amount: rate = ' + rate, 'At m = 0 the cost would be ' + fee + ' → fixed ' + fee, 'Equation: ' + ok]
    };
  }
  function t5l1C(hard) {
    var a = ri(2, 6), b = ri(2, 9), x = ri(2, hard ? 9 : 6);
    var rhs = a * x + b;
    var ok = 'Yes — ' + a + '(' + x + ') + ' + b + ' = ' + rhs;
    return {
      idea: 't5l1-check',
      q: 'Is <b>x = ' + x + '</b> a solution of <b>' + a + 'x + ' + b + ' = ' + rhs + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — x = ' + (x + 1), d: 'Substitute ' + x + ': ' + a + ' × ' + x + ' + ' + b + ' = ' + rhs + '. It works.' },
        { t: 'No — you must divide first', d: 'Substituting the value shows it is correct.' },
        { t: 'Yes — but only if x is positive', d: 'A solution works for the number given, whatever its sign.' }
      ], function () { return { t: 'No — it equals ' + (rhs + a), d: a + ' × ' + x + ' + ' + b + ' = ' + rhs + '.' }; }),
      steps: ['Substitute x = ' + x, a + ' × ' + x + ' + ' + b + ' = ' + rhs, 'Both sides match → it is a solution']
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l1A, t5l1B, t5l1C]);

  /* ═══════════ 5-2 Solve Two-Step Equations ═══════════ */
  T5.lessons.push({
    id: 't5l2', code: '5-2', video: 'gFgklFXUDHE', title: 'Solve Two-Step Equations',
    sub: 'Inverse operations · Keeping the equation balanced',
    calc: false,
    hintA: '🧭 Undo in the reverse order: undo the + or − first, then undo the × or ÷. Do the same to both sides.',
    hintB: '👣 Check after each move: 3x + 5 = 20 → subtract 5 → 3x = 15 → divide by 3 → x = 5. Check: 3 × 5 + 5 = 20.',
    hintC: '🗺️ Undo the + or − first, then the × or ÷: 3x + 5 = 20 → 3x = 15 → x = 5.',
    guide: {
      key: 'To solve a two-step equation, undo the + or − first, then undo the × or ÷. Example: 2x + 3 = 11, so 2x = 8, so x = 4.',
      fig: fig({k:'balance', a:{left:'2x + 3', right:'11', op:'=', light:true}}),
      rules: [
        { h: 'UNDO ORDER', b: 'reverse of operations: first undo + / −, then undo × / ÷' },
        { h: 'KEEP BALANCED', b: 'do the same to BOTH sides' },
        { h: 'NEGATIVES', b: '−2x = −6 → x = −6 ÷ (−2) = 3' },
        { h: 'ALWAYS CHECK', b: 'substitute back — both sides must match' }
      ],
      steps: [
        'Look at the equation and find the two operations acting on the letter, then plan to undo them in the reverse order.',
        'Undo the plus or the minus first, because it is the furthest from the letter.',
        'Do it on both sides so the two sides stay equal.',
        'Write what is left underneath, with the letter term on one side and a single number on the other.',
        'Undo the multiply or the divide next, on both sides, so the letter stands alone.',
        'If the number in front of the letter is negative, divide by the negative and watch the sign of the answer.',
        'Check by putting your answer back into the original equation.',
        'Both sides must come out the same.',
      ],
      ex: [
        { t: '3x + 5 = 20', s: [
          'The letter x has a 3 multiplying it and a 5 added to it, so undo the plus first.',
          'Subtract 5 from both sides: 3x + 5 − 5 = 20 − 5, which gives 3x = 15.',
          'Now undo the multiply: divide both sides by 3, so 3x ÷ 3 = 15 ÷ 3, which gives x = 5.',
          'Answer: x = 5.',
          'Check: 3(5) + 5 = 15 + 5 = 20, which is the right side we started with.',
        ] },
        { t: 'x/4 − 2 = 3', s: [
          'The letter x is divided by 4 and then 2 is taken away, so undo the minus first.',
          'Add 2 to both sides: x/4 − 2 + 2 = 3 + 2, which gives x/4 = 5.',
          'Now undo the divide: multiply both sides by 4, so x = 5 × 4.',
          'Answer: x = 20.',
          'Check: 20/4 − 2 = 5 − 2 = 3, which is the right side we started with.',
        ] },
      ],
      try: ['2x + 3 = 11', '5y − 4 = 16', 'n/3 + 1 = 6'],
      tryAns: ['x = 4', 'y = 4', 'n = 15']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var a = ri(2, 9), x = ri(2, 9), b = ri(2, 9), c = a * x + b;
          var wA = c - b - a, wB = c - b + a;
          var addErr = (c + b) % a === 0 ? { t: 'x = ' + ((c + b) / a), d: 'You ADDED ' + b + ' instead of subtracting it: ' + c + ' − ' + b + ' = ' + (c - b) + ', then ÷ ' + a + '.' } : null;
          return {
            q: 'Solve: ' + a + 'x + ' + b + ' = ' + c,
            fig: fig({ k: 'tiles', a: { x: a, unit: b, caption: a + 'x + ' + b + ' = ' + c } }),
            ok: 'x = ' + x,
            wrong: fill3('x = ' + x, [
              { t: 'x = ' + wA, d: 'You subtracted ' + a + ' instead of DIVIDING by it. First undo +' + b + ': ' + a + 'x = ' + (c - b) + ', then ÷ ' + a + '.' },
              addErr,
              { t: 'x = ' + (x + 1), d: 'Check by substituting: ' + a + '(' + (x + 1) + ') + ' + b + ' = ' + (a * (x + 1) + b) + ' ≠ ' + c + '.' }
            ], function () { return { t: 'x = ' + (x - 1), d: 'Check by substituting: ' + a + '(' + (x - 1) + ') + ' + b + ' = ' + (a * (x - 1) + b) + ' ≠ ' + c + '.' }; }),
            steps: [
              'Subtract ' + b + ' from both sides: ' + a + 'x = ' + (c - b),
              'Divide both sides by ' + a + ': x = ' + (c - b) + ' ÷ ' + a,
              'x = ' + x + ' · Check: ' + a + '(' + x + ') + ' + b + ' = ' + c + ' ✓'
            ]
          };
        }
        if (mode === 2) {
          var d = ri(2, 6), k = ri(2, 9), bb = ri(2, 9), cc = k + bb, xx = d * k;
          return {
            q: 'Solve: x/' + d + ' + ' + bb + ' = ' + cc,
            fig: fig({ k: 'tape', a: { parts: [{ label: 'x/' + d }, { label: '+' + bb }], total: String(cc) } }),
            ok: 'x = ' + xx,
            wrong: fill3('x = ' + xx, [
              { t: 'x = ' + k, d: 'You found x/' + d + ' = ' + k + ' — now MULTIPLY both sides by ' + d + ' to get x.' },
              { t: 'x = ' + (d * cc), d: 'Undo +' + bb + ' FIRST: x/' + d + ' = ' + cc + ' − ' + bb + ' = ' + k + ', then × ' + d + '.' },
              { t: 'x = ' + (xx - d), d: 'Check: (' + (xx - d) + ')/' + d + ' + ' + bb + ' = ' + (k - 1 + bb) + ' ≠ ' + cc + '.' }
            ], function () { return { t: 'x = ' + (xx + d), d: 'Check: (' + (xx + d) + ')/' + d + ' + ' + bb + ' = ' + (k + 1 + bb) + ' ≠ ' + cc + '.' }; }),
            steps: [
              'Subtract ' + bb + ': x/' + d + ' = ' + cc + ' − ' + bb + ' = ' + k,
              'Multiply both sides by ' + d + ': x = ' + k + ' × ' + d,
              'x = ' + xx + ' · Check: ' + xx + '/' + d + ' + ' + bb + ' = ' + cc + ' ✓'
            ]
          };
        }
        var b3 = ri(2, 5), x3 = ri(2, 9), c3 = ri(1, 9), a3 = b3 * x3 + c3;
        return {
          q: 'Solve: ' + a3 + ' − ' + b3 + 'x = ' + c3,
            fig: fig({ k: 'tape', a: { parts: [{ label: b3 + 'x', w: b3 * x3 }, { label: String(c3), w: c3 }], total: String(a3), caption: 'the two parts add to ' + a3 } }),
          ok: 'x = ' + x3,
          wrong: fill3('x = ' + x3, [
            { t: 'x = ' + (a3 - c3 - b3), d: 'You subtracted ' + b3 + ' instead of DIVIDING by it: ' + b3 + 'x = ' + a3 + ' − ' + c3 + ' = ' + (a3 - c3) + ', then ÷ ' + b3 + '.' },
            { t: 'x = ' + (x3 + 1), d: 'Check: ' + a3 + ' − ' + b3 + '(' + (x3 + 1) + ') = ' + (a3 - b3 * (x3 + 1)) + ' ≠ ' + c3 + '.' },
            (a3 + c3) % b3 === 0 ? { t: 'x = ' + ((a3 + c3) / b3), d: 'The ' + c3 + ' moves with a MINUS: ' + b3 + 'x = ' + a3 + ' − ' + c3 + ' = ' + (a3 - c3) + ' — not ' + a3 + ' + ' + c3 + '.' } : null
          ], function () { return { t: 'x = ' + (x3 - 1), d: 'Check: ' + a3 + ' − ' + b3 + '(' + (x3 - 1) + ') = ' + (a3 - b3 * (x3 - 1)) + ' ≠ ' + c3 + '.' }; }),
          steps: [
            'Isolate the x-term: ' + b3 + 'x = ' + a3 + ' − ' + c3 + ' = ' + (a3 - c3),
            'Divide both sides by ' + b3 + ': x = ' + (a3 - c3) + ' ÷ ' + b3,
            'x = ' + x3 + ' · Check: ' + a3 + ' − ' + b3 + '(' + x3 + ') = ' + c3 + ' ✓'
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var a = ri(2, 5), x = ri(2, 9), b = ri(2, 9), c = b - a * x;
          return {
            q: 'Solve: −' + a + 'x + ' + b + ' = ' + n2s(c),
            fig: fig({ k: 'tape', a: { parts: [{ label: '−' + a + 'x', w: a * x }, { label: '+' + b, w: b }], total: n2s(c) } }),
            ok: 'x = ' + x,
            wrong: fill3('x = ' + x, [
              { t: 'x = ' + (-x), d: 'Watch the double negative: −' + a + 'x = ' + n2s(c - b) + ', and ' + n2s(c - b) + ' ÷ (−' + a + ') = +' + x + '.' },
              { t: 'x = ' + (x + 1), d: 'Check: −' + a + '(' + (x + 1) + ') + ' + b + ' = ' + n2s(b - a * (x + 1)) + ' ≠ ' + n2s(c) + '.' },
              { t: 'x = ' + (x - 2), d: 'Check: −' + a + '(' + (x - 2) + ') + ' + b + ' = ' + n2s(b - a * (x - 2)) + ' ≠ ' + n2s(c) + '.' }
            ], function () { return { t: 'x = ' + (x + 2), d: 'Check: −' + a + '(' + (x + 2) + ') + ' + b + ' = ' + n2s(b - a * (x + 2)) + ' ≠ ' + n2s(c) + '.' }; }),
            steps: [
              'Subtract ' + b + ': −' + a + 'x = ' + n2s(c) + ' − ' + b + ' = ' + n2s(c - b),
              'Divide by −' + a + ': x = ' + n2s(c - b) + ' ÷ (−' + a + ')',
              'x = ' + x + ' · Check: −' + a + '(' + x + ') + ' + b + ' = ' + n2s(c) + ' ✓'
            ]
          };
        }
        if (mode === 2) {
          var a2 = pick([0.5, 1.5]), b2 = pick([3, 6, 9]), x2 = ri(2, 6) * 2, c2 = a2 * x2 + b2;
          var astr = a2 === 0.5 ? '0.5' : '1.5';
          return {
            q: 'Solve: ' + astr + 'x + ' + b2 + ' = ' + c2,
            fig: fig({ k: 'tape', a: { parts: [{ label: astr + 'x', w: c2 - b2 }, { label: '+' + b2, w: b2 }], total: String(c2) } }),
            ok: 'x = ' + x2,
            wrong: fill3('x = ' + x2, [
              { t: 'x = ' + ((c2 + b2) / a2), d: 'You ADDED ' + b2 + ' instead of subtracting: ' + c2 + ' − ' + b2 + ' = ' + (c2 - b2) + ', then ÷ ' + astr + '.' },
              { t: 'x = ' + (x2 + 2), d: 'Check: ' + astr + '(' + (x2 + 2) + ') + ' + b2 + ' = ' + (a2 * (x2 + 2) + b2) + ' ≠ ' + c2 + '.' },
              { t: 'x = ' + (x2 - 2), d: 'Check: ' + astr + '(' + (x2 - 2) + ') + ' + b2 + ' = ' + (a2 * (x2 - 2) + b2) + ' ≠ ' + c2 + '.' }
            ], function () { return { t: 'x = ' + (x2 + 4), d: 'Undo +' + b2 + ' first, then divide both sides by ' + astr + '.' }; }),
            steps: [
              'Subtract ' + b2 + ': ' + astr + 'x = ' + (c2 - b2),
              'Divide by ' + astr + ': x = ' + (c2 - b2) + ' ÷ ' + astr,
              'x = ' + x2 + ' · Check: ' + astr + '(' + x2 + ') + ' + b2 + ' = ' + c2 + ' ✓'
            ]
          };
        }
        if (mode === 3) {
          var R = ri(2, 6) * 5, F = ri(2, 10) * 10, m = ri(2, 9), T = R * m + F;
          var wrong1 = (T + F) % R === 0 ? { t: (T + F) / R + ' months', d: 'You ADDED the fee: ' + T + ' − ' + F + ' = ' + (T - F) + ', then ÷ ' + R + '.' } : null;
          return {
            q: 'A gym charges EGP ' + F + ' to join plus EGP ' + R + ' per month. Mona paid EGP ' + T + ' in total.<br>For how many months did she train? (Write and solve Rm + F = T)',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'months × ' + R }, { label: 'join ' + F }], totalLabel: 'EGP ' + T } }),
            ok: m + ' months',
            wrong: fill3(m + ' months', [
              { t: (m + R) + ' months', d: 'After ' + R + 'm = ' + (T - F) + ', DIVIDE by ' + R + ' — don\'t add it to the ' + m + '.' },
              wrong1,
              { t: (m + 1) + ' months', d: 'Check: ' + R + '(' + (m + 1) + ') + ' + F + ' = ' + (R * (m + 1) + F) + ' ≠ ' + T + '.' }
            ], function () { return { t: (m - 1) + ' months', d: 'Check: ' + R + '(' + (m - 1) + ') + ' + F + ' = ' + (R * (m - 1) + F) + ' ≠ ' + T + '.' }; }),
            steps: [
              'Equation: ' + R + 'm + ' + F + ' = ' + T,
              'Subtract ' + F + ': ' + R + 'm = ' + (T - F),
              'Divide by ' + R + ': m = ' + (T - F) + ' ÷ ' + R + ' = ' + m + ' months'
            ]
          };
        }
        var a4 = ri(2, 6), b4 = ri(2, 9), c4 = a4 * ri(2, 9) + b4;
        return {
          q: 'What is the FIRST step to solve ' + a4 + 'x + ' + b4 + ' = ' + c4 + '?',
          fig: fig({k:'balance', a:{left: a4 + 'x + ' + b4, right: String(c4), op: '='}}),
          ok: 'Subtract ' + b4 + ' from both sides',
          wrong: [
            { t: 'Divide both sides by ' + a4, d: 'Undo the +' + b4 + ' FIRST — + and − are undone before × and ÷ when isolating x.' },
            { t: 'Add ' + b4 + ' to both sides', d: '+' + b4 + ' is undone by SUBTRACTING ' + b4 + ' — adding would give ' + a4 + 'x + ' + (2 * b4) + ' = ' + c4 + '.' },
            { t: 'Multiply both sides by ' + a4, d: 'The ' + a4 + ' MULTIPLIES x — it is undone by dividing, and only AFTER moving the +' + b4 + '.' }
          ],
          steps: [
            'Undo + / − first: subtract ' + b4 + ' → ' + a4 + 'x = ' + (c4 - b4),
            'Then undo × / ÷: divide by ' + a4,
            'x = ' + ((c4 - b4) / a4)
          ]
        };
      }
    }
  });

  /* ─── 5-2 أفكار إضافية ─── */
  function t5l2A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, 12);
    var ok = 'Add ' + b + ' to both sides';
    return {
      idea: 't5l2-first-step',
      q: 'What is the <b>first step</b> to solve <b>' + a + 'x − ' + b + ' = ' + (a * 4) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Divide both sides by ' + a, d: 'Undo the + and − first: add ' + b + ', then divide by ' + a + '.' },
        { t: 'Multiply both sides by ' + a, d: 'Multiplying is not the inverse of multiplying. Add ' + b + ' first.' },
        { t: 'Subtract ' + b + ' from both sides', d: 'The left side has − ' + b + ', so you ADD ' + b + ' to undo it.' }
      ], function () { return { t: 'Divide both sides by ' + b, d: 'Undo the subtraction first: add ' + b + '.' }; }),
      steps: ['The order is undo + / − first', a + 'x − ' + b + ' → add ' + b, 'Then divide by ' + a]
    };
  }
  function t5l2B(hard) {
    var a = ri(2, 7), b = ri(2, 9), x = ri(2, hard ? 9 : 6);
    var rhs = a * x + b, wrongX = x + 1;
    var ok = 'x = ' + x;
    return {
      idea: 't5l2-mistake',
      q: 'FIND THE MISTAKE — Ali solved <b>' + a + 'x + ' + b + ' = ' + rhs + '</b> and got <b>x = ' + wrongX + '</b>.<br><b>What is the correct solution?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x = ' + wrongX, d: 'That is Ali\'s answer. Subtract ' + b + ' first: ' + a + 'x = ' + (rhs - b) + ', then divide by ' + a + '.' },
        { t: 'x = ' + (rhs - b), d: 'That is ' + a + 'x, not x. Divide by ' + a + ' as well.' },
        { t: 'x = ' + (rhs + b), d: 'You must SUBTRACT ' + b + ' from ' + rhs + ', not add.' }
      ], function () { return { t: 'x = ' + (x + 2), d: a + 'x = ' + (rhs - b) + ', so x = ' + (rhs - b) + ' ÷ ' + a + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': ' + a + 'x = ' + (rhs - b), 'Divide by ' + a + ': x = ' + x, 'Check: ' + a + ' × ' + x + ' + ' + b + ' = ' + rhs]
    };
  }
  function t5l2C(hard) {
    var a = ri(2, 6), b = ri(2, 9), x = ri(2, 8);
    var ok = a + 'x + ' + b + ' = ' + (a * x + b);
    return {
      idea: 't5l2-which-equation',
      q: 'Which equation has the solution <b>x = ' + x + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b + ' = ' + (a * x + b + a), d: 'Substitute ' + x + ': ' + a + ' × ' + x + ' + ' + b + ' = ' + (a * x + b) + ', not ' + (a * x + b + a) + '.' },
        { t: a + 'x − ' + b + ' = ' + (a * x + b), d: 'Substitute ' + x + ': ' + (a * x) + ' − ' + b + ' = ' + (a * x - b) + '.' },
        { t: 'x + ' + b + ' = ' + (x + b + 1), d: 'Substitute ' + x + ': ' + x + ' + ' + b + ' = ' + (x + b) + '.' }
      ], function () { return { t: a + 'x + ' + b + ' = ' + (a * x + b + 2), d: 'Only ' + ok + ' gives ' + (a * x + b) + ' when x = ' + x + '.' }; }),
      steps: ['Substitute x = ' + x + ' into each equation', 'The true one gives ' + (a * x + b) + ' on the right', 'Answer: ' + ok]
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l2A, t5l2B, t5l2C]);

  /* ═══════════ 5-3 Solve Equations Using the Distributive Property ═══════════ */
  T5.lessons.push({
    id: 't5l3', code: '5-3', video: 'MDZujPiYzRo', title: 'Solve Equations Using the Distributive Property',
    sub: 'Distribute first or divide first',
    calc: false,
    hintA: '🧭 With brackets you have two ways: multiply the outside number by every term inside, or divide both sides by it first, then finish.',
    hintB: '👣 Divide first when the outside number divides the other side exactly. A negative outside turns both signs around: −2(x − 4) = −2x + 8.',
    hintC: '🗺️ Either multiply out first (3x + 6 = 15) or divide both sides by the outside number (x + 2 = 5). Both give x = 3.',
    guide: {
      key: 'With parentheses, either distribute first or divide both sides by the outside number: 3(x + 2) = 15, so x + 2 = 5, so x = 3.',
      fig: fig({k:'balance', a:{left:'3(x + 2)', right:'18', op:'=', light:true}}),
      rules: [
        { h: 'METHOD 1: DISTRIBUTE', b: '3(x + 2) = 15 → 3x + 6 = 15' },
        { h: 'METHOD 2: DIVIDE FIRST', b: '3(x + 2) = 15 → x + 2 = 5' },
        { h: 'NEGATIVE OUTSIDE', b: '−2(x − 4) = −2x + 8 — turns both signs around' },
        { h: 'DISTRIBUTE TO EVERY TERM', b: '3(x + 4) = 3x + 12, NOT 3x + 4' }
      ],
      steps: [
        'Look at the number outside the bracket and the number on the other side before choosing a method.',
        'Method one is to distribute: multiply the outside number by every term inside, then solve the equation that is left.',
        'Method two is to divide both sides by the outside number first.',
        'This is quicker when that number divides the other side evenly.',
        'Whichever method you choose, remove the brackets completely before you start moving numbers across.',
        'Then solve it like any two-step equation: undo the plus or minus, then undo the multiply or divide.',
        'Check by putting your answer into the original equation with the brackets still in it, because that catches a distributing slip.',
      ],
      ex: [
        { t: '3(x + 2) = 15', s: [
          'The outside number is 3, so distribute it to both terms inside: 3x + 6 = 15.',
          'The brackets are gone, so undo the plus: subtract 6 from both sides, which gives 3x = 9.',
          'Undo the multiply: divide both sides by 3, which gives x = 3.',
          'Answer: x = 3.',
          'Check in the original: 3(3 + 2) = 3 × 5 = 15, which is the right side.',
          'The other method gives the same answer: divide both sides by 3 first, so x + 2 = 5, then x = 3.',
        ] },
        { t: '−2(x − 4) = 6', s: [
          'The outside number is −2, and it multiplies both terms inside, so both signs turn around.',
          'Distribute: (−2) × x = −2x, and (−2) × (−4) = +8, so the equation becomes −2x + 8 = 6.',
          'Undo the plus: subtract 8 from both sides, which gives −2x = −2.',
          'Undo the multiply: divide both sides by −2, and a minus divided by a minus is a plus, so x = 1.',
          'Answer: x = 1.',
          'Check in the original: −2(1 − 4) = −2 × (−3) = 6, which is the right side.',
        ] },
      ],
      try: ['2(x + 3) = 14', '5(y − 2) = 20', '−3(n + 1) = 9'],
      tryAns: ['x = 4', 'y = 6', 'n = −4']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var a = ri(2, 9), b = ri(1, 9), x = ri(2, 9), c = a * (x + b);
          var distErr = (c - b) % a === 0 ? { t: 'x = ' + ((c - b) / a), d: 'The ' + a + ' multiplies BOTH numbers inside: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' — not ' + a + 'x + ' + b + '.' } : null;
          return {
            q: 'Solve: ' + a + '(x + ' + b + ') = ' + c,
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'area = ' + c } }),
            ok: 'x = ' + x,
            wrong: fill3('x = ' + x, [
              { t: 'x = ' + (x + 2 * b), d: 'Divide first: x + ' + b + ' = ' + (x + b) + '. Then SUBTRACT ' + b + ': x = ' + x + ' — don\'t add it.' },
              distErr,
              { t: 'x = ' + (x + 1), d: 'Check: ' + a + '(' + (x + 1) + ' + ' + b + ') = ' + (a * (x + 1 + b)) + ' ≠ ' + c + '.' }
            ], function () { return { t: 'x = ' + (x - 1), d: 'Check: ' + a + '(' + (x - 1) + ' + ' + b + ') = ' + (a * (x - 1 + b)) + ' ≠ ' + c + '.' }; }),
            steps: [
              'Divide both sides by ' + a + ': x + ' + b + ' = ' + (x + b),
              'Subtract ' + b + ': x = ' + (x + b) + ' − ' + b,
              'x = ' + x + ' · Check: ' + a + '(' + x + ' + ' + b + ') = ' + c + ' ✓'
            ]
          };
        }
        var a2 = ri(2, 9), b2 = ri(1, 5), x2 = 2 * b2 + ri(1, 9), c2 = a2 * (x2 - b2);
        return {
          q: 'Solve: ' + a2 + '(x − ' + b2 + ') = ' + c2,
            fig: fig({ k: 'areaModel', a: { cols: ['x', '−' + b2], rows: [{ label: String(a2), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'area = ' + c2 } }),
          ok: 'x = ' + x2,
          wrong: fill3('x = ' + x2, [
            { t: 'x = ' + (x2 - 2 * b2), d: 'Divide first: x − ' + b2 + ' = ' + (x2 - b2) + '. Then ADD ' + b2 + ': x = ' + x2 + ' — don\'t subtract it.' },
            { t: 'x = ' + (x2 + 1), d: 'Check: ' + a2 + '(' + (x2 + 1) + ' − ' + b2 + ') = ' + (a2 * (x2 + 1 - b2)) + ' ≠ ' + c2 + '.' },
            (c2 + b2) % a2 === 0 ? { t: 'x = ' + ((c2 + b2) / a2), d: 'After dividing by ' + a2 + ', the equation is x − ' + b2 + ' = ' + (x2 - b2) + ' — the ' + b2 + ' moves with a PLUS.' } : null
          ], function () { return { t: 'x = ' + (x2 - 1), d: 'Check: ' + a2 + '(' + (x2 - 1) + ' − ' + b2 + ') = ' + (a2 * (x2 - 1 - b2)) + ' ≠ ' + c2 + '.' }; }),
          steps: [
            'Divide both sides by ' + a2 + ': x − ' + b2 + ' = ' + (x2 - b2),
            'Add ' + b2 + ': x = ' + (x2 - b2) + ' + ' + b2,
            'x = ' + x2 + ' · Check: ' + a2 + '(' + x2 + ' − ' + b2 + ') = ' + c2 + ' ✓'
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 5);
        if (mode === 1) {
          var a = ri(2, 6), b = ri(1, 6), x = ri(2, 9), c = ri(1, 9), d = a * (x + b) + c;
          return {
            q: 'Solve: ' + a + '(x + ' + b + ') + ' + c + ' = ' + d,
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'then + ' + c + ' = ' + d } }),
            ok: 'x = ' + x,
            wrong: fill3('x = ' + x, [
              (d - a * b) % a === 0 ? { t: 'x = ' + ((d - a * b) / a), d: 'The +' + c + ' is OUTSIDE — undo it before the parentheses: subtract ' + c + ' first.' } : null,
              (d - b - c) % a === 0 ? { t: 'x = ' + ((d - b - c) / a), d: 'The ' + a + ' multiplies BOTH numbers inside: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' — not ' + a + 'x + ' + b + '.' } : null,
              { t: 'x = ' + (x + 1), d: 'Check: ' + a + '(' + (x + 1) + ' + ' + b + ') + ' + c + ' = ' + (a * (x + 1 + b) + c) + ' ≠ ' + d + '.' }
            ], function () { return { t: 'x = ' + (x - 1), d: 'Expand ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' first, then undo +' + (a * b + c) + '.' }; }),
            steps: [
              'Distribute: ' + a + 'x + ' + (a * b) + ' + ' + c + ' = ' + d,
              'Combine: ' + a + 'x + ' + (a * b + c) + ' = ' + d,
              'Subtract ' + (a * b + c) + ': ' + a + 'x = ' + (d - a * b - c) + ' → x = ' + x
            ]
          };
        }
        if (mode === 2) {
          var a2 = ri(2, 4), b2 = ri(2, 4), c2 = ri(1, 5), x2 = ri(2, 9), d2 = a2 * (b2 * x2 - c2);
          return {
            q: 'Solve: ' + a2 + '(' + b2 + 'x − ' + c2 + ') = ' + d2,
            fig: fig({ k: 'areaModel', a: { cols: [b2 + 'x', '−' + c2], rows: [{ label: String(a2), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'area = ' + d2 } }),
            ok: 'x = ' + x2,
            wrong: fill3('x = ' + x2, [
              { t: 'x = ' + ((d2 + a2 * c2) / a2), d: 'Divide by the FULL coefficient of x (' + (a2 * b2) + '), not just ' + a2 + ' — expand first: ' + (a2 * b2) + 'x − ' + (a2 * c2) + ' = ' + d2 + '.' },
              { t: 'x = ' + (x2 + 1), d: 'Check: ' + a2 + '(' + b2 + '(' + (x2 + 1) + ') − ' + c2 + ') = ' + (a2 * (b2 * (x2 + 1) - c2)) + ' ≠ ' + d2 + '.' },
              (d2 + c2) % (a2 * b2) === 0 ? { t: 'x = ' + ((d2 + c2) / (a2 * b2)), d: 'The ' + a2 + ' multiplies the ' + c2 + ' too: ' + a2 + ' × ' + c2 + ' = ' + (a2 * c2) + ' — undo that.' } : null
            ], function () { return { t: 'x = ' + (x2 - 1), d: 'Distribute ' + a2 + ' to BOTH terms: ' + (a2 * b2) + 'x − ' + (a2 * c2) + ' = ' + d2 + '.' }; }),
            steps: [
              'Distribute: ' + (a2 * b2) + 'x − ' + (a2 * c2) + ' = ' + d2,
              'Add ' + (a2 * c2) + ': ' + (a2 * b2) + 'x = ' + (d2 + a2 * c2),
              'Divide by ' + (a2 * b2) + ': x = ' + x2
            ]
          };
        }
        if (mode === 3) {
          var a3 = ri(2, 4), b3 = ri(1, 6), x3 = -ri(2, 9), c3 = a3 * (b3 - x3);
          return {
            q: 'Solve: −' + a3 + '(x − ' + b3 + ') = ' + c3,
            fig: fig({ k: 'areaModel', a: { cols: ['x', '−' + b3], rows: [{ label: '−' + a3, cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'a negative outside turns both signs around' } }),
            ok: 'x = ' + x3,
            wrong: fill3('x = ' + x3, [
              { t: 'x = ' + (-x3), d: 'Watch the negative divisor: −' + a3 + 'x = ' + (c3 - a3 * b3) + ', and ' + (c3 - a3 * b3) + ' ÷ (−' + a3 + ') = ' + x3 + '.' },
              { t: 'x = ' + (2 * b3 - x3), d: 'Distribute the −' + a3 + ' to BOTH terms: −' + a3 + 'x + ' + (a3 * b3) + ' = ' + c3 + ' — the −' + a3 + ' × (−' + b3 + ') gives +' + (a3 * b3) + '.' },
              { t: 'x = ' + (x3 + 1), d: 'Check: −' + a3 + '(' + (x3 + 1) + ' − ' + b3 + ') = ' + (-a3 * (x3 + 1 - b3)) + ' ≠ ' + c3 + '.' }
            ], function () { return { t: 'x = ' + (x3 - 1), d: 'Check: −' + a3 + '(' + (x3 - 1) + ' − ' + b3 + ') = ' + (-a3 * (x3 - 1 - b3)) + ' ≠ ' + c3 + '.' }; }),
            steps: [
              'Distribute −' + a3 + ': −' + a3 + 'x + ' + (a3 * b3) + ' = ' + c3,
              'Subtract ' + (a3 * b3) + ': −' + a3 + 'x = ' + (c3 - a3 * b3),
              'Divide by −' + a3 + ': x = ' + x3
            ]
          };
        }
        if (mode === 4) {
          var b4 = ri(2, 6), c4 = ri(2, 9);
          var x4 = c4 + b4;
          return {
            q: 'Solve: ½(x + ' + (2 * b4) + ') = ' + c4,
            fig: fig({ k: 'tape', a: { parts: [{ label: 'x' }, { label: String(2 * b4) }], totalLabel: 'half of this = ' + c4 } }),
            ok: 'x = ' + (2 * (c4 - b4)),
            wrong: fill3('x = ' + (2 * (c4 - b4)), [
              { t: 'x = ' + (2 * (c4 + b4)), d: 'After × 2: x + ' + (2 * b4) + ' = ' + (2 * c4) + ' — SUBTRACT ' + (2 * b4) + ', don\'t add it.' },
              { t: 'x = ' + (c4 - b4), d: 'Multiply BOTH sides by 2 FIRST: x + ' + (2 * b4) + ' = ' + (2 * c4) + ', then subtract ' + (2 * b4) + '.' },
              { t: 'x = ' + (2 * (c4 - b4) + 2), d: 'Check: ½(' + (2 * (c4 - b4) + 2) + ' + ' + (2 * b4) + ') = ' + (c4 + 1) + ' ≠ ' + c4 + '.' }
            ], function () { return { t: 'x = ' + (2 * (c4 - b4) - 2), d: 'Check: ½(' + (2 * (c4 - b4) - 2) + ' + ' + (2 * b4) + ') = ' + (c4 - 1) + ' ≠ ' + c4 + '.' }; }),
            steps: [
              'Multiply both sides by 2: x + ' + (2 * b4) + ' = ' + (2 * c4),
              'Subtract ' + (2 * b4) + ': x = ' + (2 * c4) + ' − ' + (2 * b4),
              'x = ' + (2 * (c4 - b4)) + ' · Check: ½(' + (2 * (c4 - b4)) + ' + ' + (2 * b4) + ') = ' + c4 + ' ✓'
            ]
          };
        }
        var a5 = ri(2, 5), b5 = ri(2, 6), x5 = ri(2, 9), R5 = a5 * (x5 + b5);
        return {
          q: 'Salma solved ' + a5 + '(x + ' + b5 + ') = ' + R5 + ' like this:<br>' + a5 + 'x + ' + b5 + ' = ' + R5 + ' , ' + a5 + 'x = ' + (R5 - b5) + '<br>What was her mistake?',
          fig: fig({k:'balance', a:{left: a5 + '(x + ' + b5 + ')', right: String(R5), op: '='}}),
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b5)], rows: [{ label: String(a5), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'the ' + a5 + ' multiplies BOTH parts' } }),
          ok: 'The student forgot to distribute the ' + a5 + ' to the +' + b5,
          wrong: [
            { t: 'She should have divided by ' + b5 + ' first', d: 'Dividing first is allowed — but by ' + a5 + ' (the outside number), and she never divided: she kept ' + a5 + 'x + ' + b5 + '.' },
            { t: 'She moved the ' + b5 + ' to the wrong side', d: 'The ' + b5 + ' never moved — the real problem is that it was never multiplied by ' + a5 + '. The correct line is ' + a5 + 'x + ' + (a5 * b5) + ' = ' + R5 + '.' },
            { t: 'The equation has no solution', d: 'It has one: ' + a5 + 'x + ' + (a5 * b5) + ' = ' + R5 + ' → ' + a5 + 'x = ' + (R5 - a5 * b5) + ' → x = ' + x5 + '.' }
          ],
          steps: [
            'Distribute to EVERY term inside: ' + a5 + '(x + ' + b5 + ') = ' + a5 + 'x + ' + (a5 * b5),
            'Now solve: ' + a5 + 'x = ' + (R5 - a5 * b5),
            'Divide by ' + a5 + ': x = ' + x5
          ]
        };
      }
    }
  });

  /* ─── 5-3 أفكار إضافية ─── */
  function t5l3A(hard) {
    var a = ri(2, 6), b = ri(2, 9);
    var ok = 'Divide both sides by ' + a;
    return {
      idea: 't5l3-first-step',
      q: 'What is the fastest <b>first step</b> for <b>' + a + '(x + ' + b + ') = ' + (a * 8) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Add ' + b + ' to both sides', d: 'Adding outside the bracket does not undo it. Either divide by ' + a + ' or distribute.' },
        { t: 'Subtract ' + a + ' from both sides', d: 'The bracket is multiplied by ' + a + ', so divide by ' + a + '.' },
        { t: 'Distribute and then add ' + b, d: 'You can distribute, but dividing by ' + a + ' first is faster: x + ' + b + ' = ' + (a * 8 / a) + '.' }
      ], function () { return { t: 'Multiply both sides by ' + a, d: 'Divide by ' + a + ' to remove the factor in front of the bracket.' }; }),
      steps: ['The bracket is multiplied by ' + a, 'Divide both sides by ' + a + ': x + ' + b + ' = ' + (8), 'Then subtract ' + b + ' → x = ' + (8 - b)]
    };
  }
  function t5l3B(hard) {
    var a = ri(2, 6), b = ri(2, 8), x = ri(2, hard ? 9 : 6);
    var rhs = a * (x + b);
    var ok = 'x = ' + x;
    return {
      idea: 't5l3-mistake',
      q: 'FIND THE MISTAKE — Salma solved <b>' + a + '(x + ' + b + ') = ' + rhs + '</b> as <b>' + a + 'x + ' + b + ' = ' + rhs + '</b>.<br><b>What is the correct solution?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x = ' + (rhs - b) + '/' + a, d: 'That comes from the wrong line. Distribute: ' + a + 'x + ' + (a * b) + ' = ' + rhs + '.' },
        { t: 'x = ' + (x + 2), d: 'Expand correctly: ' + a + 'x + ' + (a * b) + ' = ' + rhs + ' → x = ' + x + '.' },
        { t: 'x = ' + (rhs / a), d: 'The ' + b + ' inside the bracket must be multiplied by ' + a + ' first.' }
      ], function () { return { t: 'x = ' + (x + 1), d: a + 'x + ' + (a * b) + ' = ' + rhs + ', so ' + a + 'x = ' + (rhs - a * b) + ' and x = ' + x + '.' }; }),
      steps: ['Distribute: ' + a + 'x + ' + (a * b) + ' = ' + rhs, 'Subtract ' + (a * b) + ': ' + a + 'x = ' + (rhs - a * b), 'Divide by ' + a + ': x = ' + x]
    };
  }
  function t5l3C(hard) {
    var k = ri(2, hard ? 9 : 5), b = ri(2, 2 * k - 1), x = k * 2 - b;
    var ok = 'x = ' + x;
    return {
      idea: 't5l3-half',
      q: 'Solve <b>½(x + ' + b + ') = ' + k + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x = ' + (2 * k + b), d: 'Multiplying by 2 gives x + ' + b + ' = ' + (2 * k) + ', so SUBTRACT ' + b + '.' },
        { t: 'x = ' + (k - b), d: 'Multiply both sides by 2 first: x + ' + b + ' = ' + (2 * k) + '.' },
        { t: 'x = ' + (k * 2), d: 'That is x + ' + b + '. Subtract ' + b + ' to get x.' }
      ], function () { return { t: 'x = ' + (x + 2), d: '×2: x + ' + b + ' = ' + (2 * k) + ', so x = ' + (2 * k) + ' − ' + b + ' = ' + (2 * k - b) + '.' }; }),
      steps: ['Multiply both sides by 2: x + ' + b + ' = ' + (2 * k), 'Subtract ' + b, 'x = ' + (2 * k - b)]
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l3A, t5l3B, t5l3C]);

  /* ═══════════ 5-4 Solve Inequalities Using Addition or Subtraction ═══════════ */
  T5.lessons.push({
    id: 't5l4', code: '5-4', video: 'EHg_JUhwxC0', title: 'Solve Inequalities Using Addition or Subtraction',
    sub: 'Symbols · Open and closed circles · Graphing',
    calc: false,
    hintA: '🧭 Solve it like an equation: add or subtract the same number on both sides. The sign stays the same.',
    hintB: '👣 < and > get an open circle ○ · ≤ and ≥ get a filled circle ●. Shade right for > and ≥, left for < and ≤.',
    hintC: '🗺️ Add or subtract on both sides and the sign stays: x + 4 > 9 → x > 5, open circle at 5, shade right.',
    guide: {
      key: 'An inequality compares two sides with <, >, ≤ or ≥. Solve it like an equation: adding or subtracting the same number on both sides keeps it true.',
      fig: fig({k:'ineqLine', a:{min:-4, max:8, at:2, dir:'right', closed:false, label:'x > 2', caption:'adding or subtracting never turns the sign around', light:true}}),
      rules: [
        { h: 'SYMBOLS', b: '< less than · > greater than · ≤ less or equal · ≥ greater or equal' },
        { h: 'OPEN / CLOSED', b: '< or > → open circle ○ · ≤ or ≥ → closed circle ●' },
        { h: 'SAME SIGN RULE', b: 'add or subtract on both sides → the sign STAYS' },
        { h: 'GRAPH', b: 'shade right for > / ≥ · shade left for < / ≤' }
      ],
      steps: [
        'Read the inequality as a sentence first: x plus 4 is more than 9, for example.',
        'That makes the symbol easier to keep straight.',
        'Undo the plus or the minus by doing the same thing to both sides, exactly as you would with an equation.',
        'Leave the inequality sign alone.',
        'Adding or subtracting never reverses the order, because both sides move by the same amount.',
        'Write the solution with the letter on the left and the number on the right, so it reads in the usual direction.',
        'To graph it, put an open circle for < or > and a closed circle for ≤ or ≥, because a closed circle means the point counts too.',
        'Shade to the right for greater and to the left for less, then check one number from the shaded part.',
      ],
      ex: [
        { t: 'x + 4 > 9', s: [
          'Undo the plus: subtract 4 from both sides, so x + 4 − 4 > 9 − 4.',
          'That gives x > 5, and the sign stays the same because we only subtracted.',
          'Graph it: an open circle at 5, because 5 is not included, then shade to the right.',
          'Check with a number from the shaded part: x = 6 gives 6 + 4 = 10, and 10 is more than 9.',
        ] },
        { t: 'n + 7 < 3', s: [
          'Undo the plus: subtract 7 from both sides, so n + 7 − 7 < 3 − 7.',
          'That gives n < −4, and the sign stays the same.',
          'Graph it: an open circle at −4, then shade to the left, because the answer is less than −4.',
          'Check with a number from the shaded part: n = −5 gives −5 + 7 = 2, and 2 is less than 3.',
        ] },
      ],
      try: ['x + 6 ≥ 10', 'y − 5 < 1', 'n + 8 ≤ 3'],
      tryAns: ['x ≥ 4', 'y < 6', 'n ≤ −5']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var S = pick(SYMS), b = ri(2, 9), x = ri(2, 9), c = x + b;
          return {
            q: 'Solve: x + ' + b + ' ' + S + ' ' + c,
            fig: fig({k:'balance', a:{left: 'x + ' + b, right: String(c), op: S}}),
            ok: 'x ' + S + ' ' + x,
            wrong: [
              { t: 'x ' + flipS(S) + ' ' + x, d: 'Adding or subtracting on both sides does NOT turn the sign around — it stays ' + S + '.' },
              { t: 'x ' + S + ' ' + c, d: 'Subtract ' + b + ' from ' + c + ': ' + c + ' − ' + b + ' = ' + x + '.' },
              { t: 'x ' + flipS(S) + ' ' + c, d: 'Subtract ' + b + ' on both sides AND keep the sign ' + S + ': x ' + S + ' ' + x + '.' }
            ],
            steps: [
              'Subtract ' + b + ' from both sides (the sign stays ' + S + ')',
              'x ' + S + ' ' + c + ' − ' + b,
              'x ' + S + ' ' + x
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(SYMS), n2 = ri(-4, 9);
          var closed = !openS(S2);
          var dir = (S2 === '<' || S2 === '≤') ? 'LEFT' : 'RIGHT';
          return {
            q: 'A number line shows a ' + (closed ? 'CLOSED' : 'OPEN') + ' circle at ' + n2 + ' with shading to the ' + dir + '.<br>Which inequality matches the graph?',
            fig: fig({ k: 'ineqLine', a: { min: n2 - 5, max: n2 + 5, at: n2, dir: dir === 'LEFT' ? 'left' : 'right', closed: closed } }),
            ok: 'x ' + S2 + ' ' + n2,
            wrong: [
              { t: 'x ' + flipS(S2) + ' ' + n2, d: 'Shading to the ' + dir.toLowerCase() + ' of ' + n2 + ' means the solutions are ' + (dir === 'LEFT' ? 'smaller' : 'bigger') + ' than ' + n2 + ' → the symbol must be ' + S2 + ', not ' + flipS(S2) + '.' },
              { t: 'x ' + tightS(S2) + ' ' + n2, d: 'A ' + (closed ? 'CLOSED ●' : 'OPEN ○') + ' circle at ' + n2 + ' means ' + n2 + ' itself is ' + (closed ? 'INCLUDED (≤ or ≥)' : 'NOT included (< or >)') + ' → the symbol is ' + S2 + '.' },
              { t: 'x ' + flipS(tightS(S2)) + ' ' + n2, d: 'Two fixes: the shading ' + dir.toLowerCase() + ' of ' + n2 + ' gives ' + S2 + ', and the ' + (closed ? 'closed' : 'open') + ' circle keeps it as ' + S2 + '.' }
            ],
            steps: [
              'Circle: ' + (closed ? 'CLOSED ● → ≤ or ≥' : 'OPEN ○ → < or >'),
              'Shading: to the ' + dir + ' → ' + (dir === 'LEFT' ? '< or ≤' : '> or ≥'),
              'Both together → x ' + S2 + ' ' + n2
            ]
          };
        }
        var V = pick([
          { w: 'at most', ok: '≤' }, { w: 'at least', ok: '≥' }, { w: 'more than', ok: '>' },
          { w: 'fewer than', ok: '<' }, { w: 'no more than', ok: '≤' }, { w: 'no less than', ok: '≥' },
          { w: 'below', ok: '<' }, { w: 'above', ok: '>' }
        ]);
        var others = SYMS.filter(function (s) { return s !== V.ok; });
        return {
          q: 'Which symbol means "' + V.w + '"?',
          ok: V.ok,
          wrong: others.map(function (s) {
            return { t: s, d: symWord(s) + ' — e.g. "x ' + s + ' 5" reads: x is ' + symWord(s) + ' 5. That is not the same as "' + V.w + '".' };
          }),
          steps: [
            '"at most" / "no more than" → ≤ (the limit itself is allowed)',
            '"at least" / "no less than" → ≥ (the limit itself is allowed)',
            '"' + V.w + '" → ' + V.ok
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var S = pick(SYMS), b = ri(3, 9), x = -ri(1, 9), c = x + b;
          var swap = Math.random() < 0.5;
          var qTxt = swap ? (b + ' + x ' + S + ' ' + n2s(c)) : ('x + ' + b + ' ' + S + ' ' + n2s(c));
          return {
            q: 'Solve: ' + qTxt,
            fig: fig({k:'balance', a:{left: swap ? (b + ' + x') : ('x + ' + b), right: n2s(c), op: S}}),
            ok: 'x ' + S + ' ' + n2s(x),
            wrong: [
              { t: 'x ' + flipS(S) + ' ' + n2s(x), d: 'Adding or subtracting on both sides keeps the sign ' + S + ' — it does NOT flip.' },
              { t: 'x ' + S + ' ' + n2s(c + b), d: 'Moving the +' + b + ' to the other side SUBTRACTS it: ' + n2s(c) + ' − ' + b + ' = ' + n2s(x) + '.' },
              { t: 'x ' + flipS(S) + ' ' + n2s(c + b), d: 'Subtract ' + b + ': ' + n2s(c) + ' − ' + b + ' = ' + n2s(x) + ', and keep the sign ' + S + '.' }
            ],
            steps: [
              'Subtract ' + b + ' from both sides (the sign stays ' + S + ')',
              'x ' + S + ' ' + n2s(c) + ' − ' + b,
              'x ' + S + ' ' + n2s(x)
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(['>', '≥']), b2 = ri(2, 9), t2 = ri(4, 12), c2 = t2 - b2;
          var v2 = pick([t2 + 1, t2, t2 - 1]);
          var val2 = v2 - b2;
          var isSol = val2 > c2 || (S2 === '≥' && val2 === c2);
          var yes = 'Yes — ' + v2 + ' − ' + b2 + ' = ' + val2 + ' and ' + val2 + ' ' + S2 + ' ' + c2 + ' is true';
          var no = 'No — ' + v2 + ' − ' + b2 + ' = ' + val2 + ' and ' + val2 + ' ' + S2 + ' ' + c2 + ' is false';
          return {
            q: 'Is x = ' + v2 + ' a solution of x − ' + b2 + ' ' + S2 + ' ' + c2 + '?',
            fig: fig({k:'ineqLine', a:{min: v2 - 6, max: v2 + 6, at: v2, point: true, label: 'x = ' + v2}}),
            ok: isSol ? yes : no,
            wrong: [
              { t: isSol ? no : yes, d: 'Substitute and compare: ' + v2 + ' − ' + b2 + ' = ' + val2 + ', and ' + val2 + ' ' + S2 + ' ' + c2 + ' is ' + (isSol ? 'TRUE' : 'FALSE') + '.' },
              { t: 'Yes — any value of x is a solution', d: 'An inequality has MANY solutions, but not every number: here x must be ' + symWord(S2) + ' ' + (c2 + b2) + '.' },
              { t: 'No — inequalities never have whole-number solutions', d: 'They do! The question is only about x = ' + v2 + ': ' + val2 + ' ' + S2 + ' ' + c2 + ' is ' + (isSol ? 'true' : 'false') + '.' }
            ],
            steps: [
              'Substitute x = ' + v2 + ': ' + v2 + ' − ' + b2 + ' = ' + val2,
              'Compare: ' + val2 + ' ' + S2 + ' ' + c2 + ' → ' + (isSol ? 'true ✓' : 'false ✗'),
              (isSol ? 'So x = ' + v2 + ' IS a solution' : 'So x = ' + v2 + ' is NOT a solution')
            ]
          };
        }
        var W = shuffle([
          (function () {
            var S3 = ri(3, 8) * 5, C3 = S3 + ri(2, 8) * 5;
            return {
              q: 'Ali has saved EGP ' + S3 + '. A game costs EGP ' + C3 + '. He saves the extra money e.<br>Write and solve the inequality for e.',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'saved ' + S3 }, { label: 'needs e' }], totalLabel: 'price EGP ' + C3 } }),
              ok: 'e ≥ ' + (C3 - S3),
              ws: [
                { t: 'e ≤ ' + (C3 - S3), d: '"To afford it" means at LEAST the full price → ≥ (more saving is fine, less is not).' },
                { t: 'e ≥ ' + (C3 + S3), d: 'Subtract: ' + C3 + ' − ' + S3 + ' = ' + (C3 - S3) + ' — the savings reduce what is still needed.' },
                { t: 'e > ' + (C3 - S3), d: 'Saving exactly ' + (C3 - S3) + ' more reaches the price exactly, and that is enough → ≥.' }
              ],
              st: ['He needs the total to reach at least ' + C3 + ': ' + S3 + ' + e ≥ ' + C3, 'Subtract ' + S3 + ': e ≥ ' + C3 + ' − ' + S3, 'e ≥ ' + (C3 - S3)]
            };
          })(),
          (function () {
            var K = pick([400, 500, 600]), I = pick([130, 210, 260]);
            return {
              q: 'An elevator can carry at most ' + K + ' kg. The people inside weigh ' + I + ' kg in total.<br>How much more weight w can be added?',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'people ' + I }, { label: 'w' }], totalLabel: 'limit ' + K + ' kg' } }),
              ok: 'w ≤ ' + (K - I),
              ws: [
                { t: 'w ≥ ' + (K - I), d: '"AT MOST" sets a ceiling → ≤ (adding more would overload it).' },
                { t: 'w ≤ ' + (K + I), d: 'Subtract: ' + K + ' − ' + I + ' = ' + (K - I) + ' — the people already inside use up part of the limit.' },
                { t: 'w < ' + (K - I), d: 'Adding exactly ' + (K - I) + ' kg reaches the limit, which is allowed → ≤.' }
              ],
              st: ['At most ' + K + ' kg total: ' + I + ' + w ≤ ' + K, 'Subtract ' + I + ': w ≤ ' + K + ' − ' + I, 'w ≤ ' + (K - I) + ' kg']
            };
          })(),
          (function () {
            var B = ri(3, 8) * 3, Cap = B + ri(2, 8) * 2;
            return {
              q: 'At 9 a.m. the temperature is ' + B + ' °C. It must stay BELOW ' + Cap + ' °C.<br>Which inequality gives the allowed rise t?',
            fg: fig({ k: 'ineqLine', a: { min: B - 2, max: Cap + 2, at: Cap, dir: 'left', closed: false, label: Cap + '°' } }),
              ok: 't < ' + (Cap - B),
              ws: [
                { t: 't ≤ ' + (Cap - B), d: '"BELOW" is strict — reaching exactly ' + Cap + ' °C is not allowed → <.' },
                { t: 't > ' + (Cap - B), d: 'The rise must stay under ' + (Cap - B) + ' °C → t < ' + (Cap - B) + '.' },
                { t: 't < ' + (Cap + B), d: 'Subtract: ' + Cap + ' − ' + B + ' = ' + (Cap - B) + ' — start from the current temperature.' }
              ],
              st: [B + ' + t < ' + Cap, 'Subtract ' + B + ': t < ' + Cap + ' − ' + B, 't < ' + (Cap - B) + ' °C']
            };
          })()
        ])[0];
        return { q: W.q, ok: W.ok, wrong: W.ws, steps: W.st, fig: W.fg };
      }
    }
  });

  /* ─── 5-4 أفكار إضافية ─── */
  function t5l4A(hard) {
    var b = ri(2, hard ? 15 : 9), k = ri(5, hard ? 25 : 15);
    var ok = 'x + ' + b + ' < ' + k;
    return {
      idea: 't5l4-write',
      q: 'Write the inequality: <b>"a number x plus ' + b + ' is less than ' + k + '"</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x + ' + b + ' > ' + k, d: '"Less than" means the left side is SMALLER, so use <.' },
        { t: 'x + ' + b + ' ≤ ' + k, d: '"Less than" does not include the equal case — that would be "at most".' },
        { t: b + 'x < ' + k, d: 'Adding ' + b + ' is written as + ' + b + ', not multiplied.' }
      ], function () { return { t: 'x − ' + b + ' < ' + k, d: 'The words say "plus ' + b + '": x + ' + b + ' < ' + k + '.' }; }),
      steps: ['"A number x plus ' + b + '" → x + ' + b, '"is less than ' + k + '" → < ' + k, 'Inequality: ' + ok]
    };
  }
  function t5l4B(hard) {
    var v = ri(2, hard ? 15 : 9);
    var ok = 'The point at ' + v + ' is included';
    return {
      idea: 't5l4-endpoint',
      q: 'The graph of <b>x ≥ ' + v + '</b> has a <b>closed</b> circle at ' + v + '.<br><b>What does the closed circle mean?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The point at ' + v + ' is NOT included', d: 'A closed circle means the endpoint IS a solution of ≥.' },
        { t: 'The solution is only ' + v, d: 'The shading shows every number to one side, not just ' + v + '.' },
        { t: 'The graph stops at ' + v, d: 'The closed circle marks where the shading starts and whether ' + v + ' counts.' }
      ], function () { return { t: 'Only whole numbers are allowed', d: 'A closed circle includes ' + v + ' because the symbol is ≥.' }; }),
      steps: ['≥ means "greater than or equal to"', 'Equal to → the endpoint counts', 'So the circle at ' + v + ' is closed (filled)']
    };
  }
  function t5l4C(hard) {
    var b = ri(2, 9), k = ri(6, hard ? 20 : 14);
    var ok = 'x ≤ ' + (k - b);
    return {
      idea: 't5l4-solve',
      q: 'Solve <b>x + ' + b + ' ≤ ' + k + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≤ ' + (k + b), d: 'Subtract ' + b + ' from both sides: ' + k + ' − ' + b + ' = ' + (k - b) + '.' },
        { t: 'x ≥ ' + (k - b), d: 'Adding and subtracting never flip the inequality symbol.' },
        { t: 'x ≤ ' + k, d: 'The + ' + b + ' must be removed: subtract ' + b + '.' }
      ], function () { return { t: 'x ≤ ' + (k - b + 1), d: 'x ≤ ' + k + ' − ' + b + ' = ' + (k - b) + '.' }; }),
      steps: ['Subtract ' + b + ' from both sides', 'x ≤ ' + k + ' − ' + b, 'x ≤ ' + (k - b)]
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l4A, t5l4B, t5l4C]);

  /* ═══════════ 5-5 Solve Inequalities Using Multiplication or Division ═══════════ */
  T5.lessons.push({
    id: 't5l5', code: '5-5', video: 'AgMOaRh98-k', title: 'Solve Inequalities Using Multiplication or Division',
    sub: 'Flip the sign when you multiply or divide by a negative',
    calc: false,
    hintA: '🧭 Multiply or divide both sides by the same number. If that number is negative, the inequality sign turns around.',
    hintB: '👣 Why turn it? 2 < 5, but −2 > −5. Multiplying by a negative reverses the order. Always ask: did I use a negative?',
    hintC: '🗺️ Divide both sides, then ask: was the number negative? If yes, turn the sign: −3x > 12 → x < −4.',
    guide: {
      key: 'Multiply or divide both sides by the same number. If that number is negative, turn the sign around: −2x > 6, so x < −3.',
      fig: fig({k:'table', a:{head:['multiply / divide by','sign'], rows:[['positive number','stays the same'],['negative number','flips']], colw:160, hi:['1,1'], light:true}}),
      rules: [
        { h: 'POSITIVE NUMBER', b: '3x < 12 → x < 4 (keep the sign)' },
        { h: 'NEGATIVE NUMBER', b: '−2x < 12 → x > −6 (TURN the sign around)' },
        { h: 'WHY FLIP?', b: '2 < 5 but (−1)(2) > (−1)(5) — order reverses' },
        { h: 'ALWAYS ASK', b: 'did I multiply or divide by a negative? If yes, FLIP' }
      ],
      steps: [
        'Undo the multiply or the divide by doing the same thing to both sides, as you would with an equation.',
        'Before you write the answer, look at the number you just divided or multiplied by.',
        'If that number was positive, keep the sign exactly as it is.',
        'If that number was negative, turn the sign around: less than becomes greater than, and greater than becomes less than.',
        'See why it has to flip: 2 is less than 5, but multiplying both by −1 gives −2 and −5, and −2 is greater than −5.',
        'Graph the answer and check one number from the shaded part, because the check catches a forgotten flip.',
      ],
      ex: [
        { t: '−3x > 12', s: [
          'The letter is multiplied by −3, so divide both sides by −3.',
          'The number you divided by is negative, so the sign flips: > becomes <.',
          'That gives x < −4.',
          'Graph it: an open circle at −4, shaded to the left.',
          'Check with a number from the shaded part: x = −5 gives −3 × (−5) = 15, and 15 is greater than 12.',
        ] },
        { t: 'x/3 < 2', s: [
          'The letter is divided by 3, so multiply both sides by 3.',
          'The number you multiplied by is positive, so the sign stays as it is.',
          'That gives x < 6.',
          'Graph it: an open circle at 6, shaded to the left.',
          'Check with a number from the shaded part: x = 0 gives 0 ÷ 3 = 0, and 0 is less than 2.',
        ] },
      ],
      try: ['5x > 30', 'n/2 ≤ 4', '−4y ≥ 16'],
      tryAns: ['x > 6', 'n ≤ 8', 'y ≤ −4']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 9), x = ri(2, 9), c = a * x;
          return {
            q: 'Solve: ' + a + 'x ' + S + ' ' + c,
            fig: fig({k:'balance', a:{left: a + 'x', right: String(c), op: S}}),
            ok: 'x ' + S + ' ' + x,
            wrong: [
              { t: 'x ' + flipS(S) + ' ' + x, d: 'Dividing by the POSITIVE ' + a + ' keeps the sign ' + S + ' — no flip here.' },
              { t: 'x ' + S + ' ' + c, d: 'Divide both sides: ' + c + ' ÷ ' + a + ' = ' + x + '.' },
              { t: 'x ' + flipS(S) + ' ' + c, d: 'Divide ' + c + ' ÷ ' + a + ' = ' + x + ' and keep the sign ' + S + '.' }
            ],
            steps: [
              'Divide both sides by ' + a + ' (positive → the sign stays ' + S + ')',
              'x ' + S + ' ' + c + ' ÷ ' + a,
              'x ' + S + ' ' + x
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(SYMS), d2 = ri(2, 6), k2 = ri(2, 9), x2 = d2 * k2;
          return {
            q: 'Solve: x/' + d2 + ' ' + S2 + ' ' + k2,
            fig: fig({k:'balance', a:{left: 'x/' + d2, right: String(k2), op: S2}}),
            ok: 'x ' + S2 + ' ' + x2,
            wrong: [
              { t: 'x ' + S2 + ' ' + k2, d: 'You stopped at x/' + d2 + ' — MULTIPLY both sides by ' + d2 + ': ' + k2 + ' × ' + d2 + ' = ' + x2 + '.' },
              { t: 'x ' + flipS(S2) + ' ' + x2, d: 'Multiplying by the POSITIVE ' + d2 + ' keeps the sign ' + S2 + '.' },
              { t: 'x ' + flipS(S2) + ' ' + k2, d: 'Multiply ' + k2 + ' × ' + d2 + ' = ' + x2 + ' and keep the sign ' + S2 + '.' }
            ],
            steps: [
              'Multiply both sides by ' + d2 + ' (positive → the sign stays ' + S2 + ')',
              'x ' + S2 + ' ' + k2 + ' × ' + d2,
              'x ' + S2 + ' ' + x2
            ]
          };
        }
        var a3 = ri(2, 5), m3 = ri(2, 6), c3 = a3 * m3;
        return {
          q: 'Solve: −' + a3 + 'x < ' + c3,
          fig: fig({k:'balance', a:{left: '−' + a3 + 'x', right: String(c3), op: '<'}}),
          ok: 'x > −' + m3,
          wrong: [
            { t: 'x < −' + m3, d: 'Dividing by the NEGATIVE −' + a3 + ' FLIPS the sign: < becomes >.' },
            { t: 'x > ' + m3, d: 'Divide first: ' + c3 + ' ÷ (−' + a3 + ') = −' + m3 + ' — the value keeps the negative sign.' },
            { t: 'x < ' + m3, d: 'Divide ' + c3 + ' ÷ (−' + a3 + ') = −' + m3 + ', and FLIP < to >: x > −' + m3 + '.' }
          ],
          steps: [
            'Divide both sides by −' + a3,
            'Negative divisor → TURN the sign around: < becomes >',
            'x > ' + c3 + ' ÷ (−' + a3 + ') = −' + m3
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 5), m = ri(2, 9), c = a * m;
          return {
            q: 'Solve: −' + a + 'x ' + S + ' ' + c,
            fig: fig({k:'balance', a:{left: '−' + a + 'x', right: String(c), op: S}}),
            ok: 'x ' + flipS(S) + ' −' + m,
            wrong: [
              { t: 'x ' + S + ' −' + m, d: 'Dividing by the NEGATIVE −' + a + ' requires a FLIP: ' + S + ' becomes ' + flipS(S) + '.' },
              { t: 'x ' + flipS(S) + ' ' + m, d: 'Divide ' + c + ' ÷ (−' + a + ') = −' + m + ' — the negative sign stays with the number.' },
              { t: 'x ' + S + ' ' + m, d: 'Divide ' + c + ' ÷ (−' + a + ') = −' + m + ' AND flip ' + S + ' → ' + flipS(S) + '.' }
            ],
            steps: [
              'Divide both sides by −' + a,
              'Negative divisor → FLIP: ' + S + ' becomes ' + flipS(S),
              'x ' + flipS(S) + ' ' + c + ' ÷ (−' + a + ') = −' + m
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(SYMS), d2 = ri(2, 6), k2 = ri(2, 9), big2 = d2 * k2;
          return {
            q: 'Solve: −x/' + d2 + ' ' + S2 + ' ' + k2,
            fig: fig({k:'balance', a:{left: '−x/' + d2, right: String(k2), op: S2}}),
            ok: 'x ' + flipS(S2) + ' −' + big2,
            wrong: [
              { t: 'x ' + S2 + ' −' + big2, d: 'Multiplying by the NEGATIVE −' + d2 + ' requires a FLIP: ' + S2 + ' becomes ' + flipS(S2) + '.' },
              { t: 'x ' + flipS(S2) + ' ' + big2, d: 'Multiply ' + k2 + ' × ' + d2 + ' = ' + big2 + ' — the negative stays: −' + big2 + '.' },
              { t: 'x ' + flipS(S2) + ' −' + k2, d: 'Multiply BOTH sides by ' + d2 + ': ' + k2 + ' × ' + d2 + ' = ' + big2 + ', and flip ' + S2 + ' → ' + flipS(S2) + '.' }
            ],
            steps: [
              'Multiply both sides by −' + d2,
              'Negative multiplier → FLIP: ' + S2 + ' becomes ' + flipS(S2),
              'x ' + flipS(S2) + ' −(' + k2 + ' × ' + d2 + ') = −' + big2
            ]
          };
        }
        if (mode === 3) {
          var a3 = ri(2, 5), m3 = ri(2, 9), c3 = a3 * m3;
          var name3 = pick(['Karim', 'Nour', 'Omar', 'Dina', 'Salma']);
          return {
            q: name3 + ' solved −' + a3 + 'x > ' + c3 + ' and wrote "x > −' + m3 + '".<br>What is the correct solution?',
            fig: fig({k:'balance', a:{left: '−' + a3 + 'x', right: String(c3), op: '>'}}),
            ok: 'x < −' + m3,
            wrong: [
              { t: 'x > −' + m3, d: 'That is ' + name3 + '\'s answer — dividing by the negative −' + a3 + ' REQUIRES a flip: > becomes <.' },
              { t: 'x < ' + m3, d: 'The division is right (' + c3 + ' ÷ (−' + a3 + ') = −' + m3 + ') — only the sign must flip to <.' },
              { t: 'x > ' + m3, d: 'Divide ' + c3 + ' ÷ (−' + a3 + ') = −' + m3 + ' and flip > to <: x < −' + m3 + '.' }
            ],
            steps: [
              'Divide both sides by −' + a3 + ': ' + c3 + ' ÷ (−' + a3 + ') = −' + m3,
              'Negative divisor → FLIP > to <',
              'x < −' + m3 + ' · Check x = −' + (m3 + 1) + ': −' + a3 + '(−' + (m3 + 1) + ') = ' + (a3 * (m3 + 1)) + ' > ' + c3 + ' ✓'
            ]
          };
        }
        var W = shuffle([
          (function () {
            var p = ri(2, 6) * 5, n = ri(3, 9), M = p * n;
            return {
              q: 'Each ticket costs EGP ' + p + '. Mona has EGP ' + M + '. How many tickets t can she buy?',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'tickets × ' + p, w: n }, { label: 'spare', w: 1 }], totalLabel: 'EGP ' + M } }),
              ok: 't ≤ ' + n,
              ws: [
                { t: 't ≥ ' + n, d: '"Can buy" sets a maximum → ≤ (fewer is fine, more is not affordable).' },
                { t: 't < ' + n, d: 'Buying exactly ' + n + ' tickets costs exactly EGP ' + M + ' — that is allowed → ≤.' },
                { t: 't ≤ ' + (n + 1), d: 'Divide: ' + M + ' ÷ ' + p + ' = ' + n + ' — not one ticket more.' }
              ],
              st: [p + 't ≤ ' + M, 'Divide by ' + p + ' (positive → sign stays): t ≤ ' + M + ' ÷ ' + p, 't ≤ ' + n + ' tickets']
            };
          })(),
          (function () {
            var w = pick([0.5, 1.5, 2.5]), n = ri(3, 8), cap = w * n;
            var wtxt = (w === 0.5 ? '0.5' : (w === 1.5 ? '1.5' : '2.5'));
            var capTxt = (w === 0.5 ? n / 2 : (w === 1.5 ? n * 1.5 : n * 2.5));
            return {
              q: 'A bag can hold at most ' + capTxt + ' kg. Each book weighs ' + wtxt + ' kg. How many books b fit?',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'books × ' + wtxt, w: n }, { label: 'space', w: 1 }], totalLabel: capTxt + ' kg' } }),
              ok: 'b ≤ ' + n,
              ws: [
                { t: 'b ≥ ' + n, d: '"At most" sets a maximum → ≤.' },
                { t: 'b < ' + n, d: 'Exactly ' + n + ' books weigh exactly ' + capTxt + ' kg — allowed → ≤.' },
                { t: 'b ≤ ' + (n + 1), d: 'Divide: ' + capTxt + ' ÷ ' + wtxt + ' = ' + n + ' — check: ' + (n + 1) + ' × ' + wtxt + ' = ' + ((n + 1) * w) + ' kg > ' + capTxt + ' kg.' }
              ],
              st: [wtxt + 'b ≤ ' + capTxt, 'Divide by ' + wtxt + ': b ≤ ' + capTxt + ' ÷ ' + wtxt, 'b ≤ ' + n + ' books']
            };
          })(),
          (function () {
            var a = ri(2, 4), m = ri(4, 9), depth = a * m;
            return {
              q: 'A diver\'s depth after m minutes is −' + a + 'm meters. The diver is at least ' + depth + ' m deep when −' + a + 'm ≤ −' + depth + '. Solve.',
            fg: fig({ k: 'ineqLine', a: { min: -depth - 2, max: 2, at: -depth, dir: 'left', closed: true, label: '−' + depth + ' m' } }),
              ok: 'm ≥ ' + m,
              ws: [
                { t: 'm ≤ ' + m, d: 'Dividing by the NEGATIVE −' + a + ' flips ≤ to ≥.' },
                { t: 'm ≥ ' + (-m), d: 'Divide −' + depth + ' ÷ (−' + a + ') = +' + m + ' — the double negative gives a positive.' },
                { t: 'm ≤ ' + (-m), d: 'Divide −' + depth + ' ÷ (−' + a + ') = ' + m + ' and FLIP ≤ to ≥: m ≥ ' + m + '.' }
              ],
              st: ['−' + a + 'm ≤ −' + depth, 'Divide by −' + a + ' → FLIP: m ≥ ' + depth + ' ÷ ' + a, 'm ≥ ' + m + ' minutes (deeper takes longer)']
            };
          })(),
          (function () {
            var f = ri(3, 6), E = ri(2, 6) * 5, tot = f * E;
            return {
              q: f + ' friends share the cost c of a trip equally. Each pays at most EGP ' + E + ': c/' + f + ' ≤ ' + E + '. What is the maximum cost of the trip?',
            fg: fig({ k: 'table', a: { head: ['people', 'each pays', 'cost c'], rows: [[String(f), 'EGP ' + E, '?']], hi: ['0,2'] } }),
              ok: 'c ≤ ' + tot,
              ws: [
                { t: 'c ≤ ' + (E + f), d: 'Multiply: ' + E + ' × ' + f + ' = ' + tot + ' — the whole cost is shared.' },
                { t: 'c ≥ ' + tot, d: '"At most" gives a ceiling → ≤.' },
                { t: 'c < ' + tot, d: 'A trip costing exactly EGP ' + tot + ' splits into ' + f + ' × ' + E + ' — allowed → ≤.' }
              ],
              st: ['c/' + f + ' ≤ ' + E, 'Multiply both sides by ' + f + ' (positive → sign stays)', 'c ≤ ' + tot + ' EGP']
            };
          })()
        ])[0];
        return { q: W.q, ok: W.ok, wrong: W.ws, steps: W.st, fig: W.fg };
      }
    }
  });

  /* ─── 5-5 أفكار إضافية ─── */
  function t5l5A(hard) {
    var a = ri(2, 9);
    var ok = 'The inequality sign flips';
    return {
      idea: 't5l5-flip',
      q: 'You divide both sides of <b>−' + a + 'x < ' + (a * 4) + '</b> by <b>−' + a + '</b>.<br><b>What happens to the inequality sign?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The inequality sign stays the same', d: 'Dividing by a NEGATIVE number always turns the sign around: −' + a + 'x < ' + (a * 4) + ' → x > −4.' },
        { t: 'The inequality becomes an equation', d: 'It stays an inequality, but the direction changes.' },
        { t: 'Both sides become negative', d: 'The sign of the numbers is separate from flipping the symbol.' }
      ], function () { return { t: 'The inequality sign flips only for addition', d: 'Addition never turns it around; multiplying or dividing by a negative number does.' }; }),
      steps: ['Divide by −' + a + ': x ? −4', 'Dividing by a negative turns the symbol around', 'x > −4']
    };
  }
  function t5l5B(hard) {
    var v = ri(-12, 12);
    if (v === 0) v = 4;
    var S = pick(['<', '>', '≤', '≥']);
    var right = (S === '>' || S === '≥');
    var closed = (S === '≥' || S === '≤');
    var ok = 'To the ' + (right ? 'right' : 'left') + ' of ' + n2s(v) + ', ' + (closed ? 'closed' : 'open') + ' circle';
    return {
      idea: 't5l5-graph',
      q: 'The solution is <b>x ' + S + ' ' + n2s(v) + '</b>.<br><b>How is it graphed on a number line?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'To the ' + (right ? 'left' : 'right') + ' of ' + n2s(v) + ', ' + (closed ? 'closed' : 'open') + ' circle', d: 'x ' + S + ' ' + n2s(v) + ' covers the numbers ' + (right ? 'BIGGER' : 'SMALLER') + ' than ' + n2s(v) + ', so shade ' + (right ? 'right' : 'left') + '.' },
        { t: 'To the ' + (right ? 'right' : 'left') + ' of ' + n2s(v) + ', ' + (closed ? 'open' : 'closed') + ' circle', d: (closed ? 'The sign ' + S + ' INCLUDES ' + n2s(v) + ', so the circle is closed.' : 'The sign ' + S + ' does NOT include ' + n2s(v) + ', so the circle is open.') },
        { t: 'Only the point ' + n2s(v), d: 'An inequality covers a whole range, not a single point.' }
      ], function () { return { t: 'To the ' + (right ? 'right' : 'left') + ' of ' + n2s(v) + ', ' + (closed ? 'closed' : 'open') + ' circle', d: 'Shade ' + (right ? 'right' : 'left') + ' with a ' + (closed ? 'closed' : 'open') + ' circle at ' + n2s(v) + '.' }; }),
      steps: [S + ' means ' + (right ? 'greater' : 'less') + (closed ? ' than or equal' : ' than'), (right ? 'Greater' : 'Less') + ' → shade to the ' + (right ? 'right' : 'left'), (closed ? 'The endpoint is included → closed circle' : 'The endpoint is not included → open circle') + ' at ' + n2s(v)]
    };
  }
  function t5l5C(hard) {
    var a = ri(2, 9), v = ri(2, hard ? 12 : 8);
    var neg = Math.random() < 0.5;
    var sol = neg ? -v : v;
    var ok = 'x ' + (neg ? '<' : '>') + ' ' + n2s(sol);
    return {
      idea: 't5l5-solve',
      q: 'Solve <b>' + (neg ? '−' : '') + a + 'x > ' + (neg ? a * v : a * v) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ' + (neg ? '>' : '<') + ' ' + n2s(sol), d: (neg ? 'Dividing by a negative FLIPS the sign.' : 'Dividing by a positive keeps the sign: > stays >.') },
        { t: 'x ' + (neg ? '<' : '>') + ' ' + n2s(-sol), d: 'Divide both sides by ' + (neg ? '−' : '') + a + ': the number is ' + n2s(sol) + '.' },
        { t: 'x ' + (neg ? '<' : '>') + ' ' + n2s(sol * 2), d: 'Divide by ' + (neg ? '−' : '') + a + ' exactly: ' + (neg ? a * v : a * v) + ' ÷ ' + (neg ? '−' : '') + a + ' = ' + n2s(sol) + '.' }
      ], function () { return { t: 'x ' + (neg ? '>' : '<') + ' ' + n2s(sol + 1), d: 'The answer is x ' + (neg ? '<' : '>') + ' ' + n2s(sol) + '.' }; }),
      steps: ['Divide both sides by ' + (neg ? '−' : '') + a, neg ? 'Dividing by a negative turns the sign around' : 'Dividing by a positive keeps the sign', 'x ' + (neg ? '<' : '>') + ' ' + n2s(sol)]
    };
  }
  function t5l5D(hard) {
    var a = ri(2, 9), v = ri(-9, 9);
    if (v === 0) v = 3;
    var S = pick(['<', '>', '≤', '≥']);
    var c = a * ri(2, hard ? 9 : 6);
    var lhs = a * v;
    var test = (S === '<') ? (lhs < c) : (S === '>') ? (lhs > c) : (S === '≤') ? (lhs <= c) : (lhs >= c);
    var okTxt = (test ? 'Yes' : 'No') + ' — ' + a + ' × ' + n2s(v) + ' = ' + n2s(lhs) + ', and ' + n2s(lhs) + ' ' + S + ' ' + c + ' is ' + (test ? 'true' : 'false');
    return {
      idea: 't5l5-check',
      q: 'Is <b>x = ' + n2s(v) + '</b> a solution of <b>' + a + 'x ' + S + ' ' + c + '</b>?',
      ok: okTxt,
      wrong: fill3(okTxt, [
        { t: (test ? 'No' : 'Yes') + ' — that is what solving the inequality gives', d: 'Solving gives a whole range of solutions. This question only asks whether one value fits, so substitute it and compare.' },
        { t: 'You cannot tell without solving the inequality first', d: 'A single value is easy to test: substitute it and compare.' },
        { t: (test ? 'No' : 'Yes') + ' — because ' + a + ' and ' + n2s(v) + ' have different signs', d: 'The signs do not decide it; only the comparison of ' + n2s(lhs) + ' with ' + c + ' does.' }
      ], function () { return { t: (test ? 'No' : 'Yes'), d: 'Substitute: ' + a + ' × ' + n2s(v) + ' = ' + n2s(lhs) + '.' }; }),
      steps: ['Substitute x = ' + n2s(v) + ': ' + a + ' × ' + n2s(v) + ' = ' + n2s(lhs), 'Compare ' + n2s(lhs) + ' with ' + c, n2s(lhs) + ' ' + S + ' ' + c + ' is ' + (test ? 'true' : 'false') + ', so x = ' + n2s(v) + ' is ' + (test ? 'a' : 'not a') + ' solution']
    };
  }
  function t5l5E(hard) {
    var a = ri(2, 9), c = a * ri(2, hard ? 12 : 8);
    var ok = a + 'n ≤ ' + c;
    return {
      idea: 't5l5-write',
      q: 'A box holds at most <b>' + c + ' pens</b>. Each pack adds <b>' + a + ' pens</b>.<br><b>Which inequality gives the number of packs n that still fit?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'n ≥ ' + c, d: '"At most" is a maximum, so the total must stay below ' + c + ': use ≤.' },
        { t: 'n + ' + a + ' ≤ ' + c, d: 'Each pack adds ' + a + ' pens, so ' + a + ' multiplies n: ' + a + 'n.' },
        { t: a + 'n < ' + c, d: 'Filling the box exactly to ' + c + ' pens is allowed, so the sign is ≤, not <.' }
      ], function () { return { t: a + 'n ≤ ' + (c + a), d: 'The most pens is ' + c + ', and each pack is ' + a + ' pens: ' + a + 'n ≤ ' + c + '.' }; }),
      steps: ['Each pack adds ' + a + ' pens, so n packs give ' + a + 'n pens', '"At most ' + c + '" means the total cannot pass ' + c + ', and may equal it', 'Inequality: ' + a + 'n ≤ ' + c, 'Divide by ' + a + ': n ≤ ' + (c / a) + ' packs']
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l5A, t5l5B, t5l5C, t5l5D, t5l5E]);

  /* ═══════════ 5-6 Solve Two-Step Inequalities ═══════════ */
  T5.lessons.push({
    id: 't5l6', code: '5-6', video: '8VJsVi07d0U', title: 'Solve Two-Step Inequalities',
    sub: 'Undo + / − first, then × / ÷',
    calc: false,
    hintA: '🧭 Solve it like a two-step equation: undo the + or − first, then the × or ÷. If you multiply or divide by a negative, turn the sign.',
    hintB: '👣 < or > → open circle ○ · ≤ or ≥ → filled circle ●. Test one value from your answer to check the shading.',
    hintC: '🗺️ 2x + 3 > 11 → 2x > 8 → x > 4. Turn the sign only if you multiply or divide by a negative.',
    guide: {
      key: 'Solve a two-step inequality like a two-step equation: undo + or − first, then × or ÷. Turn the sign around only when you multiply or divide by a negative number.',
      fig: fig({k:'balance', a:{left:'2x + 1', right:'9', op:'<', light:true}}),
      rules: [
        { h: 'STEP ORDER', b: '2x + 3 > 11 → 2x > 8 → x > 4' },
        { h: 'FLIP RULE', b: '−4x + 5 < 21 → −4x < 16 → x > −4' },
        { h: 'OPEN / CLOSED', b: '< or > → open circle ○ · ≤ or ≥ → closed circle ●' },
        { h: 'CHECK', b: 'test one value from the shaded part' }
      ],
      steps: [
        'Read the inequality and find the two operations acting on the letter, exactly as you would in a two-step equation.',
        'Undo the plus or the minus first, on both sides, because it sits furthest from the letter.',
        'Write down what is left, then undo the multiply or the divide on both sides.',
        'Before you write the answer, check the number you divided by.',
        'If it was negative, flip the inequality sign.',
        'To graph, use an open circle for < or > and a closed circle for ≤ or ≥, then shade towards the side that fits.',
        'Check with one number from the shaded part, because that tells you in one line whether the shading is on the right side.',
      ],
      ex: [
        { t: '2x + 3 > 11', s: [
          'Undo the plus first: subtract 3 from both sides, so 2x > 8.',
          'Now undo the multiply: divide both sides by 2. The 2 is positive, so the sign stays.',
          'That gives x > 4.',
          'Graph it: an open circle at 4, shaded to the right.',
          'Check with x = 5: 2(5) + 3 = 13, and 13 is greater than 11.',
        ] },
        { t: '−4x + 5 < 21', s: [
          'Undo the plus first: subtract 5 from both sides, so −4x < 16.',
          'Now undo the multiply: divide both sides by −4.',
          'The number you divided by is negative, so the sign flips: < becomes >.',
          'That gives x > −4.',
          'Graph it: an open circle at −4, shaded to the right.',
          'Check with x = 0, which is in the shaded part: −4(0) + 5 = 5, and 5 is less than 21.',
        ] },
      ],
      try: ['3x − 2 ≥ 10', 'y/2 + 4 < 7', '−2n + 3 ≤ 9'],
      tryAns: ['x ≥ 4', 'y < 6', 'n ≥ −3']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 6), x = ri(2, 9), b = ri(2, 9), c = a * x + b;
          return {
            q: 'Solve: ' + a + 'x + ' + b + ' ' + S + ' ' + c,
            fig: fig({k:'balance', a:{left: a + 'x + ' + b, right: String(c), op: S}}),
            ok: 'x ' + S + ' ' + x,
            wrong: fill3('x ' + S + ' ' + x, ineqWs(x, S, x + 1,
              'Dividing by the POSITIVE ' + a + ' keeps the sign ' + S + ' — no flip.',
              'Undo +' + b + ' first: ' + c + ' − ' + b + ' = ' + (a * x) + ', then divide by ' + a + ' → ' + x + '.'),
              function () { return { t: 'x ' + S + ' ' + (x - 1), d: 'Check x = ' + (x - 1) + ': ' + a + '(' + (x - 1) + ') + ' + b + ' = ' + (a * (x - 1) + b) + ' — is it ' + S + ' ' + c + '? Use the steps: subtract ' + b + ', divide by ' + a + '.' }; }),
            steps: [
              'Subtract ' + b + ': ' + a + 'x ' + S + ' ' + (a * x),
              'Divide by ' + a + ' (positive → the sign stays ' + S + ')',
              'x ' + S + ' ' + x
            ]
          };
        }
        var S2 = pick(SYMS), d2 = ri(2, 5), k2 = ri(2, 9), b2 = ri(2, 9), c2 = k2 + b2, x2 = d2 * k2;
        return {
          q: 'Solve: x/' + d2 + ' + ' + b2 + ' ' + S2 + ' ' + c2,
          fig: fig({k:'balance', a:{left: 'x/' + d2 + ' + ' + b2, right: String(c2), op: S2}}),
          ok: 'x ' + S2 + ' ' + x2,
          wrong: fill3('x ' + S2 + ' ' + x2, [
            { t: 'x ' + S2 + ' ' + k2, d: 'After x/' + d2 + ' = ' + k2 + ', MULTIPLY by ' + d2 + ': x = ' + x2 + '.' },
            { t: 'x ' + flipS(S2) + ' ' + x2, d: 'Multiplying by the POSITIVE ' + d2 + ' keeps the sign ' + S2 + '.' },
            { t: 'x ' + flipS(S2) + ' ' + k2, d: 'Undo +' + b2 + ' → x/' + d2 + ' = ' + k2 + ', then × ' + d2 + ' = ' + x2 + ', sign stays ' + S2 + '.' }
          ], function () { return { t: 'x ' + S2 + ' ' + (x2 + d2), d: 'Check x = ' + (x2 + d2) + ': (' + (x2 + d2) + ')/' + d2 + ' + ' + b2 + ' = ' + (k2 + 1 + b2) + ' ' + S2 + ' ' + c2 + '? Redo: subtract ' + b2 + ', multiply by ' + d2 + '.' }; }),
          steps: [
            'Subtract ' + b2 + ': x/' + d2 + ' ' + S2 + ' ' + k2,
            'Multiply by ' + d2 + ' (positive → the sign stays ' + S2 + ')',
            'x ' + S2 + ' ' + x2
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 5), X = -ri(2, 9), b = ri(2, 9), c = b - a * X;
          return {
            q: 'Solve: −' + a + 'x + ' + b + ' ' + S + ' ' + c,
            fig: fig({k:'balance', a:{left: '−' + a + 'x + ' + b, right: String(c), op: S}}),
            ok: 'x ' + flipS(S) + ' ' + n2s(X),
            wrong: [
              { t: 'x ' + S + ' ' + n2s(X), d: 'Dividing by the NEGATIVE −' + a + ' requires a FLIP: ' + S + ' becomes ' + flipS(S) + '.' },
              { t: 'x ' + flipS(S) + ' ' + n2s(-X), d: 'Undo +' + b + ': −' + a + 'x ' + S + ' ' + (c - b) + '. Then ' + (c - b) + ' ÷ (−' + a + ') = ' + n2s(X) + '.' },
              { t: 'x ' + S + ' ' + n2s(-X), d: 'Undo +' + b + ' → ' + (c - b) + ' ÷ (−' + a + ') = ' + n2s(X) + ' AND flip ' + S + ' → ' + flipS(S) + '.' }
            ],
            steps: [
              'Subtract ' + b + ': −' + a + 'x ' + S + ' ' + (c - b),
              'Divide by −' + a + ' → FLIP: ' + S + ' becomes ' + flipS(S),
              'x ' + flipS(S) + ' ' + n2s(X)
            ]
          };
        }
        if (mode === 2) {
          var a2 = ri(3, 7), b2 = ri(2, 9), x2 = ri(2, 9), c2 = a2 * x2 + b2;
          return {
            q: 'Complete the steps: ' + a2 + 'x + ' + b2 + ' ≥ ' + c2 + ' → ' + a2 + 'x ≥ ____ → x ≥ ____',
            fig: fig({k:'balance', a:{left: a2 + 'x + ' + b2, right: String(c2), op: '≥'}}),
            ok: (c2 - b2) + ' , ' + x2,
            wrong: fill3((c2 - b2) + ' , ' + x2, [
              { t: (c2 + b2) + ' , ' + (x2 + 2), d: 'Subtract ' + b2 + ' (not add): ' + c2 + ' − ' + b2 + ' = ' + (c2 - b2) + ' — then ÷ ' + a2 + '.' },
              { t: (c2 - b2) + ' , ' + (x2 + 1), d: 'Divide ' + (c2 - b2) + ' ÷ ' + a2 + ' = ' + x2 + '.' },
              { t: c2 + ' , ' + x2, d: 'The +' + b2 + ' moves FIRST: ' + a2 + 'x ≥ ' + c2 + ' − ' + b2 + ' = ' + (c2 - b2) + '.' }
            ], function () { return { t: (c2 - b2) + ' , ' + (x2 + 2), d: 'Subtract ' + b2 + ' first, then divide by ' + a2 + '.' }; }),
            steps: [
              'Subtract ' + b2 + ': ' + a2 + 'x ≥ ' + c2 + ' − ' + b2 + ' = ' + (c2 - b2),
              'Divide by ' + a2 + ': x ≥ ' + (c2 - b2) + ' ÷ ' + a2,
              'x ≥ ' + x2
            ]
          };
        }
        if (mode === 3) {
          var a3 = ri(3, 6), x3 = ri(2, 9), b3 = ri(2, 9), c3 = a3 * x3 + b3;
          return {
            q: 'Describe the graph of the solution of ' + a3 + 'x + ' + b3 + ' > ' + c3 + '.',
            fig: fig({k:'balance', a:{left: a3 + 'x + ' + b3, right: String(c3), op: '>'}}),
            ok: 'Open circle at ' + x3 + ', shade right',
            wrong: [
              { t: 'Closed circle at ' + x3 + ', shade right', d: 'The solution is x > ' + x3 + ' — a STRICT inequality gets an OPEN circle ○.' },
              { t: 'Open circle at ' + x3 + ', shade left', d: 'The solutions are GREATER than ' + x3 + ' → shade to the RIGHT.' },
              { t: 'Closed circle at ' + c3 + ', shade right', d: 'The circle goes at the solution boundary x = ' + x3 + ' (after solving) — not at the ' + c3 + ' from the question.' }
            ],
            steps: [
              'Solve: ' + a3 + 'x > ' + (c3 - b3) + ' → x > ' + x3,
              '> is strict → OPEN circle at ' + x3,
              'Solutions greater than ' + x3 + ' → shade right'
            ]
          };
        }
        var W = shuffle([
          (function () {
            var B = ri(2, 5) * 2, R = ri(2, 5), k = ri(3, 9), T = B + R * k;
            return {
              q: 'A taxi charges EGP ' + B + ' plus EGP ' + R + ' per km. Mona has EGP ' + T + ' for the trip.<br>How far can she travel? (k = km)',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'base ' + B }, { label: 'km × ' + R }], totalLabel: 'EGP ' + T } }),
              ok: 'k ≤ ' + k,
              ws: [
                { t: 'k ≥ ' + k, d: '"Can afford" sets a maximum distance → ≤.' },
                { t: 'k < ' + k, d: 'A trip of exactly ' + k + ' km costs exactly EGP ' + T + ' — allowed → ≤.' },
                { t: 'k ≤ ' + (k + 1), d: 'Solve: ' + T + ' − ' + B + ' = ' + (T - B) + ', then ÷ ' + R + ' = ' + k + ' km — one km more would cost EGP ' + (T + R) + '.' }
              ],
              st: [B + ' + ' + R + 'k ≤ ' + T, 'Subtract ' + B + ': ' + R + 'k ≤ ' + (T - B), 'Divide by ' + R + ': k ≤ ' + k + ' km']
            };
          })(),
          (function () {
            var H = ri(6, 10) * 10, Bg = ri(2, 4) * 10, R = ri(2, 7), p = ri(3, 8), T = Bg + R * p;
            var money = (Bg + R * p <= H) ? H : Bg + R * p;
            var left = money - Bg, pens = Math.floor(left / R);
            return {
              q: 'Layla has EGP ' + money + '. She buys a bag for EGP ' + Bg + ' and pens at EGP ' + R + ' each.<br>How many pens p can she buy?',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'bag ' + Bg }, { label: 'pens × ' + R }], totalLabel: 'EGP ' + money } }),
              ok: 'p ≤ ' + pens,
              ws: [
                { t: 'p ≥ ' + pens, d: '"Can buy" sets a maximum → ≤.' },
                { t: 'p ≤ ' + (pens + 1), d: 'Solve: ' + money + ' − ' + Bg + ' = ' + left + ', then ÷ ' + R + ' = ' + pens + ' — check: ' + (pens + 1) + ' pens cost EGP ' + (R * (pens + 1)) + ' > ' + left + '.' },
                { t: 'p < ' + pens, d: 'Exactly ' + pens + ' pens cost EGP ' + (R * pens) + ' ≤ ' + left + ' — allowed → ≤.' }
              ],
              st: [Bg + ' + ' + R + 'p ≤ ' + money, 'Subtract ' + Bg + ': ' + R + 'p ≤ ' + left, 'Divide by ' + R + ': p ≤ ' + pens]
            };
          })(),
          (function () {
            var V = ri(8, 12) * 50, R = ri(2, 5) * 10;
            var n = Math.floor((V - 50) / R);
            if (n > 12) n = 12;
            if (n < 2) n = 2;
            var W = V - R * n;
            return {
              q: 'A pool holds ' + V + ' L and drains ' + R + ' L every minute. After t minutes it holds less than ' + W + ' L:<br>' + V + ' − ' + R + 't < ' + W + '. Solve for t.',
            fg: fig({ k: 'table', a: { head: ['start', 'drains each minute', 'after t min'], rows: [[V + ' L', R + ' L', '< ' + W + ' L']], hi: ['0,2'] } }),
              ok: 't > ' + n,
              ws: [
                { t: 't < ' + n, d: 'Moving the numbers gives −' + R + 't < ' + n2s(W - V) + ' — dividing by the negative −' + R + ' FLIPS the sign.' },
                { t: 't > ' + (V - W), d: 'Subtract and divide: ' + V + ' − ' + W + ' = ' + (V - W) + ', then ÷ ' + R + ' = ' + n + '.' },
                { t: 't < ' + (V - W), d: 'Compute ' + (V - W) + ' ÷ ' + R + ' = ' + n + ' and remember the FLIP (dividing by −' + R + '): t > ' + n + '.' }
              ],
              st: [V + ' − ' + R + 't < ' + W, 'Subtract ' + V + ': −' + R + 't < ' + n2s(W - V), 'Divide by −' + R + ' → FLIP: t > ' + n + ' minutes']
            };
          })()
        ])[0];
        return { q: W.q, ok: W.ok, wrong: W.ws, steps: W.st, fig: W.fg };
      }
    }
  });

  /* ─── 5-6 أفكار إضافية ─── */
  function t5l6A(hard) {
    var a = ri(2, 7), b = ri(2, 9);
    var ok = 'Subtract ' + b + ' from both sides';
    return {
      idea: 't5l6-first-step',
      q: 'What is the <b>first step</b> to solve <b>' + a + 'x + ' + b + ' ≤ ' + (a * 5 + b) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Divide both sides by ' + a, d: 'Undo the + first: subtract ' + b + ', then divide by ' + a + '.' },
        { t: 'Add ' + b + ' to both sides', d: 'The left side has + ' + b + ', so SUBTRACT ' + b + '.' },
        { t: 'Multiply both sides by ' + a, d: 'Division undoes multiplication — but first remove the + ' + b + '.' }
      ], function () { return { t: 'Subtract ' + a + ' from both sides', d: 'Remove the constant term: subtract ' + b + '.' }; }),
      steps: ['Undo + / − before × / ÷', 'Subtract ' + b + ': ' + a + 'x ≤ ' + (a * 5), 'Then divide by ' + a + ': x ≤ 5']
    };
  }
  function t5l6B(hard) {
    var a = ri(2, 6), b = ri(3, hard ? 20 : 12);
    var ok = a + 'x + ' + b + ' ≤ ' + (a * 5 + b);
    return {
      idea: 't5l6-write',
      q: 'A taxi charges <b>EGP ' + b + ' to start</b> plus <b>EGP ' + a + ' per km</b>. Mona has <b>EGP ' + (a * 5 + b) + '</b>.<br><b>Which inequality gives the distance x she can travel?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b + ' ≥ ' + (a * 5 + b), d: 'She can spend AT MOST that much, so use ≤.' },
        { t: a + 'x ≤ ' + (a * 5 + b), d: 'The start charge EGP ' + b + ' must be added too.' },
        { t: b + 'x + ' + a + ' ≤ ' + (a * 5 + b), d: 'The per-km rate multiplies x: ' + a + 'x.' }
      ], function () { return { t: a + 'x + ' + b + ' < ' + (a * 5 + b), d: 'She may spend exactly that much too, so use ≤: ' + ok + '.' }; }),
      steps: ['Cost = ' + a + 'x + ' + b, 'She has at most ' + (a * 5 + b), 'Inequality: ' + ok]
    };
  }
  function t5l6C(hard) {
    var a = ri(2, 6), b = ri(2, 9), k = ri(3, hard ? 9 : 6);
    var bound = (a * k + b);
    var ok = 'Yes — ' + a + '(' + k + ') + ' + b + ' = ' + bound;
    return {
      idea: 't5l6-check',
      q: 'Is <b>x = ' + k + '</b> a solution of <b>' + a + 'x + ' + b + ' ≥ ' + bound + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — the inequality is false', d: 'Substitute: ' + a + ' × ' + k + ' + ' + b + ' = ' + bound + ', and ' + bound + ' ≥ ' + bound + ' is true.' },
        { t: 'No — x must be greater than ' + k, d: 'The symbol is ≥, so the boundary value itself is a solution.' },
        { t: 'Yes — but only for x > ' + k, d: 'The value ' + k + ' satisfies the inequality exactly.' }
      ], function () { return { t: 'No — it equals ' + (bound + 1), d: a + ' × ' + k + ' + ' + b + ' = ' + bound + '.' }; }),
      steps: ['Substitute x = ' + k, a + ' × ' + k + ' + ' + b + ' = ' + bound, bound + ' ≥ ' + bound + ' is true → it is a solution']
    };
  }
  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l6A, t5l6B, t5l6C]);

  /* ═══════════ 5-7 Solve Multi-Step Inequalities ═══════════ */
  T5.lessons.push({
    id: 't5l7', code: '5-7', video: '3nH70dDGvIk', title: 'Solve Multi-Step Inequalities',
    sub: 'Distribute · Combine like terms · Solve',
    calc: false,
    hintA: '🧭 Simplify first: multiply out the brackets and combine like terms. Then solve like a two-step inequality, turning the sign for a negative.',
    hintB: '👣 Order: 1 multiply out → 2 combine like terms → 3 undo + / − → 4 undo × or ÷ (turn the sign if negative). Check with a value.',
    hintC: '🗺️ Multiply out, combine, then solve: 3(x + 2) > 18 → 3x + 6 > 18 → 3x > 12 → x > 4.',
    guide: {
      key: 'A multi-step inequality may need distributing and combining like terms first. Then solve it, and turn the sign around if you multiply or divide by a negative number.',
      fig: fig({k:'ineqLine', a:{min:-6, max:6, at:-2, dir:'right', closed:true, label:'x ≥ −2', caption:'flip only when you × or ÷ by a negative', light:true}}),
      rules: [
        { h: 'SIMPLIFY EACH SIDE', b: '3(x + 2) > 18 → 3x + 6 > 18' },
        { h: 'COMBINE LIKE TERMS', b: '2x + 5 + x ≤ 20 → 3x + 5 ≤ 20' },
        { h: 'THEN SOLVE', b: '3x + 6 > 18 → 3x > 12 → x > 4' },
        { h: 'FLIP IF NEGATIVE', b: '−2x < 2 → x > −1' }
      ],
      steps: [
        'Look at the inequality and count how much tidying it needs.',
        'Brackets must be expanded and like terms must be combined before anything else.',
        'Distribute first: multiply the number outside each bracket by every term inside it, keeping the signs right.',
        'Combine the like terms on each side, so each side becomes short: a letter term and a number.',
        'Now solve it like a two-step inequality.',
        'Undo the plus or minus on both sides first.',
        'Then undo the multiply or divide, and turn the sign around if the number you use is negative.',
        'Graph the answer and check one value from the shaded part, because the longer the question, the more the check earns its place.',
      ],
      ex: [
        { t: '3(x + 2) > 18', s: [
          'Start with the bracket: distribute the 3, so 3x + 6 > 18.',
          'There are no like terms to combine on either side, so go straight to solving.',
          'Undo the plus: subtract 6 from both sides, so 3x > 12.',
          'Undo the multiply: divide both sides by 3, and the sign stays because 3 is positive.',
          'That gives x > 4.',
          'Check with x = 5: 3(5 + 2) = 21, and 21 is greater than 18.',
        ] },
        { t: '−2(x − 3) + 4 < 12', s: [
          'Distribute the −2 to both terms inside the bracket: −2 × x = −2x, and −2 × (−3) = +6.',
          'Now the inequality reads −2x + 6 + 4 < 12.',
          'Combine the like terms on the left: 6 + 4 = 10, so −2x + 10 < 12.',
          'Undo the plus: subtract 10 from both sides, so −2x < 2.',
          'Undo the multiply: divide both sides by −2, and turn the sign around because −2 is negative, so x > −1.',
          'Check with x = 0: −2(0 − 3) + 4 = 6 + 4 = 10, and 10 is less than 12.',
        ] },
      ],
      try: ['2(x + 4) < 14', '4x − 1 + x ≥ 19', '−3(x − 1) > 12'],
      tryAns: ['x < 3', 'x ≥ 4', 'x < −3']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 6), b = ri(1, 6), x = ri(2, 9), c = a * (x + b);
          return {
            q: 'Solve: ' + a + '(x + ' + b + ') ' + S + ' ' + c,
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
            ok: 'x ' + S + ' ' + x,
            wrong: fill3('x ' + S + ' ' + x, [
              { t: 'x ' + flipS(S) + ' ' + x, d: 'Dividing by the POSITIVE ' + a + ' keeps the sign ' + S + '.' },
              { t: 'x ' + S + ' ' + (x + 2 * b), d: 'After dividing: x + ' + b + ' ' + S + ' ' + (x + b) + ' → SUBTRACT ' + b + ': x = ' + x + '.' },
              (c - b) % a === 0 ? { t: 'x ' + S + ' ' + ((c - b) / a), d: 'The ' + a + ' multiplies BOTH numbers inside: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' — not ' + a + 'x + ' + b + '.' } : null
            ], function () { return { t: 'x ' + S + ' ' + (x + 1), d: 'Distribute ' + a + ' to both terms, subtract ' + (a * b) + ', divide by ' + a + ' → x ' + S + ' ' + x + '.' }; }),
            steps: [
              'Distribute: ' + a + 'x + ' + (a * b) + ' ' + S + ' ' + c,
              'Subtract ' + (a * b) + ': ' + a + 'x ' + S + ' ' + (a * x),
              'Divide by ' + a + ' (positive → sign stays): x ' + S + ' ' + x
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(SYMS), A = ri(2, 5), B = ri(2, 5), x2 = ri(2, 9), cc = ri(2, 9);
          var T2 = A + B, rhs = T2 * x2 + cc;
          return {
            q: 'Solve: ' + A + 'x + ' + B + 'x + ' + cc + ' ' + S2 + ' ' + rhs,
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[A + 'x + ' + B + 'x', String(cc)]], hi: ['0,0'] } }),
            ok: 'x ' + S2 + ' ' + x2,
            wrong: fill3('x ' + S2 + ' ' + x2, [
              { t: 'x ' + flipS(S2) + ' ' + x2, d: 'Dividing by the POSITIVE ' + T2 + ' keeps the sign ' + S2 + '.' },
              (rhs % A === 0) ? { t: 'x ' + S2 + ' ' + (rhs / A), d: 'Combine the x-terms FIRST: ' + A + 'x + ' + B + 'x = ' + T2 + 'x, then solve.' } : null,
              { t: 'x ' + S2 + ' ' + (x2 + 1), d: 'Check x = ' + (x2 + 1) + ': ' + A + '(' + (x2 + 1) + ') + ' + B + '(' + (x2 + 1) + ') + ' + cc + ' = ' + (rhs + T2) + ' ' + S2 + ' ' + rhs + '? Combine first: ' + T2 + 'x = ' + (rhs - cc) + '.' }
            ], function () { return { t: 'x ' + S2 + ' ' + (x2 - 1), d: 'Combine like terms: ' + T2 + 'x + ' + cc + ' ' + S2 + ' ' + rhs + ' → ' + T2 + 'x ' + S2 + ' ' + (rhs - cc) + ' → x ' + S2 + ' ' + x2 + '.' }; }),
            steps: [
              'Combine like terms: ' + T2 + 'x + ' + cc + ' ' + S2 + ' ' + rhs,
              'Subtract ' + cc + ': ' + T2 + 'x ' + S2 + ' ' + (rhs - cc),
              'Divide by ' + T2 + ': x ' + S2 + ' ' + x2
            ]
          };
        }
        var S3 = pick(SYMS), a3 = ri(2, 4), b3 = ri(1, 5), X3 = -ri(2, 9), c3 = a3 * (b3 - X3);
        return {
          q: 'Solve: −' + a3 + '(x − ' + b3 + ') ' + S3 + ' ' + c3,
            fig: fig({ k: 'areaModel', a: { cols: ['x', '−' + b3], rows: [{ label: '−' + a3, cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
          ok: 'x ' + flipS(S3) + ' ' + n2s(X3),
          wrong: [
            { t: 'x ' + S3 + ' ' + n2s(X3), d: 'Dividing by the NEGATIVE −' + a3 + ' requires a FLIP: ' + S3 + ' becomes ' + flipS(S3) + '.' },
            { t: 'x ' + flipS(S3) + ' ' + n2s(-X3), d: 'Distribute: −' + a3 + 'x + ' + (a3 * b3) + ' ' + S3 + ' ' + c3 + ' → −' + a3 + 'x ' + S3 + ' ' + (c3 - a3 * b3) + ' → ' + (c3 - a3 * b3) + ' ÷ (−' + a3 + ') = ' + n2s(X3) + '.' },
            { t: 'x ' + S3 + ' ' + n2s(-X3), d: 'Distribute fully, then divide by −' + a3 + ' (gives ' + n2s(X3) + ') and FLIP ' + S3 + ' → ' + flipS(S3) + '.' }
          ],
          steps: [
            'Distribute −' + a3 + ': −' + a3 + 'x + ' + (a3 * b3) + ' ' + S3 + ' ' + c3,
            'Subtract ' + (a3 * b3) + ': −' + a3 + 'x ' + S3 + ' ' + (c3 - a3 * b3),
            'Divide by −' + a3 + ' → FLIP: x ' + flipS(S3) + ' ' + n2s(X3)
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var S = pick(SYMS), a = ri(2, 5), b = ri(1, 6), x = ri(2, 9), c = ri(1, 9), d = a * (x + b) - c;
          return {
            q: 'Solve: ' + a + '(x + ' + b + ') − ' + c + ' ' + S + ' ' + d,
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'then − ' + c } }),
            ok: 'x ' + S + ' ' + x,
            wrong: fill3('x ' + S + ' ' + x, [
              (d - a * b) % a === 0 ? { t: 'x ' + S + ' ' + ((d - a * b) / a), d: 'Undo the −' + c + ' FIRST (add ' + c + ' to both sides), then handle the parentheses.' } : null,
              (d - b + c) % a === 0 ? { t: 'x ' + S + ' ' + ((d - b + c) / a), d: 'The ' + a + ' multiplies BOTH numbers inside: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' — not ' + a + 'x + ' + b + '.' } : null,
              { t: 'x ' + flipS(S) + ' ' + x, d: 'Dividing by the POSITIVE ' + a + ' keeps the sign ' + S + '.' }
            ], function () { return { t: 'x ' + S + ' ' + (x + 1), d: 'Check x = ' + (x + 1) + ': ' + a + '(' + (x + 1) + ' + ' + b + ') − ' + c + ' = ' + (a * (x + 1 + b) - c) + ' ' + S + ' ' + d + '?' }; }),
            steps: [
              'Distribute: ' + a + 'x + ' + (a * b) + ' − ' + c + ' ' + S + ' ' + d,
              'Combine: ' + lin(a, 'x', a * b - c) + ' ' + S + ' ' + d,
              (a * b - c === 0 ? 'Divide by ' + a + ': x ' + S + ' ' + x : (a * b - c > 0 ? 'Subtract ' + (a * b - c) : 'Add ' + (c - a * b)) + ' → ' + a + 'x ' + S + ' ' + (a * x) + ' → divide by ' + a + ': x ' + S + ' ' + x)
            ]
          };
        }
        if (mode === 2) {
          var S2 = pick(SYMS), a2 = ri(2, 4), b2 = ri(1, 5), X2 = -ri(3, 9), c2 = a2 * (-X2 - b2);
          return {
            q: 'Solve: −' + a2 + '(x + ' + b2 + ') ' + S2 + ' ' + c2,
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b2)], rows: [{ label: '−' + a2, cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
            ok: 'x ' + flipS(S2) + ' ' + n2s(X2),
            wrong: [
              { t: 'x ' + S2 + ' ' + n2s(X2), d: 'Dividing by the NEGATIVE −' + a2 + ' requires a FLIP: ' + S2 + ' becomes ' + flipS(S2) + '.' },
              { t: 'x ' + flipS(S2) + ' ' + n2s(-X2), d: 'Distribute: −' + a2 + 'x − ' + (a2 * b2) + ' ' + S2 + ' ' + c2 + ' → −' + a2 + 'x ' + S2 + ' ' + (c2 + a2 * b2) + ' → ' + (c2 + a2 * b2) + ' ÷ (−' + a2 + ') = ' + n2s(X2) + '.' },
              { t: 'x ' + S2 + ' ' + n2s(-X2), d: 'Distribute fully, divide by −' + a2 + ' (gives ' + n2s(X2) + ') and FLIP ' + S2 + ' → ' + flipS(S2) + '.' }
            ],
            steps: [
              'Distribute −' + a2 + ': −' + a2 + 'x − ' + (a2 * b2) + ' ' + S2 + ' ' + c2,
              'Add ' + (a2 * b2) + ': −' + a2 + 'x ' + S2 + ' ' + (c2 + a2 * b2),
              'Divide by −' + a2 + ' → FLIP: x ' + flipS(S2) + ' ' + n2s(X2)
            ]
          };
        }
        if (mode === 3) {
          var a3 = ri(2, 4), b3 = ri(2, 5), x3 = 0, d3 = 0;
          while (d3 < 2) { x3 = b3 + ri(1, 7); d3 = a3 * (x3 - b3); }
          var herX = (d3 + b3) / a3;
          var herVal = d3 + b3 - a3 * b3;
          var herTxt = Number.isInteger(herX) ? String(herX) : herX.toFixed(1);
          var name = pick(['Nour', 'Salma', 'Karim', 'Dina', 'Omar']);
          return {
            q: name + ' solved ' + a3 + '(x − ' + b3 + ') > ' + d3 + ' like this:<br>' + a3 + 'x − ' + b3 + ' > ' + d3 + ' , ' + a3 + 'x > ' + (d3 + b3) + ' , x > ' + herTxt + '<br>What was the mistake?',
            fig: fig({k:'balance', a:{left: a3 + '(x − ' + b3 + ')', right: String(d3), op: '>'}}),
            ok: 'The student forgot to distribute the ' + a3 + ' to the −' + b3,
            wrong: [
              { t: 'The student should have turned the sign at the end', d: 'No negative division happens here — the error is earlier: ' + a3 + ' × (−' + b3 + ') = −' + (a3 * b3) + ' was never done.' },
              { t: 'The student added ' + b3 + ' on the wrong side', d: 'The real issue is the distribution. Correct line: ' + a3 + 'x − ' + (a3 * b3) + ' > ' + d3 + ' → ' + a3 + 'x > ' + (d3 + a3 * b3) + ' → x > ' + x3 + '.' },
              { t: 'Nothing — the solution is correct', d: 'Test the boundary: ' + a3 + '(' + herTxt + ' − ' + b3 + ') = ' + herVal + ' which is NOT > ' + d3 + ' — her answer fails the original inequality.' }
            ],
            steps: [
              'Distribute to BOTH terms: ' + a3 + '(x − ' + b3 + ') = ' + a3 + 'x − ' + (a3 * b3),
              'Solve: ' + a3 + 'x > ' + d3 + ' + ' + (a3 * b3) + ' = ' + (d3 + a3 * b3),
              'Divide by ' + a3 + ': x > ' + x3
            ]
          };
        }
        var W = shuffle([
          (function () {
            var F = ri(2, 6), x = ri(3, 9), T = 4 * (x + F);
            return {
              q: 'Four friends each pay (x + ' + F + ') EGP for a meal: the dish price x plus a EGP ' + F + ' service charge. Together they can spend at most EGP ' + T + '.<br>Solve for x.',
            fg: fig({ k: 'table', a: { head: ['each pays', 'friends', 'total'], rows: [['x + ' + F, '4', '≤ ' + T]], hi: ['0,0'] } }),
              ok: 'x ≤ ' + x,
              ws: [
                { t: 'x ≥ ' + x, d: '"At most" sets a ceiling → ≤.' },
                { t: 'x ≤ ' + (x + F), d: 'Divide by 4 FIRST: x + ' + F + ' ≤ ' + (x + F) + ' — then subtract ' + F + ' to isolate x.' },
                { t: 'x < ' + x, d: 'A bill of exactly EGP ' + T + ' is allowed (it is the maximum) → ≤.' }
              ],
              st: ['4(x + ' + F + ') ≤ ' + T, 'Divide by 4: x + ' + F + ' ≤ ' + (x + F), 'Subtract ' + F + ': x ≤ ' + x]
            };
          })(),
          (function () {
            var w = ri(3, 6), x = ri(2, 8), F = ri(2, 5), A = w * (x + F);
            return {
              q: 'A rectangle has width ' + w + ' cm and length (x + ' + F + ') cm. Its area must be less than ' + A + ' cm².<br>Solve for x.',
            fg: fig({ k: 'areaModel', a: { cols: ['x', '+' + F], rows: [{ label: String(w), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'area < ' + A + ' cm²' } }),
              ok: 'x < ' + x,
              ws: [
                { t: 'x ≤ ' + x, d: '"LESS than" is strict — an area of exactly ' + A + ' cm² is not allowed → <.' },
                { t: 'x < ' + (x + F), d: 'Divide by ' + w + ' FIRST: x + ' + F + ' < ' + (x + F) + ' — then subtract ' + F + '.' },
                { t: 'x > ' + x, d: 'The area shrinks as x shrinks → x must be SMALLER than ' + x + '.' }
              ],
              st: [w + '(x + ' + F + ') < ' + A, 'Divide by ' + w + ': x + ' + F + ' < ' + (x + F), 'Subtract ' + F + ': x < ' + x]
            };
          })(),
          (function () {
            var B = ri(2, 6), a = ri(2, 4), s = ri(2, 5), m = ri(3, 9), T = B + a * (m + s);
            return {
              q: 'A phone plan costs EGP ' + B + ' plus ' + a + ' times (m + ' + s + ') EGP, and Mona wants to pay at most EGP ' + T + ':<br>' + B + ' + ' + a + '(m + ' + s + ') ≤ ' + T + '. Solve for m.',
            fg: fig({ k: 'tape', a: { parts: [{ label: 'base ' + B }, { label: a + ' × (m + ' + s + ')' }], totalLabel: '≤ EGP ' + T } }),
              ok: 'm ≤ ' + m,
              ws: [
                { t: 'm ≥ ' + m, d: '"At most" sets a ceiling → ≤.' },
                { t: 'm ≤ ' + (m + s), d: 'Subtract ' + B + ' and divide by ' + a + ' FIRST: m + ' + s + ' ≤ ' + (m + s) + ' — then subtract ' + s + '.' },
                { t: 'm < ' + m, d: 'Paying exactly EGP ' + T + ' is allowed (it is the maximum) → ≤.' }
              ],
              st: ['Subtract ' + B + ': ' + a + '(m + ' + s + ') ≤ ' + (T - B), 'Divide by ' + a + ': m + ' + s + ' ≤ ' + (m + s), 'Subtract ' + s + ': m ≤ ' + m]
            };
          })()
        ])[0];
        return { q: W.q, ok: W.ok, wrong: W.ws, steps: W.st, fig: W.fg };
      }
    }
  });

  /* __MORE_LESSONS__ */

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T5);
  }
  /* ─── 5-7 أفكار إضافية ─── */
  function t5l7A(hard) {
    var a = ri(2, 6), b = ri(2, 7);
    var ok = a + 'x + ' + (a * b) + ' < ' + (a * 5);
    return {
      idea: 't5l7-distribute',
      q: 'After distributing, <b>' + a + '(x + ' + b + ') < ' + (a * 5) + '</b> becomes:',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b + ' < ' + (a * 5), d: 'Both terms inside are multiplied by ' + a + ': ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
        { t: a + 'x + ' + (a * b) + ' > ' + (a * 5), d: 'Distributing does not change the direction of the inequality.' },
        { t: 'x + ' + (a * b) + ' < ' + (a * 5), d: 'The ' + a + ' multiplies the x too: ' + a + 'x.' }
      ], function () { return { t: a + 'x + ' + (a * b + 1) + ' < ' + (a * 5), d: a + ' × ' + b + ' = ' + (a * b) + ', so ' + ok + '.' }; }),
      steps: ['Multiply ' + a + ' by each term inside', 'The x-term stays ' + a + 'x', 'The constant becomes ' + (a * b) + ', so the inequality is ' + ok]
    };
  }
  function t5l7B(hard) {
    var a = ri(2, 5), b = ri(2, 5);
    var ok = 'Combine ' + a + 'x + ' + b + 'x into ' + (a + b) + 'x';
    return {
      idea: 't5l7-first-step',
      q: 'What is the <b>first step</b> for <b>' + a + 'x + ' + b + 'x + 4 ≤ ' + (a + b) * 3 + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Divide both sides by ' + a, d: 'There are two x-terms — combine them first: ' + (a + b) + 'x + 4 ≤ ' + (a + b) * 3 + '.' },
        { t: 'Subtract 4 from both sides', d: 'You can, but combining the x-terms first makes it simpler.' },
        { t: 'Multiply both sides by ' + b, d: 'The x-terms need combining, not multiplying.' }
      ], function () { return { t: 'Subtract ' + a + 'x from both sides', d: 'Add the like terms: ' + a + 'x + ' + b + 'x = ' + (a + b) + 'x.' }; }),
      steps: ['Like terms: ' + a + 'x + ' + b + 'x = ' + (a + b) + 'x', 'Then the inequality is ' + (a + b) + 'x + 4 ≤ ' + (a + b) * 3, 'Then subtract 4 and divide by ' + (a + b)]
    };
  }
  function t5l7C(hard) {
    var a = ri(5, 9), c = ri(1, 3), k = ri(2, 6);
    var A = a - c;
    var b = A * ri(1, 3);
    var d = A * k + b;
    var ok = 'x > ' + k;
    return {
      idea: 't5l7-collect',
      q: 'Solve <b>' + a + 'x + ' + b + ' − ' + c + 'x > ' + d + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x > ' + (d / A), d: 'Move the ' + b + ' first: ' + a + 'x − ' + c + 'x > ' + d + ' − ' + b + ', then divide by ' + A + '.' },
        { t: 'x < ' + k, d: 'You divided by the positive ' + A + ', so the symbol does not flip.' },
        { t: 'x > ' + (k + b), d: 'Combine the x-terms: ' + a + 'x − ' + c + 'x = ' + A + 'x, then subtract ' + b + '.' }
      ], function () { return { t: 'x > ' + (k + 1), d: 'Collect: ' + A + 'x + ' + b + ' > ' + d + ', so ' + A + 'x > ' + (A * k) + ' and x > ' + k + '.' }; }),
      steps: ['Collect the like terms: ' + a + 'x − ' + c + 'x = ' + A + 'x', 'Subtract ' + b + ' from both sides: ' + A + 'x > ' + (A * k), 'Divide by the positive ' + A + ' (symbol stays): x > ' + k]
    };
  }
  /* 5-7 فكرة إضافية: أي متباينة يوضحها الرسم؟ */
  function t5l7D(hard) {
    var v = ri(1, hard ? 9 : 6);
    var closed = Math.random() < 0.5, right = Math.random() < 0.5;
    var ok = 'x ' + (right ? (closed ? '\u2265 ' : '> ') : (closed ? '\u2264 ' : '< ')) + v;
    var w1 = 'x ' + (right ? '< ' : '> ') + v;
    var w2 = 'x ' + (right ? (closed ? '> ' : '\u2265 ') : (closed ? '< ' : '\u2264 ')) + v;
    var w3 = 'x ' + (right ? '\u2264 ' : '\u2265 ') + v;
    return {
      idea: 't5l7-graph',
      q: 'Which inequality is shown on the number line?',
      fig: fig({ k: 'ineqLine', a: { min: 0, max: 10, at: v, dir: right ? 'right' : 'left', closed: closed, label: String(v) } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: w1, d: 'The arrow points ' + (right ? 'right, which means greater than' : 'left, which means less than') + '.' },
        { t: w2, d: 'The circle is ' + (closed ? 'filled, so the value is included (≥ or ≤)' : 'open, so the value is not included (> or <)') + '.' },
        { t: w3, d: 'Both the direction and the circle matter: ' + ok + '.' }
      ], function () { return { t: 'x ' + (right ? '< ' : '> ') + v, d: 'Read the arrow: it starts at ' + v + ' and goes ' + (right ? 'right' : 'left') + '.' }; }),
      steps: ['The circle sits at ' + v, closed ? 'Filled circle → the value ' + v + ' is included' : 'Open circle → the value ' + v + ' is not included',
        'The arrow goes ' + (right ? 'right → greater than' : 'left → less than'), 'Inequality: ' + ok]
    };
  }
  /* 5-7 فكرة إضافية: أي متباينة حلها x > 3؟ */
  function t5l7E(hard) {
    var v = ri(2, hard ? 8 : 5);
    var ok = '2x \u2212 ' + (v - 1) + ' > ' + (v + 1);
    return {
      idea: 't5l7-which-solution',
      q: 'Which inequality has the solution <b>x > ' + v + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '2x + ' + (v - 1) + ' > ' + (v + 1), d: 'Solve it: 2x > ' + (v + 1 - (v - 1)) + ' → x > ' + ((v + 1 - (v - 1)) / 2) + '.' },
        { t: '\u22122x > \u2212' + (2 * v), d: 'Dividing by −2 turns the sign around: x < ' + v + '.' },
        { t: '2x \u2212 ' + (v - 1) + ' > ' + (v + 3), d: 'Solve it: 2x > ' + (2 * v + 2) + ' → x > ' + (v + 1) + '.' }
      ], function () { return { t: '2x \u2212 ' + (v - 1) + ' > ' + (v + 2), d: 'Solve: 2x > ' + (2 * v + 1) + ' → x > ' + ((2 * v + 1) / 2) + '.' }; }),
      steps: ['Test ' + ok + ': 2x > ' + (v + 1) + ' + ' + (v - 1) + ' = ' + (2 * v), '2x > ' + (2 * v), 'x > ' + v]
    };
  }

  addIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l7A, t5l7B, t5l7C]);
  moreIdeas(T5.lessons[T5.lessons.length - 1].gen, [t5l7D, t5l7E]);


  /* ═══════════ extra ideas for the thin levels (16 Dec 2026) ═══════════
     Different KINDS of thinking on the same lesson: read the story, spot the
     error, reason about the symbol, check a value — not the same drill again. */
  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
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

  /* ---- 5-2 Solve Two-Step Equations ---- */
  function t5x2A() {                       /* check a value */
    var a = ri(2, 9), b = ri(1, 12), v = ri(1, 9), right = a * v + b;
    var isYes = pick([0, 1]) === 1;
    var c = isYes ? right : right + pick([-3, -2, -1, 1, 2, 3, 5]);
    var okTxt = isYes ? 'Yes' : 'No';
    return {
      idea: 't5x2-check',
      q: 'Is <b>x = ' + v + '</b> a solution of <b>' + a + 'x + ' + b + ' = ' + c + '</b>?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: isYes ? 'No' : 'Yes', d: 'Substitute: ' + a + ' \u00d7 ' + v + ' + ' + b + ' = ' + right + ', which is ' + (right === c ? 'equal to ' : 'not ') + c + '.' },
        { t: 'Only if you subtract first', d: 'Substituting decides it; the order of steps does not change whether it is a solution.' },
        { t: 'You cannot tell without solving', d: 'Substituting the value is enough: ' + a + ' \u00d7 ' + v + ' + ' + b + ' = ' + right + '.' },
        { t: 'Yes, but only when ' + a + ' is even', d: 'Nothing depends on ' + a + ' being even; substitute and compare.' }
      ]),
      steps: ['Substitute x = ' + v + ': ' + a + ' \u00d7 ' + v + ' + ' + b,
              'That gives ' + right + ', and the equation says ' + c,
              right === c ? 'They are equal, so it is a solution' : 'They are different, so it is not a solution']
    };
  }
  function t5x2B() {                       /* read the story */
    var a = ri(2, 9), b = ri(1, 15), v = ri(1, 9), c = a * v + b;
    var okTxt = a + 'x + ' + b + ' = ' + c;
    return {
      idea: 't5x2-model',
      q: 'Which equation says: <b>' + b + ' more than ' + a + ' times a number is ' + c + '</b>?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: a + '(x + ' + b + ') = ' + c, d: 'That multiplies the ' + b + ' by ' + a + ' as well.' },
        { t: a + 'x \u2212 ' + b + ' = ' + c, d: '"More than" means add ' + b + ', not subtract it.' },
        { t: a + ' + ' + b + 'x = ' + c, d: 'The ' + a + ' multiplies the number, so it goes with x.' },
        { t: b + 'x + ' + a + ' = ' + c, d: 'Keep the multiplier on the number: ' + a + 'x.' }
      ]),
      steps: ['"' + a + ' times a number" is ' + a + 'x',
              '"' + b + ' more than" adds ' + b + ': ' + a + 'x + ' + b,
              'Set it equal to ' + c + ': ' + okTxt]
    };
  }
  function t5x2C() {                       /* the x/a form */
    var a = ri(2, 6), b = ri(1, 9), k = ri(2, 10), c = k + b, x = a * k;
    var okTxt = 'x = ' + x;
    return {
      idea: 't5x2-fracForm',
      q: 'Solve <b>x/' + a + ' + ' + b + ' = ' + c + '</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'x = ' + (c - b), d: 'After subtracting ' + b + ' you have x/' + a + ' = ' + k + '. Multiply by ' + a + ' as well.' },
        { t: 'x = ' + (c + b), d: 'Undo the +' + b + ' by subtracting it first.' },
        { t: 'x = ' + (x + a), d: 'Multiply ' + k + ' by ' + a + ', do not add it.' },
        { t: 'x = ' + (c * a), d: 'Subtract ' + b + ' before multiplying by ' + a + '.' },
        { t: 'x = ' + (x + 1), d: 'Subtract ' + b + ', then multiply by ' + a + '.' },
        { t: 'x = ' + (x - 1), d: 'Subtract ' + b + ', then multiply by ' + a + '.' }
      ]),
      steps: ['Subtract ' + b + ' from both sides: x/' + a + ' = ' + k,
              'Multiply both sides by ' + a + ': x = ' + a + ' \u00d7 ' + k,
              'Answer: ' + okTxt]
    };
  }
  moreIdeas(LbyCode(T5, '5-2').gen, [t5x2A, t5x2B, t5x2C]);

  /* ---- 5-3 Distributive Property equations ---- */
  function t5x3A() {
    var a = pick([2, 3, 4, 5]), b = ri(1, 8), c = ri(1, 9), x = ri(1, 9), d = a * (x + b) + c;
    var okTxt = 'x = ' + x;
    return {
      idea: 't5x3-plusOutside',
      q: 'Solve <b>' + a + '(x + ' + b + ') + ' + c + ' = ' + d + '</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'x = ' + (x + b), d: 'Subtract ' + c + ' first, then divide by ' + a + ', then undo the +' + b + '.' },
        { t: 'x = ' + (x - b), d: 'After dividing you have x + ' + b + ' = ' + (x + b) + ', so subtract ' + b + '.' },
        { t: 'x = ' + (d - c), d: 'Divide by ' + a + ' as well: ' + (d - c) + ' \u00f7 ' + a + ' = ' + (x + b) + '.' },
        { t: 'x = ' + (x + c), d: 'Subtract the ' + c + ' that sits outside the brackets.' }
      ]),
      steps: ['Subtract ' + c + ' from both sides: ' + a + '(x + ' + b + ') = ' + (d - c),
              'Divide both sides by ' + a + ': x + ' + b + ' = ' + (x + b),
              'Subtract ' + b + ': ' + okTxt]
    };
  }
  function t5x3B() {                       /* spot the distribution error */
    var a = pick([2, 3, 4, 5]), b = ri(2, 9), c = ri(2, 9);
    var okTxt = 'They multiplied only the x by ' + a + ', not the ' + b;
    return {
      idea: 't5x3-error',
      q: 'A student wrote <b>' + a + '(x + ' + b + ') = ' + a + 'x + ' + b + '</b>.<br><b>What went wrong?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'They multiplied both parts by ' + a + ' twice', d: 'The right side has ' + a + 'x + ' + b + '; the ' + b + ' was never multiplied.' },
        { t: 'Nothing — the two sides are equal to each other', d: 'Try x = 1: the left side is ' + (a * (1 + b)) + ' and the right side is ' + (a + b) + '.' },
        { t: 'They added ' + a + ' instead of multiplying', d: 'The ' + a + ' was multiplied onto the x, but not onto the ' + b + '.' },
        { t: 'They should have divided by ' + a + ' first', d: 'The error is in the distributing itself, not in the order of steps.' }
      ]),
      steps: ['Distribute: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b),
              'The student wrote ' + a + 'x + ' + b + ', so the ' + b + ' was left alone',
              'Answer: ' + okTxt]
    };
  }
  function t5x3C() {
    var a = pick([2, 3, 4]), b = ri(2, 9), x = ri(2, 9), c = -a * (x - b);
    var okTxt = 'x = ' + x;
    return {
      idea: 't5x3-negative',
      q: 'Solve <b>\u2212' + a + '(x \u2212 ' + b + ') = ' + c + '</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'x = ' + (b - (x - b)), d: 'Divide by \u2212' + a + ' first: x \u2212 ' + b + ' = ' + (x - b) + ', then add ' + b + '.' },
        { t: 'x = ' + (-x), d: 'After dividing you have x \u2212 ' + b + ' = ' + (x - b) + '; add ' + b + ' to both sides.' },
        { t: 'x = ' + (x + b), d: 'The bracket already subtracts ' + b + ', so undo it by adding ' + b + ' once.' },
        { t: 'x = ' + (x + a), d: 'Divide by \u2212' + a + ', do not subtract it.' },
        { t: 'x = ' + (x + 1), d: 'Divide by \u2212' + a + ', then add ' + b + '.' },
        { t: 'x = ' + b, d: 'That is the number inside the bracket, not x.' }
      ]),
      steps: ['Divide both sides by \u2212' + a + ': x \u2212 ' + b + ' = ' + (x - b),
              'Add ' + b + ' to both sides',
              'Answer: ' + okTxt]
    };
  }
  moreIdeas(LbyCode(T5, '5-3').gen, [t5x3A, t5x3B, t5x3C]);

  /* ---- 5-6 Two-Step Inequalities ---- */
  function t5x6A() {                       /* what happens to the symbol */
    var a = ri(2, 9), b = ri(1, 15), sym = pick(['<', '>', '\u2264', '\u2265']);
    var flip = { '<': '>', '>': '<', '\u2264': '\u2265', '\u2265': '\u2264' }[sym];
    var okTxt = 'It flips: ' + sym + ' becomes ' + flip;
    return {
      idea: 't5x6-flipRule',
      q: 'You divide both sides of <b>\u2212' + a + 'x + ' + b + ' ' + sym + ' ' + (b - a * 3) + '</b> by <b>\u2212' + a + '</b>.<br><b>What happens to the inequality symbol?</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'Nothing: it stays ' + sym, d: 'Dividing by a negative number always turns the symbol around.' },
        { t: 'It becomes =', d: 'The inequality stays an inequality; only its direction changes.' },
        { t: 'It flips: ' + sym + ' becomes =', d: 'It flips to the opposite inequality, ' + flip + '.' },
        { t: 'It depends on the value of x', d: 'The rule is about the division by a negative, not about x.' }
      ]),
      steps: ['You are dividing by \u2212' + a + ', which is negative',
              'Dividing by a negative turns the inequality symbol around',
              'So ' + sym + ' becomes ' + flip]
    };
  }
  function t5x6B() {                       /* solve with a flip */
    var a = ri(2, 9), b = ri(1, 12), k = ri(1, 9), c = -a * k + b;
    var sym = pick(['\u2264', '\u2265']);
    var flip = sym === '\u2264' ? '\u2265' : '\u2264';
    var okTxt = 'x ' + flip + ' ' + k;
    return {
      idea: 't5x6-flip',
      q: 'Solve <b>\u2212' + a + 'x + ' + b + ' ' + sym + ' ' + c + '</b>',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'x ' + sym + ' ' + k, d: 'You divided by \u2212' + a + ', a negative number, so the symbol flips.' },
        { t: 'x ' + flip + ' ' + (b - k), d: 'Subtract ' + b + ' first: \u2212' + a + 'x ' + sym + ' ' + (c - b) + ', then divide.' },
        { t: 'x ' + flip + ' ' + (-k), d: 'Dividing ' + (c - b) + ' by \u2212' + a + ' gives ' + k + ', which is positive.' },
        { t: 'x = ' + k, d: 'An inequality keeps its symbol, not an equals sign.' }
      ]),
      steps: ['Subtract ' + b + ' from both sides: \u2212' + a + 'x ' + sym + ' ' + (c - b),
              'Divide both sides by \u2212' + a + ': the symbol flips, so x ' + flip + ' ' + k,
              'Answer: ' + okTxt]
    };
  }
  function t5x6C() {                       /* which value satisfies it */
    var a = ri(2, 6), b = ri(1, 10), k = ri(2, 8), sym = pick(['<', '>']);
    var c = a * k + b;
    var good = sym === '<' ? k - 1 : k + 1;
    if (good < 0) good = k + 2;
    var okTxt = 'x = ' + good;
    return {
      idea: 't5x6-whichValue',
      q: 'Which value of x satisfies <b>' + a + 'x + ' + b + ' ' + sym + ' ' + c + '</b>?',
      ok: okTxt,
      wrong: wrongPick(okTxt, [
        { t: 'x = ' + k, d: 'At x = ' + k + ' the left side is exactly ' + c + ', so the inequality is not ' + (sym === '<' ? 'true' : 'true') + ' (it is an edge value).' },
        { t: 'x = ' + (sym === '<' ? k + 2 : k - 2), d: 'That is on the wrong side: solve ' + a + 'x ' + sym + ' ' + (c - b) + ' first.' },
        { t: 'x = ' + (good + 3), d: 'Check by substituting: ' + a + ' \u00d7 ' + (good + 3) + ' + ' + b + ' = ' + (a * (good + 3) + b) + '.' },
        { t: 'x = ' + (c - b), d: 'Divide ' + (c - b) + ' by ' + a + ' before choosing a value.' },
        { t: 'x = ' + (good + 1), d: 'Substitute and compare: ' + a + ' \u00d7 ' + (good + 1) + ' + ' + b + ' = ' + (a * (good + 1) + b) + '.' },
        { t: 'x = ' + (good + 2), d: 'Substitute and compare: ' + a + ' \u00d7 ' + (good + 2) + ' + ' + b + ' = ' + (a * (good + 2) + b) + '.' },
        { t: 'x = ' + (k + 3), d: 'Solve the inequality first: x ' + sym + ' ' + k + '.' },
        { t: 'x = ' + (good + 5), d: 'Solve the inequality first: x ' + sym + ' ' + k + '.' }
      ]),
      steps: ['Subtract ' + b + ': ' + a + 'x ' + sym + ' ' + (c - b),
              'Divide by ' + a + ': x ' + sym + ' ' + k,
              'x = ' + good + ' is ' + sym + ' ' + k + ', so it satisfies the inequality']
    };
  }
  moreIdeas(LbyCode(T5, '5-6').gen, [t5x6A, t5x6B, t5x6C]);

  /* ══════════ أفكار إضافية · توبيك 5 ══════════ */
  /* ---- 5-1 ---- */
  function t5n1A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), c = ri(2, hard ? 20 : 12);
    var ok = a + 'n − ' + b + ' = ' + c;
    return {
      idea: 't5n1-words-equation',
      q: 'Which equation says: <b>' + a + ' times a number n, minus ' + b + ', is ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'n + ' + b + ' = ' + c, d: '"Minus" means subtract: ' + a + 'n − ' + b + ' = ' + c + '.' },
        { t: a + '(n − ' + b + ') = ' + c, d: 'Only n is multiplied by ' + a + ', then ' + b + ' is subtracted: ' + ok + '.' },
        { t: b + 'n − ' + a + ' = ' + c, d: 'The ' + a + ' goes with n: ' + a + 'n − ' + b + ' = ' + c + '.' }
      ], function () { return { t: a + 'n − ' + b + ' = ' + (c + 1), d: 'The equation is ' + ok + '.' }; }),
      steps: [a + ' times n = ' + a + 'n', 'Minus ' + b + ', is ' + c, 'Answer: ' + ok]
    };
  }
  function t5n1B(hard) {
    var fixed = ri(5, hard ? 25 : 15), per = ri(2, hard ? 9 : 6), km = ri(2, hard ? 9 : 6);
    var total = fixed + per * km;
    var ok = per + 'k + ' + fixed + ' = ' + total;
    return {
      idea: 't5n1-taxi',
      q: 'A taxi costs <b>EGP ' + fixed + '</b> plus <b>EGP ' + per + ' per km</b>. The total was <b>EGP ' + total + '</b>.<br><b>Which equation finds the number of km k?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fixed + 'k + ' + per + ' = ' + total, d: 'The per-km price goes with k: ' + per + 'k.' },
        { t: per + 'k + ' + fixed + ' = ' + km, d: 'The total is EGP ' + total + ', not ' + km + '.' },
        { t: per + 'k = ' + total, d: 'The EGP ' + fixed + ' start charge must be added: ' + ok + '.' }
      ], function () { return { t: per + 'k − ' + fixed + ' = ' + total, d: 'The start charge is added: ' + per + 'k + ' + fixed + ' = ' + total + '.' }; }),
      steps: ['Per km: ' + per + 'k', 'Add the start charge: ' + per + 'k + ' + fixed, 'Total is ' + total + ', so ' + ok]
    };
  }
  function t5n1C(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), c = ri(2, hard ? 30 : 20);
    var ok = a + 'x + ' + b + ' = ' + c;
    return {
      idea: 't5n1-twice-plus',
      q: 'Which equation matches <b>"' + a + ' times a number plus ' + b + ' is ' + c + '"</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + '(x + ' + b + ') = ' + c, d: 'Only x is multiplied by ' + a + ', then ' + b + ' is added: ' + ok + '.' },
        { t: a + 'x − ' + b + ' = ' + c, d: '"Plus" means add: ' + ok + '.' },
        { t: b + 'x + ' + a + ' = ' + c, d: 'The ' + a + ' multiplies x: ' + a + 'x + ' + b + ' = ' + c + '.' }
      ], function () { return { t: a + 'x + ' + b + ' = ' + (c + 1), d: 'The equation is ' + ok + '.' }; }),
      steps: [a + ' times x = ' + a + 'x', 'Plus ' + b + ' is ' + c, 'Answer: ' + ok]
    };
  }
  function t5n1D(hard) {
    var fee = ri(10, hard ? 60 : 40), per = ri(5, hard ? 30 : 20);
    var ok = 'c = ' + per + 'm + ' + fee;
    return {
      idea: 't5n1-gym',
      q: 'A gym charges <b>EGP ' + fee + '</b> to join plus <b>EGP ' + per + ' a month</b>.<br><b>Write the total cost c for m months.</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'c = ' + fee + 'm + ' + per, d: 'The monthly price goes with m: ' + per + 'm.' },
        { t: 'c = ' + (fee + per) + 'm', d: 'The EGP ' + fee + ' is paid once, not every month.' },
        { t: 'c = ' + per + 'm', d: 'The joining fee EGP ' + fee + ' is added: ' + ok + '.' }
      ], function () { return { t: 'c = ' + per + 'm − ' + fee, d: 'The fee is added: ' + ok + '.' }; }),
      steps: ['Monthly cost: ' + per + 'm', 'Joining fee: ' + fee, 'Total: ' + ok]
    };
  }
  function t5n1E(hard) {
    var each = ri(3, hard ? 12 : 8), del = ri(2, hard ? 15 : 9);
    var ok = 'c = ' + each + 'n + ' + del;
    return {
      idea: 't5n1-notebooks',
      q: 'Notebooks cost <b>EGP ' + each + ' each</b> and delivery is <b>EGP ' + del + '</b>.<br><b>Write the total cost c for n notebooks.</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'c = ' + del + 'n + ' + each, d: 'The price of one notebook goes with n: ' + each + 'n.' },
        { t: 'c = ' + each + 'n', d: 'Delivery EGP ' + del + ' is added: ' + ok + '.' },
        { t: 'c = ' + (each + del) + 'n', d: 'Delivery is paid once, not for each notebook.' }
      ], function () { return { t: 'c = ' + each + 'n − ' + del, d: 'Delivery is added: ' + ok + '.' }; }),
      steps: ['Notebooks: ' + each + 'n', 'Delivery: ' + del, 'Total: ' + ok]
    };
  }
  function t5n1F(hard) {
    var x = ri(2, hard ? 9 : 6), a = ri(2, hard ? 9 : 6), b = ri(1, hard ? 12 : 9);
    var c = a * x + b;
    var ok = a + 'x + ' + b + ' = ' + c;
    return {
      idea: 't5n1-which-solution',
      q: 'Which equation has the solution <b>x = ' + x + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b + ' = ' + (c + a), d: 'Try x = ' + x + ': ' + a + ' × ' + x + ' + ' + b + ' = ' + c + '.' },
        { t: a + 'x + ' + b + ' = ' + (c - 1), d: 'Try x = ' + x + ': ' + a + ' × ' + x + ' + ' + b + ' = ' + c + '.' },
        { t: (a + 1) + 'x + ' + b + ' = ' + c, d: 'Try x = ' + x + ' in the right equation: ' + a + ' × ' + x + ' + ' + b + ' = ' + c + '.' }
      ], function () { return { t: a + 'x + ' + b + ' = ' + (c + 1), d: a + ' × ' + x + ' + ' + b + ' = ' + c + '.' }; }),
      steps: ['Try x = ' + x + ' in ' + ok, a + ' × ' + x + ' = ' + (a * x), (a * x) + ' + ' + b + ' = ' + c + ', which is true']
    };
  }
  moreIdeas(LbyCode(T5, '5-1').gen, [t5n1A, t5n1B, t5n1C, t5n1D, t5n1E, t5n1F]);

  /* ---- 5-4 ---- */
  function t5n4A(hard) {
    var b = ri(2, hard ? 12 : 9), c = ri(2, hard ? 15 : 9);
    var ok = 'x > ' + (b + c);
    return {
      idea: 't5n4-find-solution',
      q: 'Find the solution: <b>x − ' + b + ' > ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x > ' + (c - b), d: 'Add ' + b + ' to both sides: ' + c + ' + ' + b + ' = ' + (b + c) + '.' },
        { t: 'x < ' + (b + c), d: 'Adding does not turn the sign around. It stays >: ' + ok + '.' },
        { t: 'x > ' + b, d: 'Add ' + b + ' to both sides: ' + c + ' + ' + b + ' = ' + (b + c) + '.' }
      ], function () { return { t: 'x ≥ ' + (b + c), d: 'The sign stays >: ' + ok + '.' }; }),
      steps: ['Add ' + b + ' to both sides', 'x > ' + c + ' + ' + b, 'Answer: ' + ok]
    };
  }
  function t5n4B(hard) {
    var a = ri(3, hard ? 15 : 9), c = ri(1, hard ? 6 : 4);
    var ok = 'x ≤ −' + (a - c);
    return {
      idea: 't5n4-what-is-solution',
      q: 'What is the solution of <b>x + ' + a + ' ≤ ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≤ ' + (a + c), d: 'Subtract ' + a + ' from both sides: ' + c + ' − ' + a + ' = −' + (a - c) + '.' },
        { t: 'x ≥ −' + (a - c), d: 'Subtracting does not turn the sign around. It stays ≤: ' + ok + '.' },
        { t: 'x ≤ ' + (a - c), d: 'The answer is negative: ' + c + ' − ' + a + ' = −' + (a - c) + '.' }
      ], function () { return { t: 'x ≤ −' + (a - c + 1), d: c + ' − ' + a + ' = −' + (a - c) + '.' }; }),
      steps: ['Subtract ' + a + ' from both sides', 'x ≤ ' + c + ' − ' + a + ' = −' + (a - c), 'Answer: ' + ok]
    };
  }
  function t5n4C(hard) {
    var b = ri(2, 6), lim = ri(6, hard ? 14 : 10), good = lim - b - ri(1, 3);
    var ok = String(good);
    return {
      idea: 't5n4-which-value',
      q: 'Which value of x makes <b>x + ' + b + ' < ' + lim + '</b> true?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(lim - b), d: 'x + ' + b + ' < ' + lim + ' means x < ' + (lim - b) + ', so ' + (lim - b) + ' itself is not allowed.' },
        { t: String(lim), d: 'Try it: ' + lim + ' + ' + b + ' = ' + (lim + b) + ', which is bigger than ' + lim + '.' },
        { t: String(lim - b + 2), d: 'x must be less than ' + (lim - b) + '. ' + good + ' works.' }
      ], function () { return { t: String(lim - b + 1), d: 'x must be less than ' + (lim - b) + '.' }; }),
      steps: ['Subtract ' + b + ': x < ' + (lim - b), good + ' < ' + (lim - b) + ', so it works', 'Answer: ' + ok]
    };
  }
  function t5n4D(hard) {
    var a = ri(3, hard ? 15 : 9), c = ri(1, hard ? 8 : 5);
    var ok = 'x ≥ ' + (a + c);
    return {
      idea: 't5n4-find-x',
      q: 'Find x: <b>x − ' + a + ' ≥ −' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≥ −' + (a + c), d: 'Add ' + a + ' to both sides: −' + c + ' + ' + a + ' = ' + (a - c) + '.' },
        { t: 'x ≥ ' + (a - c), d: 'Check: −' + c + ' + ' + a + ' = ' + (a - c) + ', so x ≥ ' + (a - c) + ' — but the sign of the answer is positive: ' + ok + '.' },
        { t: 'x ≤ ' + (a - c), d: 'Adding does not turn the sign around: ' + ok + '.' }
      ], function () { return { t: 'x ≥ ' + (a + c + 1), d: '−' + c + ' + ' + a + ' = ' + (a - c) + '.' }; }),
      steps: ['Add ' + a + ' to both sides', 'x ≥ −' + c + ' + ' + a, 'Answer: ' + ok]
    };
  }
  function t5n4E(hard) {
    var b = ri(2, hard ? 12 : 9), c = ri(2, hard ? 12 : 9);
    var ok = 'x − ' + b + ' ≥ ' + c;
    return {
      idea: 't5n4-which-inequality',
      q: 'Which inequality says <b>"a number x minus ' + b + ' is at least ' + c + '"</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x − ' + b + ' > ' + c, d: '"At least" allows the value itself, so use ≥: ' + ok + '.' },
        { t: 'x + ' + b + ' ≥ ' + c, d: '"Minus" means subtract: ' + ok + '.' },
        { t: 'x − ' + b + ' ≤ ' + c, d: '"At least" means bigger or equal: ' + ok + '.' }
      ], function () { return { t: 'x − ' + b + ' ≥ ' + (c + 1), d: 'The statement is ' + ok + '.' }; }),
      steps: ['"Minus ' + b + '" means − ' + b, '"At least" means ≥ ' + c, 'Answer: ' + ok]
    };
  }
  function t5n4F(hard) {
    var k = ri(2, hard ? 20 : 12);
    var ok = 'Subtract ' + k;
    return {
      idea: 't5n4-undo',
      q: 'Which operation undoes <b>adding ' + k + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Add ' + k, d: 'Adding again makes it bigger. Subtract ' + k + ' to undo it.' },
        { t: 'Multiply by ' + k, d: 'Adding is undone by subtracting: ' + k + ' − ' + k + ' = 0.' },
        { t: 'Divide by ' + k, d: 'Adding is undone by subtracting: ' + k + ' − ' + k + ' = 0.' }
      ], function () { return { t: 'Add ' + (k + 1), d: 'Subtract ' + k + ' to undo adding ' + k + '.' }; }),
      steps: ['Adding ' + k + ' moves the value up by ' + k, 'Subtracting ' + k + ' moves it back: ' + k + ' − ' + k + ' = 0', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-4').gen, [t5n4A, t5n4B, t5n4C, t5n4D, t5n4E, t5n4F]);

  /* ---- 5-5 ---- */
  function t5n5A(hard) {
    var k = ri(2, hard ? 9 : 6), c = ri(2, hard ? 9 : 6);
    var ok = 'x > ' + c;
    return {
      idea: 't5n5-divide-both',
      q: 'Divide both sides of <b>' + k + 'x > ' + (k * c) + '</b> by ' + k + '. What do you get?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x < ' + c, d: k + ' is positive, so the sign stays >.' },
        { t: 'x > ' + (k * c), d: 'Divide both sides: ' + (k * c) + ' ÷ ' + k + ' = ' + c + '.' },
        { t: 'x > ' + k, d: (k * c) + ' ÷ ' + k + ' = ' + c + '.' }
      ], function () { return { t: 'x > ' + (c + 1), d: (k * c) + ' ÷ ' + k + ' = ' + c + '.' }; }),
      steps: ['Divide both sides by ' + k, (k * c) + ' ÷ ' + k + ' = ' + c, 'The sign stays > because ' + k + ' is positive']
    };
  }
  function t5n5B(hard) {
    var a = ri(2, hard ? 9 : 6), c = ri(1, hard ? 9 : 6);
    var ok = 'x > −' + c;
    return {
      idea: 't5n5-negative-divide',
      q: 'Solve <b>−' + a + 'x < ' + (a * c) + '</b>. Which way does the sign go?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x < −' + c, d: 'Dividing by −' + a + ' turns the sign around: ' + ok + '.' },
        { t: 'x > ' + c, d: 'The answer is negative: ' + (a * c) + ' ÷ (−' + a + ') = −' + c + '.' },
        { t: 'x < ' + c, d: 'Divide by −' + a + ' and turn the sign: ' + ok + '.' }
      ], function () { return { t: 'x > −' + (c + 1), d: (a * c) + ' ÷ (−' + a + ') = −' + c + '.' }; }),
      steps: ['Divide both sides by −' + a, (a * c) + ' ÷ (−' + a + ') = −' + c, 'Dividing by a negative turns < into >: ' + ok]
    };
  }
  function t5n5C(hard) {
    var a = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var lim = a * x;
    var ok = String(x);
    return {
      idea: 't5n5-greatest-whole',
      q: 'What is the greatest whole number x that makes <b>' + a + 'x ≤ ' + lim + '</b> true?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(lim), d: a + ' × ' + lim + ' is much bigger than ' + lim + '. Divide: ' + lim + ' ÷ ' + a + ' = ' + x + '.' },
        { t: String(x + 1), d: a + ' × ' + (x + 1) + ' = ' + (a * (x + 1)) + ', which is bigger than ' + lim + '.' },
        { t: String(x - 1), d: a + ' × ' + x + ' = ' + lim + ', so ' + x + ' also works.' }
      ], function () { return { t: String(x + 2), d: lim + ' ÷ ' + a + ' = ' + x + '.' }; }),
      steps: ['Divide both sides by ' + a + ': x ≤ ' + x, 'The greatest whole number is ' + x, 'Answer: ' + ok]
    };
  }
  function t5n5D(hard) {
    var ok = 'When you multiply or divide by a negative number';
    return {
      idea: 't5n5-when-turn',
      q: 'When do you turn an inequality sign around?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'When you add or subtract a negative number anywhere', d: 'Adding or subtracting does not change the sign. Only multiplying or dividing by a negative does.' },
        { t: 'Every time you solve an inequality, whatever it is', d: 'Only when you multiply or divide by a negative: −2x > 6 gives x < −3.' },
        { t: 'When the answer turns out to be negative', d: 'The answer can be negative without turning the sign: x + 5 < 2 gives x < −3.' }
      ], function () { return { t: 'When the inequality has a minus sign in it', d: 'Only multiplying or dividing by a negative number turns the sign.' }; }),
      steps: ['Adding or subtracting a number keeps the inequality true', 'Multiplying or dividing by a negative turns the order around', 'So the sign turns only then']
    };
  }
  function t5n5E(hard) {
    var a = ri(2, hard ? 9 : 6), c = ri(2, hard ? 9 : 6);
    var ok = 'x ≥ ' + (a * c);
    return {
      idea: 't5n5-fraction-coefficient',
      q: 'Solve <b>x/' + a + ' ≥ ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≥ ' + c, d: 'Multiply both sides by ' + a + ': ' + c + ' × ' + a + ' = ' + (a * c) + '.' },
        { t: 'x ≤ ' + (a * c), d: 'Multiplying by a positive number keeps the sign: ' + ok + '.' },
        { t: 'x ≥ ' + (c + a), d: 'Multiply, do not add: ' + c + ' × ' + a + ' = ' + (a * c) + '.' }
      ], function () { return { t: 'x ≥ ' + (a * c + 1), d: c + ' × ' + a + ' = ' + (a * c) + '.' }; }),
      steps: ['Multiply both sides by ' + a, 'x ≥ ' + c + ' × ' + a, 'Answer: ' + ok]
    };
  }
  function t5n5F(hard) {
    var c = ri(2, hard ? 9 : 6);
    var ok = 'x < −' + c;
    return {
      idea: 't5n5-minus-x',
      q: 'Solve <b>−x > ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x > −' + c, d: 'Multiply by −1 and turn the sign: −x > ' + c + ' gives ' + ok + '.' },
        { t: 'x < ' + c, d: 'The minus sign moves to the answer: ' + ok + '.' },
        { t: 'x > ' + c, d: 'Multiply both sides by −1: the sign turns and the answer is negative.' }
      ], function () { return { t: 'x < −' + (c + 1), d: '−x > ' + c + ' means ' + ok + '.' }; }),
      steps: ['Multiply both sides by −1', 'The sign turns around: x < −' + c, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-5').gen, [t5n5A, t5n5B, t5n5C, t5n5D, t5n5E, t5n5F]);

  /* ---- 5-6 ---- */
  function t5n6A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var lim = a * x + b;
    var ok = 'x < ' + x;
    return {
      idea: 't5n6-find-x',
      q: 'Find x: <b>' + a + 'x + ' + b + ' < ' + lim + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x < ' + (lim - b), d: 'Divide by ' + a + ' after subtracting: ' + (lim - b) + ' ÷ ' + a + ' = ' + x + '.' },
        { t: 'x > ' + x, d: 'Dividing by ' + a + ' (positive) keeps the sign: ' + ok + '.' },
        { t: 'x < ' + lim, d: 'Subtract ' + b + ' first: ' + lim + ' − ' + b + ' = ' + (lim - b) + ', then divide by ' + a + '.' }
      ], function () { return { t: 'x < ' + (x + 1), d: 'Subtract ' + b + ', then divide by ' + a + ': x < ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': ' + a + 'x < ' + (lim - b), 'Divide by ' + a + ': x < ' + x, 'Answer: ' + ok]
    };
  }
  function t5n6B(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var c = a * x - b;
    var ok = 'x ≥ ' + x;
    return {
      idea: 't5n6-solve-ge',
      q: 'Solve <b>' + a + 'x − ' + b + ' ≥ ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≥ ' + (c + b), d: 'Add ' + b + ' first: ' + c + ' + ' + b + ' = ' + (c + b) + ', then divide by ' + a + '.' },
        { t: 'x ≤ ' + x, d: 'Adding and dividing by a positive number keeps the sign: ' + ok + '.' },
        { t: 'x ≥ ' + (c - b), d: 'Add ' + b + ': ' + c + ' + ' + b + ' = ' + (c + b) + ', then divide by ' + a + '.' }
      ], function () { return { t: 'x ≥ ' + (x + 1), d: c + ' + ' + b + ' = ' + (c + b) + ', and ' + (c + b) + ' ÷ ' + a + ' = ' + x + '.' }; }),
      steps: ['Add ' + b + ' to both sides: ' + a + 'x ≥ ' + (c + b), 'Divide by ' + a + ': x ≥ ' + x, 'Answer: ' + ok]
    };
  }
  function t5n6C(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(3, hard ? 12 : 8), x = ri(2, hard ? 9 : 6);
    var c = -a * x + b;
    var ok = 'x ≥ ' + x;
    return {
      idea: 't5n6-negative-coefficient',
      q: 'Solve <b>−' + a + 'x + ' + b + ' ≤ ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≤ ' + x, d: 'Dividing by −' + a + ' turns the sign around: ' + ok + '.' },
        { t: 'x ≥ −' + x, d: 'Subtract ' + b + ': −' + a + 'x ≤ ' + (c - b) + ', then divide by −' + a + '.' },
        { t: 'x ≤ −' + x, d: 'Divide by −' + a + ' and turn the sign: ' + ok + '.' }
      ], function () { return { t: 'x ≥ ' + (x + 1), d: (c - b) + ' ÷ (−' + a + ') = ' + x + ', and the sign turns.' }; }),
      steps: ['Subtract ' + b + ': −' + a + 'x ≤ ' + (c - b), 'Divide by −' + a + ' and turn the sign: x ≥ ' + x, 'Answer: ' + ok]
    };
  }
  function t5n6D(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(1, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var lim = a * x + b;
    var ok = String(x + 1);
    return {
      idea: 't5n6-which-value-true',
      q: 'Which value of x makes <b>' + a + 'x + ' + b + ' > ' + lim + '</b> true?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x), d: a + ' × ' + x + ' + ' + b + ' = ' + lim + ', which is not bigger than ' + lim + '.' },
        { t: String(x - 1), d: a + ' × ' + (x - 1) + ' + ' + b + ' = ' + (a * (x - 1) + b) + ', which is smaller.' },
        { t: String(lim), d: 'x must be bigger than ' + x + ': ' + (x + 1) + ' works.' }
      ], function () { return { t: String(x + 2), d: a + ' × ' + x + ' + ' + b + ' = ' + lim + ', so x must be bigger than ' + x + '.' }; }),
      steps: ['Solve: ' + a + 'x > ' + (lim - b), 'x > ' + x, 'So ' + (x + 1) + ' is the first value that works']
    };
  }
  moreIdeas(LbyCode(T5, '5-6').gen, [t5n6A, t5n6B, t5n6C, t5n6D]);

  /* ---- 5-2 ---- */
  function t5n2A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), x = ri(2, hard ? 9 : 6);
    var c = a * x + b;
    var ok = String(x);
    return {
      idea: 't5n2-find-x',
      q: 'Find x: <b>' + a + 'x + ' + b + ' = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(c - b), d: 'Divide by ' + a + ' after subtracting: ' + (c - b) + ' ÷ ' + a + ' = ' + x + '.' },
        { t: String(c + b), d: 'Subtract ' + b + ': ' + c + ' − ' + b + ' = ' + (c - b) + ', then divide by ' + a + '.' },
        { t: String(c), d: 'Subtract ' + b + ' then divide by ' + a + ': ' + ok + '.' }
      ], function () { return { t: String(x + 1), d: c + ' − ' + b + ' = ' + (c - b) + ', and ' + (c - b) + ' ÷ ' + a + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': ' + a + 'x = ' + (c - b), 'Divide by ' + a + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n2B(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), x = ri(2, hard ? 9 : 6);
    var c = -a * x + b;
    var ok = String(x);
    return {
      idea: 't5n2-negative',
      q: 'Solve <b>−' + a + 'x + ' + b + ' = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(-x), d: 'Subtract ' + b + ': −' + a + 'x = ' + (c - b) + ', and ' + (c - b) + ' ÷ (−' + a + ') = ' + x + '.' },
        { t: String(c - b), d: 'Divide by −' + a + ' as well: ' + (c - b) + ' ÷ (−' + a + ') = ' + x + '.' },
        { t: String(x + 1), d: (c - b) + ' ÷ (−' + a + ') = ' + x + '.' }
      ], function () { return { t: String(x - 1), d: (c - b) + ' ÷ (−' + a + ') = ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': −' + a + 'x = ' + (c - b), 'Divide by −' + a + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n2C(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), x = ri(2, hard ? 9 : 6);
    var c = a * x + b;
    var ok = 'Yes — ' + a + ' × ' + x + ' + ' + b + ' = ' + c;
    return {
      idea: 't5n2-check-solution',
      q: 'Is <b>x = ' + x + '</b> the solution of <b>' + a + 'x + ' + b + ' = ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — the answer is ' + (c - b), d: 'Put x = ' + x + ' in: ' + a + ' × ' + x + ' + ' + b + ' = ' + c + ', so it is correct.' },
        { t: 'No — the answer is ' + (c + b), d: 'Put x = ' + x + ' in: ' + a + ' × ' + x + ' = ' + (a * x) + ', and ' + (a * x) + ' + ' + b + ' = ' + c + '.' },
        { t: 'Only if x is positive', d: 'Substitution works for every number: ' + a + ' × ' + x + ' + ' + b + ' = ' + c + '.' }
      ], function () { return { t: 'No — it does not work', d: a + ' × ' + x + ' + ' + b + ' = ' + c + ', so it works.' }; }),
      steps: ['Put x = ' + x + ' in the left side', a + ' × ' + x + ' = ' + (a * x), (a * x) + ' + ' + b + ' = ' + c + ', so it is the solution']
    };
  }
  function t5n2D(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), k = ri(2, hard ? 9 : 6);
    var x = a * k, c = k + b;
    var ok = String(x);
    return {
      idea: 't5n2-fraction',
      q: 'Solve <b>x/' + a + ' + ' + b + ' = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(c - b), d: 'Multiply by ' + a + ' at the end: (' + (c - b) + ') × ' + a + ' = ' + (a * (c - b)) + '.' },
        { t: String(c + b), d: 'Subtract ' + b + ' first: ' + c + ' − ' + b + ' = ' + (c - b) + ', then multiply by ' + a + '.' },
        { t: String(a * b), d: 'Subtract ' + b + ' then multiply by ' + a + ': ' + ok + '.' }
      ], function () { return { t: String(x + a), d: '(' + (c - b) + ') × ' + a + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': x/' + a + ' = ' + (c - b), 'Multiply by ' + a + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-2').gen, [t5n2A, t5n2B, t5n2C, t5n2D]);

  /* ---- 5-7 ---- */
  function t5n7A(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var lim = a * (x + b);
    var ok = 'x < ' + x;
    return {
      idea: 't5n7-brackets',
      q: 'Solve <b>' + a + '(x + ' + b + ') < ' + lim + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x < ' + (lim - b), d: 'Divide by ' + a + ' first: ' + lim + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + '.' },
        { t: 'x > ' + x, d: 'Dividing by ' + a + ' (positive) keeps the sign: ' + ok + '.' },
        { t: 'x < ' + (x + b), d: 'Subtract ' + b + ' at the end: ' + (x + b) + ' − ' + b + ' = ' + x + '.' }
      ], function () { return { t: 'x < ' + (x + 1), d: lim + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + ': x < ' + x + '.' }; }),
      steps: ['Divide both sides by ' + a + ': x + ' + b + ' < ' + (x + b), 'Subtract ' + b + ': x < ' + x, 'Answer: ' + ok]
    };
  }
  function t5n7B(hard) {
    var a = ri(3, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), c = ri(1, a - 1), x = ri(2, hard ? 9 : 6);
    var d = (a - c) * x + b;
    var ok = 'x > ' + x;
    return {
      idea: 't5n7-x-both-sides',
      q: 'Solve <b>' + a + 'x + ' + b + ' > ' + c + 'x + ' + d + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x < ' + x, d: 'Subtract ' + c + 'x: ' + (a - c) + 'x > ' + (d - b) + ', and ' + (a - c) + ' is positive so the sign stays.' },
        { t: 'x > ' + (d - b), d: 'Subtract ' + c + 'x first: ' + (a - c) + 'x > ' + (d - b) + ', then divide by ' + (a - c) + '.' },
        { t: 'x > ' + (a - c), d: 'Divide ' + (d - b) + ' by ' + (a - c) + ': x > ' + x + '.' }
      ], function () { return { t: 'x > ' + (x + 1), d: (d - b) + ' ÷ ' + (a - c) + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + c + 'x: ' + (a - c) + 'x + ' + b + ' > ' + d, 'Subtract ' + b + ': ' + (a - c) + 'x > ' + (d - b), 'Divide by ' + (a - c) + ': ' + ok]
    };
  }
  function t5n7C(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(1, hard ? 6 : 4), c = ri(1, a - 1), x = ri(3, hard ? 9 : 6);
    var lim = (a - c) * x - a * b;
    var ok = 'x ≤ ' + x;
    return {
      idea: 't5n7-distribute-subtract',
      q: 'Solve <b>' + a + '(x − ' + b + ') ≤ ' + c + 'x + ' + lim + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≥ ' + x, d: 'The coefficient of x is ' + (a - c) + ', which is positive, so the sign stays ≤.' },
        { t: 'x ≤ ' + (x + b), d: 'Expand first: ' + a + 'x − ' + (a * b) + ' ≤ ' + c + 'x + ' + lim + '.' },
        { t: 'x ≤ ' + (a * b), d: 'Expand and collect: ' + (a - c) + 'x ≤ ' + ((a - c) * x) + ', so x ≤ ' + x + '.' }
      ], function () { return { t: 'x ≤ ' + (x + 1), d: 'Expand and collect: ' + (a - c) + 'x ≤ ' + ((a - c) * x) + ', so x ≤ ' + x + '.' }; }),
      steps: ['Expand: ' + a + 'x − ' + (a * b) + ' ≤ ' + c + 'x + ' + lim, 'Subtract ' + c + 'x: ' + (a - c) + 'x − ' + (a * b) + ' ≤ ' + lim, 'Add ' + (a * b) + ': ' + (a - c) + 'x ≤ ' + ((a - c) * x) + ', so ' + ok]
    };
  }
  function t5n7D(hard) {
    var a = ri(3, hard ? 9 : 6), b = ri(1, hard ? 9 : 6), c = ri(1, a - 1), x = ri(3, hard ? 9 : 6);
    var d = (a - c) * x - b;
    var ok = 'x < ' + x;
    return {
      idea: 't5n7-find-x',
      q: 'Find x: <b>' + a + 'x − ' + b + ' < ' + c + 'x + ' + d + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x > ' + x, d: 'Subtract ' + c + 'x and add ' + b + ': ' + (a - c) + 'x < ' + (d + b) + ', and ' + (a - c) + ' is positive.' },
        { t: 'x < ' + (d + b), d: 'Divide ' + (d + b) + ' by ' + (a - c) + ': x < ' + x + '.' },
        { t: 'x < ' + (a - c), d: 'The coefficient ' + (a - c) + ' is not the answer: ' + (d + b) + ' ÷ ' + (a - c) + ' = ' + x + '.' }
      ], function () { return { t: 'x < ' + (x + 1), d: (d + b) + ' ÷ ' + (a - c) + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + c + 'x: ' + (a - c) + 'x − ' + b + ' < ' + d, 'Add ' + b + ': ' + (a - c) + 'x < ' + (d + b), 'Divide by ' + (a - c) + ': ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-7').gen, [t5n7A, t5n7B, t5n7C, t5n7D]);

  /* ---- 5-3 ---- */
  function t5n3A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var c = a * (x + b);
    var ok = String(x);
    return {
      idea: 't5n3-find-x',
      q: 'Find x: <b>' + a + '(x + ' + b + ') = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x + b), d: 'Divide by ' + a + ' first: ' + c + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + '.' },
        { t: String(c - b), d: 'Divide by ' + a + ' as well: ' + c + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + ' = ' + x + '.' },
        { t: String(x - b), d: c + ' ÷ ' + a + ' = ' + (x + b) + ', so x = ' + (x + b) + ' − ' + b + ' = ' + x + '.' }
      ], function () { return { t: String(x + 1), d: c + ' ÷ ' + a + ' = ' + (x + b) + ', then ' + (x + b) + ' − ' + b + ' = ' + x + '.' }; }),
      steps: ['Divide both sides by ' + a + ': x + ' + b + ' = ' + (x + b), 'Subtract ' + b + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n3B(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var c = a * (x - b);
    var ok = String(x);
    return {
      idea: 't5n3-minus-inside',
      q: 'Solve <b>' + a + '(x − ' + b + ') = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x - 2 * b), d: 'Divide by ' + a + ': ' + c + ' ÷ ' + a + ' = ' + (x - b) + ', then ADD ' + b + ' (because of the minus).' },
        { t: String(x - b), d: 'After dividing you have x − ' + b + ' = ' + (x - b) + ', so x = ' + x + '.' },
        { t: String(x + b), d: 'Check: ' + a + ' × (' + x + ' − ' + b + ') = ' + c + '.' }
      ], function () { return { t: String(x + 1), d: c + ' ÷ ' + a + ' = ' + (x - b) + ', so x = ' + (x - b) + ' + ' + b + ' = ' + x + '.' }; }),
      steps: ['Divide by ' + a + ': x − ' + b + ' = ' + (x - b), 'Add ' + b + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n3C(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(2, hard ? 9 : 6), c = ri(2, hard ? 6 : 4), x = ri(2, hard ? 9 : 6);
    var total = a * (x + b) + c * x;
    var ok = String(x);
    return {
      idea: 't5n3-bracket-plus-x',
      q: 'Solve <b>' + a + '(x + ' + b + ') + ' + c + 'x = ' + total + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x + b), d: 'Expand first: ' + a + 'x + ' + (a * b) + ' + ' + c + 'x = ' + total + ', so ' + (a + c) + 'x = ' + (total - a * b) + '.' },
        { t: String(total - a * b), d: 'Divide by ' + (a + c) + ' as well: ' + (total - a * b) + ' ÷ ' + (a + c) + ' = ' + x + '.' },
        { t: String(x + 1), d: 'Expand and collect: ' + (a + c) + 'x + ' + (a * b) + ' = ' + total + ', so x = ' + x + '.' }
      ], function () { return { t: String(x - 1), d: (total - a * b) + ' ÷ ' + (a + c) + ' = ' + x + '.' }; }),
      steps: ['Expand: ' + a + 'x + ' + (a * b) + ' + ' + c + 'x = ' + total, 'Collect: ' + (a + c) + 'x + ' + (a * b) + ' = ' + total, (a + c) + 'x = ' + (total - a * b) + ', so x = ' + x]
    };
  }
  function t5n3D(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(2, hard ? 9 : 6), x = ri(1, hard ? 9 : 6);
    var c = -a * (x - b);
    var ok = String(x);
    return {
      idea: 't5n3-negative-outside',
      q: 'Solve <b>−' + a + '(x − ' + b + ') = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b - x), d: 'Divide by −' + a + ': ' + c + ' ÷ (−' + a + ') = ' + (b - x) + ', so x − ' + b + ' = ' + (b - x) + ' and x = ' + x + '.' },
        { t: String(-x), d: 'Check: −' + a + ' × (' + x + ' − ' + b + ') = ' + c + '.' },
        { t: String(x + b), d: 'Check: −' + a + ' × (' + (x + b) + ' − ' + b + ') = ' + (-a * x) + ', not ' + c + '.' }
      ], function () { return { t: String(x + 1), d: c + ' ÷ (−' + a + ') = ' + (b - x) + ', so x = ' + x + '.' }; }),
      steps: ['Divide by −' + a + ': x − ' + b + ' = ' + (b - x), 'Add ' + b + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-3').gen, [t5n3A, t5n3B, t5n3C, t5n3D]);

  /* ---- 5-2 (تكملة) ---- */
  function t5n2E(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), x = ri(2, hard ? 9 : 6);
    var c = a * x - b;
    var ok = String(x);
    return {
      idea: 't5n2-which-value',
      q: 'Which value of x solves <b>' + a + 'x − ' + b + ' = ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x + 1), d: a + ' × ' + (x + 1) + ' − ' + b + ' = ' + (a * (x + 1) - b) + '.' },
        { t: String(c + b), d: 'Add ' + b + ' then divide by ' + a + ': ' + (c + b) + ' ÷ ' + a + ' = ' + x + '.' },
        { t: String(c), d: 'Add ' + b + ' first: ' + c + ' + ' + b + ' = ' + (c + b) + ', then divide by ' + a + '.' }
      ], function () { return { t: String(x - 1), d: a + ' × ' + x + ' − ' + b + ' = ' + c + '.' }; }),
      steps: ['Add ' + b + ': ' + a + 'x = ' + (c + b), 'Divide by ' + a + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n2F(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(1, hard ? 9 : 6), x = a * ri(1, hard ? 9 : 6);
    var c = x / a + b;
    var ok = String(x);
    return {
      idea: 't5n2-divide-first',
      q: 'Solve <b>x/' + a + ' − ' + b + ' = ' + (x / a - b) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x / a), d: 'Add ' + b + ' then multiply by ' + a + ': (' + (x / a - b) + ' + ' + b + ') × ' + a + ' = ' + x + '.' },
        { t: String(x / a - b), d: 'Add ' + b + ' first: ' + (x / a - b) + ' + ' + b + ' = ' + (x / a) + ', then multiply by ' + a + '.' },
        { t: String(a * b), d: '(' + (x / a) + ') × ' + a + ' = ' + x + '.' }
      ], function () { return { t: String(x + a), d: '(' + (x / a) + ') × ' + a + ' = ' + x + '.' }; }),
      steps: ['Add ' + b + ': x/' + a + ' = ' + (x / a), 'Multiply by ' + a + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n2G(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), n = ri(2, hard ? 9 : 6);
    var c = a * n - b;
    var ok = String(n);
    return {
      idea: 't5n2-story',
      q: 'A number times <b>' + a + '</b>, minus <b>' + b + '</b>, is <b>' + c + '</b>.<br><b>What is the number?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(c + b), d: 'Add ' + b + ' then divide by ' + a + ': ' + (c + b) + ' ÷ ' + a + ' = ' + n + '.' },
        { t: String(c - b), d: 'Add ' + b + ' first: ' + c + ' + ' + b + ' = ' + (c + b) + ', then divide by ' + a + '.' },
        { t: String(a + b), d: 'The equation is ' + a + 'n − ' + b + ' = ' + c + ', so n = ' + n + '.' }
      ], function () { return { t: String(n + 1), d: a + ' × ' + n + ' − ' + b + ' = ' + c + '.' }; }),
      steps: ['Write it: ' + a + 'n − ' + b + ' = ' + c, 'Add ' + b + ': ' + a + 'n = ' + (c + b) + ', so n = ' + n, 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-2').gen, [t5n2E, t5n2F, t5n2G]);

  /* ---- 5-6 (تكملة) ---- */
  function t5n6E(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 12 : 9), x = ri(2, hard ? 9 : 6);
    var c = a * x + b;
    var ok = 'x ≥ ' + x;
    return {
      idea: 't5n6-which-values',
      q: 'Which values of x solve <b>' + a + 'x + ' + b + ' ≥ ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≤ ' + x, d: 'Dividing by ' + a + ' (positive) keeps the sign: ' + ok + '.' },
        { t: 'x ≥ ' + (c - b), d: 'Subtract ' + b + ' then divide by ' + a + ': ' + (c - b) + ' ÷ ' + a + ' = ' + x + '.' },
        { t: 'x ≥ ' + c, d: 'Subtract ' + b + ' first: ' + c + ' − ' + b + ' = ' + (c - b) + '.' }
      ], function () { return { t: 'x ≥ ' + (x + 1), d: (c - b) + ' ÷ ' + a + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + b + ': ' + a + 'x ≥ ' + (c - b), 'Divide by ' + a + ': x ≥ ' + x, 'Answer: ' + ok]
    };
  }
  function t5n6F(hard) {
    var box = ri(20, hard ? 60 : 40), driver = ri(50, hard ? 90 : 70), max = driver + box * ri(3, hard ? 9 : 6);
    var ok = box + 'b + ' + driver + ' ≤ ' + max;
    return {
      idea: 't5n6-van',
      q: 'A van can carry at most <b>' + max + ' kg</b>. The driver weighs <b>' + driver + ' kg</b> and each box weighs <b>' + box + ' kg</b>.<br><b>Which inequality gives the number of boxes b?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: box + 'b + ' + driver + ' ≥ ' + max, d: '"At most" means the total cannot be more, so use ≤.' },
        { t: box + 'b + ' + driver + ' < ' + max, d: '"At most" allows the limit itself, so use ≤: ' + ok + '.' },
        { t: box + 'b ≤ ' + max, d: 'The driver weighs ' + driver + ' kg and must be added: ' + ok + '.' }
      ], function () { return { t: box + 'b − ' + driver + ' ≤ ' + max, d: 'The driver is added: ' + ok + '.' }; }),
      steps: ['Boxes: ' + box + 'b', 'Plus the driver: ' + box + 'b + ' + driver, 'At most ' + max + ': ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-6').gen, [t5n6E, t5n6F]);

  /* ---- 5-7 (تكملة) ---- */
  function t5n7E(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(2, hard ? 9 : 6), x = ri(3, hard ? 9 : 6);
    var c = pick([2, 3, 4, 5].filter(function (v) { return v !== a; }));
    var d = a * (x + b) - c * x;
    var ok = 'x < ' + x;
    return {
      idea: 't5n7-bracket-both-sides',
      q: 'Solve <b>' + a + '(x + ' + b + ') > ' + c + 'x + ' + d + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x > ' + x, d: 'The coefficient of x is ' + (a - c) + ', which is positive, so the sign stays >.' },
        { t: 'x < ' + (d - a * b), d: 'Expand: ' + a + 'x + ' + (a * b) + ' > ' + c + 'x + ' + d + ', then collect.' },
        { t: 'x < ' + (a - c), d: 'Collect the x terms: ' + (a - c) + 'x > ' + (d - a * b) + ', so x < ' + x + '.' }
      ], function () { return { t: 'x < ' + (x + 1), d: (d - a * b) + ' ÷ ' + (a - c) + ' = ' + x + '.' }; }),
      steps: ['Expand: ' + a + 'x + ' + (a * b) + ' > ' + c + 'x + ' + d, 'Collect: ' + (a - c) + 'x > ' + (d - a * b), 'Divide by ' + (a - c) + ': ' + ok]
    };
  }
  function t5n7F(hard) {
    var a = ri(3, hard ? 9 : 6), c = ri(1, a - 1), b = ri(1, hard ? 9 : 6), x = ri(3, hard ? 9 : 6);
    var d = (a - c) * x + b;
    var ok = 'x ≤ ' + x;
    return {
      idea: 't5n7-find-x-le',
      q: 'Find x: <b>' + a + 'x − ' + b + ' ≤ ' + c + 'x + ' + (d - 2 * b) + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'x ≥ ' + x, d: 'The coefficient of x is ' + (a - c) + ', positive, so the sign stays ≤.' },
        { t: 'x ≤ ' + (d - 2 * b + b), d: 'Add ' + b + ' first, then divide by ' + (a - c) + ': x ≤ ' + x + '.' },
        { t: 'x ≤ ' + (a - c), d: 'Collect: ' + (a - c) + 'x ≤ ' + (d - b) + ', so x ≤ ' + x + '.' }
      ], function () { return { t: 'x ≤ ' + (x + 1), d: (d - b) + ' ÷ ' + (a - c) + ' = ' + x + '.' }; }),
      steps: ['Subtract ' + c + 'x: ' + (a - c) + 'x − ' + b + ' ≤ ' + (d - 2 * b), 'Add ' + b + ': ' + (a - c) + 'x ≤ ' + (d - b), 'Divide by ' + (a - c) + ': ' + ok]
    };
  }
  moreIdeas(LbyCode(T5, '5-7').gen, [t5n7E, t5n7F]);

  /* ---- 5-3 (تكملة) ---- */
  function t5n3E(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6);
    var ok = 'Infinitely many — both sides are the same';
    return {
      idea: 't5n3-same-both-sides',
      q: 'How many solutions does <b>' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + '</b> have?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Exactly one solution, at x = 0', d: 'Expand the left side: ' + a + 'x + ' + (a * b) + '. Both sides are identical, so every x works.' },
        { t: 'No solution at all for this equation, ever', d: 'Both sides are the same: ' + a + 'x + ' + (a * b) + ', so every x is a solution.' },
        { t: 'Exactly two solutions for x', d: 'A linear equation cannot have exactly two. Here every x works.' }
      ], function () { return { t: 'Exactly ' + a + ' solutions', d: 'Both sides are identical, so every x works.' }; }),
      steps: ['Expand: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b), 'Both sides are identical', 'So every value of x is a solution']
    };
  }
  function t5n3F(hard) {
    var a = ri(2, hard ? 6 : 4), c = ri(2, hard ? 6 : 4);
    if (a === c) { c = c + 1; }
    var x = ri(2, hard ? 9 : 6);
    var kk = 1;
    if (a < c) kk = Math.ceil(((c - a) * x) / (a * c)) + 1;
    var b = c * kk;
    var d = ((a - c) * x + a * b) / c;
    var ok = String(x);
    return {
      idea: 't5n3-both-sides',
      q: 'Solve <b>' + a + '(x + ' + b + ') = ' + c + '(x + ' + d + ')</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round(x) + 1), d: 'Expand both sides: ' + a + 'x + ' + (a * b) + ' = ' + c + 'x + ' + (c * d) + ', then collect.' },
        { t: String(Math.round(x) - 1), d: 'Expand both sides: ' + a + 'x + ' + (a * b) + ' = ' + c + 'x + ' + (c * d) + '.' },
        { t: String(a * b), d: 'Collect the x terms first: (' + a + ' − ' + c + ')x = ' + (c * d - a * b) + '.' }
      ], function () { return { t: String(Math.round(x) + 2), d: '(' + a + ' − ' + c + ')x = ' + (c * d - a * b) + ', so x = ' + Math.round(x) + '.' }; }),
      steps: ['Expand: ' + a + 'x + ' + (a * b) + ' = ' + c + 'x + ' + (c * d), 'Collect: ' + (a - c) + 'x = ' + (c * d - a * b), 'Divide: x = ' + Math.round(x)]
    };
  }
  function t5n3G(hard) {
    var a = ri(2, hard ? 6 : 4), b = ri(1, hard ? 6 : 4), x = ri(2, hard ? 9 : 6);
    var total = a * (2 * x - b);
    var ok = String(x);
    return {
      idea: 't5n3-coefficient-inside',
      q: 'Solve <b>' + a + '(2x − ' + b + ') = ' + total + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(2 * x - b), d: 'Divide by ' + a + ': 2x − ' + b + ' = ' + (2 * x - b) + ', then x = ' + x + '.' },
        { t: String(x - b), d: 'After dividing: 2x − ' + b + ' = ' + (2 * x - b) + ', so 2x = ' + (2 * x) + '.' },
        { t: String(2 * x), d: 'Divide by 2 at the end: 2x = ' + (2 * x) + ', so x = ' + x + '.' }
      ], function () { return { t: String(x + 1), d: '2x − ' + b + ' = ' + (2 * x - b) + ', so 2x = ' + (2 * x) + ' and x = ' + x + '.' }; }),
      steps: ['Divide by ' + a + ': 2x − ' + b + ' = ' + (2 * x - b), 'Add ' + b + ': 2x = ' + (2 * x), 'Divide by 2: x = ' + x]
    };
  }
  moreIdeas(LbyCode(T5, '5-3').gen, [t5n3E, t5n3F, t5n3G]);

  function t5n3H(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var c = a * (x + b);
    var ok = String(x);
    return {
      idea: 't5n3-solve-for-x',
      q: 'Solve for x: <b>' + a + '(x + ' + b + ') = ' + c + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(x + b), d: 'Divide by ' + a + ' first: ' + c + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + '.' },
        { t: String(c - b), d: 'Divide by ' + a + ' too: ' + c + ' ÷ ' + a + ' = ' + (x + b) + ', so x = ' + x + '.' },
        { t: String(a * b), d: 'The answer is ' + x + ': ' + a + ' × (' + x + ' + ' + b + ') = ' + c + '.' }
      ], function () { return { t: String(x + 1), d: c + ' ÷ ' + a + ' = ' + (x + b) + ', then ' + (x + b) + ' − ' + b + ' = ' + x + '.' }; }),
      steps: ['Divide both sides by ' + a + ': x + ' + b + ' = ' + (x + b), 'Subtract ' + b + ': x = ' + x, 'Answer: ' + ok]
    };
  }
  function t5n3I(hard) {
    var b = ri(2, hard ? 9 : 6), a = ri(2, hard ? 9 : 6), x = ri(2, hard ? 9 : 6);
    var c = a * (x + b);
    var ok = String(x);
    return {
      idea: 't5n3-story',
      q: 'A number plus <b>' + b + '</b>, times <b>' + a + '</b>, is <b>' + c + '</b>.<br><b>What is the number?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(c - b), d: 'Divide by ' + a + ' first: ' + c + ' ÷ ' + a + ' = ' + (x + b) + ', then subtract ' + b + '.' },
        { t: String(x + b), d: 'That is the number plus ' + b + '. Subtract ' + b + ': ' + x + '.' },
        { t: String(a + b), d: 'The equation is ' + a + '(x + ' + b + ') = ' + c + ', so x = ' + x + '.' }
      ], function () { return { t: String(x + 1), d: c + ' ÷ ' + a + ' = ' + (x + b) + ', so x = ' + x + '.' }; }),
      steps: ['Write it: ' + a + '(x + ' + b + ') = ' + c, 'Divide by ' + a + ': x + ' + b + ' = ' + (x + b), 'So x = ' + x]
    };
  }
  moreIdeas(LbyCode(T5, '5-3').gen, [t5n3H, t5n3I]);


  hook();
})();
