/* ============================================================
   AID Mathematics Academy · Grade 7 — interact.js
   Real interaction inside the question: the student does the
   mathematics with their finger or mouse, then checks it.

   Kinds
     plotPoint   tap the grid to plot the given points
     plotLine    tap two grid points to draw the line
     numberLine  drag the marker to the value / draw the inequality
     dotPlot     tap the number line to build the data display
     angle       drag the ray to the given angle
     spinner     spin N times and record the outcomes in the tally

   Every widget returns {check:function(){ok, msg}} so the engine can
   score it exactly like a multiple-choice answer.
   ============================================================ */
(function () {
  'use strict';

  var GOLD = '#d2a44d', GOLDHI = '#ecc87e', INK = '#efe6d2', MUT = '#a6997e',
      BAD = '#cf7f65', TEAL = '#2dd4bf', GRID = 'rgba(214,190,140,.20)', AXIS = 'rgba(214,190,140,.55)';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function num(v) { var r = Math.round(v * 100) / 100; return String(r).replace('-', '−'); }
  function same(a, b) { return Math.abs(a - b) < 0.001; }

  /* ── shared SVG plumbing ── */
  function makeSvg(host, w, h) {
    host.innerHTML = '';
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    s.setAttribute('width', '100%');
    s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    s.style.display = 'block';
    s.style.touchAction = 'none';
    s.style.cursor = 'crosshair';
    host.appendChild(s);
    return s;
  }
  function el(svg, tag, attrs) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) e.setAttribute(k, attrs[k]);
    svg.appendChild(e);
    return e;
  }
  function label(svg, x, y, t, o) {
    o = o || {};
    var e = el(svg, 'text', { x: x, y: y, fill: o.fill || INK, 'font-size': o.size || 13, 'font-family': 'Instrument Sans, system-ui, sans-serif', 'text-anchor': o.anchor || 'start', 'font-weight': o.weight || '400' });
    e.textContent = t;
    return e;
  }
  function ptFromEvent(svg, ev) {
    var r = svg.getBoundingClientRect();
    var vb = svg.viewBox.baseVal;
    var x = (ev.clientX - r.left) / r.width * vb.width;
    var y = (ev.clientY - r.top) / r.height * vb.height;
    return { x: x, y: y };
  }

  /* ═══════════════ 1) grid widget (plotPoint / plotLine) ═══════════════ */
  function gridWidget(host, spec) {
    var xmin = spec.xmin == null ? 0 : spec.xmin, xmax = spec.xmax == null ? 10 : spec.xmax;
    var ymin = spec.ymin == null ? 0 : spec.ymin, ymax = spec.ymax == null ? 10 : spec.ymax;
    var W = 420, H = 380, pad = 40;
    var svg = makeSvg(host, W, H);
    function X(x) { return pad + (x - xmin) / (xmax - xmin) * (W - pad * 2); }
    function Y(y) { return H - pad - (y - ymin) / (ymax - ymin) * (H - pad * 2); }
    function xAt(px) { return Math.round(((px - pad) / (W - pad * 2) * (xmax - xmin) + xmin) * 2) / 2; }
    function yAt(py) { return Math.round(((H - pad - py) / (H - pad * 2) * (ymax - ymin) + ymin) * 2) / 2; }

    var i;
    for (i = xmin; i <= xmax; i++) el(svg, 'line', { x1: X(i), y1: Y(ymin), x2: X(i), y2: Y(ymax), stroke: GRID, 'stroke-width': 1 });
    for (i = ymin; i <= ymax; i++) el(svg, 'line', { x1: X(xmin), y1: Y(i), x2: X(xmax), y2: Y(i), stroke: GRID, 'stroke-width': 1 });
    el(svg, 'line', { x1: X(xmin), y1: Y(0), x2: X(xmax), y2: Y(0), stroke: AXIS, 'stroke-width': 1.8 });
    el(svg, 'line', { x1: X(0), y1: Y(ymax), x2: X(0), y2: Y(ymin), stroke: AXIS, 'stroke-width': 1.8 });
    for (i = xmin; i <= xmax; i++) label(svg, X(i), Y(0) + 16, String(i), { size: 10, fill: MUT, anchor: 'middle' });
    for (i = ymin; i <= ymax; i++) label(svg, X(0) - 8, Y(i) + 4, String(i), { size: 10, fill: MUT, anchor: 'end' });
    label(svg, X(xmax) + 2, Y(0) + 4, 'x', { size: 11, fill: MUT });
    label(svg, X(0) + 6, Y(ymax) - 2, 'y', { size: 11, fill: MUT });

    var placed = [], liveLine = null, hintTxt = label(svg, 12, H - 10, spec.help || 'Tap the grid', { size: 11, fill: MUT });

    function redrawPlaced() {
      placed.forEach(function (p, idx) {
        el(svg, 'circle', { cx: X(p.x), cy: Y(p.y), r: 5, fill: GOLDHI, stroke: '#141210', 'stroke-width': 1.5, 'data-i': idx });
        label(svg, X(p.x) + 8, Y(p.y) - 8, '(' + num(p.x) + ', ' + num(p.y) + ')', { size: 11, fill: INK, weight: '600' });
      });
    }

    function onTap(ev) {
      ev.preventDefault();
      var p = ptFromEvent(svg, ev);
      var gx = xAt(p.x), gy = yAt(p.y);
      if (gx < xmin || gx > xmax || gy < ymin || gy > ymax) return;
      if (spec.kind === 'plotLine') {
        placed.push({ x: gx, y: gy });
        if (placed.length > 2) { placed = placed.slice(-2); }
        if (placed.length === 2 && liveLine) { liveLine.remove(); liveLine = null; }
        if (placed.length === 2) {
          var m = (placed[1].y - placed[0].y) / ((placed[1].x - placed[0].x) || 0.0001);
          var b = placed[0].y - m * placed[0].x;
          var y1 = m * xmin + b, y2 = m * xmax + b;
          liveLine = el(svg, 'line', { x1: X(xmin), y1: Y(y1), x2: X(xmax), y2: Y(y2), stroke: TEAL, 'stroke-width': 2.4 });
          hintTxt.textContent = 'Line drawn through (' + num(placed[0].x) + ', ' + num(placed[0].y) + ') and (' + num(placed[1].x) + ', ' + num(placed[1].y) + '). Tap again to redo.';
        } else {
          hintTxt.textContent = 'Now tap a second point on the same line.';
        }
      } else {
        var n = spec.points ? spec.points.length : 1;
        placed.push({ x: gx, y: gy });
        if (placed.length > n) placed = placed.slice(-n);
        hintTxt.textContent = placed.length + ' of ' + n + ' point(s) placed.';
      }
      redrawPlaced();
    }
    svg.addEventListener('pointerdown', onTap);

    return {
      reset: function () { placed = []; if (liveLine) { liveLine.remove(); liveLine = null; } svg.querySelectorAll('circle[data-i]').forEach(function (c) { c.remove(); }); redrawPlaced(); hintTxt.textContent = spec.help || 'Tap the grid'; },
      check: function () {
        if (spec.kind === 'plotLine') {
          if (placed.length < 2) return { ok: false, msg: 'Tap two points on the line first.' };
          var m1 = (placed[1].y - placed[0].y) / ((placed[1].x - placed[0].x) || 0.0001);
          var b1 = placed[0].y - m1 * placed[0].x;
          var m2 = spec.m, b2 = spec.b;
          if (spec.through) { m2 = (spec.through[1].y - spec.through[0].y) / (spec.through[1].x - spec.through[0].x); b2 = spec.through[0].y - m2 * spec.through[0].x; }
          var okLine = same(m1, m2) && same(b1, b2);
          return { ok: okLine, msg: okLine ? 'The line is right.' : 'That line does not pass through both given points. Check the slope (rise ÷ run) and the y-intercept.' };
        }
        var want = (spec.points || []).slice(), got = placed.slice();
        var ok = want.length === got.length && want.every(function (w) {
          return got.some(function (g) { return same(g.x, w.x) && same(g.y, w.y); });
        });
        return { ok: ok, msg: ok ? 'Both points are in the right place.' : 'Not the point(s) asked for. Start at the origin: move along x first, then up or down y.' };
      }
    };
  }

  /* ═══════════════ 2) number line (drag marker) ═══════════════ */
  function numberLineWidget(host, spec) {
    var min = spec.min == null ? -5 : spec.min, max = spec.max == null ? 5 : spec.max;
    var step = spec.step || 1;
    var W = 440, H = 150, pad = 30, y = 78;
    var svg = makeSvg(host, W, H);
    function X(v) { return pad + (v - min) / (max - min) * (W - pad * 2); }
    function vAt(px) { var raw = (px - pad) / (W - pad * 2) * (max - min) + min; return Math.round(raw / step) * step; }
    el(svg, 'line', { x1: X(min), y1: y, x2: X(max), y2: y, stroke: AXIS, 'stroke-width': 2 });
    var span = max - min, ticks = span / step;
    var lblStep = step;
    if (ticks > 10) {
      var want = span / 8, nice = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100];
      for (var q = 0; q < nice.length; q++) { if (nice[q] >= want - 1e-9) { lblStep = nice[q]; break; } }
    }
    for (var v = min; v <= max + 0.0001; v += step) {
      var vv = Math.round(v * 1000) / 1000;
      el(svg, 'line', { x1: X(vv), y1: y - 5, x2: X(vv), y2: y + 5, stroke: AXIS });
      if (Math.abs(vv / lblStep - Math.round(vv / lblStep)) < 1e-6) {
        label(svg, X(vv), y + 24, num(vv), { size: 11, fill: MUT, anchor: 'middle' });
      }
    }
    var value = spec.start == null ? min : spec.start;
    var marker = el(svg, 'circle', { cx: X(value), cy: y, r: 9, fill: GOLD, stroke: '#141210', 'stroke-width': 2, style: 'cursor:grab' });
    var vt = label(svg, X(value), y - 18, num(value), { size: 13, fill: GOLDHI, anchor: 'middle', weight: '700' });
    var help = label(svg, 12, H - 8, spec.help || 'Drag the marker to the answer.', { size: 11, fill: MUT });
    var dragging = false;
    function move(ev) {
      if (!dragging) return;
      ev.preventDefault();
      var p = ptFromEvent(svg, ev);
      var nv = vAt(p.x);
      if (nv < min) nv = min; if (nv > max) nv = max;
      value = nv;
      marker.setAttribute('cx', X(value));
      vt.setAttribute('x', X(value));
      vt.textContent = num(value);
    }
    svg.addEventListener('pointerdown', function (ev) { dragging = true; move(ev); });
    svg.addEventListener('pointermove', move);
    window.addEventListener('pointerup', function () { dragging = false; });
    return {
      reset: function () { value = spec.start == null ? min : spec.start; marker.setAttribute('cx', X(value)); vt.setAttribute('x', X(value)); vt.textContent = num(value); },
      check: function () {
        var ok = Math.abs(value - spec.answer) < (spec.step ? spec.step / 2 : 0.5);
        return { ok: ok, msg: ok ? 'That is the right position.' : 'The marker is on ' + num(value) + '. ' + (spec.why || 'Read the scale again: count the ticks between the numbers.') };
      }
    };
  }

  /* ═══════════════ 3) dot plot builder ═══════════════ */
  function dotWidget(host, spec) {
    var min = spec.min, max = spec.max, W = 440, H = 200, pad = 30, base = H - 44;
    var svg = makeSvg(host, W, H);
    function X(v) { return pad + (v - min) / (max - min) * (W - pad * 2); }
    function vAt(px) { return Math.round((px - pad) / (W - pad * 2) * (max - min) + min); }
    el(svg, 'line', { x1: X(min), y1: base, x2: X(max), y2: base, stroke: AXIS, 'stroke-width': 1.8 });
    for (var v = min; v <= max; v++) {
      el(svg, 'line', { x1: X(v), y1: base, x2: X(v), y2: base + 5, stroke: AXIS });
      label(svg, X(v), base + 22, String(v), { size: 11, fill: MUT, anchor: 'middle' });
    }
    var counts = {}, placed = [];
    var help = label(svg, 12, H - 8, spec.help || 'Tap a number to add one dot.', { size: 11, fill: MUT });
    function draw() {
      svg.querySelectorAll('circle[data-dot]').forEach(function (c) { c.remove(); });
      placed.forEach(function (v) {
        var k = placed.filter(function (z) { return z === v; }).length;
        el(svg, 'circle', { cx: X(v), cy: base - 10 - (k - 1) * 15, r: 5.5, fill: GOLD, 'data-dot': '1' });
      });
    }
    svg.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      var p = ptFromEvent(svg, ev);
      var v = vAt(p.x);
      if (v < min || v > max) return;
      var need = spec.values ? spec.values.length : 99;
      if (placed.length >= need) { help.textContent = 'All ' + need + ' dots are placed. Tap a dot number below to undo.'; return; }
      placed.push(v);
      draw();
      help.textContent = placed.length + ' of ' + need + ' dots placed.';
    });
    return {
      reset: function () { placed = []; draw(); },
      check: function () {
        var want = (spec.values || []).slice().sort(function (a, b) { return a - b; });
        var got = placed.slice().sort(function (a, b) { return a - b; });
        var ok = want.length === got.length && want.every(function (w, i) { return w === got[i]; });
        return { ok: ok, msg: ok ? 'The dot plot matches the data.' : 'The dots do not match the data yet: count how many times each value appears.' };
      }
    };
  }

  /* ═══════════════ 4) angle drag ═══════════════ */
  function angleWidget(host, spec) {
    var W = 360, H = 300, cx = 90, cy = H - 70, R = 190;
    var svg = makeSvg(host, W, H);
    var base = el(svg, 'line', { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: AXIS, 'stroke-width': 2.5 });
    var arc = el(svg, 'path', { d: '', fill: 'rgba(45,212,191,.16)', stroke: TEAL, 'stroke-width': 2 });
    var ray = el(svg, 'line', { x1: cx, y1: cy, x2: cx + R, y2: cy, stroke: GOLD, 'stroke-width': 3, style: 'cursor:grab' });
    var knob = el(svg, 'circle', { cx: cx + R, cy: cy, r: 10, fill: GOLDHI, stroke: '#141210', 'stroke-width': 2 });
    var vt = label(svg, cx + R * 0.55, cy - 14, '0°', { size: 14, fill: GOLDHI, weight: '700' });
    var help = label(svg, 10, H - 8, spec.help || 'Drag the golden ray to make the angle.', { size: 11, fill: MUT });
    var ang = 0, dragging = false;
    function setAngle(a) {
      if (a < 1) a = 1; if (a > 179) a = 179;
      ang = a;
      var rad = a * Math.PI / 180;
      var x = cx + R * Math.cos(rad), y = cy - R * Math.sin(rad);
      ray.setAttribute('x2', x); ray.setAttribute('y2', y);
      knob.setAttribute('cx', x); knob.setAttribute('cy', y);
      var rx = cx + 70 * Math.cos(rad), ry = cy - 70 * Math.sin(rad);
      arc.setAttribute('d', 'M' + (cx + 70) + ',' + cy + ' A70,70 0 0 0 ' + rx + ',' + ry + ' L' + cx + ',' + cy + ' Z');
      vt.setAttribute('x', cx + 92 * Math.cos(rad / 2) - 10);
      vt.setAttribute('y', cy - 92 * Math.sin(rad / 2) + 5);
      vt.textContent = Math.round(a) + '°';
    }
    function move(ev) {
      if (!dragging) return;
      ev.preventDefault();
      var p = ptFromEvent(svg, ev);
      var a = Math.atan2(cy - p.y, p.x - cx) * 180 / Math.PI;
      if (a < 0) a += 360;
      if (a > 180) a = 360 - a;
      setAngle(Math.round(a));
    }
    svg.addEventListener('pointerdown', function (ev) { dragging = true; move(ev); });
    svg.addEventListener('pointermove', move);
    window.addEventListener('pointerup', function () { dragging = false; });
    setAngle(30);
    return {
      reset: function () { setAngle(30); },
      check: function () {
        var ok = Math.abs(ang - spec.answer) <= 2;
        return { ok: ok, msg: ok ? 'The angle is right.' : 'You set ' + Math.round(ang) + '°. ' + (spec.why || 'Use the angle facts: a straight line is 180°, a right angle is 90°.') };
      }
    };
  }

  /* ═══════════════ 5) spinner + tally ═══════════════ */
  function spinnerWidget(host, spec) {
    var wrap = document.createElement('div');
    wrap.className = 'sp-wrap';
    wrap.innerHTML = '<div class="sp-left"></div><div class="sp-right"></div>';
    host.innerHTML = '';
    host.appendChild(wrap);
    var left = wrap.querySelector('.sp-left'), right = wrap.querySelector('.sp-right');
    var W = 240, H = 220, cx = 120, cy = 110, r = 78;
    var svg = makeSvg(left, W, H);
    var total = spec.sections.reduce(function (a, b) { return a + (b.weight || 1); }, 0);
    var a0 = -Math.PI / 2, pal = [GOLD, TEAL, '#7fb2d9', BAD, '#b39ddb', '#90c98a'];
    spec.sections.forEach(function (sc, i) {
      var frac = (sc.weight || 1) / total, a1 = a0 + frac * Math.PI * 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var big = (a1 - a0) > Math.PI ? 1 : 0;
      el(svg, 'path', { d: 'M' + cx + ',' + cy + ' L' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + big + ' 1 ' + x1 + ',' + y1 + ' Z', fill: sc.color || pal[i % pal.length], stroke: '#141210', 'stroke-width': 1.5 });
      var am = (a0 + a1) / 2;
      label(svg, cx + r * 0.6 * Math.cos(am), cy + r * 0.6 * Math.sin(am) + 5, sc.label, { size: 13, fill: '#141210', anchor: 'middle', weight: '700' });
      a0 = a1;
    });
    el(svg, 'circle', { cx: cx, cy: cy, r: 5, fill: '#141210', stroke: INK });
    var needle = el(svg, 'polygon', { points: cx + ',' + (cy - r - 14) + ' ' + (cx - 7) + ',' + (cy - r + 2) + ' ' + (cx + 7) + ',' + (cy - r + 2), fill: INK });
    var spinBtn = document.createElement('button');
    spinBtn.className = 'btn primary';
    spinBtn.type = 'button';
    spinBtn.textContent = 'Spin';
    left.appendChild(spinBtn);
    var count = 0;
    var tally = {};
    spec.sections.forEach(function (s) { tally[s.label] = 0; });
    function renderTally() {
      var h = '<table class="sp-tally"><tr><th>Outcome</th><th>Tally</th><th>Count</th></tr>';
      spec.sections.forEach(function (s) {
        h += '<tr><td>' + esc(s.label) + '</td><td class="tally">' + new Array(tally[s.label] + 1).join('|') + '</td><td><b>' + tally[s.label] + '</b></td></tr>';
      });
      h += '</table><div class="sp-count">Spins: <b>' + count + '</b> / ' + spec.spins + '</div>';
      right.innerHTML = h;
    }
    renderTally();
    spinBtn.onclick = function () {
      if (count >= spec.spins) return;
      var pick = Math.floor(Math.random() * total), acc = 0, chosen = spec.sections[0];
      for (var i = 0; i < spec.sections.length; i++) { acc += (spec.sections[i].weight || 1); if (pick < acc) { chosen = spec.sections[i]; break; } }
      tally[chosen.label]++;
      count++;
      needle.style.transition = 'transform .5s';
      needle.style.transformOrigin = cx + 'px ' + cy + 'px';
      needle.style.transform = 'rotate(' + (count * 137) + 'deg)';
      renderTally();
      if (count >= spec.spins) spinBtn.textContent = 'Done — check your table';
    };
    return {
      reset: function () { count = 0; spec.sections.forEach(function (s) { tally[s.label] = 0; }); renderTally(); spinBtn.textContent = 'Spin'; },
      check: function () {
        if (count < spec.spins) return { ok: false, msg: 'Spin ' + spec.spins + ' times first (' + count + ' so far).' };
        var sum = 0;
        for (var k in tally) if (tally.hasOwnProperty(k)) sum += tally[k];
        return { ok: sum === spec.spins, msg: sum === spec.spins ? 'Good: your table records all ' + spec.spins + ' spins. Now compare with the theoretical probability.' : 'Your counts do not add up to ' + spec.spins + '.' };
      }
    };
  }

  /* ═══════════════ mount ═══════════════ */
  function mount(spec, host) {
    if (!spec || !host) return null;
    try {
      if (spec.kind === 'plotPoint' || spec.kind === 'plotLine') return gridWidget(host, spec);
      if (spec.kind === 'numberLine') return numberLineWidget(host, spec);
      if (spec.kind === 'dotPlot') return dotWidget(host, spec);
      if (spec.kind === 'angle') return angleWidget(host, spec);
      if (spec.kind === 'spinner') return spinnerWidget(host, spec);
    } catch (e) { return null; }
    return null;
  }

  window.G7Inter = { mount: mount };
})();
