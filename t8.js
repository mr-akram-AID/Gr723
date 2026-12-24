/* ============================================================
   AID Mathematics Academy · Grade 7 — t8.js
   Topic 8 · Geometry: Solve Problems Involving Geometry
   Lessons 8-1 → 8-9 (enVision Mathematics © 2024, Grade 7)
   Scale drawings, drawing figures, angle relationships,
   circles, cross sections, surface area and volume.
   ============================================================ */
(function () {
  'use strict';

  function hook() {
    if (!window.G7 || !G7.registerTopic) { setTimeout(hook, 100); return; }
    G7.registerTopic(T8);
  }

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function s(v) { return String(v).replace('-', '−'); }
  function n1(v) { return Math.round(v * 100) / 100; }
  /* exact-on-screen helpers: print enough decimals that the printed arithmetic is true */
  function dx(v) { return String(Math.round(v * 10000) / 10000); }
  function eqs(v) { var r = Math.round(v * 10000) / 10000; return (Math.abs(v - r) < 1e-9 ? '= ' : '\u2248 ') + String(r); }

  /* adapter: t8 lesson specs → the real G7Fig signatures */
  function fig(o) {
    if (!window.G7Fig) return '';
    var a = o.a || {}, F = G7Fig;
    if (o.k === 'angles') {
      if (a.mode === 'complement') return F.anglePair({ mode: 'comp', a: (a.a != null ? a.a + '\u00b0' : 'a'), b: 'x' });
      if (a.mode === 'supplement') return F.anglePair({ mode: 'supp', a: (a.a != null ? a.a + '\u00b0' : 'a'), b: 'x' });
      if (a.mode === 'triangle') {
        return F.angles({ kind: 'triangle', labels: [
          { x: 52, y: 170, t: (a.a != null ? a.a + '\u00b0' : '?') },
          { x: 258, y: 170, t: (a.b != null ? a.b + '\u00b0' : '?') },
          { x: 150, y: 62, t: '?' }
        ] });
      }
      return F.angles({ labels: [
        { x: 232, y: 82, t: (a.a != null ? a.a + '\u00b0' : '?') },
        { x: 88, y: 142, t: '?' }
      ] });
    }
    if (o.k === 'shape2d') {
      if (a.shape === 'triangle') {
        var L = a.labels || [];
        return F.shape2d({ kind: 'triangle', labels: { s1: L[0] || '', s2: L[1] || '', s3: L[2] || '' } });
      }
      if (a.shape === 'poly' || a.shape === 'square') {
        return F.regularPoly({ sides: a.shape === 'square' ? 4 : (a.sides || 5) });
      }
      var R = a.labels || [];
      return F.shape2d({ kind: a.shape || 'rect', labels: { w: R[0] || '', h: R[1] || '' } });
    }
    if (o.k === 'circle') {
      return F.circle({
        radius: a.r != null ? String(a.r) : null,
        diameter: a.d != null ? String(a.d) : null,
        half: !!a.half
      });
    }
    if (o.k === 'solid') {
      return F.solid({ kind: a.shape || 'prism', l: a.l, w2: a.w, h2: a.h, r: a.r, h: a.hh });
    }
    if (o.k === 'net') {
      if (a.shape === 'cube') return F.net({ w2: 78, h2: 78, d: 78, labels: { front: 'face' } });
      var l = a.l || 4, w = a.w || 3, h = a.h || 2;
      return F.net({ w2: Math.round(l * 13), h2: Math.round(h * 13), d: Math.round(w * 13),
        labels: { front: l + '×' + h, top: l + '×' + w, bottom: w + '×' + h } });
    }
    if (o.k === 'scaleMap') return F.scaleMap({ len: a.label, scale: a.scale });
    return F[o.k] ? F[o.k](a) : '';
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
    /* آخر حل: نفس أرقام الإجابة مزاحة — عشان السؤال يفضل بأربع اختيارات */
    var bump = 2;
    while (out.length < 3 && bump < 12) {
      var alt = String(ok).replace(/[0-9]+/g, function (n) { return String(parseInt(n, 10) + bump); });
      if (!seen[alt] && !seen[vkey(alt)]) { seen[alt] = 1; seen[vkey(alt)] = 1; out.push({ t: alt, d: 'The answer is ' + ok + '. Read the steps again.' }); }
      bump++;
    }
    return out;
  }

  var T8 = {
    id: 't8', num: 8, icon: '📐', color: '#80cbc4',
    title: 'Geometry',
    sub: 'Scale drawings, angles, circles, solids, surface area and volume',
    lessons: []
  };

  /* ─────────── 8-1 Solve Problems Involving Scale Drawings ─────────── */
  T8.lessons.push({
    id: 't8l1', code: '8-1', video: 'WHLGm-Za0hQ', title: 'Solve Problems Involving Scale Drawings',
    sub: 'Scale factor · finding actual lengths · choosing a scale',
    calc: true,
    hintA: '🧭 A scale drawing keeps every length in the same ratio. The scale tells you what 1 unit on the drawing stands for.',
    hintB: '👣 Multiply the drawing length by the scale to get the real length. Divide to go the other way.',
    hintC: '🗺️ Keep the units consistent — if the scale is in metres, convert the answer to metres.',
    guide: {
      key: 'A scale drawing is a smaller or larger copy of a real object. Every length is multiplied by the same scale factor.',
      rules: [
        { h: 'SCALE FACTOR', b: 'drawing length ÷ actual length' },
        { h: 'TO FIND ACTUAL', b: 'drawing length × scale' },
        { h: 'TO FIND DRAWING', b: 'actual length ÷ scale' },
        { h: 'UNITS', b: '1 cm : 2 m means 1 cm on paper = 2 m in real life' },
        { h: 'CHECK', b: 'every length changes by the same factor' }
      ],
      steps: [
        'Write the scale as a sentence first: 1 cm on the drawing stands for 3 m in real life.',
        'Say it out loud, because the whole lesson is that one ratio.',
        'Decide which way you are going.',
        'From the drawing to the real object you multiply; from the real object back to the drawing you divide.',
        'Multiply or divide by the scale number, one step, and write down the number you get.',
        'Put the unit on the answer and check it matches the scale: if the scale is in metres, the answer is in metres, not centimetres.',
        'Check the answer is sensible.',
        'The real object must be bigger than the drawing, so a real length smaller than the drawing means the wrong operation was used.',
      ],
      ex: [
        { t: 'A scale drawing uses 1 cm : 3 m. A wall is 7 cm on the drawing.', s: [
          'The scale says 1 cm on paper stands for 3 m in real life.',
          'We are going from the drawing to the real wall, so multiply: 7 × 3.',
          '7 × 3 = 21.',
          'Answer: the wall is 21 m long, in metres, because the scale is in metres.',
          'Check: 21 m is much bigger than 7 cm, which is what we expect for a scale drawing.',
        ] },
        { t: 'A 45 m field drawn at 1 cm : 5 m.', s: [
          'The scale says 1 cm on paper stands for 5 m in real life.',
          'We are going from the real field to the drawing, so divide: 45 ÷ 5.',
          '45 ÷ 5 = 9.',
          'Answer: the field is 9 cm on the drawing.',
          'Check: 9 cm is much smaller than 45 m, which is what a scale drawing must be.',
        ] },
      ],
      try: ['Scale 1 cm : 4 m, drawing 6 cm. Actual length?', 'A 60 m building at 1 cm : 10 m. Drawing length?'],
      tryAns: ['24 m', '6 cm']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var k = pick([2, 3, 4, 5]), d = ri(3, 9);
          var ok = String(d * k);
          return {
            q: 'A scale drawing uses the scale <b>1 cm : ' + k + ' m</b>. A room measures <b>' + d + ' cm</b> on the drawing.<br><b>What is the real length?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: String(d + k), d: 'Adding is not scaling. Every 1 cm stands for ' + k + ' m, so multiply.' },
              { t: String(d), d: 'That is the drawing length. The real room is bigger.' },
              { t: String(Math.round(d / k * 100) / 100), d: 'Dividing goes the wrong way. To find the real length, multiply.' }
            ], function () { return { t: String(d * k + k), d: d + ' × ' + k + ' = ' + (d * k) + ' m.' }; }),
            steps: ['Scale: 1 cm = ' + k + ' m', 'Drawing: ' + d + ' cm', d + ' × ' + k + ' = ' + (d * k) + ' m'],
            fig: fig({ k: 'scaleMap', a: { label: d + ' cm', scale: '1 cm : ' + k + ' m' } })
          };
        }
        if (kind === 2) {
          var k2 = pick([2, 5, 10]), real = pick([20, 30, 40, 50, 60]);
          var ok2 = String(real / k2);
          return {
            q: 'A building is <b>' + real + ' m</b> long. A scale drawing uses <b>1 cm : ' + k2 + ' m</b>.<br><b>How long is the building on the drawing?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: String(real * k2), d: 'Multiplying makes the drawing bigger than the building. Divide by the scale.' },
              { t: String(real), d: 'That is the real length. The drawing is smaller.' },
              { t: String(real - k2), d: 'Subtracting is not scaling. Divide the real length by ' + k2 + '.' }
            ], function () { return { t: String(real / k2 + 1), d: real + ' ÷ ' + k2 + ' = ' + (real / k2) + ' cm.' }; }),
            steps: ['Scale: 1 cm = ' + k2 + ' m', 'Real length: ' + real + ' m', real + ' ÷ ' + k2 + ' = ' + (real / k2) + ' cm'],
            fig: fig({ k: 'scaleMap', a: { label: '?', scale: '1 cm : ' + k2 + ' m' } })
          };
        }
        var a = pick([3, 4, 6]), b = a * pick([2, 3]);
        var f = b / a;
        var ok3 = String(f);
        return {
          q: 'Drawing 3 cm by ' + a + ' cm; real life 9 cm by ' + b + ' cm.<br><b>Scale factor (real ÷ drawing)?</b>',
          ok: '3',
          wrong: [
            { t: '2', d: 'Check: 9 ÷ 3 = 3 and ' + b + ' ÷ ' + a + ' = ' + f + '. The factor is the same for both sides.' },
            { t: '6', d: 'That is the difference of the first sides. Scale factor is a ratio, not a difference.' },
            { t: '1/3', d: 'That is drawing ÷ real. The question asks real ÷ drawing.' }
          ],
          steps: ['9 ÷ 3 = 3', b + ' ÷ ' + a + ' = ' + f, 'Scale factor = 3 (the drawing is 1/3 of real size)'],
          fig: fig({ k: 'shape2d', a: { shape: 'rect', labels: ['3 cm', a + ' cm'] } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var k = pick([1.5, 2.5, 3.5]), d = ri(4, 9);
          var real = n1(d * k);
          return {
            q: 'Map scale <b>1 cm : ' + k + ' km</b>. Two towns are <b>' + d + ' cm</b> apart.<br><b>How far apart in real life?</b>',
            ok: s(real) + ' km',
            wrong: fill3(s(real) + ' km', [
              { t: s(d) + ' km', d: 'That is the map distance. Multiply by ' + k + '.' },
              { t: s(n1(d / k)) + ' km', d: 'Dividing goes the wrong way. Each 1 cm is ' + k + ' km, so multiply.' },
              { t: s(n1(d + k)) + ' km', d: 'Adding is not scaling. Multiply the map distance by ' + k + '.' }
            ], function () { return { t: s(n1(real + k)) + ' km', d: d + ' × ' + k + ' = ' + real + ' km.' }; }),
            steps: ['Scale: 1 cm = ' + k + ' km', 'Map distance: ' + d + ' cm', d + ' × ' + k + ' = ' + real + ' km']
          };
        }
        if (kind === 2) {
          var d1 = ri(3, 8), k1 = pick([4, 5, 6]);
          var tot = d1 * k1;
          return {
            q: 'A garden is <b>' + tot + ' m</b> long. On a drawing it is <b>' + d1 + ' cm</b> long.<br><b>What scale is the drawing using?</b>',
            ok: '1 cm : ' + k1 + ' m',
            wrong: fill3('1 cm : ' + k1 + ' m', [
              { t: '1 cm : ' + (tot) + ' m', d: 'The scale is per 1 cm, not for the whole drawing. Divide ' + tot + ' by ' + d1 + '.' },
              { t: '1 cm : ' + (d1) + ' m', d: 'That is the drawing length, not what 1 cm stands for.' },
              { t: '1 cm : ' + (tot - d1) + ' m', d: 'The scale is a ratio: ' + tot + ' ÷ ' + d1 + '.' }
            ], function () { return { t: '1 cm : ' + (k1 + 1) + ' m', d: tot + ' m ÷ ' + d1 + ' cm = ' + k1 + ' m per cm.' }; }),
            steps: ['Real length ÷ drawing length = ' + tot + ' ÷ ' + d1, '= ' + k1, 'Scale: 1 cm : ' + k1 + ' m']
          };
        }
        var k3 = pick([2, 3, 4]), dw = ri(4, 8), dh = ri(3, 6);
        return {
          q: 'On a drawing, ' + dw + ' cm by ' + dh + ' cm, scale <b>1 cm : ' + k3 + ' m</b>.<br><b>Real perimeter?</b>',
          ok: s(2 * (dw + dh) * k3) + ' m',
          wrong: fill3(s(2 * (dw + dh) * k3) + ' m', [
            { t: s((dw + dh) * k3) + ' m', d: 'That is half the perimeter. A rectangle has two of each side.' },
            { t: s(2 * (dw + dh)) + ' m', d: 'That is the perimeter on the drawing. Multiply by the scale.' },
            { t: s(dw * dh * k3) + ' m', d: 'Multiplying two sides gives area, not perimeter.' }
          ], function () { return { t: s(2 * (dw + dh) * k3 + k3) + ' m', d: 'Perimeter on drawing = 2(' + dw + ' + ' + dh + ') = ' + 2 * (dw + dh) + ' cm, then × ' + k3 + '.' }; }),
          steps: ['Drawing perimeter = 2(' + dw + ' + ' + dh + ') = ' + 2 * (dw + dh) + ' cm', 'Real perimeter = ' + 2 * (dw + dh) + ' × ' + k3, '= ' + (2 * (dw + dh) * k3) + ' m'],
          fig: fig({ k: 'shape2d', a: { shape: 'rect', labels: [dw + ' cm', dh + ' cm'] } })
        };
      }
    }
  });

  /* ─────────── 8-2 Draw Geometric Figures ─────────── */
  T8.lessons.push({
    id: 't8l2', code: '8-2', video: 'zr_KKd9aSpk', title: 'Draw Geometric Figures',
    sub: 'Triangles and quadrilaterals from given conditions',
    calc: false,
    hintA: '🧭 A figure is described by its sides and angles. Follow the conditions one at a time.',
    hintB: '👣 If the given conditions fit more than one figure, the figure is not unique.',
    hintC: '🗺️ Three angles of a triangle always add to 180°, and four angles of a quadrilateral add to 360°.',
    guide: {
      key: 'A figure is described by its side lengths and angle measures. Some conditions give exactly one figure, some give more than one, and some give none.',
      rules: [
        { h: 'TRIANGLE ANGLES', b: 'add to 180°' },
        { h: 'QUADRILATERAL ANGLES', b: 'add to 360°' },
        { h: 'EQUILATERAL', b: '3 equal sides, 3 angles of 60°' },
        { h: 'ISOSCELES', b: '2 equal sides, 2 equal angles' },
        { h: 'NOT UNIQUE', b: 'several figures fit the same conditions' }
      ],
      steps: [
        'Write down every condition the figure must meet: each side length and each angle, one under the other.',
        'Use the angle sums before you draw anything.',
        'Three angles of a triangle add to 180, and four angles of a quadrilateral add to 360.',
        'Find the missing angle by adding the ones you know and subtracting from the total.',
        'Sketch the figure and mark each condition on it, so you can see whether every one is used.',
        'If two different sketches both meet every condition, the figure is not unique, and the answer should say so.',
        'Check the finished figure against the list, because a missed condition is the most common mistake here.',
      ],
      ex: [
        { t: 'A triangle has angles 40° and 65°. Find the third.', s: [
          'The three angles of a triangle add to 180°.',
          'Add the two angles we know: 40 + 65 = 105.',
          'Subtract from 180: 180 − 105 = 75.',
          'Answer: the third angle is 75°.',
          'Check: 40 + 65 + 75 = 180, so the three angles fit exactly.',
        ] },
        { t: 'A quadrilateral has angles 90°, 90°, 120°. Find the fourth.', s: [
          'The four angles of a quadrilateral add to 360°.',
          'Add the three angles we know: 90 + 90 = 180, then 180 + 120 = 300.',
          'Subtract from 360: 360 − 300 = 60.',
          'Answer: the fourth angle is 60°.',
          'Check: 90 + 90 + 120 + 60 = 360, so the four angles fit exactly.',
        ] },
      ],
      try: ['Triangle with angles 55° and 70° — third angle?', 'Quadrilateral with 100°, 80°, 95° — fourth angle?'],
      tryAns: ['55°', '85°']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(30, 80), b = ri(30, 80);
          if (a + b > 150) b = 150 - a;
          var c = 180 - a - b;
          var ok = c + '°';
          return {
            q: 'Two angles of a triangle measure <b>' + a + '°</b> and <b>' + b + '°</b>.<br><b>What is the third angle?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: (180 - a) + '°', d: 'That subtracts only the first angle. Subtract both known angles from 180.' },
              { t: (a + b) + '°', d: 'That is the sum of the two known angles, not the third one.' },
              { t: (360 - a - b) + '°', d: '360° is for a quadrilateral. A triangle adds to 180°.' }
            ], function () { return { t: (c + 10) + '°', d: '180 − ' + a + ' − ' + b + ' = ' + c + '.' }; }),
            steps: ['The three angles add to 180°', a + ' + ' + b + ' = ' + (a + b), '180 − ' + (a + b) + ' = ' + c + '°'],
            fig: fig({ k: 'angles', a: { a: a, b: b, mode: 'triangle' } })
          };
        }
        if (kind === 2) {
          var ok2 = 'No — the angles fix the shape, but not the size';
          return {
            q: 'A triangle is drawn with all three angles measuring 60°.<br><b>Is the figure unique?</b>',
            ok: ok2,
            wrong: [
              { t: 'Yes — three equal angles fix one triangle', d: 'Equal angles make every such triangle equilateral, but a small one and a big one are different triangles. The angles fix the shape only.' },
              { t: 'Yes — but only if one side is given', d: 'That is the point: with no side given, the size is free, so the figure is not unique.' },
              { t: 'No — the angles add to 90°', d: 'Three angles of 60° add to 180°, which is correct for a triangle. The angles are fine; the size is what is missing.' }
            ],
            steps: ['Each angle is 60°', '60 + 60 + 60 = 180° ✓ so the angles are valid', 'Equal angles → equal sides → every such triangle is equilateral', 'But nothing fixes the side length, so a 2 cm one and a 9 cm one both fit', 'Not unique: the angles fix the shape, not the size'],
            fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: ['60°', '60°', '60°'] } })
          };
        }
        var q1 = ri(70, 110), q2 = ri(60, 100), q3 = ri(70, 110);
        if (q1 + q2 + q3 > 350) q3 = 350 - q1 - q2;
        var q4 = 360 - q1 - q2 - q3;
        var ok3 = q4 + '°';
        return {
          q: 'Three angles of a quadrilateral measure <b>' + q1 + '°, ' + q2 + '°</b> and <b>' + q3 + '°</b>.<br><b>What is the fourth angle?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: (180 - q1 - q2 - q3) + '°', d: 'A quadrilateral adds to 360°, not 180°.' },
            { t: (q1 + q2 + q3) + '°', d: 'That is the sum of the known angles. Subtract it from 360.' },
            { t: (360 - q1 - q2) + '°', d: 'All three known angles must be subtracted.' }
          ], function () { return { t: (q4 + 5) + '°', d: '360 − ' + (q1 + q2 + q3) + ' = ' + q4 + '.' }; }),
          steps: ['Four angles add to 360°', q1 + ' + ' + q2 + ' + ' + q3 + ' = ' + (q1 + q2 + q3), '360 − ' + (q1 + q2 + q3) + ' = ' + q4 + '°']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var n = pick([3, 4, 5, 6, 8]);
          var ang = 360 / n;
          var ok = ang + '°';
          return {
            q: 'A regular polygon has <b>' + n + ' equal sides</b>.<br><b>It is drawn by joining the centre to each vertex, which makes ' + n + ' equal triangles. What is the angle at the centre of each triangle?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: (180 - ang) + '°', d: 'That is an interior angle of the polygon: 180 − ' + ang + ' = ' + (180 - ang) + '°.' },
              { t: Math.round(180 / n) + '°', d: 'A full turn is 360°: divide 360 by ' + n + ', not 180.' },
              { t: (360 / n * 2) + '°', d: 'One full turn is 360°, so each exterior angle is 360 ÷ ' + n + ' = ' + ang + '°.' }
            ], function () { return { t: (ang + 10) + '°', d: '360 ÷ ' + n + ' = ' + ang + '°.' }; }),
            steps: ['The ' + n + ' triangles meet at the centre', 'The angles there make one full turn: 360°', 'Each one is 360 ÷ ' + n + ' = ' + ang + '°'],
            fig: fig({ k: 'shape2d', a: { shape: n === 3 ? 'triangle' : (n === 4 ? 'square' : 'poly'), sides: n } })
          };
        }
        if (kind === 2) {
          var ok2 = 'No — more than one triangle fits';
          return {
            q: 'A triangle is drawn with sides 4 cm, 5 cm and 6 cm.<br><b>Is exactly one triangle possible?</b>',
            ok: 'Yes — three side lengths fix one triangle',
            wrong: [
              { t: 'No — more than one triangle fits', d: 'Three side lengths that satisfy the triangle inequality fix exactly one triangle (SSS).' },
              { t: 'No — you need at least one angle', d: 'Three sides are enough: side-side-side determines the triangle.' },
              { t: 'Yes — but only if the angles are given too', d: 'The sides alone are enough; the angles follow from them.' }
            ],
            steps: ['Check the triangle inequality: 4 + 5 > 6 ✓', 'Three side lengths (SSS) fix one triangle', 'Exactly one triangle'],
            fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: ['4 cm', '5 cm', '6 cm'] } })
          };
        }
        var a2 = ri(30, 70);
        var c2 = 180 - 2 * a2;
        return {
          q: 'In an isosceles triangle the two equal angles are <b>' + a2 + '°</b> each.<br><b>What is the third angle?</b>',
          ok: c2 + '°',
          wrong: fill3(c2 + '°', [
            { t: (180 - a2) + '°', d: 'Both equal angles must be subtracted, not just one.' },
            { t: (a2 * 2) + '°', d: 'That is the sum of the two equal angles.' },
            { t: (360 - a2 * 2) + '°', d: 'A triangle adds to 180°, not 360°.' }
          ], function () { return { t: (c2 + 8) + '°', d: 'The two equal angles take ' + (a2 * 2) + '°, so the third is 180 − ' + (a2 * 2) + ' = ' + c2 + '°.' }; }),
          steps: ['Two equal angles: ' + a2 + '° each', 'Sum: ' + (a2 * 2) + '°', 'Third angle: 180 − ' + (a2 * 2) + ' = ' + c2 + '°'],
          fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: [a2 + '°', a2 + '°', '?'] } })
        };
      }
    }
  });

  /* ─────────── 8-3 Draw Triangles with Given Conditions ─────────── */
  T8.lessons.push({
    id: 't8l3', code: '8-3', video: '5zH1ClbU-EU', title: 'Draw Triangles with Given Conditions',
    sub: 'SSS · SAS · ASA · the triangle inequality',
    calc: false,
    hintA: '🧭 Any two sides of a triangle together must be longer than the third side.',
    hintB: '👣 SSS (three sides), SAS (two sides and the angle between them) and ASA (two angles and the side between them) each give exactly one triangle.',
    hintC: '🗺️ If the two shorter sides do not add up to more than the longest side, no triangle exists.',
    guide: {
      key: 'Three conditions fix a triangle: SSS (three sides), SAS (two sides and the angle between them), or ASA (two angles and the side between them).',
      rules: [
        { h: 'TRIANGLE INEQUALITY', b: 'a + b > c for every pair' },
        { h: 'SSS', b: 'one triangle' },
        { h: 'SAS', b: 'one triangle' },
        { h: 'ASA', b: 'one triangle' },
        { h: 'NO TRIANGLE', b: 'when the two shorter sides do not reach across the longest' }
      ],
      steps: [
        'Order the three side lengths from shortest to longest, because the test only needs the two shorter ones.',
        'Add the two shorter sides together.',
        'Compare that sum with the longest side.',
        'If the sum is greater, a triangle can be drawn; if it is equal or less, no triangle exists.',
        'Say which case you have and why, using the numbers: 3 + 4 = 7, and 7 is less than 8, so no triangle.',
        'If a triangle does exist, the three sides fix it completely, so there is exactly one triangle with those lengths.',
      ],
      ex: [
        { t: 'Can 3 cm, 4 cm, 8 cm form a triangle?', s: [
          'Order the sides: 3, 4 and 8, so the longest is 8.',
          'Add the two shorter sides: 3 + 4 = 7.',
          'Compare with the longest: 7 is less than 8.',
          'The two shorter sides cannot reach across the longest one, so no triangle can be drawn.',
          'Answer: no triangle.',
        ] },
        { t: 'Can 5 cm, 6 cm, 9 cm form a triangle?', s: [
          'Order the sides: 5, 6 and 9, so the longest is 9.',
          'Add the two shorter sides: 5 + 6 = 11.',
          'Compare with the longest: 11 is greater than 9.',
          'The two shorter sides do reach across the longest one, so a triangle can be drawn.',
          'Answer: yes, and exactly one triangle, because three sides fix the shape completely.',
        ] },
      ],
      try: ['Can 2 cm, 7 cm, 7 cm form a triangle?', 'Can 4 cm, 5 cm, 9 cm form a triangle?'],
      tryAns: ['Yes (2 + 7 > 7)', 'No (4 + 5 = 9, not greater)']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 6), b = ri(3, 7), c = ri(a + b - 2, a + b + 4);
          var works = (a + b) > c;
          var ok = works ? 'Yes — a triangle is possible' : 'No — no triangle is possible';
          return {
            idea: 't8l3-ineq',
            q: 'Can a triangle have sides <b>' + a + ' cm, ' + b + ' cm and ' + c + ' cm</b>?',
            ok: ok,
            wrong: fill3(ok, [
              { t: works ? 'No — no triangle is possible' : 'Yes — a triangle is possible', d: works ? 'Check: ' + a + ' + ' + b + ' = ' + (a + b) + ', which is greater than ' + c + '. That is enough.' : 'Check: ' + a + ' + ' + b + ' = ' + (a + b) + ', which is not greater than ' + c + '. The short sides cannot reach.' },
              { t: 'Only if the angles are given', d: 'The triangle inequality uses the sides only.' },
              { t: 'Only if all three sides are equal', d: 'Sides may be different as long as the two shorter ones add to more than the longest.' }
            ], function () { return { t: works ? 'No — one side is too long' : 'Yes — the sides fit', d: 'Add the two shorter sides and compare with the longest.' }; }),
            steps: ['Two shorter sides: ' + Math.min(a, b) + ' + ' + Math.min(Math.max(a, b), c), 'Sum = ' + (a + b), 'Compare with ' + c + ': ' + (a + b) + (works ? ' > ' : ' ≤ ') + c, works ? 'Triangle possible' : 'No triangle'],
            fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: [a + ' cm', b + ' cm', c + ' cm'] } })
          };
        }
        if (kind === 2) {
          var sg = pick([[5, 7, 50], [4, 6, 40], [6, 8, 35], [3, 7, 60], [5, 9, 45], [8, 10, 30], [7, 11, 25], [6, 9, 55]]);
          var s1 = sg[0], s2 = sg[1], ang = sg[2];
          return {
            idea: 't8l3-sas-count',
            q: 'Two sides <b>' + s1 + ' cm</b> and <b>' + s2 + ' cm</b>, with <b>' + ang + '°</b> between them.<br><b>How many different triangles fit?</b>',
            ok: 'Exactly one triangle',
            wrong: [
              { t: 'Exactly two triangles', d: 'Two sides and the INCLUDED angle (SAS) fix one triangle.' },
              { t: 'No triangle at all', d: s1 + ' + ' + s2 + ' is greater than any third side these two can close, so a triangle exists.' },
              { t: 'Infinitely many triangles', d: 'The included angle is fixed, so the third side is fixed too.' }
            ],
            steps: ['Two sides and the angle between them is SAS', 'SAS fixes exactly one triangle', 'Answer: exactly one'],
            fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: [s1 + ' cm', s2 + ' cm', ang + '°'] } })
          };
        }
        var p = ri(3, 6), q = ri(4, 8);
        var ok3 = 'Any length between ' + Math.abs(p - q) + ' and ' + (p + q);
        return {
          idea: 't8l3-range',
          q: 'Two sides of a triangle are <b>' + p + ' cm</b> and <b>' + q + ' cm</b>.<br><b>What lengths can the third side have?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: 'Any length less than ' + (p + q), d: 'It must also be longer than the difference ' + Math.abs(p - q) + ', or the short sides cannot meet.' },
            { t: 'Any length greater than ' + Math.abs(p - q), d: 'It must also be shorter than the sum ' + (p + q) + '.' },
            { t: 'Exactly ' + (p + q) + ' cm', d: 'At exactly the sum the sides lie flat and make no triangle.' }
          ], function () { return { t: 'Any length at all', d: 'Between the difference and the sum: ' + Math.abs(p - q) + ' < x < ' + (p + q) + '.' }; }),
          steps: ['Sum: ' + p + ' + ' + q + ' = ' + (p + q), 'Difference: ' + Math.abs(p - q), 'The third side is between them']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(2, 5), b = ri(3, 6);
          var c = a + b;
          var ok = 'No — ' + a + ' + ' + b + ' = ' + c + ', which is not greater';
          return {
            idea: 't8l3-flat',
            q: 'A student tries to draw a triangle with sides <b>' + a + ' cm, ' + b + ' cm and ' + c + ' cm</b>.<br><b>What happens?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: 'Yes — exactly one triangle fits', d: a + ' + ' + b + ' = ' + c + ' exactly. The sides lie flat, so no triangle forms.' },
              { t: 'Yes — but only a right triangle', d: 'The sides do not even meet to make a triangle.' },
              { t: 'No — because all sides must be equal', d: 'Unequal sides are fine; the problem is the sum.' }
            ], function () { return { t: 'Yes — two triangles', d: 'The two shorter sides add to exactly ' + c + ', so no triangle can form.' }; }),
            steps: ['Two shorter sides: ' + a + ' + ' + b + ' = ' + c, 'The longest side is ' + c, 'The sum must be GREATER than the longest side', 'No triangle'],
            fig: fig({ k: 'shape2d', a: { shape: 'triangle', labels: [a + ' cm', b + ' cm', c + ' cm'] } })
          };
        }
        if (kind === 2) {
          var which = ri(1, 3), cond, qtxt;
          if (which === 1) {
            var a1 = pick([35, 40, 45, 50, 55]), a2 = pick([55, 60, 65, 70]), sd = ri(4, 9);
            cond = 'ASA — two angles and the side between them';
            qtxt = 'A triangle has angles <b>' + a1 + '°</b> and <b>' + a2 + '°</b> with the <b>' + sd + ' cm</b> side between them.';
          } else if (which === 2) {
            var p1 = ri(5, 9), p2 = ri(6, 11), ag = pick([30, 35, 40, 45, 50, 60]);
            cond = 'SAS — two sides and the included angle';
            qtxt = 'A triangle has sides <b>' + p1 + ' cm</b> and <b>' + p2 + ' cm</b> with the <b>' + ag + '°</b> angle between them.';
          } else {
            var x1 = ri(3, 6), y1 = ri(4, 7), z1 = ri(5, 9);
            cond = 'SSS — three sides';
            qtxt = 'A triangle has sides <b>' + x1 + ' cm</b>, <b>' + y1 + ' cm</b> and <b>' + z1 + ' cm</b>.';
          }
          return {
            idea: 't8l3-identify',
            q: qtxt + '<br><b>Which condition is given?</b>',
            ok: cond,
            wrong: fill3(cond, [
              { t: 'SSS — three sides', d: 'SSS needs all three sides given.' },
              { t: 'SAS — two sides and the included angle', d: 'SAS needs two sides and the angle between them.' },
              { t: 'ASA — two angles and the side between them', d: 'ASA needs two angles and the side joining them.' },
              { t: 'SSA — two sides and a non-included angle', d: 'In SSA the angle is not between the two given sides.' }
            ], function () { return { t: 'AAA — three angles', d: 'Three angles fix the shape but not the size. The parts given here are ' + cond + '.' }; }),
            steps: ['The parts given are ' + cond, 'The name of a condition lists the parts that are given', 'Answer: ' + cond]
          };
        }
        var x = ri(3, 8);
        var ok3 = 'Between 0 cm and ' + (2 * x) + ' cm';
        return {
          idea: 't8l3-isosceles-range',
          q: 'Two sides of a triangle are both <b>' + x + ' cm</b>.<br><b>What lengths can the third side have?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: 'Less than ' + x + ' cm', d: 'The third side may be longer than ' + x + ' cm — up to ' + (2 * x) + ' cm.' },
            { t: 'Exactly ' + x + ' cm', d: 'That makes an equilateral triangle, but other lengths also work.' },
            { t: 'Any length greater than 0', d: 'It must also be less than ' + (2 * x) + ' cm, or the two equal sides cannot reach.' }
          ], function () { return { t: 'Less than ' + (2 * x) + ' cm', d: 'The third side must be shorter than the sum ' + x + ' + ' + x + ' = ' + (2 * x) + ' cm, and longer than 0.' }; }),
          steps: ['Two equal sides: ' + x + ' and ' + x, 'Sum: ' + x + ' + ' + x + ' = ' + (2 * x), 'Third side must be shorter than ' + (2 * x) + ' cm and longer than 0']
        };
      }
    }
  });

  /* ─────────── 8-4 Solve Problems Using Angle Relationships ─────────── */
  T8.lessons.push({
    id: 't8l4', code: '8-4', video: 'KrZ75mASqtg', title: 'Solve Problems Using Angle Relationships',
    sub: 'Complementary · supplementary · vertical · adjacent angles',
    calc: false,
    hintA: '🧭 Complementary angles add to 90°. Supplementary angles add to 180°.',
    hintB: '👣 Vertical angles are opposite each other and always equal.',
    hintC: '🗺️ Set up an equation: x + the given angle = 90 or 180.',
    guide: {
      key: 'Complementary angles add to 90°. Supplementary angles add to 180°. Vertical angles are opposite each other and equal.',
      rules: [
        { h: 'COMPLEMENTARY', b: 'add to 90°' },
        { h: 'SUPPLEMENTARY', b: 'add to 180°' },
        { h: 'VERTICAL', b: 'equal angles, opposite each other' },
        { h: 'ADJACENT', b: 'share a side and a vertex' },
        { h: 'EQUATION', b: 'x + given = 90 (or 180)' }
      ],
      steps: [
        'Look at how the two angles are placed before doing any arithmetic, because the position tells you which rule applies.',
        'If the two angles sit side by side and make a right angle, they are complementary and they add to 90.',
        'If they sit side by side and make a straight line, they are supplementary and they add to 180.',
        'If they are opposite each other where two lines cross, they are vertical, so they are equal and there is nothing to subtract.',
        'Write it as an equation with the unknown: x + 35 = 90, then subtract to find x.',
        'Check by adding your answer to the angle you were given: the total must be 90 or 180.',
      ],
      ex: [
        { t: 'Two angles are complementary. One is 35°.', s: [
          'Complementary means the two angles sit together and make a right angle, so they add to 90°.',
          'Write the equation with the unknown angle: x + 35 = 90.',
          'Subtract 35 from both sides: x = 90 − 35.',
          'x = 55, so the other angle is 55°.',
          'Check: 55 + 35 = 90, which is a right angle.',
        ] },
        { t: 'Two lines cross. One angle is 120°.', s: [
          'When two lines cross, the angles opposite each other are vertical, so they are equal.',
          'The angle opposite the 120° angle is also 120°.',
          'The other two angles sit next to the 120° angle on a straight line, so each is 180 − 120.',
          '180 − 120 = 60, so those two angles are 60° each.',
          'Check: 120 + 60 = 180, and the four angles add to 120 + 60 + 120 + 60 = 360, which is a full turn.',
        ] },
      ],
      try: ['Complement of 62°?', 'Supplement of 115°?'],
      tryAns: ['28°', '65°']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(15, 75);
          var ok = (90 - a) + '°';
          return {
            q: 'Two angles are <b>complementary</b>. One angle measures <b>' + a + '°</b>.<br><b>What is the other angle?</b>',
            ok: ok,
            wrong: fill3(ok, [
              { t: (180 - a) + '°', d: 'That is for supplementary angles (180°). Complementary angles add to 90°.' },
              { t: a + '°', d: 'That would make the sum ' + (2 * a) + '°, not 90°.' },
              { t: (90 + a) + '°', d: 'The two angles ADD to 90°, so subtract from 90.' }
            ], function () { return { t: (90 - a + 5) + '°', d: 'Complementary angles add to 90°, so the other angle is 90 − ' + a + ' = ' + (90 - a) + '°.' }; }),
            steps: ['Complementary angles add to 90°', 'x = 90 − ' + a, 'x = ' + (90 - a) + '°'],
            fig: fig({ k: 'angles', a: { a: a, b: 90 - a, mode: 'complement' } })
          };
        }
        if (kind === 2) {
          var b = ri(100, 170);
          var ok2 = (180 - b) + '°';
          return {
            q: 'Two angles are <b>supplementary</b>. One angle measures <b>' + b + '°</b>.<br><b>What is the other angle?</b>',
            ok: ok2,
            wrong: fill3(ok2, [
              { t: (b - 90) + '°', d: 'Supplementary angles add to 180°, not 90°: 180 − ' + b + ' = ' + (180 - b) + '°.' },
              { t: b + '°', d: 'That would make the sum ' + (2 * b) + '°, not 180°.' },
              { t: (180 - b + 10) + '°', d: 'Subtract from 180: 180 − ' + b + ' = ' + (180 - b) + '°.' }
            ], function () { return { t: (180 - b - 5) + '°', d: '180 − ' + b + ' = ' + (180 - b) + '.' }; }),
            steps: ['Supplementary angles add to 180°', 'x = 180 − ' + b, 'x = ' + (180 - b) + '°'],
            fig: fig({ k: 'angles', a: { a: b, b: 180 - b, mode: 'supplement' } })
          };
        }
        var v = ri(30, 150);
        var ok3 = v + '°';
        return {
          q: 'Two lines cross. One of the angles is <b>' + v + '°</b>.<br><b>What is the vertical angle?</b>',
          ok: ok3,
          wrong: fill3(ok3, [
            { t: (180 - v) + '°', d: 'That is the angle NEXT to it. Vertical angles are equal.' },
            { t: (90 - v) + '°', d: 'Vertical angles are equal to each other, so the answer is ' + v + '°.' },
            { t: (360 - v) + '°', d: 'Angles around a point add to 360°, but vertical angles are simply equal.' }
          ], function () { return { t: (v + 10) + '°', d: 'Vertical angles are equal: ' + v + '°.' }; }),
          steps: ['Vertical angles are opposite each other', 'They are always equal', 'Answer: ' + v + '°'],
          fig: fig({ k: 'angles', a: { a: v, mode: 'vertical' } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var a = ri(20, 70);
          var x = 90 - a;
          return {
            q: 'Two angles are complementary. One is <b>' + a + '°</b>, the other is <b>x</b>.<br><b>Which equation finds x?</b>',
            ok: 'x + ' + a + ' = 90',
            wrong: fill3('x + ' + a + ' = 90', [
              { t: 'x + ' + a + ' = 180', d: '180° is for supplementary angles. Complementary means 90°.' },
              { t: 'x − ' + a + ' = 90', d: 'The angles add, they do not subtract.' },
              { t: 'x = ' + a, d: 'That would mean both angles are equal, which is not given.' }
            ], function () { return { t: 'x = 90', d: 'Write the sum: x + ' + a + ' = 90.' }; }),
            steps: ['Complementary → sum is 90°', 'x + ' + a + ' = 90', 'So x = ' + x + '°'],
            fig: fig({ k: 'angles', a: { a: a, b: x, mode: 'complement' } })
          };
        }
        if (kind === 2) {
          var m = pick([2, 3, 4, 5, 6, 8]);
          var kk = ri(Math.ceil(30 / m), Math.floor(80 / m));
          var other = m * kk, base = 90 - other;
          var val = other;
          return {
            q: 'Two complementary angles measure <b>' + m + 'x</b> and <b>' + base + '°</b>.<br><b>What is x?</b>',
            ok: s(kk),
            wrong: fill3(s(kk), [
              { t: s(kk + 1), d: 'The ' + m + 'x is an angle too, so it is part of the 90°. Divide the whole remainder by ' + m + '.' },
              { t: s(90 - base), d: 'That is the size of the ' + m + 'x angle, not x.' },
              { t: s(Math.round(other * m)), d: 'Divide by ' + m + ' instead of multiplying.' }
            ], function () { return { t: s(Math.round(other / m * 100) / 100 + 5), d: m + 'x + ' + base + ' = 90, so x = ' + (other / m) + '.' }; }),
            steps: [m + 'x + ' + base + ' = 90', m + 'x = ' + other, 'x = ' + kk],
            fig: fig({ k: 'angles', a: { a: val, b: base, mode: 'complement' } })
          };
        }
        var v = ri(40, 140);
        return {
          q: 'Two lines cross. One angle is <b>' + v + '°</b>.<br><b>What is the sum of the two angles next to it?</b>',
          ok: (2 * (180 - v)) + '°',
          wrong: fill3((2 * (180 - v)) + '°', [
            { t: (180 - v) + '°', d: 'That is ONE of the neighbouring angles. There are two of them.' },
            { t: (360 - v) + '°', d: 'All four angles add to 360°, so the other three add to ' + (360 - v) + '°.' },
            { t: v + '°', d: 'The neighbouring angles are supplementary to ' + v + '°, not equal to it.' }
          ], function () { return { t: (2 * v) + '°', d: 'Each neighbour is 180 − ' + v + ' = ' + (180 - v) + '°, and there are two.' }; }),
          steps: ['Each neighbour: 180 − ' + v + ' = ' + (180 - v) + '°', 'Two of them: ' + (180 - v) + ' × 2', '= ' + (2 * (180 - v)) + '°'],
          fig: fig({ k: 'angles', a: { a: v, mode: 'vertical' } })
        };
      }
    }
  });

  /* ─────────── 8-5 Solve Problems Involving Circumference ─────────── */
  T8.lessons.push({
    id: 't8l5', code: '8-5', video: 'a9P7WG38oi8', title: 'Solve Problems Involving Circumference',
    sub: 'C = πd = 2πr · using 3.14',
    calc: true,
    hintA: '🧭 Circumference = π × diameter, or 2 × π × radius.',
    hintB: '👣 The diameter is twice the radius. If you are given the radius, double it first (or use 2πr).',
    hintC: '🗺️ Use π ≈ 3.14 and keep the units.',
    guide: {
      key: 'The circumference is the distance around a circle: C = π × d, or C = 2 × π × r. π is about 3.14.',
      rules: [
        { h: 'CIRCUMFERENCE', b: 'C = πd' },
        { h: 'WITH RADIUS', b: 'C = 2πr' },
        { h: 'DIAMETER', b: 'd = 2r' },
        { h: 'π', b: 'about 3.14' },
        { h: 'AREA (do not mix)', b: 'A = πr²' }
      ],
      steps: [
        'Decide what you are given: the radius or the diameter.',
        'Read the question twice, because using the wrong one is the most common slip.',
        'If you are given the radius and want to use C = πd, double it first to get the diameter.',
        'If you are given the diameter, halve it to get the radius for C = 2πr.',
        'Write the formula you are using, then put the numbers in: C = 3.14 × 10.',
        'Multiply one step at a time: 3.14 × 10 = 31.4.',
        'Put the unit on the answer, and remember it is a length, so it is cm or m, never cm squared.',
        'Check the size: the circumference must be a little more than 3 times the diameter, because π is a little more than 3.',
      ],
      ex: [
        { t: 'A circle has diameter 10 cm. Find the circumference.', s: [
          'We are given the diameter, which is 10 cm, so the formula C = πd fits straight away.',
          'Write it with the numbers in: C = 3.14 × 10.',
          'Multiply: 3.14 × 10 = 31.4.',
          'Answer: the circumference is 31.4 cm, a length, not squared.',
          'Check the size: 31.4 is a little more than 3 × 10 = 30, which is what π just above 3 predicts.',
        ] },
        { t: 'A circle has radius 4 m. Find the circumference.', s: [
          'We are given the radius, which is 4 m, so use C = 2πr.',
          'Write it with the numbers in: C = 2 × 3.14 × 4.',
          'Multiply in steps: 2 × 3.14 = 6.28, then 6.28 × 4 = 25.12.',
          'Answer: the circumference is 25.12 m.',
          'Check the size: the diameter is 8 m, and 25.12 is a little more than 3 × 8 = 24, which fits.',
        ] },
      ],
      try: ['Diameter 7 cm — circumference?', 'Radius 5 m — circumference?'],
      tryAns: ['21.98 cm', '31.4 m']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var d = ri(4, 20);
          var c = n1(3.14 * d);
          return {
            q: 'A circle has a <b>diameter of ' + d + ' cm</b>.<br><b>What is its circumference? Use π ≈ 3.14.</b>',
            ok: c + ' cm',
            wrong: fill3(c + ' cm', [
              { t: n1(3.14 * d / 2) + ' cm', d: 'That uses the radius. With the diameter, C = π × d.' },
              { t: n1(3.14 * d * d) + ' cm', d: 'Multiplying d × d gives area (πr²), not circumference.' },
              { t: n1(3.14 + d) + ' cm', d: 'Circumference multiplies π by the diameter; it does not add them.' }
            ], function () { return { t: n1(c + 3.14) + ' cm', d: 'C = 3.14 × ' + d + ' = ' + c + ' cm.' }; }),
            steps: ['C = πd', 'C = 3.14 × ' + d, '= ' + c + ' cm'],
            fig: fig({ k: 'circle', a: { d: d } })
          };
        }
        if (kind === 2) {
          var r = ri(2, 12);
          var c2 = n1(2 * 3.14 * r);
          return {
            q: 'A circle has a <b>radius of ' + r + ' cm</b>.<br><b>What is its circumference? Use π ≈ 3.14.</b>',
            ok: c2 + ' cm',
            wrong: fill3(c2 + ' cm', [
              { t: n1(3.14 * r) + ' cm', d: 'That uses the radius as if it were the diameter. The diameter is ' + (2 * r) + '.' },
              { t: n1(3.14 * r * r) + ' cm', d: 'That is the area (πr²), not the circumference.' },
              { t: n1(2 * r) + ' cm', d: 'That is the diameter, before multiplying by π.' }
            ], function () { return { t: n1(c2 + 3.14) + ' cm', d: 'C = 2 × 3.14 × ' + r + ' = ' + c2 + ' cm.' }; }),
            steps: ['C = 2πr', 'C = 2 × 3.14 × ' + r, '= ' + c2 + ' cm'],
            fig: fig({ k: 'circle', a: { r: r } })
          };
        }
        var c3 = n1(3.14 * ri(3, 20));
        var d3 = n1(c3 / 3.14);
        return {
          q: 'A circle has a circumference of <b>' + c3 + ' cm</b>.<br><b>What is its diameter? Use π ≈ 3.14.</b>',
          ok: d3 + ' cm',
          wrong: fill3(d3 + ' cm', [
            { t: n1(c3 / (2 * 3.14)) + ' cm', d: 'That is the radius. The diameter is twice that.' },
            { t: n1(c3 * 3.14) + ' cm', d: 'Divide by π to undo the multiplication.' },
            { t: c3 + ' cm', d: 'The diameter is smaller than the circumference — divide by 3.14.' }
          ], function () { return { t: n1(d3 + 2) + ' cm', d: 'd = C ÷ π = ' + c3 + ' ÷ 3.14.' }; }),
          steps: ['C = πd, so d = C ÷ π', 'd = ' + c3 + ' ÷ 3.14', '= ' + d3 + ' cm'],
          fig: fig({ k: 'circle', a: { d: '?' } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var r = pick([1.5, 2.5, 3.5, 4.5, 5.5, 6.5, 7.5]);
          var c = n1(2 * 3.14 * r);
          return {
            q: 'A circular table has a <b>radius of ' + r + ' m</b>.<br><b>How far is it around the table? Use π ≈ 3.14.</b>',
            ok: c + ' m',
            wrong: fill3(c + ' m', [
              { t: n1(3.14 * r) + ' m', d: 'Use the diameter (' + (2 * r) + ' m), or C = 2πr.' },
              { t: n1(3.14 * r * r) + ' m', d: 'That is the area of the table top, not the distance around it.' },
              { t: n1(2 * r) + ' m', d: 'That is the diameter. Multiply by π for the distance around.' }
            ], function () { return { t: n1(c + 3.14) + ' m', d: 'C = 2 × 3.14 × ' + r + ' = ' + c + ' m.' }; }),
            steps: ['C = 2πr', 'C = 2 × 3.14 × ' + r, '= ' + c + ' m'],
            fig: fig({ k: 'circle', a: { r: r } })
          };
        }
        if (kind === 2) {
          var d = ri(4, 20);
          var c2 = n1(3.14 * d);
          var half = n1(c2 / 2);
          return {
            q: 'A circular garden, diameter <b>' + d + ' m</b>. The fence covers <b>half</b> the distance around.<br><b>How long? Use π ≈ 3.14.</b>',
            ok: half + ' m',
            wrong: fill3(half + ' m', [
              { t: c2 + ' m', d: 'That is the whole circumference. Take half of it.' },
              { t: n1(half / 2) + ' m', d: 'Half of the circumference is ' + half + ' m; that is a quarter.' },
              { t: n1(3.14 * d * d / 2) + ' m', d: 'That uses area. The fence follows the edge, so use circumference.' }
            ], function () { return { t: n1(half + 3.14) + ' m', d: 'C = 3.14 × ' + d + ' = ' + c2 + '; half is ' + half + ' m.' }; }),
            steps: ['C = 3.14 × ' + d + ' = ' + c2 + ' m', 'Half: ' + c2 + ' ÷ 2', '= ' + half + ' m'],
            fig: fig({ k: 'circle', a: { d: d, half: true } })
          };
        }
        var c3 = n1(3.14 * 2 * ri(3, 12));
        var d3 = n1(c3 / 3.14);
        var r3 = n1(d3 / 2);
        return {
          q: 'A circular track is <b>' + c3 + ' m</b> around.<br><b>What is its radius? Use π ≈ 3.14.</b>',
          ok: r3 + ' m',
          wrong: fill3(r3 + ' m', [
            { t: d3 + ' m', d: 'That is the diameter. The radius is half of it.' },
            { t: n1(c3 * 2 / 3.14) + ' m', d: 'Divide by π first, then halve. Do not double.' },
            { t: n1(c3 / 2) + ' m', d: 'Divide by π before halving: r = C ÷ (2π).' }
          ], function () { return { t: n1(r3 + 2) + ' m', d: 'r = C ÷ (2 × 3.14) = ' + c3 + ' ÷ 6.28 = ' + r3 + '.' }; }),
          steps: ['C = 2πr, so r = C ÷ (2π)', 'r = ' + c3 + ' ÷ 6.28', '= ' + r3 + ' m'],
          fig: fig({ k: 'circle', a: { r: '?' } })
        };
      }
    }
  });

  /* ─────────── 8-6 Solve Problems Involving Area of a Circle ─────────── */
  T8.lessons.push({
    id: 't8l6', code: '8-6', video: 'M4S2KLs-sEM', title: 'Solve Problems Involving Area of a Circle',
    sub: 'A = πr² · radius from diameter · half circles',
    calc: true,
    hintA: '🧭 Area of a circle = π × radius × radius, written A = π × r × r (π ≈ 3.14).',
    hintB: '👣 The radius is half the diameter. Square the radius FIRST, then multiply by π.',
    hintC: '🗺️ Area is in square units (cm², m²), and π ≈ 3.14.',
    guide: {
      key: 'The area of a circle is A = π × r × r. The radius is half the diameter.',
      rules: [
        { h: 'AREA', b: 'A = πr²' },
        { h: 'RADIUS', b: 'r = d ÷ 2' },
        { h: 'SQUARE FIRST', b: 'square the radius, then multiply by π' },
        { h: 'UNITS', b: 'cm², m² — always squared' },
        { h: 'HALF CIRCLE', b: 'half of πr²' }
      ],
      steps: [
        'Find the radius first.',
        'If the question gives the diameter, halve it, because the formula needs the radius and nothing else.',
        'Write the formula: A = πr².',
        'Square the radius before multiplying by π, because the square applies only to the radius: 5 squared is 25.',
        'Multiply by 3.14, one step, and write the number down.',
        'Put square units on the answer, because area is measured in squares: cm² or m².',
        'Check the size against the circumference if you know it: the area is πr² and the circumference is 2πr, so the area is r/2 times the circumference.',
        'At r = 5 cm the area is 78.5 cm² and the circumference is 31.4 cm.',
      ],
      ex: [
        { t: 'A circle has radius 5 cm. Find the area.', s: [
          'The radius is given as 5 cm, so nothing needs converting.',
          'Square the radius first: 5 × 5 = 25.',
          'Multiply by 3.14: 3.14 × 25 = 78.5.',
          'Answer: the area is 78.5 cm², in square units.',
          'Check the order of operations: squaring first gives 78.5, while multiplying first would give a wrong and much smaller number.',
        ] },
        { t: 'A circle has diameter 10 m. Find the area.', s: [
          'The formula needs the radius, so halve the diameter: 10 ÷ 2 = 5 m.',
          'Square the radius: 5 × 5 = 25.',
          'Multiply by 3.14: 3.14 × 25 = 78.5.',
          'Answer: the area is 78.5 m², in square units.',
          'Check: the same circle with a radius of 5 has the same area whether the radius was given or found from the diameter.',
        ] },
      ],
      try: ['Radius 4 cm — area?', 'Diameter 6 m — area?'],
      tryAns: ['50.24 cm²', '28.26 m²']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var r = ri(2, 12);
          var a = n1(3.14 * r * r);
          return {
            q: 'A circle has a <b>radius of ' + r + ' cm</b>.<br><b>What is its area? Use π ≈ 3.14.</b>',
            ok: a + ' cm²',
            wrong: fill3(a + ' cm²', [
              { t: n1(2 * 3.14 * r) + ' cm²', d: 'That is the circumference (2πr). Area uses r².' },
              { t: n1(3.14 * r) + ' cm²', d: 'The radius must be squared first: r × r, then multiply by 3.14.' },
              { t: n1(3.14 * 2 * r * r) + ' cm²', d: 'There is no 2 in the area formula. A = πr².' }
            ], function () { return { t: n1(a + 3.14) + ' cm²', d: 'A = 3.14 × ' + r + '² = 3.14 × ' + (r * r) + ' = ' + a + ' cm².' }; }),
            steps: ['A = πr²', 'A = 3.14 × ' + r + '²', '= 3.14 × ' + (r * r) + ' = ' + a + ' cm²'],
            fig: fig({ k: 'circle', a: { r: r, filled: true } })
          };
        }
        if (kind === 2) {
          var d = ri(4, 20);
          var rr = d / 2;
          var a2 = n1(3.14 * rr * rr);
          return {
            q: 'A circle has a <b>diameter of ' + d + ' m</b>.<br><b>What is its area? Use π ≈ 3.14.</b>',
            ok: a2 + ' m²',
            wrong: fill3(a2 + ' m²', [
              { t: n1(3.14 * d * d) + ' m²', d: 'The diameter is not the radius. Halve it first: r = ' + rr + ' m.' },
              { t: n1(3.14 * d) + ' m²', d: 'That uses the diameter once. Area needs the radius squared.' },
              { t: n1(2 * 3.14 * rr) + ' m²', d: 'That is the circumference, not the area.' }
            ], function () { return { t: n1(a2 + 3.14) + ' m²', d: 'r = ' + d + ' ÷ 2 = ' + rr + ', A = 3.14 × ' + rr + '² = ' + a2 + ' m².' }; }),
            steps: ['Radius: ' + d + ' ÷ 2 = ' + rr + ' m', 'A = 3.14 × ' + rr + '²', '= ' + a2 + ' m²'],
            fig: fig({ k: 'circle', a: { d: d, filled: true } })
          };
        }
        var a3 = n1(3.14 * Math.pow(ri(2, 12), 2));
        var r3 = n1(Math.sqrt(a3 / 3.14));
        return {
          q: 'A circle has an area of <b>' + a3 + ' cm²</b>.<br><b>What is its radius? Use π ≈ 3.14.</b>',
          ok: r3 + ' cm',
          wrong: fill3(r3 + ' cm', [
            { t: n1(a3 / 3.14) + ' cm', d: 'That is r², not r. Take the square root.' },
            { t: n1(2 * r3) + ' cm', d: 'That is the diameter. The question asks for the radius.' },
            { t: n1(a3 / (2 * 3.14)) + ' cm', d: 'Divide by π first, then take the square root.' }
          ], function () { return { t: n1(r3 + 1) + ' cm', d: a3 + ' ÷ 3.14 = ' + (r3 * r3) + ', and √' + (r3 * r3) + ' = ' + r3 + '.' }; }),
          steps: ['A = πr², so r² = A ÷ π', 'r² = ' + a3 + ' ÷ 3.14 = ' + (r3 * r3), 'r = ' + r3 + ' cm'],
          fig: fig({ k: 'circle', a: { r: '?', filled: true } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var r = ri(3, 12);
          var full = n1(3.14 * r * r);
          var half = n1(full / 2);
          return {
            q: 'A semicircle has a <b>radius of ' + r + ' cm</b>.<br><b>What is its area? Use π ≈ 3.14.</b>',
            ok: half + ' cm²',
            wrong: fill3(half + ' cm²', [
              { t: full + ' cm²', d: 'That is the whole circle. A semicircle is half of it.' },
              { t: n1(full / 4) + ' cm²', d: 'A quarter circle, not a half.' },
              { t: n1(3.14 * r) + ' cm²', d: 'The radius must be squared before halving.' }
            ], function () { return { t: n1(half + 3.14) + ' cm²', d: 'Whole circle = 3.14 × ' + r + '² = ' + full + ', half = ' + half + ' cm².' }; }),
            steps: ['Whole circle: 3.14 × ' + r + '² = ' + full + ' cm²', 'Half: ' + full + ' ÷ 2', '= ' + half + ' cm²'],
            fig: fig({ k: 'circle', a: { r: r, filled: true, half: true } })
          };
        }
        if (kind === 2) {
          var d = ri(4, 20);
          var rr = d / 2;
          var a = n1(3.14 * rr * rr);
          return {
            q: 'A circular pool, diameter <b>' + d + ' m</b>. A bag covers <b>20 m²</b>.<br><b>How many bags?</b>',
            ok: Math.ceil(a / 20) + ' bags',
            wrong: fill3(Math.ceil(a / 20) + ' bags', [
              { t: Math.floor(a / 20) + ' bags', d: 'The area is ' + a + ' m², so a part bag is still needed. Round up.' },
              { t: Math.ceil(a / 10) + ' bags', d: 'Divide the area by 20 m² per bag.' },
              { t: Math.ceil(3.14 * d * d / 20) + ' bags', d: 'Halve the diameter first: r = ' + rr + ' m.' }
            ], function () { return { t: (Math.ceil(a / 20) + 1) + ' bags', d: 'Area = 3.14 × ' + rr + '² = ' + a + ' m², so ' + Math.ceil(a / 20) + ' bags.' }; }),
            steps: ['r = ' + d + ' ÷ 2 = ' + rr + ' m', 'Area = 3.14 × ' + rr + '² ' + eqs(3.14 * rr * rr) + ' m²', a + ' ÷ 20 ' + eqs(a / 20), 'Round up: ' + Math.ceil(a / 20) + ' bags'],
            fig: fig({ k: 'circle', a: { d: d, filled: true } })
          };
        }
        var rr2 = pick([3, 5, 7]);
        var area = n1(3.14 * rr2 * rr2);
        var circ = n1(2 * 3.14 * rr2);
        return {
          q: 'A circle has a radius of <b>' + rr2 + ' cm</b>.<br><b>Which is greater, and by how much: the area or the circumference?</b>',
          ok: 'The area is greater by ' + n1(area - circ),
          wrong: [
            { t: 'The circumference is greater by ' + n1(circ - area), d: 'Circumference is 2πr = ' + circ + ', area is πr² = ' + area + '.' },
            { t: 'They are equal', d: 'They are different numbers and different units: ' + area + ' cm² vs ' + circ + ' cm.' },
            { t: 'The area is greater by ' + n1(area), d: 'Compare them: ' + area + ' − ' + circ + ' = ' + n1(area - circ) + '.' }
          ],
          steps: ['Area = 3.14 × ' + rr2 + '² = ' + area + ' cm²', 'Circumference = 2 × 3.14 × ' + rr2 + ' = ' + circ + ' cm', 'Area is greater by ' + n1(area - circ)],
          fig: fig({ k: 'circle', a: { r: rr2, filled: true } })
        };
      }
    }
  });

  /* ─────────── 8-7 Describe Cross Sections ─────────── */
  T8.lessons.push({
    id: 't8l7', code: '8-7', video: '8QDeuw6Lzas', title: 'Describe Cross Sections',
    sub: 'Slicing prisms, pyramids and cylinders',
    calc: false,
    hintA: '🧭 A cross section is the flat shape you see when a solid is sliced by a plane.',
    hintB: '👣 A slice parallel to the base copies the base. A slice straight down through the top gives a rectangle.',
    hintC: '🗺️ Picture the cut surface itself, not the whole solid.',
    guide: {
      key: 'A cross section is the face you see when you cut a solid with a plane. Its shape depends on the direction of the cut.',
      rules: [
        { h: 'PARALLEL TO BASE', b: 'same shape as the base' },
        { h: 'RECTANGULAR PRISM', b: 'slices give rectangles (or squares)' },
        { h: 'CYLINDER', b: 'parallel slice → circle · vertical slice → rectangle' },
        { h: 'PYRAMID', b: 'parallel slice → smaller copy of the base' },
        { h: 'CONE', b: 'parallel slice → circle' }
      ],
      steps: [
        'Name the solid first, because the shape of the cut depends on the solid you are slicing.',
        'Decide the direction of the slice: across the solid, parallel to the base, or straight down through it.',
        'A slice parallel to the base copies the base, so the cut has the same shape as the base, only smaller if the solid narrows.',
        'A slice straight down through the top cuts through the sides, and the cut face is a rectangle.',
        'Picture the cut surface on its own, not the whole solid, and name its shape in one word.',
      ],
      ex: [
        { t: 'A cylinder is sliced parallel to its base.', s: [
          'The solid is a cylinder, so the base is a circle.',
          'The slice runs parallel to that base, which means it copies it.',
          'So the cut surface is a circle, the same size as the base.',
          'Answer: a circle.',
        ] },
        { t: 'A rectangular prism is sliced straight down.', s: [
          'The solid is a rectangular prism, so its faces are rectangles.',
          'A slice straight down passes through the top face and cuts the sides.',
          'The cut face has the height of the prism and the width of the cut, and both are straight.',
          'Answer: a rectangle.',
        ] },
      ],
      try: ['A cube sliced parallel to a face — what shape?', 'A cone sliced parallel to its base — what shape?'],
      tryAns: ['A square', 'A circle']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          return {
            q: 'A <b>cylinder</b> is sliced by a plane parallel to its base.<br><b>What shape is the cross section?</b>',
            ok: 'A circle',
            wrong: [
              { t: 'A rectangle', d: 'A rectangle comes from a slice straight down through the cylinder.' },
              { t: 'A triangle', d: 'A cylinder has no flat sides that could make a triangle.' },
              { t: 'An oval', d: 'A slice parallel to the base matches the base exactly, so it is a circle.' }
            ],
            steps: ['The base of a cylinder is a circle', 'A parallel slice copies the base', 'Cross section: a circle'],
            fig: fig({ k: 'slice', a: { shape: 'cylinder', mode: 'parallel' } })
          };
        }
        if (kind === 2) {
          return {
            q: 'A <b>rectangular prism</b> is sliced straight down, perpendicular to its base.<br><b>What shape is the cross section?</b>',
            ok: 'A rectangle',
            wrong: [
              { t: 'A circle', d: 'Prisms have flat faces; a straight cut gives a rectangle.' },
              { t: 'A triangle', d: 'A cut straight down through a prism has four sides.' },
              { t: 'A trapezoid', d: 'Only a slanted cut could give a trapezoid. Straight down gives a rectangle.' }
            ],
            steps: ['The cut goes straight down through the prism', 'The cut face has four right angles', 'Cross section: a rectangle'],
            fig: fig({ k: 'slice', a: { shape: 'prism', mode: 'vertical' } })
          };
        }
        return {
          q: 'A <b>cone</b> is sliced by a plane parallel to its base.<br><b>What shape is the cross section?</b>',
          ok: 'A circle',
          wrong: [
            { t: 'A triangle', d: 'A triangle comes from a slice straight down through the tip.' },
            { t: 'A square', d: 'A cone has a circular base, so parallel slices are circles.' },
            { t: 'A smaller cone', d: 'The cut face itself is flat — a circle. The piece left behind is a smaller cone.' }
          ],
          steps: ['The base of a cone is a circle', 'A parallel slice copies the base', 'Cross section: a circle'],
          fig: fig({ k: 'slice', a: { shape: 'cone', mode: 'parallel' } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          return {
            q: 'A plane through three vertices of a <b>cube</b> cuts off a corner.<br><b>What shape is the cross section?</b>',
            ok: 'A triangle',
            wrong: [
              { t: 'A square', d: 'A square comes from a slice parallel to a face. This cut crosses three faces.' },
              { t: 'A rectangle', d: 'The three cut edges meet at a point, giving three sides.' },
              { t: 'A hexagon', d: 'A hexagon needs a cut through all six faces.' }
            ],
            steps: ['The plane crosses three faces', 'Each face gives one edge of the cut', 'Three edges → a triangle'],
            fig: fig({ k: 'slice', a: { shape: 'cube', mode: 'corner' } })
          };
        }
        if (kind === 2) {
          return {
            q: 'A <b>square pyramid</b> is sliced by a plane parallel to its base.<br><b>What shape is the cross section?</b>',
            ok: 'A square, smaller than the base',
            wrong: [
              { t: 'A triangle', d: 'A triangle comes from a slice through the tip and the base.' },
              { t: 'A rectangle that is not a square', d: 'A parallel slice is a scaled copy of the base, and the base is a square.' },
              { t: 'A square the same size as the base', d: 'The slice is above the base, so it is smaller.' }
            ],
            steps: ['The base is a square', 'A parallel slice is a smaller copy of the base', 'Cross section: a smaller square'],
            fig: fig({ k: 'slice', a: { shape: 'pyramid', mode: 'parallel' } })
          };
        }
        return {
          q: 'A <b>cylinder</b> is sliced straight down, perpendicular to its base.<br><b>What shape is the cross section?</b>',
          ok: 'A rectangle',
          wrong: [
            { t: 'A circle', d: 'A circle comes from a slice parallel to the base.' },
            { t: 'An oval', d: 'A straight vertical cut through a cylinder has straight sides and flat ends.' },
            { t: 'A triangle', d: 'The cut has four sides: two straight sides and two curved ends flattened into straight edges.' }
          ],
          steps: ['The cut runs straight down through the cylinder', 'Two straight sides plus the top and bottom edges', 'Cross section: a rectangle'],
          fig: fig({ k: 'slice', a: { shape: 'cylinder', mode: 'vertical' } })
        };
      }
    }
  });

  /* ─────────── 8-8 Solve Problems Involving Surface Area ─────────── */
  T8.lessons.push({
    id: 't8l8', code: '8-8', video: 'WAlfHIEXHX4', title: 'Solve Problems Involving Surface Area',
    sub: 'Nets · prisms · pyramids',
    calc: true,
    hintA: '🧭 Surface area is the total area of every face. Unfold the solid flat (a net) and add the faces.',
    hintB: '👣 A rectangular prism has 3 pairs of matching faces: 2(lw + lh + wh).',
    hintC: '🗺️ Square units. Do not forget the faces you cannot see.',
    guide: {
      key: 'Surface area is the total area of all the faces of a solid. A net shows every face flat, so you add the areas.',
      rules: [
        { h: 'RECTANGULAR PRISM', b: 'SA = 2(lw + lh + wh)' },
        { h: 'CUBE', b: 'SA = 6s²' },
        { h: 'PYRAMID', b: 'base area + the triangular faces' },
        { h: 'UNITS', b: 'square units' },
        { h: 'NET', b: 'every face exactly once' }
      ],
      steps: [
        'Unfold the solid in your head, or draw its net, so that every face is visible and none is forgotten.',
        'List the faces and group the ones that match: a rectangular prism has three pairs of equal faces.',
        'Find the area of each different face by multiplying its two side lengths.',
        'Add the areas of all the faces, counting each pair twice, because the faces you cannot see still need covering.',
        'Write the answer in square units, since surface area covers an outside and outside is measured in squares.',
        'Check the size: surface area is always larger than the area of a single face.',
      ],
      ex: [
        { t: 'A cube with edges 4 cm.', s: [
          'A cube has six faces, and all six are equal squares.',
          'Find one face: 4 × 4 = 16 cm².',
          'Multiply by 6, because there are six of them: 16 × 6.',
          '16 × 6 = 96.',
          'Answer: the surface area is 96 cm², in square units.',
        ] },
        { t: 'A prism 5 by 3 by 2 m.', s: [
          'A rectangular prism has three pairs of matching faces: top and bottom, front and back, and the two ends.',
          'Top and bottom: 5 × 3 = 15 each, so 30 together.',
          'Front and back: 5 × 2 = 10 each, so 20 together.',
          'The two ends: 3 × 2 = 6 each, so 12 together.',
          'Add them all: 30 + 20 + 12 = 62, so the surface area is 62 m².',
        ] },
      ],
      try: ['Cube with edges 3 cm — surface area?', 'Prism 4 by 3 by 2 cm — surface area?'],
      tryAns: ['54 cm²', '52 cm²']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var e = ri(2, 8);
          var sa = 6 * e * e;
          return {
            q: 'A cube has edges of <b>' + e + ' cm</b>.<br><b>What is its surface area?</b>',
            ok: sa + ' cm²',
            wrong: fill3(sa + ' cm²', [
              { t: (e * e) + ' cm²', d: 'That is one face. A cube has six faces.' },
              { t: (4 * e * e) + ' cm²', d: 'Four faces is not the whole cube. It has six.' },
              { t: (e * e * e) + ' cm²', d: 'That is the volume. Surface area adds the faces.' }
            ], function () { return { t: (sa + 6) + ' cm²', d: 'One face = ' + e + ' × ' + e + ' = ' + (e * e) + ', times 6 = ' + sa + ' cm².' }; }),
            steps: ['One face: ' + e + ' × ' + e + ' = ' + (e * e) + ' cm²', 'Six faces: ' + (e * e) + ' × 6', '= ' + sa + ' cm²'],
            fig: fig({ k: 'net', a: { shape: 'cube' } })
          };
        }
        if (kind === 2) {
          var l = ri(3, 8), w = ri(2, 6), h = ri(2, 5);
          var sa2 = 2 * (l * w + l * h + w * h);
          return {
            q: 'A rectangular prism measures <b>' + l + ' cm by ' + w + ' cm by ' + h + ' cm</b>.<br><b>What is its surface area?</b>',
            ok: sa2 + ' cm²',
            wrong: fill3(sa2 + ' cm²', [
              { t: (l * w + l * h + w * h) + ' cm²', d: 'That is only three faces. Each face has a matching opposite.' },
              { t: (l * w * h) + ' cm²', d: 'That is the volume. Surface area adds the face areas.' },
              { t: (2 * (l + w + h)) + ' cm²', d: 'That is a sum of lengths, not areas.' }
            ], function () { return { t: (sa2 + 2) + ' cm²', d: '2(' + l + '·' + w + ' + ' + l + '·' + h + ' + ' + w + '·' + h + ') = ' + sa2 + ' cm².' }; }),
            steps: ['Faces: ' + (l * w) + ', ' + (l * h) + ', ' + (w * h) + ' cm² (each twice)', '2(' + (l * w) + ' + ' + (l * h) + ' + ' + (w * h) + ')', '= ' + sa2 + ' cm²'],
            fig: fig({ k: 'net', a: { shape: 'prism', l: l, w: w, h: h } })
          };
        }
        var ok3 = 'Add the areas of all six faces';
        return {
          q: 'A student finds the surface area of a box.<br><b>What should the student do?</b>',
          ok: ok3,
          wrong: [
            { t: 'Multiply the three dimensions', d: 'That gives volume, in cubic units.' },
            { t: 'Add the three dimensions', d: 'Lengths cannot be added into an area.' },
            { t: 'Find the area of the top face only', d: 'A box has six faces, and all of them count.' }
          ],
          steps: ['Surface area = the outside of the solid', 'Count every face', 'Add the face areas'],
          fig: fig({ k: 'net', a: { shape: 'prism', l: 4, w: 3, h: 2 } })
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var l = ri(4, 9), w = ri(3, 7), h = ri(2, 6);
          var sa = 2 * (l * w + l * h + w * h);
          return {
            q: 'A box is <b>' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm tall</b>.<br><b>How much cardboard makes the box (no lid overlap)?</b>',
            ok: sa + ' cm²',
            wrong: fill3(sa + ' cm²', [
              { t: (l * w * h) + ' cm²', d: 'That is the volume of the box, not the cardboard around it.' },
              { t: (2 * l * w + 2 * l * h) + ' cm²', d: 'That leaves out the top and bottom pair, 2wh.' },
              { t: (l * w + l * h + w * h) + ' cm²', d: 'Each of the three face types appears twice.' }
            ], function () { return { t: (sa - 2 * w * h) + ' cm²', d: '2(' + l + '·' + w + ' + ' + l + '·' + h + ' + ' + w + '·' + h + ') = ' + sa + ' cm².' }; }),
            steps: ['Three different faces: ' + (l * w) + ', ' + (l * h) + ', ' + (w * h) + ' cm²', 'Each appears twice', 'Total = ' + sa + ' cm²'],
            fig: fig({ k: 'net', a: { shape: 'prism', l: l, w: w, h: h } })
          };
        }
        if (kind === 2) {
          var b = ri(4, 9), ph = ri(3, 8);
          var base = b * b, tri = 4 * (0.5 * b * ph);
          var sa2 = base + tri;
          return {
            q: 'A square pyramid has a base edge of <b>' + b + ' cm</b> and each triangular face has height <b>' + ph + ' cm</b>.<br><b>What is its surface area?</b>',
            ok: sa2 + ' cm²',
            wrong: fill3(sa2 + ' cm²', [
              { t: (b * ph) + ' cm²', d: 'That is one triangle. There are four, plus the square base.' },
              { t: (4 * 0.5 * b * ph) + ' cm²', d: 'That counts only the four triangles. Add the base too.' },
              { t: (base) + ' cm²', d: 'That is only the base. The four triangles count as well.' }
            ], function () { return { t: (sa2 + b) + ' cm²', d: 'Base ' + base + ' + four triangles ' + tri + ' = ' + sa2 + ' cm².' }; }),
            steps: ['Base: ' + b + ' × ' + b + ' = ' + base + ' cm²', 'One triangle: ½ × ' + b + ' × ' + ph + ' = ' + (0.5 * b * ph) + ' cm²', 'Four triangles: ' + tri + ' cm²', 'Total: ' + sa2 + ' cm²'],
            fig: fig({ k: 'solid', a: { shape: 'pyramid', slice: 'none' } })
          };
        }
        var e = ri(3, 7);
        var one = e * e;
        var sa3 = 6 * one;
        return {
          q: 'A cube has a surface area of <b>' + sa3 + ' cm²</b>.<br><b>What is the length of one edge?</b>',
          ok: e + ' cm',
          wrong: fill3(e + ' cm', [
            { t: (sa3 / 12) + ' cm', d: 'There are six faces, not twelve. Divide by 6 first.' },
            { t: (sa3) + ' cm', d: 'That is the total surface area, not one edge.' },
            { t: (2 * e) + ' cm', d: 'That is twice the edge. Divide the total by 6 and take the square root.' }
          ], function () { return { t: (e + 1) + ' cm', d: sa3 + ' ÷ 6 = ' + one + ', and √' + one + ' = ' + e + '.' }; }),
          steps: ['Six equal faces: ' + sa3 + ' ÷ 6 = ' + one + ' cm²', 'Each face is a square, so edge² = ' + one, 'edge = ' + e + ' cm'],
          fig: fig({ k: 'net', a: { shape: 'cube' } })
        };
      }
    }
  });

  /* ─────────── 8-9 Solve Problems Involving Volume ─────────── */
  T8.lessons.push({
    id: 't8l9', code: '8-9', video: 'IqUKzbzOPBE', title: 'Solve Problems Involving Volume',
    sub: 'V = Bh · prisms and pyramids',
    calc: true,
    hintA: '🧭 Volume of a prism = base area × height: V = B × h.',
    hintB: '👣 A pyramid is one third of the prism with the same base and height: V = ⅓ × B × h.',
    hintC: '🗺️ Volume is in cubic units (cm³, m³).',
    guide: {
      key: 'Volume is the space inside a solid. For a prism or a cylinder: volume = area of the base × height.',
      rules: [
        { h: 'PRISM', b: 'V = Bh' },
        { h: 'PYRAMID', b: 'V = ⅓Bh' },
        { h: 'CUBE', b: 'V = s³' },
        { h: 'CYLINDER', b: 'V = πr²h' },
        { h: 'UNITS', b: 'cubic units' }
      ],
      steps: [
        'Find the area of the base first, because every volume formula in this lesson starts with it.',
        'Write down the height, measured straight up from the base, not along a slanted side.',
        'For a prism or a cylinder, multiply the base area by the height: V = Bh.',
        'For a pyramid or a cone, do the same multiplication and then divide by 3, because it holds a third as much.',
        'Write the answer in cubic units, since volume is space and space is measured in cubes.',
        'Check the size: a pyramid with the same base and height must come out as one third of the prism.',
      ],
      ex: [
        { t: 'A prism with base area 12 cm² and height 5 cm.', s: [
          'The base area is given as 12 cm², so nothing needs working out there.',
          'The height is 5 cm.',
          'Multiply: V = 12 × 5.',
          '12 × 5 = 60.',
          'Answer: the volume is 60 cm³, in cubic units.',
        ] },
        { t: 'A pyramid with base area 18 m² and height 6 m.', s: [
          'The base area is 18 m² and the height is 6 m.',
          'Multiply them first: 18 × 6 = 108.',
          'Divide by 3, because it is a pyramid: 108 ÷ 3 = 36.',
          'Answer: the volume is 36 m³.',
          'Check: the prism with the same base and height would hold 108 m³, and 36 is exactly a third of it.',
        ] },
      ],
      try: ['Prism base area 9 cm², height 4 cm — volume?', 'Pyramid base area 27 m², height 3 m — volume?'],
      tryAns: ['36 cm³', '27 m³']
    },
    gen: {
      easy: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var l = ri(2, 8), w = ri(2, 6), h = ri(2, 5);
          var v = l * w * h;
          return {
            idea: 't8l9-volume',
            q: 'A rectangular prism measures <b>' + l + ' cm by ' + w + ' cm by ' + h + ' cm</b>.<br><b>What is its volume?</b>',
            ok: v + ' cm³',
            wrong: fill3(v + ' cm³', [
              { t: (2 * (l * w + l * h + w * h)) + ' cm³', d: 'That is the surface area. Volume multiplies the three dimensions.' },
              { t: (l + w + h) + ' cm³', d: 'Adding lengths does not give a volume. Multiply them.' },
              { t: (l * w) + ' cm³', d: 'That is the base area only. Multiply by the height too.' }
            ], function () { return { t: (v + l) + ' cm³', d: l + ' × ' + w + ' × ' + h + ' = ' + v + ' cm³.' }; }),
            steps: ['V = length × width × height', 'V = ' + l + ' × ' + w + ' × ' + h, '= ' + v + ' cm³'],
            fig: fig({ k: 'solid', a: { shape: 'prism', slice: 'none' } })
          };
        }
        if (kind === 2) {
          var e = ri(2, 7);
          var v2 = e * e * e;
          return {
            idea: 't8l9-volume',
            q: 'A cube has edges of <b>' + e + ' cm</b>.<br><b>What is its volume?</b>',
            ok: v2 + ' cm³',
            wrong: fill3(v2 + ' cm³', [
              { t: (6 * e * e) + ' cm³', d: 'That is the surface area. Volume is edge × edge × edge.' },
              { t: (e * e) + ' cm³', d: 'That is one face. Multiply by the third edge.' },
              { t: (3 * e) + ' cm³', d: 'Multiply the edge three times, do not multiply by 3.' }
            ], function () { return { t: (v2 + e) + ' cm³', d: e + ' × ' + e + ' × ' + e + ' = ' + v2 + ' cm³.' }; }),
            steps: ['V = s³', 'V = ' + e + ' × ' + e + ' × ' + e, '= ' + v2 + ' cm³'],
            fig: fig({ k: 'solid', a: { shape: 'cube', slice: 'none' } })
          };
        }
        var b = ri(6, 20), h = ri(3, 9);
        var v3 = b * h;
        return {
          idea: 't8l9-volume',
          q: 'A prism has a <b>base area of ' + b + ' cm²</b> and a <b>height of ' + h + ' cm</b>.<br><b>What is its volume?</b>',
          ok: v3 + ' cm³',
          wrong: fill3(v3 + ' cm³', [
            { t: (b + h) + ' cm³', d: 'Add the base and the height? Volume multiplies base area by height.' },
            { t: n1(b * h / 3) + ' cm³', d: 'Dividing by 3 is for a pyramid. A prism uses V = Bh.' },
            { t: b + ' cm³', d: 'That is the base area. Multiply by the height.' }
          ], function () { return { t: (v3 + h) + ' cm³', d: 'V = Bh = ' + b + ' × ' + h + ' = ' + v3 + ' cm³.' }; }),
          steps: ['V = Bh', 'V = ' + b + ' × ' + h, '= ' + v3 + ' cm³']
        };
      },
      medium: function () {
        var kind = ri(1, 3);
        if (kind === 1) {
          var b = ri(3, 9), h = ri(4, 12);
          var base = b * b;
          var v = base * h;
          return {
            idea: 't8l9-volume',
            q: 'A square prism has a base edge of <b>' + b + ' cm</b> and a height of <b>' + h + ' cm</b>.<br><b>What is its volume?</b>',
            ok: v + ' cm³',
            wrong: fill3(v + ' cm³', [
              { t: (base + h) + ' cm³', d: 'Multiply the base area by the height, do not add.' },
              { t: (v / 3) + ' cm³', d: 'Dividing by 3 is for a pyramid with the same base and height.' },
              { t: (b * h) + ' cm³', d: 'The base is a square, so its area is ' + b + ' × ' + b + ' = ' + base + '.' }
            ], function () { return { t: (v + base) + ' cm³', d: 'Base area = ' + base + ', V = ' + base + ' × ' + h + ' = ' + v + ' cm³.' }; }),
            steps: ['Base area: ' + b + ' × ' + b + ' = ' + base + ' cm²', 'V = Bh = ' + base + ' × ' + h, '= ' + v + ' cm³'],
            fig: fig({ k: 'solid', a: { shape: 'prism', slice: 'none' } })
          };
        }
        if (kind === 2) {
          var b2 = pick([6, 9, 12]), h2 = pick([6, 9, 12]);
          var base2 = b2;
          var v2 = base2 * h2 / 3;
          return {
            idea: 't8l9-volume',
            q: 'A pyramid has a <b>base area of ' + b2 + ' cm²</b> and a <b>height of ' + h2 + ' cm</b>.<br><b>What is its volume?</b>',
            ok: n1(v2) + ' cm³',
            wrong: fill3(n1(v2) + ' cm³', [
              { t: (base2 * h2) + ' cm³', d: 'That is the prism with the same base and height. A pyramid is one third of it.' },
              { t: (base2 * h2 / 2) + ' cm³', d: 'Halving is for a triangle\'s area. A pyramid takes one third.' },
              { t: (base2 + h2) + ' cm³', d: 'Multiply the base area by the height, then divide by 3.' }
            ], function () { return { t: n1(v2 + 3) + ' cm³', d: 'V = ⅓ × ' + b2 + ' × ' + h2 + ' = ' + n1(v2) + ' cm³.' }; }),
            steps: ['V = ⅓Bh', 'V = ⅓ × ' + b2 + ' × ' + h2, '= ' + n1(v2) + ' cm³'],
            fig: fig({ k: 'solid', a: { shape: 'pyramid', slice: 'none' } })
          };
        }
        var r = pick([2, 3, 4]), hh = pick([5, 10]);
        var vol = n1(3.14 * r * r * hh);
        return {
          idea: 't8l9-volume',
          q: 'A cylinder has a <b>radius of ' + r + ' cm</b> and a <b>height of ' + hh + ' cm</b>.<br><b>What is its volume? Use π ≈ 3.14.</b>',
          ok: vol + ' cm³',
          wrong: fill3(vol + ' cm³', [
            { t: n1(2 * 3.14 * r * hh) + ' cm³', d: 'That uses 2πr (circumference) × height, which is the surface of the side, not the volume.' },
            { t: n1(3.14 * r * hh) + ' cm³', d: 'The radius must be squared: V = πr²h.' },
            { t: n1(3.14 * r * r) + ' cm³', d: 'That is the base area. Multiply by the height.' }
          ], function () { return { t: n1(vol + 10) + ' cm³', d: 'V = 3.14 × ' + r + '² × ' + hh + ' = ' + vol + ' cm³.' }; }),
          steps: ['Base area: 3.14 × ' + r + '² = ' + n1(3.14 * r * r) + ' cm²', 'V = Bh = ' + n1(3.14 * r * r) + ' × ' + hh, '= ' + vol + ' cm³'],
          fig: fig({ k: 'solid', a: { shape: 'cylinder', r: r + ' cm', hh: hh + ' cm' } })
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

  /* 8-1 scale drawings */
  function t8l1A(hard) {
    /* scale drawing -> real length, in the unit the scale uses */
    var k = pick([2, 3, 4, 5, 6, 8, 10]), d = pick([3, 4, 5, 6, 7, 8, 9, 12]);
    var unit = pick(['m', 'm', 'km']);
    var ok = String(k * d);
    return {
      idea: 't8l1-actual',
      q: 'A scale drawing uses <b>1 cm = ' + k + ' ' + unit + '</b>. A wall is <b>' + d + ' cm</b> on the drawing.<br><b>What is the actual length of the wall?</b>',
      ok: ok + ' ' + unit,
      wrong: fill3(ok + ' ' + unit, [
        { t: d + ' ' + unit, d: 'That is the drawing length. Multiply by the scale to get the real length.' },
        { t: (k + d) + ' ' + unit, d: 'The scale MULTIPLIES the drawing length; do not add.' },
        { t: k + ' ' + unit, d: 'That is the real length of 1 cm on the drawing, not of ' + d + ' cm.' },
        { t: (k * d * 10) + ' ' + unit, d: 'One cm on the drawing is ' + k + ' ' + unit + ', so multiply ' + d + ' by ' + k + ' only.' }
      ], function () { return { t: (k * d + k) + ' ' + unit, d: 'Multiply ' + d + ' cm by ' + k + ' ' + unit + ' per cm.' }; }),
      steps: ['Each 1 cm on the drawing means ' + k + ' ' + unit + ' in real life', d + ' × ' + k + ' = ' + (k * d) + ' ' + unit]
    };
  }
  function t8l1B(hard) {
    /* real length and drawing length given: name the scale */
    var dcm = pick([2, 3, 4, 5, 6]), per = pick([2, 3, 4, 5, 6, 8, 10]);
    var real = dcm * per;
    var ok = '1 cm = ' + per + ' m';
    return {
      idea: 't8l1-findScale',
      q: 'A wall that is <b>' + real + ' m</b> long is drawn <b>' + dcm + ' cm</b> long.<br><b>What is the scale?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1 cm = ' + (real / dcm + 1) + ' m', d: 'Divide the real length by the drawing length: ' + real + ' ÷ ' + dcm + '.' },
        { t: '1 cm = ' + real + ' m', d: 'That would make ' + dcm + ' cm equal ' + (real * dcm) + ' m, not ' + real + ' m.' },
        { t: '1 cm = ' + dcm + ' m', d: 'That uses the drawing length. The scale comes from real ÷ drawing.' }
      ], function () { return { t: '1 cm = ' + (per + 2) + ' m', d: 'Real length ÷ drawing length = ' + real + ' ÷ ' + dcm + ' = ' + per + '.' }; }),
      steps: ['Scale = real length ÷ drawing length', real + ' ÷ ' + dcm + ' = ' + per, 'So 1 cm = ' + per + ' m']
    };
  }
  function t8l1C(hard) {
    /* real length -> length on the drawing */
    var per = pick([50, 100, 200, 500]), cm = pick([2, 3, 4, 5, 6]);
    var realCm = per * cm;
    var ok = String(cm);
    return {
      idea: 't8l1-drawing',
      q: 'A scale drawing uses the scale <b>1 : ' + per + '</b>. A real object is <b>' + realCm + ' cm</b> long.<br><b>How long is it on the drawing?</b>',
      ok: ok + ' cm',
      wrong: fill3(ok + ' cm', [
        { t: (realCm) + ' cm', d: 'That is the real length. Divide by ' + per + ' to shrink it onto the drawing.' },
        { t: (per) + ' cm', d: 'That is the scale, not the length on the drawing.' },
        { t: (cm * per) + ' cm', d: 'That multiplies instead of dividing. A scale of 1 : ' + per + ' makes the drawing smaller.' }
      ], function () { return { t: (cm + 1) + ' cm', d: 'Divide the real length by ' + per + ': ' + realCm + ' ÷ ' + per + '.' }; }),
      steps: ['The drawing is ' + per + ' times smaller than the real object', realCm + ' ÷ ' + per + ' = ' + cm, 'So it is ' + cm + ' cm on the drawing']
    };
  }

  /* 8-2 draw geometric figures */
  function t8l2A(hard) {
    /* easy: the third angle from two angles. medium: the two equal angles from the third */
    if (!hard) {
      var a = pick([30, 35, 40, 45, 50, 55, 60, 65]);
      var b = pick([40, 45, 50, 55, 60, 65, 70, 75]);
      if (a + b >= 175) b = 60;
      var third = 180 - a - b;
      return {
        idea: 't8l2-thirdAngle',
        q: 'A triangle has angles <b>' + a + '°</b> and <b>' + b + '°</b>.<br><b>What is the third angle?</b>',
        ok: third + '°',
        wrong: fill3(third + '°', [
          { t: (a + b) + '°', d: 'The three angles add to 180°, so subtract the two you know from 180.' },
          { t: (360 - a - b) + '°', d: '360° is the total around a point, not inside a triangle.' },
          { t: (180 - a) + '°', d: 'You still have to subtract the second angle too.' },
          { t: (180 - b) + '°', d: 'Subtract both known angles from 180°, not just one.' }
        ], function () { return { t: (third + 10) + '°', d: '180 − ' + a + ' − ' + b + ' = ' + third + '°.' }; }),
        steps: ['The angles of a triangle add to 180°', '180 − ' + a + ' − ' + b + ' = ' + third + '°']
      };
    }
    var c = pick([40, 50, 60, 70, 80, 100, 120]);
    var each = (180 - c) / 2;
    return {
      idea: 't8l2-thirdAngle',
      q: 'Two angles of a triangle are equal and the third angle is <b>' + c + '°</b>.<br><b>What is each of the two equal angles?</b>',
      ok: each + '°',
      wrong: fill3(each + '°', [
        { t: (180 - c) + '°', d: 'That is the two equal angles added together. Halve it for one of them.' },
        { t: c + '°', d: 'That is the third angle, which is already given.' },
        { t: ((180 - c) / 2 + 10) + '°', d: 'The three angles must add to 180°: ' + each + ' + ' + each + ' + ' + c + ' = 180.' },
        { t: (90 - c / 2 + 5) + '°', d: 'Subtract ' + c + ' from 180 first, then halve the result.' }
      ], function () { return { t: (each + 5) + '°', d: '180 − ' + c + ' = ' + (180 - c) + ', then halve it: ' + each + '°.' }; }),
      steps: ['The two equal angles share 180 − ' + c + ' = ' + (180 - c) + '°', 'Each one is ' + (180 - c) + ' ÷ 2', 'Each equal angle is ' + each + '°']
    };
  }
  function t8l2B(hard) {
    /* three angle sets on screen; easy: which one CANNOT be a triangle, medium: which one CAN */
    function goodSet() {
      var a = pick([30, 35, 40, 45, 50, 55, 60, 65, 70]);
      var b = pick([40, 45, 50, 55, 60, 65, 70, 75]);
      if (a + b >= 175) b = 60;
      return [a, b, 180 - a - b].sort(function (x, y) { return x - y; });
    }
    function badSet() {
      var g = goodSet(), delta = pick([10, 15, 20, 25, -10, -15]);
      g[2] = g[2] + delta;
      if (g[2] <= 0) g[2] = 190 - g[0] - g[1];
      return g.sort(function (x, y) { return x - y; });
    }
    var sets = [], seen = {}, tries = 0, wantGood = hard ? 1 : 2;
    while (sets.length < 3 && tries < 400) {
      tries++;
      var cand = (sets.length < wantGood) ? goodSet() : badSet();
      var k = cand.join('-');
      if (seen[k]) continue;
      var sum = cand[0] + cand[1] + cand[2];
      var isGood = sum === 180;
      if (isGood !== (sets.length < wantGood)) continue;   /* first the good sets, then the bad one */
      seen[k] = 1;
      sets.push(cand);
    }
    var i, j, tmp;
    for (i = sets.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); tmp = sets[i]; sets[i] = sets[j]; sets[j] = tmp; }
    var letters = ['A', 'B', 'C'], lines = [], answerAt = -1, sums = [];
    for (i = 0; i < 3; i++) {
      var st = sets[i], isGood = (st[0] + st[1] + st[2]) === 180;
      if (hard ? isGood : !isGood) answerAt = i;
      lines.push('<b>' + letters[i] + ':</b> ' + st[0] + '°, ' + st[1] + '°, ' + st[2] + '°');
      sums.push(letters[i] + ': ' + st[0] + ' + ' + st[1] + ' + ' + st[2] + ' = ' + (st[0] + st[1] + st[2]) + '°');
    }
    var ok = 'Set ' + letters[answerAt];
    return {
      idea: 't8l2-angleSum',
      q: 'Three sets of angles are shown.<br>' + lines.join('<br>') +
         '<br><b>Which set ' + (hard ? 'CAN' : 'CANNOT') + ' be the three angles of a triangle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Set ' + letters[(answerAt + 1) % 3], d: 'Add the three angles in that set and see whether the total is 180°.' },
        { t: 'Set ' + letters[(answerAt + 2) % 3], d: 'Add the three angles in that set and see whether the total is 180°.' },
        { t: 'All three sets', d: 'Only one set answers the question; check each total against 180°.' }
      ], function () { return { t: 'None of them', d: 'The three angles of a triangle add to exactly 180°.' }; }),
      steps: sums.concat(['A triangle\'s angles add to 180°, so the answer is ' + ok])
    };
  }
  function t8l2C(hard) {
    /* three side lengths that do form a triangle: how many triangles fit */
    var a = pick([3, 4, 5, 6, 7, 8]), b = pick([4, 5, 6, 7, 8, 9]), lo = Math.abs(a - b) + 1, hi = a + b - 1;
    var c = lo <= hi ? ri(lo, hi) : 6;
    var sides = [a, b, c].sort(function (x, y) { return x - y; });
    var ok = hard ? 'Exactly one triangle, and its angles are fixed' : 'Exactly one triangle';
    return {
      idea: 't8l2-unique',
      q: 'A triangle has sides <b>' + sides[0] + ' cm</b>, <b>' + sides[1] + ' cm</b> and <b>' + sides[2] + ' cm</b>.<br><b>' +
         (hard ? 'How many triangles fit these three side lengths, and what happens to the angles?' : 'How many different triangles can you draw?') + '</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: hard ? 'Two triangles, with two different sets of angles' : 'Exactly two triangles', d: 'Three side lengths fix the shape, so there is only one.' },
        { t: hard ? 'No triangle, because the angles are not given' : 'No triangle at all', d: sides[0] + ' + ' + sides[1] + ' = ' + (sides[0] + sides[1]) + ', which is greater than ' + sides[2] + ', so a triangle exists.' },
        { t: hard ? 'Infinitely many, with angles you can choose' : 'Infinitely many triangles', d: 'Once the three sides are fixed, every angle is forced.' }
      ], function () { return { t: 'It depends on the angles', d: 'With all three sides given, the angles are forced, so the triangle is unique.' }; }),
      steps: ['Three side lengths that close up fix the triangle completely', 'Every angle is forced by those sides',
              'So there is ' + (hard ? 'exactly one triangle and its angles are fixed' : 'exactly one triangle')]
    };
  }

  /* 8-3 triangles with given conditions */
  function t8l3A(hard) {
    /* three sets of sides: easy has exactly one that works, medium exactly one that fails */
    function badSet() {
      var a = ri(2, 5), b = ri(3, 7), c = a + b + ri(0, 2);
      return [a, b, c].sort(function (x, y) { return x - y; });
    }
    function goodSet() {
      var a = ri(3, 6), b = ri(4, 8), lo = Math.abs(a - b) + 1, hi = a + b - 1;
      if (lo > hi) return [4, 5, 6];
      return [a, b, ri(lo, hi)].sort(function (x, y) { return x - y; });
    }
    var sets = [], seen = {}, tries = 0, wantGood = hard ? 2 : 1, i, j, tmp;
    while (sets.length < 3 && tries < 300) {
      tries++;
      var cand = (sets.length < wantGood) ? goodSet() : badSet();
      var key = cand.join('-');
      if (seen[key]) continue;
      seen[key] = 1;
      sets.push(cand);
    }
    for (i = sets.length - 1; i > 0; i--) {          /* mix the three sets up */
      j = Math.floor(Math.random() * (i + 1));
      tmp = sets[i]; sets[i] = sets[j]; sets[j] = tmp;
    }
    var letters = ['A', 'B', 'C'], answerAt = -1, lines = [], sums = [];
    for (i = 0; i < 3; i++) {
      var st = sets[i], okSet = (st[0] + st[1]) > st[2];
      var want = hard ? !okSet : okSet;
      if (want) answerAt = i;
      lines.push('<b>' + letters[i] + ':</b> ' + st[0] + ' cm, ' + st[1] + ' cm, ' + st[2] + ' cm');
      sums.push(letters[i] + ': ' + st[0] + ' + ' + st[1] + ' = ' + (st[0] + st[1]) +
        (okSet ? ' > ' : ' ≤ ') + st[2] + (okSet ? ' (a triangle)' : ' (no triangle)'));
    }
    var ok = 'Set ' + letters[answerAt];
    return {
      idea: 't8l3-pick',
      q: 'Three sets of side lengths are shown.<br>' + lines.join('<br>') +
         '<br><b>Which set ' + (hard ? 'CANNOT make' : 'CAN make') + ' a triangle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Set ' + letters[(answerAt + 1) % 3], d: 'Add the two shorter sides of that set and compare with the longest.' },
        { t: 'Set ' + letters[(answerAt + 2) % 3], d: 'Add the two shorter sides of that set and compare with the longest.' },
        { t: 'All three sets', d: 'Only one set answers the question; test each with the triangle inequality.' }
      ], function () { return { t: 'None of them', d: 'Test each set: two shorter sides must add to more than the longest.' }; }),
      steps: sums.concat(['The answer is ' + ok]),
      fig: fig({ k: 'table', a: { head: ['Set', 'Side 1', 'Side 2', 'Side 3'],
        rows: [['A', sets[0][0], sets[0][1], sets[0][2]], ['B', sets[1][0], sets[1][1], sets[1][2]],
               ['C', sets[2][0], sets[2][1], sets[2][2]]], colw: 64 } })
    };
  }
  function t8l3B(hard) {
    var ok = 'Infinitely many triangles';
    if (!hard) {
      var a1 = pick([25, 30, 35, 40, 45, 50, 55]), a2 = pick([55, 60, 65, 70, 75]);
      if (a1 + a2 >= 180) a2 = 60;
      var a3 = 180 - a1 - a2;
      return {
        idea: 't8l3-many',
        q: 'You are given two angles of a triangle: <b>' + a1 + '°</b> and <b>' + a2 + '°</b>.<br><b>How many different triangles can you draw?</b>',
        ok: ok,
        wrong: fill3(ok, [
          { t: 'Exactly one triangle, of one fixed size', d: 'Angles fix the shape but not the size. Any size works.' },
          { t: 'No triangle at all', d: a1 + ' + ' + a2 + ' = ' + (a1 + a2) + '°, so a third angle of ' + a3 + '° is possible.' },
          { t: 'Exactly two triangles', d: 'You can draw the same shape larger or smaller as many times as you like.' }
        ], function () { return { t: 'Three triangles', d: 'The angles fix the shape, and any side length gives a bigger or smaller copy.' }; }),
        steps: ['The third angle is 180 − ' + a1 + ' − ' + a2 + ' = ' + a3 + '°',
                'The angles fix the shape but not the size', 'So there are ' + ok]
      };
    }
    var ang = pick([30, 35, 40, 45, 50, 60]), sd = pick([4, 5, 6, 8, 9, 10]);
    return {
      idea: 't8l3-many',
      q: 'You are given one angle of <b>' + ang + '°</b> and one side of <b>' + sd + ' cm</b>.<br><b>How many different triangles can you draw?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Exactly one triangle, of one fixed size', d: 'One angle and one side leave the other two sides free.' },
        { t: 'No triangle at all', d: 'A triangle with a ' + ang + '° angle and a ' + sd + ' cm side can be drawn.' },
        { t: 'Exactly two triangles', d: 'Nothing limits the other two sides to one or two lengths.' }
      ], function () { return { t: 'None, a side is missing', d: 'Nothing stops a triangle: only one side and one angle are fixed.' }; }),
      steps: ['One angle and one side do not fix the other two sides',
              'Those sides can take any lengths that close the shape', 'So there are ' + ok]
    };
  }
  function t8l3C(hard) {
    /* SSA: the side opposite the given angle lies between the height and the side
       beside the angle, so it cuts in two places and two triangles fit */
    var tb = pick([[30, 6, 4], [30, 8, 5], [30, 10, 6], [45, 6, 5], [45, 8, 6], [45, 10, 8]]);
    var ang = tb[0], beside = tb[1], opposite = tb[2];
    var ok = 'Two triangles, in two positions';
    return {
      idea: 't8l3-ssa',
      q: 'A triangle has an angle of <b>' + ang + '°</b>. The side next to that angle is <b>' + beside +
         ' cm</b> and the side opposite it is <b>' + opposite + ' cm</b>.<br><b>How many triangles fit these conditions?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Exactly one triangle, of one fixed size', d: 'The angle is not between the two sides, so the far side can swing to two places.' },
        { t: 'No triangle at all', d: 'The ' + opposite + ' cm side is long enough to reach the ' + beside + ' cm side.' },
        { t: 'Infinitely many triangles, of every size', d: 'Only two positions of the far side work, not infinitely many.' }
      ], function () { return { t: 'Three triangles', d: 'Draw the ' + ang + '° angle and the ' + beside + ' cm side, then swing the ' + opposite + ' cm side: it meets in two places.' }; }),
      steps: ['The ' + ang + '° angle is not between the two given sides, so this is SSA',
              'The ' + opposite + ' cm side is longer than the height and shorter than the ' + beside + ' cm side',
              'It cuts in two places, so ' + ok.toLowerCase() + ' fit']
    };
  }

  /* 8-4 angle relationships */
  function t8l4A(hard) {
    /* two angles in a ratio that add to 90 or 180 */
    var supp = Math.random() < 0.5, total = supp ? 180 : 90;
    var k = pick([2, 3, 4, 5]);
    var small = total / (k + 1);
    var big = small * k;
    var ok = hard ? String(big) + '°' : String(small) + '°';
    return {
      idea: 't8l4-compRatio',
      q: 'Two angles are <b>' + (supp ? 'supplementary' : 'complementary') + '</b>. One angle is <b>' + k + ' times</b> the other.<br><b>What is the ' + (hard ? 'larger' : 'smaller') + ' angle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(hard ? small : big) + '°', d: 'That is the ' + (hard ? 'smaller' : 'larger') + ' angle. The question asks for the ' + (hard ? 'larger' : 'smaller') + ' one.' },
        { t: String(total - big) + '°', d: 'The two angles add to ' + total + '°, and the larger is ' + big + '°.' },
        { t: String(Math.round(total / k)) + '°', d: 'They share the ' + total + '° in ' + (k + 1) + ' parts, not ' + k + '.' }
      ], function () { return { t: String(small + 3) + '°', d: 'x + ' + k + 'x = ' + total + ', so ' + (k + 1) + 'x = ' + total + ' and x = ' + small + '°.' }; }),
      steps: ['Let the smaller angle be x, so the larger is ' + k + 'x',
              'x + ' + k + 'x = ' + total + ', so ' + (k + 1) + 'x = ' + total,
              'x = ' + total + ' ÷ ' + (k + 1) + ' = ' + small + '°, and the larger is ' + big + '°',
              'Check: ' + small + ' + ' + big + ' = ' + total + ' ✓',
              'Answer: ' + ok]
    };
  }
  function t8l4B(hard) {
    /* vertical angles written as a multiple of x */
    var m = pick([2, 3, 4, 5]), xv = pick([15, 20, 25, 30, 35, 45]);
    var v = m * xv;
    if (v >= 180) { m = 3; xv = 45; v = 135; }
    var ok = String(xv);
    return {
      idea: 't8l4-vertAlgebra',
      q: 'Two straight lines cross. One of the angles is <b>' + v + '°</b>.<br>The angle opposite it is labelled <b>' + m + 'x</b>.<br><b>What is x?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(v), d: 'That is the angle itself. The question asks for x, and the angle is ' + m + 'x.' },
        { t: String(180 - v), d: 'The angle next to it is 180 − ' + v + '. The angle opposite it is equal to ' + v + '°.' },
        { t: String(Math.round(v / (m + 1) * 100) / 100), d: 'The angle is ' + m + 'x, so divide by ' + m + '.' }
      ], function () { return { t: String(xv + 5), d: m + 'x = ' + v + ', so x = ' + v + ' ÷ ' + m + ' = ' + xv + '.' }; }),
      steps: ['Angles opposite each other where two lines cross are equal', m + 'x = ' + v,
              'x = ' + v + ' ÷ ' + m + ' = ' + xv, 'Check: ' + m + ' × ' + xv + ' = ' + v + '° ✓', 'Answer: x = ' + ok]
    };
  }
  function t8l4C(hard) {
    /* exterior angle of a triangle equals the two remote interior angles */
    var a = pick([30, 35, 40, 45, 50, 55, 60, 65]);
    var dd = pick([5, 10, 15, 20]);
    if (a + (a + dd) >= 180) dd = 5;
    var b = a + dd, sum = a + b;
    var ok = String(sum) + '\u00b0';
    return {
      idea: 't8l4-triExt',
      q: 'In a triangle, the two remote interior angles are <b>' + a + '\u00b0</b> and <b>' + b + '\u00b0</b>.<br><b>What is the exterior angle at the third vertex?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(180 - sum) + '\u00b0', d: 'That is the third INTERIOR angle. The exterior angle equals the two remote interior angles added.' },
        { t: String(90 - a) + '\u00b0', d: 'That is a complementary angle, not an exterior angle.' },
        { t: String(b) + '\u00b0', d: 'Add BOTH remote interior angles, not just one.' },
        { t: String(sum + 10) + '\u00b0', d: 'Add the two interior angles exactly: ' + a + ' + ' + b + '.' }
      ], function () { return { t: String(180 - a) + '\u00b0', d: 'The exterior angle equals the sum of the two remote interior angles.' }; }),
      steps: ['Exterior angle = sum of the two remote interior angles', a + ' + ' + b + ' = ' + sum + '\u00b0', 'Answer: ' + ok]
    };
  }

  /* 8-5 circumference */
  function t8l5A(hard) {
    /* circumference, wrapped a number of times */
    var r = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]), rings = pick([2, 3, 4]);
    var one = Math.round(2 * 3.14 * r * 100) / 100;
    var ok = Math.round(one * rings * 100) / 100;
    return {
      idea: 't8l5-twoRings',
      q: 'A circular pool has a radius of <b>' + r + ' m</b>. Use π ≈ 3.14.<br>A rope is wrapped <b>' + rings + ' times</b> around the edge.<br><b>How much rope is used?</b>',
      ok: ok + ' m',
      wrong: fill3(ok + ' m', [
        { t: (Math.round(3.14 * r * 100) / 100) + ' m', d: 'That is half of one ring. C = 2 × π × r.' },
        { t: (Math.round(3.14 * r * r * 100) / 100) + ' m', d: 'That is the area inside the pool, not the distance around it.' },
        { t: one + ' m', d: 'That is one ring only. The rope goes round ' + rings + ' times, so multiply by ' + rings + '.' }
      ], function () { return { t: (Math.round((one * rings + 10) * 100) / 100) + ' m', d: 'One ring is 2 × 3.14 × ' + r + ' = ' + one + ' m, and there are ' + rings + ' rings.' }; }),
      steps: ['One ring = C = 2 × 3.14 × ' + r + ' = ' + one + ' m', rings + ' rings = ' + rings + ' × ' + one + ' = ' + ok + ' m', 'Rope = ' + ok + ' m']
    };
  }
  function t8l5B(hard) {
    /* wheel: easy one full turn, medium the number of turns for a given distance */
    if (!hard) {
      var d = pick([30, 40, 50, 60, 70, 80, 90, 100, 120]);
      var ok = Math.round(3.14 * d * 100) / 100;
      return {
        idea: 't8l5-roll',
        q: 'A bicycle wheel has a diameter of <b>' + d + ' cm</b>. Use π ≈ 3.14.<br><b>How far does the bicycle travel in one full turn of the wheel?</b>',
        ok: ok + ' cm',
        wrong: fill3(ok + ' cm', [
          { t: (Math.round(3.14 * d * d / 4 * 100) / 100) + ' cm', d: 'That is the area of the wheel, not the distance around it.' },
          { t: (Math.round(3.14 * d / 2 * 100) / 100) + ' cm', d: 'One turn covers the whole circumference, so use the full diameter: C = π × d.' },
          { t: d + ' cm', d: 'The wheel covers more than its diameter — it rolls all the way around.' }
        ], function () { return { t: (Math.round(3.14 * (d + 10) * 100) / 100) + ' cm', d: 'One turn covers C = π × ' + d + '.' }; }),
        steps: ['One full turn covers exactly one circumference', 'C = π × d = 3.14 × ' + d, 'Distance = ' + ok + ' cm']
      };
    }
    var dd = pick([50, 100, 60, 80]), turns = pick([2, 3, 4, 5, 6]);
    var per = Math.round(3.14 * dd * 100) / 100;
    var total = Math.round(per * turns * 100) / 100;
    return {
      idea: 't8l5-roll',
      q: 'A wheel has a diameter of <b>' + dd + ' cm</b>. Use π ≈ 3.14.<br>The bicycle travels <b>' + total + ' cm</b>.<br><b>How many full turns does the wheel make?</b>',
      ok: turns + ' turns',
      wrong: fill3(turns + ' turns', [
        { t: (Math.round(total / 3.14 / 100) / 100) + ' turns', d: 'One turn covers π × d = ' + per + ' cm, not 3.14 cm.' },
        { t: (turns + 1) + ' turns', d: 'Divide the distance by one circumference: ' + total + ' ÷ ' + per + '.' },
        { t: (turns * 2) + ' turns', d: 'Divide once by the circumference; do not double it.' }
      ], function () { return { t: (turns - 1) + ' turns', d: 'One turn = ' + per + ' cm, so ' + total + ' ÷ ' + per + ' = ' + turns + '.' }; }),
      steps: ['One turn covers C = 3.14 × ' + dd + ' = ' + per + ' cm', 'Turns = distance ÷ one circumference', total + ' ÷ ' + per + ' = ' + turns, 'Answer: ' + turns + ' turns']
    };
  }
  function t8l5C(hard) {
    /* arc of a semicircle (easy) or a quarter circle (medium) */
    var r = pick([2, 3, 4, 5, 6, 8, 10, 12, 14]);
    var whole = Math.round(3.14 * 2 * r * 100) / 100;
    var div = hard ? 4 : 2;
    var ok = Math.round(whole / div * 100) / 100;
    return {
      idea: 't8l5-semicircle',
      q: (hard ? 'A quarter circle' : 'A semicircle') + ' has diameter <b>' + (2 * r) + ' cm</b>. Use π ≈ 3.14.<br><b>What is the length of its curved edge?</b>',
      ok: ok + ' cm',
      wrong: fill3(ok + ' cm', [
        { t: whole + ' cm', d: 'That is the whole circle. A ' + (hard ? 'quarter' : 'half') + ' circle is ' + (hard ? 'one quarter' : 'half') + ' of it.' },
        { t: (Math.round(3.14 * r * r / div * 100) / 100) + ' cm', d: 'That is the AREA of the shape, not the curved edge.' },
        { t: (2 * r) + ' cm', d: 'That is the straight edge (the diameter). You want the curved part.' }
      ], function () { return { t: (Math.round(whole / 2 * 100) / 100) + ' cm', d: 'Whole circumference = ' + whole + ' cm, then divide by ' + div + '.' }; }),
      steps: ['Whole circumference = 3.14 × ' + (2 * r) + ' = ' + whole + ' cm',
              (hard ? 'A quarter circle is one quarter of it' : 'A semicircle is half of it'),
              'Curved edge = ' + ok + ' cm']
    };
  }

  /* 8-6 area of a circle */
  function t8l6A(hard) {
    /* easy: area from the radius. medium: the radius from the area (a reverse task) */
    if (!hard) {
      var r = pick([4, 5, 6, 7, 8, 9, 10, 12, 15]);
      var area = Math.round(3.14 * r * r * 100) / 100;
      return {
        idea: 't8l6-fromRadius',
        q: 'A circle has radius <b>' + r + ' cm</b>. Use π ≈ 3.14.<br><b>What is its area?</b>',
        ok: area + ' cm²',
        wrong: fill3(area + ' cm²', [
          { t: (Math.round(3.14 * 2 * r * 100) / 100) + ' cm²', d: 'That is the CIRCUMFERENCE, 2πr. Area uses r².' },
          { t: (Math.round(3.14 * r * 2 * 100) / 100) + ' cm²', d: 'Multiply π by r × r, not by r twice added.' },
          { t: (Math.round(3.14 * r * 4 * 100) / 100) + ' cm²', d: 'Use r², which is ' + (r * r) + ', not 4r.' },
          { t: (r * r) + ' cm²', d: 'That is r² only. Multiply by π as well.' }
        ], function () { return { t: (Math.round(3.14 * r * 3 * 100) / 100) + ' cm²', d: 'A = π × r² = 3.14 × ' + (r * r) + '.' }; }),
        steps: ['A = π × r²', 'A = 3.14 × ' + r + ' × ' + r, 'A = ' + area + ' cm²']
      };
    }
    var rr = pick([4, 5, 6, 8, 10, 12]);
    var given = Math.round(3.14 * rr * rr * 100) / 100;
    return {
      idea: 't8l6-fromRadius',
      q: 'A circle has an area of <b>' + given + ' cm²</b>. Use π ≈ 3.14.<br><b>What is its radius?</b>',
      ok: rr + ' cm',
      wrong: fill3(rr + ' cm', [
        { t: (rr * rr) + ' cm', d: 'That is the square of the radius. Divide the area by 3.14 first, then take the square root.' },
        { t: (Math.round(given / 3.14 / 2 * 100) / 100) + ' cm', d: 'Halving is what you do with a diameter. Here divide by 3.14, then square-root.' },
        { t: (2 * rr) + ' cm', d: 'That is the diameter. The radius is half of it.' }
      ], function () { return { t: (Math.round(given / 3.14 * 100) / 100) + ' cm', d: 'Divide ' + given + ' by 3.14 to get r², then square-root it.' }; }),
      steps: ['A = π × r², so r² = A ÷ π', 'r² = ' + given + ' ÷ 3.14 = ' + (rr * rr),
              'r = ' + rr + ' because ' + rr + ' × ' + rr + ' = ' + (rr * rr), 'Answer: ' + rr + ' cm']
    };
  }
  function t8l6B(hard) {
    /* easy: area from the diameter. medium: area from the circumference */
    if (!hard) {
      var d = pick([8, 10, 12, 14, 16, 18, 20, 24]);
      var r = d / 2;
      var area = Math.round(3.14 * r * r * 100) / 100;
      return {
        idea: 't8l6-fromDiameter',
        q: 'A circle has diameter <b>' + d + ' m</b>. Use π ≈ 3.14.<br><b>What is its area?</b>',
        ok: area + ' m²',
        wrong: fill3(area + ' m²', [
          { t: (Math.round(3.14 * d * d * 100) / 100) + ' m²', d: 'That squares the DIAMETER. Halve it first to get the radius.' },
          { t: (Math.round(3.14 * d * 100) / 100) + ' m²', d: 'That is the circumference. Area is π × r².' },
          { t: (Math.round(3.14 * r * 100) / 100) + ' m²', d: 'You need r squared, not r.' },
          { t: (d * d) + ' m²', d: 'That is the square of the diameter. Halve it first, then square, then multiply by 3.14.' }
        ], function () { return { t: (Math.round(3.14 * r * 3 * 100) / 100) + ' m²', d: 'Radius = ' + d + ' ÷ 2 = ' + r + ', then A = 3.14 × ' + r + '².' }; }),
        steps: ['Radius = ' + d + ' ÷ 2 = ' + r + ' m', 'A = 3.14 × ' + r + '² = 3.14 × ' + (r * r), 'A = ' + area + ' m²']
      };
    }
    var dd = pick([10, 12, 16, 20, 24, 30]);
    var rr = dd / 2;
    var circ = Math.round(3.14 * dd * 100) / 100;
    var area2 = Math.round(3.14 * rr * rr * 100) / 100;
    return {
      idea: 't8l6-fromDiameter',
      q: 'A circle has a circumference of <b>' + circ + ' cm</b>. Use π ≈ 3.14.<br><b>What is its area?</b>',
      ok: area2 + ' cm²',
      wrong: fill3(area2 + ' cm²', [
        { t: (Math.round(3.14 * circ * circ * 100) / 100) + ' cm²', d: 'The circumference is not the radius. Divide it by 3.14 to get the diameter first.' },
        { t: (Math.round(3.14 * rr * 100) / 100) + ' cm²', d: 'Use r², not r.' },
        { t: circ + ' cm²', d: 'That is the circumference again. You need π × r².' }
      ], function () { return { t: (Math.round(circ / 2 * 100) / 100) + ' cm²', d: 'C ÷ 3.14 gives the diameter, halve it for the radius, then use π × r².' }; }),
      steps: ['C = π × d, so d = ' + circ + ' ÷ 3.14 = ' + dd + ' cm', 'Radius = ' + dd + ' ÷ 2 = ' + rr + ' cm',
              'A = 3.14 × ' + rr + '² = ' + area2 + ' cm²']
    };
  }
  function t8l6C(hard) {
    /* easy: semicircle area. medium: quarter circle area */
    if (!hard) {
      var r = pick([2, 4, 6, 8, 10, 12, 14]);
      var whole = Math.round(3.14 * r * r * 100) / 100;
      var half = Math.round(3.14 * r * r / 2 * 100) / 100;
      return {
        idea: 't8l6-semicircle',
        q: 'A semicircle has radius <b>' + r + ' cm</b>. Use π ≈ 3.14.<br><b>What is its area?</b>',
        ok: half + ' cm²',
        wrong: fill3(half + ' cm²', [
          { t: whole + ' cm²', d: 'That is the whole circle. A semicircle is half of it.' },
          { t: (Math.round(3.14 * r * 2 * 100) / 100) + ' cm²', d: 'That is the whole circumference, not an area.' },
          { t: (Math.round(3.14 * r * r * 2 * 100) / 100) + ' cm²', d: 'A semicircle is half the circle, so divide by 2, not multiply.' }
        ], function () { return { t: (r * r) + ' cm²', d: 'Use π × r², then halve it.' }; }),
        steps: ['Whole circle area = 3.14 × ' + r + '² = ' + whole + ' cm²', 'Halve it for the semicircle', 'Area = ' + half + ' cm²']
      };
    }
    var rq = pick([2, 4, 6, 8, 10, 12, 20]);
    var wholeQ = Math.round(3.14 * rq * rq * 100) / 100;
    var quarter = Math.round(3.14 * rq * rq / 4 * 100) / 100;
    return {
      idea: 't8l6-semicircle',
      q: 'A quarter circle has radius <b>' + rq + ' cm</b>. Use π ≈ 3.14.<br><b>What is its area?</b>',
      ok: quarter + ' cm²',
      wrong: fill3(quarter + ' cm²', [
        { t: wholeQ + ' cm²', d: 'That is the whole circle. A quarter circle is one quarter of it.' },
        { t: (Math.round(wholeQ / 2 * 100) / 100) + ' cm²', d: 'Halving gives a semicircle. This is a quarter circle, so divide by 4.' },
        { t: (Math.round(3.14 * rq / 2 * 100) / 100) + ' cm²', d: 'That uses the radius, not r². Area needs r².' }
      ], function () { return { t: (Math.round(wholeQ * 2 * 100) / 100) + ' cm²', d: 'Whole circle is ' + wholeQ + ' cm², then divide by 4.' }; }),
      steps: ['Whole circle area = 3.14 × ' + rq + '² = ' + wholeQ + ' cm²', 'A quarter circle is one quarter of it', 'Area = ' + quarter + ' cm²']
    };
  }

  /* 8-7 cross sections */
  var T8L7A_SOLID = ['cylinder', 'cone', 'cylinder', 'cone', 'cylinder', 'cone'];
  var t8l7Ai = 0;
  function t8l7A(hard) {
    var L = pick([6, 8, 10, 12]);
    var W = pick([3, 4, 5]);
    var H = pick([9, 12, 15, 18]);
    var ok = L + ' cm by ' + W + ' cm';
    return {
      idea: 't8l7-dims',
      fig: fig({ k: 'slice', a: { shape: 'prism', mode: 'parallel' } }),
      q: 'A rectangular prism is <b>' + L + ' cm long, ' + W + ' cm wide and ' + H + ' cm tall</b>.<br>It is cut by a plane <b>parallel to its ' + L + ' cm by ' + W + ' cm base</b>.<br><b>What are the dimensions of the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: L + ' cm by ' + H + ' cm', d: 'The cut runs parallel to the ' + L + ' by ' + W + ' face, so the height is not part of it.' },
        { t: W + ' cm by ' + H + ' cm', d: 'That is a side face. The cut copies the face it runs parallel to.' },
        { t: L + ' cm by ' + W + ' cm by ' + H + ' cm', d: 'A cross section is a flat face with two dimensions, not the whole solid.' }
      ], function () { return { t: (L + 1) + ' cm by ' + W + ' cm', d: 'A parallel cut is an exact copy of the ' + L + ' by ' + W + ' base.' }; }),
      steps: ['The cut is parallel to the ' + L + ' cm by ' + W + ' cm base', 'A parallel cut is a copy of that face', 'So the cross section is ' + L + ' cm by ' + W + ' cm']
    };
  }
  var T8L7B_D = [6, 8, 10, 12, 14, 16];
  var t8l7Bi = 0;
  function t8l7B(hard) {
    var d = T8L7B_D[t8l7Bi++ % T8L7B_D.length];
    var h = pick([7, 9, 11, 13, 15, 17]);
    var ok = 'A rectangle';
    return {
      idea: 't8l7-cylinderVert',
      fig: fig({ k: 'slice', a: { shape: 'cylinder', mode: 'vertical' } }),
      q: 'A cylinder <b>' + d + ' cm</b> across and <b>' + h + ' cm</b> tall is cut by a plane <b>through its top and bottom centres</b>, perpendicular to the base.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A circle', d: 'A circle appears when the cut is parallel to the base.' },
        { t: 'A square', d: 'The width is the ' + d + ' cm diameter and the height is ' + h + ' cm. They are not equal.' },
        { t: 'A triangle', d: 'Both cut edges are straight and parallel, so the shape has four sides.' }
      ], function () { return { t: 'A parallelogram', d: 'The cut has two straight vertical edges joined by the flat top and bottom widths.' }; }),
      steps: ['The cut runs straight down through the cylinder', 'Its width is the diameter, ' + d + ' cm, and its height is ' + h + ' cm', 'So the cross section is a rectangle']
    };
  }
  var T8L7C_S = [4, 6, 8, 10, 12, 14];
  var t8l7Ci = 0;
  function t8l7C(hard) {
    var s0 = T8L7C_S[t8l7Ci++ % T8L7C_S.length];
    var h = pick([6, 9, 12, 15, 18, 21]);
    var ok = 'A square';
    return {
      idea: 't8l7-pyramid',
      fig: fig({ k: 'slice', a: { shape: 'pyramid', mode: 'parallel' } }),
      q: 'A square pyramid <b>' + s0 + ' cm</b> along each side of its base and <b>' + h + ' cm</b> tall is cut by a plane <b>parallel to its base</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A triangle', d: 'A cut through the apex gives a triangle. Parallel to the base gives a square.' },
        { t: 'A rectangle that is not a square', d: 'A cut parallel to a square base gives a smaller square.' },
        { t: 'A circle', d: 'A pyramid has flat faces, so the cut has straight edges.' }
      ], function () { return { t: 'A trapezoid', d: 'The cut copies the square base, just smaller.' }; }),
      steps: ['The base of the pyramid is a square', 'A cut parallel to the base copies it', 'So the cross section is a square']
    };
  }

  /* 8-8 surface area */
  function t8l8A(hard) {
    /* the base generator already asks edge -> surface area, so these go the other way:
       easy: surface area -> one face. medium: surface area -> volume (two steps). */
    if (!hard) {
      var e = pick([2, 3, 4, 5, 6, 7, 8, 9, 10]);
      var sa = 6 * e * e, face = e * e;
      return {
        idea: 't8l8-cube',
        q: 'A cube has a surface area of <b>' + sa + ' cm²</b>.<br><b>What is the area of one face?</b>',
        ok: face + ' cm²',
        wrong: fill3(face + ' cm²', [
          { t: sa + ' cm²', d: 'That is the area of ALL six faces, not one.' },
          { t: e + ' cm²', d: 'That is the edge length, not an area.' },
          { t: (2 * face) + ' cm²', d: 'A cube has six equal faces, so divide by 6, not by 3.' }
        ], function () { return { t: (face + 6) + ' cm²', d: 'Six equal faces share ' + sa + ' cm², so one face is ' + sa + ' ÷ 6.' }; }),
        steps: ['A cube has 6 equal faces', 'One face = ' + sa + ' ÷ 6 = ' + face + ' cm²', 'Answer: ' + face + ' cm²']
      };
    }
    var e2 = pick([2, 3, 4, 5, 6, 7, 8]);
    var sa2 = 6 * e2 * e2, vol = e2 * e2 * e2;
    return {
      idea: 't8l8-cube',
      q: 'A cube has a surface area of <b>' + sa2 + ' cm²</b>.<br><b>What is its volume?</b>',
      ok: vol + ' cm³',
      wrong: fill3(vol + ' cm³', [
        { t: (e2 * e2) + ' cm³', d: 'That is one face. Volume is edge × edge × edge.' },
        { t: sa2 + ' cm³', d: 'That is the surface area, not the volume.' },
        { t: (e2 * 6) + ' cm³', d: 'Six times the edge is not a volume.' }
      ], function () { return { t: (vol + e2) + ' cm³', d: 'One face is ' + sa2 + ' ÷ 6 = ' + (e2 * e2) + ', so the edge is ' + e2 + ' and the volume is ' + e2 + '³.' }; }),
      steps: ['One face = ' + sa2 + ' ÷ 6 = ' + (e2 * e2) + ' cm²', 'Edge = ' + e2 + ' cm, because ' + e2 + ' × ' + e2 + ' = ' + (e2 * e2),
              'Volume = ' + e2 + ' × ' + e2 + ' × ' + e2 + ' = ' + vol + ' cm³']
    };
  }
  function t8l8B(hard) {
    /* the base asks for all six faces, so these count the faces a real object actually has */
    var l = pick([3, 4, 5, 6, 7, 8, 9, 10]), w = pick([2, 3, 4, 5, 6]), h = pick([2, 3, 4, 5, 6]);
    if (!hard) {
      var open = l * w + 2 * l * h + 2 * w * h;
      return {
        idea: 't8l8-prism',
        q: 'An open box is <b>' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm tall</b> and has <b>no lid</b>.<br><b>How much card is needed to make it?</b>',
        ok: open + ' cm²',
        wrong: fill3(open + ' cm²', [
          { t: (2 * (l * w + l * h + w * h)) + ' cm²', d: 'That includes a lid. This box has no lid, so count 5 faces.' },
          { t: (l * w * h) + ' cm²', d: 'That is the volume, not the card used.' },
          { t: (2 * l * h + 2 * w * h) + ' cm²', d: 'That leaves out the base: ' + l + ' × ' + w + '.' }
        ], function () { return { t: (open + l) + ' cm²', d: 'Base ' + l + '×' + w + ' plus two ' + l + '×' + h + ' sides plus two ' + w + '×' + h + ' sides.' }; }),
        steps: ['Base: ' + l + ' × ' + w + ' = ' + (l * w), 'Two long sides: 2 × ' + l + ' × ' + h + ' = ' + (2 * l * h),
                'Two short sides: 2 × ' + w + ' × ' + h + ' = ' + (2 * w * h), 'Total card = ' + open + ' cm²']
      };
    }
    var tube = 2 * l * h + 2 * w * h;
    return {
      idea: 't8l8-prism',
      q: 'A box is <b>' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm tall</b> and has <b>no lid and no base</b>, so it is a tube.<br><b>How much card is needed?</b>',
      ok: tube + ' cm²',
      wrong: fill3(tube + ' cm²', [
        { t: (2 * (l * w + l * h + w * h)) + ' cm²', d: 'That counts all six faces. A tube has only its four sides.' },
        { t: (tube + l * w) + ' cm²', d: 'That includes one end. This tube has no ends.' },
        { t: (l * w * h) + ' cm²', d: 'That is the volume, not the card.' }
      ], function () { return { t: (tube + 2 * l * w) + ' cm²', d: 'Only the four sides: 2 × ' + l + ' × ' + h + ' plus 2 × ' + w + ' × ' + h + '.' }; }),
      steps: ['Two long sides: 2 × ' + l + ' × ' + h + ' = ' + (2 * l * h), 'Two short sides: 2 × ' + w + ' × ' + h + ' = ' + (2 * w * h),
              'No ends at all', 'Total card = ' + tube + ' cm²']
    };
  }
  function t8l8C(hard) {
    /* easy: closed cylinder. medium: a can with no lid */
    var r = pick([2, 3, 4, 5, 6]), h = pick([4, 5, 6, 8, 10, 12]);
    var bases = Math.round(2 * 3.14 * r * r * 100) / 100;
    var side = Math.round(2 * 3.14 * r * h * 100) / 100;
    if (!hard) {
      var ok = Math.round((bases + side) * 100) / 100;
      return {
        idea: 't8l8-cylinder',
        q: 'A cylinder has radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b>. Use π ≈ 3.14.<br><b>What is its surface area?</b>',
        ok: ok + ' cm²',
        wrong: fill3(ok + ' cm²', [
          { t: (Math.round(3.14 * r * r * h * 100) / 100) + ' cm²', d: 'That is the VOLUME. Surface area covers the two circles and the curved side.' },
          { t: side + ' cm²', d: 'That is only the curved side. Add the two circular bases.' },
          { t: (Math.round(3.14 * r * r * 100) / 100) + ' cm²', d: 'That is one base. There are two bases plus the curved side.' }
        ], function () { return { t: bases + ' cm²', d: 'Use 2πr² + 2πrh.' }; }),
        steps: ['Two bases: 2 × 3.14 × ' + r + '² = ' + bases, 'Curved side: 2 × 3.14 × ' + r + ' × ' + h + ' = ' + side, 'Total = ' + ok + ' cm²']
      };
    }
    var oneBase = Math.round(3.14 * r * r * 100) / 100;
    var can = Math.round((oneBase + side) * 100) / 100;
    return {
      idea: 't8l8-cylinder',
      q: 'A can has radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b> and <b>no lid</b>. Use π ≈ 3.14.<br><b>How much metal does it need?</b>',
      ok: can + ' cm²',
      wrong: fill3(can + ' cm²', [
        { t: (Math.round((bases + side) * 100) / 100) + ' cm²', d: 'That counts two circular ends. A can with no lid has only the bottom.' },
        { t: side + ' cm²', d: 'That is the curved side only. Add the bottom circle.' },
        { t: (Math.round(3.14 * r * r * h * 100) / 100) + ' cm²', d: 'That is the volume, not the metal.' }
      ], function () { return { t: (Math.round((2 * oneBase + side) * 100) / 100) + ' cm²', d: 'Bottom ' + oneBase + ' plus the curved side ' + side + '.' }; }),
      steps: ['Bottom: 3.14 × ' + r + '² = ' + oneBase, 'Curved side: 2 × 3.14 × ' + r + ' × ' + h + ' = ' + side, 'Total metal = ' + can + ' cm²']
    };
  }

  /* 8-9 volume */
  function t8l9D(hard) {
    var b = pick([12, 15, 20, 24, 30]), h = pick([4, 5, 6, 8]);
    var V = b * h;
    var ok = h + ' cm';
    return {
      idea: 't8l9-missing',
      q: 'A prism has a volume of <b>' + V + ' cm³</b> and a base area of <b>' + b + ' cm²</b>.<br><b>What is its height?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: V + ' cm', d: 'That is the volume itself. V = B × h, so height = volume ÷ base area.' },
        { t: (V - b) + ' cm', d: 'Subtracting undoes adding, not multiplying: divide ' + V + ' by ' + b + '.' },
        { t: (Math.round(b / h * 100) / 100) + ' cm', d: 'You divided the wrong way round: ' + V + ' ÷ ' + b + ' = ' + h + '.' }
      ], function () { return { t: (h + 1) + ' cm', d: 'h = V ÷ B = ' + V + ' ÷ ' + b + ' = ' + h + '.' }; }),
      steps: ['V = B × h', 'h = V ÷ B = ' + V + ' ÷ ' + b, 'h = ' + h + ' cm']
    };
  }
  function t8l9E(hard) {
    var l1 = pick([4, 5, 6]), w1 = pick([3, 4]), h1 = pick([5, 6, 8]);
    var l2 = pick([3, 4]), w2 = pick([5, 6]), h2 = pick([4, 5, 7]);
    var v1 = l1 * w1 * h1, v2 = l2 * w2 * h2;
    while (v1 === v2) { w2 = w2 + 1; v2 = l2 * w2 * h2; }
    var big = v1 > v2 ? 'A' : 'B';
    var ok = 'Box ' + big + ' — by ' + Math.abs(v1 - v2) + ' cm³';
    var small = big === 'A' ? 'B' : 'A';
    return {
      idea: 't8l9-compare',
      q: 'Two boxes:<br><b>A:</b> ' + l1 + ' cm × ' + w1 + ' cm × ' + h1 + ' cm<br><b>B:</b> ' + l2 + ' cm × ' + w2 + ' cm × ' + h2 + ' cm<br><b>Which box holds more, and by how much?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Box ' + small + ' — by ' + Math.abs(v1 - v2) + ' cm³', d: 'Box A holds ' + v1 + ' cm³ and Box B holds ' + v2 + ' cm³.' },
        { t: 'They hold the same', d: 'A = ' + v1 + ' cm³, B = ' + v2 + ' cm³ — not equal.' },
        { t: 'Box ' + big + ' — by ' + (l1 * w1 + l1 * h1 + w1 * h1) + ' cm³', d: 'That is a surface area, not a volume. Multiply the three dimensions.' }
      ], function () { return { t: 'Box ' + big + ' — by ' + (Math.abs(v1 - v2) + 2) + ' cm³', d: 'A = ' + v1 + ' cm³, B = ' + v2 + ' cm³, so the difference is ' + Math.abs(v1 - v2) + ' cm³.' }; }),
      steps: ['A = ' + l1 + ' × ' + w1 + ' × ' + h1 + ' = ' + v1 + ' cm³', 'B = ' + l2 + ' × ' + w2 + ' × ' + h2 + ' = ' + v2 + ' cm³', 'Difference = ' + Math.abs(v1 - v2) + ' cm³, so Box ' + big + ' holds more']
    };
  }
  function t8l9F(hard) {
    var r = pick([2, 3, 5]), h = pick([6, 9, 12]);
    var cyl = Math.round(3.14 * r * r * h * 100) / 100;
    var cone = Math.round(3.14 * r * r * h / 3 * 100) / 100;
    var ok = 'He left out the one third — the cone is ' + cone + ' cm³';
    return {
      idea: 't8l9-error',
      q: 'FIND THE ERROR — Ali worked out the volume of a <b>cone</b> with radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b> and wrote <b>' + cyl + ' cm³</b>.<br><b>What went wrong, and what is the correct volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Nothing — that is the correct volume of the cone', d: 'A cone is one third of the cylinder with the same base and height.' },
        { t: 'He used the wrong value of π, not 3.14', d: 'π ≈ 3.14 is fine here. The missing step is the one third.' },
        { t: 'He used the diameter in place of the radius', d: 'The radius ' + r + ' cm is used correctly. The one third is missing.' }
      ], function () { return { t: 'He divided by 2 — the volume is ' + (Math.round(3.14 * r * r * h / 2 * 100) / 100) + ' cm³', d: 'A cone is one third of the cylinder: ' + cyl + ' ÷ 3 = ' + cone + ' cm³.' }; }),
      steps: ['Cylinder with the same base and height: ' + cyl + ' cm³', 'A cone is one third of that cylinder', 'V = ' + cyl + ' ÷ 3 = ' + cone + ' cm³']
    };
  }
  function t8l9G(hard) {
    var s2 = 2, l = pick([4, 6, 8]), w = pick([4, 6]), h = pick([4, 6]);
    var n = (l / s2) * (w / s2) * (h / s2);
    var ok = n + ' cubes';
    return {
      idea: 't8l9-packing',
      q: 'A box is <b>' + l + ' cm by ' + w + ' cm by ' + h + ' cm</b>.<br><b>How many cubes with edges of 2 cm fit inside it?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (l * w * h) + ' cubes', d: 'That is the volume in cm³, not the number of cubes. Each cube takes 2 × 2 × 2 = 8 cm³.' },
        { t: ((l / s2) * (w / s2) + (h / s2)) + ' cubes', d: 'Multiply the three counts, do not add the third one.' },
        { t: ((l / s2) + (w / s2) + (h / s2)) + ' cubes', d: 'Adding the counts is not packing. Along, across and up multiply.' }
      ], function () { return { t: (n + 2) + ' cubes', d: 'Along: ' + (l / s2) + ', across: ' + (w / s2) + ', up: ' + (h / s2) + ', so ' + n + ' cubes.' }; }),
      steps: ['Along: ' + l + ' ÷ 2 = ' + (l / s2), 'Across: ' + w + ' ÷ 2 = ' + (w / s2), 'Up: ' + h + ' ÷ 2 = ' + (h / s2), 'Total = ' + n + ' cubes']
    };
  }
  function t8l9A(hard) {
    var l = pick([4, 6, 8]), w = pick([2, 3, 5]), h = pick([3, 5, 7]);
    var ok = String(l * w * h);
    return {
      idea: 't8l9-volume',
      q: 'A rectangular prism is <b>' + l + ' cm by ' + w + ' cm by ' + h + ' cm</b>.<br><b>What is its volume?</b>',
      ok: ok + ' cm³',
      wrong: fill3(ok + ' cm³', [
        { t: String(2 * (l * w + l * h + w * h)) + ' cm³', d: 'That is the SURFACE AREA. Volume multiplies the three dimensions.' },
        { t: String(l * w) + ' cm³', d: 'That is the area of the base. Multiply by the height.' },
        { t: String(l + w + h) + ' cm³', d: 'Add the dimensions is not volume. Multiply them.' }
      ], function () { return { t: String(l * w + h) + ' cm³', d: 'V = length × width × height.' }; }),
      steps: ['V = l × w × h', l + ' × ' + w + ' × ' + h + ' = ' + ok + ' cm³']
    };
  }
  function t8l9B(hard) {
    var r = pick([2, 3, 5]), h = pick([5, 8, 10]);
    var ok = String(Math.round(3.14 * r * r * h * 100) / 100);
    return {
      idea: 't8l9-volume',
      q: 'A cylinder has radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b>. Use π ≈ 3.14.<br><b>What is its volume?</b>',
      ok: ok + ' cm³',
      wrong: fill3(ok + ' cm³', [
        { t: String(Math.round(2 * 3.14 * r * (r + h) * 100) / 100) + ' cm³', d: 'That is the SURFACE AREA. Volume is the base area times the height.' },
        { t: String(Math.round(3.14 * r * h * 100) / 100) + ' cm³', d: 'The base area uses r², not r.' },
        { t: String(Math.round(2 * 3.14 * r * h * 100) / 100) + ' cm³', d: 'That is the curved surface. Multiply the circle area by the height.' }
      ], function () { return { t: String(Math.round(3.14 * r * h * 100) / 100) + ' cm³', d: 'V = π r² h.' }; }),
      steps: ['Base area = 3.14 × ' + r + '² = ' + (Math.round(3.14 * r * r * 100) / 100), 'Multiply by height ' + h, 'V = ' + ok + ' cm³']
    };
  }
  function t8l9C(hard) {
    var r = pick([2, 4, 6]), h = pick([6, 10, 12]);
    var ok = String(Math.round(3.14 * r * r * h / 3 * 100) / 100);
    return {
      idea: 't8l9-volume',
      q: 'A cone has radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b>. Use π ≈ 3.14.<br><b>What is its volume?</b>',
      ok: ok + ' cm³',
      wrong: fill3(ok + ' cm³', [
        { t: String(Math.round(3.14 * r * r * h * 100) / 100) + ' cm³', d: 'That is the cylinder with the same base and height. A cone is one third of it.' },
        { t: String(Math.round(3.14 * r * h / 3 * 100) / 100) + ' cm³', d: 'The base area uses r², not r.' },
        { t: String(Math.round(3.14 * r * r * h / 2 * 100) / 100) + ' cm³', d: 'A cone is one third of the cylinder, not one half.' }
      ], function () { return { t: String(Math.round(3.14 * r * r * 100) / 100) + ' cm³', d: 'V = (1/3) π r² h.' }; }),
      steps: ['Base area = 3.14 × ' + r + '² = ' + (Math.round(3.14 * r * r * 100) / 100), 'Multiply by height and divide by 3', 'V = ' + ok + ' cm³']
    };
  }

  addIdeas(T8.lessons[0].gen, [t8l1A, t8l1B, t8l1C]);
  addIdeas(T8.lessons[1].gen, [t8l2A, t8l2B, t8l2C]);
  addIdeas(T8.lessons[2].gen, [t8l3A, t8l3B, t8l3C]);
  addIdeas(T8.lessons[3].gen, [t8l4A, t8l4B, t8l4C]);
  addIdeas(T8.lessons[4].gen, [t8l5A, t8l5B, t8l5C]);
  addIdeas(T8.lessons[5].gen, [t8l6A, t8l6B, t8l6C]);
  addIdeas(T8.lessons[6].gen, [t8l7A, t8l7B, t8l7C]);
  addIdeas(T8.lessons[7].gen, [t8l8A, t8l8B, t8l8C]);
  addIdeas(T8.lessons[8].gen, [t8l9A, t8l9B, t8l9C, t8l9D, t8l9E, t8l9F, t8l9G]);


  function moreIdeas(G, fns) {
    G.easyX = (G.easyX || []).concat(fns.map(function (f) { return function () { return f(0); }; }));
    G.mediumX = (G.mediumX || []).concat(fns.map(function (f) { return function () { return f(1); }; }));
  }
  function LbyCode(T, code) {
    for (var i = 0; i < T.lessons.length; i++) if (T.lessons[i].code === code) return T.lessons[i];
    return null;
  }

  /* ══════════ أفكار إضافية · توبيك 8 ══════════ */
  /* ---- 8-1 ---- */
  function t8n1A(hard) {
    var unit = ri(2, hard ? 12 : 8), cm = ri(2, hard ? 9 : 6);
    var ok = String(unit * cm) + ' m';
    return {
      idea: 't8n1-real-length',
      q: 'A scale drawing uses <b>1 cm = ' + unit + ' m</b>.<br>A room is <b>' + cm + ' cm</b> on the drawing.<br><b>What is the real length?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(cm + unit) + ' m', d: 'Multiply, do not add: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(cm) + ' m', d: 'Each cm is ' + unit + ' m: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' },
        { t: String(Math.round(cm / unit * 100) / 100) + ' m', d: 'Multiply by the scale: ' + cm + ' × ' + unit + ' = ' + (cm * unit) + '.' }
      ], function () { return { t: String(cm * unit + unit) + ' m', d: cm + ' × ' + unit + ' = ' + (cm * unit) + ' m.' }; }),
      steps: ['1 cm = ' + unit + ' m', cm + ' × ' + unit + ' = ' + (cm * unit), 'Answer: ' + ok]
    };
  }
  function t8n1B(hard) {
    var cm = ri(2, hard ? 9 : 6), real = ri(2, hard ? 12 : 8);
    var ok = String(cm * real * 100) + ' cm';
    return {
      idea: 't8n1-ratio-scale',
      q: 'A map has the scale <b>1 : ' + (real * 100) + '</b>. A wall is <b>' + cm + ' cm</b> on the map.<br><b>What is the real length?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(cm * real) + ' cm', d: 'The scale is 1 : ' + (real * 100) + ', so multiply by ' + (real * 100) + ': ' + cm + ' × ' + (real * 100) + ' = ' + (cm * real * 100) + ' cm.' },
        { t: String(cm + real * 100) + ' cm', d: 'Multiply by ' + (real * 100) + ', do not add.' },
        { t: String(real * 100) + ' cm', d: 'That is 1 cm. For ' + cm + ' cm multiply by ' + cm + '.' }
      ], function () { return { t: String(cm * real * 100 + 100) + ' cm', d: cm + ' × ' + (real * 100) + ' = ' + (cm * real * 100) + ' cm.' }; }),
      steps: ['The scale 1 : ' + (real * 100) + ' means 1 cm stands for ' + (real * 100) + ' cm', cm + ' × ' + (real * 100) + ' = ' + (cm * real * 100) + ' cm', 'Answer: ' + ok]
    };
  }
  function t8n1C(hard) {
    var carM = pick([4, 5, 6, 4.5]), cm = pick([4, 5, 8]);
    var ok = '1 cm = ' + Math.round((carM / cm) * 100) / 100 + ' m';
    return {
      idea: 't8n1-find-scale',
      q: 'A drawing of a car is <b>' + cm + ' cm</b> long. The real car is <b>' + carM + ' m</b> long.<br><b>What is the scale?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1 cm = ' + Math.round((cm / carM) * 100) / 100 + ' m', d: 'Divide the real length by the drawing length: ' + carM + ' ÷ ' + cm + ' = ' + (Math.round((carM / cm) * 100) / 100) + '.' },
        { t: '1 cm = ' + carM + ' m', d: 'That is for the whole car. For 1 cm: ' + carM + ' ÷ ' + cm + ' = ' + (Math.round((carM / cm) * 100) / 100) + '.' },
        { t: '1 cm = ' + cm + ' m', d: 'Divide the real length by ' + cm + ': ' + carM + ' ÷ ' + cm + ' = ' + (Math.round((carM / cm) * 100) / 100) + '.' }
      ], function () { return { t: '1 cm = ' + (carM + cm) + ' m', d: carM + ' ÷ ' + cm + ' = ' + (Math.round((carM / cm) * 100) / 100) + ' m for each cm.' }; }),
      steps: ['Real length ÷ drawing length = scale', carM + ' ÷ ' + cm + ' = ' + (Math.round((carM / cm) * 100) / 100), 'Answer: ' + ok]
    };
  }
  function t8n1D(hard) {
    var w1 = ri(2, hard ? 6 : 4), h1 = w1 + ri(2, hard ? 6 : 4), w2 = w1 * ri(2, hard ? 3 : 2);
    var h2 = (h1 * w2) / w1;
    var ok = String(h2) + ' cm';
    return {
      idea: 't8n1-enlarge',
      q: 'A photo is <b>' + w1 + ' cm wide</b> and <b>' + h1 + ' cm tall</b>. It is enlarged so the width becomes <b>' + w2 + ' cm</b>.<br><b>What is the new height?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(h1 + (w2 - w1)) + ' cm', d: 'The height grows by the same factor: ' + w2 + ' ÷ ' + w1 + ' = ' + (w2 / w1) + '.' },
        { t: String(h1) + ' cm', d: 'The height grows too: ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' },
        { t: String(w2) + ' cm', d: 'That is the new width. Height = ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' }
      ], function () { return { t: String(h2 + 1) + ' cm', d: h1 + ' × ' + (w2 / w1) + ' = ' + h2 + '.' }; }),
      steps: ['Scale factor: ' + w2 + ' ÷ ' + w1 + ' = ' + (w2 / w1), 'New height: ' + h1 + ' × ' + (w2 / w1) + ' = ' + h2, 'Answer: ' + ok]
    };
  }
  function t8n1E(hard) {
    var scale = pick([50, 20, 25, 100]), doorM = pick([2, 1, 3]);
    var ok = String(Math.round((doorM * 100) / scale * 100) / 100) + ' cm';
    return {
      idea: 't8n1-model-height',
      q: 'A model uses the scale <b>1 : ' + scale + '</b>. A real door is <b>' + doorM + ' m</b> tall.<br><b>How tall is the door on the model?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: String(doorM * scale) + ' cm', d: 'The model is smaller, so divide: ' + (doorM * 100) + ' ÷ ' + scale + ' = ' + (Math.round((doorM * 100) / scale * 100) / 100) + ' cm.' },
        { t: String(doorM) + ' cm', d: '1 m = 100 cm, so divide ' + (doorM * 100) + ' by ' + scale + '.' },
        { t: String(doorM * 100) + ' cm', d: 'That is the real height in cm. The model is ' + (Math.round((doorM * 100) / scale * 100) / 100) + ' cm.' }
      ], function () { return { t: String(Math.round((doorM * 100) / scale * 100) / 100 + 1) + ' cm', d: (doorM * 100) + ' ÷ ' + scale + ' = ' + (Math.round((doorM * 100) / scale * 100) / 100) + ' cm.' }; }),
      steps: ['Real height in cm: ' + doorM + ' × 100 = ' + (doorM * 100), 'Model: ' + (doorM * 100) + ' ÷ ' + scale + ' = ' + (Math.round((doorM * 100) / scale * 100) / 100), 'Answer: ' + ok]
    };
  }
  function t8n1F(hard) {
    var m = ri(2, hard ? 9 : 6), cm = pick([4, 5, 2]);
    var ok = '1 cm = ' + Math.round((m / cm) * 100) / 100 + ' m';
    return {
      idea: 't8n1-which-scale',
      q: 'Which scale makes a real <b>' + m + ' m</b> wall exactly <b>' + cm + ' cm</b> on paper?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '1 cm = ' + Math.round((cm / m) * 100) / 100 + ' m', d: 'Divide the real length by the drawing length: ' + m + ' ÷ ' + cm + ' = ' + (Math.round((m / cm) * 100) / 100) + '.' },
        { t: '1 cm = ' + m + ' m', d: 'That is the whole wall. For 1 cm: ' + m + ' ÷ ' + cm + ' = ' + (Math.round((m / cm) * 100) / 100) + '.' },
        { t: '1 cm = ' + cm + ' m', d: 'Divide ' + m + ' by ' + cm + ': ' + (Math.round((m / cm) * 100) / 100) + ' m for each cm.' }
      ], function () { return { t: '1 cm = ' + (m + cm) + ' m', d: m + ' ÷ ' + cm + ' = ' + (Math.round((m / cm) * 100) / 100) + ' m.' }; }),
      steps: ['Real ÷ drawing = scale', m + ' ÷ ' + cm + ' = ' + (Math.round((m / cm) * 100) / 100), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T8, '8-1').gen, [t8n1A, t8n1B, t8n1C, t8n1D, t8n1E, t8n1F]);

  /* ---- 8-2 ---- */
  function t8n2A(hard) {
    var a = ri(3, 6), b = a + 1, c = b + 1;
    var ok = 'Exactly one triangle';
    return {
      idea: 't8n2-sss-unique',
      q: 'A triangle has sides <b>' + a + ' cm</b>, <b>' + b + ' cm</b> and <b>' + c + ' cm</b>.<br><b>How many different triangles can you draw?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No triangle at all', d: 'Check the triangle rule: ' + a + ' + ' + b + ' = ' + (a + b) + ' > ' + c + ', so a triangle exists.' },
        { t: 'More than one triangle', d: 'Three side lengths fix the triangle, so there is exactly one.' },
        { t: 'Exactly two triangles', d: 'Three sides give exactly one triangle.' }
      ], function () { return { t: 'It depends on the angles', d: 'Three sides always give exactly one triangle.' }; }),
      steps: ['Check: ' + a + ' + ' + b + ' = ' + (a + b) + ' > ' + c, 'Three sides fix the shape', 'Exactly one triangle']
    };
  }
  function t8n2B(hard) {
    var a = ri(2, 4), b = a + 1, c = a + b + ri(1, 5);
    var ok = 'No — ' + a + ' + ' + b + ' = ' + (a + b) + ', which is less than ' + c;
    return {
      idea: 't8n2-impossible',
      q: 'Can you draw a triangle with sides <b>' + a + ' cm</b>, <b>' + b + ' cm</b> and <b>' + c + ' cm</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — any three sides make a triangle', d: 'The two shorter sides must add to more than the longest: ' + a + ' + ' + b + ' = ' + (a + b) + ' < ' + c + '.' },
        { t: 'Yes — if the two angles are right', d: 'Angles cannot fix it. The sides ' + a + ', ' + b + ' and ' + c + ' cannot close up.' },
        { t: 'Yes — exactly one triangle fits', d: 'The two shorter sides do not reach: ' + (a + b) + ' < ' + c + '.' }
      ], function () { return { t: 'Yes — ' + a + ' + ' + b + ' = ' + (a + b), d: a + ' + ' + b + ' = ' + (a + b) + ' is less than ' + c + ', so no triangle.' }; }),
      steps: ['Add the two shorter sides: ' + a + ' + ' + b + ' = ' + (a + b), 'Compare with the longest: ' + (a + b) + ' < ' + c, 'So no triangle can be drawn']
    };
  }
  function t8n2C(hard) {
    var ok = 'Exactly one triangle';
    return {
      idea: 't8n2-sas',
      q: 'You are given two sides and the angle between them.<br><b>How many triangles can you draw?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'More than one triangle', d: 'Two sides and the included angle fix the triangle: that is SAS.' },
        { t: 'No triangle at all', d: 'SAS conditions always give one triangle.' },
        { t: 'It depends on the side lengths', d: 'SAS gives exactly one triangle whatever the lengths.' }
      ], function () { return { t: 'Exactly two triangles', d: 'SAS gives exactly one triangle.' }; }),
      steps: ['Two sides and the angle between them are given', 'That fixes the third side', 'So exactly one triangle']
    };
  }
  function t8n2D(hard) {
    var tri = pick([[60, 60, 60], [50, 60, 70], [45, 45, 90], [30, 60, 90], [40, 50, 90], [55, 65, 60]]);
    var ok = 'Many triangles — the size is not fixed';
    return {
      idea: 't8n2-angles-only',
      q: 'You are given only the three angles of a triangle: <b>' + tri[0] + '°, ' + tri[1] + '°, ' + tri[2] + '°</b>.<br><b>How many triangles can you draw?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Exactly one triangle, whatever its size', d: 'Angles fix the shape, not the size. You can draw a small or a large triangle.' },
        { t: 'No triangle at all with those three angles', d: 'These angles add to ' + (tri[0] + tri[1] + tri[2]) + '°, so triangles exist.' },
        { t: 'Exactly two triangles', d: 'Any size works, so there are many triangles.' }
      ], function () { return { t: 'Only one shape of that triangle', d: 'The shape is fixed, but many sizes are possible.' }; }),
      steps: [tri[0] + ' + ' + tri[1] + ' + ' + tri[2] + ' = ' + (tri[0] + tri[1] + tri[2]) + ', so the angles fit a triangle', 'But no side length is given', 'So many sizes are possible']
    };
  }
  function t8n2E(hard) {
    var ok = 'No — four sides do not fix the shape';
    return {
      idea: 't8n2-quadrilateral',
      q: 'You are given the four side lengths of a quadrilateral.<br><b>Does that fix one shape?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — four sides always fix one shape', d: 'A quadrilateral with four fixed sides can still bend, like a gate.' },
        { t: 'Yes — if all four sides are equal', d: 'Even with equal sides the angles can change.' },
        { t: 'No — you need only three sides, not four', d: 'Four sides are given, but they do not fix the angles.' }
      ], function () { return { t: 'Yes — one quadrilateral', d: 'The shape can bend, so the sides alone do not fix it.' }; }),
      steps: ['A triangle is fixed by three sides', 'A quadrilateral can bend at its corners', 'So the four sides do not fix one shape']
    };
  }
  function t8n2F(hard) {
    var a = ri(3, 6);
    var ok = 'No — ' + a + ' + ' + a + ' = ' + (2 * a) + ', which is not more than ' + (2 * a);
    return {
      idea: 't8n2-degenerate',
      q: 'Can a triangle have sides <b>' + a + ' cm</b>, <b>' + a + ' cm</b> and <b>' + (2 * a) + ' cm</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — two equal sides are always enough', d: 'The two shorter sides must add to MORE than the longest: ' + a + ' + ' + a + ' = ' + (2 * a) + ', not more.' },
        { t: 'Yes — it is isosceles, so it works', d: 'Isosceles or not, ' + a + ' + ' + a + ' = ' + (2 * a) + ' just makes a flat line.' },
        { t: 'Yes — if the angle between them is 180°', d: 'An angle of 180° is a straight line, not a triangle.' }
      ], function () { return { t: 'Yes — exactly one triangle fits', d: a + ' + ' + a + ' = ' + (2 * a) + ' exactly, so the sides lie flat.' }; }),
      steps: ['Add the two shorter sides: ' + a + ' + ' + a + ' = ' + (2 * a), 'The longest side is also ' + (2 * a), 'They lie flat, so no triangle']
    };
  }
  moreIdeas(LbyCode(T8, '8-2').gen, [t8n2A, t8n2B, t8n2C, t8n2D, t8n2E, t8n2F]);

  /* ---- 8-3 ---- */
  function t8n3A(hard) {
    var ok = 'Three sides (SSS)';
    return {
      idea: 't8n3-which-conditions',
      q: 'Which set of conditions fixes <b>exactly one</b> triangle?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Three angles', d: 'Angles fix the shape only. SSS (three sides) fixes the triangle.' },
        { t: 'Two angles only', d: 'Two angles give the third, but no size. SSS is needed.' },
        { t: 'One side and one angle', d: 'That is not enough. SSS fixes the triangle.' }
      ], function () { return { t: 'Two sides only', d: 'Two sides can open or close. SSS fixes it.' }; }),
      steps: ['Three sides lock the shape', 'That is the SSS condition', 'Answer: ' + ok]
    };
  }
  function t8n3B(hard) {
    var a = ri(5, 9);
    var ok = 'No — ' + a + ' + ' + a + ' = ' + (2 * a) + ', not more than ' + (2 * a + 1);
    return {
      idea: 't8n3-check',
      q: 'Can the sides <b>' + a + '</b>, <b>' + a + '</b> and <b>' + (2 * a + 1) + '</b> form a triangle?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — two equal sides are always enough', d: 'Check the rule: ' + a + ' + ' + a + ' = ' + (2 * a) + ' < ' + (2 * a + 1) + '.' },
        { t: 'Yes — the longest side is only 1 more', d: 'Being close is not enough: ' + (2 * a) + ' < ' + (2 * a + 1) + '.' },
        { t: 'Yes — all sides are positive', d: 'Positive sides are not enough. The two shorter must beat the longest.' }
      ], function () { return { t: 'Yes — it is a triangle', d: a + ' + ' + a + ' = ' + (2 * a) + ', which is less than ' + (2 * a + 1) + '.' }; }),
      steps: ['Add the two shorter sides: ' + a + ' + ' + a + ' = ' + (2 * a), 'Compare: ' + (2 * a) + ' < ' + (2 * a + 1), 'So no triangle']
    };
  }
  function t8n3C(hard) {
    var ok = 'No — the angles fix the shape, not the size';
    return {
      idea: 't8n3-angles-size',
      q: 'A triangle has angles <b>30°</b>, <b>60°</b> and <b>90°</b>.<br><b>Does that fix the size of the triangle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'Yes — the angles fix everything about it', d: 'Angles fix the shape. A small and a large 30-60-90 triangle both exist.' },
        { t: 'Yes — because 30 + 60 + 90 = 180 degrees', d: 'Adding to 180 only shows a triangle is possible, not its size.' },
        { t: 'No — the angles do not even fit a triangle', d: '30 + 60 + 90 = 180, so they do fit.' }
      ], function () { return { t: 'Yes — if one side is given', d: 'No side is given here, so the size is not fixed.' }; }),
      steps: ['30 + 60 + 90 = 180, so a triangle is possible', 'No side length is given', 'So the size is not fixed']
    };
  }
  function t8n3D(hard) {
    var a = ri(3, 8), b = a + ri(1, 4), ang = pick([30, 40, 50, 60]);
    var ok = 'Yes — two sides and the angle between them';
    return {
      idea: 't8n3-sas',
      q: 'You know sides <b>' + a + ' cm</b> and <b>' + b + ' cm</b> and the angle between them is <b>' + ang + '°</b>.<br><b>Is the triangle fixed?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — you need all three sides to fix it', d: 'Two sides and the angle between them (SAS) already fix the third side.' },
        { t: 'No — you need all three angles to fix it', d: 'Angles alone do not fix the size. SAS does fix the triangle.' },
        { t: 'Only if the angle is 90°', d: 'SAS works for any angle: ' + ang + '° is enough.' }
      ], function () { return { t: 'Yes — because the angle is between the sides', d: 'Two sides with the angle between them fix the triangle.' }; }),
      steps: ['Two sides are given', 'The angle between them is given', 'That is SAS, so the triangle is fixed']
    };
  }
  function t8n3E(hard) {
    var a = ri(1, 3), b = a + 1, c = a + b + ri(1, 4);
    var ok = a + ', ' + b + ', ' + c;
    return {
      idea: 't8n3-which-not',
      q: 'Which set of sides <b>cannot</b> form a triangle?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '4, 5, 6', d: '4 + 5 = 9 > 6, so that triangle works.' },
        { t: '5, 5, 8', d: '5 + 5 = 10 > 8, so that triangle works.' },
        { t: '6, 7, 8', d: '6 + 7 = 13 > 8, so that triangle works.' }
      ], function () { return { t: '3, 4, 5', d: '3 + 4 = 7 > 5, so that one works too.' }; }),
      steps: ['The two shorter sides must add to more than the longest', a + ' + ' + b + ' = ' + (a + b) + ' < ' + c, 'So ' + ok + ' cannot form a triangle']
    };
  }
  function t8n3F(hard) {
    var a = ri(3, 6), b = a + 1, c = b + 1;
    var ok = 'Exactly one triangle';
    return {
      idea: 't8n3-how-many',
      q: 'Sides <b>' + a + '</b>, <b>' + b + '</b> and <b>' + c + '</b> are given.<br><b>How many triangles can be drawn?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No triangle at all', d: a + ' + ' + b + ' = ' + (a + b) + ' > ' + c + ', so a triangle exists.' },
        { t: 'Exactly two triangles', d: 'Three fixed sides give exactly one triangle.' },
        { t: 'Infinitely many triangles', d: 'The sides are fixed, so only one triangle fits.' }
      ], function () { return { t: 'More than one triangle', d: 'Three sides give exactly one triangle.' }; }),
      steps: ['Check the rule: ' + a + ' + ' + b + ' = ' + (a + b) + ' > ' + c, 'Three sides fix the triangle', 'So exactly one']
    };
  }
  moreIdeas(LbyCode(T8, '8-3').gen, [t8n3A, t8n3B, t8n3C, t8n3D, t8n3E, t8n3F]);

  /* ---- 8-4 ---- */
  function t8n4A(hard) {
    var a = ri(10, 80);
    var ok = (90 - a) + '°';
    return {
      idea: 't8n4-complement',
      q: 'Two angles are <b>complementary</b> (they add to 90°). One angle is <b>' + a + '°</b>.<br><b>What is the other angle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (180 - a) + '°', d: 'Complementary adds to 90°, not 180: 90 − ' + a + ' = ' + (90 - a) + '.' },
        { t: a + '°', d: 'They are not equal in general. 90 − ' + a + ' = ' + (90 - a) + '.' },
        { t: (90 + a) + '°', d: 'Subtract from 90: 90 − ' + a + ' = ' + (90 - a) + '.' }
      ], function () { return { t: (90 - a + 5) + '°', d: '90 − ' + a + ' = ' + (90 - a) + '.' }; }),
      steps: ['Complementary angles add to 90°', '90 − ' + a + ' = ' + (90 - a), 'Answer: ' + ok]
    };
  }
  function t8n4B(hard) {
    var a = ri(95, 170);
    var ok = (180 - a) + '°';
    return {
      idea: 't8n4-supplement',
      q: 'Two angles are <b>supplementary</b> (they add to 180°). One angle is <b>' + a + '°</b>.<br><b>What is the other angle?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a - 90) + '°', d: 'Supplementary adds to 180°, not 90: 180 − ' + a + ' = ' + (180 - a) + '.' },
        { t: a + '°', d: 'Subtract from 180: 180 − ' + a + ' = ' + (180 - a) + '.' },
        { t: (180 + a) + '°', d: 'Subtract from 180: ' + (180 - a) + '°.' }
      ], function () { return { t: (180 - a + 5) + '°', d: '180 − ' + a + ' = ' + (180 - a) + '.' }; }),
      steps: ['Supplementary angles add to 180°', '180 − ' + a + ' = ' + (180 - a), 'Answer: ' + ok]
    };
  }
  function t8n4C(hard) {
    var a = ri(20, 160);
    var ok = a + '°';
    return {
      idea: 't8n4-vertical',
      q: 'Two angles are <b>vertical angles</b> (opposite each other where two lines cross). One is <b>' + a + '°</b>.<br><b>What is the other?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (180 - a) + '°', d: 'That is the angle next to it on the line. Vertical angles are equal.' },
        { t: (90 - a) + '°', d: 'Vertical angles are equal, so it is ' + a + '°.' },
        { t: (180 + a) + '°', d: 'Vertical angles are equal: ' + a + '°.' }
      ], function () { return { t: (a + 10) + '°', d: 'Vertical angles are equal, so both are ' + a + '°.' }; }),
      steps: ['Vertical angles are opposite each other', 'They are always equal', 'Answer: ' + ok]
    };
  }
  function t8n4D(hard) {
    var a = ri(20, 70);
    var ok = 'Yes — ' + a + ' + ' + (90 - a) + ' = 90';
    return {
      idea: 't8n4-check-complement',
      q: 'Are <b>' + a + '°</b> and <b>' + (90 - a) + '°</b> complementary?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'No — they add to 180', d: a + ' + ' + (90 - a) + ' = 90, which is complementary.' },
        { t: 'No — they are equal', d: 'They are different: ' + a + ' and ' + (90 - a) + '.' },
        { t: 'Only if both are 45°', d: 'Any two angles that add to 90° are complementary.' }
      ], function () { return { t: 'No — they do not add to 90', d: a + ' + ' + (90 - a) + ' = 90 exactly.' }; }),
      steps: ['Add them: ' + a + ' + ' + (90 - a) + ' = 90', 'Complementary means they add to 90°', 'So yes']
    };
  }
  function t8n4E(hard) {
    var a = ri(30, 150);
    var ok = (180 - a) + '°';
    return {
      idea: 't8n4-straight-line',
      q: 'Two angles sit on a straight line. One is <b>' + a + '°</b>.<br><b>What is the other?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (90 - a) + '°', d: 'A straight line is 180°: 180 − ' + a + ' = ' + (180 - a) + '.' },
        { t: a + '°', d: 'Angles on a line add to 180: ' + (180 - a) + '°.' },
        { t: (360 - a) + '°', d: 'A full turn is 360°. A straight line is 180°.' }
      ], function () { return { t: (180 - a + 10) + '°', d: '180 − ' + a + ' = ' + (180 - a) + '.' }; }),
      steps: ['Angles on a straight line add to 180°', '180 − ' + a + ' = ' + (180 - a), 'Answer: ' + ok]
    };
  }
  function t8n4F(hard) {
    var a = ri(100, 150);
    var ok = a + '° and ' + (180 - a) + '°';
    return {
      idea: 't8n4-which-supplementary',
      q: 'Which pair of angles is <b>supplementary</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '30° and 60°', d: '30 + 60 = 90, so they are complementary.' },
        { t: '45° and 45°', d: '45 + 45 = 90, so they are complementary.' },
        { t: '20° and 70°', d: '20 + 70 = 90, so they are complementary.' }
      ], function () { return { t: '50° and 50°', d: '50 + 50 = 100, not 180.' }; }),
      steps: ['Supplementary angles add to 180°', a + ' + ' + (180 - a) + ' = 180', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T8, '8-4').gen, [t8n4A, t8n4B, t8n4C, t8n4D, t8n4E, t8n4F]);

  /* ---- 8-5 ---- */
  function t8n5A(hard) {
    var d = pick([10, 6, 8, 12, 20]);
    var ok = Math.round(3.14 * d * 100) / 100 + ' cm';
    return {
      idea: 't8n5-diameter',
      q: 'A circle has diameter <b>' + d + ' cm</b>. Use π = 3.14.<br><b>What is the circumference?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(3.14 * d * d * 100) / 100 + ' cm', d: 'That uses r × r, which is area. Circumference = π × d.' },
        { t: Math.round(3.14 * d / 2 * 100) / 100 + ' cm', d: 'Use the diameter: 3.14 × ' + d + ' = ' + (Math.round(3.14 * d * 100) / 100) + '.' },
        { t: Math.round(3.14 * d * 2 * 100) / 100 + ' cm', d: 'The diameter is ' + d + ', so 3.14 × ' + d + ' = ' + (Math.round(3.14 * d * 100) / 100) + '.' }
      ], function () { return { t: Math.round(3.14 * d * 100) / 100 + 1 + ' cm', d: '3.14 × ' + d + ' = ' + (Math.round(3.14 * d * 100) / 100) + '.' }; }),
      steps: ['Circumference = π × d', '3.14 × ' + d + ' = ' + (Math.round(3.14 * d * 100) / 100), 'Answer: ' + ok]
    };
  }
  function t8n5B(hard) {
    var r = pick([4, 5, 3, 10, 2]);
    var ok = Math.round(2 * 3.14 * r * 100) / 100 + ' cm';
    return {
      idea: 't8n5-radius',
      q: 'A circle has radius <b>' + r + ' cm</b>. Use π = 3.14.<br><b>What is the circumference?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(3.14 * r * 100) / 100 + ' cm', d: 'That is π × r. You need 2 × π × r = ' + (Math.round(2 * 3.14 * r * 100) / 100) + '.' },
        { t: Math.round(3.14 * r * r * 100) / 100 + ' cm', d: 'r × r gives the area. Circumference = 2 × 3.14 × ' + r + '.' },
        { t: Math.round(3.14 * 2 * r * r * 100) / 100 + ' cm', d: 'Use 2 × π × r = ' + (Math.round(2 * 3.14 * r * 100) / 100) + '.' }
      ], function () { return { t: Math.round(2 * 3.14 * r * 100) / 100 + 1 + ' cm', d: '2 × 3.14 × ' + r + ' = ' + (Math.round(2 * 3.14 * r * 100) / 100) + '.' }; }),
      steps: ['Circumference = 2 × π × r', '2 × 3.14 × ' + r + ' = ' + (Math.round(2 * 3.14 * r * 100) / 100), 'Answer: ' + ok]
    };
  }
  function t8n5C(hard) {
    var d = pick([20, 10, 30, 8]);
    var c = Math.round(3.14 * d * 100) / 100;
    var ok = d + ' cm';
    return {
      idea: 't8n5-find-diameter',
      q: 'A circle has circumference <b>' + c + ' cm</b>. Use π = 3.14.<br><b>What is the diameter?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(d / 2 * 100) / 100 + ' cm', d: 'That is the radius. The diameter is ' + c + ' ÷ 3.14 = ' + d + '.' },
        { t: Math.round(c / 2 * 100) / 100 + ' cm', d: 'Divide the circumference by π: ' + c + ' ÷ 3.14 = ' + d + '.' },
        { t: Math.round(c * 3.14 * 100) / 100 + ' cm', d: 'Divide by π, do not multiply: ' + c + ' ÷ 3.14 = ' + d + '.' }
      ], function () { return { t: (d + 2) + ' cm', d: c + ' ÷ 3.14 = ' + d + '.' }; }),
      steps: ['C = π × d, so d = C ÷ π', c + ' ÷ 3.14 = ' + d, 'Answer: ' + ok]
    };
  }
  function t8n5D(hard) {
    var ok = 'C = π × d';
    return {
      idea: 't8n5-formula',
      q: 'Which formula gives the <b>circumference</b> of a circle?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'C = π × r × r', d: 'r × r gives the area. Circumference uses the diameter.' },
        { t: 'C = 2 × r', d: 'That is only the diameter. Multiply by π too.' },
        { t: 'C = π + d', d: 'Circumference multiplies π by the diameter.' }
      ], function () { return { t: 'C = d ÷ π', d: 'Circumference = π × d.' }; }),
      steps: ['Circumference is the distance around the circle', 'It is π times the diameter', 'Answer: ' + ok]
    };
  }
  function t8n5E(hard) {
    var d = pick([7, 14, 21, 28, 35, 42]);
    var c = 22 / 7 * d, area = 22 / 7 * d * d, twice = 2 * d, half = 11 / 7 * d;
    var ok = c + ' cm';
    return {
      idea: 't8n5-pi-22-7',
      q: 'A circle has diameter <b>' + d + ' cm</b>. Use π = 22/7.<br><b>What is the circumference?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: area + ' cm', d: 'That is 22/7 × ' + d + ' × ' + d + ', which is the area. Circumference = 22/7 × ' + d + ' = ' + c + '.' },
        { t: twice + ' cm', d: 'That is 2 × ' + d + '. Multiply by π: 22/7 × ' + d + ' = ' + c + '.' },
        { t: (Math.round(half * 100) / 100) + ' cm', d: 'Use the full diameter, not half of it: 22/7 × ' + d + ' = ' + c + '.' }
      ], function () { return { t: (c * 2) + ' cm', d: '22/7 × ' + d + ' = ' + c + ' cm.' }; }),
      steps: ['C = π × d', '22/7 × ' + d + ' = ' + c, 'Answer: ' + ok]
    };
  }
  function t8n5F(hard) {
    var r = pick([3, 4, 5, 6]);
    var ok = Math.round(2 * 3.14 * r * 100) / 100 + ' m';
    return {
      idea: 't8n5-fence',
      q: 'A circular garden has radius <b>' + r + ' m</b>. Use π = 3.14.<br><b>How much fence goes all the way around?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(3.14 * r * r * 100) / 100 + ' m', d: 'That is the area. The fence is the circumference: 2 × 3.14 × ' + r + '.' },
        { t: Math.round(3.14 * r * 100) / 100 + ' m', d: 'Use 2 × π × r = ' + (Math.round(2 * 3.14 * r * 100) / 100) + '.' },
        { t: (2 * r) + ' m', d: 'That is the diameter. Multiply by π too.' }
      ], function () { return { t: Math.round(2 * 3.14 * r * 100) / 100 + 1 + ' m', d: '2 × 3.14 × ' + r + ' = ' + (Math.round(2 * 3.14 * r * 100) / 100) + '.' }; }),
      steps: ['Fence length = circumference', '2 × 3.14 × ' + r + ' = ' + (Math.round(2 * 3.14 * r * 100) / 100), 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T8, '8-5').gen, [t8n5A, t8n5B, t8n5C, t8n5D, t8n5E, t8n5F]);

  /* ---- 8-6 ---- */
  function t8n6A(hard) {
    var r = pick([3, 4, 5, 6, 2]);
    var ok = Math.round(3.14 * r * r * 100) / 100 + ' cm²';
    return {
      idea: 't8n6-radius',
      q: 'A circle has radius <b>' + r + ' cm</b>. Use π = 3.14.<br><b>What is the area?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(2 * 3.14 * r * 100) / 100 + ' cm²', d: 'That is the circumference. Area = 3.14 × ' + r + ' × ' + r + '.' },
        { t: Math.round(3.14 * 2 * r * 100) / 100 + ' cm²', d: 'Multiply r × r, not 2 × r: 3.14 × ' + r + ' × ' + r + '.' },
        { t: Math.round(3.14 * r * 100) / 100 + ' cm²', d: 'Square the radius first: ' + r + ' × ' + r + ' = ' + (r * r) + '.' }
      ], function () { return { t: Math.round(3.14 * r * r * 100) / 100 + 1 + ' cm²', d: '3.14 × ' + r + ' × ' + r + ' = ' + (Math.round(3.14 * r * r * 100) / 100) + '.' }; }),
      steps: ['Area = π × r × r', r + ' × ' + r + ' = ' + (r * r), '3.14 × ' + (r * r) + ' = ' + (Math.round(3.14 * r * r * 100) / 100) + ', so ' + ok]
    };
  }
  function t8n6B(hard) {
    var d = pick([10, 8, 12, 6]);
    var r = d / 2;
    var ok = Math.round(3.14 * r * r * 100) / 100 + ' cm²';
    return {
      idea: 't8n6-diameter',
      q: 'A circle has diameter <b>' + d + ' cm</b>. Use π = 3.14.<br><b>What is the area?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(3.14 * d * d * 100) / 100 + ' cm²', d: 'The radius is ' + d + ' ÷ 2 = ' + r + '. Use 3.14 × ' + r + ' × ' + r + '.' },
        { t: Math.round(3.14 * d * 100) / 100 + ' cm²', d: 'That is the circumference. Area = 3.14 × ' + r + ' × ' + r + '.' },
        { t: Math.round(2 * 3.14 * r * 100) / 100 + ' cm²', d: 'That is the circumference: 2 × 3.14 × ' + r + '.' }
      ], function () { return { t: Math.round(3.14 * r * r * 100) / 100 + 1 + ' cm²', d: 'Radius = ' + r + ', area = 3.14 × ' + r + ' × ' + r + ' = ' + (Math.round(3.14 * r * r * 100) / 100) + '.' }; }),
      steps: ['Radius = ' + d + ' ÷ 2 = ' + r, '3.14 × ' + r + ' × ' + r + ' = ' + (Math.round(3.14 * r * r * 100) / 100), 'Answer: ' + ok]
    };
  }
  function t8n6C(hard) {
    var ok = 'A = π × r × r';
    return {
      idea: 't8n6-formula',
      q: 'Which formula gives the <b>area</b> of a circle?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A = π × d', d: 'That is the circumference. Area squares the radius.' },
        { t: 'A = 2 × π × r', d: 'That is the circumference. Area = π × r × r.' },
        { t: 'A = π × r', d: 'That is only π times r. Square the radius.' }
      ], function () { return { t: 'A = 2 × r', d: 'Area = π × r × r.' }; }),
      steps: ['Area is the space inside the circle', 'It is π times the radius squared', 'Answer: ' + ok]
    };
  }
  function t8n6D(hard) {
    var r = pick([2, 3, 10, 4]);
    var ok = Math.round(3.14 * r * r * 100) / 100 + ' m²';
    return {
      idea: 't8n6-garden',
      q: 'A circular pond has radius <b>' + r + ' m</b>. Use π = 3.14.<br><b>What is its area?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(2 * 3.14 * r * 100) / 100 + ' m²', d: 'That is the distance around. Area = 3.14 × ' + r + ' × ' + r + '.' },
        { t: Math.round(3.14 * 2 * r * 100) / 100 + ' m²', d: 'Square the radius: ' + r + ' × ' + r + ' = ' + (r * r) + '.' },
        { t: Math.round(3.14 * r * 100) / 100 + ' m²', d: 'Multiply π by ' + (r * r) + ': ' + (Math.round(3.14 * r * r * 100) / 100) + '.' }
      ], function () { return { t: Math.round(3.14 * r * r * 100) / 100 + 1 + ' m²', d: '3.14 × ' + r + ' × ' + r + ' = ' + (Math.round(3.14 * r * r * 100) / 100) + '.' }; }),
      steps: ['Area = π × r × r', r + ' × ' + r + ' = ' + (r * r), '3.14 × ' + (r * r) + ' = ' + (Math.round(3.14 * r * r * 100) / 100) + ', so ' + ok]
    };
  }
  function t8n6E(hard) {
    var r = pick([5, 4, 6, 10]);
    var area = Math.round(3.14 * r * r * 100) / 100;
    var ok = r + ' cm';
    return {
      idea: 't8n6-find-radius',
      q: 'A circle has area <b>' + area + ' cm²</b>. Use π = 3.14.<br><b>What is its radius?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (2 * r) + ' cm', d: 'That is the diameter. Area ÷ π = ' + (r * r) + ', and the radius is ' + r + '.' },
        { t: Math.round(area / 3.14 * 100) / 100 + ' cm', d: 'After dividing by π you get ' + (r * r) + ', then take the square root: ' + r + '.' },
        { t: Math.round(area / (2 * 3.14) * 100) / 100 + ' cm', d: 'Divide by 3.14: ' + (r * r) + ', and the radius is ' + r + '.' }
      ], function () { return { t: (r + 1) + ' cm', d: area + ' ÷ 3.14 = ' + (r * r) + ', and ' + r + ' × ' + r + ' = ' + (r * r) + '.' }; }),
      steps: ['A = π × r × r, so r × r = A ÷ π', area + ' ÷ 3.14 = ' + (r * r), r + ' × ' + r + ' = ' + (r * r) + ', so the radius is ' + r]
    };
  }
  function t8n6F(hard) {
    var r = pick([3, 5, 4, 6]);
    var ok = 'The circle with radius ' + r + ' cm';
    return {
      idea: 't8n6-compare',
      q: 'Which has the bigger <b>area</b>: a circle with radius <b>' + r + ' cm</b> or a circle with diameter <b>' + r + ' cm</b>?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'The circle with diameter ' + r + ' cm', d: 'That circle has radius ' + (r / 2) + ', which is smaller: area grows with r × r.' },
        { t: 'They are equal', d: 'Radius ' + r + ' against radius ' + (r / 2) + ': the first is bigger.' },
        { t: 'You cannot compare them', d: 'Compare the radii: ' + r + ' > ' + (r / 2) + '.' }
      ], function () { return { t: 'The circle with diameter ' + (2 * r) + ' cm', d: 'That would have radius ' + r + ' too, so they would be equal.' }; }),
      steps: ['Radius ' + r + ' gives area 3.14 × ' + r + ' × ' + r, 'Diameter ' + r + ' means radius ' + (r / 2) + ', a smaller area', 'So the radius ' + r + ' circle is bigger']
    };
  }
  moreIdeas(LbyCode(T8, '8-6').gen, [t8n6A, t8n6B, t8n6C, t8n6D, t8n6E, t8n6F]);

  /* ---- 8-7 ---- */
  function t8n7A(hard) {
    var ok = 'A circle';
    return {
      idea: 't8n7-cylinder-parallel',
      q: 'A plane cuts a cylinder <b>parallel to its base</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A rectangle', d: 'A rectangle comes from a cut straight down through the cylinder.' },
        { t: 'A triangle', d: 'A cylinder has round bases, so a cut parallel to a base gives a circle.' },
        { t: 'An oval', d: 'A cut parallel to the base gives a circle, not an oval.' }
      ], function () { return { t: 'A square', d: 'The base is a circle, so a parallel cut gives a circle.' }; }),
      steps: ['The bases of a cylinder are circles', 'A cut parallel to a base has the same shape', 'So the cross section is a circle']
    };
  }
  function t8n7B(hard) {
    var ok = 'A rectangle';
    return {
      idea: 't8n7-cylinder-vertical',
      q: 'A plane cuts a cylinder <b>straight down through its centre</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A circle', d: 'A circle comes from a cut parallel to the base.' },
        { t: 'A triangle', d: 'The sides of a cylinder are straight, so a vertical cut gives a rectangle.' },
        { t: 'An oval', d: 'A cut straight down gives a rectangle.' }
      ], function () { return { t: 'A square', d: 'The cut is as tall as the cylinder and as wide as the diameter: a rectangle.' }; }),
      steps: ['The cut runs from the top circle to the bottom circle', 'The sides are straight', 'So the cross section is a rectangle']
    };
  }
  function t8n7C(hard) {
    var ok = 'A circle';
    return {
      idea: 't8n7-cone',
      q: 'A plane cuts a cone <b>parallel to its base</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A triangle', d: 'A triangle comes from a cut straight down through the top.' },
        { t: 'A square', d: 'The base of a cone is a circle, so a parallel cut gives a circle.' },
        { t: 'An oval', d: 'A cut parallel to the base gives a circle, smaller than the base.' }
      ], function () { return { t: 'A rectangle', d: 'A parallel cut of a cone gives a circle.' }; }),
      steps: ['The base of a cone is a circle', 'A cut parallel to it has the same shape', 'So the cross section is a circle']
    };
  }
  function t8n7D(hard) {
    var ok = 'A square';
    return {
      idea: 't8n7-cube',
      q: 'A plane cuts a cube <b>parallel to one of its faces</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A rectangle that is not a square', d: 'Every face of a cube is a square, and a parallel cut matches a face.' },
        { t: 'A triangle', d: 'A triangle comes from a slanted cut through a corner.' },
        { t: 'A circle', d: 'A cube has flat faces, so no circular cut.' }
      ], function () { return { t: 'A hexagon', d: 'A cut parallel to a face matches that face: a square.' }; }),
      steps: ['The faces of a cube are squares', 'A cut parallel to a face matches that face', 'So the cross section is a square']
    };
  }
  function t8n7E(hard) {
    var ok = 'A circle';
    return {
      idea: 't8n7-sphere',
      q: 'A plane cuts a <b>sphere</b>.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A square', d: 'A sphere is round, so a flat cut gives a circle.' },
        { t: 'A triangle', d: 'A sphere has no flat faces, so the cut is a circle.' },
        { t: 'A rectangle', d: 'Any flat cut of a sphere gives a circle.' }
      ], function () { return { t: 'An oval', d: 'A flat cut of a sphere is always a circle.' }; }),
      steps: ['A sphere is round in every direction', 'Any flat cut through it gives a circle', 'Answer: ' + ok]
    };
  }
  function t8n7F(hard) {
    var ok = 'A square';
    return {
      idea: 't8n7-pyramid',
      q: 'A plane cuts a <b>square pyramid</b> parallel to its base.<br><b>What shape is the cross section?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'A triangle', d: 'A triangle comes from a cut through the top and one edge.' },
        { t: 'A circle', d: 'The base is a square, so a parallel cut is a square.' },
        { t: 'A rectangle that is not a square', d: 'A cut parallel to a square base is a smaller square.' }
      ], function () { return { t: 'A trapezoid', d: 'A cut parallel to the square base is a square.' }; }),
      steps: ['The base of the pyramid is a square', 'A cut parallel to it has the same shape', 'So the cross section is a square']
    };
  }
  moreIdeas(LbyCode(T8, '8-7').gen, [t8n7A, t8n7B, t8n7C, t8n7D, t8n7E, t8n7F]);

  /* ---- 8-8 ---- */
  function t8n8A(hard) {
    var e = ri(2, hard ? 9 : 6);
    var ok = (6 * e * e) + ' cm²';
    return {
      idea: 't8n8-cube',
      q: 'A cube has edge <b>' + e + ' cm</b>.<br><b>What is its surface area?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (e * e) + ' cm²', d: 'That is one face. A cube has 6 faces: 6 × ' + (e * e) + ' = ' + (6 * e * e) + '.' },
        { t: (4 * e * e) + ' cm²', d: 'A cube has 6 faces, not 4: 6 × ' + (e * e) + ' = ' + (6 * e * e) + '.' },
        { t: (e * e * e) + ' cm²', d: 'e × e × e is the volume. Surface area is 6 × ' + (e * e) + '.' }
      ], function () { return { t: (6 * e * e + e) + ' cm²', d: '6 × ' + (e * e) + ' = ' + (6 * e * e) + '.' }; }),
      steps: ['One face: ' + e + ' × ' + e + ' = ' + (e * e), 'Six faces: 6 × ' + (e * e) + ' = ' + (6 * e * e), 'Answer: ' + ok]
    };
  }
  function t8n8B(hard) {
    var a = ri(2, hard ? 8 : 5), b = ri(2, hard ? 8 : 5), c = ri(2, hard ? 6 : 4);
    var ok = (2 * (a * b + a * c + b * c)) + ' cm²';
    return {
      idea: 't8n8-prism',
      q: 'A rectangular prism is <b>' + a + ' cm</b> by <b>' + b + ' cm</b> by <b>' + c + ' cm</b>.<br><b>What is its surface area?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (a * b * c) + ' cm²', d: 'That is the volume. Surface area adds the 6 faces.' },
        { t: (2 * (a * b)) + ' cm²', d: 'That is only the top and bottom. Add all 6 faces.' },
        { t: (a * b + a * c + b * c) + ' cm²', d: 'Each pair of faces appears twice: × 2.' }
      ], function () { return { t: (2 * (a * b + a * c + b * c) + 2) + ' cm²', d: '2 × (' + (a * b) + ' + ' + (a * c) + ' + ' + (b * c) + ') = ' + (2 * (a * b + a * c + b * c)) + '.' }; }),
      steps: ['Faces: ' + (a * b) + ', ' + (a * c) + ', ' + (b * c) + ' each twice', '2 × (' + (a * b) + ' + ' + (a * c) + ' + ' + (b * c) + ') = ' + (2 * (a * b + a * c + b * c)), 'Answer: ' + ok]
    };
  }
  function t8n8C(hard) {
    var ok = '6';
    return {
      idea: 't8n8-count-faces',
      q: 'How many faces does a cube have?',
      ok: ok,
      wrong: fill3(ok, [
        { t: '4', d: 'A cube has a top and a bottom too: 6 faces.' },
        { t: '8', d: '8 is the number of corners (vertices). Faces are 6.' },
        { t: '12', d: '12 is the number of edges. Faces are 6.' }
      ], function () { return { t: '5', d: 'Top, bottom and four sides: 6 faces.' }; }),
      steps: ['Top and bottom: 2', 'Four sides: 4', '2 + 4 = 6 faces']
    };
  }
  function t8n8D(hard) {
    var e = ri(2, hard ? 9 : 6);
    var sa = 6 * e * e;
    var ok = e + ' cm';
    return {
      idea: 't8n8-find-edge',
      q: 'A cube has surface area <b>' + sa + ' cm²</b>.<br><b>What is its edge?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (e * e) + ' cm', d: 'Divide by 6 first: ' + sa + ' ÷ 6 = ' + (e * e) + ', then the edge is ' + e + '.' },
        { t: (2 * e) + ' cm', d: sa + ' ÷ 6 = ' + (e * e) + ', and ' + e + ' × ' + e + ' = ' + (e * e) + '.' },
        { t: (e + 1) + ' cm', d: sa + ' ÷ 6 = ' + (e * e) + ', so the edge is ' + e + '.' }
      ], function () { return { t: (sa / 6) + ' cm', d: 'The edge is ' + e + ': ' + e + ' × ' + e + ' = ' + (e * e) + ' per face.' }; }),
      steps: ['One face: ' + sa + ' ÷ 6 = ' + (e * e), 'The edge is ' + e + ' because ' + e + ' × ' + e + ' = ' + (e * e), 'Answer: ' + ok]
    };
  }
  function t8n8E(hard) {
    var ok = '6 × e × e';
    return {
      idea: 't8n8-formula',
      q: 'Which formula gives the surface area of a cube with edge e?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'e × e × e', d: 'That is the volume. Surface area is 6 × e × e.' },
        { t: '4 × e × e', d: 'A cube has 6 faces, so use 6 × e × e.' },
        { t: 'e + e + e', d: 'That is a length, not an area.' }
      ], function () { return { t: '6 × e', d: 'Each face is e × e, and there are 6: 6 × e × e.' }; }),
      steps: ['Each face is a square: e × e', 'A cube has 6 faces', 'Surface area = 6 × e × e']
    };
  }
  function t8n8F(hard) {
    var a = ri(2, hard ? 8 : 5), b = ri(2, hard ? 8 : 5), c = ri(1, hard ? 6 : 4);
    var ok = (a * b * c) + ' cm³';
    return {
      idea: 't8n8-same-numbers',
      q: 'A box is <b>' + a + ' cm</b> by <b>' + b + ' cm</b> by <b>' + c + ' cm</b>.<br><b>What is its volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (2 * (a * b + a * c + b * c)) + ' cm³', d: 'That is the surface area. Volume = length × width × height.' },
        { t: (a * b) + ' cm³', d: 'Multiply all three: ' + a + ' × ' + b + ' × ' + c + ' = ' + (a * b * c) + '.' },
        { t: (a + b + c) + ' cm³', d: 'Multiply, do not add: ' + a + ' × ' + b + ' × ' + c + ' = ' + (a * b * c) + '.' }
      ], function () { return { t: (a * b * c + a) + ' cm³', d: a + ' × ' + b + ' × ' + c + ' = ' + (a * b * c) + '.' }; }),
      steps: ['Volume = length × width × height', a + ' × ' + b + ' = ' + (a * b), (a * b) + ' × ' + c + ' = ' + (a * b * c) + ', so ' + ok]
    };
  }
  moreIdeas(LbyCode(T8, '8-8').gen, [t8n8A, t8n8B, t8n8C, t8n8D, t8n8E, t8n8F]);

  /* ---- 8-9 ---- */
  function t8n9A(hard) {
    var base = ri(5, hard ? 40 : 25), h = ri(2, hard ? 12 : 8);
    var ok = (base * h) + ' cm³';
    return {
      idea: 't8n9-prism',
      q: 'A prism has base area <b>' + base + ' cm²</b> and height <b>' + h + ' cm</b>.<br><b>What is its volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (base + h) + ' cm³', d: 'Multiply, do not add: ' + base + ' × ' + h + ' = ' + (base * h) + '.' },
        { t: (base) + ' cm³', d: 'That is the base area. Multiply by the height: ' + base + ' × ' + h + ' = ' + (base * h) + '.' },
        { t: (2 * base * h) + ' cm³', d: 'Volume = base area × height, with no doubling: ' + (base * h) + '.' }
      ], function () { return { t: (base * h + base) + ' cm³', d: base + ' × ' + h + ' = ' + (base * h) + '.' }; }),
      steps: ['Volume = base area × height', base + ' × ' + h + ' = ' + (base * h), 'Answer: ' + ok]
    };
  }
  function t8n9B(hard) {
    var e = ri(2, hard ? 9 : 6);
    var ok = (e * e * e) + ' cm³';
    return {
      idea: 't8n9-cube',
      q: 'A cube has edge <b>' + e + ' cm</b>.<br><b>What is its volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (6 * e * e) + ' cm³', d: 'That is the surface area. Volume = e × e × e.' },
        { t: (e * e) + ' cm³', d: 'That is one face. Volume uses three edges: ' + e + ' × ' + e + ' × ' + e + '.' },
        { t: (3 * e) + ' cm³', d: 'Multiply, do not add: ' + e + ' × ' + e + ' × ' + e + ' = ' + (e * e * e) + '.' }
      ], function () { return { t: (e * e * e + e) + ' cm³', d: e + ' × ' + e + ' × ' + e + ' = ' + (e * e * e) + '.' }; }),
      steps: ['Volume = edge × edge × edge', e + ' × ' + e + ' = ' + (e * e), (e * e) + ' × ' + e + ' = ' + (e * e * e) + ', so ' + ok]
    };
  }
  function t8n9C(hard) {
    var r = pick([2, 3, 4, 5]), h = ri(3, hard ? 10 : 7);
    var v = Math.round(3.14 * r * r * h * 100) / 100;
    var ok = v + ' cm³';
    return {
      idea: 't8n9-cylinder',
      q: 'A cylinder has radius <b>' + r + ' cm</b> and height <b>' + h + ' cm</b>. Use π = 3.14.<br><b>What is its volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: Math.round(2 * 3.14 * r * h * 100) / 100 + ' cm³', d: 'That uses the circumference. Volume = π × r × r × h.' },
        { t: Math.round(3.14 * r * h * 100) / 100 + ' cm³', d: 'Square the radius first: ' + r + ' × ' + r + ' = ' + (r * r) + '.' },
        { t: Math.round(3.14 * r * r * 100) / 100 + ' cm³', d: 'That is the base area. Multiply by the height ' + h + '.' }
      ], function () { return { t: (v + 1) + ' cm³', d: '3.14 × ' + (r * r) + ' × ' + h + ' = ' + v + '.' }; }),
      steps: ['Base area: 3.14 × ' + r + ' × ' + r + ' = ' + (Math.round(3.14 * r * r * 100) / 100), 'Multiply by height ' + h + ': ' + v, 'Answer: ' + ok]
    };
  }
  function t8n9D(hard) {
    var a = ri(2, hard ? 9 : 6), b = ri(2, hard ? 8 : 5), c = ri(2, hard ? 7 : 4);
    var ok = (a * b * c) + ' cm³';
    return {
      idea: 't8n9-box',
      q: 'A box is <b>' + a + ' cm</b> long, <b>' + b + ' cm</b> wide and <b>' + c + ' cm</b> high.<br><b>What is its volume?</b>',
      ok: ok,
      wrong: fill3(ok, [
        { t: (2 * (a * b + a * c + b * c)) + ' cm³', d: 'That is the surface area. Volume = length × width × height.' },
        { t: (a + b + c) + ' cm³', d: 'Multiply, do not add: ' + a + ' × ' + b + ' × ' + c + ' = ' + (a * b * c) + '.' },
        { t: (a * b) + ' cm³', d: 'Multiply by the height too: ' + (a * b) + ' × ' + c + ' = ' + (a * b * c) + '.' }
      ], function () { return { t: (a * b * c + b) + ' cm³', d: a + ' × ' + b + ' × ' + c + ' = ' + (a * b * c) + '.' }; }),
      steps: ['Volume = length × width × height', a + ' × ' + b + ' = ' + (a * b), (a * b) + ' × ' + c + ' = ' + (a * b * c) + ', so ' + ok]
    };
  }
  function t8n9E(hard) {
    var ok = 'base area × height';
    return {
      idea: 't8n9-formula',
      q: 'How do you find the volume of any prism or cylinder?',
      ok: ok,
      wrong: fill3(ok, [
        { t: 'base area + height', d: 'Volume multiplies, it does not add.' },
        { t: 'perimeter × height', d: 'Perimeter measures the edge. Volume uses the base area.' },
        { t: 'base area × height × 2', d: 'No doubling: volume = base area × height.' }
      ], function () { return { t: 'height ÷ base area', d: 'Volume = base area × height.' }; }),
      steps: ['A prism or cylinder is a base shape pushed up through a height', 'Volume = base area × height', 'Answer: ' + ok]
    };
  }
  moreIdeas(LbyCode(T8, '8-9').gen, [t8n9A, t8n9B, t8n9C, t8n9D, t8n9E]);

  hook();
})();
