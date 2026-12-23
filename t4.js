/* ============================================================
   AID Mathematics Academy · Grade 7 — t4.js
   Topic 4 · Generate Equivalent Expressions
   الدروس 4-1 → 4-8 (متطابقة مع كتاب الشغل المرفوع)
   ============================================================ */
(function () {
  'use strict';

  /* ─── أدوات ─── */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function n2s(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  /* يضمن 3 اختيارات غلط مختلفة عن الصحيح — ولها حد أقصى ضد أي تكرار لا نهائي */
  function fill3(ok, ws, fallback) {
    var seen = {}, out = [], i, tries = 0;
    seen[String(ok)] = 1;
    for (i = 0; i < ws.length && out.length < 3; i++) {
      var t = String(ws[i].t);
      if (!seen[t]) { seen[t] = 1; out.push(ws[i]); }
    }
    while (out.length < 3 && tries < 40) {
      tries++;
      var f = fallback();
      if (f && !seen[String(f.t)]) { seen[String(f.t)] = 1; out.push(f); }
    }
    var bump = 2;
    while (out.length < 3 && bump < 12) {
      var alt = String(ok).replace(/[0-9]+/g, function (n) { return String(parseInt(n, 10) + bump); });
      if (!seen[alt]) { seen[alt] = 1; out.push({ t: alt, d: 'Read the choices again and apply the steps in order.' }); }
      bump++;
    }
    return out;
  }
  /* ─── drawn figures: every table and diagram is real SVG from fig.js ─── */
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }

  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }
  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }

  function near(ok, d) {
    ok = String(ok);
    var m = ok.match(/^(.*?)([0-9]+)(\s*)$/);
    if (m) { return { t: m[1] + (parseInt(m[2], 10) + 1), d: d }; }
    return { t: ok.replace(/([0-9]+)(?=[^0-9]*$)/, function (n) { return String(parseInt(n, 10) + 1); }), d: d };
  }

  /* معامل 1 يُكتب x، ومعامل −1 يُكتب −x */
  function co(c, v) { return c === 1 ? v : (c === -1 ? '−' + v : (c < 0 ? '−' + Math.abs(c) + v : c + v)); }
  /* c·v + k مع حذف الحد الصفري */
  function lin(c, v, k) {
    var s = c === 0 ? '' : co(c, v);
    if (k === 0) return s || '0';
    if (!s) return (k < 0 ? '−' + Math.abs(k) : String(k));
    return s + (k < 0 ? ' − ' + Math.abs(k) : ' + ' + k);
  }
  /* c1·v1 + c2·v2 + k */
  function lin2(c1, v1, c2, v2, k) {
    var p = [], i, t, out;
    if (c1) p.push(co(c1, v1));
    if (c2) p.push(co(c2, v2));
    if (k) p.push(String(k));
    if (!p.length) return '0';
    out = p[0];
    for (i = 1; i < p.length; i++) { t = p[i]; out += (t.charAt(0) === '−') ? ' − ' + t.slice(1) : ' + ' + t; }
    return out;
  }

  var T4 = {
    id: 't4', num: 4, icon: '🧩', color: '#7c3aed',
    title: 'Generate Equivalent Expressions',
    sub: 'Writing, simplifying, expanding and factoring algebraic expressions',
    lessons: []
  };

  /* ═══════════ 4-1 Write and Evaluate Algebraic Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l1', code: '4-1', video: 'VyTPfg69xjI', title: 'Write and Evaluate Algebraic Expressions',
    sub: 'Words to expressions · Substituting values',
    calc: false,
    hintA: '🧭 Translate the words into math symbols step by step, or substitute the value and follow the order of operations.',
    hintB: '👣 Multiply before you add or subtract: first × and ÷, then + and −. And remember x means 1x.',
    hintC: '🗺️ Read the words in the order the operations happen: "5 more than twice n" is 2n + 5, not 5 + 2n written backwards.',
    guide: {
      key: 'An algebraic expression is a mix of numbers, variables and operations. To write one, translate the words. To evaluate one, substitute the value and follow the order of operations.',
      fig: fig({k:'table', a:{head:['words','expression'], rows:[['5 more than n','n + 5'],['3 times a number','3n']], colw:150, light:true}}),
      rules: [
        { h: 'COEFFICIENT', b: '3x + 5 → the number multiplying the variable' },
        { h: 'VARIABLE', b: '3x + 5 → the letter for an unknown number' },
        { h: 'CONSTANT', b: '3x + 5 → the number alone (never changes)' },
        { h: 'WATCH OUT', b: '"5 less than x" means x − 5 (NOT 5 − x)' }
      ],
      steps: [
        'Read the words one piece at a time and write a symbol for each piece, because a whole sentence written at once is where mistakes come from.',
        'Turn the multiplication words into a coefficient: twice n becomes 2n, three times a number becomes 3n.',
        'Turn the comparison words into the right operation and put them in the right order. More than means add on, and less than means take away from the first number.',
        'To evaluate, copy the expression and put the number in place of the letter, with brackets around it: 3x + 4 with x = 5 becomes 3(5) + 4.',
        'Work inside brackets first, then multiply, then add or subtract, because that is the order the operations must follow.',
        'Write the single value at the end, with no letter left in it.',
      ],
      ex: [
        { t: '5 more than twice n', s: [
          'Start with the piece that has the multiplication: twice n means 2 × n, so write 2n.',
          'More than means add on, so the 5 is added after the 2n.',
          'Write it in order: 2n + 5.',
          'Check by reading it back: 2n + 5 says twice n, then 5 more. That matches the words.',
        ] },
        { t: '3x + 4 when x = 5', s: [
          'Copy the expression and put the value in place of x, with brackets: 3(5) + 4.',
          'There are no brackets to work inside, so multiply first: 3 × 5 = 15.',
          'Now add: 15 + 4 = 19.',
          'Answer: 3x + 4 = 19 when x = 5.',
        ] },
      ],
      try: ['Write: 4 less than 3 times n', 'Evaluate 5x − 2 when x = 6', 'Evaluate 2(a − 3) + b when a = 7, b = 4'],
      tryAns: ['3n − 4', '28', '12']
    },
    gen: {
      easy: function () {
        if (Math.random() < 0.55) {
          var b = ri(2, 9), c = ri(2, 9), x = ri(2, 9);
          var ans = b * x + c;
          return {
            q: 'Evaluate ' + b + 'x + ' + c + ' when x = ' + x + '.',
            fig: fig({ k: 'table', a: { head: ['x', b + 'x + ' + c], rows: [[String(x), '?']], hi: ['0,1'] } }),
            ok: String(ans),
            wrong: fill3(String(ans), [
              { t: String(b * (x + c)), d: 'You multiplied ' + b + ' by (' + x + ' + ' + c + ') — the ' + c + ' is NOT inside parentheses. Multiply ' + b + ' × ' + x + ' first, then add ' + c + '.' },
              { t: String((b + c) * x), d: 'You added ' + b + ' + ' + c + ' first — order of operations says × before +, so ' + b + 'x + ' + c + ' = ' + (b * x) + ' + ' + c + '.' },
              { t: String(b + x + c), d: b + 'x means ' + b + ' × x, not ' + b + ' + x. So the value is (' + b + ' × ' + x + ') + ' + c + '.' }
            ], function () { return near(ans, 'Multiply first: ' + b + ' × ' + x + ' = ' + (b * x) + ', then add ' + c + '.'); }),
            steps: [
              'Substitute: ' + b + '(' + x + ') + ' + c,
              'Multiply first: ' + (b * x) + ' + ' + c,
              'Add: = ' + ans
            ]
          };
        }
        var a = ri(2, 9), b = ri(2, 9);
        while (b === a) { b = ri(2, 9); }
        var mode = ri(1, 3);
        if (mode === 1) {
          return {
            q: 'Write an expression for: "' + a + ' more than ' + b + ' times n".',
            fig: fig({ k: 'tiles', a: { x: b, unit: a, xlabel: 'n', caption: b + 'n + ' + a } }),
            ok: b + 'n + ' + a,
            wrong: [
              { t: a + 'n + ' + b, d: '"' + b + ' times n" = ' + b + 'n and then "' + a + ' MORE THAN" adds ' + a + ' → ' + b + 'n + ' + a + '.' },
              { t: b + '(n + ' + a + ')', d: 'Only the n is multiplied by ' + b + ' — "' + a + ' more than" comes after: ' + b + 'n + ' + a + '.' },
              { t: b + 'n − ' + a, d: '"more than" means ADD ' + a + ': ' + b + 'n + ' + a + '.' }
            ],
            steps: ['"times n" → ' + b + 'n', '"' + a + ' more than" → + ' + a, 'Expression: ' + b + 'n + ' + a]
          };
        }
        if (mode === 2) {
          return {
            q: 'Write an expression for: "' + a + ' less than ' + b + ' times n".',
            fig: fig({ k: 'tiles', a: { x: b, nu: a, xlabel: 'n', caption: b + 'n − ' + a } }),
            ok: b + 'n − ' + a,
            wrong: [
              { t: a + ' − ' + b + 'n', d: '"' + a + ' less than..." comes FROM the other amount: ' + b + 'n − ' + a + ', not ' + a + ' − ' + b + 'n.' },
              { t: b + '(n − ' + a + ')', d: 'The ' + a + ' is subtracted from the whole result, not from inside: ' + b + 'n − ' + a + '.' },
              { t: b + 'n + ' + a, d: '"LESS than" means subtract: ' + b + 'n − ' + a + '.' }
            ],
            steps: ['"times n" → ' + b + 'n', '"' + a + ' less than" → − ' + a, 'Expression: ' + b + 'n − ' + a]
          };
        }
        return {
          q: 'Write an expression for: "' + a + ' times the sum of n and ' + b + '".',
            fig: fig({ k: 'tape', a: { parts: [{ label: 'n' }, { label: String(b) }], totalLabel: a + ' × this sum' } }),
          ok: a + '(n + ' + b + ')',
          wrong: [
            { t: a + 'n + ' + b, d: '"the SUM of n and ' + b + '" is grouped: the ' + a + ' multiplies BOTH → ' + a + '(n + ' + b + ').' },
            { t: a + ' + ' + b + 'n', d: 'The ' + a + ' MULTIPLIES the whole sum: ' + a + '(n + ' + b + ').' },
            { t: a + 'n − ' + b, d: 'A sum means +: ' + a + '(n + ' + b + ').' }
          ],
          steps: ['"the sum of n and ' + b + '" → (n + ' + b + ')', '"' + a + ' times" the sum → ' + a + '(n + ' + b + ')', 'Expression: ' + a + '(n + ' + b + ')']
        };
      },
      medium: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var a = ri(2, 6), b = ri(2, 6), x = ri(2, 6), y = ri(2, 6);
          var ans = a * x + b * y;
          return {
            q: 'Evaluate ' + a + 'a + ' + b + 'b when a = ' + x + ' and b = ' + y + '.',
            fig: fig({ k: 'table', a: { head: ['a', 'b', a + 'a + ' + b + 'b'], rows: [[String(x), String(y), '?']], hi: ['0,2'] } }),
            ok: String(ans),
            wrong: fill3(String(ans), [
              { t: String(a * x + b + y), d: b + 'b means ' + b + ' × b = ' + b + ' × ' + y + ' = ' + (b * y) + ' — not ' + b + ' + ' + y + '.' },
              { t: String((a + b) * (x + y)), d: 'Multiply each term separately: (' + a + ' × ' + x + ') + (' + b + ' × ' + y + ') = ' + (a * x) + ' + ' + (b * y) + '.' },
              { t: String(a * b * x * y), d: 'The + sign separates the terms — multiply each term, then ADD: ' + (a * x) + ' + ' + (b * y) + '.' }
            ], function () { return near(ans, 'Multiply each term first, then add.'); }),
            steps: [
              'Substitute: ' + a + '(' + x + ') + ' + b + '(' + y + ')',
              'Multiply: ' + (a * x) + ' + ' + (b * y),
              'Add: = ' + ans
            ]
          };
        }
        if (mode === 2) {
          var x2 = ri(3, 9);
          var ans2 = x2 * x2 + ri(2, 9);
          var c2 = ans2 - x2 * x2;
          return {
            q: 'Evaluate x<sup>2</sup> + ' + c2 + ' when x = ' + x2 + '.',
            fig: fig({ k: 'table', a: { head: ['x', 'x² + ' + c2], rows: [[String(x2), '?']], hi: ['0,1'] } }),
            ok: String(ans2),
            wrong: [
              { t: String(2 * x2 + c2), d: 'x<sup>2</sup> is not 2x: ' + x2 + '<sup>2</sup> = ' + x2 + ' × ' + x2 + ' = ' + (x2 * x2) + '.' },
              { t: String(x2 + c2), d: 'x<sup>2</sup> means x × x = ' + (x2 * x2) + ' — not just x.' },
              { t: String(x2 * x2 * c2), d: 'The ' + c2 + ' is ADDED after squaring: ' + (x2 * x2) + ' + ' + c2 + '.' }
            ],
            steps: [
              'Square first: ' + x2 + '<sup>2</sup> = ' + (x2 * x2),
              'Add: ' + (x2 * x2) + ' + ' + c2,
              '= ' + ans2
            ]
          };
        }
        var b3 = ri(2, 6), inn = ri(2, 6), c3 = ri(2, 6), x3 = inn + ri(1, 4);
        var ans3 = b3 * (x3 + c3) + inn;
        return {
          q: 'Evaluate ' + b3 + '(x + ' + c3 + ') + ' + inn + ' when x = ' + x3 + '.',
            fig: fig({ k: 'table', a: { head: ['x', b3 + '(x + ' + c3 + ') + ' + inn], rows: [[String(x3), '?']], hi: ['0,1'] } }),
          ok: String(ans3),
          wrong: fill3(String(ans3), [
            { t: String(b3 * x3 + c3 + inn), d: 'The ' + b3 + ' multiplies BOTH numbers inside: ' + b3 + ' × ' + c3 + ' = ' + (b3 * c3) + ', then add ' + inn + '.' },
            { t: String(b3 * (x3 + c3 + inn)), d: 'The +' + inn + ' is OUTSIDE the parentheses — it is added at the end.' },
            { t: String((b3 + inn) * (x3 + c3)), d: 'Compute ' + b3 + '(' + x3 + ' + ' + c3 + ') = ' + (b3 * (x3 + c3)) + ' first, THEN add ' + inn + '.' }
          ], function () { return near(ans3, 'Parentheses first, then multiply, then add the outside number.'); }),
          steps: [
            'Substitute: ' + b3 + '(' + x3 + ' + ' + c3 + ') + ' + inn,
            'Parentheses: ' + x3 + ' + ' + c3 + ' = ' + (x3 + c3) + ', then × ' + b3 + ' = ' + (b3 * (x3 + c3)),
            'Add ' + inn + ': = ' + ans3
          ]
        };
      }
    }
  });

  /* ─── 4-1 أفكار إضافية ─── */
  function t4l1A(hard) {
    var a = ri(2, hard ? 12 : 8), b = ri(2, 9), v = pick(['x', 'n', 'y', 'm']);
    var ok = String(a);
    return {
      idea: 't4l1-coefficient',
      q: 'In the expression <b>' + a + v + ' + ' + b + '</b>, what is the <b>coefficient</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b), d: 'That is the constant term — it has no variable. The coefficient multiplies ' + v + '.' },
        { t: v, d: 'The variable is ' + v + '. Its coefficient is the number in front: ' + a + '.' },
        { t: String(a + b), d: 'Do not add them. The coefficient of ' + v + ' is only ' + a + '.' }
      ], function () { return { t: String(a + 1), d: 'The number multiplying ' + v + ' is ' + a + '.' }; }),
      steps: ['The coefficient is the number multiplying the variable', a + v + ' means ' + a + ' × ' + v, 'Coefficient = ' + a]
    };
  }
  function t4l1B(hard) {
    var a = ri(2, hard ? 12 : 8), b = ri(2, 15), v = pick(['x', 'n', 'y']);
    var ok = String(b);
    return {
      idea: 't4l1-constant',
      q: 'In the expression <b>' + a + v + ' + ' + b + '</b>, what is the <b>constant term</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(a), d: 'That is the coefficient of ' + v + '. The constant has no variable: ' + b + '.' },
        { t: a + v, d: 'That term has a variable, so it is not constant.' },
        { t: String(a + b), d: 'Do not add them. The constant term is just ' + b + '.' }
      ], function () { return { t: String(b + 2), d: 'The constant term is the number without a variable: ' + b + '.' }; }),
      steps: ['A constant term has no variable', a + v + ' has the variable ' + v, 'The constant term is ' + b]
    };
  }
  function t4l1C(hard) {
    var m = hard ? ri(3, 7) : ri(2, 5), c = ri(1, hard ? 9 : 5), n1v = ri(1, 4), n2v = 5, n3v = 6;
    var ok = m + 'n + ' + c;
    return {
      idea: 't4l1-table',
      q: 'The table shows the value of an expression for three values of n.<br><b>Which expression matches the table?</b>',
      fig: fig({ k: 'table', a: { head: ['n', 'Value'], rows: [[String(n1v), String(m * n1v + c)], [String(n2v), String(m * n2v + c)], [String(n3v), String(m * n3v + c)]], colw: 100 } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: m + 'n', d: 'With n = ' + n1v + ' that gives ' + (m * n1v) + ', not ' + (m * n1v + c) + '. You still need the + ' + c + '.' },
        { t: (m + c) + 'n', d: 'Check n = ' + n1v + ': ' + (m + c) + ' × ' + n1v + ' = ' + ((m + c) * n1v) + ', not ' + (m * n1v + c) + '.' },
        { t: 'n + ' + (m + c), d: 'The value grows by ' + m + ' each time, so n is multiplied by ' + m + '.' }
      ], function () { return { t: m + 'n + ' + (c + 1), d: 'Value = ' + m + ' × n + ' + c + ', so the expression is ' + ok + '.' }; }),
      steps: ['Each step of n adds ' + m + ' → coefficient ' + m, 'At n = ' + n1v + ': ' + m + ' × ' + n1v + ' = ' + (m * n1v) + ', and the table shows ' + (m * n1v + c), 'So the expression is ' + ok]
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l1A, t4l1B, t4l1C]);

  /* ═══════════ 4-2 Generate Equivalent Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l2', code: '4-2', video: 'MRfNIAVXec8', title: 'Generate Equivalent Expressions',
    sub: 'Properties of operations · Testing equivalence',
    calc: false,
    hintA: '🧭 Two expressions are equivalent if they have the SAME value for EVERY value of the variable.',
    hintB: '👣 Commutative = swap order · Associative = move parentheses · Identity = +0 or ×1 · Distributive = multiply every term inside.',
    hintC: '🗺️ Name the property first: distributing multiplies every term inside; commutative only swaps the order; associative only moves the brackets.',
    guide: {
      key: 'Equivalent expressions have the same value for every value of the variable. We can generate them with the properties of operations.',
      fig: fig({k:'areaModel', a:{cols:['x','2'], rows:[{label:'3', cells:['3x','6']}], caption:'3(x + 2) = 3x + 6', light:true}}),
      rules: [
        { h: 'COMMUTATIVE', b: 'a + b = b + a · a × b = b × a (order)' },
        { h: 'ASSOCIATIVE', b: '(a + b) + c = a + (b + c) (grouping)' },
        { h: 'IDENTITY', b: 'a + 0 = a · a × 1 = a' },
        { h: 'DISTRIBUTIVE', b: 'a(b + c) = ab + ac' }
      ],
      steps: [
        'Look at the shape of the expression first and name what is happening: is something multiplied by a bracket, or are terms only being swapped or regrouped?',
        'If a number sits outside a bracket, use the distributive property and multiply it by every term inside, because it applies to each one: 3(x + 2) becomes 3x + 6.',
        'If the order is only being changed, use the commutative property and swap the terms. The value does not change.',
        'If only the brackets are moving, use the associative property. Again the value does not change.',
        'To test whether two expressions are equivalent, put the same number into both. Pick 1 first, then 2, because one match is not enough.',
        'If they give the same value for both numbers, they are equivalent; if they ever differ, they are not.',
      ],
      ex: [
        { t: '3(x + 2) and 3x + 6', s: [
          'The 3 sits outside a bracket, so distribute it to both terms inside.',
          'Multiply the first term: 3 × x = 3x.',
          'Multiply the second term: 3 × 2 = 6.',
          'So 3(x + 2) = 3x + 6, and the two expressions are equivalent.',
          'Check with x = 1: the first gives 3 × 3 = 9 and the second gives 3 + 6 = 9. They match.',
        ] },
        { t: '2x + 3 and 5x', s: [
          'Test the first number, x = 1: the first gives 2 + 3 = 5 and the second gives 5. They match, but one match proves nothing.',
          'Test a second number, x = 2: the first gives 4 + 3 = 7 and the second gives 10.',
          '7 is not 10, so the two expressions do not always agree.',
          'Answer: they are not equivalent, because equivalence must hold for every value of x.',
        ] },
      ],
      try: ['Use the distributive property to rewrite 4(x + 5)', 'Use the commutative property to rewrite 7 + 3y', 'Are 2x + 2 and 2(x + 1) equivalent?'],
      tryAns: ['4x + 20', '3y + 7', 'Yes']
    },
    gen: {
      easy: function () {
        var mode = ri(1, 4);
        if (mode === 1) {
          var n = ri(2, 12);
          return {
            q: 'Use the COMMUTATIVE property to rewrite: x + ' + n,
            fig: fig({ k: 'table', a: { head: ['a + b', 'b + a'], rows: [['x + ' + n, '?']], hi: ['0,1'] } }),
            ok: n + ' + x',
            wrong: [
              { t: 'x + ' + n, d: 'That is the SAME expression — swap the ORDER: ' + n + ' + x.' },
              { t: n + ' − x', d: 'Commutative swaps the order but keeps the OPERATION: ' + n + ' + x.' },
              { t: n + 'x', d: 'Keep the + sign — commutative only swaps the order: ' + n + ' + x.' }
            ],
            steps: ['Commutative property of addition: a + b = b + a', 'x + ' + n + ' = ' + n + ' + x']
          };
        }
        if (mode === 2) {
          var a = ri(2, 9), b = ri(2, 9);
          return {
            q: 'Use the DISTRIBUTIVE property to rewrite: ' + a + '(x + ' + b + ')',
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
            ok: a + 'x + ' + (a * b),
            wrong: fill3(a + 'x + ' + (a * b), [
              { t: a + 'x + ' + b, d: 'Multiply EVERY term inside: ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
              { t: (a * b) + 'x', d: a + ' × x = ' + a + 'x and ' + a + ' × ' + b + ' = ' + (a * b) + ' — don\'t multiply them together.' },
              { t: a + 'x + ' + (a + b), d: a + ' × ' + b + ' = ' + (a * b) + ' — multiply, don\'t add.' }
            ], function () { return near(a + 'x + ' + (a * b), 'Distribute ' + a + ' to both terms.'); }),
            steps: [
              'Distribute: ' + a + ' × x = ' + a + 'x',
              a + ' × ' + b + ' = ' + (a * b),
              a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b)
            ]
          };
        }
        if (mode === 3) {
          var g = ri(2, 9), m = ri(2, 9), innr = ri(2, 9);
          while (innr === g) { innr = ri(2, 9); }
          return {
            q: 'Complete: ' + g + '(x + ___) = ' + g + 'x + ' + (g * innr),
            fig: fig({ k: 'areaModel', a: { cols: ['x', '?'], rows: [{ label: String(g), cells: [g + 'x', String(g * innr)] }], unknown: ['0,1'] } }),
            ok: String(innr),
            wrong: [
              { t: String(g * innr), d: 'Divide: ' + (g * innr) + ' ÷ ' + g + ' = ' + innr + ' — the inside number gives the product when multiplied by ' + g + '.' },
              { t: String(g), d: 'Check by multiplying: ' + g + ' × ' + g + ' = ' + (g * g) + ' ≠ ' + (g * innr) + '.' },
              { t: String(innr + g), d: 'Test it: ' + g + ' × ' + (innr + g) + ' = ' + (g * (innr + g)) + ' ≠ ' + (g * innr) + '.' }
            ],
            steps: [
              'Ask: ' + g + ' × ? = ' + (g * innr),
              (g * innr) + ' ÷ ' + g + ' = ' + innr,
              'So ' + g + '(x + ' + innr + ') = ' + g + 'x + ' + (g * innr)
            ]
          };
        }
        var props = shuffle([
          { q: '6 + x = x + 6', ok: 'Commutative', d: 'Associative MOVES parentheses: (a + b) + c = a + (b + c). This one swaps the order of the terms.' },
          { q: '3(x + 4) = 3x + 12', ok: 'Distributive', d: 'The outside number multiplies EVERY term inside — that is the distributive property.' },
          { q: '(a + 2) + 3 = a + (2 + 3)', ok: 'Associative', d: 'The numbers are the same and in the same order — only the parentheses moved. That is associative.' },
          { q: 'y × 1 = y', ok: 'Identity', d: 'Multiplying by 1 keeps the value — that is the identity property.' }
        ]);
        var P = props[0];
        var others = ['Commutative', 'Associative', 'Distributive', 'Identity'].filter(function (p) { return p !== P.ok; });
        return {
          q: 'Which property does this show?<br><b>' + P.q + '</b>',
          ok: P.ok,
          wrong: [
            { t: others[0], d: P.d },
            { t: others[1], d: P.d },
            { t: others[2], d: P.d }
          ],
          steps: [
            'Commutative: swap order · Associative: move parentheses',
            'Identity: +0 or ×1 · Distributive: a(b + c) = ab + ac',
            'This shows the ' + P.ok.toUpperCase() + ' property'
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var a = ri(2, 5), b = ri(2, 5), c = ri(2, 9);
          var ok = (a * b) + 'x + ' + (a * c);
          return {
            q: 'Use the DISTRIBUTIVE property to rewrite: ' + a + '(' + b + 'x + ' + c + ')',
            fig: fig({ k: 'areaModel', a: { cols: [b + 'x', String(c)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: (a * b) + 'x + ' + c, d: 'Multiply the second term too: ' + a + ' × ' + c + ' = ' + (a * c) + '.' },
              { t: (a + b) + 'x + ' + (a + c), d: 'MULTIPLY, don\'t add: ' + a + ' × ' + b + 'x = ' + (a * b) + 'x and ' + a + ' × ' + c + ' = ' + (a * c) + '.' },
              { t: (a * b) + 'x + ' + (c * a + a), d: a + ' × ' + c + ' = ' + (a * c) + ' — recheck the multiplication.' }
            ], function () { return near(ok, 'Distribute ' + a + ' to BOTH terms.'); }),
            steps: [
              a + ' × ' + b + 'x = ' + (a * b) + 'x',
              a + ' × ' + c + ' = ' + (a * c),
              'So ' + a + '(' + b + 'x + ' + c + ') = ' + ok
            ]
          };
        }
        var t = shuffle([
          {
            q: 'Are 4x + 8 and 4(x + 2) equivalent? Test x = 2.',
            fg: fig({ k: 'table', a: { head: ['x', '4x + 8', '4(x + 2)'], rows: [['1', '?', '?'], ['2', '?', '?']] } }),
            ok: 'Yes — 4(2) + 8 = 16 and 4(2 + 2) = 16',
            ws: [
              { t: 'No — 4(2) + 8 = 12 and 4(2 + 2) = 16', d: '4 × 2 = 8, and 8 + 8 = 16. Both sides give 16 at x = 2, so they match.' },
              { t: 'No — 4(2) + 8 = 16 and 4(2 + 2) = 12', d: 'Brackets first: 2 + 2 = 4, then 4 × 4 = 16 — not 12.' },
              { t: 'No — 4(2) + 8 = 14 and 4(2 + 2) = 18', d: 'Recheck both sides: 4(2) + 8 = 16 and 4(2 + 2) = 4 × 4 = 16.' }
            ],
            steps: ['Test x = 2: 4(2) + 8 = 16', '4(2 + 2) = 4 × 4 = 16', 'Same values ✓ (and expanding gives 4x + 8) — equivalent']
          },
          {
            q: 'Are 3x + 6 and 9x equivalent? Test x = 1 AND x = 2.',
            fg: fig({ k: 'table', a: { head: ['x', '3x + 6', '9x'], rows: [['1', '?', '?'], ['2', '?', '?']] } }),
            ok: 'No — 12 is not 18',
            ws: [
              { t: 'Yes — they match at x = 1', d: 'Matching at ONE value proves nothing! Test x = 2: 12 vs 18 → NOT equivalent.' },
              { t: 'Yes — 3 + 6 = 9', d: 'You cannot add the constant to the coefficient: 3x + 6 = 3x + 6, not 9x.' },
              { t: 'No — they never match', d: 'They DO match at x = 1 (both 9). But x = 2 gives 12 vs 18 → not equivalent.' }
            ],
            steps: ['x = 1: 3(1) + 6 = 9 and 9(1) = 9 — match', 'x = 2: 3(2) + 6 = 12 but 9(2) = 18 — differ', 'Different at x = 2 → NOT equivalent']
          }
        ])[0];
        return { q: t.q, ok: t.ok, wrong: t.ws, steps: t.steps, fig: t.fg };
      }
    }
  });

  /* ─── 4-2 أفكار إضافية ─── */
  function t4l2A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, 9);
    var ok = a + 'x + ' + (a * b);
    return {
      idea: 't4l2-equivalent',
      q: 'Which expression is <b>equivalent</b> to <b>' + a + '(x + ' + b + ')</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b, d: 'You multiplied only x. Multiply BOTH terms: ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
        { t: (a + 1) + 'x + ' + (a * b), d: 'The coefficient of x stays ' + a + '. Only the terms inside change.' },
        { t: a + 'x − ' + (a * b), d: 'The sign inside the bracket is +, so both products are added.' }
      ], function () { return { t: a + 'x + ' + (a * b + a), d: a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + '.' }; }),
      steps: ['Distribute ' + a + ' to both terms', a + ' × x = ' + a + 'x', a + ' × ' + b + ' = ' + (a * b) + ' → ' + ok]
    };
  }
  function t4l2B(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, 9);
    var ok = 'Sara — she multiplied both terms by ' + a;
    return {
      idea: 't4l2-rewrite-check',
      q: 'Two students rewrote <b>' + a + '(x + ' + b + ')</b>.<br>Ali wrote <b>' + a + 'x + ' + b + '</b> and Sara wrote <b>' + a + 'x + ' + (a * b) + '</b>.<br><b>Whose rewrite is equivalent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Ali — the number outside only multiplies the x', d: 'The ' + a + ' outside multiplies EVERY term inside: ' + a + ' × x = ' + a + 'x and ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
        { t: 'Both — the two rewrites have the same value', d: 'Test x = 1: ' + a + '(1 + ' + b + ') = ' + (a * (1 + b)) + ' but ' + a + ' + ' + b + ' = ' + (a + b) + '. They do not agree.' },
        { t: 'Neither — a bracket cannot be rewritten', d: 'The distributive property rewrites it: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + '.' }
      ], function () { return { t: 'Ali — the second term stays ' + b, d: 'Both terms are multiplied by ' + a + ': ' + a + ' × ' + b + ' = ' + (a * b) + ', not ' + b + '.' }; }),
      steps: ['Distribute ' + a + ' to both terms inside', a + ' × x = ' + a + 'x · ' + a + ' × ' + b + ' = ' + (a * b), 'So ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ' — Sara is right']
    };
  }
  function t4l2C(hard) {
    var a = ri(3, 9), b = ri(2, 8);
    var ok = 'Associative property of addition';
    return {
      idea: 't4l2-property',
      q: 'Which property does this show?<br><b>(' + a + ' + ' + b + ') + 4 = ' + a + ' + (' + b + ' + 4)</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Commutative property of addition', d: 'Commutative changes the ORDER. Here the order stays and the GROUPING moves.' },
        { t: 'Distributive property', d: 'No multiplication over a sum here — only a change of grouping.' },
        { t: 'Identity property of addition', d: 'There is no zero in this statement.' }
      ], function () { return { t: 'Commutative property of multiplication', d: 'The grouping changed, not the order: that is the associative property.' }; }),
      steps: ['The numbers stay in the same order', 'Only the brackets move', 'That is the associative property of addition']
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l2A, t4l2B, t4l2C]);

  /* ═══════════ 4-3 Simplify Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l3', code: '4-3', video: 'Ua9KvHaOePw', title: 'Simplify Expressions',
    sub: 'Like terms · Combining coefficients',
    calc: false,
    hintA: '🧭 Only LIKE TERMS combine: same variable part with same variable, or both constants.',
    hintB: '👣 Group the x-terms together and the constants together, then add/subtract the coefficients only. The variable stays the same!',
    hintC: '🗺️ Only terms with the same letter combine. Add the numbers in front and leave the letter alone: 4x + 2x = 6x, never 5x².',
    guide: {
      key: 'To simplify an expression, combine like terms: terms with the same variable part. Constants are also like terms. Add or subtract only the coefficients.',
      fig: fig({k:'tiles', a:{x:3, unit:2, caption:'3x + 2 — count the x-tiles, then the 1-tiles', light:true}}),
      rules: [
        { h: 'LIKE TERMS', b: '4x and 9x · 6 and 15' },
        { h: 'UNLIKE TERMS', b: '4x and 4y · 3x and 3 — cannot combine' },
        { h: 'COEFFICIENT 1', b: 'x = 1x · −x = −1x' },
        { h: 'VARIABLE STAYS', b: '3x + 2x = 5x (never 5x²)' }
      ],
      steps: [
        'Underline the terms first, and mark which ones have the same letter part. Only those can be combined.',
        'Move the like terms next to each other, and carry the sign that sits in front of each one with it.',
        'Add or subtract the numbers in front of the letters, and leave the letter exactly as it was: 4x + 2x becomes 6x, never 5x squared.',
        'Do the same for the plain numbers on their own, because they are like terms too.',
        'Write the answer with the letter terms first and the plain number last, which is the usual order.',
        'Check with a number: put x = 2 into the original and into your answer. Both must give the same value.',
      ],
      ex: [
        { t: '4x + 3 + 2x + 5', s: [
          'Mark the like terms: 4x and 2x have the letter x, and 3 and 5 are plain numbers.',
          'Group them: (4x + 2x) + (3 + 5).',
          'Combine the letter terms: 4 + 2 = 6, so 6x.',
          'Combine the plain numbers: 3 + 5 = 8.',
          'Answer: 6x + 8.',
          'Check with x = 2: the original gives 8 + 3 + 4 + 5 = 20, and the answer gives 12 + 8 = 20. They match.',
        ] },
        { t: '5x − x + 2', s: [
          'A letter on its own means one of it, so x is 1x.',
          'Group the letter terms: (5x − 1x).',
          'Subtract the numbers in front: 5 − 1 = 4, so 4x.',
          'The 2 stays as it is, because it has no letter to combine with.',
          'Answer: 4x + 2.',
          'Check with x = 3: the original gives 15 − 3 + 2 = 14, and the answer gives 12 + 2 = 14. They match.',
        ] },
      ],
      try: ['6y + 2 + 3y + 5', '9x − 4 − 5x + 1', '8a + 3b − 2a + b'],
      tryAns: ['9y + 7', '4x − 3', '6a + 4b']
    },
    gen: {
      easy: function () {
        var r43 = Math.random();
        if (r43 < 0.35) {
          var a1 = ri(3, 9), b1 = ri(2, 8), c1 = ri(1, 4);
          if (c1 >= a1 + b1) c1 = 1;
          var ok1 = co(a1 + b1 - c1, 'x');
          return {
            q: 'Simplify: <b>' + a1 + 'x + ' + b1 + 'x − ' + co(c1, 'x') + '</b>',
            fig: fig({ k: 'table', a: { head: ['like terms', 'coefficients'], rows: [[a1 + 'x + ' + b1 + 'x − ' + co(c1, 'x'), a1 + ' + ' + b1 + ' − ' + c1]], hi: ['0,0'] } }),
            ok: ok1,
            wrong: fill3(ok1, [
              { t: (a1 + b1 + c1) + 'x', d: 'The last term is SUBTRACTED: ' + a1 + ' + ' + b1 + ' − ' + c1 + ' = ' + (a1 + b1 - c1) + '.' },
              { t: (a1 + b1) + 'x − ' + c1, d: 'The ' + c1 + ' is also an x-term, so it joins the x-terms: ' + a1 + ' + ' + b1 + ' − ' + c1 + '.' },
              { t: co(a1 + b1 - c1, 'x') + '<sup>2</sup>', d: 'Adding x-terms never changes x into x<sup>2</sup>.' }
            ], function () { return { t: (a1 + b1 - c1 + 2) + 'x', d: 'Add the coefficients: ' + a1 + ' + ' + b1 + ' − ' + c1 + ' = ' + (a1 + b1 - c1) + ', so the answer is ' + ok1 + '.' }; }),
            steps: ['All three terms are x-terms', 'Add the coefficients: ' + a1 + ' + ' + b1 + ' − ' + c1 + ' = ' + (a1 + b1 - c1), 'Answer: ' + ok1]
          };
        }
        if (r43 < 0.7) {
          var a2 = ri(3, 8), b2 = ri(2, 7), c2 = ri(2, 6), d2 = ri(2, 7);
          var const2 = b2 + c2 + d2;
          var ok2 = lin(a2 - c2, 'x', const2);
          return {
            q: 'Which expression is equivalent to <b>' + a2 + 'x + ' + b2 + ' + ' + c2 + ' + ' + d2 + ' − ' + c2 + 'x</b> ?',
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a2 + 'x − ' + c2 + 'x', b2 + ' + ' + c2 + ' + ' + d2]] } }),
            ok: ok2,
            wrong: fill3(ok2, [
              { t: lin(a2 + c2, 'x', const2), d: 'The ' + c2 + 'x is SUBTRACTED: ' + a2 + ' − ' + c2 + ' = ' + (a2 - c2) + '.' },
              { t: lin(a2 - c2, 'x', b2 + d2), d: 'Do not drop the ' + c2 + ': all three numbers are added, ' + b2 + ' + ' + c2 + ' + ' + d2 + ' = ' + const2 + '.' },
              { t: lin(a2 - c2, 'x', Math.abs(b2 - d2)), d: 'Both ' + b2 + ' and ' + d2 + ' are added: ' + b2 + ' + ' + d2 + ' = ' + (b2 + d2) + '.' }
            ], function () { return { t: lin(a2 - c2, 'x', const2 + 1), d: 'x-terms: ' + a2 + ' − ' + c2 + ' = ' + (a2 - c2) + ' · constants: ' + b2 + ' + ' + c2 + ' + ' + d2 + ' = ' + const2 + '.' }; }),
            steps: ['x-terms: ' + a2 + 'x − ' + c2 + 'x = ' + lin(a2 - c2, 'x', 0), 'Constants: ' + b2 + ' + ' + c2 + ' + ' + d2 + ' = ' + const2, 'Answer: ' + ok2]
          };
        }
        var a = ri(2, 9), b = ri(1, 9), c = ri(2, 9), d = ri(1, 9);
        var q = a + 'x + ' + b + ' + ' + c + 'x + ' + d;
        var ok = lin(a + c, 'x', b + d);
        return {
          q: 'Simplify: ' + q,
          ok: ok,
          fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a + 'x + ' + c + 'x', b + ' + ' + d]] } }),
          wrong: fill3(ok, [
            { t: lin(a + c, 'x', b + d + 2), d: 'The constants: ' + b + ' + ' + d + ' = ' + (b + d) + '.' },
            { t: (a + c + b + d) + 'x', d: 'The numbers ' + b + ' and ' + d + ' are CONSTANTS — they cannot join the x-terms. Combine separately: ' + (a + c) + 'x + ' + (b + d) + '.' },
            { t: lin(a + c, 'x', Math.abs(b - d)), d: 'The constants are ADDED: ' + b + ' + ' + d + ' = ' + (b + d) + ' (all terms are positive here).' }
          ], function () { return near(ok, 'Combine x-terms: ' + a + ' + ' + c + ' = ' + (a + c) + ' and constants: ' + b + ' + ' + d + ' = ' + (b + d) + '.'); }),
          steps: [
            'Group like terms: (' + a + 'x + ' + c + 'x) + (' + b + ' + ' + d + ')',
            'Add the coefficients: ' + a + ' + ' + c + ' = ' + (a + c),
            'Add the constants: ' + b + ' + ' + d + ' = ' + (b + d) + ' → ' + ok
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 3);
        if (mode === 1) {
          var a = ri(5, 12), b = ri(2, 8), c = ri(2, 5), d = ri(2, 9);
          var constV = d - b;   /* −b + d */
          var ok = lin(a - c, 'x', constV);
          var cTxt = constV === 0 ? '0' : (constV < 0 ? '−' + Math.abs(constV) : '+' + constV);
          return {
            q: 'Simplify: ' + a + 'x − ' + b + ' − ' + c + 'x + ' + d,
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a + 'x − ' + c + 'x', '−' + b + ' + ' + d]] } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: lin(a - c, 'x', b - d), d: 'Watch the minus in front of ' + b + ': −' + b + ' + ' + d + ' = ' + cTxt + '.' },
              { t: lin(a + c, 'x', constV), d: 'The x-terms: ' + a + 'x − ' + c + 'x = ' + (a - c) + 'x — you ADDED the coefficients.' },
              { t: lin(a - c, 'x', -(b + d)), d: '−' + b + ' + ' + d + ' = ' + cTxt + ' — the +' + d + ' lifts it up.' }
            ], function () { return { t: lin(a - c, 'x', constV === 0 ? 1 : (constV < 0 ? constV - 1 : constV + 1)), d: 'Group: (' + a + 'x − ' + c + 'x) + (−' + b + ' + ' + d + ').' }; }),
            steps: [
              'Group: (' + a + 'x − ' + c + 'x) + (−' + b + ' + ' + d + ')',
              'x-terms: ' + a + ' − ' + c + ' = ' + (a - c),
              'Constants: −' + b + ' + ' + d + ' = ' + cTxt + ' → ' + ok
            ]
          };
        }
        if (mode === 2) {
          var a2 = ri(4, 9);
          var ok2 = (a2 - 1) + 'x + 2';
          return {
            q: 'Simplify: ' + a2 + 'x − x + 2',
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a2 + 'x − x', '+2']] } }),
            ok: ok2,
            wrong: [
              { t: a2 + 'x + 2', d: 'x means one x — so ' + a2 + 'x − x = ' + (a2 - 1) + 'x.' },
              { t: (a2 - 1) + 'x − 2', d: 'The +2 stays +2: ' + (a2 - 1) + 'x + 2.' },
              { t: (a2 + 1) + 'x + 2', d: 'Subtract the x: ' + a2 + 'x − x = ' + (a2 - 1) + 'x.' }
            ],
            steps: [
              'x is one x, so ' + a2 + 'x − x',
              (a2 + ' − 1 = ' + (a2 - 1)),
              '= ' + ok2
            ]
          };
        }
        var a3 = ri(4, 9), b3 = ri(2, 6), c3 = ri(2, a3 - 1), d3 = ri(1, 4);
        var okA = a3 - c3, okB = b3 + d3;
        var oks = lin2(okA, 'a', okB, 'b', 0);
        return {
          q: 'Simplify: ' + a3 + 'a + ' + b3 + 'b − ' + c3 + 'a + ' + d3 + 'b',
            fig: fig({ k: 'table', a: { head: ['a terms', 'b terms'], rows: [[a3 + 'a − ' + c3 + 'a', b3 + 'b + ' + d3 + 'b']] } }),
          ok: oks,
          wrong: fill3(oks, [
            { t: lin2(a3 + c3, 'a', b3 + d3, 'b', 0), d: 'The a-terms are SUBTRACTED: ' + a3 + 'a − ' + c3 + 'a = ' + okA + 'a.' },
            { t: lin2(okA, 'a', Math.abs(b3 - d3), 'b', 0), d: 'The b-terms are added: ' + b3 + 'b + ' + d3 + 'b = ' + okB + 'b.' },
            { t: (okA + okB) + 'ab', d: 'a-terms and b-terms are UNLIKE — they combine separately: ' + okA + 'a + ' + okB + 'b.' }
          ], function () { return near(oks, 'a-terms: ' + a3 + ' − ' + c3 + ' · b-terms: ' + b3 + ' + ' + d3 + '.'); }),
          steps: [
            'Group: (' + a3 + 'a − ' + c3 + 'a) + (' + b3 + 'b + ' + d3 + 'b)',
            'a: ' + a3 + ' − ' + c3 + ' = ' + okA + ' · b: ' + b3 + ' + ' + d3 + ' = ' + okB,
            '= ' + oks
          ]
        };
      }
    }
  });

  /* ─── 4-3 أفكار إضافية ─── */
  function t4l3A(hard) {
    var a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
    var ok = a + 'x and ' + c + 'x';
    return {
      idea: 't4l3-like-terms',
      q: 'Which two are <b>like terms</b> in the expression <b>' + a + 'x + ' + b + 'y + ' + c + 'x + 5</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: b + 'y and 5', d: 'One has a variable and the other does not — they are not like terms.' },
        { t: a + 'x and ' + b + 'y', d: 'Different variables (x and y) are never like terms.' },
        { t: a + 'x and 5', d: 'A variable term and a constant are not like terms.' }
      ], function () { return { t: b + 'y and ' + c + 'x', d: 'Like terms have exactly the same variable: ' + a + 'x and ' + c + 'x.' }; }),
      steps: ['Like terms have the same variable', a + 'x and ' + c + 'x both have x', 'They can be combined: ' + (a + c) + 'x']
    };
  }
  function t4l3B(hard) {
    var a = ri(5, hard ? 15 : 9), b = ri(2, 8), c = ri(2, 4);
    var coef = a - c;
    var ok = String(coef);
    return {
      idea: 't4l3-coefficient',
      q: 'Simplify <b>' + a + 'x + ' + b + ' − ' + c + 'x</b>.<br><b>What is the coefficient of x?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(a + c), d: 'You added the x-terms. ' + a + 'x − ' + c + 'x means subtract: ' + a + ' − ' + c + '.' },
        { t: String(a - c + b), d: 'The ' + b + ' is a constant — it cannot join the x-terms.' },
        { t: String(b), d: 'That is the constant term. The x-coefficient is ' + a + ' − ' + c + ' = ' + (a - c) + '.' }
      ], function () { return { t: String(a - c + 1), d: a + 'x − ' + c + 'x = ' + (a - c) + 'x.' }; }),
      steps: ['Collect the x-terms: ' + a + 'x − ' + c + 'x', '= (' + a + ' − ' + c + ')x = ' + co(coef, 'x'), 'Coefficient = ' + coef]
    };
  }
  function t4l3C(hard) {
    var a = ri(3, 9), b = ri(2, 9), c = ri(2, 5);
    var ok = (a + c) + 'x + ' + b;
    return {
      idea: 't4l3-mistake',
      q: 'FIND THE MISTAKE — Ali simplified <b>' + a + 'x + ' + b + ' + ' + c + 'x</b> and got <b>' + (a + b + c) + 'x</b>.<br><b>What is the correct answer?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a + b + c) + 'x', d: 'That is Ali\'s answer — he added the constant ' + b + ' to the x-terms. Only like terms combine.' },
        { t: (a + c) + 'x + ' + (b + c), d: 'The constant ' + b + ' stays as it is: ' + b + '.' },
        { t: (a + c + b) + 'x + ' + b, d: 'Do not count ' + b + ' twice — it is not an x-term.' }
      ], function () { return { t: (a + c) + 'x', d: 'x-terms: ' + a + ' + ' + c + ' = ' + (a + c) + ', and the constant ' + b + ' stays.' }; }),
      steps: ['x-terms: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x', 'Constant term: ' + b + ' stays separate', 'Answer: ' + ok]
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l3A, t4l3B, t4l3C]);

  /* ═══════════ 4-4 Expand Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l4', code: '4-4', video: '3Jkn97QW2zY', title: 'Expand Expressions',
    sub: 'The distributive property',
    calc: false,
    hintA: '🧭 Multiply the number outside by EVERY term inside the parentheses.',
    hintB: '👣 Outside × first term, then outside × second term. Keep each sign — a negative outside flips both terms!',
    hintC: '🗺️ The number outside reaches EVERY term inside: 5(2y − 3) = 10y − 15.',
    guide: {
      key: 'To expand an expression, use the distributive property to remove the parentheses: multiply the number outside by every term inside.',
      fig: fig({k:'areaModel', a:{cols:['x','4'], rows:[{label:'2', cells:['2x','8']}], caption:'2(x + 4) = 2x + 8 — multiply every term inside', light:true}}),
      rules: [
        { h: 'DISTRIBUTE', b: 'a(b + c) = ab + ac' },
        { h: 'WITH SUBTRACTION', b: '3(x − 2) = 3x − 6' },
        { h: 'NEGATIVE OUTSIDE', b: '−2(x + 3) = −2x − 6 (both flip)' },
        { h: 'MULTIPLY ALL', b: 'every single term inside' }
      ],
      steps: [
        'Look at what is outside the bracket. That number has to reach every term inside, not just the first one.',
        'Multiply the outside number by the first term, and write the result down with its sign.',
        'Multiply the outside number by the second term, and write that down too, keeping the sign the two numbers give.',
        'If the outside number is negative, both signs inside flip, because a minus times a plus is a minus and a minus times a minus is a plus.',
        'Join the two results with plus or minus, and check by putting a number in: the bracket and your answer must give the same value.',
      ],
      ex: [
        { t: '5(2y − 3)', s: [
          'The 5 outside must multiply both terms inside.',
          'First term: 5 × 2y = 10y.',
          'Second term: 5 × 3 = 15, and the sign between them is minus, so it stays minus: −15.',
          'Join them: 10y − 15.',
          'Check with y = 2: the bracket gives 5 × 1 = 5, and the answer gives 20 − 15 = 5. They match.',
        ] },
        { t: '−2(x + 6)', s: [
          'The −2 outside must multiply both terms inside, and it carries its minus sign with it.',
          'First term: (−2) × x = −2x.',
          'Second term: (−2) × 6 = −12, because a minus times a plus is a minus.',
          'Join them: −2x − 12.',
          'Check with x = 1: the bracket gives −2 × 7 = −14, and the answer gives −2 − 12 = −14. They match.',
        ] },
      ],
      try: ['4(x + 7)', '6(3a − 2)', '−3(y + 5)'],
      tryAns: ['4x + 28', '18a − 12', '−3y − 15']
    },
    gen: {
      easy: function () {
        var a = ri(2, 9), b = ri(2, 9), sub = Math.random() < 0.5;
        var q = a + '(x ' + (sub ? '− ' : '+ ') + b + ')';
        var ok = a + 'x ' + (sub ? '− ' : '+ ') + (a * b);
        return {
          q: 'Expand: ' + q,
            fig: fig({ k: 'areaModel', a: { cols: ['x', (sub ? '− ' : '+ ') + b], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
          ok: ok,
          wrong: fill3(ok, [
            { t: a + 'x ' + (sub ? '− ' : '+ ') + b, d: 'Multiply the second term too: ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
            { t: a + 'x ' + (sub ? '+ ' : '− ') + (a * b), d: (sub ? 'The minus stays: ' + a + '(x − ' + b + ') = ' + a + 'x − ' + (a * b) + '.' : 'Keep the plus: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + '.') },
            { t: 'x + ' + (a * b), d: a + ' × x = ' + a + 'x — multiply the x-term as well.' }
          ], function () { return near(ok, 'Distribute ' + a + ' to BOTH terms.'); }),
          steps: [
            a + ' × x = ' + a + 'x',
            a + ' × ' + b + ' = ' + (a * b),
            q + ' = ' + ok
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var a = ri(2, 6), b = ri(2, 6), c = ri(2, 9);
          var ok = (a * b) + 'y − ' + (a * c);
          return {
            q: 'Expand: ' + a + '(' + b + 'y − ' + c + ')',
            fig: fig({ k: 'areaModel', a: { cols: [b + 'y', '−' + c], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: (a * b) + 'y − ' + c, d: 'Multiply the second term: ' + a + ' × ' + c + ' = ' + (a * c) + '.' },
              { t: (a + b) + 'y − ' + (a + c), d: 'Multiply, don\'t add: ' + a + ' × ' + b + 'y = ' + (a * b) + 'y.' },
              { t: (a * b) + 'y + ' + (a * c), d: 'Keep the minus: ' + a + '(' + b + 'y − ' + c + ') = ' + ok + '.' }
            ], function () { return near(ok, a + ' × ' + b + ' = ' + (a * b) + ' and ' + a + ' × ' + c + ' = ' + (a * c) + '.'); }),
            steps: [
              a + ' × ' + b + 'y = ' + (a * b) + 'y',
              a + ' × ' + c + ' = ' + (a * c) + ', keep the minus',
              '= ' + ok
            ]
          };
        }
        var a2 = ri(2, 6), b2 = ri(2, 9);
        var ok2 = '−' + a2 + 'x − ' + (a2 * b2);
        return {
          q: 'Expand: −' + a2 + '(x + ' + b2 + ')',
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b2)], rows: [{ label: '−' + a2, cells: ['?', '?'] }], unknown: ['0,0', '0,1'] } }),
          ok: ok2,
          wrong: [
            { t: '−' + a2 + 'x + ' + (a2 * b2), d: 'A negative outside flips BOTH signs: (−' + a2 + ') × ' + b2 + ' = −' + (a2 * b2) + '.' },
            { t: a2 + 'x − ' + (a2 * b2), d: '(−' + a2 + ') × x = −' + a2 + 'x — the x-term flips too.' },
            { t: '−' + a2 + 'x − ' + b2, d: '(−' + a2 + ') × ' + b2 + ' = −' + (a2 * b2) + ' — multiply the second term.' }
          ],
          steps: [
            '(−' + a2 + ') × x = −' + a2 + 'x',
            '(−' + a2 + ') × ' + b2 + ' = −' + (a2 * b2),
            '−' + a2 + '(x + ' + b2 + ') = ' + ok2
          ]
        };
      }
    }
  });

  /* ─── 4-4 أفكار إضافية ─── */
  function t4l4A(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, 7), c = ri(2, 7);
    var ok = (a * b) + 'a + ' + (a * c) + 'b';
    return {
      idea: 't4l4-two-vars',
      q: 'Expand <b>' + a + '(' + b + 'a + ' + c + 'b)</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a * b) + 'a + ' + c + 'b', d: 'Multiply BOTH terms by ' + a + ': ' + a + ' × ' + c + ' = ' + (a * c) + '.' },
        { t: (a + b) + 'a + ' + (a + c) + 'b', d: 'Distribution multiplies, it does not add.' },
        { t: (a * b) + 'ab', d: 'The two products are different terms: ' + (a * b) + 'a and ' + (a * c) + 'b.' }
      ], function () { return { t: (a * b) + 'a + ' + (a * c + 1) + 'b', d: a + ' × ' + b + ' = ' + (a * b) + ' and ' + a + ' × ' + c + ' = ' + (a * c) + '.' }; }),
      steps: [a + ' × ' + b + 'a = ' + (a * b) + 'a', a + ' × ' + c + 'b = ' + (a * c) + 'b', 'Answer: ' + ok]
    };
  }
  function t4l4B(hard) {
    var a = ri(2, 5), b = ri(2, 7), c = ri(2, 6);
    var ok = (a + c) + 'x + ' + (a * b);
    return {
      idea: 't4l4-then-simplify',
      q: 'Expand and simplify <b>' + a + '(x + ' + b + ') + ' + c + 'x</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + (a * b) + ' + ' + c + 'x', d: 'That is expanded but not simplified. Combine ' + a + 'x + ' + c + 'x.' },
        { t: (a * b + c) + 'x', d: 'The constant ' + (a * b) + ' does not join the x-terms.' },
        { t: (a + c) + 'x + ' + (a * b + c), d: 'Only the x-terms combine: ' + a + 'x + ' + c + 'x.' }
      ], function () { return { t: (a + c) + 'x + ' + (a * b + 1), d: a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ', then + ' + c + 'x → ' + ok + '.' }; }),
      steps: ['Expand: ' + a + 'x + ' + (a * b), 'Add the x-terms: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x', 'Answer: ' + ok]
    };
  }
  function t4l4C(hard) {
    var a = ri(2, 8), b = ri(2, 9);
    var ok = a + 'x + ' + (a * b);
    return {
      idea: 't4l4-mistake',
      q: 'FIND THE MISTAKE — Ali expanded <b>' + a + '(x + ' + b + ')</b> as <b>' + a + 'x + ' + b + '</b>.<br><b>What is the correct expansion?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b, d: 'That is Ali\'s answer — he forgot to multiply ' + b + ' by ' + a + '.' },
        { t: (a + 1) + 'x + ' + (a * b), d: 'The coefficient of x stays ' + a + '.' },
        { t: a + 'x − ' + (a * b), d: 'The sign inside the bracket is +, so both products are positive.' }
      ], function () { return { t: a + 'x + ' + (a * b + 1), d: a + ' × ' + b + ' = ' + (a * b) + ', so ' + ok + '.' }; }),
      steps: ['Distribute ' + a + ' to both terms', a + ' × ' + b + ' = ' + (a * b), 'Answer: ' + ok]
    };
  }
  function t4l4D(hard) {
    var a = ri(2, 7), b = ri(2, 8);
    var ok = a + '(x + ' + b + ')';
    return {
      idea: 't4l4-reverse',
      q: 'Which <b>factored</b> form equals <b>' + a + 'x + ' + (a * b) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + '(x + ' + (a * b) + ')', d: 'Multiply back: ' + a + ' × ' + (a * b) + ' is too big. Divide ' + (a * b) + ' by ' + a + ' = ' + b + '.' },
        { t: b + '(x + ' + a + ')', d: 'Check: ' + b + 'x + ' + (a * b) + ' — the x-coefficient is wrong.' },
        { t: (a + b) + '(x + 1)', d: 'Expand: ' + (a + b) + 'x + ' + (a + b) + ' — neither term matches.' }
      ], function () { return { t: a + '(x + ' + (b + 1) + ')', d: 'The GCF is ' + a + ': ' + a + '(x + ' + b + ').' }; }),
      steps: ['Both terms share ' + a, 'Divide: ' + a + 'x ÷ ' + a + ' = x and ' + (a * b) + ' ÷ ' + a + ' = ' + b, 'Answer: ' + ok]
    };
  }
  /* 4-4 فكرة إضافية: نموذج المساحة — إيه إجمالي المساحة؟ */
  function t4l4E(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 9 : 6);
    var ok = a + 'x + ' + (a * b);
    return {
      idea: 't4l4-area',
      q: 'The area model shows a rectangle split into two parts.<br><b>Which expression gives the total area?</b>',
      fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: [a + 'x', String(a * b)] }] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b, d: 'Multiply ' + a + ' by BOTH parts: ' + a + ' × x = ' + a + 'x and ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
        { t: (a + b) + 'x', d: 'The two parts are added, not multiplied together: ' + a + 'x + ' + (a * b) + '.' },
        { t: 'x + ' + (a * b), d: 'The left part is ' + a + ' × x = ' + a + 'x, not x.' }
      ], function () { return { t: (a + 1) + 'x + ' + (a * b), d: 'The top-left cell is ' + a + ' × x = ' + a + 'x, so the total is ' + ok + '.' }; }),
      steps: ['Top-left part: ' + a + ' × x = ' + a + 'x', 'Top-right part: ' + a + ' × ' + b + ' = ' + (a * b), 'Total area = ' + ok]
    };
  }
  /* 4-4 فكرة إضافية: المعامل بعد الفك */
  function t4l4F(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 7 : 5), c = ri(2, hard ? 9 : 5);
    var coef = a * b, constant = a * c;
    var ok = String(coef);
    return {
      idea: 't4l4-coefficient',
      q: 'Expand <b>' + a + '(' + b + 'x + ' + c + ')</b>.<br><b>What is the coefficient of x?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b), d: 'The ' + a + ' outside multiplies the ' + b + ' too: ' + a + ' × ' + b + ' = ' + coef + '.' },
        { t: String(constant), d: 'That is the constant term (' + a + ' × ' + c + '). The x-coefficient is ' + a + ' × ' + b + '.' },
        { t: String(a), d: 'That is the factor outside. Multiply it by the x-part: ' + a + ' × ' + b + ' = ' + coef + '.' }
      ], function () { return { t: String(coef + a), d: a + ' × ' + b + ' = ' + coef + ', so the expanded form is ' + coef + 'x + ' + constant + '.' }; }),
      steps: [a + '(' + b + 'x + ' + c + ') = ' + a + ' × ' + b + 'x + ' + a + ' × ' + c, '= ' + coef + 'x + ' + constant, 'Coefficient of x = ' + coef]
    };
  }
  /* 4-5 فكرة إضافية: العامل المشترك الأكبر */
  function t4l5D(hard) {
    var g = pick(hard ? [4, 6, 8, 9, 12] : [2, 3, 4, 5, 6]);
    var m = ri(2, hard ? 7 : 5), n = m + ri(1, 4);
    var a = g * m, b = g * n;
    var ok = String(g);
    return {
      idea: 't4l5-gcf',
      q: 'What is the <b>GCF</b> of <b>' + a + 'x</b> and <b>' + b + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(a), d: a + ' is the coefficient of the first term, not a factor of ' + b + '.' },
        { t: '1', d: 'Both numbers share ' + g + ': ' + a + ' ÷ ' + g + ' = ' + m + ' and ' + b + ' ÷ ' + g + ' = ' + n + '.' },
        { t: String(g * 2), d: 'Test it: ' + a + ' ÷ ' + (g * 2) + ' is not a whole number.' }
      ], function () { return { t: String(g + 1), d: a + ' = ' + g + ' × ' + m + ' and ' + b + ' = ' + g + ' × ' + n + ', so the GCF is ' + g + '.' }; }),
      steps: ['Both terms share the factor ' + g, a + ' ÷ ' + g + ' = ' + m + ' and ' + b + ' ÷ ' + g + ' = ' + n, 'Greatest shared factor = ' + g]
    };
  }
  /* 4-5 فكرة إضافية: أبعاد مستطيل من مساحته */
  function t4l5E(hard) {
    var g = pick([3, 4, 5, 6]), p = ri(2, hard ? 6 : 4), q = p + ri(1, 3);
    var area = (g * p) + 'x + ' + (g * q);
    var ok = g + ' and (' + p + 'x + ' + q + ')';
    return {
      idea: 't4l5-dimensions',
      q: 'A rectangle has an area of <b>' + area + '</b>.<br><b>Which pair could be its length and width?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: g + ' and (' + p + 'x + ' + (q + g) + ')', d: 'Multiply back: ' + g + ' × ' + q + ' = ' + (g * q) + ', not ' + (g * (q + g)) + '.' },
        { t: (g + 1) + ' and (' + p + 'x + ' + q + ')', d: 'Test the factor: ' + (g * p) + ' ÷ ' + (g + 1) + ' is not a whole number.' },
        { t: 'x and (' + (g * p) + ' + ' + (g * q) + ')', d: 'There is no x in the second part, so x is not a common factor.' }
      ], function () { return { t: g + ' and (' + p + 'x + ' + (q + 1) + ')', d: 'Factor out ' + g + ': ' + area + ' = ' + g + '(' + p + 'x + ' + q + ').' }; }),
      steps: ['Find the GCF of ' + (g * p) + ' and ' + (g * q) + ': it is ' + g, 'Divide both terms by ' + g + ': ' + p + 'x + ' + q, 'Area = ' + g + '(' + p + 'x + ' + q + ') → ' + ok]
    };
  }
  /* 4-8 فكرة إضافية: جدول قيم — هل التعبيران متكافئان؟ */
  function t4l8D(hard) {
    var a = ri(2, hard ? 7 : 4), b = ri(2, hard ? 8 : 5);
    var v1 = [], v2 = [], i, diffAt = -1;
    for (i = 1; i <= 3; i++) {
      v1.push(a * (i + b));
      v2.push(a * i + b);
      if (v1[i - 1] !== v2[i - 1] && diffAt < 0) diffAt = i;
    }
    var ok = 'Not equivalent — the values differ at x = ' + diffAt;
    return {
      idea: 't4l8-table',
      q: 'The table compares <b>' + a + '(x + ' + b + ')</b> with <b>' + a + 'x + ' + b + '</b>.<br><b>Are the two expressions equivalent?</b>',
      fig: fig({ k: 'table', a: { head: ['x', a + '(x + ' + b + ')', a + 'x + ' + b], rows: [['1', String(v1[0]), String(v2[0])], ['2', String(v1[1]), String(v2[1])], ['3', String(v1[2]), String(v2[2])]] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Equivalent — the values in the table match', d: 'Compare the columns: ' + v1[0] + ' and ' + v2[0] + ' are not the same, so they are not equivalent.' },
        { t: 'Equivalent only when x = 0', d: 'The table already shows they differ at x = 1, so they are not equivalent at all.' },
        { t: 'You cannot tell from a table', d: 'One different row is enough: at x = ' + diffAt + ' the values are ' + v1[diffAt - 1] + ' and ' + v2[diffAt - 1] + '.' }
      ], function () { return { t: 'Equivalent — both have ' + a + 'x', d: 'The constant term is different: ' + (a * b) + ' against ' + b + '.' }; }),
      steps: ['Read row 1: ' + v1[0] + ' against ' + v2[0], 'Read row 2: ' + v1[1] + ' against ' + v2[1], 'The values are different, so the expressions are not equivalent']
    };
  }
  /* 4-8 فكرة إضافية: قيمة واحدة متطابقة لا تكفي */
  function t4l8E(hard) {
    var ok = 'They are not equivalent — one matching value is not enough';
    return {
      idea: 't4l8-onevalue',
      q: 'Two expressions give the <b>same</b> value when x = 1, but <b>different</b> values when x = 2.<br><b>What does that tell you?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'They are equivalent', d: 'Equivalent means the same value for EVERY x. They already disagree at x = 2.' },
        { t: 'They are equivalent for x = 1 only, so they are equivalent', d: 'Matching at one value proves nothing about the others.' },
        { t: 'One of the expressions must be wrong', d: 'Both can be correct and still not equivalent, e.g. 2x and x + 1.' }
      ], function () { return { t: 'They are equivalent because the first value matched', d: 'Check a second value: they differ at x = 2, so they are not equivalent.' }; }),
      steps: ['Equivalent expressions agree for every value of x', 'These agree only at x = 1', 'So they are not equivalent']
    };
  }

  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l4A, t4l4B, t4l4C, t4l4D]);
  moreIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l4E, t4l4F]);

  /* ═══════════ 4-5 Factor Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l5', code: '4-5', video: 'sDUPu-aGhkc', title: 'Factor Expressions',
    sub: 'Greatest common factor · Reverse of expanding',
    calc: false,
    hintA: '🧭 Factoring is expanding in reverse: find the GCF of all the terms and take it outside the parentheses.',
    hintB: '👣 Find the GCF, divide EACH term by it, write GCF(outside)(results inside). Check by expanding back!',
    hintC: '🗺️ Find the GCF of the numbers, put it outside, and divide each term by it: 6x + 12 = 6(x + 2).',
    guide: {
      key: 'Factoring rewrites a sum as a product. Find the greatest common factor (GCF) of all the terms, then write it outside the parentheses.',
      fig: fig({k:'areaModel', a:{cols:['x','3'], rows:[{label:'4', cells:['4x','12']}], unknown:['0,0','0,1'], caption:'4x + 12 = 4(x + 3) — the GCF 4 comes out', light:true}}),
      rules: [
        { h: 'FIND THE GCF', b: 'GCF of 12 and 18 = 6' },
        { h: 'FACTOR RULE', b: 'ab + ac = a(b + c)' },
        { h: 'CHECK', b: 'expand your answer — you must get the original' },
        { h: 'REVERSE', b: 'Expanding: 3(x + 4) → 3x + 12 · Factoring: 3x + 12 → 3(x + 4)' }
      ],
      steps: [
        'Factoring is expanding backwards, so start by asking what number divides every term in the expression.',
        'Find the greatest common factor: the biggest number that goes into all the terms, including the signs.',
        'Divide each term by that factor, one at a time, and write down what is left.',
        'Put the factor outside a bracket and the results inside, in the same order as the original terms.',
        'Check by expanding your answer back out. You must land on the expression you started with.',
      ],
      ex: [
        { t: '6x + 12', s: [
          'Look for the biggest number that divides both 6 and 12. That is 6.',
          'Divide the first term: 6x ÷ 6 = x.',
          'Divide the second term: 12 ÷ 6 = 2.',
          'Put the factor outside: 6(x + 2).',
          'Check by expanding: 6 × x = 6x and 6 × 2 = 12, which is the expression we started with.',
        ] },
        { t: '15y − 20', s: [
          'The biggest number that divides both 15 and 20 is 5.',
          'Divide the first term: 15y ÷ 5 = 3y.',
          'Divide the second term: 20 ÷ 5 = 4, and the sign between them stays minus.',
          'Put the factor outside: 5(3y − 4).',
          'Check by expanding: 5 × 3y = 15y and 5 × 4 = 20 with the minus, so we get 15y − 20 back.',
        ] },
      ],
      try: ['4x + 20', '9y − 6', '10a + 15b'],
      tryAns: ['4(x + 5)', '3(3y − 2)', '5(2a + 3b)']
    },
    gen: {
      easy: function () {
        if (Math.random() < 0.4) {
          var pairs = [[12, 18, 6], [8, 12, 4], [16, 24, 8], [9, 12, 3], [15, 20, 5], [10, 25, 5], [14, 21, 7], [18, 27, 9], [12, 20, 4], [16, 28, 4], [24, 36, 12], [18, 30, 6]];
          var P = pairs[ri(0, pairs.length - 1)];
          var small = P[2] === P[0] ? 5 : (P[0] % P[2] === 0 ? P[2] / gcd(P[2], P[2]) : 2);
          var lcm = P[0] * P[1] / gcd(P[0], P[1]);
          return {
            q: 'What is the GCF of ' + P[0] + ' and ' + P[1] + ' ?',
            ok: String(P[2]),
            wrong: [
              { t: String(P[2] > small ? small : 1), d: 'Yes it divides both — but look for the GREATEST number that divides both ' + P[0] + ' and ' + P[1] + '.' },
              { t: String(lcm), d: 'That is a common MULTIPLE, not a factor — the GCF must DIVIDE both numbers.' },
              { t: String(P[2] * 2), d: 'Does ' + (P[2] * 2) + ' divide ' + P[0] + '? The GCF is the biggest number that divides BOTH.' }
            ],
            steps: [
              'Factors of ' + P[0] + ': ... ' + P[2] + ' divides it',
              'Factors of ' + P[1] + ': ... ' + P[2] + ' divides it too',
              'The greatest common factor = ' + P[2]
            ]
          };
        }
        var g = ri(2, 6), a = ri(2, 8), b = ri(2, 9);
        var expr = (g * a) + 'x + ' + (g * b);
        var ok = g + '(' + a + 'x + ' + b + ')';
        return {
          q: 'Factor completely: ' + expr,
          ok: ok,
          fig: fig({ k: 'areaModel', a: { cols: ['?x', '?'], rows: [{ label: '?', cells: [(g * a) + 'x', String(g * b)] }], unknown: ['0,0', '0,1'], caption: 'area = ' + expr } }),
          wrong: [
            { t: g + '(' + a + 'x + ' + (g * b) + ')', d: 'Divide BOTH terms by ' + g + ': ' + (g * b) + ' ÷ ' + g + ' = ' + b + '.' },
            { t: g + '(' + (a + 1) + 'x + ' + b + ')', d: 'Check by expanding: ' + g + ' × ' + (a + 1) + 'x = ' + (g * (a + 1)) + 'x, not ' + (g * a) + 'x.' },
            { t: g + '(' + a + 'x + ' + (b + 1) + ')', d: 'Check by expanding: ' + g + ' × ' + (b + 1) + ' = ' + (g * (b + 1)) + ', not ' + (g * b) + '.' }
          ],
          steps: [
            'GCF of ' + (g * a) + ' and ' + (g * b) + ' is ' + g,
            'Divide: ' + (g * a) + 'x ÷ ' + g + ' = ' + a + 'x · ' + (g * b) + ' ÷ ' + g + ' = ' + b,
            expr + ' = ' + ok
          ]
        };
      },
      medium: function () {
        var r45 = Math.random();
        if (r45 < 0.4) {
          var g5 = pick([2, 3, 4, 5, 6]), m5 = ri(2, 6), n5 = ri(2, 6);
          if (gcd(m5, n5) !== 1) { n5 = m5 + 1; }
          var A5 = g5 * m5, B5 = g5 * n5;
          var ok5 = g5 + '(' + m5 + 'x + ' + n5 + ')';
          return {
            q: 'Factor completely: <b>' + A5 + 'x + ' + B5 + '</b>',
            fig: fig({ k: 'areaModel', a: { cols: ['?x', '?'], rows: [{ label: '?', cells: [A5 + 'x', String(B5)] }], unknown: ['0,0', '0,1'], caption: 'area = ' + A5 + 'x + ' + B5 } }),
            ok: ok5,
            wrong: fill3(ok5, [
              { t: g5 + '(' + m5 + 'x + ' + B5 + ')', d: 'The GCF must come out of BOTH terms: ' + B5 + ' ÷ ' + g5 + ' = ' + n5 + '.' },
              { t: '1(' + A5 + 'x + ' + B5 + ')', d: 'That is not factoring — 1 is not the greatest common factor.' },
              { t: g5 + '(' + A5 + 'x + ' + n5 + ')', d: 'Divide BOTH terms by ' + g5 + ': ' + A5 + ' ÷ ' + g5 + ' = ' + m5 + '.' }
            ], function () { return { t: (g5 + 1) + '(' + m5 + 'x + ' + n5 + ')', d: 'The GCF of ' + A5 + ' and ' + B5 + ' is ' + g5 + ', so ' + A5 + 'x + ' + B5 + ' = ' + ok5 + '.' }; }),
            steps: ['GCF of ' + A5 + ' and ' + B5 + ' is ' + g5, 'Divide each term by ' + g5 + ': ' + m5 + 'x + ' + n5, 'Answer: ' + ok5]
          };
        }
        if (r45 < 0.7) {
          var g6 = pick([2, 3, 4]), m6 = ri(2, 5), n6 = ri(2, 5);
          if (gcd(m6, n6) !== 1) { n6 = m6 + 1; }
          var ok6 = g6 + ' and (' + m6 + 'x + ' + n6 + ')';
          return {
            q: 'A rectangle has an area of <b>' + (g6 * m6) + 'x + ' + (g6 * n6) + '</b> square units.<br><b>What could its side lengths be?</b>',
            fig: fig({ k: 'areaModel', a: { cols: ['?x', '?'], rows: [{ label: '?', cells: [(g6 * m6) + 'x', String(g6 * n6)] }], unknown: ['0,0', '0,1'], caption: 'the sides are the factors' } }),
            ok: ok6,
            wrong: fill3(ok6, [
              { t: g6 + ' and (' + m6 + 'x + ' + (g6 * n6) + ')', d: 'Multiply your two sides back: the constant must be ' + (g6 * n6) + ', so divide it by ' + g6 + ' first.' },
              { t: (g6 * m6) + ' and (' + m6 + 'x + ' + n6 + ')', d: 'The x-side must multiply with the other side to give ' + (g6 * m6) + 'x, not ' + (g6 * m6 * m6) + 'x.' },
              { t: '1 and (' + (g6 * m6) + 'x + ' + (g6 * n6) + ')', d: 'A side of 1 is not the greatest common factor — factor out ' + g6 + '.' }
            ], function () { return { t: (g6 + 1) + ' and (' + m6 + 'x + ' + n6 + ')', d: 'Factor the area: ' + (g6 * m6) + 'x + ' + (g6 * n6) + ' = ' + g6 + '(' + m6 + 'x + ' + n6 + ').' }; }),
            steps: ['Area = ' + (g6 * m6) + 'x + ' + (g6 * n6), 'Factor out ' + g6 + ': ' + g6 + '(' + m6 + 'x + ' + n6 + ')', 'Sides: ' + ok6]
          };
        }
        var g = ri(3, 7), a = ri(2, 7), b = ri(2, 8);
        var expr = (g * a) + 'm + ' + (g * b) + 'n';
        var ok = g + '(' + a + 'm + ' + b + 'n)';
        return {
          q: 'Factor completely: ' + expr,
          ok: ok,
          fig: fig({ k: 'areaModel', a: { cols: ['?m', '?n'], rows: [{ label: '?', cells: [(g * a) + 'm', (g * b) + 'n'] }], unknown: ['0,0', '0,1'], caption: 'area = ' + expr } }),
          wrong: fill3(ok, [
            { t: g + '(' + a + 'm + ' + (g * b) + 'n)', d: 'Divide the second term too: ' + (g * b) + 'n ÷ ' + g + ' = ' + b + 'n.' },
            { t: g + '(' + (a + 1) + 'm + ' + b + 'n)', d: 'Check by expanding: ' + g + ' × ' + (a + 1) + 'm = ' + (g * (a + 1)) + 'm, not ' + (g * a) + 'm.' },
            { t: g + '(' + a + 'm + ' + (b + 1) + 'n)', d: 'Check by expanding: ' + g + ' × ' + (b + 1) + 'n = ' + (g * (b + 1)) + 'n, not ' + (g * b) + 'n.' }
          ], function () { return near(ok, 'The GCF of the coefficients ' + (g * a) + ' and ' + (g * b) + ' is ' + g + '.'); }),
          steps: [
            'GCF of ' + (g * a) + ' and ' + (g * b) + ' is ' + g,
            'Divide: ' + (g * a) + 'm ÷ ' + g + ' = ' + a + 'm · ' + (g * b) + 'n ÷ ' + g + ' = ' + b + 'n',
            expr + ' = ' + ok
          ]
        };
      }
    }
  });

  /* ─── 4-5 أفكار إضافية ─── */
  function t4l5A(hard) {
    var Gs = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12];
    var gA = pick(Gs), gB = pick(Gs);
    while (gB === gA) { gB = pick(Gs); }
    var mA = ri(2, 6), nA = ri(2, 6);
    if (gcd(mA, nA) !== 1) { nA = mA + 1; }
    var mB = ri(2, 6), nB = ri(2, 6);
    if (gcd(mB, nB) !== 1) { nB = mB + 1; }
    var A = (gA * mA) + 'x + ' + (gA * nA), B = (gB * mB) + 'x + ' + (gB * nB);
    var big = gA > gB ? 'A' : 'B', bigG = Math.max(gA, gB), smG = Math.min(gA, gB), sm = big === 'A' ? 'B' : 'A';
    var ok = big + ' — its GCF is ' + bigG;
    return {
      idea: 't4l5-compare',
      q: 'Which expression has the <b>greater</b> GCF?<br><b>A:</b> ' + A + '<br><b>B:</b> ' + B,
      ok: ok,
      wrong: fill3(ok, [
        { t: sm + ' — its GCF is ' + smG, d: sm + ' has GCF ' + smG + ' and ' + big + ' has ' + bigG + ', so ' + big + ' is greater.' },
        { t: 'They have the same GCF', d: 'The GCF of ' + A + ' is ' + gA + '; the GCF of ' + B + ' is ' + gB + '.' },
        { t: 'Neither — a GCF needs a single number', d: 'Each expression has two terms with a common factor: ' + A + ' has ' + gA + ', ' + B + ' has ' + gB + '.' }
      ], function () { return { t: big + ' — its GCF is ' + (bigG + 1), d: 'The GCF of ' + (big === 'A' ? A : B) + ' is ' + bigG + '.' }; }),
      steps: ['A: GCF of ' + (gA * mA) + ' and ' + (gA * nA) + ' is ' + gA, 'B: GCF of ' + (gB * mB) + ' and ' + (gB * nB) + ' is ' + gB, bigG + ' is the greater one, so ' + big]
    };
  }
  function t4l5B(hard) {
    var g = ri(2, 7), a = ri(2, 8), b = ri(2, 9);
    var ok = g + '(' + a + 'x + ' + b + ')';
    return {
      idea: 't4l5-match',
      q: 'Which product equals <b>' + (g * a) + 'x + ' + (g * b) + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: g + '(' + a + 'x + ' + (g * b) + ')', d: 'Multiply back: the constant would be ' + (g * g * b) + '.' },
        { t: a + '(' + g + 'x + ' + b + ')', d: 'Multiply back: the x-coefficient would be ' + (a * g) + ' but the constant ' + (a * b) + '.' },
        { t: (g + a) + '(x + ' + b + ')', d: 'Expand: ' + (g + a) + 'x + ' + ((g + a) * b) + ' — neither term matches.' }
      ], function () { return { t: g + '(' + (a + 1) + 'x + ' + b + ')', d: 'GCF is ' + g + ': ' + (g * a) + 'x + ' + (g * b) + ' = ' + ok + '.' }; }),
      steps: ['GCF of ' + (g * a) + ' and ' + (g * b) + ' is ' + g, 'Divide both terms by ' + g, 'Answer: ' + ok]
    };
  }
  function t4l5C(hard) {
    var a = ri(2, 9), b = ri(2, 9), g = ri(2, 5);
    var ok = g + '(' + a + 'x + ' + b + ')';
    return {
      idea: 't4l5-mistake',
      q: 'FIND THE MISTAKE — Ali factored <b>' + (g * a) + 'x + ' + (g * b) + '</b> as <b>' + g + '(' + a + 'x + ' + (g * b) + ')</b>.<br><b>What is the correct factorization?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: g + '(' + a + 'x + ' + (g * b) + ')', d: 'That is Ali\'s answer — he divided only the first term by ' + g + '.' },
        { t: '1(' + (g * a) + 'x + ' + (g * b) + ')', d: 'The GCF is ' + g + ', not 1.' },
        { t: g + '(' + (a * g) + 'x + ' + b + ')', d: 'Divide BOTH terms by ' + g + ': ' + (g * a) + ' ÷ ' + g + ' = ' + a + ' and ' + (g * b) + ' ÷ ' + g + ' = ' + b + '.' }
      ], function () { return { t: g + '(' + a + 'x + ' + (b + 1) + ')', d: 'Divide both terms by ' + g + ': ' + ok + '.' }; }),
      steps: ['GCF = ' + g, 'Divide both terms: ' + a + 'x and ' + b, 'Answer: ' + ok]
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l5A, t4l5B, t4l5C]);
  moreIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l5D, t4l5E]);

  /* ═══════════ 4-6 Add Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l6', code: '4-6', video: 'xlN1AeTP5Bo', title: 'Add Expressions',
    sub: 'Group like terms · Signs stay the same',
    calc: false,
    hintA: '🧭 Adding expressions: just drop the parentheses — no sign changes.',
    hintB: '👣 Drop the parentheses, group the x-terms and the numbers, then combine. Adding never flips a sign!',
    hintC: '🗺️ Adding changes no signs: drop the brackets, then combine like terms: (3x + 5) + (2x + 4) = 5x + 9.',
    guide: {
      key: 'To add expressions, combine their like terms. Because you are adding, the signs do not change when you remove the parentheses.',
      fig: fig({k:'table', a:{head:['step','result'], rows:[['(2x + 3) + (3x − 1)','x-terms: 2x + 3x'],['constants: 3 + (−1)','2'],['answer','5x + 2']], colw:180, hi:['2,1'], light:true}}),
      rules: [
        { h: 'DROP ( )', b: '(3x + 5) + (2x + 4) = 3x + 5 + 2x + 4' },
        { h: 'SIGNS STAY', b: 'adding changes nothing' },
        { h: 'GROUP', b: '(3x + 2x) + (5 + 4)' },
        { h: 'COMBINE', b: '= 5x + 9' }
      ],
      steps: [
        'Remove the brackets first. When you are adding, nothing inside changes sign, because adding does not flip anything.',
        'Write every term in one line, keeping each sign in front of its own term.',
        'Group the terms with the same letter together, and the plain numbers together.',
        'Add the numbers in front of the letters, and leave the letter as it is.',
        'Add the plain numbers, then write the answer with the letter term first.',
        'Check with a number: put the same value into the original question and into your answer.',
      ],
      ex: [
        { t: '(3x + 5) + (2x + 4)', s: [
          'Drop the brackets: 3x + 5 + 2x + 4. Nothing changes sign, because we are adding.',
          'Group the like terms: (3x + 2x) + (5 + 4).',
          'Add the numbers in front of x: 3 + 2 = 5, so 5x.',
          'Add the plain numbers: 5 + 4 = 9.',
          'Answer: 5x + 9.',
          'Check with x = 1: the question gives 8 + 6 = 14, and the answer gives 5 + 9 = 14. They match.',
        ] },
        { t: '(4y − 3) + (2y + 7)', s: [
          'Drop the brackets: 4y − 3 + 2y + 7. The minus stays with the 3 and the plus stays with the 7.',
          'Group the like terms: (4y + 2y) + (−3 + 7).',
          'Add the numbers in front of y: 4 + 2 = 6, so 6y.',
          'Add the plain numbers: −3 + 7 = 4.',
          'Answer: 6y + 4.',
          'Check with y = 1: the question gives 1 + 9 = 10, and the answer gives 6 + 4 = 10. They match.',
        ] },
      ],
      try: ['(2x + 3) + (4x + 5)', '(6y − 2) + (3y + 8)', '(7a + b) + (−2a + 4b)'],
      tryAns: ['6x + 8', '9y + 6', '5a + 5b']
    },
    gen: {
      easy: function () {
        var r46 = Math.random();
        if (r46 < 0.35) {
          var a6 = ri(2, 7), b6 = ri(2, 7), c6 = ri(1, 5), d6 = ri(2, 7), e6 = ri(1, 5);
          var ok6 = lin(a6 + b6 + c6, 'x', d6 - e6);
          return {
            q: 'Add: <b>' + a6 + 'x + (' + b6 + 'x + ' + d6 + ') + (' + co(c6, 'x') + ' − ' + e6 + ')</b>',
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a6 + 'x + ' + b6 + 'x + ' + co(c6, 'x'), d6 + ' − ' + e6]] } }),
            ok: ok6,
            wrong: fill3(ok6, [
              { t: lin(a6 + b6 + c6, 'x', d6 + e6), d: 'The last constant is SUBTRACTED: ' + d6 + ' − ' + e6 + ' = ' + (d6 - e6) + '.' },
              { t: lin(a6 * b6 * c6, 'x', d6 - e6), d: 'Add the x-coefficients: ' + a6 + ' + ' + b6 + ' + ' + c6 + ' = ' + (a6 + b6 + c6) + '.' }
            ].concat(d6 === e6 ? [] : [{ t: lin2(a6 + b6 + c6, 'x', d6 - e6, 'x', 0), d: 'The constants ' + d6 + ' and ' + e6 + ' have no x — keep them separate.' }]), function () { return { t: lin(a6 + b6 + c6 + 1, 'x', d6 - e6), d: 'x-terms: ' + a6 + ' + ' + b6 + ' + ' + c6 + ' = ' + (a6 + b6 + c6) + ' · constants: ' + d6 + ' − ' + e6 + ' = ' + (d6 - e6) + '.' }; }),
            steps: ['Drop the parentheses: ' + a6 + 'x + ' + b6 + 'x + ' + d6 + ' + ' + co(c6, 'x') + ' − ' + e6, 'Group: ' + (a6 + b6 + c6) + 'x and ' + d6 + ' − ' + e6, 'Answer: ' + ok6]
          };
        }
        if (r46 < 0.7) {
          var a7 = ri(2, 6), b7 = ri(2, 6), c7 = ri(2, 6), d7 = ri(2, 6);
          var ok7 = (a7 + c7) + 'x + ' + (b7 + d7);
          return {
            q: 'Which expression is equivalent to <b>(' + a7 + 'x + ' + b7 + ') + (' + c7 + 'x + ' + d7 + ')</b> ?',
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a7 + 'x + ' + c7 + 'x', b7 + ' + ' + d7]] } }),
            ok: ok7,
            wrong: fill3(ok7, [
              { t: (a7 + c7) + 'x + ' + (b7 * d7), d: 'The constants are ADDED: ' + b7 + ' + ' + d7 + ' = ' + (b7 + d7) + '.' },
              { t: (a7 * c7) + 'x + ' + (b7 + d7), d: 'The x-coefficients are ADDED: ' + a7 + ' + ' + c7 + ' = ' + (a7 + c7) + '.' },
              { t: lin(a7 + c7, 'x', Math.abs(b7 - d7)), d: 'Both constants are positive here, so they add: ' + b7 + ' + ' + d7 + '.' }
            ], function () { return { t: (a7 + c7) + 'x + ' + (b7 + d7 + 2), d: 'Add like terms: ' + a7 + ' + ' + c7 + ' = ' + (a7 + c7) + ' and ' + b7 + ' + ' + d7 + ' = ' + (b7 + d7) + '.' }; }),
            steps: ['Add the x-terms: ' + a7 + ' + ' + c7 + ' = ' + (a7 + c7), 'Add the constants: ' + b7 + ' + ' + d7 + ' = ' + (b7 + d7), 'Answer: ' + ok7]
          };
        }
        var a = ri(2, 8), b = ri(2, 9), c = ri(2, 6), d = ri(2, 9);
        var q = '(' + a + 'x + ' + b + ') + (' + c + 'x + ' + d + ')';
        var ok = (a + c) + 'x + ' + (b + d);
        return {
          q: 'Add: ' + q,
          ok: ok,
          fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a + 'x + ' + c + 'x', b + ' + ' + d]] } }),
          wrong: fill3(ok, [
            { t: lin(a + c, 'x', Math.abs(b - d)), d: 'Adding keeps every sign: ' + b + ' + ' + d + ' = ' + (b + d) + '.' },
            { t: (a * c) + 'x + ' + (b + d), d: 'ADD the coefficients: ' + a + ' + ' + c + ' = ' + (a + c) + '.' },
            { t: (a + c) + 'x<sup>2</sup> + ' + (b + d), d: 'The variable stays x, never x<sup>2</sup>: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x.' }
          ], function () { return near(ok, 'x-terms: ' + a + ' + ' + c + ' = ' + (a + c) + ' · constants: ' + b + ' + ' + d + ' = ' + (b + d) + '.'); }),
          steps: [
            'Drop the parentheses: ' + a + 'x + ' + b + ' + ' + c + 'x + ' + d,
            'Group: (' + a + 'x + ' + c + 'x) + (' + b + ' + ' + d + ')',
            '= ' + ok
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var a = ri(3, 9), b = ri(2, 9), c = ri(2, 6), d = ri(2, 9);
          var q = '(' + a + 'y − ' + b + ') + (' + c + 'y + ' + d + ')';
          var constSum = d - b;
          var ok = lin(a + c, 'y', constSum);
          return {
            q: 'Add: ' + q,
            ok: ok,
            fig: fig({ k: 'table', a: { head: ['y terms', 'numbers'], rows: [[a + 'y + ' + c + 'y', '−' + b + ' + ' + d]] } }),
            wrong: fill3(ok, [
              { t: (a + c) + 'y + ' + (b + d), d: 'The −' + b + ' keeps its sign: −' + b + ' + ' + d + ' = ' + (constSum < 0 ? '−' + Math.abs(constSum) : constSum) + '.' },
              { t: lin(a - c, 'y', constSum), d: 'Adding: ' + a + 'y + ' + c + 'y = ' + (a + c) + 'y.' },
              { t: (a + c) + 'y − ' + Math.abs(b + d), d: '−' + b + ' + ' + d + ' = ' + (constSum < 0 ? '−' + Math.abs(constSum) : '+' + constSum) + ' — the +' + d + ' lifts it.' }
            ], function () { return near(ok, 'Group: (' + a + 'y + ' + c + 'y) + (−' + b + ' + ' + d + ').'); }),
            steps: [
              'Drop the parentheses: ' + a + 'y − ' + b + ' + ' + c + 'y + ' + d,
              'Group: (' + a + 'y + ' + c + 'y) + (−' + b + ' + ' + d + ')',
              '= ' + ok
            ]
          };
        }
        var a2 = ri(4, 9), b2 = ri(2, 6), c2 = ri(3, 8), d2 = ri(2, 6), c3 = ri(1, 9);
        var q2 = '(' + a2 + 'a + ' + b2 + 'b + ' + c3 + ') + (−' + c2 + 'a + ' + d2 + 'b)';
        var okA = a2 - c2, okB = b2 + d2;
        var ok = lin2(okA, 'a', okB, 'b', c3);
        return {
          q: 'Add: ' + q2,
            fig: fig({ k: 'table', a: { head: ['a terms', 'b terms'], rows: [[a2 + 'a − ' + c2 + 'a', b2 + 'b + ' + d2 + 'b']] } }),
          ok: ok,
          wrong: fill3(ok, [
            { t: lin2(a2 + c2, 'a', okB, 'b', c3), d: 'The −' + c2 + 'a is added as a NEGATIVE: ' + a2 + 'a − ' + c2 + 'a = ' + okA + 'a.' },
            { t: lin2(okA, 'a', Math.abs(b2 - d2), 'b', c3), d: 'The b-terms: ' + b2 + 'b + ' + d2 + 'b = ' + okB + 'b.' },
            { t: lin2(okA, 'a', okB, 'b', c3 + 1), d: 'The constant ' + c3 + ' has no partner — it stays ' + c3 + '.' }
          ], function () { return near(ok, 'a-terms: ' + a2 + ' − ' + c2 + ' · b-terms: ' + b2 + ' + ' + d2 + '.'); }),
          steps: [
            'Drop the parentheses: ' + a2 + 'a + ' + b2 + 'b + ' + c3 + ' − ' + c2 + 'a + ' + d2 + 'b',
            'Group: (' + a2 + 'a − ' + c2 + 'a) + (' + b2 + 'b + ' + d2 + 'b) + ' + c3,
            '= ' + ok
          ]
        };
      }
    }
  });

  /* ─── 4-6 أفكار إضافية ─── */
  function t4l6A(hard) {
    var a = ri(2, 9), b = ri(2, 9), c = ri(2, 7), d = ri(2, 9);
    var ok = (a + c) + 'x + ' + (b + d);
    return {
      idea: 't4l6-mistake',
      q: 'FIND THE MISTAKE — Ali added <b>(' + a + 'x + ' + b + ') + (' + c + 'x + ' + d + ')</b> and got <b>' + (a + c) + 'x + ' + (b + d + c) + '</b>.<br><b>What is the correct sum?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a + c) + 'x + ' + (b + d + c), d: 'That is Ali\'s answer — he counted ' + c + ' twice. Add only like terms once.' },
        { t: (a + c) + 'x + ' + (b + d + a), d: 'The x-coefficients were already added: ' + a + ' + ' + c + ' = ' + (a + c) + '.' },
        { t: (a * c) + 'x + ' + (b + d), d: 'Adding expressions ADDS the coefficients: ' + a + ' + ' + c + ' = ' + (a + c) + '.' }
      ], function () { return { t: (a + c) + 'x + ' + (b + d + 1), d: 'x-terms: ' + a + ' + ' + c + ' = ' + (a + c) + ', constants: ' + b + ' + ' + d + ' = ' + (b + d) + '.' }; }),
      steps: ['Add the x-terms: ' + a + ' + ' + c + ' = ' + (a + c), 'Add the constants: ' + b + ' + ' + d + ' = ' + (b + d), 'Answer: ' + ok]
    };
  }
  function t4l6B(hard) {
    var a = ri(2, 6), b = ri(2, 7), c = ri(2, 5), d = ri(2, 7);
    var ok = (2 * (a + c)) + 'x + ' + (2 * (b + d));
    return {
      idea: 't4l6-perimeter',
      q: 'A rectangle has length <b>(' + a + 'x + ' + b + ')</b> and width <b>(' + c + 'x + ' + d + ')</b>.<br><b>What is its perimeter?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a + c) + 'x + ' + (b + d), d: 'That is length + width. The perimeter is 2 × (length + width).' },
        { t: ((a + c) * (b + d)) + 'x', d: 'Perimeter adds the four sides, it does not multiply them.' },
        { t: (a + c) + 'x + ' + (2 * (b + d)), d: 'Double BOTH parts: the x-term too.' }
      ], function () { return { t: (2 * (a + c) + 1) + 'x + ' + (2 * (b + d)), d: 'Length + width = ' + (a + c) + 'x + ' + (b + d) + ', then double it.' }; }),
      steps: ['Perimeter = 2(length + width)', 'Length + width = ' + (a + c) + 'x + ' + (b + d), 'Double: ' + ok]
    };
  }
  function t4l6C(hard) {
    var a = ri(2, 6), b = ri(2, 6);
    var add = ri(2, 7), addc = ri(2, 8);
    var T = a + add, C = b + addc;
    var ok = lin(add, 'x', addc);
    return {
      idea: 't4l6-missing',
      q: 'What must be <b>added</b> to <b>(' + a + 'x + ' + b + ')</b> to get <b>(' + T + 'x + ' + C + ')</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: lin(T + a, 'x', addc), d: 'The x-part is ' + T + ' − ' + a + ' = ' + add + ', not ' + (T + a) + '.' },
        { t: lin(add, 'x', C + b), d: 'The constant is ' + C + ' − ' + b + ' = ' + addc + '.' },
        { t: '(' + a + 'x + ' + b + ')', d: 'That is the expression you already have — the missing part is what the total still lacks.' }
      ], function () { return { t: lin(add + 1, 'x', addc), d: 'Missing x-part: ' + T + ' − ' + a + ' = ' + add + '.' }; }),
      steps: ['Missing part = total − what you have', 'x: ' + T + ' − ' + a + ' = ' + add, 'constant: ' + C + ' − ' + b + ' = ' + addc + ' → ' + ok]
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l6A, t4l6B, t4l6C]);

  /* ═══════════ 4-7 Subtract Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l7', code: '4-7', video: 'MBjcXHc336w', title: 'Subtract Expressions',
    sub: 'Add the opposite · Change every sign',
    calc: false,
    hintA: '🧭 Subtracting = adding the opposite: change the sign of EVERY term in the second expression.',
    hintB: '👣 Distribute the minus: −(x + 3) = −x − 3 and −(x − 3) = −x + 3. Then combine like terms.',
    hintC: '🗺️ Flip EVERY sign in the second bracket, then combine: (5x + 8) − (2x + 3) = 5x + 8 − 2x − 3 = 3x + 5.',
    guide: {
      key: 'To subtract expressions, add the opposite: change the sign of every term in the second expression, then combine like terms.',
      fig: fig({k:'table', a:{head:['step','result'], rows:[['(4x + 5) − (2x − 3)','add the opposite'],['(4x + 5) + (−2x + 3)','signs of the 2nd change'],['answer','2x + 8']], colw:180, hi:['2,1'], light:true}}),
      rules: [
        { h: 'A − B = A + (−B)', b: 'subtracting is adding the opposite' },
        { h: 'CHANGE EVERY SIGN', b: '−(x + 3) = −x − 3 · −(x − 3) = −x + 3' },
        { h: 'COMMON ERROR', b: '8 − (2x + 3) = 8 − 2x − 3 (NOT + 3)' },
        { h: 'THEN COMBINE', b: 'group like terms and simplify' }
      ],
      steps: [
        'Write the second expression inside a bracket, so you can see everything that is being taken away.',
        'Change the sign of every term in that second bracket, because subtracting is the same as adding the opposite: plus becomes minus and minus becomes plus.',
        'Remove the brackets now that the signs are right, and write all the terms on one line.',
        'Group the like terms and combine the numbers in front of the letters, then the plain numbers.',
        'Watch the double minus in particular: taking away a negative term makes it positive, because two minuses make a plus.',
        'Check with a number by putting the same value into the original subtraction and into your answer.',
      ],
      ex: [
        { t: '(5x + 8) − (2x + 3)', s: [
          'The second bracket is being taken away, so change the sign of both its terms: −2x and −3.',
          'Write it out: 5x + 8 − 2x − 3.',
          'Group the like terms: (5x − 2x) + (8 − 3).',
          'Combine: 5 − 2 = 3, so 3x, and 8 − 3 = 5.',
          'Answer: 3x + 5.',
          'Check with x = 1: the question gives 13 − 5 = 8, and the answer gives 3 + 5 = 8. They match.',
        ] },
        { t: '(7y + 2) − (3y − 4)', s: [
          'Change the sign of both terms in the second bracket: −3y and +4, because taking away −4 is the same as adding 4.',
          'Write it out: 7y + 2 − 3y + 4.',
          'Group the like terms: (7y − 3y) + (2 + 4).',
          'Combine: 7 − 3 = 4, so 4y, and 2 + 4 = 6.',
          'Answer: 4y + 6.',
          'Check with y = 1: the question gives 9 − (−1) = 10, and the answer gives 4 + 6 = 10. They match.',
        ] },
      ],
      try: ['(6x + 9) − (2x + 4)', '(8y − 3) − (3y − 7)', '(5a + 2b) − (a − 3b)'],
      tryAns: ['4x + 5', '5y + 4', '4a + 5b']
    },
    gen: {
      easy: function () {
        var r47 = Math.random();
        if (r47 < 0.35) {
          var a8 = ri(5, 9), b8 = ri(3, 8), c8 = ri(2, 4), d8 = ri(2, 5);
          if (a8 <= c8) a8 = c8 + 2;
          var ok8 = lin(a8 - c8, 'x', b8 - d8);
          return {
            q: 'Subtract <b>(' + c8 + 'x + ' + d8 + ')</b> from <b>(' + a8 + 'x + ' + b8 + ')</b>.',
            fig: fig({ k: 'table', a: { head: ['', 'x terms', 'numbers'], colw: 116, rows: [['first', a8 + 'x', String(b8)], ['second', c8 + 'x', String(d8)]] } }),
            ok: ok8,
            wrong: fill3(ok8, [
              { t: lin(c8 - a8, 'x', d8 - b8), d: 'The order matters: "subtract A from B" means B − A, so start with (' + a8 + 'x + ' + b8 + ').' },
              { t: lin(a8 - c8, 'x', b8 + d8), d: 'Change BOTH signs in the second set: −(' + c8 + 'x + ' + d8 + ') = −' + c8 + 'x − ' + d8 + '.' },
              { t: lin(a8 + c8, 'x', b8 - d8), d: 'The second x-term is subtracted: ' + a8 + ' − ' + c8 + ' = ' + (a8 - c8) + '.' }
            ], function () { return { t: lin(a8 - c8, 'x', b8 - d8 - 1), d: 'x-terms: ' + a8 + ' − ' + c8 + ' = ' + (a8 - c8) + ' · constants: ' + b8 + ' − ' + d8 + ' = ' + (b8 - d8) + '.' }; }),
            steps: ['B − A: (' + a8 + 'x + ' + b8 + ') − (' + c8 + 'x + ' + d8 + ')', 'Change signs: ' + a8 + 'x + ' + b8 + ' − ' + c8 + 'x − ' + d8, 'Answer: ' + ok8]
          };
        }
        if (r47 < 0.7) {
          var a9 = ri(4, 9), b9 = ri(2, 5), c9 = ri(1, 3);
          var ok9 = lin(a9 - b9, 'x', -c9);
          return {
            q: 'Subtract: <b>' + a9 + 'x − (' + b9 + 'x + ' + c9 + ')</b>',
            fig: fig({ k: 'table', a: { head: ['x terms', 'numbers'], rows: [[a9 + 'x − ' + b9 + 'x', '−' + c9]] } }),
            ok: ok9,
            wrong: fill3(ok9, [
              { t: lin(a9 - b9, 'x', c9), d: 'The − before the parentheses changes BOTH signs: −(' + b9 + 'x + ' + c9 + ') = −' + b9 + 'x − ' + c9 + '.' },
              { t: lin(a9 + b9, 'x', -c9), d: 'Subtract the x-terms: ' + a9 + ' − ' + b9 + ' = ' + (a9 - b9) + '.' },
              { t: lin(a9 - b9, 'x', 0), d: 'The constant −' + c9 + ' must stay in the answer.' }
            ], function () { return { t: lin(a9 - b9, 'x', -(c9 + 1)), d: 'Change both signs: ' + a9 + 'x − ' + b9 + 'x − ' + c9 + ' = ' + ok9 + '.' }; }),
            steps: ['Change the signs inside: ' + a9 + 'x − ' + b9 + 'x − ' + c9, 'x-terms: ' + a9 + ' − ' + b9 + ' = ' + (a9 - b9), 'Answer: ' + ok9]
          };
        }
        var a = ri(5, 9), c = ri(2, 4), b = ri(5, 9), d = ri(2, 4);
        var q = '(' + a + 'x + ' + b + ') − (' + c + 'x + ' + d + ')';
        var ok = lin(a - c, 'x', b - d);
        return {
          q: 'Subtract: ' + q,
          ok: ok,
          fig: fig({ k: 'table', a: { head: ['', 'x terms', 'numbers'], colw: 116, rows: [['first', a + 'x', String(b)], ['second', c + 'x', String(d)]] } }),
          wrong: fill3(ok, [
            { t: lin(a - c, 'x', b + d), d: 'Change EVERY sign: −(' + c + 'x + ' + d + ') = −' + c + 'x − ' + d + ', so ' + b + ' − ' + d + ' = ' + (b - d) + '.' },
            { t: lin(a + c, 'x', b - d), d: 'Subtract the x-terms: ' + a + 'x − ' + c + 'x = ' + (a - c) + 'x.' },
            { t: lin(a - c, 'x', -(b - d)), d: 'The constants: ' + b + ' − ' + d + ' = +' + (b - d) + '.' }
          ], function () { return near(ok, 'Change every sign of the 2nd parentheses, then combine.'); }),
          steps: [
            'Change every sign: ' + a + 'x + ' + b + ' − ' + c + 'x − ' + d,
            'Group: (' + a + 'x − ' + c + 'x) + (' + b + ' − ' + d + ')',
            '= ' + ok
          ]
        };
      },
      medium: function () {
        var mode = ri(1, 2);
        if (mode === 1) {
          var a = ri(6, 12), c = ri(2, 5), b = ri(2, 8), d = ri(2, 9);
          var q = '(' + a + 'y + ' + b + ') − (' + c + 'y − ' + d + ')';
          var ok = lin(a - c, 'y', b + d);
          return {
            q: 'Subtract: ' + q,
            ok: ok,
            fig: fig({ k: 'table', a: { head: ['', 'y terms', 'numbers'], colw: 116, rows: [['first', a + 'y', String(b)], ['second', c + 'y', '−' + d]] } }),
            wrong: fill3(ok, [
              { t: lin(a - c, 'y', b - d), d: '−(−' + d + ') = +' + d + '! Then ' + b + ' + ' + d + ' = ' + (b + d) + '.' },
              { t: lin(a - c, 'y', -(b + d)), d: 'Change every sign: −(' + c + 'y − ' + d + ') = −' + c + 'y + ' + d + '.' },
              { t: lin(a + c, 'y', b + d), d: 'You ADDED the y-terms — subtract: ' + a + 'y − ' + c + 'y = ' + (a - c) + 'y.' }
            ], function () { return near(ok, 'Distribute the minus to BOTH terms.'); }),
            steps: [
              'Change every sign: ' + a + 'y + ' + b + ' − ' + c + 'y + ' + d,
              'Group: (' + a + 'y − ' + c + 'y) + (' + b + ' + ' + d + ')',
              '= ' + ok
            ]
          };
        }
        var b2 = ri(6, 12), c2 = ri(2, 4), d2 = ri(2, 4);
        var q2 = b2 + ' − (' + c2 + 'x + ' + d2 + ')';
        var ok2 = lin(-c2, 'x', b2 - d2);
        return {
          q: 'Subtract: ' + q2,
            fig: fig({ k: 'table', a: { head: ['', 'x terms', 'numbers'], colw: 116, rows: [['first', '—', String(b2)], ['second', c2 + 'x', '+ ' + d2]] } }),
          ok: ok2,
          wrong: fill3(ok2, [
            { t: lin(c2, 'x', b2 - d2), d: 'The ' + c2 + 'x flips sign: ' + b2 + ' − ' + c2 + 'x − ' + d2 + ' = −' + c2 + 'x + ' + (b2 - d2) + '.' },
            { t: '−' + c2 + 'x + ' + (b2 + d2), d: b2 + ' − ' + d2 + ' = ' + (b2 - d2) + ' — subtract, don\'t add.' },
            { t: c2 + 'x + ' + (b2 + d2), d: 'Change every sign: −(' + c2 + 'x + ' + d2 + ') = −' + c2 + 'x − ' + d2 + ', so ' + b2 + ' − ' + d2 + ' = ' + (b2 - d2) + '.' }
          ], function () { return near(ok2, 'Distribute the minus to both terms inside.'); }),
          steps: [
            'Change every sign: ' + b2 + ' − ' + c2 + 'x − ' + d2,
            'Group: ' + b2 + ' − ' + d2 + ' = ' + (b2 - d2),
            '= ' + ok2
          ]
        };
      }
    }
  });

  /* ─── 4-7 أفكار إضافية ─── */
  function t4l7A(hard) {
    var a = ri(2, 8), b = ri(2, 9);
    var ok = '−' + a + 'x − ' + b;
    return {
      idea: 't4l7-change-signs',
      q: 'To subtract <b>(' + a + 'x + ' + b + ')</b>, which expression do you ADD?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + 'x + ' + b, d: 'Subtracting means adding the OPPOSITE — every sign changes.' },
        { t: '−' + a + 'x + ' + b, d: 'Both terms change sign, not just the first.' },
        { t: a + 'x − ' + b, d: 'Both terms change sign: −' + a + 'x − ' + b + '.' }
      ], function () { return { t: '−' + a + 'x + ' + (b + 1), d: 'The opposite of (' + a + 'x + ' + b + ') is −' + a + 'x − ' + b + '.' }; }),
      steps: ['Subtracting is adding the opposite', 'Change the sign of each term inside', 'Add −' + a + 'x − ' + b]
    };
  }
  function t4l7B(hard) {
    var a = ri(3, 9), b = ri(2, 9), c = ri(1, 5), d = ri(1, 6);
    var ok = lin(a - c, 'x', b - d);
    return {
      idea: 't4l7-mistake',
      q: 'FIND THE MISTAKE — Ali did <b>(' + a + 'x + ' + b + ') − (' + co(c, 'x') + ' + ' + d + ')</b> and got <b>' + lin(a - c, 'x', b + d) + '</b>.<br><b>What is the correct difference?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: lin(a - c, 'x', b + d), d: 'That is Ali\'s answer — he did not change the sign of ' + d + '.' },
        { t: lin(a + c, 'x', b - d), d: 'Subtract the x-coefficients: ' + a + ' − ' + c + ' = ' + (a - c) + '.' },
        { t: lin(a - c, 'x', b - d + c), d: 'The constant: ' + b + ' − ' + d + ' = ' + (b - d) + '.' }
      ], function () { return { t: lin(a - c, 'x', b - d + 1), d: 'Subtract both terms: ' + b + ' − ' + d + ' = ' + (b - d) + '.' }; }),
      steps: ['Change both signs: ' + co(-c, 'x') + ' − ' + d, 'x-terms: ' + a + ' − ' + c + ' = ' + (a - c), 'Constants: ' + b + ' − ' + d + ' = ' + (b - d)]
    };
  }
  function t4l7C(hard) {
    var a = ri(2, 7), b = ri(2, 9), c = ri(2, 7), d = ri(2, 8);
    var ok = lin(a + c, 'x', b + d);
    return {
      idea: 't4l7-missing-start',
      q: 'You subtract <b>(' + a + 'x + ' + b + ')</b> from an expression and the result is <b>(' + c + 'x + ' + d + ')</b>.<br><b>What was the expression you started with?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + c + 'x + ' + d + ')', d: 'That is the result, not the expression you started with. Work backwards: add (' + a + 'x + ' + b + ') back to it.' },
        { t: lin(a + c, 'x', Math.abs(d - b)), d: 'The constant adds back too: ' + d + ' + ' + b + ' = ' + (d + b) + '.' },
        { t: lin(c - a, 'x', d - b), d: 'Add, do not subtract: ' + c + ' + ' + a + ' = ' + (a + c) + ' and ' + d + ' + ' + b + ' = ' + (d + b) + '.' }
      ], function () { return { t: lin(a + c, 'x', d + b + 1), d: 'Start = result + what you took away: ' + c + ' + ' + a + ' = ' + (a + c) + ', ' + d + ' + ' + b + ' = ' + (d + b) + '.' }; }),
      steps: ['Start − (' + a + 'x + ' + b + ') = ' + c + 'x + ' + d, 'Start = (' + c + 'x + ' + d + ') + (' + a + 'x + ' + b + ')', 'x: ' + c + ' + ' + a + ' = ' + (a + c) + ' · constant: ' + d + ' + ' + b + ' = ' + (d + b) + ' → ' + ok]
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l7A, t4l7B, t4l7C]);

  /* ═══════════ 4-8 Analyze Equivalent Expressions ═══════════ */
  T4.lessons.push({
    id: 't4l8', code: '4-8', video: 'GEf-J6PCrOw', title: 'Analyze Equivalent Expressions',
    sub: 'Simplify · Test values · Compare forms',
    calc: false,
    hintA: '🧭 Same value for EVERY x → equivalent. Different for ANY x → not equivalent.',
    hintB: '👣 Method 1: simplify both. Method 2: test x = 1 AND x = 2. One mismatch kills it!',
    hintC: '🗺️ Put both in the same form, or test x = 1 and x = 2. One match proves nothing; one mismatch proves they are not equivalent.',
    guide: {
      key: 'Two expressions are equivalent if they have the same value for every value of the variable. Rewrite them in the same form or test values.',
      fig: fig({k:'table', a:{head:['x','2x + 3','2(x + 1) + 1'], rows:[['1','5','5'],['2','7','7'],['5','13','13']], colw:110, hi:['2,1','2,2'], light:true}}),
      rules: [
        { h: 'Simplify', b: 'expand and combine, then compare' },
        { h: 'TEST VALUES', b: 'one mismatch → NOT equivalent' },
        { h: 'MATCHING ONCE', b: 'proves nothing! test again' },
        { h: 'SAME FORM', b: '4(x + 2) = 4x + 8' }
      ],
      steps: [
        'Put both expressions into the same form first: expand every bracket and combine the like terms in each one.',
        'Compare the two results term by term. If the letter terms match and the plain numbers match, they are equivalent.',
        'If they do not match, they are not equivalent, and you can stop there.',
        'If the forms are awkward to compare, test numbers instead: put x = 1 into both, then x = 2 into both.',
        'One mismatch is enough to prove they are not equivalent, but one match proves nothing, so always test twice.',
        'Say your answer in words: equivalent for every value, or not equivalent because they disagree at one value.',
      ],
      ex: [
        { t: '2(x + 3) + x and 3x + 6', s: [
          'Put the first one in plain form: expand the bracket, so 2 × x = 2x and 2 × 3 = 6, which gives 2x + 6.',
          'Add the x that is left: 2x + 6 + x = 3x + 6.',
          'The second expression is already 3x + 6, so both are 3x + 6.',
          'They are the same in every term, so they are equivalent.',
          'Check with x = 2: the first gives 10 + 2 = 12 and the second gives 12. They match.',
        ] },
        { t: '4x + 8 and 4(x + 8)', s: [
          'Expand the second one: 4 × x = 4x and 4 × 8 = 32, so it becomes 4x + 32.',
          'Compare the two: 4x + 8 and 4x + 32. The letter terms match but the numbers do not.',
          'Test x = 1 to be sure: the first gives 4 + 8 = 12 and the second gives 4 + 32 = 36.',
          '12 is not 36, so they are not equivalent.',
          'The mistake to avoid: the 4 multiplies both terms inside the bracket, not just the x.',
        ] },
      ],
      try: ['Are 5(x + 2) and 5x + 10 equivalent?', 'Are 3x + 2x and 6x equivalent? Test x = 2', 'Are 2(x + 4) − 3 and 2x + 5 equivalent?'],
      tryAns: ['Yes', 'No (10 vs 12)', 'Yes (2x + 5)']
    },
    gen: {
      easy: function () {
        if (Math.random() < 0.55) {
          var g = ri(2, 5), a = ri(2, 6), c = ri(2, 9);
          var expr = (g * a) + 'x + ' + (g * c);
          var ok = g + '(' + a + 'x + ' + c + ')';
          return {
            q: 'Which expression is equivalent to ' + expr + ' ?',
            fig: fig({ k: 'areaModel', a: { cols: ['?x', '?'], rows: [{ label: '?', cells: [(g * a) + 'x', String(g * c)] }], unknown: ['0,0', '0,1'], caption: 'area = ' + expr } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: g + '(' + a + 'x + ' + (g * c) + ')', d: 'Divide each term by ' + g + ': ' + (g * c) + ' ÷ ' + g + ' = ' + c + '.' },
              { t: (g * a) + '(x + ' + c + ')', d: 'Expand to check: ' + (g * a) + '(x + ' + c + ') = ' + (g * a) + 'x + ' + (g * a * c) + ' — not the same.' },
              { t: g + '(' + (a + 1) + 'x + ' + c + ')', d: 'Expand to check: ' + g + ' × ' + (a + 1) + 'x = ' + (g * (a + 1)) + 'x, not ' + (g * a) + 'x.' }
            ], function () { return near(ok, 'Take the GCF ' + g + ' outside.'); }),
            steps: [
              'GCF of ' + (g * a) + ' and ' + (g * c) + ' is ' + g,
              expr + ' = ' + g + '(' + a + 'x + ' + c + ')',
              'Check by expanding: ' + g + ' × ' + a + 'x = ' + (g * a) + 'x and ' + g + ' × ' + c + ' = ' + (g * c) + ' ✓'
            ]
          };
        }
        var a = ri(2, 4), b = ri(2, 8), c = ri(2, 5);
        var ok = (a + c) + 'x + ' + (a * b);
        return {
          q: 'Which expression is equivalent to ' + a + '(x + ' + b + ') + ' + c + 'x ?',
            fig: fig({ k: 'areaModel', a: { cols: ['x', String(b)], rows: [{ label: String(a), cells: ['?', '?'] }], unknown: ['0,0', '0,1'], caption: 'then add ' + c + 'x' } }),
          ok: ok,
          wrong: fill3(ok, [
            { t: (a + c) + 'x + ' + b, d: 'Distribute ' + a + ' to both terms: ' + a + ' × ' + b + ' = ' + (a * b) + '.' },
            { t: (a * c) + 'x + ' + (a * b), d: 'Add the x-terms: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x.' },
            { t: a + 'x + ' + (a * b) + ' + ' + c, d: 'The last term is ' + c + 'x — an x-TERM! It joins the others: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x.' }
          ], function () { return near(ok, 'Expand ' + a + '(x + ' + b + ') first, then add ' + c + 'x.'); }),
          steps: [
            'Expand: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b),
            'Add the x-terms: ' + a + 'x + ' + c + 'x = ' + (a + c) + 'x',
            '= ' + ok
          ]
        };
      },
      medium: function () {
        var t = shuffle([
          {
            q: 'Are 4x + 8 and 4(x + 8) equivalent? Test x = 1.',
            fg: fig({ k: 'table', a: { head: ['x', '4x + 8', '4(x + 8)'], rows: [['1', '?', '?']] } }),
            ok: 'No — 4(1) + 8 = 12, not 36',
            ws: [
              { t: 'Yes — 4(x + 8) = 4x + 8', d: '4(x + 8) = 4x + 32 — multiply BOTH terms inside.' },
              { t: 'Yes — they match at x = 0', d: 'At x = 0: 8 vs 32 — they do NOT match. They never match.' },
              { t: 'Cannot tell without expanding', d: 'Test x = 1: 4 + 8 = 12 but 4(9) = 36 → different → NOT equivalent.' }
            ],
            steps: ['Test x = 1: 4(1) + 8 = 12', '4(1 + 8) = 4 × 9 = 36', '12 ≠ 36 → NOT equivalent']
          },
          {
            q: 'Are 3x + 2x and 6x equivalent? Test x = 2.',
            fg: fig({ k: 'table', a: { head: ['x', '3x + 2x', '6x'], rows: [['2', '?', '?']] } }),
            ok: 'No — 3x + 2x = 5x, not 12',
            ws: [
              { t: 'Yes — 3 + 3 = 6', d: 'Add the real coefficients: 3 + 2 = 5, so 3x + 2x = 5x.' },
              { t: 'Yes — they match at x = 1', d: 'At x = 1: 5 and 6 — they do NOT even match at x = 1.' },
              { t: 'No — they never match', d: 'They DO match at x = 0 (both 0). But 5x ≠ 6x for x = 2 → not equivalent.' }
            ],
            steps: ['Combine: 3x + 2x = 5x', '5x vs 6x — different forms', 'Test x = 2: 10 vs 12 → NOT equivalent']
          },
          {
            q: 'Are 2(x + 4) − 3 and 2x + 5 equivalent? Test x = 3.',
            fg: fig({ k: 'table', a: { head: ['x', '2(x + 4) − 3', '2x + 5'], rows: [['3', '?', '?']] } }),
            ok: 'Yes — 2(7) − 3 = 11 and 2(3) + 5 = 11',
            ws: [
              { t: 'No — 2(7) − 3 = 9 and 2(3) + 5 = 11', d: '2(7) = 14, and 14 − 3 = 11 — both sides give 11 at x = 3.' },
              { t: 'No — 2(7) − 3 = 11 and 2(3) + 5 = 9', d: '2(3) = 6, and 6 + 5 = 11 — both sides give 11 at x = 3.' },
              { t: 'No — 2(7) − 3 = 13 and 2(3) + 5 = 13', d: 'Recheck: 14 − 3 = 11 and 6 + 5 = 11, so the two sides do match.' }
            ],
            steps: ['Expand: 2(x + 4) = 2x + 8', '2x + 8 − 3 = 2x + 5', 'Same form → equivalent (check x = 3: both 11 ✓)']
          }
        ])[0];
        return { q: t.q, ok: t.ok, wrong: t.ws, steps: t.steps, fig: t.fg };
      }
    }
  });

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T4);
  }
  /* ─── 4-8 أفكار إضافية ─── */
  function t4l8A(hard) {
    var a = ri(2, 7), b = ri(2, 9), x = ri(2, 5);
    var diff = b * (a - 1);
    var ok = 'The first — by ' + diff;
    return {
      idea: 't4l8-which-larger',
      q: 'When <b>x = ' + x + '</b>, which is <b>larger</b>: <b>' + a + '(x + ' + b + ')</b> or <b>' + a + 'x + ' + b + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The second — by ' + diff, d: 'At x = ' + x + ': ' + a + '(' + x + ' + ' + b + ') = ' + (a * (x + b)) + ' and ' + a + 'x + ' + b + ' = ' + (a * x + b) + '.' },
        { t: 'They are equal', d: 'The bracket multiplies BOTH terms, so the first carries an extra ' + diff + '.' },
        { t: 'The first — by ' + (a * b), d: 'The second already has + ' + b + ' in it, so the gap is ' + (a * b) + ' − ' + b + ' = ' + diff + '.' }
      ], function () { return { t: 'The second — by ' + (a * b), d: 'Expand: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b) + ', which is ' + diff + ' more than ' + a + 'x + ' + b + '.' }; }),
      steps: ['Expand the first: ' + a + '(x + ' + b + ') = ' + a + 'x + ' + (a * b), 'Compare with ' + a + 'x + ' + b, 'The first is larger by ' + (a * b) + ' − ' + b + ' = ' + diff]
    };
  }
  function t4l8B(hard) {
    var a = ri(2, 6), b = ri(2, 8);
    var fee = a * b;
    var ok = a + 'x + ' + fee;
    return {
      idea: 't4l8-story',
      q: 'A club pays a one-time fee of <b>$' + fee + '</b> plus <b>$' + a + '</b> for each of <b>x</b> shirts.<br><b>Which expression gives the total cost?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + '(x + ' + fee + ')', d: 'That charges $' + a + ' for every one of the ' + fee + ' dollars as well. Only the shirts are multiplied.' },
        { t: fee + 'x + ' + a, d: 'The $' + a + ' is paid for each shirt and the $' + fee + ' is paid once — you swapped them.' },
        { t: a + 'x + ' + b, d: 'The one-time fee is $' + fee + ', not $' + b + '.' }
      ], function () { return { t: a + 'x + ' + (fee + a), d: 'Cost = ' + a + ' per shirt × x, plus ' + fee + ' once → ' + ok + '.' }; }),
      steps: ['Shirts: ' + a + ' × x = ' + a + 'x', 'One-time fee: ' + fee, 'Total: ' + ok]
    };
  }
  function t4l8C(hard) {
    var x = ri(2, 6), v = ri(8, 40);
    var ok = 'No — one value can match by accident';
    return {
      idea: 't4l8-one-value',
      q: 'Two different expressions both give <b>' + v + '</b> when <b>x = ' + x + '</b>.<br><b>Does that prove they are equivalent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — same value means equivalent', d: 'Equivalent means equal for EVERY value of x, not just x = ' + x + '.' },
        { t: 'Yes, if the value is not zero', d: 'One test value is never enough — simplify both expressions and compare their forms.' },
        { t: 'No — you need at least 100 values', d: 'You do not test values one at a time: simplify both expressions and compare their forms.' }
      ], function () { return { t: 'Yes — two expressions are always equivalent', d: 'e.g. ' + x + 'x and x + ' + (x * (x - 1)) + ' agree at x = ' + x + ' but not at x = 1.' }; }),
      steps: ['Equivalent = equal for every value of x', 'One matching value can happen by accident', 'Simplify both expressions to be sure']
    };
  }
  addIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l8A, t4l8B, t4l8C]);
  moreIdeas(T4.lessons[T4.lessons.length - 1].gen, [t4l8D, t4l8E]);


  hook();
})();
