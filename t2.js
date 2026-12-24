/* shared wording helpers for units: singular when the amount is 1 or a fraction below 1 */
function g7cup(n, d) { return (n / d) <= 1 ? ' cup of ' : ' cups of '; }
function g7mi(v) { return Number(v) <= 1 ? ' mile per hour' : ' miles per hour'; }
/* ============================================================
   AID Mathematics Academy · Grade 7 — t2.js
   Topic 2 · Analyze & Use Proportional Relationships
   Lessons 2-1 to 2-5 (matches the uploaded workbook)
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T2);
  }

  /* ─── helpers ─── */
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }

  /* simplified fraction / mixed number string */
  function fstr(n, d) {
    var s = n < 0 ? '−' : '';
    n = Math.abs(n); d = Math.abs(d);
    var g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return s + n;
    if (n > d) return s + Math.floor(n / d) + ' ' + (n % d) + '/' + d;
    return s + n + '/' + d;
  }
  function money(n) { return 'EGP ' + n; }
  function n1(v) { return Math.round(v * 100) / 100; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }

  /* معامل 1 يُكتب x، ومعامل −1 يُكتب −x */
  function co(c, v) { return c === 1 ? v : (c === -1 ? '-' + v : c + v); }
  function fig(o) { return (window.G7Fig && G7Fig[o.k]) ? G7Fig[o.k](o.a) : ''; }

  /* فكرة إضافية للدرس: تتكتب مرة واحدة وتخدم easy و medium (f(0) / f(1)) */
  function addIdeas(G, fns) {
    G.easyX = fns.map(function (f) { return function () { return f(0); }; });
    G.mediumX = fns.map(function (f) { return function () { return f(1); }; });
  }

  /* 3 distinct wrong choices, never equal to ok */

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

  var T2 = {
    id: 't2', num: 2, icon: '📊', color: '#0891b2',
    title: 'Analyze & Use Proportional Relationships',
    sub: 'Ratios, rates, unit rates, proportions and their graphs',
    lessons: []
  };

  /* ═══════════ 2-1 Connect Ratios, Rates, and Unit Rates ═══════════ */
  T2.lessons.push({
    id: 't2l1', code: '2-1', video: 'ubYopKwlzqQ', title: 'Connect Ratios, Rates, and Unit Rates',
    sub: 'Ratios · Rates · Unit rates · Better buys',
    calc: true,
    hintA: '🧭 A unit rate is the value of ONE unit. Divide the top number by the bottom number.',
    hintB: '👣 Write the rate in the order the question asks, then divide. The word "per" means "for each one".',
    hintC: '🗺️ Unit rate = top quantity ÷ bottom quantity. EGP 96 ÷ 6 = EGP 16 per notebook.',
    guide: {
      key: 'A ratio compares two amounts. A rate is a ratio with different units. A unit rate is a rate for exactly 1 of the second unit, so you can compare prices and speeds fairly.',
      fig: fig({k:'table', a:{head:['Rate','Divide','Unit rate'], rows:[['EGP 96','÷ 6','EGP 16'],['150 km','÷ 3','50 km/h'],['EGP 130','÷ 5','EGP 26']], hi:['0,2','1,2','2,2'], colw:104, light:true}}),
      rules: [
        { h: 'RATIO', b: 'Compares two quantities: 3 boys to 2 girls → 3 : 2 = 3/2' },
        { h: 'RATE', b: 'Different units: 150 km in 3 h → 150 km / 3 h' },
        { h: 'UNIT RATE', b: 'Denominator 1. Divide: 150 ÷ 3 = 50 km per hour' },
        { h: '"PER" = FOR EACH ONE', b: 'EGP 12 per kg = EGP 12 for each 1 kg. Smaller cost per unit wins.' }
      ],
      steps: [
        'Write the two quantities in the order the question asks for, one over the other.',
        'The order matters: km per hour is not the same as hours per km.',
        'Check the units.',
        'Different units mean you have a rate; the same units mean you have a plain ratio.',
        'Divide the top by the bottom.',
        'That gives the amount that goes with exactly one of the bottom units.',
        'Label the answer with per and the unit of the bottom quantity: EGP per notebook, km per hour.',
        'Check by multiplying back: unit rate × the bottom quantity must give the top quantity.',
        'To compare two offers, find the unit rate of each one first, then compare those two numbers.',
        'The smaller cost for one unit is the better buy.',
      ],
      ex: [
        { t: 'EGP 96 for 6 notebooks', s: [
          'Write the rate in the order asked: EGP 96 over 6 notebooks.',
          'Divide the top by the bottom: 96 ÷ 6 = 16.',
          'Label it: EGP 16 per notebook.',
          'Check: 16 × 6 = 96, which is the amount we started with.',
        ] },
        { t: 'A car travels 234 km in 4 hours. Find the speed.', s: [
          'Write the rate: 234 km over 4 hours.',
          'Divide: 234 ÷ 4 = 58.5.',
          'Label it: 58.5 km per hour.',
          'Check: 58.5 × 4 = 234 km.',
        ] },
        { t: 'Better buy: 3 kg of rice for EGP 84, or 5 kg for EGP 130?', s: [
          'First bag: 84 ÷ 3 = EGP 28 for each kg.',
          'Second bag: 130 ÷ 5 = EGP 26 for each kg.',
          'Both prices are now for 1 kg, so they can be compared directly.',
          '26 is less than 28, so the 5-kg bag is the better buy.',
          'Check: 26 × 5 = 130 and 28 × 3 = 84, so both unit rates are right.',
        ] },
      ],
      try: ['EGP 120 for 4 tickets — find the unit rate.', 'A bike travels 96 km in 3 hours — find the speed.', 'Better buy: 2 L of juice for EGP 36, or 3 L for EGP 51?'],
      tryAns: ['EGP 30 per ticket', '32 km per hour', '3 L for EGP 51 (EGP 17 per L)']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.55) {
          /* price unit rate */
          var items = pick([['notebook', 'notebooks'], ['pen', 'pens'], ['ticket', 'tickets'], ['marker', 'markers'], ['book', 'books'], ['cake', 'cakes']]);
          var n = ri(3, 9), u = ri(6, 30), total = n * u;
          var ok = 'EGP ' + u + ' per ' + items[0];
          return {
            q: money(total) + ' for ' + n + ' ' + items[1] + '. What is the price of ONE ' + items[0] + '?',
            ok: ok,
            wrong: fill3(ok, [
              { t: money(total * n) + ' per ' + items[0], d: 'You multiplied the price by the count. A unit rate divides: ' + total + ' ÷ ' + n + ' = ' + u + '.' },
              { t: 'EGP ' + (total - n) + ' per ' + items[0], d: 'Subtracting does not make a unit rate — divide: ' + total + ' ÷ ' + n + ' = ' + u + '.' },
              { t: 'EGP ' + (u + ri(1, 4)) + ' per ' + items[0], d: 'Check backwards: ' + u + ' × ' + n + ' = ' + total + ' exactly.' }
            ], function () { return { t: 'EGP ' + (u + ri(5, 12)) + ' per ' + items[0], d: 'Check backwards: ' + u + ' × ' + n + ' = ' + total + ' exactly.' }; }),
            steps: ['Write the rate: ' + money(total) + ' / ' + n + ' ' + items[1], 'Divide: ' + total + ' ÷ ' + n + ' = ' + u, 'Label: ' + money(u) + ' per ' + items[0]]
          };
        }
        /* speed unit rate */
        var h = ri(2, 8), s = ri(15, 90), d = h * s;
        var okS = s + ' km per hour';
        return {
          q: 'A car travels ' + d + ' km in ' + h + ' hours. What is its speed?',
          ok: okS,
          wrong: fill3(okS, [
            { t: (d * h) + ' km per hour', d: 'You multiplied distance by time. A unit rate divides: ' + d + ' ÷ ' + h + ' = ' + s + '.' },
            { t: (d - h) + ' km per hour', d: 'Subtracting does not make a unit rate — divide: ' + d + ' ÷ ' + h + ' = ' + s + '.' },
            { t: (s + ri(1, 5)) + ' km per hour', d: 'Check backwards: ' + s + ' × ' + h + ' = ' + d + ' exactly.' }
          ], function () { return { t: (s + ri(6, 15)) + ' km per hour', d: 'Check backwards: ' + s + ' × ' + h + ' = ' + d + ' exactly.' }; }),
          steps: ['Write the rate: ' + d + ' km / ' + h + ' h', 'Divide: ' + d + ' ÷ ' + h + ' = ' + s, 'Label: ' + s + ' km per hour']
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.4) {
          /* better buy */
          var w1 = ri(2, 5), u1 = ri(20, 34), w2 = w1 + ri(1, 4), u2 = u1 - ri(3, 8);
          if (u2 < 8) { u2 = u1 - 3; }
          var p1 = w1 * u1, p2 = w2 * u2;
          var ok = 'The ' + w2 + '-kg bag — ' + money(u2) + ' per kg';
          return {
            q: 'The table shows two bags of rice.<br><b>Which bag is the better buy?</b>',
            fig: fig({ k: 'table', a: { head: ['Bag', 'kg', 'Price'], rows: [['A', String(w1), money(p1)], ['B', String(w2), money(p2)]], colw: 110 } }),
            ok: ok,
            wrong: fill3(ok, [
              { t: 'The ' + w1 + '-kg bag — ' + money(u1) + ' per kg', d: 'Compare per kg: ' + p1 + ' ÷ ' + w1 + ' = ' + u1 + ', but ' + p2 + ' ÷ ' + w2 + ' = ' + u2 + ' — the smaller unit price wins.' },
              { t: 'They cost the same per kg', d: 'EGP ' + u1 + '/kg is not EGP ' + u2 + '/kg — compute both unit rates first.' },
              { t: 'The ' + w1 + '-kg bag — it costs less in total', d: 'The better buy is about the price PER kg, not the total price.' }
            ], function () { return { t: 'The ' + w2 + '-kg bag — ' + money(u1) + ' per kg', d: 'Recompute: ' + p2 + ' ÷ ' + w2 + ' = ' + u2 + ' per kg.' }; }),
            steps: [w1 + '-kg bag: ' + p1 + ' ÷ ' + w1 + ' = ' + money(u1) + ' per kg', w2 + '-kg bag: ' + p2 + ' ÷ ' + w2 + ' = ' + money(u2) + ' per kg', u2 + ' < ' + u1 + ' → the ' + w2 + '-kg bag is the better buy']
          };
        }
        if (r < 0.72) {
          /* multi-step apply */
          var m = ri(2, 5), rate = ri(12, 40), np = m * rate, k = ri(6, 15);
          var okA = (rate * k) + ' pages';
          return {
            q: 'A printer prints ' + np + ' pages in ' + m + ' minutes. At this rate, how many pages does it print in ' + k + ' minutes?',
            ok: okA,
            wrong: fill3(okA, [
              { t: (np + k) + ' pages', d: 'Adding does not use the rate. First find pages per minute: ' + np + ' ÷ ' + m + ' = ' + rate + '.' },
              { t: rate + ' pages', d: 'That is the rate for ONE minute. Multiply by ' + k + ': ' + rate + ' × ' + k + '.' },
              { t: (rate * k + m) + ' pages', d: 'Close — but check: ' + rate + ' × ' + k + ' = ' + (rate * k) + ' with nothing added.' }
            ], function () { return { t: (rate * k + ri(5, 20)) + ' pages', d: 'Rate: ' + np + ' ÷ ' + m + ' = ' + rate + ' per minute, then × ' + k + '.' }; }),
            steps: ['Unit rate: ' + np + ' ÷ ' + m + ' = ' + rate + ' pages per minute', 'Multiply: ' + rate + ' × ' + k + ' = ' + (rate * k), 'Answer: ' + (rate * k) + ' pages']
          };
        }
        /* find the mistake */
        var n2 = ri(4, 9), u2b = ri(9, 25), a2 = n2 * u2b;
        var herVal = n2 + ' ÷ ' + a2; /* reversed division result rounded */
        var herRate = Math.round(n2 * 100 / a2) / 100;
        var okM = 'EGP ' + u2b + ' per kg';
        return {
          q: 'FIND THE MISTAKE — Sara says the unit rate of "EGP ' + a2 + ' for ' + n2 + ' kg" is about EGP ' + herRate + ' per kg, because she divided ' + n2 + ' by ' + a2 + '. What is the correct unit rate?',
          ok: okM,
          wrong: fill3(okM, [
            { t: 'EGP ' + herRate + ' per kg — Sara is right', d: 'She flipped the division: the price goes on top. ' + a2 + ' ÷ ' + n2 + ' = ' + u2b + '.' },
            { t: 'EGP ' + (a2 - n2) + ' per kg', d: 'Subtracting does not make a unit rate — divide ' + a2 + ' ÷ ' + n2 + '.' },
            { t: 'EGP ' + (u2b * 2) + ' per kg', d: 'Check backwards: ' + u2b + ' × ' + n2 + ' = ' + a2 + ' exactly.' }
          ], function () { return { t: 'EGP ' + (u2b + ri(3, 9)) + ' per kg', d: 'Divide ' + a2 + ' ÷ ' + n2 + ' = ' + u2b + '.' }; }),
          steps: ['Write the rate with the price on top: ' + money(a2) + ' / ' + n2 + ' kg', 'Divide: ' + a2 + ' ÷ ' + n2 + ' = ' + u2b, 'Label: ' + money(u2b) + ' per kg (Sara divided the other way round)']
        };
      }
    }
  });

  /* ─── 2-1 أفكار إضافية ─── */
  function t2l1A(hard) {
    var cp = hard ? [[3, 4], [3, 5], [4, 5], [5, 6], [2, 5]] : [[2, 3], [3, 4], [2, 5]];
    var pr = pick(cp), g = ri(2, hard ? 7 : 5);
    var a = pr[0] * g, b = pr[1] * g;
    var ok = pr[0] + ' : ' + pr[1];
    return {
      idea: 't2l1-ratio',
      q: 'A team has <b>' + a + ' boys</b> and <b>' + b + ' girls</b>.<br><b>What is the ratio of boys to girls in simplest form?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: pr[1] + ' : ' + pr[0], d: 'That is girls to boys. The question asks boys to girls: ' + a + ' : ' + b + '.' },
        { t: a + ' : ' + b, d: 'That ratio is correct but not simplified — divide both numbers by ' + g + '.' },
        { t: pr[0] + ' : ' + (pr[1] + 1), d: 'Divide BOTH numbers by the same number: ' + a + ' ÷ ' + g + ' and ' + b + ' ÷ ' + g + '.' }
      ], function () { return { t: (pr[0] + 1) + ' : ' + pr[1], d: 'The GCF of ' + a + ' and ' + b + ' is ' + g + ', so the ratio is ' + ok + '.' }; }),
      steps: ['Write the ratio: ' + a + ' : ' + b, 'GCF of ' + a + ' and ' + b + ' is ' + g, 'Divide both: ' + ok]
    };
  }
  function t2l1B(hard) {
    var u = hard ? ri(12, 45) : ri(4, 20);
    var n1 = ri(2, 4), n2 = n1 + ri(1, 3), n3 = n2 + ri(1, 3);
    var c = pick([['kg', 'Cost (EGP)', 'EGP per kg'], ['Hours', 'km', 'km per hour'], ['Items', 'Cost (EGP)', 'EGP per item']]);
    var ok = u + ' ' + c[2];
    return {
      idea: 't2l1-table-rate',
      q: 'The table shows the same rate in every row.<br><b>What is the unit rate?</b>',
      fig: fig({ k: 'table', a: { head: [c[0], c[1]], rows: [[String(n1), String(n1 * u)], [String(n2), String(n2 * u)], [String(n3), String(n3 * u)]], colw: 110 } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: (n1 * u) + ' ' + c[2], d: 'That is the value for ' + n1 + ' ' + c[0].toLowerCase() + '. Divide by ' + n1 + ': ' + (n1 * u) + ' ÷ ' + n1 + ' = ' + u + '.' },
        { t: (u + n1) + ' ' + c[2], d: 'A unit rate divides the two numbers: ' + (n1 * u) + ' ÷ ' + n1 + ' = ' + u + '.' },
        { t: n2 + ' ' + c[2], d: 'That is a value from the first column. Divide the second by the first.' }
      ], function () { return { t: (u + 2) + ' ' + c[2], d: 'Every row gives ' + (n2 * u) + ' ÷ ' + n2 + ' = ' + u + '.' }; }),
      steps: ['Pick a row: ' + n1 + ' and ' + (n1 * u), 'Divide: ' + (n1 * u) + ' ÷ ' + n1 + ' = ' + u, 'Unit rate: ' + ok]
    };
  }
  function t2l1C(hard) {
    var uA = ri(8, 30), uB = uA + (Math.random() < 0.5 ? -1 : 1) * ri(2, 7);
    if (uB < 5) uB = uA + 3;
    if (hard && Math.random() < 0.5) { var t = uA; uA = uB; uB = t; }
    var hA = ri(2, 6), hB = ri(2, 6);
    var dA = uA * hA, dB = uB * hB;
    var who = uA > uB ? 'Car A' : 'Car B', fast = Math.max(uA, uB);
    var ok = who + ' — ' + fast + ' km per hour';
    return {
      idea: 't2l1-compare',
      q: 'Car A travels <b>' + dA + ' km in ' + hA + ' hours</b>.<br>Car B travels <b>' + dB + ' km in ' + hB + ' hours</b>.<br><b>Which car is faster, and by what unit rate?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (uA > uB ? 'Car B' : 'Car A') + ' — ' + Math.min(uA, uB) + ' km per hour', d: 'Compare the speeds: A = ' + dA + ' ÷ ' + hA + ' = ' + uA + ', B = ' + dB + ' ÷ ' + hB + ' = ' + uB + '.' },
        { t: who + ' — ' + Math.max(dA, dB) + ' km per hour', d: 'That is a distance, not a speed. Speed = distance ÷ time.' },
        { t: 'They are equally fast', d: uA + ' km/h is not ' + uB + ' km/h — divide each distance by its time.' }
      ], function () { return { t: who + ' — ' + (fast + 1) + ' km per hour', d: 'A = ' + uA + ' km/h, B = ' + uB + ' km/h.' }; }),
      steps: ['A: ' + dA + ' ÷ ' + hA + ' = ' + uA + ' km/h', 'B: ' + dB + ' ÷ ' + hB + ' = ' + uB + ' km/h', who + ' is faster at ' + fast + ' km/h']
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l1A, t2l1B, t2l1C]);

  /* ═══════════ 2-2 Identify Unit Rates from Ratios of Fractions ═══════════ */
  T2.lessons.push({
    id: 't2l2', code: '2-2', video: 'otTyWgkEJMU', title: 'Identify Unit Rates from Ratios of Fractions',
    sub: 'Complex fractions · Keep–Change–Flip · Reciprocals',
    calc: false,
    hintA: '🧭 The fraction bar means division. A fraction over a fraction is just top ÷ bottom.',
    hintB: '👣 Keep the first fraction, change ÷ to ×, turn the second fraction upside down, then multiply.',
    hintC: '🗺️ The stack means divide: (2/3)/(1/4) means 2/3 ÷ 1/4. Turn the bottom fraction upside down and multiply: 2/3 × 4/1.',
    guide: {
      key: 'When both amounts are fractions, the rate is a fraction over a fraction. The middle bar means division, so the unit rate is one fraction divided by the other.',
      fig: fig({k:'tape', a:{parts:[{label:'1/4 h'},{label:'1/4 h'}], totalLabel:'1/2 ÷ 1/4 = 2', caption:'keep – change – flip: 1/2 × 4/1 = 2 miles per hour', light:true}}),
      rules: [
        { h: 'COMPLEX FRACTION', b: '(1/2)/(1/4) means 1/2 ÷ 1/4 — the middle bar is a division sign' },
        { h: 'KEEP–CHANGE–FLIP', b: '1/2 ÷ 1/4 = 1/2 × 4/1 = 2' },
        { h: 'RECIPROCAL', b: 'Swap top and bottom: 3/8 → 8/3. A number × its reciprocal = 1' },
        { h: 'CHECK', b: 'unit rate × second quantity = first quantity — multiply back to test' }
      ],
      steps: [
        'Write the first quantity over the second as one fraction stacked on another.',
        'The middle bar is a division sign, so (1/2) over (1/4) means 1/2 ÷ 1/4.',
        'Keep the top fraction as it is. Nothing about it changes.',
        'Change the division sign to multiplication, and flip the bottom fraction upside down.',
        'That flipped fraction is the reciprocal.',
        'Cancel a number on top with a number on the bottom that share a factor, then multiply top by top and bottom by bottom.',
        'Simplify the answer, and check by multiplying back: unit rate × the second quantity must give the first quantity.',
      ],
      ex: [
        { t: 'Find the unit rate: (1/2) ÷ (1/4)', s: [
          'The stack means 1/2 ÷ 1/4.',
          'Keep the first: 1/2. Change ÷ to × and turn the second fraction upside down, so 1/4 becomes 4/1.',
          'Multiply: (1 × 4) over (2 × 1) = 4/2.',
          'Simplify: 4/2 = 2.',
          'Check: 2 × 1/4 = 1/2, which is the first quantity.',
        ] },
        { t: 'A snail crawls 2/3 km in 1/4 hour. Find the speed in km per hour.', s: [
          'Write the rate in the order asked: (2/3) over (1/4), which means 2/3 ÷ 1/4.',
          'Keep the first: 2/3. Change ÷ to × and turn the second fraction upside down, so 1/4 becomes 4/1.',
          'Multiply: (2 × 4) over (3 × 1) = 8/3.',
          'Write it as a mixed number: 8/3 = 2 2/3 km per hour.',
          'Check: 2 2/3 × 1/4 = 2/3, which is the distance we started with.',
        ] },
        { t: 'A recipe uses 1/4 cup of oil for every 3/4 cup of vinegar. How much oil per 1 cup of vinegar?', s: [
          'Write the rate in the order asked, oil over vinegar: (1/4) ÷ (3/4).',
          'Keep the first: 1/4. Change ÷ to × and turn the second fraction upside down, so 3/4 becomes 4/3.',
          'Multiply: (1 × 4) over (4 × 3) = 4/12.',
          'Simplify: divide the top and the bottom by 4, so 4/12 = 1/3.',
          'Answer: 1/3 cup of oil for each cup of vinegar.',
        ] },
      ],
      try: ['(2/3) ÷ (1/9) = ?', 'A turtle walks 1/2 km in 1/4 hour. Find the speed in km per hour.', 'Flour 2/3 cup per sugar 1/6 cup — how much flour per 1 cup of sugar?'],
      tryAns: ['6', '2 km per hour', '4 cups']
    },
    gen: {
      easy: function () {
        /* shape 2: speed from a fraction distance and a fraction time */
        var rr = Math.random();
        if (rr < 0.35) {
          var b1 = pick([2, 3, 4]), a1 = ri(1, b1 - 1), t1 = pick([2, 3, 4]);
          if ((a1 * t1) % b1 !== 0) { a1 = 1; b1 = 2; t1 = 2; }
          var sp = (a1 * t1) / b1;
          var okSp = String(sp) + g7mi(sp);
          return {
            q: 'A runner covers <b>' + a1 + '/' + b1 + ' mile</b> in <b>1/' + t1 + ' hour</b>.<br><b>What is the speed in miles per hour?</b>',
            ok: okSp,
            wrong: fill3(okSp, [
              { t: fstr(a1, b1 * t1) + g7mi(a1 / (b1 * t1)), d: 'You multiplied by 1/' + t1 + ' instead of dividing by it. Flip it and multiply by ' + t1 + '/1.' },
              { t: fstr(a1 * t1, b1) + ((a1 * t1) <= b1 ? ' mile per ' : ' miles per ') + t1 + (t1 === 1 ? ' hour' : ' hours'), d: 'A unit rate is the distance in ONE hour, not in ' + t1 + ' hours.' },
              { t: fstr(b1, a1 * t1) + g7mi(b1 / (a1 * t1)), d: 'You turned the wrong fraction upside down. Keep the distance and flip the time.' }
            ], function () { return { t: String(sp + 1) + g7mi(sp + 1), d: 'Distance ÷ time: ' + a1 + '/' + b1 + ' ÷ 1/' + t1 + ' = ' + a1 + '/' + b1 + ' × ' + t1 + '/1 = ' + sp + '.' }; }),
            steps: ['Speed = distance ÷ time', a1 + '/' + b1 + ' ÷ 1/' + t1 + ' = ' + a1 + '/' + b1 + ' × ' + t1 + '/1', 'Multiply: ' + (a1 * t1) + '/' + b1 + ' = ' + sp + ' miles per hour']
          };
        }
        /* shape 3: how many fraction-sized servings fit */
        if (rr < 0.7) {
          var d0 = pick([3, 4, 5, 6]), n0 = pick([2, 3, 4, 5].filter(function (x) { return x < d0 && gcd(x, d0) === 1; }));
          var whole = n0 / d0;
          var okS = String(n0) + ' servings';
          return {
            q: 'How many <b>1/' + d0 + '-cup</b> servings are in <b>' + n0 + '/' + d0 + ' cup</b>?',
            ok: okS,
            wrong: fill3(okS, [
              { t: String(d0) + ' servings', d: 'Divide by the serving size: ' + n0 + '/' + d0 + ' ÷ 1/' + d0 + ' = ' + n0 + '.' },
              { t: fstr(1, n0) + ' of a serving', d: 'You divided the other way round. The question asks how many servings fit inside.' },
              { t: String(n0 + d0) + ' servings', d: 'Do not add the numbers — divide the amount by the size of one serving.' }
            ], function () { return { t: String(n0 + 1) + ' servings', d: n0 + '/' + d0 + ' ÷ 1/' + d0 + ' = ' + n0 + '/' + d0 + ' × ' + d0 + '/1 = ' + n0 + '.' }; }),
            steps: ['Servings = amount ÷ size of one serving', n0 + '/' + d0 + ' ÷ 1/' + d0 + ' = ' + n0 + '/' + d0 + ' × ' + d0 + '/1', '= ' + n0 + ' servings']
          };
        }
        /* (n1/d1) ÷ (n2/d2): construct so the quotient is a nice number */
        var d1 = ri(2, 9), n1 = ri(1, 7);
        var g0 = gcd(n1, d1);
        n1 /= g0; d1 /= g0;
        if (n1 === d1) d1 = d1 + 1;          /* a fraction is never written 1/1 */
        var Q = pick([2, 3, 4, 5, 6, 8, 9, 12]);
        /* second fraction = first / Q = n1 / (d1*Q) */
        var n2 = n1, d2 = d1 * Q;
        var g2 = gcd(n2, d2); n2 /= g2; d2 /= g2;
        var ok = String(Q);
        return {
          q: n1 + '/' + d1 + ' ÷ ' + n2 + '/' + d2 + ' = ?',
          ok: ok,
          wrong: fill3(ok, [
            { t: fstr(n1 * n2, d1 * d2), d: 'You multiplied instead of dividing. Flip the SECOND fraction first: ' + n1 + '/' + d1 + ' × ' + d2 + '/' + n2 + '.' },
            { t: fstr(d1 * d2, n1 * n2), d: 'You flipped the FIRST fraction. Keep the first, flip the second.' },
            { t: String(Q + pick([1, 2])), d: 'Multiply tops and bottoms carefully: ' + (n1 * d2) + '/' + (d1 * n2) + ' = ' + Q + '.' }
          ], function () { return { t: String(Q + ri(3, 6)), d: 'Keep–Change–Flip: ' + n1 + '/' + d1 + ' × ' + d2 + '/' + n2 + ' = ' + Q + '.' }; }),
          steps: ['Keep – Change – Flip: ' + n1 + '/' + d1 + ' × ' + d2 + '/' + n2, 'Multiply: ' + (n1 * d2) + '/' + (d1 * n2), 'Simplify: ' + Q]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.38) {
          /* speed from fraction distance + fraction time */
          var t = pick([2, 3, 4, 5, 6, 8]);
          var b = pick([2, 3, 4, 5, 6]);
          var a = ri(1, b - 1);
          var gg = gcd(a, b); a /= gg; b /= gg;
          if (a >= b) { a = 1; }
          /* speed = (a/b) ÷ (1/t) = a*t/b */
          var okS = fstr(a * t, b) + ' km per hour';
          return {
            q: 'A snail crawls ' + a + '/' + b + ' km in 1/' + t + ' hour. Find its speed in km per hour.',
            ok: okS,
            wrong: fill3(okS, [
              { t: fstr(a, b * t) + ' km per hour', d: 'You multiplied by 1/' + t + ' instead of dividing by it. Flip it: × ' + t + '/1.' },
              { t: fstr(a * t, b) + ' km per 2 hours', d: 'The speed is ' + fstr(a * t, b) + ' km in ONE hour — not two.' },
              { t: fstr(b, a * t) + ' km per hour', d: 'You turned the wrong fraction upside down — keep the distance, flip the time.' }
            ], function () { return { t: fstr(a * t + 1, b) + ' km per hour', d: 'Keep–Change–Flip: ' + a + '/' + b + ' × ' + t + '/1 = ' + fstr(a * t, b) + '.' }; }),
            steps: ['Write the rate: (' + a + '/' + b + ') ÷ (1/' + t + ')', 'Keep – Change – Flip: ' + a + '/' + b + ' × ' + t + '/1', 'Multiply: ' + (a * t) + '/' + b + ' = ' + fstr(a * t, b) + ' km per hour']
          };
        }
        if (r < 0.7) {
          /* recipe: oil per one cup of vinegar = Rn/Rd */
          var Rn = pick([1, 2, 3]), Rd = pick([2, 3, 4]);
          var vn = pick([1, 2, 3]), vd = pick([2, 3, 4, 6]);
          var oilUnit = pick(['oil', 'flour', 'honey', 'syrup']);
          var vinUnit = pick(['vinegar', 'milk', 'lemon juice']);
          var on = Rn * vn, od = Rd * vd;
          var gq = gcd(on, od); on /= gq; od /= gq;
          var okR = fstr(Rn, Rd) + g7cup(Rn, Rd) + oilUnit + ' per cup of ' + vinUnit;
          return {
            q: 'A recipe uses ' + fstr(on, od) + g7cup(on, od) + oilUnit + ' for every ' + fstr(vn, vd) + ' cup of ' + vinUnit + '. How much ' + oilUnit + ' per 1 cup of ' + vinUnit + '?',
            ok: okR,
            wrong: fill3(okR, [
              { t: fstr(Rd, Rn) + g7cup(Rd, Rn) + oilUnit + ' per cup of ' + vinUnit, d: 'You turned the answer upside down. Check: ' + fstr(Rn, Rd) + ' × ' + fstr(vn, vd) + ' = ' + fstr(on, od) + '.' },
              { t: fstr(Rn * vn * vn, Rd * vd * vd) + ' cup of ' + oilUnit + ' per cup of ' + vinUnit, d: 'You multiplied by the second fraction. Keep–Change–Flip means divide by it: × ' + fstr(vd, vn) + '.' },
              { t: fstr(Rn * vd, Rd * vn) + ' cup of ' + oilUnit + ' per cup of ' + vinUnit, d: 'You flipped the FIRST fraction. Keep the ' + oilUnit + ', flip the ' + vinUnit + '.' }
            ], function () { return { t: fstr(Rn + 1, Rd) + ' cup of ' + oilUnit + ' per cup of ' + vinUnit, d: 'Keep – Change – Flip: ' + fstr(on, od) + ' × ' + fstr(vd, vn) + ' = ' + fstr(Rn, Rd) + '.' }; }),
            steps: ['Write the rate: (' + fstr(on, od) + ') ÷ (' + fstr(vn, vd) + ')', 'Keep – Change – Flip: ' + fstr(on, od) + ' × ' + fstr(vd, vn), 'Multiply and simplify: ' + fstr(Rn, Rd) + g7cup(Rn, Rd) + oilUnit + ' per cup of ' + vinUnit]
          };
        }
        /* missing dividend */
        var t2 = pick([2, 3, 4, 5, 6]);
        var Q2 = ri(2, 6);
        /* ___ ÷ (1/t2) = Q2  →  answer = Q2 / t2 */
        var okX = fstr(Q2, t2);
        return {
          q: 'Find the missing number:  ____ ÷ 1/' + t2 + ' = ' + Q2,
          ok: okX,
          wrong: fill3(okX, [
            { t: fstr(Q2 * t2, 1), d: 'Dividing by 1/' + t2 + ' makes the number ' + t2 + ' times BIGGER, not smaller: ' + Q2 + ' ÷ ' + fstr(1, t2) + ' = ' + okX + '.' },
            { t: fstr(t2, Q2), d: 'That is the reciprocal of the answer. Check: ' + fstr(Q2, t2) + ' × ' + t2 + ' = ' + Q2 + '.' },
            { t: fstr(Q2 + t2, 1), d: 'Try: what times 1/' + t2 + ' gives ' + Q2 + '? It is ' + okX + '.' }
          ], function () { return { t: fstr(Q2, t2 + 1), d: 'Check: ' + fstr(Q2, t2) + ' ÷ 1/' + t2 + ' = ' + fstr(Q2, t2) + ' × ' + t2 + ' = ' + Q2 + '.' }; }),
          steps: ['Dividing by 1/' + t2 + ' is the same as multiplying by ' + t2, 'So: answer × ' + t2 + ' = ' + Q2, 'Answer: ' + Q2 + ' ÷ ' + t2 + ' = ' + fstr(Q2, t2)]
        };
      }
    }
  });

  /* ─── 2-2 أفكار إضافية ─── */
  function t2l2A(hard) {
    var a, b, c, d, t = 0;
    do { a = pick([1, 3]); b = a + pick([2, 3]); c = pick([1, 2]); d = c + pick([2, 4]); t++; }
    while (a * d === b * c && t < 30);
    var ok = fstr(c * b, d * a);
    return {
      idea: 't2l2-invert',
      q: 'A recipe uses <b>' + fstr(a, b) + ' cup</b> of oil for every <b>' + fstr(c, d) + ' cup</b> of lemon juice.<br><b>How many cups of lemon juice per 1 cup of oil?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(a * d, b * c), d: 'That is oil per cup of juice. The question asks juice per cup of oil — divide the juice by the oil.' },
        { t: fstr(a * c, b * d), d: 'Multiplying is wrong. A unit rate divides: ' + fstr(c, d) + ' ÷ ' + fstr(a, b) + '.' },
        { t: fstr(c + a, d), d: 'Do not add the amounts — divide: ' + fstr(c, d) + ' ÷ ' + fstr(a, b) + '.' }
      ], function () { return { t: fstr(c * b + 1, d * a), d: 'Juice ÷ oil = ' + fstr(c, d) + ' × ' + fstr(b, a) + ' = ' + ok + '.' }; }),
      steps: ['Unit rate = juice ÷ oil', fstr(c, d) + ' ÷ ' + fstr(a, b) + ' = ' + fstr(c, d) + ' × ' + fstr(b, a), '= ' + ok + ' cups of juice per cup of oil']
    };
  }
  function t2l2B(hard) {
    var a1 = pick([1, 3]), b1 = a1 + pick([2, 3]), c1 = pick([2, 4]);
    var a2 = pick([1, 3]), b2 = a2 + pick([2, 4]), c2 = pick([2, 5]);
    var r1 = n1(a1 * c1 / b1), r2 = n1(a2 * c2 / b2), t = 0;
    while (Math.abs(r1 - r2) < 0.2 && t < 30) { c2 = c2 + 1; r2 = n1(a2 * c2 / b2); t++; }
    var who = r1 > r2 ? 'Runner A' : 'Runner B', fast = Math.max(r1, r2);
    var ok = who + ' — ' + fast + ' miles per hour';
    return {
      idea: 't2l2-compare',
      q: 'Runner A covers <b>' + fstr(a1, b1) + ' mile in ' + fstr(1, c1) + ' hour</b>.<br>Runner B covers <b>' + fstr(a2, b2) + ' mile in ' + fstr(1, c2) + ' hour</b>.<br><b>Who is faster?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (r1 > r2 ? 'Runner B' : 'Runner A') + ' — ' + Math.min(r1, r2) + ' miles per hour', d: 'Speed = distance ÷ time: A = ' + fstr(a1, b1) + ' ÷ ' + fstr(1, c1) + ' = ' + r1 + ', B = ' + r2 + '.' },
        { t: who + ' — ' + n1(fast * 2) + ' miles per hour', d: 'Divide by the time, do not multiply by it.' },
        { t: 'They are equally fast', d: r1 + ' is not ' + r2 + ' — each runner divides distance by time.' }
      ], function () { return { t: who + ' — ' + n1(fast + 0.5) + ' miles per hour', d: 'A = ' + r1 + ' mph, B = ' + r2 + ' mph.' }; }),
      steps: ['A: ' + fstr(a1, b1) + ' ÷ ' + fstr(1, c1) + ' = ' + r1 + ' mph', 'B: ' + fstr(a2, b2) + ' ÷ ' + fstr(1, c2) + ' = ' + r2 + ' mph', who + ' is faster']
    };
  }
  function t2l2C(hard) {
    var a, b, c, d, t = 0;
    do { a = pick([2, 3]); b = a + pick([2, 3]); c = pick([1, 2]); d = c + pick([2, 3]); t++; }
    while (a * d === b * c && t < 30);
    var ok = fstr(a * d, b * c);
    var bad = fstr(c * b, d * a);
    return {
      idea: 't2l2-mistake',
      q: 'FIND THE MISTAKE — Sara needs the unit rate of <b>' + fstr(a, b) + ' cup in ' + fstr(c, d) + ' hour</b>, and she computed ' + fstr(c, d) + ' ÷ ' + fstr(a, b) + ' = ' + bad + '.<br><b>What is the correct unit rate?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: bad, d: 'That is Sara\'s answer — she divided the wrong way round. Divide cups by hours: ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + '.' },
        { t: fstr(a * c, b * d), d: 'Multiplying is not a unit rate. Divide: ' + fstr(a, b) + ' × ' + fstr(d, c) + '.' },
        { t: fstr(a + c, b + d), d: 'Adding the amounts gives no rate. Divide instead.' }
      ], function () { return { t: fstr(a * d + 1, b * c), d: fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + ok + ' cups per hour.' }; }),
      steps: ['Unit rate = cups ÷ hours', fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a, b) + ' × ' + fstr(d, c), '= ' + ok + ' cups per hour']
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l2A, t2l2B, t2l2C]);

  /* ═══════════ 2-3 Understand Proportional Relationships ═══════════ */
  T2.lessons.push({
    id: 't2l3', code: '2-3', video: '3bNxOcrQAWg', title: 'Understand Proportional Relationships',
    sub: 'Equivalent ratios · Proportions · Cross products',
    calc: true,
    hintA: '🧭 Equivalent ratios: multiply or divide BOTH numbers by the same number.',
    hintB: '👣 Test with cross products: a/b = c/d is true exactly when a × d = b × c.',
    hintC: '🗺️ Cross products means multiply top × bottom each way. 4/7 and 12/20 give 4 × 20 = 80 and 7 × 12 = 84, so they are not equal.',
    guide: {
      key: 'Two ratios are equivalent when you multiply or divide both amounts by the same number. A proportion is an equation saying two ratios are equal.',
      fig: fig({k:'table', a:{head:['x','2','5','8'], rows:[['y','6','15','24'],['y ÷ x','3','3','3']], hi:['1,1','1,2','1,3','2,1','2,2','2,3'], light:true}}),
      rules: [
        { h: 'EQUIVALENT RATIOS', b: 'Multiply or divide both numbers by the same amount: 2 : 3 = 4 : 6 = 6 : 9' },
        { h: 'PROPORTION', b: 'An equation of two equal ratios: a/b = c/d' },
        { h: 'CROSS PRODUCTS', b: 'a/b = c/d is true exactly when a × d = b × c — the diagonals match' },
        { h: 'CAUTION', b: 'ADDING the same number does NOT keep ratios equivalent: 2 : 3 ≠ 4 : 5' }
      ],
      steps: [
        'Simplify each ratio first.',
        'Divide both parts by the number that goes into both, because smaller numbers are easier to compare.',
        'Put the two simplest forms side by side.',
        'If they match, the ratios are equivalent and the relationship is proportional.',
        'If they do not match, do not give up yet: test with cross products.',
        'Multiply the top of one ratio by the bottom of the other, and do the same the other way.',
        'Compare the two products.',
        'Equal products mean the ratios are equal; different products mean they are not.',
        'When the proportion has a letter in it, the same cross products turn it into a simple equation: 4x = 60, so x = 60 ÷ 4 = 15.',
        'Check by putting your answer back into the ratio and simplifying, because the check costs one line and catches a slip.',
      ],
      ex: [
        { t: 'Are 6 : 9 and 10 : 15 equivalent?', s: [
          'Simplify the first ratio: 6 and 9 both divide by 3, so 6 : 9 = 2 : 3.',
          'Simplify the second ratio: 10 and 15 both divide by 5, so 10 : 15 = 2 : 3.',
          'Both simplest forms are 2 : 3, so the ratios are equivalent.',
          'Check with cross products: 6 × 15 = 90 and 9 × 10 = 90. The two products match.',
        ] },
        { t: 'Are 4/7 and 12/20 equivalent?', s: [
          'Cross products: multiply 4 by 20, which gives 80.',
          'Multiply the other way: 7 by 12, which gives 84.',
          '80 is not equal to 84, so the ratios are not equal.',
          'Answer: not equivalent.',
        ] },
        { t: 'Solve the proportion 3/4 = x/20', s: [
          'Cross products: 3 × 20 = 60, and 4 × x = 4x.',
          'The two products must be equal, so 4x = 60.',
          'Divide both sides by 4: x = 60 ÷ 4 = 15.',
          'Check: 15/20 simplifies to 3/4, which is the ratio we started with.',
        ] },
      ],
      try: ['Are 5 : 6 and 20 : 24 equivalent?', 'Solve 2/5 = x/45', 'Are 9/12 and 15/20 equivalent?'],
      tryAns: ['Yes — both simplify to 5 : 6', 'x = 18', 'Yes — both simplify to 3/4']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.4) {
          /* complete the equivalent ratio */
          var a = ri(2, 9), b = ri(2, 9);
          if (gcd(a, b) !== 1) { var g = gcd(a, b); a /= g; b /= g; }
          if (a === b) b = a + 1; /* a 1 : 1 ratio teaches nothing */
          var m = ri(2, 9);
          if (b * m === b + m) m = 3; /* keeps the add-instead-of-multiply distractor off the answer */
          var ok = b * m;
          return {
            q: a + ' : ' + b + ' = ' + (a * m) + ' : ____',
            ok: String(ok),
            wrong: fill3(String(ok), [
              { t: String(b + m), d: 'Multiply both parts — do not add: ' + b + ' × ' + m + ' = ' + ok + '.' },
              { t: String(a * m), d: 'That is the first part. The blank is the second part: ' + b + ' × ' + m + '.' },
              { t: String(ok + m), d: 'Check with cross products: ' + a + ' × ' + (ok + m) + ' ≠ ' + b + ' × ' + (a * m) + '.' }
            ], function () { return { t: String(ok + ri(2, 9)), d: 'Both parts were multiplied by ' + m + ': ' + b + ' × ' + m + ' = ' + ok + '.' }; }),
            steps: ['Find the multiplier on the first part: ' + (a * m) + ' ÷ ' + a + ' = ' + m, 'Multiply the second part by the same number: ' + b + ' × ' + m + ' = ' + ok, 'Check: ' + a + ' × ' + ok + ' = ' + b + ' × ' + (a * m)]
          };
        }
        if (r < 0.75) {
          /* solve the proportion x */
          var a2 = ri(2, 9), b2 = ri(2, 9);
          var g2 = gcd(a2, b2); a2 /= g2; b2 /= g2;
          if (a2 === b2) b2 = a2 + 1; /* never 1/1 = x/4 */
          var m2 = ri(2, 9);
          var D = b2 * m2, x = a2 * m2;
          var ok = String(x);
          return {
            q: 'Solve: ' + a2 + '/' + b2 + ' = x/' + D + '.  What is x?',
            ok: ok,
            wrong: fill3(String(x), [
              { t: String(D), d: 'x is not the bottom. Cross products: x = ' + a2 + ' × ' + D + ' ÷ ' + b2 + '.' },
              { t: String(x + m2), d: 'Check by substituting: ' + (x + m2) + '/' + D + ' does not simplify to ' + a2 + '/' + b2 + '.' },
              { t: String(a2 + D), d: 'Use cross products: ' + b2 + ' × x = ' + a2 + ' × ' + D + ' = ' + (a2 * D) + '.' }
            ], function () { return { t: String(x + ri(3, 12)), d: 'Cross products: ' + co(b2, 'x') + ' = ' + (a2 * D) + ' → x = ' + x + '.' }; }),
            steps: ['Cross products: ' + b2 + ' × x = ' + a2 + ' × ' + D, 'So ' + co(b2, 'x') + ' = ' + (a2 * D), 'x = ' + (a2 * D) + ' ÷ ' + b2 + ' = ' + x]
          };
        }
        /* are they equivalent? */
        var a3 = ri(2, 9), b3 = ri(2, 9);
        var g3 = gcd(a3, b3); a3 /= g3; b3 /= g3;
        if (a3 === b3) b3 = a3 + 1; /* never compare 1 : 1 with anything */
        var m3 = ri(2, 7);
        var yes = Math.random() < 0.5;
        var c3 = a3 * m3, d3 = b3 * m3;
        if (!yes) { c3 = a3 * m3 + ri(1, 3); if (c3 === d3) c3 = d3 + ri(1, 3); }
        var okY = yes ? 'Yes — both simplify to ' + a3 + ' : ' + b3 : 'No — ' + a3 + ' × ' + d3 + ' ≠ ' + b3 + ' × ' + c3;
        return {
          q: 'Are ' + a3 + ' : ' + b3 + ' and ' + c3 + ' : ' + d3 + ' equivalent ratios?',
          ok: okY,
          wrong: fill3(okY, [
            { t: yes ? 'No — the numbers are different' : 'Yes — they look close', d: 'Looks are not math. Test the cross products: ' + a3 + ' × ' + d3 + ' = ' + (a3 * d3) + ' and ' + b3 + ' × ' + c3 + ' = ' + (b3 * c3) + '.' },
            { t: 'No — ratios are never equivalent', d: 'Ratios ARE equivalent when both parts are multiplied by the same number — test the cross products.' },
            { t: 'Yes — you can add the same number', d: 'Adding does NOT keep equivalence — only multiplying or dividing both parts does.' }
          ], function () { return yes ? { t: 'No — cross products never match', d: 'Check: ' + a3 + ' × ' + d3 + ' = ' + (a3 * d3) + ' = ' + b3 + ' × ' + c3 + '.' } : { t: 'Yes — cross products match', d: 'Check: ' + a3 + ' × ' + d3 + ' = ' + (a3 * d3) + ' vs ' + b3 + ' × ' + c3 + ' = ' + (b3 * c3) + '.' }; }),
          steps: ['Cross products: ' + a3 + ' × ' + d3 + ' = ' + (a3 * d3) + ' and ' + b3 + ' × ' + c3 + ' = ' + (b3 * c3), (a3 * d3 === b3 * c3 ? 'The diagonals match' : 'The diagonals do NOT match'), (yes ? 'Equivalent' : 'Not equivalent')]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.3) {
          /* map scale */
          var s = ri(2, 5), k = ri(3, 9), t = ri(2, 12);
          var cm = s * t, km = k * t;
          var ok = km + ' km';
          return {
            q: 'On a map, ' + s + ' cm represents ' + k + ' km. Two cities are ' + cm + ' cm apart on the map. What is the actual distance between them?',
            ok: ok,
            wrong: fill3(ok, [
              { t: t + ' km', d: 'That is the multiplier only. Scale: ' + cm + ' ÷ ' + s + ' = ' + t + ', then ' + t + ' × ' + k + ' = ' + km + '.' },
              { t: (cm + k) + ' km', d: 'Set up a proportion: ' + s + '/' + k + ' = ' + cm + '/x and cross multiply.' },
              { t: (km + s) + ' km', d: 'Proportion: ' + s + ' : ' + k + ' = ' + cm + ' : x → x = ' + km + '.' }
            ], function () { return { t: (km + ri(4, 15)) + ' km', d: 'x = ' + k + ' × ' + cm + ' ÷ ' + s + ' = ' + km + '.' }; }),
            steps: ['Proportion: ' + s + ' / ' + k + ' = ' + cm + ' / x', 'Cross multiply: ' + s + ' × x = ' + k + ' × ' + cm, 'x = ' + (k * cm) + ' ÷ ' + s + ' = ' + km + ' km']
          };
        }
        if (r < 0.55) {
          /* ratio with total */
          var a4 = ri(2, 5), b4 = a4 + ri(1, 4), m4 = ri(2, 7);
          var total = (a4 + b4) * m4, boys = a4 * m4;
          var ok = boys + ' boys';
          return {
            q: 'The ratio of boys to girls in a class is ' + a4 + ' : ' + b4 + '. There are ' + total + ' students in all. How many boys are there?',
            ok: ok,
            wrong: fill3(ok, [
              { t: (a4 * m4 + m4) + ' boys', d: 'Total parts: ' + a4 + ' + ' + b4 + ' = ' + (a4 + b4) + '. One part = ' + total + ' ÷ ' + (a4 + b4) + ' = ' + m4 + '.' },
              { t: (b4 * m4) + ' boys', d: 'That is the GIRLS count (' + b4 + ' parts × ' + m4 + '). Boys: ' + a4 + ' × ' + m4 + '.' },
              { t: (total - a4) + ' boys', d: 'Do not subtract from the total — divide the total by the number of parts first.' }
            ], function () { return { t: (boys + ri(2, 8)) + ' boys', d: 'One part = ' + total + ' ÷ ' + (a4 + b4) + ' = ' + m4 + ', boys = ' + a4 + ' × ' + m4 + '.' }; }),
            steps: ['Total parts: ' + a4 + ' + ' + b4 + ' = ' + (a4 + b4), 'One part: ' + total + ' ÷ ' + (a4 + b4) + ' = ' + m4, 'Boys: ' + a4 + ' × ' + m4 + ' = ' + boys]
          };
        }
        if (r < 0.8) {
          /* rate application */
          var m5 = pick([3, 4, 6]), rate5 = ri(5, 15), n5 = m5 * rate5, M5 = pick([10, 12, 20, 24]);
          var ok5 = (rate5 * M5) + ' bolts';
          return {
            q: 'A machine makes ' + n5 + ' bolts in ' + m5 + ' minutes. At this rate, how many bolts does it make in ' + M5 + ' minutes?',
            ok: ok5,
            wrong: fill3(ok5, [
              { t: rate5 + ' bolts', d: 'That is the rate for ONE minute — multiply by ' + M5 + '.' },
              { t: (n5 + M5) + ' bolts', d: 'Find the unit rate first: ' + n5 + ' ÷ ' + m5 + ' = ' + rate5 + ' per minute.' },
              { t: (rate5 * M5 + m5) + ' bolts', d: 'Check: ' + rate5 + ' × ' + M5 + ' = ' + (rate5 * M5) + ' with nothing added.' }
            ], function () { return { t: (rate5 * M5 + ri(5, 25)) + ' bolts', d: 'Unit rate ' + rate5 + ' × ' + M5 + ' minutes.' }; }),
            steps: ['Unit rate: ' + n5 + ' ÷ ' + m5 + ' = ' + rate5 + ' bolts per minute', 'Multiply: ' + rate5 + ' × ' + M5 + ' = ' + (rate5 * M5), 'Answer: ' + (rate5 * M5) + ' bolts']
          };
        }
        /* find the mistake on solving x */
        var a6 = ri(2, 9), b6 = ri(2, 9);
        var g6 = gcd(a6, b6); a6 /= g6; b6 /= g6;
        var m6 = ri(2, 8), D6 = b6 * m6, x6 = a6 * m6;
        var wrongX = D6 / b6; /* "20 ÷ 4 = 5" style mistake */
        var ok6 = String(x6);
        return {
          q: 'FIND THE MISTAKE — Nada solved ' + a6 + '/' + b6 + ' = x/' + D6 + ' like this: "' + D6 + ' ÷ ' + b6 + ' = ' + wrongX + ', so x = ' + wrongX + '." What is the correct value of x?',
          ok: ok6,
          wrong: fill3(ok6, [
            { t: String(wrongX), d: 'She divided the denominators. Cross products give ' + b6 + ' × x = ' + a6 + ' × ' + D6 + '.' },
            { t: String(x6 + 1), d: 'So close — recompute ' + (a6 * D6) + ' ÷ ' + b6 + '.' },
            { t: String(D6), d: 'x is not the denominator. Solve ' + co(b6, 'x') + ' = ' + (a6 * D6) + '.' }
          ], function () { return { t: String(x6 + ri(2, 9)), d: 'Cross products: ' + co(b6, 'x') + ' = ' + (a6 * D6) + ' → x = ' + x6 + '.' }; }),
          steps: ['Cross products: ' + b6 + ' × x = ' + a6 + ' × ' + D6, co(b6, 'x') + ' = ' + (a6 * D6), 'x = ' + (a6 * D6) + ' ÷ ' + b6 + ' = ' + x6]
        };
      }
    }
  });

  /* ─── 2-3 أفكار إضافية ─── */
  function t2l3A(hard) {
    var g1 = ri(2, hard ? 6 : 4), g2 = g1 * ri(2, 3), g3 = ri(2, 5), g4 = g3 * ri(2, 3);
    var prop = Math.random() < 0.5;
    var b = prop ? g3 * g2 / g1 : g3 * g2 / g1 + ri(1, 3);
    var a1 = g1, a2 = g2, b1 = g3, b2 = Math.round(b);
    var ok = prop ? 'Yes — the cross products are equal' : 'No — the cross products are not equal';
    return {
      idea: 't2l3-cross',
      q: 'Do <b>' + a1 + '/' + a2 + '</b> and <b>' + b1 + '/' + b2 + '</b> form a proportion?<br><b>Test with cross products.</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: prop ? 'No — the cross products are not equal' : 'Yes — the cross products are equal', d: 'Cross multiply: ' + a1 + ' × ' + b2 + ' = ' + (a1 * b2) + ' and ' + a2 + ' × ' + b1 + ' = ' + (a2 * b1) + '.' },
        { t: 'Yes — both are fractions', d: 'Being fractions is not enough. The cross products must be equal.' },
        { t: 'No — the denominators are different', d: 'Different denominators are fine. Compare ' + a1 + ' × ' + b2 + ' with ' + a2 + ' × ' + b1 + '.' }
      ], function () { return { t: prop ? 'No — they are not equivalent' : 'Yes — they are equivalent', d: a1 + ' × ' + b2 + ' = ' + (a1 * b2) + ' vs ' + a2 + ' × ' + b1 + ' = ' + (a2 * b1) + '.' }; }),
      steps: ['Cross multiply: ' + a1 + ' × ' + b2 + ' = ' + (a1 * b2), 'and ' + a2 + ' × ' + b1 + ' = ' + (a2 * b1), (prop ? 'Equal → it is a proportion' : 'Not equal → it is not a proportion')]
    };
  }
  function t2l3B(hard) {
    var k = hard ? pick([1.5, 2, 2.5, 3, 4]) : ri(2, 6);
    var x1 = ri(2, 4), x2 = x1 + ri(1, 3), x3 = x2 + ri(1, 3);
    var ok = String(n1(x3 * k));
    return {
      idea: 't2l3-table',
      q: 'The two rows of the table form a proportion.<br><b>What number belongs in the shaded cell?</b>',
      fig: fig({ k: 'table', a: { head: ['x', 'y'], rows: [[String(x1), String(x2), String(x3)], [String(n1(x1 * k)), String(n1(x2 * k)), '?']], hi: ['1,2'] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n1(x3 + k)), d: 'A proportion multiplies: ' + x3 + ' × ' + k + ' = ' + ok + '.' },
        { t: String(n1(x2 * k)), d: 'That belongs to the column above x = ' + x2 + '. Use x = ' + x3 + '.' },
        { t: String(x3), d: 'That is the x-value. Multiply it by ' + k + '.' }
      ], function () { return { t: String(n1(x3 * k + 2)), d: 'Each column: y = ' + k + ' × x, so y = ' + k + ' × ' + x3 + ' = ' + ok + '.' }; }),
      steps: ['Find the multiplier: ' + n1(x1 * k) + ' ÷ ' + x1 + ' = ' + k, 'Use the same multiplier for the last column', 'y = ' + k + ' × ' + x3 + ' = ' + ok]
    };
  }
  function t2l3C(hard) {
    var cups = ri(2, 4), serv = ri(4, 6), target = serv * ri(2, 3);
    var ok = cups + '/' + serv + ' = c/' + target;
    return {
      idea: 't2l3-proportion',
      q: 'A recipe uses <b>' + cups + ' cups</b> for <b>' + serv + ' servings</b>.<br><b>Which proportion finds the cups c for ' + target + ' servings?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: serv + '/' + cups + ' = c/' + target, d: 'Keep the same order on both sides: cups over servings = ' + cups + '/' + serv + '.' },
        { t: cups + '/' + target + ' = c/' + serv, d: 'Match the knowns on one side: ' + cups + ' cups go with ' + serv + ' servings.' },
        { t: cups + '/' + serv + ' = ' + target + '/c', d: 'The unknown c is the cups for ' + target + ' servings, so it goes above ' + target + '.' }
      ], function () { return { t: cups + '/' + serv + ' = ' + serv + '/c', d: 'Cups over servings: ' + cups + '/' + serv + ' = c/' + target + '.' }; }),
      steps: ['Same units on top: cups over servings', 'Known pair: ' + cups + '/' + serv, 'Unknown pair: c/' + target + ' → ' + ok]
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l3A, t2l3B, t2l3C]);

  /* ═══════════ 2-4 Describe Proportional Relationships ═══════════ */
  T2.lessons.push({
    id: 't2l4', code: '2-4', video: 'tulNeO6BsJ4', title: 'Describe Proportional Relationships',
    sub: 'Constant of proportionality · The equation y = kx · Tables',
    calc: true,
    hintA: '🧭 In y = kx, take any row and divide y ÷ x to find k (the constant of proportionality).',
    hintB: '👣 Check a second row: every row must give the same k. If k changes, the table is not proportional.',
    hintC: '🗺️ k = y ÷ x. Divide one row, then check a second row: the same k means the table is proportional.',
    guide: {
      key: 'A proportional relationship is always y = kx. k is the constant of proportionality: the amount y for each 1 of x. Divide any pair: y ÷ x always gives the same k.',
      fig: fig({k:'table', a:{head:['x','y','y ÷ x'], rows:[['2','8','4'],['5','20','4'],['9','36','4']], hi:['0,2','1,2','2,2'], light:true}}),
      rules: [
        { h: 'THE EQUATION', b: 'y = kx — as x changes, y changes k times as fast: k = 3 → (1,3), (2,6), (5,15)' },
        { h: 'FIND k', b: 'k = y ÷ x. Pick any row of the table — they all give the same k' },
        { h: 'TABLE TEST', b: 'Proportional means y ÷ x is the same in every row: 12 ÷ 3 = 4 and 20 ÷ 5 = 4' },
        { h: 'ORIGIN RULE', b: 'Proportional means x = 0 forces y = 0. Otherwise it is y = kx + b — not proportional' }
      ],
      steps: [
        'Pick one row of the table with easy numbers, and divide the second number by the first: k = y ÷ x.',
        'Test one more row with the same division.',
        'If you get the same k, the relationship is proportional.',
        'If k changes from row to row, stop: the table is not proportional, and no single equation y = kx fits it.',
        'Write the equation with the k you found: y = kx.',
        'Then use it to find any missing value by putting x in and multiplying.',
        'Check the answer in the table: a proportional table must also give y = 0 when x = 0, because 0 times anything is 0.',
        'Say what k means in the story, because k is the amount for one unit: EGP per hour, km per litre, and so on.',
      ],
      ex: [
        { t: 'x: 2, 5, 9 · y: 6, 15, 27 — find k and write the equation.', s: [
          'Pick the first pair (2, 6) and divide: k = 6 ÷ 2 = 3.',
          'Test the second pair (5, 15): 15 ÷ 5 = 3, the same k.',
          'Test the third pair (9, 27): 27 ÷ 9 = 3, again the same k, so the table is proportional.',
          'Write the equation: y = 3x.',
          'Use it for x = 9: 3 × 9 = 27, which matches the table.',
        ] },
        { t: 'x (hours): 3, 7 · y (EGP): 40.5, 94.5 — find k. What does k mean?', s: [
          'Divide the first pair: k = 40.5 ÷ 3 = 13.5.',
          'Check the second pair: 94.5 ÷ 7 = 13.5, the same k.',
          'Write the equation: y = 13.5x.',
          'Say what k means: y is money in EGP and x is hours, so k is EGP 13.50 for each hour.',
        ] },
        { t: 'x: 0, 4, 8 · y: 5, 9, 13 — proportional?', s: [
          'Test the second pair: 9 ÷ 4 = 2.25.',
          'Test the third pair: 13 ÷ 8 = 1.625.',
          'The two results are different, so k is not constant and the table is not proportional.',
          'One more sign: when x = 0 the table gives y = 5, but a proportional table must give y = 0. Here y grows by adding 4 each time, not by multiplying.',
        ] },
      ],
      try: ['x: 4, 10 · y: 6, 15 — find k and write the equation.', 'x: 5, 8 · y: 12, 18 — proportional or not?', 'y = 7.5x — find y when x = 6.'],
      tryAns: ['k = 1.5 · y = 1.5x', 'Not proportional (12÷5 ≠ 18÷8)', 'y = 45']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.6) {
          /* k from a pair */
          var X = ri(2, 12), k = ri(2, 12), Y = X * k;
          var ok = String(k);
          return {
            q: 'y = ' + Y + ' when x = ' + X + '.  Find the constant of proportionality k (y = kx).',
            ok: ok,
            wrong: fill3(ok, [
              { t: String(X), d: 'You gave x. Divide y by x: ' + Y + ' ÷ ' + X + ' = ' + k + '.' },
              { t: fstr(X, Y), d: 'You divided x ÷ y. It is y ÷ x: ' + Y + ' ÷ ' + X + ' = ' + k + '.' },
              { t: String(Y - X), d: 'Subtracting does not find k — divide y ÷ x = ' + k + '.' }
            ], function () { return { t: String(k + ri(1, 5)), d: 'Check: ' + k + ' × ' + X + ' = ' + Y + ' exactly.' }; }),
            steps: ['Use k = y ÷ x', 'k = ' + Y + ' ÷ ' + X + ' = ' + k, 'Check: ' + k + ' × ' + X + ' = ' + Y]
          };
        }
        /* k from a table */
        var k2 = ri(2, 9);
        var x1 = ri(2, 6), x2 = x1 + ri(2, 6), x3 = x2 + ri(2, 8);
        var ok2 = String(k2);
        return {
          q: 'The table shows a proportional relationship.<br><b>What is the constant of proportionality k?</b>',
          fig: fig({ k: 'table', a: { head: ['x', 'y'], rows: [[String(x1), String(x1 * k2)], [String(x2), String(x2 * k2)], [String(x3), String(x3 * k2)]] } }),
          ok: ok2,
          wrong: fill3(ok2, [
            { t: String(k2 + 1), d: 'Check any row: ' + (x1 * k2) + ' ÷ ' + x1 + ' = ' + k2 + '.' },
            { t: fstr(x1, x1 * k2), d: 'k = y ÷ x, not x ÷ y: ' + (x1 * k2) + ' ÷ ' + x1 + ' = ' + k2 + '.' },
            { t: String(x2 - x1), d: 'That is the step size of x. k = y ÷ x from any row = ' + k2 + '.' }
          ], function () { return { t: String(k2 + ri(2, 6)), d: 'Every row: ' + (x2 * k2) + ' ÷ ' + x2 + ' = ' + k2 + ' too.' }; }),
          steps: ['Row (' + x1 + ', ' + (x1 * k2) + '): k = ' + (x1 * k2) + ' ÷ ' + x1 + ' = ' + k2, 'Check row (' + x2 + ', ' + (x2 * k2) + '): ' + (x2 * k2) + ' ÷ ' + x2 + ' = ' + k2 + ' same', 'k = ' + k2]
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.3) {
          /* find k and write the equation (decimal k possible) */
          var X = pick([2, 4, 5, 8, 10, 6]), k10 = pick([15, 25, 35, 45, 75]);
          var k = k10 / 10, Y = (X * k10) / 10;
          var ok = 'y = ' + k + 'x';
          return {
            q: 'y = ' + Y + ' when x = ' + X + '.<br><b>Find k and write the equation of the relationship.</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: 'y = x + ' + k, d: 'Proportional means MULTIPLY by k, not add: y = ' + k + ' × x.' },
              { t: 'y = ' + Y + 'x', d: 'That is the y-value, not k. Divide: ' + Y + ' ÷ ' + X + ' = ' + k + '.' },
              { t: 'y = x ÷ ' + k, d: 'k = y ÷ x = ' + k + ', so y = ' + k + ' × x.' }
            ], function () { return { t: 'y = ' + (k + 1) + 'x', d: 'Check with the pair: ' + (k + 1) + ' × ' + X + ' = ' + ((k + 1) * X) + ' ≠ ' + Y + '.' }; }),
            steps: ['k = y ÷ x = ' + Y + ' ÷ ' + X + ' = ' + k, 'Write the equation: y = ' + k + 'x', 'Check: ' + k + ' × ' + X + ' = ' + Y]
          };
        }
        if (r < 0.55) {
          /* use the equation: find y or find x */
          var X2 = pick([4, 6, 8, 10, 12, 14]), k2b = pick([25, 5, 15, 75]) / 10;
          var Y2 = (X2 * k2b * 10) / 10;
          if (Math.random() < 0.5) {
            var okY = String(Y2);
            return {
              q: 'Use the equation y = ' + k2b + 'x to find y when x = ' + X2 + '.',
              ok: okY,
              wrong: fill3(okY, [
                { t: String(X2 + k2b), d: 'Multiply, do not add: ' + k2b + ' × ' + X2 + ' = ' + Y2 + '.' },
                { t: String(X2 / k2b), d: 'y = k × x — multiply: ' + k2b + ' × ' + X2 + ' = ' + Y2 + '.' },
                { t: String(Y2 + X2), d: 'Just multiply: ' + k2b + ' × ' + X2 + ' = ' + Y2 + '.' }
              ], function () { return { t: String(Y2 + ri(5, 15)), d: 'Multiply the constant by x: y = ' + k2b + ' × ' + X2 + ' = ' + Y2 + '.' }; }),
              steps: ['Substitute x = ' + X2, 'y = ' + k2b + ' × ' + X2, 'y = ' + Y2]
            };
          }
          var okX = String(X2);
          return {
            q: 'Use the equation y = ' + k2b + 'x to find x when y = ' + Y2 + '.',
            ok: okX,
            wrong: fill3(okX, [
              { t: String(Y2 * k2b), d: 'To undo the multiply, DIVIDE: x = ' + Y2 + ' ÷ ' + k2b + '.' },
              { t: String(Y2 - k2b), d: 'Divide, do not subtract: x = ' + Y2 + ' ÷ ' + k2b + ' = ' + X2 + '.' },
              { t: String(Y2 + k2b), d: 'Divide: x = ' + Y2 + ' ÷ ' + k2b + ' = ' + X2 + '.' }
            ], function () { return { t: String(X2 + ri(2, 8)), d: 'Check: ' + k2b + ' × ' + (X2 + 2) + ' ≠ ' + Y2 + '.' }; }),
            steps: ['Substitute y = ' + Y2, k2b + 'x = ' + Y2 + '  →  x = ' + Y2 + ' ÷ ' + k2b, 'x = ' + X2]
          };
        }
        if (r < 0.8) {
          /* proportional or not? */
          var prop = Math.random() < 0.5;
          var b3 = prop ? 0 : ri(2, 6);
          var kk = ri(2, 7);
          var xa = ri(2, 6), xb = xa + ri(1, 5), xc = xb + ri(1, 5);
          var ya = xa * kk + b3, yb = xb * kk + b3, yc = xc * kk + b3;
          var okP = prop ? 'Proportional — y ÷ x is constant' : 'Not proportional — y ÷ x changes';
          return {
            q: 'The table shows values of x and y.<br><b>Is the relationship proportional?</b>',
            fig: fig({ k: 'table', a: { head: ['x', 'y'], rows: [[String(xa), String(ya)], [String(xb), String(yb)], [String(xc), String(yc)]], hi: ['0,1', '1,1', '2,1'] } }),
            ok: okP,
            wrong: fill3(okP, [
              { t: prop ? 'Not proportional — y − x is not constant' : 'Proportional — y grows as x grows', d: 'Growing together is not enough — y ÷ x must be the SAME in every row: ' + ya + ' ÷ ' + xa + ' = ' + (Math.round(ya / xa * 100) / 100) + ' but ' + yb + ' ÷ ' + xb + ' = ' + (Math.round(yb / xb * 100) / 100) + '.' },
              { t: prop ? 'Not proportional — the rows go up' : 'Proportional — the rows are in order', d: 'A proportional table can go up too; what matters is that y ÷ x never changes.' },
              { t: prop ? 'Not proportional — x starts above 0' : 'Proportional — y is bigger than x', d: 'Test the rows: divide y ÷ x in every row and compare.' }
            ], function () { return prop ? { t: 'Not proportional', d: 'All rows give k = ' + kk + ' — that is the definition of proportional.' } : { t: 'Proportional', d: ya + ' ÷ ' + xa + ' ≠ ' + yb + ' ÷ ' + xb + ' — k changes.' }; }),
            steps: ['Row (' + xa + ', ' + ya + '): ' + ya + ' ÷ ' + xa + ' ' + eqs(ya / xa), 'Row (' + xb + ', ' + yb + '): ' + yb + ' ÷ ' + xb + ' ' + eqs(yb / xb), (prop ? 'Same k every row → proportional (y = ' + kk + 'x)' : 'k changes → not proportional')]
          };
        }
        /* word problem: write the equation */
        var rate = ri(6, 25);
        var okW = 'y = ' + rate + 'x';
        return {
          q: 'Water flows into a pool at ' + rate + ' liters per minute. Write the equation for the total liters y after x minutes.',
          ok: okW,
          wrong: fill3(okW, [
            { t: 'y = x + ' + rate, d: 'Each minute ADDS ' + rate + ' liters — that is multiplying x by ' + rate + ': y = ' + rate + 'x.' },
            { t: 'y = ' + rate + ' + x', d: 'The rate multiplies x: y = ' + rate + ' × x.' },
            { t: 'y = x ÷ ' + rate, d: 'More minutes → more water, so x is multiplied: y = ' + rate + 'x.' }
          ], function () { return { t: 'y = ' + (rate + 1) + 'x', d: 'The rate is ' + rate + ' L per minute → y = ' + rate + 'x.' }; }),
          steps: ['k is the unit rate: ' + rate + ' liters per minute', 'y (total liters) = k × x (minutes)', 'y = ' + rate + 'x']
        };
      }
    }
  });

  /* ─── 2-4 أفكار إضافية ─── */
  /* أ) القيمة الناقصة في جدول تناسبي */
  function t2l4A(hard) {
    var k = hard ? pick([2.5, 3, 3.5, 4, 6, 7.5]) : ri(2, 7);
    var x1 = ri(2, 5), x2 = x1 + ri(1, 4), x3 = x2 + ri(1, 4);
    var ok = String(n1(x3 * k));
    return {
      idea: 't2l4-missing',
      q: 'The table shows a proportional relationship.<br><b>What number belongs in the shaded cell?</b>',
      fig: fig({ k: 'table', a: { head: ['x', 'y'], rows: [[String(x1), String(n1(x1 * k))], [String(x2), String(n1(x2 * k))], [String(x3), '?']], hi: ['2,1'] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n1(x3 * k + k)), d: 'You added k. Proportional means MULTIPLY: k = ' + k + ', so y = ' + k + ' × ' + x3 + ' = ' + ok + '.' },
        { t: String(n1(x3 + k)), d: 'Adding is wrong — multiply x by k = ' + k + ': ' + x3 + ' × ' + k + ' = ' + ok + '.' },
        { t: String(x3), d: 'That is x itself. The cell holds y = k × x = ' + ok + '.' }
      ], function () { return { t: String(n1(x3 * k + ri(2, 9))), d: 'k = ' + n1(x1 * k) + ' ÷ ' + x1 + ' = ' + k + ', so y = ' + k + ' × ' + x3 + ' = ' + ok + '.' }; }),
      steps: ['k = y ÷ x = ' + n1(x1 * k) + ' ÷ ' + x1 + ' = ' + k, 'Every row: y = ' + k + ' × x', 'y = ' + k + ' × ' + x3 + ' = ' + ok]
    };
  }
  /* ب) معنى k في مسألة كلامية */
  function t2l4B(hard) {
    var cs = hard
      ? [['pages', 'minutes', 'pages per minute'], ['kilometers', 'hours', 'kilometers per hour'], ['EGP', 'kilograms', 'EGP per kilogram']]
      : [['pages', 'minutes', 'pages per minute'], ['kilometers', 'hours', 'kilometers per hour']];
    var c = pick(cs), k = hard ? ri(12, 45) : ri(3, 9), x = ri(2, 8), y = k * x;
    var ok = k + ' ' + c[2];
    return {
      idea: 't2l4-meaning',
      q: 'The number of ' + c[0] + ' y is proportional to the number of ' + c[1] + ' x:  y = ' + y + ' when x = ' + x + '.<br><b>What does the constant of proportionality tell you?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: y + ' ' + c[2], d: 'That is the y-value for x = ' + x + '. k = y ÷ x = ' + y + ' ÷ ' + x + ' = ' + k + '.' },
        { t: x + ' ' + c[2], d: 'That is x, not k. Divide: k = ' + y + ' ÷ ' + x + ' = ' + k + '.' },
        { t: 'The total after any number of ' + c[1], d: 'k is the amount for ONE ' + c[1].replace(/s$/, '') + ': ' + k + ' ' + c[2] + '.' }
      ], function () { return { t: (k + 1) + ' ' + c[2], d: 'k = ' + y + ' ÷ ' + x + ' = ' + k + '.' }; }),
      steps: ['k = y ÷ x = ' + y + ' ÷ ' + x + ' = ' + k, 'k is the value of y for ONE ' + c[1].replace(/s$/, ''), 'k = ' + k + ' ' + c[2]]
    };
  }
  /* ج) مقارنة ثابتين للتناسب */
  function t2l4C(hard) {
    var kA = ri(2, 9), kB = kA + (Math.random() < 0.5 ? -1 : 1) * ri(1, 4);
    if (kB < 1) kB = kA + 2;
    if (hard && Math.random() < 0.5) { var t2 = kA; kA = kB; kB = t2; }
    var xb = ri(2, 6), yb = n1(kB * xb);
    var big = kA > kB ? 'A' : 'B', bigK = Math.max(kA, kB);
    var ok = 'Relationship ' + big + ' — k = ' + bigK;
    return {
      idea: 't2l4-compare',
      q: 'Relationship A: y = ' + co(kA, 'x') + '.<br>Relationship B: y = ' + yb + ' when x = ' + xb + '.<br><b>Which relationship has the greater constant of proportionality?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Relationship ' + (big === 'A' ? 'B' : 'A') + ' — k = ' + Math.min(kA, kB), d: 'Find both: A has k = ' + kA + ', B has k = ' + yb + ' ÷ ' + xb + ' = ' + kB + '.' },
        { t: 'They are equal — k = ' + kA, d: 'B is ' + yb + ' ÷ ' + xb + ' = ' + kB + ', and A is ' + kA + '.' },
        { t: 'You cannot compare them without more rows', d: 'One pair is enough: k = y ÷ x = ' + yb + ' ÷ ' + xb + ' = ' + kB + '.' }
      ], function () { return { t: 'Relationship ' + big + ' — k = ' + (bigK + 1), d: 'A: k = ' + kA + ' · B: k = ' + kB + '.' }; }),
      steps: ['A: k = ' + kA, 'B: k = ' + yb + ' ÷ ' + xb + ' = ' + kB, 'The greater k is ' + bigK + ' → Relationship ' + big]
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l4A, t2l4B, t2l4C]);

  /* ═══════════ 2-5 Graph Proportional Relationships ═══════════ */
  T2.lessons.push({
    id: 't2l5', code: '2-5', video: 'LauS-1NB9eo', title: 'Graph Proportional Relationships',
    sub: 'Straight lines through the origin · Constant of proportionality · Comparing graphs',
    calc: true,
    hintA: '🧭 The graph of y = kx is a straight line through the origin (0, 0), and k is the constant of proportionality.',
    hintB: '👣 From (0, 0) to (x, y): k = y ÷ x. A bigger k makes a steeper line.',
    hintC: '🗺️ A proportional line always passes through (0, 0). k is how far it climbs for 1 step across: from (4, 12), k = 12 ÷ 4 = 3.',
    guide: {
      key: 'The graph of y = kx is a straight line through the origin (0, 0). k tells how far y climbs for 1 step of x. A bigger k makes a steeper line.',
      fig: fig({k:'grid', a:{xmin:0, xmax:8, ymin:0, ymax:24, step:2, w:360, h:300, lines:[{m:3, b:0, label:'y = 3x'}], points:[{x:2, y:6, label:'(2, 6)'}], light:true}}),
      rules: [
        { h: 'STRAIGHT LINE', b: 'Every point (x, kx) lines up perfectly — draw it with a ruler: y = 2x → (0,0), (1,2), (2,4), (3,6)' },
        { h: 'THROUGH THE ORIGIN', b: '(0, 0) is always on the line, because k × 0 = 0' },
        { h: 'k = y ÷ x', b: 'From (0, 0) to (1, k) the line climbs k units in 1 step across: k = 3 → up 3 for each 1 across' },
        { h: 'NOT PROPORTIONAL', b: 'A straight line NOT passing through (0, 0) is y = kx + b with b ≠ 0' }
      ],
      steps: [
        'Make a table first.',
        'Put x = 0, 1, 2, 3 and work out y = kx for each one, because a table of easy points makes the graph accurate.',
        'Plot the points, and always start with (0, 0).',
        'Every proportional graph passes through the origin, because k × 0 = 0.',
        'Join the points with a ruler.',
        'If they do not fall on one straight line, something is wrong with the table.',
        'Read k off the graph: from the origin, go 1 step across and see how far the line climbs.',
        'That climb is k.',
        'Compare two graphs by their steepness.',
        'The bigger k is the steeper line, because y climbs faster for the same step across.',
        'If a line misses the origin, stop: it is not proportional, and its rule has an extra number added: y = kx + b.',
      ],
      ex: [
        { t: 'Graph y = 2x.', s: [
          'Make the table: x = 0 gives y = 0, x = 1 gives y = 2, x = 2 gives y = 4, x = 3 gives y = 6.',
          'Plot the four points: (0, 0), (1, 2), (2, 4), (3, 6).',
          'Join them with a ruler. All four sit on one straight line.',
          'The line passes through the origin, so it is proportional, and it climbs 2 for each 1 across.',
        ] },
        { t: 'Which line is steeper: y = 2x or y = ½x?', s: [
          'Both lines pass through (0, 0), so compare how fast each one climbs.',
          'At x = 4 the first line gives y = 2 × 4 = 8.',
          'At x = 4 the second line gives y = ½ × 4 = 2.',
          '8 is more than 2, so y = 2x is the steeper line, because k = 2 is bigger than k = ½.',
        ] },
        { t: 'A line passes through (0, 0) and (4, 12). Is it proportional? Write its equation.', s: [
          '(0, 0) is on the line, so the origin test passes and the relationship is proportional.',
          'Find k by dividing: k = 12 ÷ 4 = 3.',
          'Write the equation: y = 3x.',
          'Check with the point: 3 × 4 = 12, which is the y we were given.',
        ] },
      ],
      try: ['Complete the table for y = 3x: x = 0, 1, 2 → y = ?', 'A line passes through (0, 0) and (5, 10). Find k.', 'Which is steeper: y = 4x or y = ¼x?'],
      tryAns: ['y = 0, 3, 6', 'k = 2', 'y = 4x']
    },
    gen: {
      easy: function () {
        var r = Math.random();
        if (r < 0.4) {
          /* y = kx: find y */
          var k = ri(2, 9), X = ri(2, 12), Y = k * X;
          var ok = String(Y);
          return {
            q: 'The graph of y = ' + k + 'x is a straight line through the origin. What is y when x = ' + X + '?',
            ok: ok,
            wrong: fill3(ok, [
              { t: String(k + X), d: 'Multiply, do not add: ' + k + ' × ' + X + ' = ' + Y + '.' },
              { t: String(X), d: 'That is x. Multiply by k: ' + k + ' × ' + X + ' = ' + Y + '.' },
              { t: String(Y + k), d: 'Check: ' + k + ' × ' + X + ' = ' + Y + ' exactly.' }
            ], function () { return { t: String(Y + ri(3, 12)), d: 'Use the equation of the line: y = ' + k + ' × ' + X + ' = ' + Y + '.' }; }),
            steps: ['Substitute x = ' + X, 'y = ' + k + ' × ' + X, 'y = ' + Y]
          };
        }
        if (r < 0.7) {
          /* is the point on the line? */
          var k2 = ri(2, 9), X2 = ri(1, 10), Y2 = k2 * X2;
          var on = Math.random() < 0.55;
          var shownY = on ? Y2 : Y2 + ri(1, 5);
          var ok2 = on ? 'Yes — ' + k2 + ' × ' + X2 + ' = ' + shownY : 'No — ' + k2 + ' × ' + X2 + ' = ' + Y2 + ', not ' + shownY;
          return {
            q: 'Is the point (' + X2 + ', ' + shownY + ') on the line y = ' + k2 + 'x?',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: on ? 'No — the point is above the line' : 'Yes — it is close to the line', d: 'Substitute x = ' + X2 + ': y = ' + k2 + ' × ' + X2 + ' = ' + Y2 + '. ' + (on ? 'It matches.' : 'It does not match.') },
              { t: 'Yes — whole-number points are always on it', d: 'Whole numbers guarantee nothing. Substitute x = ' + X2 + ': y must equal ' + Y2 + '.' },
              { t: 'No — it is on the line only when x = 0', d: 'The line holds many points; (0, 0) is only where it crosses the axis. Substitute x = ' + X2 + ': y = ' + k2 + ' × ' + X2 + ' = ' + Y2 + '.' }
            ], function () { return on ? { t: 'No — ' + k2 + ' × ' + X2 + ' ≠ ' + shownY, d: k2 + ' × ' + X2 + ' = ' + Y2 + ' which matches the point.' } : { t: 'Yes — ' + k2 + ' × ' + X2 + ' = ' + shownY, d: 'Actually ' + k2 + ' × ' + X2 + ' = ' + Y2 + '.' }; }),
            steps: ['Substitute x = ' + X2 + ' into y = ' + k2 + 'x', 'y = ' + k2 + ' × ' + X2 + ' = ' + Y2, (on ? 'The point matches → it is on the line' : 'The line gives y = ' + Y2 + ' ≠ ' + shownY + ' → not on the line')]
          };
        }
        /* k from two points */
        var X3 = pick([1, 2, 4, 5, 8, 10]), k3 = ri(2, 9), Y3 = k3 * X3;
        var ok3 = String(k3);
        return {
          q: 'A line passes through (0, 0) and (' + X3 + ', ' + Y3 + '). Find the constant of proportionality k.',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: String(X3), d: 'k = y ÷ x = ' + Y3 + ' ÷ ' + X3 + ' = ' + k3 + '.' },
            { t: String(Y3), d: 'That is the y-coordinate. Divide: ' + Y3 + ' ÷ ' + X3 + ' = ' + k3 + '.' },
            { t: String(Y3 - X3), d: 'k = y ÷ x = ' + Y3 + ' ÷ ' + X3 + ' = ' + k3 + '.' }
          ], function () { return { t: String(k3 + ri(1, 4)), d: 'Check: ' + (k3 + 1) + ' × ' + X3 + ' = ' + ((k3 + 1) * X3) + ' ≠ ' + Y3 + '.' }; }),
          steps: ['k from the origin: k = y ÷ x', 'k = ' + Y3 + ' ÷ ' + X3 + ' = ' + k3, 'The line is y = ' + k3 + 'x']
        };
      },
      medium: function () {
        var r = Math.random();
        if (r < 0.3) {
          /* find k and write the equation (decimals possible) */
          var X = pick([2, 3, 4, 5, 6, 8]), k10 = pick([15, 25, 5, 35, 45, 75]);
          var k = k10 / 10, Y = (X * k10) / 10;
          var ok = 'y = ' + k + 'x';
          return {
            q: 'A proportional line passes through (0, 0) and (' + X + ', ' + Y + '). Find k and write the equation.',
            ok: ok,
            wrong: fill3(ok, [
              { t: 'y = ' + co(Y, 'x'), d: 'That uses the y-value. k = ' + Y + ' ÷ ' + X + ' = ' + k + '.' },
              { t: 'y = x + ' + k, d: 'A proportional line multiplies: y = ' + k + ' × x.' },
              { t: 'y = ' + fstr(X, Y) + 'x', d: 'k = y ÷ x = ' + k + ' — divide, do not flip.' }
            ], function () { return { t: 'y = ' + (k + 1) + 'x', d: (k + 1) + ' × ' + X + ' = ' + ((k + 1) * X) + ' ≠ ' + Y + '.' }; }),
            steps: ['Origin test: (0, 0) is on the line', 'k = ' + Y + ' ÷ ' + X + ' = ' + k, 'Equation: y = ' + k + 'x']
          };
        }
        if (r < 0.55) {
          /* steeper comparison */
          var k1 = ri(2, 6), k2 = k1 + ri(2, 6);
          var hi = Math.max(k1, k2), lo = Math.min(k1, k2);
          var okS = 'y = ' + hi + 'x — bigger k climbs faster';
          return {
            q: 'Which line is steeper: y = ' + k1 + 'x or y = ' + k2 + 'x?',
            ok: okS,
            wrong: fill3(okS, [
              { t: 'y = ' + lo + 'x — smaller k is steeper', d: 'Smaller k climbs LESS for each step across — the bigger k wins.' },
              { t: 'They are equally steep', d: 'At x = 1 the lines are at y = ' + k1 + ' and y = ' + k2 + ' — different heights.' },
              { t: 'Cannot tell without a graph', d: 'You can: a bigger k climbs faster. ' + hi + ' > ' + lo + '.' }
            ], function () { return { t: 'y = ' + (hi + 1) + 'x — bigger k climbs faster', d: 'Compare the two k values: ' + k1 + ' vs ' + k2 + '.' }; }),
            steps: ['Both lines pass through (0, 0)', 'k = ' + k1 + ' and k = ' + k2, 'Bigger k = ' + hi + ' → steeper line']
          };
        }
        if (r < 0.8) {
          /* cyclist word problem */
          var k3 = pick([8, 10, 12, 14, 16, 18]);
          var askTime = Math.random() < 0.5;
          if (askTime) {
            var dist = k3 * ri(2, 6);
            var okT = (dist / k3) + ' hours';
            return {
              q: 'A cyclist rides y = ' + k3 + 'x km after x hours. How long does she need to travel ' + dist + ' km?',
              ok: okT,
              wrong: fill3(okT, [
                { t: (dist * k3) + ' hours', d: 'Undo the multiply by DIVIDING: ' + dist + ' ÷ ' + k3 + '.' },
                { t: (dist + k3) + ' hours', d: 'Divide: ' + dist + ' ÷ ' + k3 + ' = ' + (dist / k3) + '.' },
                { t: (dist - k3) + ' hours', d: 'Divide: ' + dist + ' ÷ ' + k3 + ' = ' + (dist / k3) + '.' }
              ], function () { return { t: (dist / k3 + 1) + ' hours', d: 'Check: ' + k3 + ' × ' + (dist / k3) + ' = ' + dist + '.' }; }),
              steps: [k3 + 'x = ' + dist, 'x = ' + dist + ' ÷ ' + k3, 'x = ' + (dist / k3) + ' hours']
            };
          }
          var t = pick([2, 3, 4, 5, 6, 7]);
          var okD = (k3 * t) + ' km';
          return {
            q: 'A cyclist rides y = ' + k3 + 'x km after x hours. How far does she ride in ' + t + ' hours?',
            ok: okD,
            wrong: fill3(okD, [
              { t: (k3 + t) + ' km', d: 'Multiply: ' + k3 + ' × ' + t + ' = ' + (k3 * t) + '.' },
              { t: (t) + ' km', d: 'That is the time. y = ' + k3 + ' × ' + t + '.' },
              { t: (k3 * t + k3) + ' km', d: 'Check: ' + k3 + ' × ' + t + ' = ' + (k3 * t) + ' exactly.' }
            ], function () { return { t: (k3 * t + ri(4, 15)) + ' km', d: 'y = ' + k3 + ' × ' + t + ' = ' + (k3 * t) + '.' }; }),
            steps: ['Substitute x = ' + t, 'y = ' + k3 + ' × ' + t, 'y = ' + (k3 * t) + ' km']
          };
        }
        /* point on y=kx then check another */
        var X4 = ri(2, 9), k4 = ri(2, 8), Y4 = k4 * X4;
        var ok4 = String(k4);
        return {
          q: 'The point (' + X4 + ', ' + Y4 + ') is on the line y = kx.<br><b>What is k?</b>',
          ok: ok4,
          wrong: fill3(ok4, [
            { t: String(X4), d: 'k = y ÷ x = ' + Y4 + ' ÷ ' + X4 + ' = ' + k4 + '.' },
            { t: String(Y4), d: 'That is the y-value. Divide: ' + Y4 + ' ÷ ' + X4 + ' = ' + k4 + '.' },
            { t: String(k4 * 2), d: 'That is the k of the DOUBLED point — the original k is ' + k4 + '.' }
          ], function () { return { t: String(k4 + ri(1, 5)), d: 'k = ' + Y4 + ' ÷ ' + X4 + ' = ' + k4 + '.' }; }),
          steps: ['k = ' + Y4 + ' ÷ ' + X4 + ' = ' + k4, 'Line: y = ' + k4 + 'x', 'Test (' + (X4 * 2) + ', ' + (Y4 * 2) + '): ' + k4 + ' × ' + (X4 * 2) + ' = ' + (Y4 * 2) + ' ✓ on the line']
        };
      }
    }
  });

  /* ─── 2-5 أفكار إضافية ─── */
  function t2l5A(hard) {
    var k = hard ? pick([1.5, 2, 2.5, 3]) : ri(2, 5);
    var x = ri(2, 5), y = n1(k * x);
    var ok = 'y = ' + k + 'x';
    return {
      idea: 't2l5-graph',
      q: 'The graph shows a proportional relationship through the origin and the marked point.<br><b>Which equation matches the graph?</b>',
      fig: fig({ k: 'grid', a: { xmin: 0, xmax: Math.max(6, x + 2), ymin: 0, ymax: Math.max(6, Math.ceil(y) + 2), step: 2, w: 330, h: 280, lines: [{ m: k, b: 0 }], points: [{ x: x, y: y, label: '(' + x + ', ' + y + ')' }] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y = x + ' + k, d: 'A proportional graph goes through the origin, so it is y = kx with no added number.' },
        { t: 'y = ' + y + 'x', d: 'That is the y-value of the point. k = y ÷ x = ' + y + ' ÷ ' + x + ' = ' + k + '.' },
        { t: 'y = x ÷ ' + k, d: 'k = y ÷ x = ' + k + ', so y = ' + k + 'x.' }
      ], function () { return { t: 'y = ' + (k + 1) + 'x', d: 'k = ' + y + ' ÷ ' + x + ' = ' + k + ', so the line is y = ' + k + 'x.' }; }),
      steps: ['Read the marked point: (' + x + ', ' + y + ')', 'k = y ÷ x = ' + y + ' ÷ ' + x + ' = ' + k, 'Equation: y = ' + k + 'x']
    };
  }
  function t2l5B(hard) {
    var kA = ri(2, 7), kB = kA + (Math.random() < 0.5 ? -1 : 1) * ri(1, 4);
    if (kB < 1) kB = kA + 2;
    if (hard && Math.random() < 0.5) { var t = kA; kA = kB; kB = t; }
    var xb = ri(2, 6), yb = kB * xb;
    var who = kA > kB ? 'Line A' : 'Line B', big = Math.max(kA, kB);
    var ok = who + ' — k = ' + big;
    return {
      idea: 't2l5-steep',
      q: 'Line A passes through <b>(0, 0)</b> and <b>(2, ' + (2 * kA) + ')</b>.<br>Line B passes through <b>(0, 0)</b> and <b>(' + xb + ', ' + yb + ')</b>.<br><b>Which line is steeper?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (kA > kB ? 'Line B' : 'Line A') + ' — k = ' + Math.min(kA, kB), d: 'k = y ÷ x: A = ' + (2 * kA) + ' ÷ 2 = ' + kA + ', B = ' + yb + ' ÷ ' + xb + ' = ' + kB + '.' },
        { t: 'They are equally steep', d: kA + ' is not ' + kB + ' — compare y ÷ x for each line.' },
        { t: who + ' — k = ' + (big + 1), d: 'A = ' + kA + ', B = ' + kB + '.' }
      ], function () { return { t: 'Line A — k = ' + kA + ' and Line B — k = ' + kB, d: 'The greater k is the steeper line: ' + big + '.' }; }),
      steps: ['A: k = ' + (2 * kA) + ' ÷ 2 = ' + kA, 'B: k = ' + yb + ' ÷ ' + xb + ' = ' + kB, 'The bigger k is ' + big + ' → ' + who]
    };
  }
  function t2l5C(hard) {
    var k = hard ? pick([1.5, 2.5, 3.5]) : ri(2, 6);
    var x = ri(2, 4), y = n1(k * x), ask = x + ri(2, 6);
    var ok = String(n1(ask * k));
    return {
      idea: 't2l5-find',
      q: 'A proportional graph passes through the origin and <b>(' + x + ', ' + y + ')</b>.<br><b>What is y when x = ' + ask + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n1(y + ask - x)), d: 'The graph is not a straight addition — multiply by k = ' + k + '.' },
        { t: String(n1(ask / k)), d: 'Multiply, do not divide: y = ' + k + ' × ' + ask + '.' },
        { t: String(y), d: 'That is y at x = ' + x + '. Scale to x = ' + ask + '.' }
      ], function () { return { t: String(n1(ask * k + 1)), d: 'k = ' + y + ' ÷ ' + x + ' = ' + k + ', so y = ' + k + ' × ' + ask + ' = ' + ok + '.' }; }),
      steps: ['k = ' + y + ' ÷ ' + x + ' = ' + k, 'y = k × x = ' + k + ' × ' + ask, 'y = ' + ok]
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l5A, t2l5B, t2l5C]);

  /* ═══════════ 2-6 Apply Proportional Reasoning to Solve Problems ═══════════ */
  T2.lessons.push({
    id: 't2l6', code: '2-6', video: 'Yk2Q0S4Ow7w', title: 'Apply Proportional Reasoning to Solve Problems',
    sub: 'Scale up and down · unit rate first · multi-step proportional problems',
    calc: true,
    hintA: '🧭 Find the multiplier first: how many times bigger is the new amount than the old one?',
    hintB: '👣 Or find the unit rate (the price of 1, or the distance in 1 hour), then multiply it by the new amount.',
    hintC: '🗺️ Set up the proportion and use cross products: a/b = c/d means a × d = b × c.',
    guide: {
      key: 'Proportional reasoning keeps the same ratio. You can scale up or down by the same multiplier, or find the unit rate and multiply it.',
      fig: fig({k:'tape', a:{parts:[{label:'2 cups'},{label:'2 cups'}], totalLabel:'6 servings → 12 servings', caption:'scale factor 12 ÷ 6 = 2, so 2 × 2 = 4 cups', light:true}}),
      rules: [
        { h: 'SCALE FACTOR', b: 'new ÷ old · multiply every quantity by it' },
        { h: 'UNIT RATE', b: 'the amount for 1 unit · then multiply' },
        { h: 'PROPORTION', b: 'a/b = c/d → cross multiply' },
        { h: 'SAME RATIO', b: 'if one quantity doubles, the other doubles' },
        { h: 'CHECK', b: 'the ratio must stay the same' }
      ],
      steps: [
        'Write down the pair of numbers you already know, with their units, in the order the question uses them.',
        'Find the amount for one unit by dividing: the cost of one kg, the distance in one hour.',
        'That single number is the unit rate.',
        'Multiply the unit rate by the new amount.',
        'This is where most marks are won, because one multiplication answers the question.',
        'If the numbers are awkward, use the scale factor instead: divide the new amount by the old one, then multiply everything by that factor.',
        'Write the answer with its unit, then check that the ratio stayed the same.',
        'If the amount doubled, the cost must double too.',
      ],
      ex: [
        { t: '4 kg of rice costs EGP 60. Find the cost of 7 kg.', s: [
          'The pair we know is 4 kg for EGP 60.',
          'Find the unit rate: 60 ÷ 4 = EGP 15 for each kg.',
          'Multiply by the new amount: 7 × 15 = 105.',
          'Answer: EGP 105.',
          'Check the ratio: 60 ÷ 4 = 15 and 105 ÷ 7 = 15, so the ratio did not change.',
        ] },
        { t: 'A recipe for 6 people needs 3 cups. How many cups for 10 people?', s: [
          'The pair we know is 6 people for 3 cups.',
          'Find the unit rate: 3 ÷ 6 = 1/2 cup for each person.',
          'Multiply by the new amount: 10 × 1/2 = 5 cups.',
          'Or use the scale factor: 10 ÷ 6, and 3 × 10/6 = 5, the same answer.',
          'Check: 5 ÷ 10 = 1/2 and 3 ÷ 6 = 1/2, so the ratio stayed the same.',
        ] },
      ],
      try: ['5 pens cost EGP 40. Cost of 12 pens?', 'A car goes 120 km in 2 hours. How far in 5 hours?'],
      tryAns: ['EGP 96', '300 km']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var unit = ri(3, 9), n1v = ri(2, 6), n2v = ri(2, 9);
          var total1 = unit * n1v, total2 = unit * n2v;
          var ok = money(total2);
          return {
            q: n1v + ' pens cost <b>EGP ' + total1 + '</b>.<br><b>What do ' + n2v + ' pens cost?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: money(total1 + unit * (n2v - n1v) + unit), d: 'Find the price of one pen first: ' + total1 + ' ÷ ' + n1v + ' = ' + unit + ', then multiply by ' + n2v + '.' },
              { t: money(total1), d: 'That is the price of ' + n1v + ' pens, not ' + n2v + '.' },
              { t: money(n1v + n2v), d: 'Do not add the counts — the price must scale with the number of pens.' }
            ], function () { return { t: money(total2 + unit), d: 'One pen costs ' + total1 + ' ÷ ' + n1v + ' = ' + unit + ', so ' + n2v + ' pens cost ' + n2v + ' × ' + unit + ' = ' + total2 + '.' }; }),
            steps: ['Unit price: ' + total1 + ' ÷ ' + n1v + ' = EGP ' + unit, n2v + ' × ' + unit + ' = ' + total2, 'Answer: EGP ' + total2],
            fig: fig({ k: 'table', a: { head: ['Pens', 'Cost (EGP)'], rows: [[String(n1v), String(total1)], [String(n2v), '?']] } })
          };
        }
        if (kind === 2) {
          var rate = ri(20, 60), h1 = ri(2, 4), h2 = ri(3, 6);
          while (h2 === h1) h2 = ri(3, 6);
          var d1 = rate * h1, d2 = rate * h2;
          var ok2 = d2 + ' km';
          return {
            q: 'A car travels <b>' + d1 + ' km in ' + h1 + ' hours</b>.<br><b>How far does it go in ' + h2 + ' hours at the same speed?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: d1 + ' km', d: 'That is the distance for ' + h1 + ' hours. Scale to ' + h2 + ' hours.' },
              { t: (d1 + rate * (h2 - h1)) + ' km', d: 'Find the speed first: ' + d1 + ' ÷ ' + h1 + ' = ' + rate + ' km/h, then multiply by ' + h2 + '.' },
              { t: (d1 * h2) + ' km', d: 'Do not multiply the distance by the hours. Use the speed: ' + d1 + ' ÷ ' + h1 + '.' }
            ], function () { return { t: (d2 + rate) + ' km', d: 'Speed = ' + d1 + ' ÷ ' + h1 + ' = ' + rate + ' km/h, so in ' + h2 + ' h: ' + rate + ' × ' + h2 + ' = ' + d2 + '.' }; }),
            steps: ['Speed: ' + d1 + ' ÷ ' + h1 + ' = ' + rate + ' km/h', 'Distance: ' + rate + ' × ' + h2, '= ' + d2 + ' km'],
            fig: fig({ k: 'table', a: { head: ['Hours', 'km'], rows: [[String(h1), String(d1)], [String(h2), '?']] } })
          };
        }
        var serve1 = pick([4, 6, 8]), cups = pick([2, 3, 4]), serve2 = serve1 * pick([2, 3]);
        var ok3 = (cups * serve2 / serve1) + ' cups';
        return {
          q: 'A recipe for <b>' + serve1 + ' servings</b> uses <b>' + cups + ' cups</b> of flour.<br><b>How much flour for ' + serve2 + ' servings?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: (cups + (serve2 - serve1)) + ' cups', d: 'Do not add the extra servings — the amount scales by the ratio ' + serve2 + ' ÷ ' + serve1 + '.' },
            { t: cups + ' cups', d: 'That is for ' + serve1 + ' servings. More servings need more flour.' },
            { t: (cups * serve1) + ' cups', d: 'Multiply by the scale factor ' + serve2 + ' ÷ ' + serve1 + ' = ' + (serve2 / serve1) + '.' }
          ], function () { return { t: (cups * serve2 / serve1 + 1) + ' cups', d: 'Scale factor ' + serve2 + ' ÷ ' + serve1 + ' = ' + (serve2 / serve1) + ', so ' + cups + ' × ' + (serve2 / serve1) + ' = ' + (cups * serve2 / serve1) + ' cups.' }; }),
          steps: ['Scale factor: ' + serve2 + ' ÷ ' + serve1 + ' = ' + (serve2 / serve1), cups + ' × ' + (serve2 / serve1) + ' = ' + (cups * serve2 / serve1), 'Answer: ' + (cups * serve2 / serve1) + ' cups']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var T = pick([12, 18, 24, 36]), divs = [], dv;
          for (dv = 2; dv <= 12 && dv < T; dv++) { if (T % dv === 0) { divs.push(dv); } }
          var b = pick(divs), c = pick(divs);
          while (c === b) { c = pick(divs); }
          var a = T / b, ok = T / c;
          var okTxt = ok + ' workers';
          return {
            q: '<b>' + a + ' workers</b> finish a job in <b>' + b + ' days</b>. The same job must be done in <b>' + c + ' days</b> by one team working at the same rate each day.<br><b>How many workers are needed?</b>',
            ok: okTxt,
            wrong: fill3(okTxt, [
              { t: Math.max(2, Math.round(a * c / b * 10) / 10) + ' workers', d: 'More days means FEWER workers, so the answer must be smaller than ' + a + '.' },
              { t: a + ' workers', d: 'The number of days changed from ' + b + ' to ' + c + ', so the workers must change too.' },
              { t: Math.max(2, a + c - b) + ' workers', d: 'This is a proportional relationship, not a subtraction: ' + a + ' × ' + b + ' ÷ ' + c + '.' }
            ], function () { return { t: (ok + 1) + ' workers', d: 'Work is constant: ' + a + ' × ' + b + ' = ' + (a * b) + ' worker-days, so ' + (a * b) + ' ÷ ' + c + ' = ' + ok + ' workers.' }; }),
            steps: ['Total work: ' + a + ' × ' + b + ' = ' + (a * b) + ' worker-days', 'Workers needed: ' + (a * b) + ' ÷ ' + c, '= ' + ok + ' workers'],
            fig: fig({ k: 'table', a: { head: ['Workers', 'Days'], rows: [[String(a), String(b)], ['?', String(c)]] } })
          };
        }
        if (kind === 2) {
          var q1 = ri(2, 5), p1 = q1 * ri(4, 9), q2 = ri(6, 10), p2 = q2 * ri(3, 8);
          var u1 = p1 / q1, u2 = p2 / q2;
          if (Math.abs(u1 - u2) < 0.4) u2 = u1 + 2;
          var better = u1 < u2 ? 'Pack A' : 'Pack B';
          return {
            q: 'The table shows two packs of the same item.<br><b>Which pack is the better buy?</b>',
            fig: fig({ k: 'table', a: { head: ['Pack', 'Items', 'Price'], rows: [['A', String(q1), money(p1)], ['B', String(q2), money(p2)]], colw: 104 } }),
            ok: better,
            wrong: fill3(better, [
              { t: better === 'Pack A' ? 'Pack B' : 'Pack A', d: 'Compare the price of ONE item: A = ' + p1 + ' ÷ ' + q1 + ' = EGP ' + n1(u1) + ', B = ' + p2 + ' ÷ ' + q2 + ' = EGP ' + n1(u2) + '.' },
              { t: 'They cost the same per item', d: 'The unit prices are different: EGP ' + n1(u1) + ' and EGP ' + n1(u2) + '.' },
              { t: 'The pack with more items', d: 'More items is not automatically better — compare the price of one item.' }
            ], function () { return { t: 'The pack with the lower total price', d: 'Total price is not the unit price. Divide each by its number of items.' }; }),
            steps: ['Pack A unit price: ' + p1 + ' ÷ ' + q1 + ' = EGP ' + n1(u1), 'Pack B unit price: ' + p2 + ' ÷ ' + q2 + ' = EGP ' + n1(u2), 'Better buy: ' + better],
            fig: fig({ k: 'table', a: { head: ['Pack', 'Items', 'Price'], rows: [['A', String(q1), String(p1)], ['B', String(q2), String(p2)]] } })
          };
        }
        var base = pick([8, 10, 12]), cups = pick([2.5, 3.5, 1.5]), target = base * pick([1.5, 2]);
        var per = cups / base;
        var ok3 = n1(per * target) + ' cups';
        return {
          q: 'A recipe for <b>' + base + ' servings</b> needs <b>' + cups + ' cups</b>.<br><b>How many cups for ' + target + ' servings?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: n1(cups * target / base * 2) + ' cups', d: 'Find the cups per serving first: ' + cups + ' ÷ ' + base + ' = ' + n1(per) + '.' },
            { t: n1(cups + (target - base) / 2) + ' cups', d: 'This is proportional — multiply by the scale factor ' + target + ' ÷ ' + base + '.' },
            { t: cups + ' cups', d: 'That is for ' + base + ' servings, not ' + target + '.' }
          ], function () { return { t: n1(per * target + 0.5) + ' cups', d: 'Cups per serving = ' + cups + ' ÷ ' + base + ' = ' + n1(per) + ', times ' + target + ' = ' + n1(per * target) + '.' }; }),
          steps: ['Scale factor: ' + target + ' ÷ ' + base + ' = ' + n1(target / base), 'Multiply: ' + cups + ' × ' + n1(target / base) + ' = ' + n1(per * target), 'Answer: ' + n1(per * target) + ' cups'],
          fig: fig({ k: 'table', a: { head: ['Servings', 'Cups'], rows: [[String(base), String(cups)], [String(target), '?']] } })
        };
      }
    }
  });
  /* ─── 2-6 أفكار إضافية ─── */
  function t2l6A(hard) {
    var p1 = ri(6, 15), q1 = ri(3, 8), p2 = ri(3, 9), q2 = ri(2, 7);
    var ok = 'EGP ' + (p1 * q1 + p2 * q2);
    return {
      idea: 't2l6-two-items',
      q: 'A notebook costs <b>EGP ' + p1 + '</b> and a pen costs <b>EGP ' + p2 + '</b>.<br><b>What is the total cost of ' + q1 + ' notebooks and ' + q2 + ' pens?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'EGP ' + (p1 * q1 + p2), d: 'You bought ' + q2 + ' pens, not one: ' + p2 + ' × ' + q2 + '.' },
        { t: 'EGP ' + (p1 + p2), d: 'That is the cost of one of each. Multiply each price by its count.' },
        { t: 'EGP ' + ((p1 + p2) * (q1 + q2)), d: 'Multiply each item by its own count, then add: ' + p1 + ' × ' + q1 + ' + ' + p2 + ' × ' + q2 + '.' }
      ], function () { return { t: 'EGP ' + (p1 * q1 + p2 * q2 + p1), d: 'Notebooks: ' + p1 + ' × ' + q1 + ' = ' + (p1 * q1) + ', pens: ' + p2 + ' × ' + q2 + ' = ' + (p2 * q2) + '.' }; }),
      steps: ['Notebooks: ' + p1 + ' × ' + q1 + ' = ' + (p1 * q1), 'Pens: ' + p2 + ' × ' + q2 + ' = ' + (p2 * q2), 'Total = ' + (p1 * q1 + p2 * q2)]
    };
  }
  function t2l6B(hard) {
    var f = hard ? pick([2.5, 3, 4, 5]) : pick([2, 3, 4]);
    var orig = ri(4, 12), nw = n1(orig * f);
    var ok = String(orig) + ' cm';
    return {
      idea: 't2l6-reverse',
      q: 'A photo is enlarged so that every length becomes <b>' + f + ' times</b> as long.<br>The new width is <b>' + nw + ' cm</b>.<br><b>What was the original width?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n1(nw * f)) + ' cm', d: 'Enlarging multiplies, so going back DIVIDES: ' + nw + ' ÷ ' + f + '.' },
        { t: String(n1(nw - f)) + ' cm', d: 'Subtracting is not scaling. Divide by the factor ' + f + '.' },
        { t: String(n1(nw / (f + 1))) + ' cm', d: 'The factor is ' + f + ': ' + nw + ' ÷ ' + f + ' = ' + orig + '.' }
      ], function () { return { t: String(n1(nw / f + 1)) + ' cm', d: 'Original × ' + f + ' = ' + nw + ', so original = ' + nw + ' ÷ ' + f + ' = ' + orig + ' cm.' }; }),
      steps: ['original × ' + f + ' = ' + nw, 'original = ' + nw + ' ÷ ' + f, '= ' + orig + ' cm']
    };
  }
  function t2l6C(hard) {
    var s1 = pick([4, 6, 8]), c1 = pick([2, 3, 4]), s2 = s1 * pick([2, 3]);
    var c2 = n1(c1 * s2 / s1);
    var ok = String(c2) + ' cups';
    return {
      idea: 't2l6-table-scale',
      q: 'The table shows a recipe at two sizes.<br><b>How many cups are needed for the larger batch?</b>',
      fig: fig({ k: 'table', a: { head: ['Servings', 'Cups'], rows: [[String(s1), String(c1)], [String(s2), '?']], colw: 110, hi: ['1,1'] } }),
      ok: ok,
      wrong: fill3(ok, [
        { t: String(c1 + (s2 - s1)) + ' cups', d: 'Scaling multiplies: the factor is ' + s2 + ' ÷ ' + s1 + ' = ' + (s2 / s1) + '.' },
        { t: String(n1(c1 * s2)) + ' cups', d: 'Multiply by the scale factor ' + (s2 / s1) + ', not by the servings.' },
        { t: String(n1(c1 / (s2 / s1))) + ' cups', d: 'Bigger batch → MORE cups. Multiply by ' + (s2 / s1) + '.' }
      ], function () { return { t: String(n1(c2 + 1)) + ' cups', d: 'Factor = ' + s2 + ' ÷ ' + s1 + ' = ' + (s2 / s1) + ', so cups = ' + c1 + ' × ' + (s2 / s1) + ' = ' + c2 + '.' }; }),
      steps: ['Scale factor = ' + s2 + ' ÷ ' + s1 + ' = ' + (s2 / s1), 'Cups = ' + c1 + ' × ' + (s2 / s1), '= ' + c2 + ' cups']
    };
  }
  addIdeas(T2.lessons[T2.lessons.length - 1].gen, [t2l6A, t2l6B, t2l6C]);


  function LbyCode2(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }

  /* ══════════ أفكار إضافية · توبيك 2 ══════════ */
  function moreI(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function s2(n) { return (n < 0 ? '\u2212' : '') + Math.abs(n); }

  /* ---- 2-1 ---- */
  function t2n1A(hard) {
    var a = ri(2, hard ? 7 : 5), b = a + ri(1, 4), g = ri(2, hard ? 6 : 4);
    var ok = (a * g) + ' : ' + (b * g);
    return {
      idea: 't2n1-equivalent',
      q: 'Which ratio is <b>equivalent</b> to <b>' + a + ' : ' + b + '</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a * g + 1) + ' : ' + (b * g), d: 'Multiply BOTH parts by ' + g + ': ' + a + ' × ' + g + ' = ' + (a * g) + ' and ' + b + ' × ' + g + ' = ' + (b * g) + '.' },
        { t: (a + g) + ' : ' + (b + g), d: 'Adding the same number does not keep a ratio. Multiply both parts by ' + g + '.' },
        { t: (b * g) + ' : ' + (a * g), d: 'That swaps the order. ' + a + ' : ' + b + ' becomes ' + ok + '.' }
      ], function () { return { t: (a * g) + ' : ' + (b * g + 1), d: 'Both parts are multiplied by ' + g + ': ' + ok + '.' }; }),
      steps: ['Multiply both parts by the same number', a + ' × ' + g + ' = ' + (a * g) + ' and ' + b + ' × ' + g + ' = ' + (b * g), 'Answer: ' + ok]
    };
  }
  function t2n1B(hard) {
    var a = ri(2, hard ? 9 : 6), b = a + ri(1, 5), g = ri(2, hard ? 6 : 4);
    var ok = String(b * g);
    return {
      idea: 't2n1-fill-ratio',
      q: 'Fill the blank: <b>' + a + ' : ' + b + ' = ' + (a * g) + ' : ?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(a * g + 1), d: 'The first part grew ' + g + ' times, so the second grows ' + g + ' times too: ' + b + ' × ' + g + ' = ' + ok + '.' },
        { t: String(b + g), d: 'Multiply, do not add: ' + b + ' × ' + g + ' = ' + ok + '.' },
        { t: String(a * g), d: 'That is the first part. The blank is the second: ' + b + ' × ' + g + ' = ' + ok + '.' }
      ], function () { return { t: String(b * g + 1), d: b + ' × ' + g + ' = ' + ok + '.' }; }),
      steps: [a + ' became ' + (a * g) + ', so the ratio was multiplied by ' + g, b + ' × ' + g + ' = ' + ok, 'Answer: ' + ok]
    };
  }
  function t2n1C(hard) {
    var k = ri(2, hard ? 9 : 6), p = ri(3, hard ? 12 : 8);
    var ok = 'The ' + k + '-kg bag — EGP ' + p + ' per kg';
    return {
      idea: 't2n1-better-buy',
      q: 'Bag A: <b>' + k + ' kg for EGP ' + (k * p) + '</b>. Bag B: <b>' + (k + 2) + ' kg for EGP ' + ((k + 2) * (p + 1)) + '</b>.<br><b>Which is the better buy?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The ' + (k + 2) + '-kg bag — EGP ' + (p + 1) + ' per kg', d: 'EGP ' + p + ' is less than EGP ' + (p + 1) + ' per kg, so the ' + k + '-kg bag is cheaper.' },
        { t: 'They cost the same per kg', d: 'Bag A is EGP ' + (k * p) + ' ÷ ' + k + ' = EGP ' + p + ' per kg. Bag B is EGP ' + ((k + 2) * (p + 1)) + ' ÷ ' + (k + 2) + ' = EGP ' + (p + 1) + ' per kg.' },
        { t: 'The ' + (k + 2) + '-kg bag — it has more rice', d: 'More rice is not cheaper. Compare the price of 1 kg: EGP ' + p + ' against EGP ' + (p + 1) + '.' }
      ], function () { return { t: 'Bag B — EGP ' + p + ' per kg', d: 'Bag A is EGP ' + p + ' per kg, and Bag B is EGP ' + (p + 1) + ' per kg.' }; }),
      steps: ['Bag A: ' + (k * p) + ' ÷ ' + k + ' = ' + p + ' EGP per kg', 'Bag B: ' + ((k + 2) * (p + 1)) + ' ÷ ' + (k + 2) + ' = ' + (p + 1) + ' EGP per kg', 'Answer: ' + ok]
    };
  }
  function t2n1D(hard) {
    var kmh = ri(3, hard ? 9 : 7) * 10;
    if (kmh === 60) { kmh = 50; }
    var ok = kmh > 60 ? kmh + ' km per hour' : '1 km per minute';
    return {
      idea: 't2n1-compare-units',
      q: 'Which is faster: <b>' + kmh + ' km per hour</b> or <b>1 km per minute</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: kmh > 60 ? '1 km per minute' : kmh + ' km per hour', d: '1 km per minute is 60 km per hour. Compare 60 with ' + kmh + '.' },
        { t: 'They are the same speed', d: '1 km per minute = 60 km per hour, which is not ' + kmh + '.' },
        { t: 'It cannot be compared', d: 'Change minutes to hours: 1 km per minute = 60 km per hour.' }
      ], function () { return { t: '1 km per second', d: '1 km per minute = 60 km per hour, so compare 60 with ' + kmh + '.' }; }),
      steps: ['1 km per minute = 1 × 60 = 60 km per hour', 'Compare 60 with ' + kmh, 'Answer: ' + ok]
    };
  }
  function t2n1E(hard) {
    var n = ri(2, hard ? 8 : 5), m = ri(2, hard ? 5 : 3), k = m * ri(2, hard ? 6 : 4);
    var parts = (n * k) / m, ok = String(parts) + ' parts';
    return {
      idea: 't2n1-rate-extend',
      q: 'A machine makes <b>' + n + ' parts</b> in <b>' + m + ' minutes</b>.<br><b>How many parts in ' + k + ' minutes?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(n + k) + ' parts', d: 'Add minutes, do not add parts: ' + k + ' ÷ ' + m + ' = ' + (k / m) + ' groups of ' + m + ' minutes.' },
        { t: String(n * m) + ' parts', d: 'Find the rate first: ' + n + ' ÷ ' + m + ' parts per minute.' },
        { t: String(n * k) + ' parts', d: 'Divide by the minutes: ' + n + ' ÷ ' + m + ' = ' + (n / m) + ' parts per minute.' }
      ], function () { return { t: String(parts + n) + ' parts', d: n + ' ÷ ' + m + ' = ' + (n / m) + ' parts per minute, then × ' + k + ' = ' + parts + '.' }; }),
      steps: ['Rate: ' + n + ' ÷ ' + m + ' = ' + (n / m) + ' parts per minute', 'Multiply by ' + k + ' minutes: ' + (n / m) + ' × ' + k + ' = ' + parts, 'Answer: ' + ok]
    };
  }
  function t2n1F(hard) {
    var speed = pick(hard ? [4, 5, 6, 10, 12, 15] : [4, 5, 6, 10]), dist = 1;
    var mins = Math.round(dist * 60 / speed), ok = String(mins) + ' minutes';
    return {
      idea: 't2n1-time',
      q: 'A walker goes <b>' + speed + ' km per hour</b>.<br><b>How many minutes does 1 km take?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(speed) + ' minutes', d: '1 hour is 60 minutes: 60 ÷ ' + speed + ' = ' + mins + '.' },
        { t: String(60 - speed) + ' minutes', d: 'Divide 60 by ' + speed + ': ' + mins + ' minutes.' },
        { t: String(speed * 60) + ' minutes', d: 'Divide, do not multiply: 60 ÷ ' + speed + ' = ' + mins + '.' }
      ], function () { return { t: String(mins + 5) + ' minutes', d: '60 ÷ ' + speed + ' = ' + mins + ' minutes.' }; }),
      steps: ['1 hour = 60 minutes', '60 ÷ ' + speed + ' = ' + mins, 'Answer: ' + ok]
    };
  }
  moreI(LbyCode2(T2, '2-1').gen, [t2n1A, t2n1B, t2n1C, t2n1D, t2n1E, t2n1F]);

  /* ---- 2-2 ---- */
  function t2n2A(hard) {
    var a = ri(1, 3), b = ri(2, 4), c = ri(1, 3), d = ri(2, 4);
    var ok = fstr(a * d, b * c) + ((a * d) === (b * c) ? ' page per minute' : ' pages per minute');
    return {
      idea: 't2n2-frac-rate',
      q: 'A printer prints <b>' + fstr(a, b) + ' page</b> in <b>' + fstr(c, d) + ' minute</b>.<br><b>What is the rate in pages per minute?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(a * c, b * d) + ' pages per minute', d: 'Divide pages by minutes: ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a, b) + ' × ' + fstr(d, c) + '.' },
        { t: fstr(b * c, a * d) + ' pages per minute', d: 'Flip the time fraction the right way: ' + fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + fstr(a * d, b * c) + '.' },
        { t: fstr(a, b) + ' pages per minute', d: 'That ignores the time. Divide: ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c) + '.' }
      ], function () { return { t: fstr(a * d + 1, b * c) + ' pages per minute', d: fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c) + '.' }; }),
      steps: ['Rate = pages ÷ minutes', fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a, b) + ' × ' + fstr(d, c), 'Answer: ' + ok]
    };
  }
  function t2n2B(hard) {
    var p = pick([2, 3]), q = pick([4, 5]);
    var a1 = 1, b1 = 2, c1 = 1, d1 = p;      // 1/2 mile in 1/p hour → p/2 mph
    var v1 = (a1 * d1) / (b1 * c1);
    var v2 = ((a1 + 1) * d1) / (b1 * c1);     // 3/2? careful
    var ok = 'Runner A — ' + fstr(a1 * d1, b1 * c1) + ' miles per hour';
    var v2b = ((q) * 1) / 4;                  // Runner B: q/4 mile in 1/4 hour → q mph
    var fasterA = v1 > v2b;
    ok = fasterA ? 'Runner A — ' + fstr(a1 * d1, b1 * c1) + ' miles per hour' : 'Runner B — ' + q + ' miles per hour';
    return {
      idea: 't2n2-compare-frac',
      q: 'Runner A covers <b>1/2 mile</b> in <b>1/' + p + ' hour</b>. Runner B covers <b>' + q + '/4 mile</b> in <b>1/4 hour</b>.<br><b>Who is faster?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (fasterA ? 'Runner B' : 'Runner A') + ' — ' + (fasterA ? q : fstr(a1 * d1, b1 * c1)) + ' miles per hour', d: 'Runner A: 1/2 ÷ 1/' + p + ' = ' + fstr(a1 * d1, b1 * c1) + ' mph. Runner B: ' + q + '/4 ÷ 1/4 = ' + q + ' mph.' },
        { t: 'They are the same speed', d: 'Runner A is ' + fstr(a1 * d1, b1 * c1) + ' mph and Runner B is ' + q + ' mph.' },
        { t: 'Runner A — 1/2 mile per hour', d: 'Divide the distance by the time: 1/2 ÷ 1/' + p + ' = ' + fstr(a1 * d1, b1 * c1) + '.' }
      ], function () { return { t: 'Runner B — ' + q + '/4 miles per hour', d: 'Divide each distance by its time.' }; }),
      steps: ['Runner A: 1/2 ÷ 1/' + p + ' = ' + fstr(a1 * d1, b1 * c1) + ' mph', 'Runner B: ' + q + '/4 ÷ 1/4 = ' + q + ' mph', 'Answer: ' + ok]
    };
  }
  function t2n2C(hard) {
    var a = ri(1, 4), b = ri(2, 5), c = ri(1, 4), d = ri(2, 5);
    var ok = fstr(a * d, b * c);
    return {
      idea: 't2n2-complex',
      q: 'Simplify the complex fraction <b>(' + fstr(a, b) + ') / (' + fstr(c, d) + ')</b>.',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(a * c, b * d), d: 'Multiply by the reciprocal: ' + fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + ok + '.' },
        { t: fstr(b * c, a * d), d: 'Flip the bottom fraction the right way: ' + fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + ok + '.' },
        { t: fstr(a, b), d: 'The bottom fraction matters. ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + ok + '.' }
      ], function () { return { t: fstr(a * d + 1, b * c), d: fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + ok + '.' }; }),
      steps: ['A complex fraction is a division', fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a, b) + ' × ' + fstr(d, c), 'Answer: ' + ok]
    };
  }
  function t2n2D(hard) {
    var a = ri(1, 4), b = ri(2, 5), c = ri(1, 4), d = ri(2, 5);
    var ok = '(' + fstr(a, b) + ') ÷ (' + fstr(c, d) + ')';
    return {
      idea: 't2n2-expression',
      q: 'A car covers <b>' + fstr(a, b) + ' mile</b> in <b>' + fstr(c, d) + ' hour</b>.<br><b>Which expression gives the speed in miles per hour?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + fstr(a, b) + ') × (' + fstr(c, d) + ')', d: 'Speed is distance ÷ time: ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + '.' },
        { t: '(' + fstr(c, d) + ') ÷ (' + fstr(a, b) + ')', d: 'That is time ÷ distance. Speed is distance ÷ time.' },
        { t: '(' + fstr(a, b) + ') + (' + fstr(c, d) + ')', d: 'Adding does not give a rate. Divide distance by time.' }
      ], function () { return { t: '(' + fstr(b, a) + ') ÷ (' + fstr(c, d) + ')', d: 'Distance is ' + fstr(a, b) + ', so divide it by ' + fstr(c, d) + '.' }; }),
      steps: ['Speed = distance ÷ time', 'Distance = ' + fstr(a, b) + ', time = ' + fstr(c, d), 'Answer: ' + ok]
    };
  }
  function t2n2E(hard) {
    var a = ri(1, 3), b = ri(2, 4), whole = ri(1, 2), half = 2;
    var top = whole * half + 1;
    var ok = fstr(a * half, b * top) + ' cup per cup of flour';
    return {
      idea: 't2n2-per-cup',
      q: 'A recipe uses <b>' + fstr(a, b) + ' cup of milk</b> for <b>' + whole + ' 1/2 cups of flour</b>.<br><b>How much milk per cup of flour?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(a * top, b * half) + ' cup per cup of flour', d: 'Divide milk by flour: ' + fstr(a, b) + ' ÷ ' + whole + ' 1/2 = ' + fstr(a, b) + ' × 2/' + top + '.' },
        { t: fstr(a, b) + ' cup per cup of flour', d: 'That is for ' + whole + ' 1/2 cups. Divide by ' + whole + ' 1/2: ' + ok + '.' },
        { t: fstr(a, b * top) + ' cup per cup of flour', d: 'Multiply by 2/' + top + ': ' + fstr(a, b) + ' × 2/' + top + ' = ' + ok + '.' }
      ], function () { return { t: fstr(a * half + 1, b * top) + ' cup per cup of flour', d: fstr(a, b) + ' ÷ ' + top + '/2 = ' + ok + '.' }; }),
      steps: [whole + ' 1/2 = ' + top + '/2', fstr(a, b) + ' ÷ ' + top + '/2 = ' + fstr(a, b) + ' × 2/' + top, 'Answer: ' + ok]
    };
  }
  function t2n2F(hard) {
    var den = pick([4, 3, 2]), num = ri(1, den - 1), den2 = pick([8, 6, 4]);
    var ok = fstr(num * den, den2);
    return {
      idea: 't2n2-servings-frac',
      q: 'How many <b>1/' + den + '-cup</b> servings are in <b>' + fstr(num, den2) + ' cup</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(num, den2), d: 'Divide the amount by the size of one serving: ' + fstr(num, den2) + ' ÷ 1/' + den + ' = ' + ok + '.' },
        { t: fstr(num, den2 * den), d: 'Multiply by ' + den + ', do not divide: ' + fstr(num, den2) + ' × ' + den + ' = ' + ok + '.' },
        { t: String(den), d: 'One whole cup has ' + den + ' servings, but there is only ' + fstr(num, den2) + ' cup.' }
      ], function () { return { t: fstr(num * den2 + 1, den), d: fstr(num, den2) + ' × ' + den + ' = ' + ok + '.' }; }),
      steps: ['Servings = ' + fstr(num, den2) + ' ÷ 1/' + den, '= ' + fstr(num, den2) + ' × ' + den, 'Answer: ' + ok]
    };
  }
  moreI(LbyCode2(T2, '2-2').gen, [t2n2A, t2n2B, t2n2C, t2n2D, t2n2E, t2n2F]);

  /* ---- 2-2 (تكملة) ---- */
  function t2n2G(hard) {
    var a = ri(1, 4), b = ri(2, 5), c = ri(1, 4), d = ri(2, 5);
    var ok = fstr(a * d, b * c) + ' hour';
    return {
      idea: 't2n2-time',
      q: 'A train covers <b>' + fstr(a, b) + ' mile</b> at <b>' + fstr(c, d) + ' mile per hour</b>.<br><b>How long does the trip take?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: fstr(a * c, b * d) + ' hour', d: 'Time = distance ÷ speed: ' + fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c) + '.' },
        { t: fstr(b * c, a * d) + ' hour', d: 'Flip the speed fraction: ' + fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + fstr(a * d, b * c) + '.' },
        { t: fstr(c, d) + ' hour', d: 'That is the speed. Divide the distance by it: ' + fstr(a * d, b * c) + ' hour.' }
      ], function () { return { t: fstr(a * d + 1, b * c) + ' hour', d: fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c) + '.' }; }),
      steps: ['Time = distance ÷ speed', fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a, b) + ' × ' + fstr(d, c), 'Answer: ' + ok]
    };
  }
  function t2n2H(hard) {
    var a = ri(1, 4), b = ri(2, 5), d = ri(2, 5), c = ri(1, d - 1);
    var ok = 'It is bigger than ' + fstr(a, b);
    return {
      idea: 't2n2-divide-small',
      q: 'Without dividing, what happens to <b>' + fstr(a, b) + ' ÷ ' + fstr(c, d) + '</b> when ' + fstr(c, d) + ' is less than 1?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'It is smaller than ' + fstr(a, b), d: 'Dividing by a number less than 1 makes the answer bigger: ' + fstr(a, b) + ' × ' + fstr(d, c) + ' = ' + fstr(a * d, b * c) + '.' },
        { t: 'It stays the same', d: 'The answer is ' + fstr(a * d, b * c) + ', not ' + fstr(a, b) + '.' },
        { t: 'It becomes negative', d: 'Both fractions are positive, so the answer is positive: ' + fstr(a * d, b * c) + '.' }
      ], function () { return { t: 'It is smaller than 1', d: fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c) + ', which is bigger than ' + fstr(a, b) + '.' }; }),
      steps: ['Dividing by a fraction less than 1 multiplies by a number bigger than 1', fstr(a, b) + ' ÷ ' + fstr(c, d) + ' = ' + fstr(a * d, b * c), 'So the answer is bigger than ' + fstr(a, b)]
    };
  }
  moreI(LbyCode2(T2, '2-2').gen, [t2n2G, t2n2H]);

  /* ---- 2-3 ---- */
  function t2n3A(hard) {
    var a = ri(2, 5), b = a + ri(1, 4), g = ri(2, hard ? 5 : 3);
    var ok = a + '/' + b + ' and ' + (a * g) + '/' + (b * g);
    return {
      idea: 't2n3-which-pair',
      q: 'Which pair of ratios forms a <b>proportion</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + '/' + b + ' and ' + (a * g + 1) + '/' + (b * g), d: 'Cross products: ' + a + ' × ' + (b * g) + ' = ' + (a * b * g) + ' and ' + b + ' × ' + (a * g + 1) + ' = ' + (b * (a * g + 1)) + '. They are different.' },
        { t: a + '/' + b + ' and ' + (a + g) + '/' + (b + g), d: 'Adding the same number does not keep the ratio. Multiply both parts by ' + g + '.' },
        { t: a + '/' + b + ' and ' + b + '/' + a, d: 'That is the reciprocal, not a proportion with ' + a + '/' + b + '.' }
      ], function () { return { t: a + '/' + b + ' and ' + (a * g) + '/' + (b * g + 1), d: 'Both parts must be multiplied by ' + g + ': ' + ok + '.' }; }),
      steps: ['A proportion needs equal cross products', a + ' × ' + (b * g) + ' = ' + (a * b * g) + ' and ' + b + ' × ' + (a * g) + ' = ' + (a * b * g), 'Answer: ' + ok]
    };
  }
  function t2n3B(hard) {
    var a = ri(2, 5), b = a + ri(1, 4), g = ri(2, hard ? 6 : 4);
    var ok = String(a * g);
    return {
      idea: 't2n3-solve',
      q: 'Solve the proportion <b>' + a + '/' + b + ' = x/' + (b * g) + '</b>.',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(b * g), d: 'The bottom grew ' + g + ' times, so the top grows ' + g + ' times: ' + a + ' × ' + g + ' = ' + ok + '.' },
        { t: String(a + g), d: 'Multiply, do not add: ' + a + ' × ' + g + ' = ' + ok + '.' },
        { t: String(b), d: 'x is the top number. ' + a + ' × ' + g + ' = ' + ok + '.' }
      ], function () { return { t: String(a * g + 1), d: 'Cross products: ' + a + ' × ' + (b * g) + ' ÷ ' + b + ' = ' + ok + '.' }; }),
      steps: [b + ' × ' + g + ' = ' + (b * g), 'So multiply the top by ' + g + ': ' + a + ' × ' + g + ' = ' + ok, 'Answer: x = ' + ok]
    };
  }
  function t2n3C(hard) {
    var a = ri(1, 4), b = ri(2, 5), g = ri(2, hard ? 5 : 3);
    var p1 = a * (b * g), p2 = b * (a * g);
    var ok = 'Yes — the cross products are both ' + p1;
    return {
      idea: 't2n3-cross-check',
      q: 'Are <b>' + a + '/' + b + '</b> and <b>' + (a * g) + '/' + (b * g) + '</b> a proportion?<br>Check the cross products.',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — the cross products are different', d: a + ' × ' + (b * g) + ' = ' + p1 + ' and ' + b + ' × ' + (a * g) + ' = ' + p2 + '. They are equal.' },
        { t: 'No — the numbers are different', d: 'Different numbers can still be a proportion: ' + a + '/' + b + ' = ' + (a * g) + '/' + (b * g) + '.' },
        { t: 'Yes — because both fractions are less than 1', d: 'The reason is the equal cross products: ' + p1 + ' = ' + p2 + '.' }
      ], function () { return { t: 'No — only if both fractions equal 1', d: 'The cross products are ' + p1 + ' and ' + p2 + ', so they are equal.' }; }),
      steps: ['Cross products: ' + a + ' × ' + (b * g) + ' = ' + p1, 'and ' + b + ' × ' + (a * g) + ' = ' + p2, p1 + ' = ' + p2 + ', so it is a proportion']
    };
  }
  function t2n3D(hard) {
    var a = ri(2, 4), b = a + ri(1, 3), g = ri(2, hard ? 5 : 3);
    var ok = a + '/' + b + ' = ' + (a * g) + '/' + (b * g);
    return {
      idea: 't2n3-build',
      q: 'Which proportion uses the numbers <b>' + a + ', ' + b + ', ' + (a * g) + ', ' + (b * g) + '</b> correctly?',
      ok: ok,
      wrong: fill3(ok, [
        { t: a + '/' + b + ' = ' + (b * g) + '/' + (a * g), d: 'That turns the second ratio upside down. ' + a + '/' + b + ' = ' + (a * g) + '/' + (b * g) + '.' },
        { t: a + '/' + (b * g) + ' = ' + b + '/' + (a * g), d: 'Cross products: ' + a + ' × ' + (a * g) + ' and ' + b + ' × ' + (b * g) + '. They are not equal.' },
        { t: a + '/' + (a * g) + ' = ' + b + '/' + (b * g), d: 'That is not the proportion of the two ratios. Use ' + ok + '.' }
      ], function () { return { t: a + '/' + (a * g) + ' = ' + b + '/' + b, d: 'Multiply both parts of ' + a + '/' + b + ' by ' + g + ': ' + ok + '.' }; }),
      steps: ['Multiply both parts of ' + a + '/' + b + ' by the same number ' + g, a + ' × ' + g + ' = ' + (a * g) + ' and ' + b + ' × ' + g + ' = ' + (b * g), 'Answer: ' + ok]
    };
  }
  function t2n3E(hard) {
    var cm = hard ? 3.5 : 2.5, unit = ri(3, hard ? 9 : 6);
    var ok = String(cm * unit) + ' km';
    return {
      idea: 't2n3-map',
      q: 'On a map, <b>1 cm</b> stands for <b>' + unit + ' km</b>.<br><b>How many km is ' + cm + ' cm?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(cm + unit) + ' km', d: 'Multiply, do not add: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(unit) + ' km', d: 'That is 1 cm. Multiply by ' + cm + ': ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(Math.round(cm * unit / 10) * 10) + ' km', d: cm + ' × ' + unit + ' = ' + (cm * unit) + ' km.' }
      ], function () { return { t: String(cm * unit + unit) + ' km', d: cm + ' × ' + unit + ' = ' + (cm * unit) + '.' }; }),
      steps: ['1 cm = ' + unit + ' km', cm + ' × ' + unit + ' = ' + (cm * unit), 'Answer: ' + ok]
    };
  }
  function t2n3F(hard) {
    var ok = 'The cross products';
    return {
      idea: 't2n3-rule',
      q: 'In the proportion <b>a/b = c/d</b>, which two products must be equal?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'a × b and c × d', d: 'Multiply across the equal sign: a × d and b × c.' },
        { t: 'a × c and b × d', d: 'Multiply diagonally: a × d and b × c.' },
        { t: 'a + d and b + c', d: 'Sums are not used. The products a × d and b × c must be equal.' }
      ], function () { return { t: 'b × c only', d: 'Both cross products a × d and b × c must be equal.' }; }),
      steps: ['Write the proportion a/b = c/d', 'Multiply diagonally: a × d and b × c', 'They must be equal']
    };
  }
  moreI(LbyCode2(T2, '2-3').gen, [t2n3A, t2n3B, t2n3C, t2n3D, t2n3E, t2n3F]);

  /* ---- 2-4 ---- */
  function t2n4A(hard) {
    var k = ri(2, hard ? 9 : 5), x1 = ri(1, 3), x2 = x1 + 1;
    var ok = 'y = ' + k + 'x';
    return {
      idea: 't2n4-write-equation',
      q: 'A proportional table has x = ' + x1 + ' when y = ' + (k * x1) + ', and x = ' + x2 + ' when y = ' + (k * x2) + '.<br><b>What is the equation?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y = ' + k + 'x + ' + k, d: 'A proportional equation has no number added: y = kx.' },
        { t: 'y = x + ' + k, d: 'Find k = y ÷ x = ' + (k * x1) + ' ÷ ' + x1 + ' = ' + k + ', so y = ' + k + 'x.' },
        { t: 'y = ' + (k * x1) + 'x', d: 'k is y ÷ x, not the first y: ' + (k * x1) + ' ÷ ' + x1 + ' = ' + k + '.' }
      ], function () { return { t: 'y = x ÷ ' + k, d: 'k = ' + (k * x1) + ' ÷ ' + x1 + ' = ' + k + ', so y = ' + k + 'x.' }; }),
      steps: ['k = y ÷ x = ' + (k * x1) + ' ÷ ' + x1 + ' = ' + k, 'A proportional relationship is y = kx', 'Answer: ' + ok]
    };
  }
  function t2n4B(hard) {
    var k = ri(2, hard ? 9 : 5), b = ri(1, hard ? 9 : 5);
    var ok = 'No — it adds ' + b + ' to ' + k + 'x';
    return {
      idea: 't2n4-proportional-check',
      q: 'Is <b>y = ' + k + 'x + ' + b + '</b> a proportional relationship?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — it has ' + k + 'x in it', d: 'A proportional equation is exactly y = kx. The + ' + b + ' breaks it: when x = 0, y = ' + b + ', not 0.' },
        { t: 'Yes — every equation with x is proportional', d: 'When x = 0, y = ' + b + ', so the line does not pass through (0, 0).' },
        { t: 'No — because ' + k + ' is too small', d: 'The reason is the + ' + b + ': when x = 0, y = ' + b + '.' }
      ], function () { return { t: 'Yes — because the line is straight', d: 'A straight line through (0, 0) only. Here y = ' + b + ' when x = 0.' }; }),
      steps: ['Put x = 0: y = ' + k + ' × 0 + ' + b + ' = ' + b, 'A proportional line must pass through (0, 0)', 'So it is not proportional']
    };
  }
  function t2n4C(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(2, hard ? 12 : 7);
    var ok = String(k * x);
    return {
      idea: 't2n4-find-y',
      q: 'In a proportional relationship <b>y = ' + k + 'x</b>.<br><b>What is y when x = ' + x + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(k + x), d: 'Multiply, do not add: ' + k + ' × ' + x + ' = ' + (k * x) + '.' },
        { t: String(x), d: 'Multiply x by k: ' + k + ' × ' + x + ' = ' + (k * x) + '.' },
        { t: String(k), d: 'That is k. y = ' + k + ' × ' + x + ' = ' + (k * x) + '.' }
      ], function () { return { t: String(k * x + k), d: 'y = ' + k + ' × ' + x + ' = ' + (k * x) + '.' }; }),
      steps: ['y = kx', 'y = ' + k + ' × ' + x, 'Answer: ' + ok]
    };
  }
  function t2n4D(hard) {
    var k = ri(2, hard ? 9 : 5), b = ri(1, 9);
    var ok = 'y = ' + k + 'x';
    return {
      idea: 't2n4-which-equation',
      q: 'Which equation shows a <b>proportional</b> relationship?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y = ' + k + 'x + ' + b, d: 'When x = 0, y = ' + b + ', so the line misses (0, 0).' },
        { t: 'y = x + ' + b, d: 'When x = 0, y = ' + b + ', not 0.' },
        { t: 'y = ' + k + ' ÷ x', d: 'Dividing by x does not give a straight line through (0, 0).' }
      ], function () { return { t: 'y = ' + k + ' + x', d: 'Adding is not multiplying: a proportional equation is y = kx.' }; }),
      steps: ['A proportional equation has the form y = kx', 'No number is added and x is not in the bottom', 'Answer: ' + ok]
    };
  }
  function t2n4E(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(2, hard ? 12 : 7);
    var ok = String(x);
    return {
      idea: 't2n4-find-x',
      q: 'In a proportional relationship <b>y = ' + k + 'x</b>, y = ' + (k * x) + '.<br><b>What is x?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(k * x), d: 'That is y. Divide by k: ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' },
        { t: String(k), d: 'k is ' + k + '. x = ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' },
        { t: String(k * x - k), d: 'Divide, do not subtract: ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' }
      ], function () { return { t: String(x + 1), d: (k * x) + ' ÷ ' + k + ' = ' + x + '.' }; }),
      steps: ['y = kx, so x = y ÷ k', 'x = ' + (k * x) + ' ÷ ' + k, 'Answer: ' + ok]
    };
  }
  function t2n4F(hard) {
    var k = ri(2, hard ? 9 : 5);
    var ok = 'y goes up by ' + k + ' each time x goes up by 1';
    return {
      idea: 't2n4-meaning-k',
      q: 'In the equation <b>y = ' + k + 'x</b>, what does the number ' + k + ' tell you?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y goes up by 1 each time x goes up by ' + k, d: 'It is the other way: x up by 1 → y up by ' + k + '.' },
        { t: 'y is always ' + k, d: 'y changes with x. When x = 2, y = ' + (2 * k) + '.' },
        { t: 'x is ' + k + ' times y', d: 'It is y = ' + k + 'x, so y is ' + k + ' times x.' }
      ], function () { return { t: 'The line starts at ' + k, d: 'The line starts at 0. ' + k + ' is the constant of proportionality: y = ' + k + 'x.' }; }),
      steps: ['y = kx means y = ' + k + ' × x', 'When x goes up by 1, y goes up by ' + k, 'So ' + k + ' is the unit rate']
    };
  }
  moreI(LbyCode2(T2, '2-4').gen, [t2n4A, t2n4B, t2n4C, t2n4D, t2n4E, t2n4F]);

  /* ---- 2-5 ---- */
  function t2n5A(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(2, hard ? 8 : 5);
    var ok = '(' + x + ', ' + (k * x) + ')';
    return {
      idea: 't2n5-point-on-line',
      q: 'Which point is on the graph of <b>y = ' + k + 'x</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(' + x + ', ' + (k * x + 1) + ')', d: 'Check: ' + k + ' × ' + x + ' = ' + (k * x) + ', not ' + (k * x + 1) + '.' },
        { t: '(' + x + ', ' + (k + x) + ')', d: 'y = ' + k + ' × ' + x + ' = ' + (k * x) + ', not ' + (k + x) + '.' },
        { t: '(' + (k * x) + ', ' + x + ')', d: 'That swaps x and y. With x = ' + x + ', y = ' + (k * x) + '.' }
      ], function () { return { t: '(' + (x + 1) + ', ' + (k * x) + ')', d: 'y = ' + k + ' × ' + (x + 1) + ' = ' + (k * (x + 1)) + '.' }; }),
      steps: ['Put x = ' + x + ' in y = ' + k + 'x', 'y = ' + k + ' × ' + x + ' = ' + (k * x), 'Answer: ' + ok]
    };
  }
  function t2n5B(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(1, 4);
    var ok = 'Yes — every proportional graph passes through (0, 0)';
    return {
      idea: 't2n5-origin',
      q: 'A proportional graph passes through <b>(' + x + ', ' + (k * x) + ')</b>.<br><b>Does it pass through (0, 0)?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — it passes only through the one point that is marked', d: 'The line is y = ' + k + 'x. When x = 0, y = ' + k + ' × 0 = 0.' },
        { t: 'No — it passes through (0, ' + (k * x) + ')', d: 'That is the marked point. At x = 0, y = 0.' },
        { t: 'Only if the constant k happens to be exactly 1', d: 'k is ' + k + ' here, and still y = ' + k + ' × 0 = 0.' }
      ], function () { return { t: 'No — it passes through (' + x + ', 0)', d: 'At x = 0, y = ' + k + ' × 0 = 0, so the point is (0, 0).' }; }),
      steps: ['The line is y = kx with k = ' + (k * x) + ' ÷ ' + x + ' = ' + k, 'Put x = 0: y = ' + k + ' × 0 = 0', 'So the graph passes through (0, 0)']
    };
  }
  function t2n5C(hard) {
    var k1 = ri(2, hard ? 6 : 4), k2 = k1 + ri(2, hard ? 6 : 4);
    var ok = 'y = ' + k2 + 'x';
    return {
      idea: 't2n5-which-steeper',
      q: 'Which line is <b>steeper</b>: <b>y = ' + k1 + 'x</b> or <b>y = ' + k2 + 'x</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y = ' + k1 + 'x', d: 'The bigger k gives the steeper line: ' + k2 + ' > ' + k1 + '.' },
        { t: 'They are equally steep', d: 'The k values are different: ' + k1 + ' and ' + k2 + '.' },
        { t: 'It depends on the graph paper', d: 'Steepness is set by k: the bigger k is steeper.' }
      ], function () { return { t: 'y = ' + (k1 - 1) + 'x', d: 'Compare k: ' + k2 + ' is bigger than ' + k1 + '.' }; }),
      steps: ['Steepness is k', 'k = ' + k1 + ' and k = ' + k2, k2 + ' > ' + k1 + ', so y = ' + k2 + 'x is steeper']
    };
  }
  function t2n5D(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(2, hard ? 7 : 4);
    var ok = 'y = ' + k + 'x';
    return {
      idea: 't2n5-write-equation',
      q: 'A line passes through the origin and <b>(' + x + ', ' + (k * x) + ')</b>.<br><b>What is its equation?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'y = ' + k + 'x + ' + (k * x), d: 'A line through the origin has no number added.' },
        { t: 'y = ' + (k * x) + 'x', d: 'k = y ÷ x = ' + (k * x) + ' ÷ ' + x + ' = ' + k + '.' },
        { t: 'y = x + ' + k, d: 'k = ' + (k * x) + ' ÷ ' + x + ' = ' + k + ', so y = ' + k + 'x.' }
      ], function () { return { t: 'y = x ÷ ' + k, d: 'k = ' + (k * x) + ' ÷ ' + x + ' = ' + k + '.' }; }),
      steps: ['k = y ÷ x = ' + (k * x) + ' ÷ ' + x + ' = ' + k, 'A line through the origin is y = kx', 'Answer: ' + ok]
    };
  }
  function t2n5E(hard) {
    var k = ri(2, hard ? 9 : 5), x = ri(2, hard ? 9 : 5);
    var ok = String(x);
    return {
      idea: 't2n5-find-x',
      q: 'A proportional graph is <b>y = ' + k + 'x</b>.<br><b>What is x when y = ' + (k * x) + '?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(k * x), d: 'That is y. Divide by k: ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' },
        { t: String(k), d: 'k is ' + k + '. x = ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' },
        { t: String(x + k), d: 'Divide, do not add: ' + (k * x) + ' ÷ ' + k + ' = ' + x + '.' }
      ], function () { return { t: String(x + 1), d: (k * x) + ' ÷ ' + k + ' = ' + x + '.' }; }),
      steps: ['y = kx, so x = y ÷ k', 'x = ' + (k * x) + ' ÷ ' + k, 'Answer: ' + ok]
    };
  }
  function t2n5F(hard) {
    var k = ri(2, hard ? 9 : 5);
    var ok = '(0, 0), (1, ' + k + '), (2, ' + (2 * k) + ')';
    return {
      idea: 't2n5-points-set',
      q: 'Which set of points lies on a <b>proportional</b> graph?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '(0, ' + k + '), (1, ' + (2 * k) + '), (2, ' + (3 * k) + ')', d: 'At x = 0 the point must be (0, 0), not (0, ' + k + ').' },
        { t: '(1, ' + k + '), (2, ' + (k + 1) + '), (3, ' + (k + 2) + ')', d: 'y ÷ x must be the same every time. Here it changes.' },
        { t: '(0, 0), (1, ' + (k + 1) + '), (2, ' + (2 * k) + ')', d: 'Check y ÷ x: ' + (k + 1) + ' and ' + k + ' are not the same.' }
      ], function () { return { t: '(1, ' + k + '), (2, ' + (2 * k + 1) + ')', d: 'y ÷ x must be ' + k + ' every time, and the graph must include (0, 0).' }; }),
      steps: ['A proportional graph includes (0, 0)', 'y ÷ x must be the same number every time', 'Here y ÷ x = ' + k + ' each time']
    };
  }
  moreI(LbyCode2(T2, '2-5').gen, [t2n5A, t2n5B, t2n5C, t2n5D, t2n5E, t2n5F]);

  /* ---- 2-6 ---- */
  function t2n6A(hard) {
    var unit = ri(3, hard ? 12 : 8), cm = hard ? 5 : 4;
    var ok = String(cm * unit) + ' km';
    return {
      idea: 't2n6-map',
      q: 'On a map, <b>2 cm</b> stands for <b>' + (2 * unit) + ' km</b>.<br><b>How many km is ' + cm + ' cm?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(cm * unit / 2) + ' km', d: '2 cm is ' + (2 * unit) + ' km, so 1 cm is ' + unit + ' km. Then ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(cm + 2 * unit) + ' km', d: 'Multiply by the unit rate ' + unit + ' km per cm: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(2 * unit) + ' km', d: 'That is 2 cm. For ' + cm + ' cm: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' }
      ], function () { return { t: String(cm * unit + unit) + ' km', d: '1 cm = ' + unit + ' km, so ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' }; }),
      steps: ['1 cm = ' + (2 * unit) + ' ÷ 2 = ' + unit + ' km', cm + ' × ' + unit + ' = ' + (cm * unit), 'Answer: ' + ok]
    };
  }
  function t2n6B(hard) {
    var people = ri(2, hard ? 6 : 4), eggs = ri(2, hard ? 4 : 3), more = people * ri(2, hard ? 4 : 3);
    var need = (eggs * more) / people, ok = String(need) + ' eggs';
    return {
      idea: 't2n6-recipe',
      q: 'A recipe for <b>' + people + ' people</b> uses <b>' + eggs + ' eggs</b>.<br><b>How many eggs for ' + more + ' people?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(eggs + more - people) + ' eggs', d: 'Find the eggs per person: ' + eggs + ' ÷ ' + people + ' = ' + (eggs / people) + '.' },
        { t: String(eggs * people) + ' eggs', d: 'Multiply by the people: ' + eggs + ' ÷ ' + people + ' × ' + more + ' = ' + need + '.' },
        { t: String(need + eggs) + ' eggs', d: eggs + ' ÷ ' + people + ' = ' + (eggs / people) + ' eggs per person, then × ' + more + ' = ' + need + '.' }
      ], function () { return { t: String(need + 1) + ' eggs', d: eggs + ' ÷ ' + people + ' × ' + more + ' = ' + need + '.' }; }),
      steps: ['Eggs per person: ' + eggs + ' ÷ ' + people + ' = ' + (eggs / people), 'For ' + more + ' people: ' + (eggs / people) + ' × ' + more + ' = ' + need, 'Answer: ' + ok]
    };
  }
  function t2n6C(hard) {
    var w1 = ri(2, hard ? 5 : 4), h1 = w1 + ri(1, 3), w2 = w1 * ri(2, hard ? 3 : 2);
    var h2 = (h1 * w2) / w1, ok = String(h2) + ' cm';
    return {
      idea: 't2n6-enlarge',
      q: 'A photo is <b>' + w1 + ' cm wide</b> and <b>' + h1 + ' cm tall</b>. It is enlarged so the width becomes <b>' + w2 + ' cm</b>.<br><b>What is the new height?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(h1 + (w2 - w1)) + ' cm', d: 'The height grows the same number of times, not the same number of cm: ' + w2 + ' ÷ ' + w1 + ' = ' + (w2 / w1) + '.' },
        { t: String(h1) + ' cm', d: 'The height grows too. ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' },
        { t: String(w2) + ' cm', d: 'That is the new width. Height = ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' }
      ], function () { return { t: String(h2 + 1) + ' cm', d: h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' }; }),
      steps: ['Scale factor: ' + w2 + ' ÷ ' + w1 + ' = ' + (w2 / w1), 'New height: ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2, 'Answer: ' + ok]
    };
  }
  function t2n6D(hard) {
    var per = ri(4, hard ? 12 : 8), km = hard ? 250 : 200;
    var litres = (per * km) / 100, ok = String(litres) + ' litres';
    return {
      idea: 't2n6-fuel',
      q: 'A car uses <b>' + per + ' litres</b> for every <b>100 km</b>.<br><b>How many litres for ' + km + ' km?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(per + km / 100) + ' litres', d: 'Multiply the litres by the number of 100-km parts: ' + per + ' × ' + (km / 100) + ' = ' + litres + '.' },
        { t: String(per * 100) + ' litres', d: 'For ' + km + ' km: ' + per + ' × ' + (km / 100) + ' = ' + litres + '.' },
        { t: String(litres / 2) + ' litres', d: per + ' × ' + (km / 100) + ' = ' + litres + ' litres.' }
      ], function () { return { t: String(litres + per) + ' litres', d: per + ' × ' + (km / 100) + ' = ' + litres + '.' }; }),
      steps: ['How many 100-km parts: ' + km + ' ÷ 100 = ' + (km / 100), 'Litres: ' + per + ' × ' + (km / 100) + ' = ' + litres, 'Answer: ' + ok]
    };
  }
  function t2n6E(hard) {
    var n1 = ri(2, hard ? 5 : 3), p1 = n1 * ri(3, hard ? 9 : 6);
    var n2 = n1 + ri(1, 3), p2 = n2 * (p1 / n1 - 1);
    var ok = 'The ' + n2 + ' for EGP ' + p2 + ' — EGP ' + (p2 / n2) + ' each';
    return {
      idea: 't2n6-better-deal',
      q: 'Deal A: <b>' + n1 + ' for EGP ' + p1 + '</b>. Deal B: <b>' + n2 + ' for EGP ' + p2 + '</b>.<br><b>Which is the better deal?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Deal A — EGP ' + (p1 / n1) + ' each', d: 'EGP ' + (p2 / n2) + ' is less than EGP ' + (p1 / n1) + ' each.' },
        { t: 'They cost the same each', d: 'Deal A is EGP ' + (p1 / n1) + ' each and Deal B is EGP ' + (p2 / n2) + ' each.' },
        { t: 'Deal A — it has the bigger total', d: 'Compare the price of one item, not the total.' }
      ], function () { return { t: 'Deal A — because ' + n1 + ' is smaller', d: 'Compare one item: EGP ' + (p1 / n1) + ' against EGP ' + (p2 / n2) + '.' }; }),
      steps: ['Deal A: ' + p1 + ' ÷ ' + n1 + ' = EGP ' + (p1 / n1) + ' each', 'Deal B: ' + p2 + ' ÷ ' + n2 + ' = EGP ' + (p2 / n2) + ' each', 'Answer: ' + ok]
    };
  }
  function t2n6F(hard) {
    var unit = ri(2, hard ? 5 : 3), cm = hard ? 7.5 : 4.5;
    var ok = String(cm * unit) + ' m';
    return {
      idea: 't2n6-model',
      q: 'A model uses the scale <b>1 cm = ' + unit + ' m</b>.<br>A wall is <b>' + cm + ' cm</b> on the model.<br><b>How long is the real wall?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(cm / unit) + ' m', d: 'Multiply by the scale: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(cm + unit) + ' m', d: 'Multiply, do not add: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(unit) + ' m', d: 'That is 1 cm. For ' + cm + ' cm: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' }
      ], function () { return { t: String(cm * unit + unit) + ' m', d: cm + ' × ' + unit + ' = ' + (cm * unit) + ' m.' }; }),
      steps: ['1 cm = ' + unit + ' m', cm + ' × ' + unit + ' = ' + (cm * unit), 'Answer: ' + ok]
    };
  }
  moreI(LbyCode2(T2, '2-6').gen, [t2n6A, t2n6B, t2n6C, t2n6D, t2n6E, t2n6F]);

  hook();
})();
