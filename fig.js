/* ============================================================
   AID Mathematics Academy · Grade 7 — fig.js
   Drawn figures for questions and study guides.
   Every figure is real SVG: coordinate grids, number lines,
   tables, bar / pie / line / histogram charts, box plots,
   angle diagrams, circles, spinners, dot plots, solids and nets.
   No images, no external libraries — works offline.
   Delete this file and the platform still runs (questions fall back
   to their text only).
   ============================================================ */
(function () {
  'use strict';

  var GOLD = '#d2a44d', GOLDHI = '#ecc87e', INK = '#efe6d2', MUT = '#a6997e',
      BAD = '#cf7f65', TEAL = '#2dd4bf', BLUE = '#7fb2d9', GRID = 'rgba(214,190,140,.20)',
      AXIS = 'rgba(214,190,140,.55)';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function num(v) {
    if (typeof v !== 'number') return String(v);
    var r = Math.round(v * 100) / 100;
    return String(r).replace('-', '−');
  }
  function svg(w, h, inner, extra) {
    return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" width="100%" preserveAspectRatio="xMidYMid meet"'
      + (extra || '') + ' role="img">' + inner + '</svg>';
  }
  function txt(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" fill="' + (o.fill || INK) + '" font-size="' + (o.size || 14) + '"'
      + ' font-family="' + (o.font || 'Instrument Sans, system-ui, sans-serif') + '"'
      + (o.weight ? ' font-weight="' + o.weight + '"' : '')
      + (o.anchor ? ' text-anchor="' + o.anchor + '"' : '')
      + (o.style ? ' font-style="' + o.style + '"' : '')
      + (o.baseline ? ' dominant-baseline="' + o.baseline + '"' : '')
      + '>' + esc(s) + '</text>';
  }

  /* ═══════════════ 1) coordinate grid ═══════════════ */
  function grid(o) {
    o = o || {};
    var xmin = o.xmin == null ? 0 : o.xmin, xmax = o.xmax == null ? 10 : o.xmax;
    var ymin = o.ymin == null ? 0 : o.ymin, ymax = o.ymax == null ? 10 : o.ymax;
    var W = o.w || 340, H = o.h || 300, pad = 34;
    var iw = W - pad * 2, ih = H - pad * 2;
    function X(x) { return pad + (x - xmin) / (xmax - xmin) * iw; }
    function Y(y) { return H - pad - (y - ymin) / (ymax - ymin) * ih; }
    var s = '';
    /* minor grid */
    for (var gx = xmin; gx <= xmax; gx++) s += '<line x1="' + X(gx) + '" y1="' + Y(ymin) + '" x2="' + X(gx) + '" y2="' + Y(ymax) + '" stroke="' + GRID + '" stroke-width="1"/>';
    for (var gy = ymin; gy <= ymax; gy++) s += '<line x1="' + X(xmin) + '" y1="' + Y(gy) + '" x2="' + X(xmax) + '" y2="' + Y(gy) + '" stroke="' + GRID + '" stroke-width="1"/>';
    /* axes */
    var y0 = (ymin <= 0 && ymax >= 0) ? Y(0) : Y(ymin);
    var x0 = (xmin <= 0 && xmax >= 0) ? X(0) : X(xmin);
    s += '<line x1="' + X(xmin) + '" y1="' + y0 + '" x2="' + X(xmax) + '" y2="' + y0 + '" stroke="' + AXIS + '" stroke-width="1.6"/>';
    s += '<line x1="' + x0 + '" y1="' + Y(ymax) + '" x2="' + x0 + '" y2="' + Y(ymin) + '" stroke="' + AXIS + '" stroke-width="1.6"/>';
    /* ticks + labels */
    var step = o.step || Math.max(1, Math.round((xmax - xmin) / 10));
    for (var tx = xmin; tx <= xmax; tx += step) {
      s += '<line x1="' + X(tx) + '" y1="' + y0 + '" x2="' + X(tx) + '" y2="' + (y0 + 5) + '" stroke="' + AXIS + '"/>';
      if (tx !== 0 || !o.hideZero) s += txt(X(tx), y0 + 18, num(tx), { size: 11, fill: MUT, anchor: 'middle' });
    }
    for (var ty = ymin; ty <= ymax; ty += step) {
      s += '<line x1="' + x0 + '" y1="' + Y(ty) + '" x2="' + (x0 - 5) + '" y2="' + Y(ty) + '" stroke="' + AXIS + '"/>';
      if (ty !== 0 || !o.hideZero) s += txt(x0 - 9, Y(ty) + 4, num(ty), { size: 11, fill: MUT, anchor: 'end' });
    }
    s += txt(X(xmax) + 4, y0 + 4, 'x', { size: 12, fill: MUT, style: 'italic' });
    s += txt(x0 + 6, Y(ymax) - 2, 'y', { size: 12, fill: MUT, style: 'italic' });
    /* lines */
    (o.lines || []).forEach(function (ln) {
      var x1 = ln.x1 == null ? xmin : ln.x1, x2 = ln.x2 == null ? xmax : ln.x2;
      var y1 = ln.y1, y2 = ln.y2;
      if (ln.m != null) { y1 = ln.m * x1 + (ln.b || 0); y2 = ln.m * x2 + (ln.b || 0); }
      s += '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="' + (ln.color || GOLD) + '" stroke-width="' + (ln.w || 2.4) + '"' + (ln.dash ? ' stroke-dasharray="6 5"' : '') + '/>';
      if (ln.label) s += txt(X(x2) - 6, Y(y2) - 8, ln.label, { size: 12, fill: ln.color || GOLDHI, anchor: 'end', weight: '600' });
    });
    /* points */
    (o.points || []).forEach(function (p) {
      var px = X(p.x), py = Y(p.y);
      s += '<circle cx="' + px + '" cy="' + py + '" r="4.5" fill="' + (p.color || GOLDHI) + '" stroke="#141210" stroke-width="1.5"/>';
      if (p.label) s += txt(px + 8, py - 8, p.label, { size: 12, fill: INK, weight: '600' });
    });
    /* shaded band (for inequalities / regions) */
    (o.bands || []).forEach(function (b) {
      s += '<rect x="' + X(b.x1) + '" y="' + Y(b.y2) + '" width="' + (X(b.x2) - X(b.x1)) + '" height="' + (Y(b.y1) - Y(b.y2)) + '" fill="' + (b.color || 'rgba(210,164,77,.16)') + '"/>';
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 2) number line ═══════════════ */
  function numberLine(o) {
    o = o || {};
    var min = o.min == null ? -5 : o.min, max = o.max == null ? 5 : o.max;
    var W = o.w || 420, H = o.h || 96, pad = 26, y = 46;
    function X(v) { return pad + (v - min) / (max - min) * (W - pad * 2); }
    var s = '<line x1="' + X(min) + '" y1="' + y + '" x2="' + X(max) + '" y2="' + y + '" stroke="' + AXIS + '" stroke-width="2"/>';
    s += '<polygon points="' + (X(max) + 10) + ',' + y + ' ' + X(max) + ',' + (y - 5) + ' ' + X(max) + ',' + (y + 5) + '" fill="' + AXIS + '"/>';
    var span = max - min, every = 1;
    if (span > 12) { var nice = [1, 2, 5, 10, 20, 25, 50, 100]; for (var q = 0; q < nice.length; q++) { if (nice[q] >= span / 10) { every = nice[q]; break; } } }
    for (var v = min; v <= max; v++) {
      s += '<line x1="' + X(v) + '" y1="' + (y - 5) + '" x2="' + X(v) + '" y2="' + (y + 5) + '" stroke="' + AXIS + '"/>';
      if (v % every === 0) s += txt(X(v), y + 22, num(v), { size: 11, fill: MUT, anchor: 'middle' });
    }
    (o.marks || []).forEach(function (m) {
      var filled = m.filled !== false;
      s += '<circle cx="' + X(m.v) + '" cy="' + y + '" r="5.5" fill="' + (filled ? (m.color || GOLD) : '#141210') + '" stroke="' + (m.color || GOLD) + '" stroke-width="2"/>';
      if (m.label) s += txt(X(m.v), y - 14, m.label, { size: 12, fill: INK, anchor: 'middle', weight: '600' });
    });
    (o.spans || []).forEach(function (sp) {
      var x1 = X(sp.from), x2 = X(sp.to);
      s += '<line x1="' + x1 + '" y1="' + (y - 12) + '" x2="' + x2 + '" y2="' + (y - 12) + '" stroke="' + (sp.color || TEAL) + '" stroke-width="3"/>';
      if (sp.arrow !== false) s += '<polygon points="' + x2 + ',' + (y - 12) + ' ' + (x2 - 9) + ',' + (y - 17) + ' ' + (x2 - 9) + ',' + (y - 7) + '" fill="' + (sp.color || TEAL) + '"/>';
      if (sp.label) s += txt((x1 + x2) / 2, y - 20, sp.label, { size: 12, fill: sp.color || TEAL, anchor: 'middle', weight: '600' });
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 3) table ═══════════════ */
  function table(o) {
    o = o || {};
    var head = o.head || [], rows = o.rows || [];
    var cols = head.length || (rows[0] ? rows[0].length : 1);
    var cw = o.colw || 92, rh = o.rowh || 30, W = cw * cols + 8;
    var H = rh * (rows.length + (head.length ? 1 : 0)) + 10;
    var s = '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="6" fill="rgba(255,255,255,.03)" stroke="' + AXIS + '"/>';
    var yy = 2;
    if (head.length) {
      s += '<rect x="1" y="1" width="' + (W - 2) + '" height="' + rh + '" rx="6" fill="rgba(210,164,77,.14)"/>';
      head.forEach(function (h, i) { s += txt(4 + cw * i + cw / 2, yy + rh / 2 + 5, h, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '600' }); });
      yy += rh;
    }
    rows.forEach(function (r, ri) {
      if (ri % 2 === 1) s += '<rect x="1" y="' + (yy) + '" width="' + (W - 2) + '" height="' + rh + '" fill="rgba(255,255,255,.02)"/>';
      r.forEach(function (c, ci) { s += txt(4 + cw * ci + cw / 2, yy + rh / 2 + 5, c, { size: 13, fill: INK, anchor: 'middle' }); });
      yy += rh;
    });
    for (var i = 1; i < cols; i++) s += '<line x1="' + (4 + cw * i) + '" y1="2" x2="' + (4 + cw * i) + '" y2="' + (H - 3) + '" stroke="' + GRID + '"/>';
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 4) bar chart ═══════════════ */
  function bars(o) {
    o = o || {};
    var labels = o.labels || [], values = o.values || [];
    var W = o.w || 400, H = o.h || 240, pad = 42, top = 18;
    var max = o.max || Math.max.apply(null, values.concat([1]));
    var bw = (W - pad - 14) / values.length;
    var s = '';
    for (var t = 0; t <= 4; t++) {
      var v = max * t / 4, y = H - pad - (v / max) * (H - pad - top);
      s += '<line x1="' + pad + '" y1="' + y + '" x2="' + (W - 12) + '" y2="' + y + '" stroke="' + GRID + '"/>';
      s += txt(pad - 6, y + 4, num(Math.round(v * 100) / 100), { size: 10, fill: MUT, anchor: 'end' });
    }
    values.forEach(function (v, i) {
      var h = (v / max) * (H - pad - top);
      var x = pad + i * bw + bw * 0.16, w = bw * 0.68;
      s += '<rect x="' + x + '" y="' + (H - pad - h) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (o.colors && o.colors[i] ? o.colors[i] : GOLD) + '"/>';
      s += txt(x + w / 2, H - pad - h - 6, num(v), { size: 11, fill: GOLDHI, anchor: 'middle', weight: '600' });
      s += txt(x + w / 2, H - pad + 16, labels[i], { size: 11, fill: INK, anchor: 'middle' });
    });
    s += '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - 12) + '" y2="' + (H - pad) + '" stroke="' + AXIS + '"/>';
    if (o.axisLabel) s += txt(W / 2, H - 6, o.axisLabel, { size: 11, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 5) pie chart ═══════════════ */
  function pie(o) {
    o = o || {};
    var slices = o.slices || [];
    var W = o.w || 300, H = o.h || 220, cx = 104, cy = H / 2, r = 78;
    var total = slices.reduce(function (a, b) { return a + b.value; }, 0) || 1;
    var a0 = -Math.PI / 2, s = '';
    var pal = [GOLD, TEAL, BLUE, BAD, '#b39ddb', '#90c98a'];
    slices.forEach(function (sl, i) {
      var a1 = a0 + (sl.value / total) * Math.PI * 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var big = (a1 - a0) > Math.PI ? 1 : 0;
      s += '<path d="M' + cx + ',' + cy + ' L' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + big + ' 1 ' + x1 + ',' + y1 + ' Z" fill="' + (sl.color || pal[i % pal.length]) + '" stroke="#141210" stroke-width="1.5"/>';
      var am = (a0 + a1) / 2, lx = cx + (r * 0.62) * Math.cos(am), ly = cy + (r * 0.62) * Math.sin(am);
      if ((sl.value / total) > 0.06) s += txt(lx, ly + 4, num(sl.value), { size: 12, fill: '#141210', anchor: 'middle', weight: '700' });
      a0 = a1;
    });
    slices.forEach(function (sl, i) {
      var ly = 34 + i * 26;
      s += '<rect x="204" y="' + (ly - 10) + '" width="12" height="12" rx="3" fill="' + (sl.color || pal[i % pal.length]) + '"/>';
      s += txt(222, ly, sl.label, { size: 12, fill: INK });
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 6) line chart ═══════════════ */
  function lineChart(o) {
    o = o || {};
    var labels = o.labels || [], series = o.series || [];
    var W = o.w || 400, H = o.h || 240, pad = 44, top = 18;
    var all = [];
    series.forEach(function (sr) { all = all.concat(sr.values); });
    var max = Math.max.apply(null, all.concat([1])), min = Math.min.apply(null, all.concat([0]));
    if (min > 0) min = 0;
    function X(i) { return pad + (labels.length <= 1 ? 0 : i / (labels.length - 1)) * (W - pad - 16); }
    function Y(v) { return H - pad - (v - min) / (max - min || 1) * (H - pad - top); }
    var s = '';
    for (var t = 0; t <= 4; t++) {
      var v = min + (max - min) * t / 4, y = Y(v);
      s += '<line x1="' + pad + '" y1="' + y + '" x2="' + (W - 12) + '" y2="' + y + '" stroke="' + GRID + '"/>';
      s += txt(pad - 6, y + 4, num(Math.round(v * 100) / 100), { size: 10, fill: MUT, anchor: 'end' });
    }
    var pal = [GOLD, TEAL, BLUE];
    series.forEach(function (sr, si) {
      var col = sr.color || pal[si % pal.length], d = '';
      sr.values.forEach(function (v, i) { d += (i ? ' L' : 'M') + X(i) + ',' + Y(v); });
      s += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round"/>';
      sr.values.forEach(function (v, i) { s += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="3.4" fill="' + col + '"/>'; });
    });
    labels.forEach(function (lb, i) { s += txt(X(i), H - pad + 16, lb, { size: 11, fill: INK, anchor: 'middle' }); });
    s += '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - 12) + '" y2="' + (H - pad) + '" stroke="' + AXIS + '"/>';
    if (o.yLabel) s += txt(12, top + 4, o.yLabel, { size: 11, fill: MUT });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 7) histogram ═══════════════ */
  function histogram(o) {
    o = o || {};
    var bins = o.bins || [];
    var W = o.w || 400, H = o.h || 230, pad = 42, top = 16;
    var max = Math.max.apply(null, bins.map(function (b) { return b.count; }).concat([1]));
    var bw = (W - pad - 14) / bins.length;
    var s = '';
    bins.forEach(function (b, i) {
      var h = (b.count / max) * (H - pad - top);
      s += '<rect x="' + (pad + i * bw + 1) + '" y="' + (H - pad - h) + '" width="' + (bw - 2) + '" height="' + h + '" fill="' + (o.color || GOLD) + '" stroke="#141210"/>';
      if (b.count) s += txt(pad + i * bw + bw / 2, H - pad - h - 5, num(b.count), { size: 10, fill: GOLDHI, anchor: 'middle' });
      s += txt(pad + i * bw + bw / 2, H - pad + 15, b.label, { size: 10, fill: INK, anchor: 'middle' });
    });
    s += '<line x1="' + pad + '" y1="' + (H - pad) + '" x2="' + (W - 12) + '" y2="' + (H - pad) + '" stroke="' + AXIS + '"/>';
    s += '<line x1="' + pad + '" y1="' + top + '" x2="' + pad + '" y2="' + (H - pad) + '" stroke="' + AXIS + '"/>';
    if (o.axisLabel) s += txt(W / 2, H - 4, o.axisLabel, { size: 11, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 8) dot plot ═══════════════ */
  function dotPlot(o) {
    o = o || {};
    var values = o.values || [], min = o.min == null ? Math.min.apply(null, values) : o.min,
        max = o.max == null ? Math.max.apply(null, values) : o.max;
    var W = o.w || 400, H = o.h || 140, pad = 30, base = H - 34;
    function X(v) { return pad + (v - min) / (max - min || 1) * (W - pad * 2); }
    var s = '<line x1="' + X(min) + '" y1="' + base + '" x2="' + X(max) + '" y2="' + base + '" stroke="' + AXIS + '" stroke-width="1.6"/>';
    for (var v = min; v <= max; v++) {
      s += '<line x1="' + X(v) + '" y1="' + base + '" x2="' + X(v) + '" y2="' + (base + 5) + '" stroke="' + AXIS + '"/>';
      s += txt(X(v), base + 20, num(v), { size: 11, fill: MUT, anchor: 'middle' });
    }
    var stack = {};
    values.forEach(function (v) {
      stack[v] = (stack[v] || 0) + 1;
      s += '<circle cx="' + X(v) + '" cy="' + (base - 10 - (stack[v] - 1) * 15) + '" r="5.5" fill="' + (o.color || GOLD) + '"/>';
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 9) box plot ═══════════════ */
  function boxPlot(o) {
    o = o || {};
    var W = o.w || 400, H = o.h || 130, pad = 30, y = 62;
    var min = o.min, max = o.max, lo = o.min == null ? 0 : o.min, hi = o.max == null ? 10 : o.max;
    function X(v) { return pad + (v - lo) / (hi - lo || 1) * (W - pad * 2); }
    var s = '<line x1="' + X(lo) + '" y1="' + y + '" x2="' + X(hi) + '" y2="' + y + '" stroke="' + AXIS + '"/>';
    for (var v = lo; v <= hi; v++) {
      s += '<line x1="' + X(v) + '" y1="' + y + '" x2="' + X(v) + '" y2="' + (y + 5) + '" stroke="' + AXIS + '"/>';
      s += txt(X(v), y + 20, num(v), { size: 11, fill: MUT, anchor: 'middle' });
    }
    s += '<line x1="' + X(o.min) + '" y1="' + (y - 18) + '" x2="' + X(o.max) + '" y2="' + (y - 18) + '" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<line x1="' + X(o.min) + '" y1="' + (y - 28) + '" x2="' + X(o.min) + '" y2="' + (y - 8) + '" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<line x1="' + X(o.max) + '" y1="' + (y - 28) + '" x2="' + X(o.max) + '" y2="' + (y - 8) + '" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="' + X(o.q1) + '" y="' + (y - 34) + '" width="' + (X(o.q3) - X(o.q1)) + '" height="32" rx="3" fill="rgba(210,164,77,.20)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<line x1="' + X(o.med) + '" y1="' + (y - 34) + '" x2="' + X(o.med) + '" y2="' + (y - 2) + '" stroke="' + GOLDHI + '" stroke-width="2.5"/>';
    var labs = o.labels || { min: 'min', q1: 'Q1', med: 'median', q3: 'Q3', max: 'max' };
    [[o.min, labs.min], [o.q1, labs.q1], [o.med, labs.med], [o.q3, labs.q3], [o.max, labs.max]].forEach(function (p) {
      s += txt(X(p[0]), y - 44, p[1], { size: 10, fill: MUT, anchor: 'middle' });
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 10) angle diagram ═══════════════ */
  /* kind: 'vertical' | 'adjacent' | 'supplementary' | 'parallel' | 'triangle' */
  function angles(o) {
    o = o || {};
    var W = o.w || 320, H = o.h || 220, cx = W / 2, cy = H / 2;
    var s = '';
    if (o.kind === 'parallel') {
      s += '<line x1="24" y1="70" x2="' + (W - 24) + '" y2="70" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<line x1="24" y1="150" x2="' + (W - 24) + '" y2="150" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<line x1="70" y1="30" x2="' + (W - 70) + '" y2="190" stroke="' + TEAL + '" stroke-width="2"/>';
      (o.labels || []).forEach(function (L) { s += txt(L.x, L.y, L.t, { size: 13, fill: GOLDHI, weight: '700' }); });
      return svg(W, H, s, o.extra);
    }
    if (o.kind === 'triangle') {
      var p = o.points || [[30, 180], [280, 180], [150, 40]];
      s += '<polygon points="' + p.map(function (q) { return q[0] + ',' + q[1]; }).join(' ') + '" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      (o.labels || []).forEach(function (L) { s += txt(L.x, L.y, L.t, { size: 13, fill: INK, weight: '600', anchor: L.anchor || 'middle' }); });
      return svg(W, H, s, o.extra);
    }
    /* two crossing lines through the centre */
    s += '<line x1="' + (cx - 130) + '" y1="' + (cy + 60) + '" x2="' + (cx + 130) + '" y2="' + (cy - 60) + '" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<line x1="' + (cx - 130) + '" y1="' + (cy - 60) + '" x2="' + (cx + 130) + '" y2="' + (cy + 60) + '" stroke="' + TEAL + '" stroke-width="2"/>';
    (o.labels || []).forEach(function (L) { s += txt(L.x, L.y, L.t, { size: 13, fill: INK, weight: '700', anchor: 'middle' }); });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 11) circle ═══════════════ */
  function circle(o) {
    o = o || {};
    var W = o.w || 260, H = o.h || 220, cx = W / 2, cy = H / 2 + 4, r = o.r || 74;
    var s = o.half
      ? '<path d="M' + (cx - r) + ',' + cy + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r) + ',' + cy + ' Z" fill="rgba(210,164,77,.12)" stroke="' + GOLD + '" stroke-width="2"/>'
      : '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
    if (!o.half) s += '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="' + INK + '"/>';
    if (o.radius != null) {
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="' + TEAL + '" stroke-width="2"/>';
      s += txt(cx + r / 2, cy - 8, o.radius, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
    }
    if (o.diameter != null) {
      s += '<line x1="' + (cx - r) + '" y1="' + cy + '" x2="' + (cx + r) + '" y2="' + cy + '" stroke="' + GOLDHI + '" stroke-width="2" stroke-dasharray="5 4"/>';
      s += txt(cx, cy + 18, o.diameter, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '600' });
    }
    if (o.centerLabel) s += txt(cx - 10, cy - 8, o.centerLabel, { size: 12, fill: MUT });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 12) spinner ═══════════════ */
  function spinner(o) {
    o = o || {};
    var secs = o.sections || [];
    var W = o.w || 250, H = o.h || 230, cx = W / 2, cy = H / 2 + 6, r = 82;
    var total = secs.reduce(function (a, b) { return a + (b.weight || 1); }, 0) || 1;
    var a0 = -Math.PI / 2, s = '', pal = [GOLD, TEAL, BLUE, BAD, '#b39ddb', '#90c98a'];
    secs.forEach(function (sc, i) {
      var frac = (sc.weight || 1) / total, a1 = a0 + frac * Math.PI * 2;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var big = (a1 - a0) > Math.PI ? 1 : 0;
      s += '<path d="M' + cx + ',' + cy + ' L' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 ' + big + ' 1 ' + x1 + ',' + y1 + ' Z" fill="' + (sc.color || pal[i % pal.length]) + '" stroke="#141210" stroke-width="1.5"/>';
      var am = (a0 + a1) / 2, lx = cx + r * 0.6 * Math.cos(am), ly = cy + r * 0.6 * Math.sin(am);
      s += txt(lx, ly + 5, sc.label, { size: 13, fill: '#141210', anchor: 'middle', weight: '700' });
      a0 = a1;
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#141210" stroke="' + INK + '"/>';
    s += '<polygon points="' + cx + ',' + (cy - r - 16) + ' ' + (cx - 7) + ',' + (cy - r - 2) + ' ' + (cx + 7) + ',' + (cy - r - 2) + '" fill="' + INK + '"/>';
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 13) 2-D shapes with dimensions ═══════════════ */
  function shape2d(o) {
    o = o || {};
    var W = o.w || 320, H = o.h || 220, s = '', L = o.labels || {};
    var k = o.kind || 'rect';
    if (k === 'rect') {
      s += '<rect x="50" y="50" width="' + (W - 110) + '" height="' + (H - 110) + '" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (L.w) s += txt(W / 2, H - 40, L.w, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (L.h) s += txt(34, H / 2, L.h, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
    } else if (k === 'triangle') {
      s += '<polygon points="50,' + (H - 50) + ' ' + (W - 50) + ',' + (H - 50) + ' 120,50" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (L.b) s += txt(W / 2, H - 32, L.b, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (L.h) s += '<line x1="120" y1="50" x2="120" y2="' + (H - 50) + '" stroke="' + GOLDHI + '" stroke-dasharray="5 4"/>' + txt(104, H / 2 + 20, L.h, { size: 13, fill: GOLDHI, anchor: 'end', weight: '600' });
      if (L.s1) s += txt((50 + 120) / 2 - 16, (H - 50 + 50) / 2 - 6, L.s1, { size: 13, fill: TEAL, anchor: 'end', weight: '600' });
      if (L.s2) s += txt((120 + W - 50) / 2 + 18, (H - 50 + 50) / 2 - 6, L.s2, { size: 13, fill: TEAL, weight: '600' });
      if (L.s3) s += txt(W / 2, H - 32, L.s3, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '600' });
    } else if (k === 'parallelogram' || k === 'trapezoid') {
      var pts = k === 'parallelogram' ? '70,' + (H - 50) + ' ' + (W - 40) + ',' + (H - 50) + ' ' + (W - 80) + ',50 30,50'
                                     : '60,' + (H - 50) + ' ' + (W - 40) + ',' + (H - 50) + ' ' + (W - 90) + ',50 110,50';
      s += '<polygon points="' + pts + '" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (L.b1) s += txt(W / 2, H - 32, L.b1, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (L.b2) s += txt(W / 2, 40, L.b2, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (L.h) s += txt(18, H / 2, L.h, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '600' });
    } else if (k === 'circle') {
      return circle(o);
    }
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 14) solids (surface area / volume) ═══════════════ */
  function solid(o) {
    o = o || {};
    var W = o.w || 300, H = o.h || 230, s = '', k = o.kind || 'prism';
    if (k === 'prism') {
      var x = 60, y = 80, w = 130, h = 90, d = 46;
      s += '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + d) + ',' + (y - d) + '" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<polygon points="' + (x + w) + ',' + y + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + w + d) + ',' + (y - d + h) + ' ' + (x + w) + ',' + (y + h) + '" fill="rgba(210,164,77,.12)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.l) s += txt(x + w / 2, y + h + 22, o.l, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (o.w2) s += txt(x - 12, y + h / 2, o.w2, { size: 13, fill: TEAL, anchor: 'end', weight: '600' });
      if (o.h2) s += txt(x + w + 16, y + h / 2, o.h2, { size: 13, fill: TEAL, weight: '600' });
    } else if (k === 'cylinder') {
      s += '<ellipse cx="150" cy="60" rx="62" ry="18" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<path d="M88,60 L88,168 A62,18 0 0 0 212,168 L212,60" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.r) s += '<line x1="150" y1="60" x2="212" y2="60" stroke="' + TEAL + '" stroke-width="2"/>' + txt(182, 52, o.r, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (o.h) s += txt(226, 120, o.h, { size: 13, fill: GOLDHI, weight: '600' });
    } else if (k === 'cone') {
      s += '<ellipse cx="150" cy="170" rx="62" ry="18" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<path d="M88,170 L150,44 L212,170" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.r) s += '<line x1="150" y1="170" x2="212" y2="170" stroke="' + TEAL + '" stroke-width="2"/>' + txt(182, 190, o.r, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (o.h) s += '<line x1="150" y1="44" x2="150" y2="170" stroke="' + GOLDHI + '" stroke-dasharray="5 4"/>' + txt(140, 110, o.h, { size: 13, fill: GOLDHI, anchor: 'end', weight: '600' });
    } else if (k === 'pyramid') {
      s += '<polygon points="60,180 240,180 210,140 90,140" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<polygon points="60,180 240,180 150,40" fill="rgba(210,164,77,.06)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<line x1="90" y1="140" x2="150" y2="40" stroke="' + GOLD + '" stroke-width="1.6" stroke-dasharray="4 4"/>';
      s += '<line x1="210" y1="140" x2="150" y2="40" stroke="' + GOLD + '" stroke-width="1.6" stroke-dasharray="4 4"/>';
      if (o.h) s += '<line x1="150" y1="40" x2="150" y2="160" stroke="' + GOLDHI + '" stroke-dasharray="5 4"/>' + txt(140, 110, o.h, { size: 13, fill: GOLDHI, anchor: 'end', weight: '600' });
      if (o.l) s += txt(150, 200, o.l, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
    } else if (k === 'sphere') {
      s += '<circle cx="150" cy="115" r="76" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<ellipse cx="150" cy="115" rx="76" ry="24" fill="none" stroke="' + GOLD + '" stroke-width="1.4" stroke-dasharray="4 4"/>';
      if (o.r) s += '<line x1="150" y1="115" x2="204" y2="115" stroke="' + TEAL + '" stroke-width="2"/>' + txt(178, 106, o.r, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
    }
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 15) net ═══════════════ */
  function net(o) {
    o = o || {};
    var W = o.w || 320, H = o.h || 240, s = '';
    var w = o.w2 || 70, h = o.h2 || 60, d = o.d || 40;
    var x0 = 90, y0 = 70;
    /* cross net: front, top, bottom, left, right, back */
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="' + x0 + '" y="' + (y0 - d) + '" width="' + w + '" height="' + d + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="' + x0 + '" y="' + (y0 + h) + '" width="' + w + '" height="' + d + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="' + (x0 - d) + '" y="' + y0 + '" width="' + d + '" height="' + h + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<rect x="' + (x0 + w) + '" y="' + y0 + '" width="' + d + '" height="' + h + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
    if (o.labels) {
      s += txt(x0 + w / 2, y0 + h / 2 + 5, o.labels.front || '', { size: 12, fill: INK, anchor: 'middle' });
      s += txt(x0 + w / 2, y0 - d / 2 + 4, o.labels.top || '', { size: 12, fill: MUT, anchor: 'middle' });
      s += txt(x0 + w / 2, y0 + h + d / 2 + 4, o.labels.bottom || '', { size: 12, fill: MUT, anchor: 'middle' });
    }
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 16) scale drawing / map ═══════════════ */
  function scaleMap(o) {
    o = o || {};
    var W = o.w || 320, H = o.h || 200, s = '';
    s += '<rect x="24" y="24" width="' + (W - 48) + '" height="' + (H - 70) + '" rx="6" fill="rgba(45,212,191,.06)" stroke="' + AXIS + '" stroke-dasharray="6 5"/>';
    s += '<line x1="70" y1="' + (H - 90) + '" x2="' + (W - 80) + '" y2="' + (H - 90) + '" stroke="' + GOLD + '" stroke-width="2.5"/>';
    s += '<circle cx="70" cy="' + (H - 90) + '" r="4" fill="' + GOLDHI + '"/><circle cx="' + (W - 80) + '" cy="' + (H - 90) + '" r="4" fill="' + GOLDHI + '"/>';
    if (o.len) s += txt(W / 2, H - 100, o.len, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '600' });
    if (o.scale) s += txt(W / 2, H - 26, o.scale, { size: 12, fill: TEAL, anchor: 'middle', weight: '600' });
    if (o.placeA) s += txt(70, H - 68, o.placeA, { size: 12, fill: INK, anchor: 'middle' });
    if (o.placeB) s += txt(W - 80, H - 68, o.placeB, { size: 12, fill: INK, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 17) probability scale (0 → 1) ═══════════════ */
  function probScale(o) {
    o = o || {};
    var W = o.w || 420, H = o.h || 120, pad = 34, y = 62;
    function X(v) { return pad + v * (W - pad * 2); }
    var s = '<line x1="' + X(0) + '" y1="' + y + '" x2="' + X(1) + '" y2="' + y + '" stroke="' + AXIS + '" stroke-width="2.5"/>';
    var ticks = o.ticks || [0, 0.25, 0.5, 0.75, 1];
    ticks.forEach(function (t) {
      s += '<line x1="' + X(t) + '" y1="' + (y - 6) + '" x2="' + X(t) + '" y2="' + (y + 6) + '" stroke="' + AXIS + '"/>';
      s += txt(X(t), y + 24, num(t), { size: 11, fill: MUT, anchor: 'middle' });
    });
    s += txt(X(0), y - 16, o.l0 || 'impossible', { size: 11, fill: BAD, anchor: 'middle' });
    s += txt(X(1), y - 16, o.l1 || 'certain', { size: 11, fill: TEAL, anchor: 'middle' });
    s += txt(X(0.5), y - 16, o.lm || 'even chance', { size: 11, fill: MUT, anchor: 'middle' });
    (o.marks || []).forEach(function (m) {
      s += '<circle cx="' + X(m.v) + '" cy="' + y + '" r="6" fill="' + (m.color || GOLD) + '" stroke="#141210" stroke-width="1.5"/>';
      if (m.label) s += txt(X(m.v), y - 34, m.label, { size: 12, fill: GOLDHI, anchor: 'middle', weight: '700' });
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 18) adjacent angle pair (complementary / supplementary) ═══════════════ */
  function anglePair(o) {
    o = o || {};
    var W = o.w || 320, H = o.h || 210, vx = 70, vy = 165, s = '';
    var comp = o.mode === 'comp';
    var len = 210;
    function ray(deg) {
      var rad = deg * Math.PI / 180;
      return [vx + len * Math.cos(rad), vy - len * Math.sin(rad)];
    }
    if (comp) {
      var p1 = ray(0), p2 = ray(90);
      s += '<line x1="' + vx + '" y1="' + vy + '" x2="' + p1[0] + '" y2="' + p1[1] + '" stroke="' + GOLD + '" stroke-width="2.4"/>';
      s += '<line x1="' + vx + '" y1="' + vy + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="' + GOLD + '" stroke-width="2.4"/>';
      s += '<polyline points="' + (vx + 20) + ',' + vy + ' ' + (vx + 20) + ',' + (vy - 20) + ' ' + vx + ',' + (vy - 20) + '" fill="none" stroke="' + MUT + '" stroke-width="1.6"/>';
    } else {
      s += '<line x1="' + (vx - 40) + '" y1="' + vy + '" x2="' + (vx + len) + '" y2="' + vy + '" stroke="' + GOLD + '" stroke-width="2.4"/>';
    }
    var split = comp ? 38 : 118;
    var p3 = ray(split);
    s += '<line x1="' + vx + '" y1="' + vy + '" x2="' + p3[0] + '" y2="' + p3[1] + '" stroke="' + TEAL + '" stroke-width="2.4"/>';
    /* arcs */
    function arc(d0, d1, r) {
      var a0 = d0 * Math.PI / 180, a1 = d1 * Math.PI / 180;
      var x0 = vx + r * Math.cos(a0), y0 = vy - r * Math.sin(a0);
      var x1 = vx + r * Math.cos(a1), y1 = vy - r * Math.sin(a1);
      return '<path d="M' + x0 + ',' + y0 + ' A' + r + ',' + r + ' 0 0 0 ' + x1 + ',' + y1 + '" fill="none" stroke="' + INK + '" stroke-width="1.5"/>';
    }
    if (comp) {
      s += arc(0, split, 46); s += arc(split, 90, 62);
      s += txt(vx + 104, vy - 24, o.a || 'a', { size: 13, fill: INK, weight: '700', anchor: 'middle' });
      s += txt(vx + 30, vy - 100, o.b || 'b', { size: 13, fill: INK, weight: '700', anchor: 'middle' });
    } else {
      s += arc(split, 180, 46); s += arc(0, split, 62);
      s += txt(vx + 92, vy - 22, o.a || 'a', { size: 13, fill: INK, weight: '700', anchor: 'middle' });
      s += txt(vx - 74, vy - 44, o.b || 'b', { size: 13, fill: INK, weight: '700', anchor: 'middle' });
    }
    return svg(W, H, s, o.extra);
  }

  window.G7Fig = {
    grid: grid, numberLine: numberLine, table: table, bars: bars, pie: pie,
    lineChart: lineChart, histogram: histogram, dotPlot: dotPlot, boxPlot: boxPlot,
    angles: angles, circle: circle, spinner: spinner, shape2d: shape2d,
    solid: solid, net: net, scaleMap: scaleMap, probScale: probScale, anglePair: anglePair, txt: txt, svg: svg, num: num
  };
})();
