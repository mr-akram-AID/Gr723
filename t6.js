/* ============================================================
   AID Mathematics Academy · Grade 7 — t6.js
   Topic 6 · Use Sampling to Draw Inferences About Populations
   Lessons 6-1 → 6-4 (enVision Mathematics © 2024, Grade 7)
   Every question is generated: population and sample, inference
   from a sample, and comparing two populations with dot plots,
   box plots and mean absolute deviation.
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T6);
  }

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function mean(a) { return sum(a) / a.length; }
  function sortN(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function median(a) {
    var s = sortN(a), n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  }
  function mode(a) {
    var c = {}, best = a[0], bc = 0;
    a.forEach(function (v) { c[v] = (c[v] || 0) + 1; if (c[v] > bc) { bc = c[v]; best = v; } });
    return bc > 1 ? best : null;
  }
  function range(a) { var s = sortN(a); return s[s.length - 1] - s[0]; }
  function mad(a) {
    var m = mean(a);
    return sum(a.map(function (v) { return Math.abs(v - m); })) / a.length;
  }
  function n1(v) { return Math.round(v * 10) / 10; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }

  function s(v) { return String(v).replace('-', '−'); }
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }

  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }
  function two(a, b) { return '<div class="figrow">' + a + b + '</div>'; }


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
    /* last resort: a question must never render with three choices */
    var spare = ['Cannot be worked out from the information given',
                 'None of the other answers is correct',
                 'The question does not give enough to decide'];
    for (var si = 0; si < spare.length && out.length < 3; si++) {
      if (!seen[spare[si]]) { seen[spare[si]] = 1; out.push({ t: spare[si], d: 'Everything needed is in the question. Read it again and use the steps.' }); }
    }
    return out;
  }

  /* ══════════════════════════════════════════════════════════
     TOPIC 6
     ══════════════════════════════════════════════════════════ */
  var T6 = {
    id: 't6', num: 6, icon: '📈', color: '#2dd4bf',
    title: 'Use Sampling to Draw Inferences About Populations',
    sub: 'Samples, dot plots, box plots and comparing two populations',
    lessons: []
  };

  /* ─────────── 6-1 Populations and Samples ─────────── */
  T6.lessons.push({
    id: 't6l1', code: '6-1', video: 'WYJA_y-hdD4', title: 'Populations and Samples',
    sub: 'Population · sample · random and biased samples',
    calc: false,
    hintA: '🧭 Ask: who is the whole group the question is about? That is the population. Who was actually asked? That is the sample.',
    hintB: '👣 A random sample gives every member the same chance of being picked. If one kind of person is more likely, the sample is biased.',
    hintC: '🗺️ The population is the size of the whole group, not the size of the sample.',
    guide: {
      key: 'A population is the whole group you want to know about. A sample is the part you measure. A random sample gives every member the same chance, so it stands for the population fairly.',
      rules: [
        { h: 'POPULATION', b: 'The whole group: every student in the school, every fish in the lake' },
        { h: 'SAMPLE', b: 'The part you measure: 40 students, 60 fish' },
        { h: 'RANDOM = FAIR', b: 'Every member has the same chance: names from a hat, a random number table' },
        { h: 'BIASED = UNFAIR', b: 'Picking from one class, one team or one club — that group is over-represented' },
        { h: 'ESTIMATE FROM A SAMPLE', b: 'part ÷ sample × population' }
      ],
      steps: [
        'Ask who the whole group is.',
        'The population is everybody the question is about, even the ones nobody asked.',
        'Ask who was actually measured.',
        'The sample is the part that was asked or tested, and it is always smaller than the population.',
        'Check how the sample was chosen.',
        'If every member of the population had the same chance of being picked, the sample is random and can speak for the whole group.',
        'Look for a group that is over-represented: one class, one team, one club, or people who chose to answer.',
        'That is a biased sample, and its results cannot be trusted for the whole population.',
        'To estimate a count for the whole population, divide the part by the sample size, then multiply by the population size.',
        'Say which number is which in your answer: the sample size is not the population size.',
      ],
      ex: [
        { t: 'A school has 900 students. 60 are asked about homework.', s: [
          'The whole group is every student in the school, so the population is 900 students.',
          'The part that was actually asked is 60 students, so the sample is 60.',
          'The sample is smaller than the population, which is always true, and it is 60 out of 900.',
          'Nothing here says how the 60 were chosen, so the next question to ask is whether every student had the same chance.',
        ] },
        { t: 'In a random sample of 50 students, 12 wear glasses. About how many of 800 wear glasses?', s: [
          'The sample is 50 students and the population is 800 students.',
          'Find the part of the sample: 12 ÷ 50 = 0.24, so 24 out of every 100 wear glasses.',
          'Apply that same share to the whole population: 0.24 × 800.',
          '0.24 × 800 = 192.',
          'Answer: about 192 students, and the word about matters because this is an estimate from a sample.',
        ] },
      ],
      try: ['A lake has fish. 80 are caught, tagged and released. Later 100 are caught and 10 are tagged. Estimate the number of fish.', 'Is asking the members of the chess club about school sports a random sample?'],
      tryAns: ['About 800 fish', 'No — biased']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var pop = pick([600, 800, 900, 1200]), samp = pick([40, 50, 60, 75]);
          var okTxt = 'All ' + pop + ' students';
          return {
            q: 'A school has ' + pop + ' students. Mr. Akram asks ' + samp + ' of them how they get to school.<br><b>What is the population?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: 'The ' + samp + ' students he asked', d: 'That is the sample — the part measured. The population is the whole group he wants to describe.' },
              { t: 'The teachers in the school', d: 'The question is about students, so the population is all the students.' },
              { t: 'The students who walk to school', d: 'That is already the answer he is looking for, not the whole group.' }
            ], function () { return { t: 'All ' + (pop + ri(1, 5) * 20) + ' students', d: 'The population is exactly the whole group in the question: all ' + pop + ' students.' }; }),
            steps: ['The population is the WHOLE group the question is about', 'Every student in the school → ' + pop + ' students', 'The ' + samp + ' asked are only the sample']
          };
        }
        if (kind === 2) {
          var n = ri(20, 60), part = ri(6, 18);
          var pop2 = pick([400, 500, 600, 800]);
          var est = Math.round(part / n * pop2);
          return {
            q: 'Sample: ' + part + ' of ' + n + ' students walk.<br>About how many of ' + pop2 + ' walk?',
            ok: s(est) + ' students',
            wrong: fill3(s(est) + ' students', [
              { t: s(part) + ' students', d: 'That is how many walked in the SAMPLE. Scale it up: ' + part + ' ÷ ' + n + ' × ' + pop2 + '.' },
              { t: s(pop2 - est) + ' students', d: 'You found the ones who do NOT walk. The question asks how many DO walk.' },
              { t: s(Math.round(part / n * pop2) + n) + ' students', d: 'Multiply the fraction by the population, do not add the sample size.' }
            ], function () { return { t: s(est + ri(2, 6) * 10) + ' students', d: 'Use the proportion: ' + part + '/' + n + ' of the school walks.' }; }),
            steps: ['Fraction of the sample: ' + part + ' ÷ ' + n + ' ' + eqs(part / n), 'Multiply by the population: ' + part + '/' + n + ' × ' + pop2 + ' ≈ ' + est, 'About ' + est + ' students'],
            fig: fig({ k: 'table', a: { head: ['Sample', 'Walk'], rows: [['' + n, '' + part]] } })
          };
        }
        var ok3 = 'Pick 30 names from a hat holding every student\'s name';
        return {
          q: 'Which of these is a <b>random</b> sample of the students in a school?',
          ok: ok3,
          wrong: [
            { t: 'Ask the first 30 students who arrive on the early bus', d: 'Early-bus students are one kind of student, so they are more likely to be picked. That is biased.' },
            { t: 'Ask 30 students from the football team', d: 'One team is one kind of student. Every student must have the same chance.' },
            { t: 'Ask 30 students who volunteer', d: 'Volunteers choose themselves, so the sample is not random.' }
          ],
          steps: ['Random means every student has the same chance', 'Names from a hat of ALL students gives each one the same chance', 'The other samples pick one group or let students choose themselves']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var tagged = pick([40, 50, 60, 80]), caught = pick([100, 120, 150]), retagged = pick([5, 8, 10, 12]);
          var est = Math.round(caught / retagged * tagged);
          return {
            q: 'Biologists tag ' + tagged + ' fish in a lake and release them. A random sample of ' + caught + ' fish from the lake contains ' + retagged + ' tagged fish.<br><b>About how many fish are in the lake?</b>',
            ok: 'About ' + est + ' fish',
            wrong: fill3('About ' + est + ' fish', [
              { t: 'About ' + (tagged + caught) + ' fish', d: 'Adding the two catches is not an estimate. Use the proportion of tagged fish in the second catch.' },
              { t: 'About ' + Math.round(caught / retagged * tagged / 10) + ' fish', d: 'Set up tagged/total = ' + tagged + '/N, so N = ' + caught + ' ÷ ' + retagged + ' × ' + tagged + '.' },
              { t: 'About ' + Math.round(retagged / caught * tagged) + ' fish', d: 'That multiplies by a fraction less than 1. The lake must hold more fish than were tagged.' }
            ], function () { return { t: 'About ' + (est + ri(2, 5) * 50) + ' fish', d: 'The fraction tagged in the catch equals the fraction tagged in the lake.' }; }),
            steps: ['Tagged fraction in the sample: ' + retagged + ' ÷ ' + caught, 'That same fraction of the whole lake is tagged: ' + tagged + ' ÷ N', 'N = ' + tagged + ' ÷ (' + retagged + ' ÷ ' + caught + ') ≈ ' + est],
            fig: fig({ k: 'table', a: { head: ['Sample', 'Tagged'], rows: [['' + caught, '' + retagged]] } })
          };
        }
        if (kind === 2) {
          var ok2 = 'A list of every student, chosen at random';
          return {
            q: 'A school studies how long students sleep.<br>Which sample best estimates the whole school?',
            ok: ok2,
            wrong: [
              { t: 'A sample taken from the students in the sleep club', d: 'Students who join a sleep club care about sleep more than most. That group is not the whole school.' },
              { t: 'A sample of students who stayed late for practice', d: 'Students who stay late are one group with a similar routine — biased.' },
              { t: 'A sample of the teacher\'s own classes', d: 'One teacher\'s classes share a schedule and a level. Every student should have the same chance.' }
            ],
            steps: ['The best sample gives every student the same chance', 'A list of every student is the whole population, so a sample from it is random', 'Clubs, teams and one teacher\'s classes are single groups → biased']
          };
        }
        var ok3 = 'No — a gym sample is biased, not random';
        return {
          q: '200 people at a gym: 70% exercise daily.<br>Can he conclude that 70% of the town does?',
          ok: ok3,
          wrong: [
            { t: 'Yes — 200 people is a large enough sample', d: 'Size is not the problem; who was asked is. A gym is not the town.' },
            { t: 'Yes — 70% is a reasonable number', d: 'A reasonable-looking number still comes from a biased sample, so it cannot be trusted for the town.' },
            { t: 'No — because the sample is too small', d: '200 is a fine size. The sample is biased, not too small.' }
          ],
          steps: ['The population is the whole town', 'The sample is people at a gym — a group that already exercises', 'A biased sample cannot represent the population, however large it is']
        };
      }
    }
  });

  /* ─────────── 6-2 Draw Inferences from Data ─────────── */
  function dataSet(n, lo, hi) {
    var a = [], i;
    for (i = 0; i < n; i++) a.push(ri(lo, hi));
    return a;
  }
  /* ─── 6-1 أفكار إضافية ─── */
  function t6l1A(hard) {
    var pop = pick([400, 600, 900]), samp = pick([30, 40, 50]);
    var ok = 'The ' + samp + ' students he asked';
    return {
      idea: 't6l1-sample',
      q: 'A school has <b>' + pop + ' students</b>. Mr. Akram asks <b>' + samp + ' of them</b> how they travel to school.<br><b>Which is the SAMPLE?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The ' + pop + ' students in the school', d: 'That is the POPULATION — everyone. The sample is the part you ask.' },
        { t: 'The question Mr. Akram asked', d: 'The question is the survey, not the sample.' },
        { t: 'All the schools in the city', d: 'Only this school is being studied.' }
      ], function () { return { t: 'The ' + (pop + samp) + ' students', d: 'The sample is the group actually asked: ' + samp + ' students.' }; }),
      steps: ['Population = the whole group: ' + pop + ' students', 'Sample = the part you ask: ' + samp + ' students', 'So the sample is the ' + samp + ' students']
    };
  }
  function t6l1B(hard) {
    /* spot the biased sample: several scenarios, each with a different reason */
    var S = [
      { stem: 'You want to know the favourite sport of everyone in the school.', ok: 'Asking the football team about their favourite sport',
        w: ['Choosing 40 students at random from the whole school', 'Choosing every 10th student on the school list', 'Choosing 40 names from a hat with every student in it'],
        d: ['Random choice from the whole population is not biased.', 'A systematic sample across the whole list is acceptable.', 'A draw from all students gives everyone the same chance.'],
        why: 'Asking only the football team favours football' },
      { stem: 'You want to know what the school thinks of the lunches.', ok: 'Surveying only the students in the chess club about school lunches',
        w: ['Surveying 50 students picked at random from the lunch queue', 'Surveying every 5th name on the school register', 'Surveying students from every year group at random'],
        d: ['Random choice from the lunch queue is not biased.', 'A systematic sample across the register is acceptable.', 'Every year group at random covers the whole school.'],
        why: 'One club shares interests and habits, so it does not represent the school' },
      { stem: 'You want to know how often adults in the town exercise.', ok: 'Asking people leaving a gym how often they exercise',
        w: ['Asking 60 people chosen at random from the town register', 'Asking every 20th person on the electoral list', 'Asking a random selection from three different streets'],
        d: ['A random draw from the town register covers everyone.', 'A systematic sample of the list is acceptable.', 'Several streets at random cover the town better.'],
        why: 'People at a gym exercise more than most, so the answer is too high' },
      { stem: 'You want to know what the whole school thinks of the timetable.', ok: 'Asking only year 7 pupils what the whole school thinks of the timetable',
        w: ['Asking 60 pupils picked at random across all year groups', 'Asking every 8th pupil on the register', 'Asking 60 pupils drawn from a hat containing every pupil'],
        d: ['Every year group at random is not biased.', 'A systematic sample is acceptable.', 'A draw from all pupils gives everyone the same chance.'],
        why: 'One year group has its own timetable, so it cannot speak for the school' },
      { stem: 'You want to know how much adults in the town spend online.', ok: 'Surveying only shoppers in a shopping centre about how much they spend online',
        w: ['Surveying a random sample of adults from the town register', 'Surveying every 15th name on the council list', 'Surveying a random selection from five different areas'],
        d: ['A random sample of adults covers the town.', 'A systematic sample is acceptable.', 'Several areas at random cover the town better.'],
        why: 'Shoppers are out spending, so they are not typical of everyone' }
    ];
    var row = pick(S);
    return {
      idea: 't6l1-bias',
      q: row.stem + '<br><b>Which sample is biased?</b>',
      ok: row.ok,
      wrong: fill3(row.ok, row.w.map(function (t, i) { return { t: t, d: row.d[i] }; }),
        function () { return { t: 'Choosing 40 names from a hat with every student in it', d: 'A draw from all students gives everyone the same chance.' }; }),
      steps: ['A biased sample favours one group', row.why, 'So that sample is biased']
    };
  }
  function t6l1C(hard) {
    var n = pick([25, 40, 50]), good = pick([6, 8, 10]), pop = pick([400, 600, 800]);
    var est = Math.round(good / n * pop);
    var ok = 'Yes — about ' + est + ' students';
    return {
      idea: 't6l1-valid',
      q: 'In a random sample of <b>' + n + '</b> students, <b>' + good + '</b> walk to school.<br><b>Can you estimate the number of walkers in the whole school of ' + pop + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — a sample can never be used for an estimate', d: 'A random sample CAN be used: ' + good + '/' + n + ' × ' + pop + ' = ' + est + '.' },
        { t: 'Yes — exactly ' + good + ' students', d: 'The sample gives an ESTIMATE for ' + pop + ' students, not the same count.' },
        { t: 'Yes — about ' + (good * 10) + ' students', d: 'Scale by the population: ' + good + '/' + n + ' × ' + pop + ' = ' + est + '.' }
      ], function () { return { t: 'Yes — about ' + (est + 20) + ' students', d: good + ' ÷ ' + n + ' × ' + pop + ' ≈ ' + est + '.' }; }),
      steps: ['Sample proportion: ' + good + '/' + n, 'Multiply by the population: ' + pop, '≈ ' + est + ' students']
    };
  }
  addIdeas(T6.lessons[T6.lessons.length - 1].gen, [t6l1A, t6l1B, t6l1C]);

  T6.lessons.push({
    id: 't6l2', code: '6-2', video: 'KiIXQAqAV0g', title: 'Draw Inferences from Data',
    sub: 'Dot plots · mean, median, mode, range · estimates from samples',
    calc: true,
    hintA: '🧭 Put the data in order first. The mean uses every value, the median is the middle, the mode is the most frequent, the range is biggest − smallest.',
    hintB: '👣 Mean = total ÷ how many. Median = the middle of the ordered list (average the two middle values when the count is even). Range = biggest − smallest.',
    hintC: '🗺️ The answer is one number: check whether the question asks for mean, median, mode or range.',
    guide: {
      key: 'The mean is the average. The median is the middle value. The mode is the value that appears most. The range is biggest − smallest.',
      rules: [
        { h: 'MEAN', b: 'Add every value, divide by how many values' },
        { h: 'MEDIAN', b: 'Order the values, take the middle one (average the two middle ones if there is an even count)' },
        { h: 'MODE', b: 'The value that appears most often' },
        { h: 'RANGE', b: 'Largest − smallest' },
        { h: 'ESTIMATE FROM A SAMPLE', b: 'sample mean × population size, or (part ÷ sample) × population' }
      ],
      steps: [
        'Put the data in order from smallest to largest first, because the median and the range both need the order.',
        'Read the question again to see which statistic it wants, since each one is computed a different way.',
        'For the mean, add every value and divide by how many values there are.',
        'For the median, take the middle value of the ordered list.',
        'If there is an even number of values, average the two middle ones.',
        'For the mode, find the value that appears most often.',
        'For the range, subtract the smallest from the largest.',
        'If the question asks about a bigger group, use the sample to estimate: the sample mean times the population size, or the part over the sample times the population.',
      ],
      ex: [
        { t: 'Data: 3, 5, 5, 7, 10', s: [
          'The data are already in order, so go straight to the statistics.',
          'Mean: add them, 3 + 5 + 5 + 7 + 10 = 30, then divide by 5 values: 30 ÷ 5 = 6.',
          'Median: the middle value of five numbers is the third one, which is 5.',
          'Mode: 5 appears twice and every other value appears once, so the mode is 5.',
          'Range: largest minus smallest, 10 − 3 = 7.',
        ] },
        { t: 'A sample of 25 students reads a mean of 4 books. Estimate for 500 students.', s: [
          'The sample mean is 4 books for each student, and the population is 500 students.',
          'Multiply the mean by the population: 4 × 500.',
          '4 × 500 = 2000.',
          'Answer: about 2000 books, which is an estimate because it comes from a sample of 25.',
        ] },
      ],
      try: ['Data: 2, 4, 4, 5, 9 — find the mean, median, mode and range.', 'A sample of 40 students has a mean of 6 hours of sleep. Predict the total for 800 students.'],
      tryAns: ['Mean 4.8 · median 4 · mode 4 · range 7', '4800 hours']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        var d = dataSet(5, 1, 12);
        if (kind === 1) {
          var m = mean(d);
          return {
            idea: 't6l2-dotplot',
            q: 'A dot plot of ' + pick(['books read', 'pages read', 'questions answered', 'minutes of homework', 'words spelled', 'laps swum', 'texts sent']) + ' for ' + d.length + ' students.<br><b>What is the mean?</b>',
            ok: s(n1(m)),
            wrong: fill3(s(n1(m)), [
              { t: s(n1(median(d))), d: 'That is the median — the middle value. The mean adds every value and divides by how many there are.' },
              { t: s(range(d)), d: 'That is the range (largest − smallest). The mean is the total ÷ how many.' },
              { t: s(sum(d)), d: 'That is the total, before dividing by the number of values (' + d.length + ').' }
            ], function () { return { t: s(n1(m + ri(1, 3))), d: 'Add the values, then divide by ' + d.length + '.' }; }),
            steps: ['Total: ' + d.join(' + ') + ' = ' + sum(d), 'How many values: ' + d.length, 'Mean = ' + sum(d) + ' ÷ ' + d.length + ' = ' + n1(m)],
            fig: fig({ k: 'dotPlot', a: { values: d, min: 0, max: 13 } })
          };
        }
        if (kind === 2) {
          var med = median(d), rg = range(d), mo = mode(d);
          var okTxt = s(med);
          return {
            idea: 't6l2-dotplot',
            q: 'A dot plot of ' + pick(['books read', 'pages read', 'questions answered', 'minutes of homework', 'words spelled', 'laps swum', 'texts sent']) + ' for ' + d.length + ' students.<br><b>What is the median?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: s(n1(mean(d))), d: 'That is the mean. The median is the middle value after you order the data.' },
              { t: s(rg), d: 'That is the range. The median is the middle of the ordered list.' },
              { t: s(mo == null ? sortN(d)[0] : mo), d: 'That is the mode (the most frequent value). The median is the middle value.' }
            ], function () { return { t: s(med + ri(1, 3)), d: 'Order the ' + d.length + ' values and take the middle one.' }; }),
            steps: ['Order: ' + sortN(d).join(', '), 'With ' + d.length + ' values the middle one is number ' + Math.ceil(d.length / 2), 'Median = ' + med],
            fig: fig({ k: 'dotPlot', a: { values: d, min: 0, max: 13 } })
          };
        }
        var n = pick([20, 25, 40, 50]), part = ri(4, 12), pop = pick([300, 400, 500, 600]);
        var est = Math.round(part / n * pop);
        return {
          idea: 't6l2-predict',
          q: 'In a random sample of ' + n + ' students, ' + part + ' take the bus.<br>Predict how many of the ' + pop + ' students in the school take the bus.',
          ok: s(est) + ' students',
          wrong: fill3(s(est) + ' students', [
            { t: s(part) + ' students', d: 'That is the count in the sample only. Scale it to the whole school.' },
            { t: s(pop - est) + ' students', d: 'That is the ones who do not take the bus.' },
            { t: s(est * 2) + ' students', d: 'Multiply by the proportion ' + part + '/' + n + ', not by 2.' }
          ], function () { return { t: s(est + ri(1, 4) * 25) + ' students', d: 'Use ' + part + '/' + n + ' of the population.' }; }),
          steps: ['Proportion: ' + part + ' ÷ ' + n + ' ' + eqs(part / n), 'Multiply by the population: ' + dx(part / n) + ' × ' + pop + (Math.abs(est - part / n * pop) < 1e-9 ? ' = ' : ' \u2248 ') + est, 'About ' + est + ' students'],
          fig: fig({ k: 'table', a: { head: ['Sample', 'Take the bus'], rows: [['' + n, '' + part]] } })
        };
      },
      medium: function () {
        var kind = ri(1, 4);
        var d = dataSet(7, 2, 15);
        if (kind === 1) {
          var q1 = sortN(d)[1], q3 = sortN(d)[5], iqr = q3 - q1;
          return {
            idea: 't6l2-iqr',
            q: 'The box plot shows the daily minutes students spend reading.<br><b>What is the interquartile range (IQR)?</b>',
            ok: s(iqr) + ' minutes',
            wrong: fill3(s(iqr) + ' minutes', [
              { t: s(range(d)) + ' minutes', d: 'That is the full range (max − min). The IQR is Q3 − Q1 — the middle half.' },
              { t: s(q3) + ' minutes', d: 'That is Q3 alone. The IQR is Q3 − Q1.' },
              { t: s(q1) + ' minutes', d: 'That is Q1 alone. Subtract it from Q3.' }
            ], function () { return { t: s(iqr + ri(1, 3)) + ' minutes', d: 'IQR = Q3 − Q1 = ' + q3 + ' − ' + q1 + '.' }; }),
            steps: ['Q1 = ' + q1 + ' and Q3 = ' + q3, 'IQR = Q3 − Q1 = ' + q3 + ' − ' + q1 + ' = ' + iqr, 'The middle half of the data is ' + iqr + ' minutes wide'],
            fig: fig({ k: 'boxPlot', a: { min: sortN(d)[0], q1: q1, med: median(d), q3: q3, max: sortN(d)[6], lo: 0, hi: 16 } })
          };
        }
        if (kind === 2) {
          var base = dataSet(6, 6, 9), out = base.concat([ri(18, 22)]);
          var okTxt = 'The median — an outlier pulls the mean up';
          return {
            idea: 't6l2-outlier',
            q: 'A sample of sleep hours is ' + out.join(', ') + '.<br><b>Which measure describes a typical student better, and why?</b>',
            ok: okTxt,
            wrong: [
              { t: 'The mean, because it uses every value', d: 'Using every value is exactly the problem here: the one very large value pulls the mean up, above almost every student.' },
              { t: 'The range, because it shows the spread', d: 'The range shows spread, not a typical value.' },
              { t: 'The mode, because it is the most common value', d: 'With these data the mode is not a good summary either; the median resists the outlier.' }
            ],
            steps: ['Order the data: ' + sortN(out).join(', '), 'One value is far above the rest (an outlier)', 'The median stays in the middle; the mean is pulled toward the outlier']
          };
        }
        if (kind === 3) {
          var ok3 = 'The estimate is reasonable — the sample is random and large';
          var sm = ri(4, 7);
          return {
            idea: 't6l2-support',
            q: 'A random sample of 120 students has a mean of ' + sm + ' hours of screen time a day.<br>A student says: "So the mean for all 1500 students is about ' + sm + ' hours."<br><b>Is that inference supported?</b>',
            ok: ok3,
            wrong: [
              { t: 'No — a sample can never say anything about a population', d: 'That is what a random sample is for: it supports an estimate of the population.' },
              { t: 'No — the mean of the population is exactly ' + sm, d: 'An estimate is approximate. The inference is supported, but it is an estimate, not an exact value.' },
              { t: 'Yes — and every single student has exactly ' + sm + ' hours', d: 'A mean describes the group, not each student.' }
            ],
            steps: ['The sample is random and large (120 students)', 'A random sample supports an estimate of the population mean', 'It is an estimate, not an exact value for every student']
          };
        }
        var q1b = sortN(d)[1], q3b = sortN(d)[5];
        return {
          idea: 't6l2-percent',
          q: 'Box plot of daily reading minutes.<br><b>About what percent read more than Q3?</b>',
          ok: 'About 25%',
          wrong: [
            { t: 'About 50%', d: 'Q3 is the 75th percentile: three quarters of the data are at or below it, so one quarter is above.' },
            { t: 'About 75%', d: 'That is the percent at or below Q3. The question asks for more than Q3.' },
            { t: 'About 10%', d: 'Each quartile holds about 25% of the data, so above Q3 is about 25%.' }
          ],
          steps: ['The box holds the middle 50%: Q1 to Q3', 'Q3 marks the 75th percentile', 'Above Q3 is the top 25%'],
          fig: fig({ k: 'boxPlot', a: { min: sortN(d)[0], q1: q1b, med: median(d), q3: q3b, max: sortN(d)[6], lo: 0, hi: 16 } })
        };
      }
    }
  });

  /* ─────────── 6-3 Make Comparative Inferences About Populations ─────────── */
  function twoSets(n, lo, hi) {
    var a = dataSet(n, lo, hi), b = dataSet(n, lo, hi);
    if (mean(a) === mean(b)) b[b.length - 1] += 1;
    return [a, b];
  }
  /* ─── 6-2 أفكار إضافية ─── */
  function t6l2A(hard) {
    var base = ri(3, hard ? 9 : 6), vals = [], i, pool = [];
    var modeVal = base + ri(1, 3);
    vals = [modeVal, modeVal];
    for (i = 0; i < 5; i++) { if (base + i !== modeVal) { pool.push(base + i); } }
    while (vals.length < 5 && pool.length) { vals.push(pool.splice(ri(0, pool.length - 1), 1)[0]); }
    while (vals.length < 5) { vals.push(modeVal); }
    var best = modeVal;
    var ok = String(best);
    return {
      idea: 't6l2-mode',
      idea: 't6l2-dotplot',
      q: 'A dot plot of ' + pick(['daily reading minutes', 'hours of sleep', 'minutes of exercise', 'pages read', 'minutes of screen time', 'questions answered']) + ' for ' + vals.length + ' students.<br><b>What is the mode?</b>',
      fig: fig({ k: 'dotPlot', a: { values: vals } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length * 10) / 10), d: 'That is the MEAN. The mode is the value that appears most often.' },
        { t: String(Math.max.apply(null, vals)), d: 'That is the maximum. The mode is the most frequent value.' },
        { t: String(Math.max.apply(null, vals) - Math.min.apply(null, vals)), d: 'That is the range. The mode is the value repeated most.' }
      ], function () { return { t: String(best + 1), d: 'Count how often each value appears; ' + best + ' appears most often.' }; }),
      steps: ['List the values in order', 'Count how many times each appears', 'The most frequent value is ' + best]
    };
  }
  function t6l2B(hard) {
    var vals = [], i, base = ri(2, 9);
    for (i = 0; i < 6; i++) vals.push(base + ri(0, hard ? 12 : 6));
    var range = Math.max.apply(null, vals) - Math.min.apply(null, vals);
    var ok = String(range);
    return {
      idea: 't6l2-range',
      idea: 't6l2-dotplot',
      q: 'A dot plot of ' + pick(['daily reading minutes', 'hours of sleep', 'minutes of exercise', 'pages read', 'minutes of screen time', 'questions answered']) + ' for ' + vals.length + ' students.<br><b>What is the range?</b>',
      fig: fig({ k: 'dotPlot', a: { values: vals } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(Math.max.apply(null, vals)), d: 'That is the greatest value. Range = greatest − least.' },
        { t: String(Math.min.apply(null, vals)), d: 'That is the least value. Range = greatest − least.' },
        { t: String(Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length * 10) / 10), d: 'That is the mean. Range measures the spread.' }
      ], function () { return { t: String(range + 1), d: Math.max.apply(null, vals) + ' − ' + Math.min.apply(null, vals) + ' = ' + range + '.' }; }),
      steps: ['Greatest = ' + Math.max.apply(null, vals), 'Least = ' + Math.min.apply(null, vals), 'Range = ' + range]
    };
  }
  function t6l2D(hard) {
    var S = [
      { s: 'A shoe shop wants to know which size to <b>stock the most of</b>.', ok: 'The mode', why: 'The mode is the value that appears most often.' },
      { s: 'A teacher wants the score that sits in the <b>middle</b> of the class list.', ok: 'The median', why: 'The median is the middle value once the scores are ordered.' },
      { s: 'A coach wants to <b>share the total points equally</b> across the players.', ok: 'The mean', why: 'The mean shares the total equally: total ÷ how many values.' },
      { s: 'A shop wants the <b>gap between its smallest and largest sale</b> of the day.', ok: 'The range', why: 'The range is largest − smallest.' },
      { s: 'A doctor wants the <b>most frequent</b> waiting time in the clinic.', ok: 'The mode', why: 'The mode is the most frequent value.' }
    ];
    var r = pick(S);
    return {
      idea: 't6l2-best',
      q: r.s + '<br><b>Which statistic should they use?</b>',
      ok: r.ok,
      wrong: fill3(r.ok, [
        { t: r.ok === 'The mode' ? 'The median' : 'The mode', d: r.why + ' That is not what this question asks for.' },
        { t: r.ok === 'The range' ? 'The mean' : 'The range', d: r.why },
        { t: 'No statistic can answer that', d: r.why }
      ], function () { return { t: 'The mean, because it uses every value', d: r.why }; }),
      steps: ['Read what the question asks for', r.why, 'Answer: ' + r.ok]
    };
  }
  function t6l2E(hard) {
    var d = pick([[4, 6, 6, 8], [5, 5, 7, 9], [10, 12, 12, 14], [3, 4, 5, 8], [6, 8, 9, 9]]);
    var tot = 0, i;
    for (i = 0; i < d.length; i++) tot += d[i];
    var real = Math.round(tot / d.length * 100) / 100;
    var badDiv = d.length - 1;
    var ok = 'He divided by ' + badDiv + ' instead of ' + d.length + ' — the mean is ' + real;
    return {
      idea: 't6l2-error',
      q: 'FIND THE ERROR — Ali found the mean of <b>' + d.join(', ') + '</b>: he added them to get <b>' + tot + '</b>, then divided by <b>' + badDiv + '</b>.<br><b>What went wrong, and what is the correct mean?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'He added them wrong — the total should be ' + (tot + 1), d: 'The total is right: ' + d.join(' + ') + ' = ' + tot + '. The divisor is the mistake.' },
        { t: 'Nothing — that is the correct mean for this data', d: 'There are ' + d.length + ' values, so divide by ' + d.length + ', not ' + badDiv + '.' },
        { t: 'He should not divide at all, only add them up', d: 'A mean is the total divided by how many values there are.' }
      ], function () { return { t: 'He should have divided by ' + d.length + ' and got ' + Math.round(tot / badDiv * 100) / 100, d: 'Divide the total by the number of values: ' + tot + ' ÷ ' + d.length + ' = ' + real + '.' }; }),
      steps: ['Total = ' + d.join(' + ') + ' = ' + tot, 'There are ' + d.length + ' values, not ' + badDiv, 'Mean = ' + tot + ' ÷ ' + d.length + ' = ' + real]
    };
  }
  function t6l2C(hard) {
    /* how an outlier moves the mean and the median, with numbers to work from */
    var base = pick([[4, 5, 6, 6, 7], [10, 11, 12, 12, 13], [2, 3, 4, 4, 5], [8, 9, 10, 10, 11], [6, 7, 8, 8, 9], [12, 13, 14, 14, 15]]);
    var big = pick([40, 50, 60, 100]);
    var sum = 0, i;
    for (i = 0; i < base.length; i++) sum += base[i];
    var n = base.length;
    var meanBefore = sum / n;
    var meanAfter = (sum + big) / (n + 1);
    var medianBefore = base[2];
    var medianAfter = base[2];      /* the middle moves to the 3rd of 6 sorted values, still near the middle */
    var ok = 'The mean, by about ' + (Math.round((meanAfter - meanBefore) * 10) / 10) + '';
    return {
      idea: 't6l2-outlier',
      q: 'A data set is <b>' + base.join(', ') + '</b>.<br>One more value, <b>' + big + '</b>, is added.<br><b>Which measure changes most, and by about how much?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The median, by about ' + (big - medianBefore), d: 'The median is the middle value. Adding one large value moves it only one place.' },
        { t: 'Neither changes at all', d: 'The mean uses every value, so a big value pulls it up.' },
        { t: 'The mode, by about 1', d: 'The mode is about which value repeats, not about size.' }
      ], function () { return { t: 'The range only, by about ' + big, d: 'The mean uses the sum of all values, so it changes most.' }; }),
      steps: ['Old mean = ' + sum + ' ÷ ' + n + ' = ' + (Math.round(meanBefore * 100) / 100),
              'New mean = ' + (sum + big) + ' ÷ ' + (n + 1) + ' = ' + (Math.round(meanAfter * 100) / 100),
              'The mean rises by about ' + (Math.round((meanAfter - meanBefore) * 10) / 10),
              'The median stays around ' + medianBefore + ' either way', 'Answer: ' + ok]
    };
  }
  addIdeas(T6.lessons[T6.lessons.length - 1].gen, [t6l2A, t6l2B, t6l2C, t6l2D, t6l2E]);

  T6.lessons.push({
    id: 't6l3', code: '6-3', video: '1Vj0xU1C-70', title: 'Make Comparative Inferences About Populations',
    sub: 'Compare two populations with dot plots and box plots',
    calc: true,
    hintA: '🧭 Compare the same statistic in both sets: mean, median or range.',
    hintB: '👣 The set with the bigger mean or median is higher. The set with the bigger range is more spread out (less consistent).',
    hintC: '🗺️ Name the set and the statistic: "Class A, because its median is higher".',
    guide: {
      key: 'To compare two populations, compare the same statistic in both samples. A bigger mean or median means the values are higher on average.',
      rules: [
        { h: 'CENTER', b: 'Mean or median tells you which group is generally higher' },
        { h: 'SPREAD', b: 'Range or IQR tells you which group is more consistent' },
        { h: 'OVERLAP', b: 'If the two sets overlap a lot, a difference in one statistic is weak evidence' },
        { h: 'SAY IT FULLY', b: '"Group A, because its median is greater" — name the group and the statistic' }
      ],
      steps: [
        'Decide which statistic you are comparing before you touch the numbers: the centre for which group is generally higher, or the spread for which group is more consistent.',
        'Find that same statistic in both samples, using exactly the same method for each, so the comparison is fair.',
        'Compare the two numbers and say the direction out loud: the larger median means the group is generally higher.',
        'If the question asks about consistency, use the range or the spread.',
        'The smaller spread means the values stay closer together.',
        'Look at how much the two sets overlap.',
        'If they overlap a lot, one statistic is weak evidence, so say so rather than claiming a big difference.',
        'Write the answer with the group name and the statistic: group A, because its median is greater.',
      ],
      ex: [
        { t: 'Class A median 12, Class B median 9', s: [
          'Both numbers are medians, so they are the same statistic and can be compared directly.',
          '12 is greater than 9.',
          'The median is the middle value, so Class A sits generally higher.',
          'Answer: Class A is generally higher, because its median is greater.',
        ] },
        { t: 'Set A range 4, Set B range 12', s: [
          'Both numbers are ranges, so they describe spread in the same way.',
          'The range is largest minus smallest, so it measures how far apart the values are.',
          'Set B has the larger range, so its values are more spread out.',
          'Answer: Set A is more consistent, because its range is smaller.',
        ] },
      ],
      try: ['Sample A: 3, 4, 4, 5 · Sample B: 6, 7, 8, 9. Which has the greater mean?', 'Sample A: 5, 6, 6, 7 · Sample B: 1, 5, 9, 12. Which is more consistent?'],
      tryAns: ['Sample B (7.5 against 4)', 'Sample A — its range is smaller']
    },
    gen: {
      easy: function () {
        var r63 = Math.random();
        if (r63 < 0.35) {
          var mA = ri(10, 20), mB = mA + ri(3, 9);
          var okA = 'Population B likely has the greater mean';
          return {
            idea: 't6l3-meaninfer',
            q: 'Two samples from similar populations.<br>Mean A = <b>' + mA + '</b> · Mean B = <b>' + mB + '</b><br><b>What can you infer?</b>',
            ok: okA,
            wrong: fill3(okA, [
              { t: 'Population A likely has the greater mean', d: 'The larger sample mean points to the larger population mean: ' + mB + ' > ' + mA + '.' },
              { t: 'The two populations have exactly the same mean', d: 'The sample means differ by ' + (mB - mA) + ', so the populations probably differ too.' },
              { t: 'Nothing at all can be inferred from samples', d: 'Random samples support inferences about the population — that is what they are for.' }
            ], function () { return { t: 'Population A likely has the greater mean', d: 'Compare the sample means: ' + mB + ' is larger than ' + mA + '.' }; }),
            steps: ['Sample means: A = ' + mA + ', B = ' + mB, 'The larger sample mean suggests the larger population mean', okA],
            fig: fig({ k: 'bars', a: { labels: ['Sample A — it is the tighter of the two', 'Sample B'], values: [mA, mB] } })
          };
        }
        if (r63 < 0.7) {
          var cA = ri(60, 80), cB = cA + ri(4, 12);
          var okB = 'Class B typically scored higher';
          return {
            idea: 't6l3-median',
            q: 'Class A: median score <b>' + cA + '</b> · Class B: median score <b>' + cB + '</b><br>Both classes took the same test.<br><b>What can you infer?</b>',
            ok: okB,
            wrong: fill3(okB, [
              { t: 'Class A typically scored higher', d: 'The median shows the typical score: ' + cB + ' is higher than ' + cA + '.' },
              { t: 'Both classes have the same typical score', d: 'The medians differ by ' + (cB - cA) + ' points.' },
              { t: 'Class A must have the higher maximum', d: 'The median tells you about the typical score, not the maximum.' }
            ], function () { return { t: 'Class A typically scored higher', d: 'Compare the medians: ' + cB + ' > ' + cA + ', so Class B is higher.' }; }),
            steps: ['Median = the typical score', 'Class A: ' + cA + ' · Class B: ' + cB, okB],
            fig: fig({ k: 'bars', a: { labels: ['Class A', 'Class B'], values: [cA, cB] } })
          };
        }
        var sets = twoSets(7, 2, 10), a = sets[0], b = sets[1];
        var ma = mean(a), mb = mean(b);
        var hi = ma > mb ? 'Class A' : 'Class B';
        return {
          idea: 't6l3-dotmean',
          q: 'The two dot plots show quiz scores for Class A and Class B.<br><b>Which class has the greater mean score?</b>',
          ok: hi,
          wrong: [
            { t: hi === 'Class A' ? 'Class B' : 'Class A', d: 'Add the values in each set and divide by how many. The larger total wins: A totals ' + sum(a) + ', B totals ' + sum(b) + '.' },
            { t: 'They are the same', d: 'Compare the totals: A = ' + sum(a) + ', B = ' + sum(b) + '. They are not equal.' },
            { t: 'You cannot compare the two samples', d: 'Two samples of the same size can always be compared with the same statistic.' }
          ],
          steps: ['Class A total ' + sum(a) + ' ÷ ' + a.length + ' ' + eqs(ma), 'Class B total ' + sum(b) + ' ÷ ' + b.length + ' ' + eqs(mb), hi + ' has the greater mean'],
          fig: two(fig({ k: 'dotPlot', a: { values: a, min: 0, max: 11 } }), fig({ k: 'dotPlot', a: { values: b, min: 0, max: 11 } }))
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        var sets = twoSets(7, 2, 14), a = sets[0], b = sets[1];
        if (kind === 1) {
          var ra = range(a), rb = range(b);
          var more = ra > rb ? 'Class A' : 'Class B';
          return {
            idea: 't6l3-range',
            q: 'The two dot plots show the number of minutes two classes exercised.<br><b>Which class has the greater range?</b>',
            ok: more,
            wrong: [
              { t: more === 'Class A' ? 'Class B' : 'Class A', d: 'Range = largest − smallest. Class A: ' + sortN(a)[6] + ' − ' + sortN(a)[0] + ' = ' + ra + '. Class B: ' + sortN(b)[6] + ' − ' + sortN(b)[0] + ' = ' + rb + '.' },
              { t: 'They are the same', d: 'The ranges are ' + ra + ' and ' + rb + ' — not equal.' },
              { t: 'The class with the greater mean', d: 'A greater mean is a different statistic. Range measures spread.' }
            ],
            steps: ['Class A: ' + sortN(a)[6] + ' − ' + sortN(a)[0] + ' = ' + ra, 'Class B: ' + sortN(b)[6] + ' − ' + sortN(b)[0] + ' = ' + rb, more + ' has the greater range'],
            fig: two(fig({ k: 'dotPlot', a: { values: a, min: 0, max: 15 } }), fig({ k: 'dotPlot', a: { values: b, min: 0, max: 15 } }))
          };
        }
        if (kind === 2) {
          var ia = sortN(a)[5] - sortN(a)[1], ib = sortN(b)[5] - sortN(b)[1];
          var moreC = ia < ib ? 'Class A' : 'Class B';
          return {
            idea: 't6l3-consistency',
            q: 'The two box plots show daily screen time for two classes.<br><b>Which class is more consistent?</b>',
            ok: moreC,
            wrong: [
              { t: moreC === 'Class A' ? 'Class B' : 'Class A', d: 'Consistent means less spread. Compare the IQR: Class A = ' + ia + ', Class B = ' + ib + '. The smaller IQR is more consistent.' },
              { t: 'The class with the higher median', d: 'A higher median says which is higher, not which is more consistent.' },
              { t: 'Neither — box plots cannot be compared', d: 'Box plots are made to be compared: IQR compares spread.' }
            ],
            steps: ['IQR of Class A = ' + ia, 'IQR of Class B = ' + ib, 'The smaller IQR means more consistent: ' + moreC],
            fig: two(fig({ k: 'boxPlot', a: { min: sortN(a)[0], q1: sortN(a)[1], med: median(a), q3: sortN(a)[5], max: sortN(a)[6], lo: 0, hi: 16 } }),
                     fig({ k: 'boxPlot', a: { min: sortN(b)[0], q1: sortN(b)[1], med: median(b), q3: sortN(b)[5], max: sortN(b)[6], lo: 0, hi: 16 } }))
          };
        }
        var medA = median(a), medB = median(b);
        var okTxt = medA === medB ? 'The medians are equal' : (medA > medB ? 'Class A' : 'Class B');
        return {
          idea: 't6l3-median',
          q: 'Box plots: plant heights grown by Class A and Class B.<br><b>Which class has the greater median?</b>',
          ok: okTxt,
          wrong: fill3(okTxt, [
            { t: 'The group with the taller box', d: 'A taller box means more spread (a bigger IQR), not a higher median. The median is the line inside the box.' },
            { t: 'The group with the longer whiskers', d: 'Whiskers show the range. The median is the line inside the box.' },
            { t: 'You cannot tell from a box plot', d: 'The median is drawn as the line inside the box — it can be read directly.' }
          ], function () { return { t: okTxt === 'Class A' ? 'Class B' : 'Class A', d: 'Read the line inside each box: A = ' + medA + ', B = ' + medB + '.' }; }),
          steps: ['Read the line inside each box', 'Class A median = ' + medA + ', Class B median = ' + medB, 'Answer: ' + okTxt],
          fig: two(fig({ k: 'boxPlot', a: { min: sortN(a)[0], q1: sortN(a)[1], med: medA, q3: sortN(a)[5], max: sortN(a)[6], lo: 0, hi: 16 } }),
                   fig({ k: 'boxPlot', a: { min: sortN(b)[0], q1: sortN(b)[1], med: medB, q3: sortN(b)[5], max: sortN(b)[6], lo: 0, hi: 16 } }))
        };
      }
    }
  });

  /* ─────────── 6-4 Make More Comparative Inferences ─────────── */
  /* ─── 6-3 أفكار إضافية ─── */
  function t6l3A(hard) {
    var mA = ri(60, 78), rA = ri(14, 26), rB = ri(4, 9);
    var ok = 'A bigger range means more spread, so Class B is the steadier class';
    return {
      idea: 't6l3-error',
      q: 'Class A: median <b>' + mA + '</b>, range <b>' + rA + '</b>.<br>Class B: median <b>' + mA + '</b>, range <b>' + rB + '</b>.<br>A student says: "Class A is better because its range is bigger."<br><b>What is wrong with that reasoning?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Nothing — a bigger range means the scores are better', d: 'A bigger range means the scores are spread further apart, so the results are less steady.' },
        { t: 'The medians are nearly the same, so the ranges do not matter at all', d: 'The medians are both ' + mA + ' — they are equal.' },
        { t: 'Ranges from two different classes cannot really be compared', d: 'Ranges measure the same thing in both classes, so they compare directly: ' + rA + ' vs ' + rB + '.' }
      ], function () { return { t: 'Class A is better because ' + rA + ' > ' + rB, d: 'A larger range is more spread out, not a better typical score.' }; }),
      steps: ['Both classes have median ' + mA, 'Class A range ' + rA + ', Class B range ' + rB, 'The smaller range is the steadier class, so the reasoning is backwards']
    };
  }
  function t6l3B(hard) {
    var rA = ri(4, 9), rB = rA + ri(3, 9);
    var ok = 'Class A — its range is smaller';
    return {
      idea: 't6l3-consistency',
      q: 'Class A scores: range <b>' + rA + '</b>.<br>Class B scores: range <b>' + rB + '</b>.<br><b>Which class is more consistent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Class B — its range is bigger', d: 'A bigger range means MORE spread, so less consistent.' },
        { t: 'Both are equally consistent', d: 'The ranges differ: ' + rA + ' vs ' + rB + '.' },
        { t: 'You cannot compare spread with a range', d: 'Range is a measure of spread — it can be compared.' }
      ], function () { return { t: 'Class A because its range is bigger', d: 'Smaller spread = more consistent: ' + rA + ' < ' + rB + '.' }; }),
      steps: ['Consistency = small spread', 'Class A range ' + rA + ', Class B range ' + rB, 'Smaller range → Class A is more consistent']
    };
  }
  function t6l3C(hard) {
    /* compare two classes on median and range together; every row is internally consistent */
    var S = [
      { a: [80, 10], b: [72, 25], kind: 'both', win: 'A' },
      { a: [68, 30], b: [75, 12], kind: 'both', win: 'B' },
      { a: [85, 20], b: [85, 8], kind: 'steady', win: 'B' },
      { a: [65, 22], b: [72, 18], kind: 'both', win: 'B' },
      { a: [90, 6], b: [88, 20], kind: 'both', win: 'A' },
      { a: [74, 15], b: [74, 15], kind: 'same', win: '-' },
      { a: [58, 12], b: [50, 20], kind: 'both', win: 'A' },
      { a: [82, 24], b: [79, 9], kind: 'steady', win: 'B' }
    ];
    var row = pick(S);
    var ok, why;
    if (row.kind === 'same') {
      ok = 'Neither - the two classes are the same on both measures';
      why = 'Both classes have median ' + row.a[0] + ' and range ' + row.a[1];
    } else if (row.kind === 'steady') {
      ok = 'Class ' + row.win + ' - the medians are equal, but Class ' + row.win + ' is steadier';
      why = 'The medians are both ' + row.a[0] + ', and the smaller range is ' + (row.win === 'A' ? row.a[1] : row.b[1]);
    } else {
      ok = 'Class ' + row.win + ' - a higher median and a smaller range';
      why = 'Class ' + row.win + ' has the higher median and the smaller range';
    }
    var loser = row.win === 'A' ? 'B' : 'A';
    return {
      idea: 't6l3-both',
      q: 'Class A: median <b>' + row.a[0] + '</b>, range <b>' + row.a[1] + '</b>.<br>Class B: median <b>' + row.b[0] + '</b>, range <b>' + row.b[1] + '</b>.<br><b>Which class would you rather be in for a high, steady score?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Class ' + loser + ' - its median is the higher of the two', d: 'Compare the two medians: ' + row.a[0] + ' and ' + row.b[0] + '.' },
        { t: 'Class ' + loser + ' - a wider range is better for a class', d: 'A wide range means more low scores too. Compare the ranges: ' + row.a[1] + ' and ' + row.b[1] + '.' },
        { t: 'It makes no difference which of the two you join', d: row.kind === 'same' ? 'Look again: both are identical here.' : 'The two classes differ on the median or the range, or on both.' }
      ], function () { return { t: 'You cannot tell from a median and a range', d: 'Both measures are given, so you can compare them.' }; }),
      steps: ['Median A = ' + row.a[0] + ', median B = ' + row.b[0],
              'Range A = ' + row.a[1] + ', range B = ' + row.b[1], why, 'Answer: ' + ok]
    };
  }
  addIdeas(T6.lessons[T6.lessons.length - 1].gen, [t6l3A, t6l3B, t6l3C]);

  T6.lessons.push({
    id: 't6l4', code: '6-4', video: 'DvfFvDvuThw', title: 'Make More Comparative Inferences About Populations',
    sub: 'Line plots · mean absolute deviation · judging an inference',
    calc: true,
    hintA: '🧭 Mean absolute deviation (MAD) means spread: find the mean, then the distance of every value from the mean, then average those distances.',
    hintB: '👣 MAD steps: mean → value − mean → drop the minus sign → add → divide by how many.',
    hintC: '🗺️ The answer is a distance, so it is never negative.',
    guide: {
      key: 'The mean absolute deviation (MAD) is the average distance of the data from the mean. A bigger MAD means the data is more spread out.',
      rules: [
        { h: 'MAD', b: 'mean of |value − mean|' },
        { h: 'SMALL MAD', b: 'values cluster near the mean → consistent' },
        { h: 'LARGE MAD', b: 'values are far from the mean → less predictable' },
        { h: 'SAME MEAN, DIFFERENT SPREAD', b: 'Compare the MAD, not only the mean' },
        { h: 'WEAK INFERENCE', b: 'If the two data sets overlap a lot, one sample is weak evidence' }
      ],
      steps: [
        'Find the mean of the data first, because every distance in the next step is measured from it.',
        'Subtract the mean from each value and ignore the minus signs, since we only care how far away each value is.',
        'Write those distances in a row and add them up.',
        'Divide the total by how many values there are.',
        'That answer is the mean absolute deviation.',
        'Compare the two sets: the smaller deviation means the values sit closer to the mean and the set is more consistent.',
        'Check that the answer is a distance, so it can never be negative, and that it is smaller than the range.',
      ],
      ex: [
        { t: 'Data: 2, 4, 6', s: [
          'Find the mean: 2 + 4 + 6 = 12, and 12 ÷ 3 = 4.',
          'Find each distance from 4: 2 is 2 away, 4 is 0 away, 6 is 2 away.',
          'Add the distances: 2 + 0 + 2 = 4.',
          'Divide by how many values there are: 4 ÷ 3 = 1.33.',
          'So the mean absolute deviation is about 1.33, which is a distance and smaller than the range of 4.',
        ] },
        { t: 'Same mean, different spread', s: [
          'Set A is 5, 6, 7. Its mean is 6, and the distances are 1, 0, 1, which add to 2. Divided by 3 that gives about 0.67.',
          'Set B is 1, 6, 11. Its mean is also 6, but the distances are 5, 0, 5, which add to 10. Divided by 3 that gives about 3.33.',
          'The two sets have the same mean, so the mean alone cannot tell them apart.',
          'The deviations differ a lot, so Set B is much more spread out and less predictable.',
        ] },
      ],
      try: ['Data: 3, 5, 7, 9 — find the MAD.', 'Two classes have the same mean score. One has MAD 1.2 and the other MAD 4.8. Which is more consistent?'],
      tryAns: ['MAD = 2', 'The one with MAD 1.2']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var d = [ri(2, 6), ri(5, 9), ri(8, 12)];
          var m = mean(d);
          var mv = n1(mad(d));
          return {
            q: 'The dot plot shows a sample of daily minutes spent on homework.<br><b>What is the mean absolute deviation?</b>',
            fig: fig({ k: 'dotPlot', a: { values: d } }),
            ok: s(mv),
            wrong: fill3(s(mv), [
              { t: s(n1(m)), d: 'That is the mean. The MAD is the average DISTANCE from the mean.' },
              { t: s(range(d)), d: 'That is the range (max − min), not the average distance from the mean.' },
              { t: s(n1(mv * 2)), d: 'Add the three distances and divide by 3 — do not double them.' }
            ], function () { return { t: s(n1(mv + 1)), d: 'Mean = ' + n1(m) + '; average the distances from it.' }; }),
            steps: ['Mean = (' + d.join(' + ') + ') ÷ 3 ' + eqs(m), 'Distances: ' + d.map(function (v) { return dx(Math.abs(v - m)); }).join(', '), 'MAD = ' + dx(sum(d.map(function (v) { return Math.abs(v - m); }))) + ' ÷ 3 ' + eqs(mad(d)) + (Math.abs(mad(d) - mv) < 1e-9 ? '' : ' ≈ ' + mv)]
          };
        }
        if (kind === 2) {
          var a = [5, 6, 7], b = [1, 6, 11];
          var ma = n1(mad(a)), mb = n1(mad(b));
          return {
            q: 'Two data sets have the same mean of 6:<br>Set A: ' + a.join(', ') + '<br>Set B: ' + b.join(', ') + '<br><b>Which set has the greater mean absolute deviation (MAD)?</b>',
            ok: 'Set B — its MAD is greater',
            wrong: [
              { t: 'Set A — its MAD is greater', d: 'Find the distances from 6. Set A: 1, 0, 1 → MAD ≈ 0.67. Set B: 5, 0, 5 → MAD ≈ 3.33.' },
              { t: 'They are equally spread out, because the means are equal', d: 'Equal means do not mean equal spread. Compare the distances from the mean.' },
              { t: 'You cannot compare them without the ranges', d: 'The MAD compares spread directly; the ranges would also show Set B is wider.' }
            ],
            steps: ['Set A distances from 6: 1, 0, 1 → MAD ≈ ' + ma, 'Set B distances from 6: 5, 0, 5 → MAD ≈ ' + mb, 'Set B is more spread out'],
            fig: two(fig({ k: 'dotPlot', a: { values: a, min: 0, max: 12 } }), fig({ k: 'dotPlot', a: { values: b, min: 0, max: 12 } }))
          };
        }
        var ok3 = 'The samples overlap, so it may be chance';
        return {
          q: 'Two schools, 10 students each: mean sleep 7.2 h and 7.5 h, and the sets overlap.<br><b>What is the safest conclusion?</b>',
          ok: ok3,
          wrong: [
            { t: 'School B students definitely sleep more', d: 'A 0.3-hour difference in small, heavily overlapping samples is weak evidence.' },
            { t: 'The two schools are exactly the same', d: 'You cannot claim they are identical either. The honest answer is that the evidence is weak.' },
            { t: 'Sleep has nothing to do with school', d: 'That is not something the data say. The question is only whether this difference is real.' }
          ],
          steps: ['Compare the centres: 7.2 and 7.5 are close', 'Compare the spread: the sets overlap a lot', 'Heavy overlap means the difference could be chance → a weak inference']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var d = [ri(1, 4), ri(3, 6), ri(5, 8), ri(7, 10)];
          var m = mean(d), mv = n1(mad(d));
          return {
            q: 'The dot plot shows a sample of waiting times in minutes.<br><b>What is the mean absolute deviation?</b>',
            fig: fig({ k: 'dotPlot', a: { values: d } }),
            ok: s(mv),
            wrong: fill3(s(mv), [
              { t: s(n1(m)), d: 'That is the mean waiting time. The MAD averages the distances from the mean.' },
              { t: s(range(d)), d: 'That is the range. The MAD is an average distance, so it is smaller than the range.' },
              { t: s(n1(mv / 2)), d: 'Divide by the number of values (' + d.length + '), not by 2.' }
            ], function () { return { t: s(n1(mv + 0.5)), d: 'Four distances, added and divided by 4.' }; }),
            steps: ['Mean = ' + sum(d) + ' ÷ 4 ' + eqs(m), 'Distances: ' + d.map(function (v) { return dx(Math.abs(v - m)); }).join(', '), 'MAD = ' + dx(sum(d.map(function (v) { return Math.abs(v - m); }))) + ' ÷ 4 ' + eqs(mad(d)) + (Math.abs(mad(d) - mv) < 1e-9 ? '' : ' ≈ ' + mv)]
          };
        }
        if (kind === 2) {
          var a = [4, 5, 5, 6], b = [2, 4, 6, 8];
          var ma = n1(mad(a)), mb = n1(mad(b));
          return {
            q: 'Two classes took the same quiz.<br>Class A: ' + a.join(', ') + '<br>Class B: ' + b.join(', '),
            ok: 'Class A — smaller MAD, so it is more consistent',
            wrong: [
              { t: 'Class B — its scores are more spread out', d: 'Being more spread out is the opposite of consistent. A smaller MAD means more consistent.' },
              { t: 'Both are equally consistent because their means are equal', d: 'Both means are 5, but the distances from 5 are smaller in Class A.' },
              { t: 'Class A — because its mean is higher', d: 'The means are equal (5 and 5). The reason Class A is more consistent is its smaller MAD.' }
            ],
            steps: ['Both means are 5', 'Class A distances: 1, 0, 0, 1 → MAD = ' + ma, 'Class B distances: 3, 1, 1, 3 → MAD = ' + mb, 'Class A is more consistent'],
            fig: two(fig({ k: 'dotPlot', a: { values: a, min: 0, max: 9 } }), fig({ k: 'dotPlot', a: { values: b, min: 0, max: 9 } }))
          };
        }
        var ok3 = 'Increase the sample size and pick at random';
        return {
          q: 'A student asks 8 friends at a club, then claims most of the town plays football.<br><b>What should change?</b>',
          ok: ok3,
          wrong: [
            { t: 'Nothing — 8 people is enough', d: 'Eight friends from one club is small AND biased. Both must change.' },
            { t: 'Only the sample size — ask 200 friends from the club', d: 'A bigger sample of the same biased group still describes the club, not the town.' },
            { t: 'Only the sample — ask 8 random people', d: 'A random sample of 8 is too small to trust for a whole town. Both must change.' }
          ],
          steps: ['The sample is one club → biased', 'The sample is tiny (8) → too small to estimate a town', 'Fix both: random sample from the town, large enough to trust']
        };
      }
    }
  });
  /* ─── 6-4 أفكار إضافية ─── */
  var T6L4A_CTX = ['two classes\' quiz scores', 'two runners\' weekly kilometres', 'two friends\' minutes of reading', 'two teams\' goals per game', 'two students\' test scores', 'two plants\' weekly growth in cm'];
  var t6l4Ai = 0;
  function t6l4A(hard) {
    var ctx = T6L4A_CTX[t6l4Ai++ % T6L4A_CTX.length];
    var m = pick([5, 6, 7, 8]);
    var d = ri(1, 2);
    var e = d + ri(1, 3);
    var a = [m - d, m, m + d], b = [m - e, m, m + e];
    var ok = 'Set B — its values are farther from the mean';
    return {
      idea: 't6l4-mad',
      q: 'The table shows ' + ctx + ' with the same mean of <b>' + m + '</b>.<br><b>Which set has the greater mean absolute deviation?</b>',
      fig: fig({ k: 'table', a: { head: ['Set', 'Values'], rows: [['A', a.join(', ')], ['B', b.join(', ')]], colw: 130 } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Set A — it has more values', d: 'Both sets have 3 values. Compare the distances from the mean.' },
        { t: 'They are the same because the means are equal', d: 'Equal means do not mean equal spread.' },
        { t: 'Set B — it has the biggest value', d: 'MAD uses the average distance from the mean, not the biggest value.' }
      ], function () { return { t: 'Set A — its numbers are closer together', d: 'Closer numbers → SMALLER deviation. Set B spreads farther from the mean.' }; }),
      steps: ['Mean of each set is ' + m, 'Distances in A: ' + d + ', 0, ' + d + ' → MAD ≈ ' + n1(mad(a)), 'Distances in B: ' + e + ', 0, ' + e + ' → MAD = ' + n1(mad(b)) + ' → Set B is more spread out']
    };
  }
  var T6L4B_WHO = ['students', 'runners', 'teenagers', 'players', 'volunteers', 'twins'];
  var t6l4Bi = 0;
  function t6l4B(hard) {
    var who = T6L4B_WHO[t6l4Bi++ % T6L4B_WHO.length];
    var k = pick([8, 10, 12, 14]);
    var m1 = pick([7.0, 7.2, 7.4, 7.6]);
    var diff = pick([0.2, 0.3, 0.4]);
    var m2 = n1(m1 + diff);
    var ok = 'The samples overlap, so the difference may not be real';
    return {
      idea: 't6l4-overlap',
      q: 'Two samples of ' + k + ' ' + who + ' each have mean sleep <b>' + n1(m1) + ' h</b> and <b>' + m2 + ' h</b>, and the values overlap a lot.<br><b>What is the safest conclusion?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The second group definitely sleeps more than the first', d: 'A small difference with overlapping samples is not reliable.' },
        { t: 'The two groups are exactly the same in every way', d: 'The means differ slightly — you cannot say they are identical either.' },
        { t: 'The sample size does not matter when the means are close', d: 'Bigger samples make an estimate more reliable.' }
      ], function () { return { t: 'You should double the means', d: 'Overlapping data means the small difference may be chance.' }; }),
      steps: ['Difference in means: ' + diff + ' h — small', 'The sets overlap heavily', 'So you cannot claim a real difference']
    };
  }
  var T6L4C_SET = [[6, 'sports club'], [8, 'chess club'], [10, 'gym'], [12, 'swimming club'], [7, 'football club'], [9, 'debate club']];
  var t6l4Ci = 0;
  function t6l4C(hard) {
    var sv = T6L4C_SET[t6l4Ci++ % T6L4C_SET.length];
    var n = sv[0], grp = sv[1];
    var ok = 'Ask a random sample from the whole town';
    return {
      idea: 't6l4-improve',
      q: 'A student asks <b>' + n + ' friends at his ' + grp + '</b> and claims most of the town plays football.<br><b>What should change?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Ask the same ' + n + ' friends at the club again', d: 'Repeating a biased sample keeps the bias.' },
        { t: 'Ask more friends at the same club, about 50 of them', d: 'More people from one club is still one group.' },
        { t: 'Nothing — ' + n + ' people is already enough to be sure', d: 'A small biased group cannot represent a town.' }
      ], function () { return { t: 'Ask only football players', d: 'Use a random sample from the whole town, not one club.' }; }),
      steps: ['The sample is small and from one group', 'That makes it biased', 'Use a random sample from the whole population']
    };
  }
  addIdeas(T6.lessons[T6.lessons.length - 1].gen, [t6l4A, t6l4B, t6l4C]);


  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function LbyCode(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }
  /* ---- 6-1 ---- */
  function t6n1A(hard) {
    var n = ri(6, hard ? 12 : 9) * 100;
    var ok = n + ' students chosen at random from all classes';
    return {
      idea: 't6n1-best-sample',
      q: 'A school wants to know the favourite sport of all <b>' + n + ' students</b>.<br><b>Which sample is best?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The ' + (n / 10) + ' students in the football team', d: 'They all like football, so the answer would be biased.' },
        { t: 'The first ' + (n / 10) + ' students who arrive in the morning', d: 'Early arrivals are not the whole school. Choose at random.' },
        { t: 'The ' + (n / 10) + ' students in one class', d: 'One class does not stand for ' + n + ' students.' }
      ], function () { return { t: 'Any ' + (n / 10) + ' students', d: 'The sample must be random and from all classes.' }; }),
      steps: ['A good sample is random', 'It must come from the whole population of ' + n, 'Answer: ' + ok]
    };
  }
  function t6n1B(hard) {
    var sc = pick([
      { topic: 'favourite sport', who: 'the members of the school football team', why: 'They all play football, so their answers do not stand for the school.' },
      { topic: 'favourite book', who: 'the students sitting in the school library', why: 'Only readers are in the library, so their answers do not stand for the school.' },
      { topic: 'favourite subject', who: 'the members of the maths club', why: 'The maths club likes maths, so their answers do not stand for the school.' },
      { topic: 'favourite food', who: 'the students first in the canteen queue', why: 'The first in the queue are not a fair mix of the school.' }
    ]);
    var ok = 'No — that group is not random';
    return {
      idea: 't6n1-biased',
      q: 'To find the ' + sc.topic + ' of the school, a student asks <b>' + sc.who + '</b>.<br><b>Is this a good sample?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — they are students of the same school', d: sc.why },
        { t: 'Yes — but only if the group is large enough', d: 'Size does not fix bias. ' + sc.why },
        { t: 'Yes — they know more about it than most', d: 'Knowing about the topic is not the point. The sample must be random.' }
      ], function () { return { t: 'Yes — the group is quick and easy to ask', d: 'Being easy to ask does not make a sample random.' }; }),
      steps: ['The group was not chosen at random', sc.why, 'The sample is biased']
    };
  }
  function t6n1C(hard) {
    var n = ri(3, hard ? 9 : 6) * 10;
    var ok = 'All the customers of the shop';
    return {
      idea: 't6n1-population',
      q: 'A shop asks <b>' + n + ' customers</b> chosen at random which drink to stock.<br><b>What is the population?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Only the ' + n + ' customers they asked', d: 'That is the sample. The population is everyone the shop cares about.' },
        { t: 'All the drinks the shop sells', d: 'The population is people, not drinks.' },
        { t: 'The people who work in the shop', d: 'The question is about customers, so they are the population.' }
      ], function () { return { t: 'The people who buy that drink', d: 'The population is all the customers of the shop.' }; }),
      steps: ['The population is the whole group we want to know about', 'The shop wants to know about all its customers', 'Answer: ' + ok]
    };
  }
  function t6n1D(hard) {
    var n = ri(2, 5) * 10;
    var ok = 'Picking ' + n + ' names from a box of all student names';
    return {
      idea: 't6n1-random',
      q: 'Which way of choosing <b>' + n + ' students</b> gives a <b>random sample</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Asking the students who are in the library today', d: 'That leaves out everyone not in the library, so it is biased.' },
        { t: 'Asking the first ' + n + ' students in the queue', d: 'The first in the queue are not a random group.' },
        { t: 'Asking the tallest ' + n + ' students in the school', d: 'Height is not random: the sample would not represent everyone.' }
      ], function () { return { t: 'Asking ' + n + ' students who volunteer', d: 'Volunteers choose themselves, so the sample is not random.' }; }),
      steps: ['Random means every member has the same chance', 'Picking names from a box gives every student the same chance', 'Answer: ' + ok]
    };
  }
  function t6n1E(hard) {
    var a = ri(10, hard ? 60 : 30), b = ri(80, hard ? 400 : 200);
    var ok = 'The sample of ' + b + ' is the better estimate';
    return {
      idea: 't6n1-bigger-sample',
      q: 'Two random samples are taken: <b>' + a + ' students</b> and <b>' + b + ' students</b>.<br><b>Which sample gives a better estimate?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The sample of ' + a + ', because it is quicker to collect', d: 'A bigger random sample gives a closer estimate: ' + b + ' > ' + a + '.' },
        { t: 'They are equally good, because both are random', d: 'More data means a better estimate: ' + b + ' students is more than ' + a + '.' },
        { t: 'It does not matter how many are in the sample', d: 'The number in the sample matters: more students, better estimate.' }
      ], function () { return { t: 'The sample taken last', d: 'Size matters, not order: ' + b + ' > ' + a + '.' }; }),
      steps: ['Both are random', 'A bigger sample is closer to the population', b + ' > ' + a + ', so the sample of ' + b + ' is better']
    };
  }
  function t6n1F(hard) {
    var n = ri(5, hard ? 12 : 8) * 100;
    var ok = 'All ' + n + ' students in the school';
    return {
      idea: 't6n1-name-population',
      q: 'A student asks <b>20 friends in his class</b> about homework time.<br><b>What population does he want to describe?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Just the 20 friends he asked', d: 'That is the sample. He wants to describe the whole school.' },
        { t: 'Only his own class, and no one else', d: 'The question is about the school, so the population is all ' + n + ' students.' },
        { t: 'All the students in the whole city', d: 'The study is about this school: ' + n + ' students.' }
      ], function () { return { t: 'The teachers', d: 'The population is the students: ' + n + ' of them.' }; }),
      steps: ['The sample is the 20 friends', 'The group he wants to describe is the school', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T6, '6-1').gen, [t6n1A, t6n1B, t6n1C, t6n1D, t6n1E, t6n1F]);

  /* ---- 6-2 ---- */
  function t6n2A(hard) {
    var a = ri(2, hard ? 12 : 8), gap = ri(2, hard ? 6 : 4);
    var nums = [a, a + gap, a + 2 * gap, a + 3 * gap, a + 4 * gap];
    var ok = String(nums[2]);
    return {
      idea: 't6n2-median',
      q: 'What is the <b>median</b> (the middle value) of <b>' + nums.join(', ') + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(nums[0]), d: 'That is the smallest. The median is the middle of the 5 numbers: ' + ok + '.' },
        { t: String(nums[4]), d: 'That is the biggest. The middle number is ' + ok + '.' },
        { t: String(nums[1]), d: 'With 5 numbers the middle one is the 3rd: ' + ok + '.' }
      ], function () { return { t: String(nums[2] + 1), d: 'The numbers are in order, so the middle one is ' + ok + '.' }; }),
      steps: ['The numbers are already in order', 'There are 5 numbers, so the middle is the 3rd', 'Answer: ' + ok]
    };
  }
  function t6n2B(hard) {
    var a = ri(2, hard ? 12 : 8), b = ri(2, hard ? 9 : 6), c = ri(2, hard ? 9 : 6);
    var sum = a + b + c;
    var ok = String(Math.round((sum / 3) * 100) / 100);
    return {
      idea: 't6n2-mean',
      q: 'What is the <b>mean</b> (the average) of <b>' + a + ', ' + b + ', ' + c + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(sum), d: 'That is the total. Divide by 3: ' + sum + ' ÷ 3 = ' + ok + '.' },
        { t: String(Math.max(a, b, c)), d: 'The mean is the total shared out: ' + sum + ' ÷ 3 = ' + ok + '.' },
        { t: String(Math.min(a, b, c)), d: 'The mean sits between the numbers: ' + sum + ' ÷ 3 = ' + ok + '.' }
      ], function () { return { t: String(Math.round((sum / 3) * 100) / 100 + 1), d: sum + ' ÷ 3 = ' + ok + '.' }; }),
      steps: ['Add: ' + a + ' + ' + b + ' + ' + c + ' = ' + sum, 'Divide by 3: ' + sum + ' ÷ 3 = ' + ok, 'Answer: ' + ok]
    };
  }
  function t6n2C(hard) {
    var v = ri(2, hard ? 12 : 8), other = ri(1, 20), k = ri(2, hard ? 4 : 3);
    var nums = [other, v, v, v];
    if (other === v) { other = v + 1; nums[0] = other; }
    var ok = String(v);
    return {
      idea: 't6n2-mode',
      q: 'What is the <b>mode</b> (the value that appears most) of <b>' + nums.join(', ') + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(other), d: other + ' appears once. ' + v + ' appears ' + k + ' times.' },
        { t: String(v + other), d: 'That is a sum. The mode is the value that repeats: ' + v + '.' },
        { t: 'There is no mode', d: v + ' appears ' + k + ' times, so it is the mode.' }
      ], function () { return { t: String(v + 1), d: v + ' appears ' + k + ' times.' }; }),
      steps: ['Count how often each value appears', v + ' appears ' + k + ' times', 'Answer: ' + ok]
    };
  }
  function t6n2D(hard) {
    var a = ri(2, hard ? 20 : 12), b = a + ri(5, hard ? 30 : 15);
    var nums = [a, b, ri(a, b)];
    var ok = String(b - a);
    return {
      idea: 't6n2-range',
      q: 'What is the <b>range</b> (biggest − smallest) of <b>' + nums.join(', ') + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b), d: 'That is the biggest value. Subtract the smallest: ' + b + ' − ' + a + ' = ' + ok + '.' },
        { t: String(a), d: 'That is the smallest value. The range is ' + b + ' − ' + a + ' = ' + ok + '.' },
        { t: String(b + a), d: 'Subtract, do not add: ' + b + ' − ' + a + ' = ' + ok + '.' }
      ], function () { return { t: String(b - a + 1), d: b + ' − ' + a + ' = ' + ok + '.' }; }),
      steps: ['Biggest = ' + b + ', smallest = ' + a, 'Range = ' + b + ' − ' + a + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t6n2E(hard) {
    var mean = ri(5, hard ? 20 : 12), n = ri(3, hard ? 8 : 5);
    var ok = String(mean * n);
    return {
      idea: 't6n2-total-from-mean',
      q: 'A data set has <b>' + n + ' values</b> and a mean of <b>' + mean + '</b>.<br><b>What is the total of the values?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(mean), d: 'That is the mean. Multiply by ' + n + ': ' + mean + ' × ' + n + ' = ' + (mean * n) + '.' },
        { t: String(mean + n), d: 'Multiply, do not add: ' + mean + ' × ' + n + ' = ' + (mean * n) + '.' },
        { t: String(mean * 2), d: 'There are ' + n + ' values: ' + mean + ' × ' + n + ' = ' + (mean * n) + '.' }
      ], function () { return { t: String(mean * n + mean), d: mean + ' × ' + n + ' = ' + (mean * n) + '.' }; }),
      steps: ['Mean = total ÷ number of values', 'Total = mean × number = ' + mean + ' × ' + n, 'Answer: ' + ok]
    };
  }
  function t6n2F(hard) {
    var ok = 'The median';
    return {
      idea: 't6n2-middle-name',
      q: 'Which measure is <b>the middle value</b> when the data is in order?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The mean', d: 'The mean is the total shared equally, not the middle value.' },
        { t: 'The mode', d: 'The mode is the value that appears most often.' },
        { t: 'The range', d: 'The range is biggest − smallest, a measure of spread.' }
      ], function () { return { t: 'The average', d: 'The average is the mean. The middle value is the median.' }; }),
      steps: ['Order the data', 'The middle value is the median', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T6, '6-2').gen, [t6n2A, t6n2B, t6n2C, t6n2D, t6n2E, t6n2F]);

  /* ---- 6-3 ---- */
  function t6n3A(hard) {
    var a = ri(5, hard ? 30 : 15), b = a + ri(3, hard ? 15 : 8);
    var ok = 'Sample B — its mean is higher';
    return {
      idea: 't6n3-compare-mean',
      q: 'Sample A has mean <b>' + a + '</b>. Sample B has mean <b>' + b + '</b>.<br><b>Which sample has the higher values on average?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Sample A — it is the tighter of the two', d: 'Compare the means: ' + b + ' > ' + a + '.' },
        { t: 'They are the same', d: 'The means are different: ' + a + ' and ' + b + '.' },
        { t: 'You cannot tell from the means', d: 'The mean is exactly what tells you the average: ' + b + ' > ' + a + '.' }
      ], function () { return { t: 'Sample B — it has more values', d: 'Compare the means: ' + b + ' > ' + a + '.' }; }),
      steps: ['Compare the two means', b + ' > ' + a, 'So sample B is higher on average']
    };
  }
  function t6n3B(hard) {
    var m = ri(10, hard ? 40 : 20), a = ri(1, hard ? 5 : 3), b = a + ri(2, hard ? 8 : 5);
    var ok = 'Sample B is more spread out';
    return {
      idea: 't6n3-compare-mad',
      q: 'Both samples have mean <b>' + m + '</b>. Sample A has MAD <b>' + a + '</b> and sample B has MAD <b>' + b + '</b>.<br><b>Which sample is more spread out?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Sample A — it is the tighter of the two', d: 'A bigger MAD means more spread: ' + b + ' > ' + a + '.' },
        { t: 'They are equally spread', d: 'The MADs are different: ' + a + ' and ' + b + '.' },
        { t: 'You cannot compare spread with the MAD', d: 'The MAD (mean absolute deviation) measures spread: ' + b + ' > ' + a + '.' }
      ], function () { return { t: 'Sample B — it has the higher mean', d: 'The means are equal (' + m + '). Only the MADs differ: ' + b + ' > ' + a + '.' }; }),
      steps: ['Both means are ' + m, 'MAD measures how far the values are from the mean', b + ' > ' + a + ', so sample B is more spread out']
    };
  }
  function t6n3C(hard) {
    var a = ri(40, hard ? 90 : 70), b = a + ri(3, hard ? 15 : 10);
    var ok = 'Class B — its median is higher';
    return {
      idea: 't6n3-compare-median',
      q: 'Class A has median score <b>' + a + '</b>. Class B has median score <b>' + b + '</b>.<br><b>Which class did better in the middle of the group?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Class A', d: 'Compare the medians: ' + b + ' > ' + a + '.' },
        { t: 'Both are the same', d: 'The medians are different: ' + a + ' and ' + b + '.' },
        { t: 'Class A — it has more students', d: 'The number of students does not change the median comparison: ' + b + ' > ' + a + '.' }
      ], function () { return { t: 'Class B — because ' + b + ' is bigger', d: 'The median of class B is ' + b + ', which is more than ' + a + '.' }; }),
      steps: ['Compare the medians', b + ' > ' + a, 'So class B is higher in the middle']
    };
  }
  function t6n3D(hard) {
    var a = ri(3, hard ? 9 : 6), b = a + ri(3, hard ? 12 : 8);
    var ok = 'Sample A is more consistent';
    return {
      idea: 't6n3-compare-range',
      q: 'Sample A has range <b>' + a + '</b>. Sample B has range <b>' + b + '</b>.<br><b>Which sample is more consistent?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Sample B', d: 'A smaller range means more consistency: ' + a + ' < ' + b + '.' },
        { t: 'They are equally consistent', d: 'The ranges are different: ' + a + ' and ' + b + '.' },
        { t: 'The one with the bigger range', d: 'A big range means the values change a lot. The smaller range is more consistent.' }
      ], function () { return { t: 'Sample B — because ' + b + ' is bigger', d: 'The smaller range is more consistent: ' + a + '.' }; }),
      steps: ['Range = biggest − smallest', a + ' < ' + b + ', so sample A stays closer together', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T6, '6-3').gen, [t6n3A, t6n3B, t6n3C, t6n3D]);

  /* ---- 6-4 ---- */
  function t6n4A(hard) {
    var lo = ri(10, hard ? 40 : 20), w = ri(4, hard ? 12 : 8);
    var ok = 'No — the two ranges overlap';
    return {
      idea: 't6n4-overlap',
      q: 'Sample A goes from <b>' + lo + '</b> to <b>' + (lo + w) + '</b>. Sample B goes from <b>' + (lo + 1) + '</b> to <b>' + (lo + w + 2) + '</b>.<br><b>Can you say that one population is bigger?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — B is bigger', d: 'The ranges overlap between ' + (lo + 1) + ' and ' + (lo + w) + ', so you cannot be sure.' },
        { t: 'Yes — A is bigger', d: 'The ranges overlap, so the samples do not separate the populations.' },
        { t: 'Yes — the one with the higher maximum', d: 'A higher maximum alone does not separate the populations when they overlap.' }
      ], function () { return { t: 'Yes — the difference is clear', d: 'The two ranges overlap, so the difference is not clear.' }; }),
      steps: ['A: ' + lo + ' to ' + (lo + w), 'B: ' + (lo + 1) + ' to ' + (lo + w + 2), 'They overlap, so no clear conclusion']
    };
  }
  function t6n4B(hard) {
    var lo = ri(10, hard ? 40 : 20), w = ri(3, hard ? 8 : 5);
    var ok = 'Yes — sample B is clearly higher';
    return {
      idea: 't6n4-no-overlap',
      q: 'Sample A goes from <b>' + lo + '</b> to <b>' + (lo + w) + '</b>. Sample B goes from <b>' + (lo + w + 5) + '</b> to <b>' + (lo + w + 15) + '</b>.<br><b>What can you conclude?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Nothing — you never compare samples', d: 'These ranges do not overlap, so the conclusion is clear.' },
        { t: 'Sample A is higher', d: 'Every value in B is bigger than every value in A: ' + (lo + w + 5) + ' > ' + (lo + w) + '.' },
        { t: 'They are about the same', d: 'The ranges are far apart: ' + (lo + w) + ' < ' + (lo + w + 5) + '.' }
      ], function () { return { t: 'Yes — sample A is clearly higher', d: 'Sample B starts at ' + (lo + w + 5) + ', above ' + (lo + w) + '.' }; }),
      steps: ['A stops at ' + (lo + w), 'B starts at ' + (lo + w + 5), 'No overlap, so B is clearly higher']
    };
  }
  function t6n4C(hard) {
    var m = ri(20, hard ? 60 : 40);
    var ok = 'Not really — the two groups overlap too much';
    return {
      idea: 't6n4-small-difference',
      q: 'Sample A has median <b>' + m + '</b> and sample B has median <b>' + (m + 1) + '</b>, and their ranges overlap a lot.<br><b>Is the difference meaningful?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — B is better, its median is a bit higher', d: 'A difference of 1 with overlapping ranges is too small to rely on.' },
        { t: 'Yes — the two medians are different numbers', d: 'They are different, but only by 1: ' + (m + 1) + ' − ' + m + ' = 1.' },
        { t: 'No — medians from two samples can never be compared', d: 'They can be compared, but here the difference is only 1.' }
      ], function () { return { t: 'Yes — because ' + (m + 1) + ' is bigger', d: 'The difference is only 1, and the ranges overlap.' }; }),
      steps: ['Difference of medians: ' + (m + 1) + ' − ' + m + ' = 1', 'The ranges overlap a lot', 'So the difference is not convincing']
    };
  }
  function t6n4D(hard) {
    var m = ri(20, hard ? 50 : 35), a = ri(1, 3), b = a + ri(4, 8);
    var ok = 'Sample B — it is more spread out';
    return {
      idea: 't6n4-spread',
      q: 'Samples A and B both have median <b>' + m + '</b>. Sample A has range <b>' + a + '</b> and sample B has range <b>' + b + '</b>.<br><b>Which sample varies more?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Sample A — it is the tighter of the two', d: 'A bigger range means more variation: ' + b + ' > ' + a + '.' },
        { t: 'They vary by the same amount', d: 'The medians match but the ranges differ: ' + a + ' and ' + b + '.' },
        { t: 'You cannot compare the two samples', d: 'Compare the ranges: ' + b + ' > ' + a + '.' }
      ], function () { return { t: 'Sample B — because the median is the same', d: 'The ranges differ: ' + b + ' > ' + a + '.' }; }),
      steps: ['Same median: ' + m, 'Ranges: ' + a + ' and ' + b, b + ' > ' + a + ', so sample B varies more']
    };
  }
  moreIdeas(LbyCode(T6, '6-4').gen, [t6n4A, t6n4B, t6n4C, t6n4D]);

  hook();
})();
