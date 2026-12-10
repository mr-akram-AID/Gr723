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
  var SEGC = [GOLD, TEAL, BLUE, BAD, '#b39ddb', '#90c98a'];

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
    /* a marker outside the given range used to land off the canvas: widen the axis to hold every mark */
    var ext = [min, max];
    (o.marks || []).forEach(function (m) { if (typeof m.v === 'number') ext.push(m.v); });
    (o.spans || []).forEach(function (sp) { if (typeof sp.from === 'number') ext.push(sp.from); if (typeof sp.to === 'number') ext.push(sp.to); });
    min = Math.min.apply(null, ext); max = Math.max.apply(null, ext);
    if (max === min) max = min + 1;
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
    var hi = o.hi || [];
    rows.forEach(function (r, ri) {
      if (ri % 2 === 1) s += '<rect x="1" y="' + (yy) + '" width="' + (W - 2) + '" height="' + rh + '" fill="rgba(255,255,255,.02)"/>';
      r.forEach(function (c, ci) {
        var on = hi.indexOf(ri + ',' + ci) >= 0;
        if (on) s += '<rect x="' + (4 + cw * ci) + '" y="' + yy + '" width="' + cw + '" height="' + rh + '" fill="rgba(210,164,77,.30)"/>';
        s += txt(4 + cw * ci + cw / 2, yy + rh / 2 + 5, c, { size: 13, fill: INK, anchor: 'middle', weight: on ? '700' : '' });
      });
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
    var pts = [[o.min, labs.min], [o.q1, labs.q1], [o.med, labs.med], [o.q3, labs.q3], [o.max, labs.max]];
    var lx = [], lhw = [];
    pts.forEach(function (p) { lx.push(X(p[0])); lhw.push(String(p[1]).length * 3.5); });
    /* keep the five labels apart: when two marks sit on top of each other (min = Q1, max = Q3)
       the words overlap, so nudge each label just far enough to stay readable */
    for (var li = 1; li < lx.length; li++) {
      var lneed = lhw[li - 1] + lhw[li] + 4;
      if (lx[li] - lx[li - 1] < lneed) lx[li] = lx[li - 1] + lneed;
    }
    for (var lj = lx.length - 1; lj >= 0; lj--) {
      var lhi = W - lhw[lj] - 1, llo = lhw[lj] + 1;
      if (lx[lj] > lhi) lx[lj] = lhi;
      if (lj > 0 && lx[lj] - lx[lj - 1] < lhw[lj - 1] + lhw[lj] + 4) {
        lx[lj - 1] = Math.max(llo, lx[lj] - (lhw[lj - 1] + lhw[lj] + 4));
      }
    }
    pts.forEach(function (p, pi) {
      s += txt(lx[pi], y - 44, p[1], { size: 10, fill: MUT, anchor: 'middle' });
    });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 10) angle diagram ═══════════════ */
  /* kind: 'vertical' | 'adjacent' | 'supplementary' | 'parallel' | 'triangle' */
  function angles(o) {
    o = o || {};
    if (!o.kind && o.mode) o.kind = o.mode;   /* topics pass mode, not kind */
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
    return svg(W + 70, H + 80, '<g transform="translate(35,45)">' + s + '</g>', o.extra);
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
    var W = o.w || 300, H = (typeof o.h === 'number' ? o.h : 230), s = '', k = o.kind || o.shape || 'prism';
    /* the height label arrives as hh, or as h when h is text like '10 cm' */
    var hLab = o.hh || (typeof o.h === 'string' ? o.h : null);
    if (k === 'prism') {
      var x = 60, y = 80, w = 130, h = 90, d = 46;
      s += '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + d) + ',' + (y - d) + '" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<polygon points="' + (x + w) + ',' + y + ' ' + (x + w + d) + ',' + (y - d) + ' ' + (x + w + d) + ',' + (y - d + h) + ' ' + (x + w) + ',' + (y + h) + '" fill="rgba(210,164,77,.12)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.l) s += txt(x + w / 2, y + h + 22, o.l, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (o.w2) s += txt(x - 12, y + h / 2, o.w2, { size: 13, fill: TEAL, anchor: 'end', weight: '600' });
      if (o.h2) s += txt(x + w + 16, y + h / 2, o.h2, { size: 13, fill: TEAL, weight: '600' });
    } else if (k === 'cube') {
      /* topics ask for a cube; without its own branch the svg came out empty */
      var cx0 = 75, cy0 = 85, e = 110, d0 = 40;
      s += '<polygon points="' + cx0 + ',' + cy0 + ' ' + (cx0 + d0) + ',' + (cy0 - d0) + ' ' + (cx0 + e + d0) + ',' + (cy0 - d0) + ' ' + (cx0 + e) + ',' + cy0 + '" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<rect x="' + cx0 + '" y="' + cy0 + '" width="' + e + '" height="' + e + '" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<polygon points="' + (cx0 + e) + ',' + cy0 + ' ' + (cx0 + e + d0) + ',' + (cy0 - d0) + ' ' + (cx0 + e + d0) + ',' + (cy0 + e - d0) + ' ' + (cx0 + e) + ',' + (cy0 + e) + '" fill="rgba(210,164,77,.12)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.l) s += txt(cx0 + e / 2, cy0 + e + 22, o.l, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (o.w2) s += txt(cx0 - 12, cy0 + e / 2, o.w2, { size: 13, fill: TEAL, anchor: 'end', weight: '600' });
      if (o.h2) s += txt(cx0 + e + d0 + 14, cy0 + e / 2 - d0 / 2, o.h2, { size: 13, fill: TEAL, weight: '600' });
    } else if (k === 'cylinder') {
      s += '<ellipse cx="150" cy="60" rx="62" ry="18" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<path d="M88,60 L88,168 A62,18 0 0 0 212,168 L212,60" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.r) s += '<line x1="150" y1="60" x2="212" y2="60" stroke="' + TEAL + '" stroke-width="2"/>' + txt(182, 52, o.r, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (hLab) s += txt(226, 120, hLab, { size: 13, fill: GOLDHI, weight: '600' });
    } else if (k === 'cone') {
      s += '<ellipse cx="150" cy="170" rx="62" ry="18" fill="rgba(210,164,77,.16)" stroke="' + GOLD + '" stroke-width="2"/>';
      s += '<path d="M88,170 L150,44 L212,170" fill="rgba(210,164,77,.08)" stroke="' + GOLD + '" stroke-width="2"/>';
      if (o.r) s += '<line x1="150" y1="170" x2="212" y2="170" stroke="' + TEAL + '" stroke-width="2"/>' + txt(182, 190, o.r, { size: 13, fill: TEAL, anchor: 'middle', weight: '600' });
      if (hLab) s += '<line x1="150" y1="44" x2="150" y2="170" stroke="' + GOLDHI + '" stroke-dasharray="5 4"/>' + txt(140, 110, hLab, { size: 13, fill: GOLDHI, anchor: 'end', weight: '600' });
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
    return svg(W, H + 30, '<g transform="translate(0,20)">' + s + '</g>', o.extra);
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
    var W = o.w || 320, H = o.h || 210, s = '';
    var comp = o.mode === 'comp';
    /* the old vertex (70,165) and 210px rays ran off the top and the left edge */
    var vx = comp ? 60 : 110, vy = 180, len = 150;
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


  /* ═══════════════ 19) percent bar (0 → 100%) ═══════════════ */
  /* One shaded part of a 100% bar, or several parts side by side.
     o = { pct, pctLabel, whole, wholeLabel, title, note,
           segs: [{ pct, label, value, color }], max, w, h, light } */
  function pctBar(o) {
    o = o || {};
    var segs = o.segs && o.segs.length ? o.segs : null;
    var span = Math.max(100, o.max || 0, segs ? 0 : (o.pct || 0));
    var W = o.w || 420, pad = 26, barY = 44, barH = 30;
    var H = o.h || (segs ? 132 : ((o.whole != null || o.wholeLabel || o.note) ? 128 : 104));
    function X(p) { return pad + (p / span) * (W - pad * 2); }
    var s = '';
    if (o.title) s += txt(W / 2, 18, o.title, { size: 12.5, fill: MUT, anchor: 'middle', weight: '600' });
    s += '<rect x="' + pad + '" y="' + barY + '" width="' + (W - pad * 2) + '" height="' + barH + '" rx="4" fill="rgba(255,255,255,.05)" stroke="' + AXIS + '"/>';
    if (segs) {
      var run = 0;
      segs.forEach(function (g, i) {
        var x0 = X(run), x1 = X(run + g.pct), col = g.color || SEGC[i % SEGC.length];
        s += '<rect x="' + x0 + '" y="' + barY + '" width="' + Math.max(0, x1 - x0) + '" height="' + barH + '" fill="' + col + '" stroke="#141210" stroke-width="1.2"/>';
        if (!o.noPct && x1 - x0 >= 40) s += txt((x0 + x1) / 2, barY + barH / 2 + 4.5, g.pct + '%', { size: 11.5, fill: '#141210', anchor: 'middle', weight: '700' });
        if (g.label) s += txt((x0 + x1) / 2, barY + barH + 34, g.label, { size: 11, fill: INK, anchor: 'middle' });
        if (g.value != null) s += txt((x0 + x1) / 2, barY + barH + 50, String(g.value), { size: 11, fill: GOLDHI, anchor: 'middle', weight: '600' });
        run += g.pct;
      });
    } else if (o.pct != null) {
      s += '<rect x="' + pad + '" y="' + barY + '" width="' + Math.max(0, X(o.pct) - pad) + '" height="' + barH + '" rx="4" fill="' + GOLD + '"/>';
      s += txt((pad + X(o.pct)) / 2, barY + barH / 2 + 4.5, o.pctLabel || (o.pct + '%'), { size: 12, fill: '#141210', anchor: 'middle', weight: '700' });
    }
    if (span > 100) {
      s += '<line x1="' + X(100) + '" y1="' + (barY - 7) + '" x2="' + X(100) + '" y2="' + (barY + barH + 7) + '" stroke="' + MUT + '" stroke-dasharray="5 4"/>';
      s += txt(X(100), barY - 11, '100%', { size: 10, fill: MUT, anchor: 'middle' });
    }
    var ticks = span > 100 ? [0, 50, 100, 150, 200] : [0, 25, 50, 75, 100];
    ticks.forEach(function (t) {
      if (t > span) return;
      s += '<line x1="' + X(t) + '" y1="' + (barY + barH) + '" x2="' + X(t) + '" y2="' + (barY + barH + 5) + '" stroke="' + AXIS + '"/>';
      s += txt(X(t), barY + barH + 17, t + '%', { size: 10.5, fill: MUT, anchor: 'middle' });
    });
    if (o.whole != null) s += txt(X(100), barY + barH + 33, 'whole = ' + o.whole, { size: 11.5, fill: GOLDHI, anchor: 'end', weight: '600' });
    if (o.wholeLabel) s += txt(X(100), barY + barH + 33, o.wholeLabel, { size: 11.5, fill: GOLDHI, anchor: 'end', weight: '600' });
    if (o.note) s += txt(W / 2, H - 6, o.note, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 20) hundred grid (10 × 10) ═══════════════ */
  /* o = { pct, label, color, w, light } */
  function hundredGrid(o) {
    o = o || {};
    var pct = o.pct == null ? 0 : o.pct;
    var cell = 26, W = cell * 10 + 24, H = cell * 10 + 46, x0 = 12, y0 = 12;
    var s = '';
    for (var i = 0; i < 100; i++) {
      var cx = x0 + (i % 10) * cell, cy = y0 + Math.floor(i / 10) * cell;
      s += '<rect x="' + cx + '" y="' + cy + '" width="' + cell + '" height="' + cell + '" fill="' + (i < pct ? (o.color || GOLD) : 'rgba(255,255,255,.03)') + '" stroke="' + AXIS + '" stroke-width=".8"/>';
    }
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (cell * 10) + '" height="' + (cell * 10) + '" fill="none" stroke="' + AXIS + '" stroke-width="1.6"/>';
    s += txt(W / 2, H - 14, o.label || (pct + ' out of 100 = ' + pct + '%'), { size: 11.5, fill: INK, anchor: 'middle', weight: '600' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 21) double number line (% ↔ value) ═══════════════ */
  /* o = { whole, pct, value, topLabel, bottomLabel, step, w, light } */
  function doubleLine(o) {
    o = o || {};
    var W = o.w || 420, H = o.h || 150, pad = 34;
    var whole = o.whole == null ? 100 : o.whole, pct = o.pct;
    var yT = 52, yB = 108;
    function X(f) { return pad + f * (W - pad * 2); }
    var s = '';
    /* top line: percent */
    s += '<line x1="' + X(0) + '" y1="' + yT + '" x2="' + X(1) + '" y2="' + yT + '" stroke="' + AXIS + '" stroke-width="1.8"/>';
    [0, 25, 50, 75, 100].forEach(function (t) {
      s += '<line x1="' + X(t / 100) + '" y1="' + (yT - 5) + '" x2="' + X(t / 100) + '" y2="' + (yT + 5) + '" stroke="' + AXIS + '"/>';
      if (pct != null && t === pct) return;
      s += txt(X(t / 100), yT - 12, t + '%', { size: 10.5, fill: MUT, anchor: t === 0 ? 'start' : (t === 100 ? 'end' : 'middle') });
    });
    s += txt(X(0) - 6, yT + 4, o.topLabel || '%', { size: 11, fill: MUT, anchor: 'end' });
    /* bottom line: values */
    s += '<line x1="' + X(0) + '" y1="' + yB + '" x2="' + X(1) + '" y2="' + yB + '" stroke="' + AXIS + '" stroke-width="1.8"/>';
    var steps = o.step ? Math.round(100 / o.step) : 4;
    for (var k = 0; k <= steps; k++) {
      var f = k / steps;
      s += '<line x1="' + X(f) + '" y1="' + (yB - 5) + '" x2="' + X(f) + '" y2="' + (yB + 5) + '" stroke="' + AXIS + '"/>';
      s += txt(X(f), yB + 19, num(Math.round(whole * f * 100) / 100), { size: 10.5, fill: MUT, anchor: k === 0 ? 'start' : (k === steps ? 'end' : 'middle') });
    }
    s += txt(X(0) - 6, yB + 4, o.bottomLabel || 'value', { size: 11, fill: MUT, anchor: 'end' });
    /* the marked pair, joined by a dashed line */
    var frac = pct != null ? pct / 100 : (o.value != null && whole ? o.value / whole : null);
    if (frac != null) {
      var f2 = frac;
      s += '<line x1="' + X(f2) + '" y1="' + yT + '" x2="' + X(f2) + '" y2="' + yB + '" stroke="' + TEAL + '" stroke-dasharray="5 4"/>';
      s += '<circle cx="' + X(f2) + '" cy="' + yT + '" r="5.5" fill="' + GOLD + '"/>';
      s += '<circle cx="' + X(f2) + '" cy="' + yB + '" r="5.5" fill="' + GOLD + '"/>';
      s += txt(X(f2), yT - 26, pct != null ? pct + '%' : (o.pctLabel || 'n%'), { size: 12, fill: GOLDHI, anchor: 'middle', weight: '700' });
      if (o.value != null) s += txt(X(f2), yB + 34, String(o.value), { size: 12, fill: GOLDHI, anchor: 'middle', weight: '700' });
    }
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 22) tape / bar model ═══════════════ */
  /* o = { parts: [{ label, value, w, color }], total, totalLabel, caption, w, light } */
  function tape(o) {
    o = o || {};
    var parts = o.parts || [];
    var W = o.w || 420, pad = 30, y = 40, h = 40;
    var H = o.h || (((o.total != null || o.totalLabel) ? (o.caption ? 140 : 124) : (o.caption ? 124 : 106)));
    var sum = parts.reduce(function (a, p) { return a + (p.w == null ? 1 : p.w); }, 0) || 1;
    var s = '', run = 0;
    parts.forEach(function (p, i) {
      var w = (p.w == null ? 1 : p.w) / sum * (W - pad * 2);
      var x = pad + run;
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (p.color || (i % 2 ? 'rgba(210,164,77,.18)' : 'rgba(210,164,77,.34)')) + '" stroke="' + GOLD + '" stroke-width="1.6"/>';
      if (p.label) s += txt(x + w / 2, y + h / 2 + 5, p.label, { size: 13, fill: INK, anchor: 'middle', weight: '600' });
      if (p.value) s += txt(x + w / 2, y + h + 17, String(p.value), { size: 11, fill: GOLDHI, anchor: 'middle' });
      run += w;
    });
    /* bracket + total */
    var x1 = pad, x2 = pad + (W - pad * 2);
    var by = y + h + (o.totalLabel || o.total ? 30 : 12);
    s += '<line x1="' + x1 + '" y1="' + by + '" x2="' + x2 + '" y2="' + by + '" stroke="' + MUT + '"/>';
    s += '<line x1="' + x1 + '" y1="' + (by - 6) + '" x2="' + x1 + '" y2="' + (by + 6) + '" stroke="' + MUT + '"/>';
    s += '<line x1="' + x2 + '" y1="' + (by - 6) + '" x2="' + x2 + '" y2="' + (by + 6) + '" stroke="' + MUT + '"/>';
    if (o.total != null) s += txt(W / 2, by - 8, 'total = ' + o.total, { size: 12, fill: GOLDHI, anchor: 'middle', weight: '700' });
    else if (o.totalLabel) s += txt(W / 2, by - 8, o.totalLabel, { size: 12, fill: GOLDHI, anchor: 'middle', weight: '700' });
    if (o.caption) s += txt(W / 2, H - 8, o.caption, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 23) area model (distributive / factor) ═══════════════ */
  /* o = { cols: ['x', '3'], rows: [{ label: '4', cells: ['4x', '12'] }],
           caption, unknown: ['0,1'], w, light } */
  function areaModel(o) {
    o = o || {};
    var cols = o.cols || ['x', '3'], rows = o.rows || [{ label: '4', cells: ['4x', '12'] }];
    var headW = 46, headH = 28, cw = o.cw || 104, rh = o.rh || 46;
    var W = headW + cw * cols.length + 2, H = headH + rh * rows.length + (o.caption ? 26 : 2);
    var unk = o.unknown || [];
    var s = '';
    cols.forEach(function (c, i) {
      s += '<rect x="' + (headW + i * cw) + '" y="1" width="' + cw + '" height="' + headH + '" fill="rgba(210,164,77,.16)" stroke="' + AXIS + '"/>';
      s += txt(headW + i * cw + cw / 2, headH / 2 + 5, c, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '700' });
    });
    rows.forEach(function (r, ri) {
      var yy = headH + ri * rh;
      s += '<rect x="1" y="' + yy + '" width="' + headW + '" height="' + rh + '" fill="rgba(210,164,77,.16)" stroke="' + AXIS + '"/>';
      s += txt(1 + headW / 2, yy + rh / 2 + 5, r.label, { size: 13, fill: GOLDHI, anchor: 'middle', weight: '700' });
      (r.cells || []).forEach(function (c, ci) {
        var key = ri + ',' + ci;
        s += '<rect x="' + (headW + ci * cw) + '" y="' + yy + '" width="' + cw + '" height="' + rh + '" fill="' + (unk.indexOf(key) >= 0 ? 'rgba(210,164,77,.30)' : 'rgba(255,255,255,.03)') + '" stroke="' + AXIS + '"/>';
        s += txt(headW + ci * cw + cw / 2, yy + rh / 2 + 5, c, { size: 13.5, fill: INK, anchor: 'middle', weight: '600' });
      });
    });
    if (o.caption) s += txt(W / 2, H - 8, o.caption, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 24) algebra tiles ═══════════════ */
  /* o = { x, unit, nx, nu, xlabel, caption, w, light } */
  function tiles(o) {
    o = o || {};
    var xl = o.x || 0, un = o.unit || 0, nxl = o.nx || 0, nun = o.nu || 0;
    var W = o.w || 420, pad = 16, tw = 54, th = 22, uw = 22;
    var s = '', cx = pad, cy = 26, rowH = 34;
    function fit(w) { if (cx + w > W - pad) { cx = pad; cy += rowH; } }
    var i;
    for (i = 0; i < xl; i++) { fit(tw); s += '<rect x="' + cx + '" y="' + (cy - th) + '" width="' + tw + '" height="' + th + '" rx="3" fill="rgba(210,164,77,.34)" stroke="' + GOLD + '"/>' + txt(cx + tw / 2, cy - 6, o.xlabel || 'x', { size: 12, fill: INK, anchor: 'middle', weight: '600' }); cx += tw + 6; }
    for (i = 0; i < nxl; i++) { fit(tw); s += '<rect x="' + cx + '" y="' + (cy - th) + '" width="' + tw + '" height="' + th + '" rx="3" fill="rgba(207,127,101,.20)" stroke="' + BAD + '"/>' + txt(cx + tw / 2, cy - 6, '−' + (o.xlabel || 'x'), { size: 12, fill: INK, anchor: 'middle', weight: '600' }); cx += tw + 6; }
    for (i = 0; i < un; i++) { fit(uw); s += '<rect x="' + cx + '" y="' + (cy - uw) + '" width="' + uw + '" height="' + uw + '" rx="3" fill="rgba(45,212,191,.22)" stroke="' + TEAL + '"/>' + txt(cx + uw / 2, cy - 6, '1', { size: 11, fill: INK, anchor: 'middle' }); cx += uw + 5; }
    for (i = 0; i < nun; i++) { fit(uw); s += '<rect x="' + cx + '" y="' + (cy - uw) + '" width="' + uw + '" height="' + uw + '" rx="3" fill="rgba(207,127,101,.18)" stroke="' + BAD + '"/>' + txt(cx + uw / 2, cy - 6, '−1', { size: 10, fill: INK, anchor: 'middle' }); cx += uw + 5; }
    var H = (o.caption ? cy + 34 : cy + 12);
    if (o.caption) s += txt(W / 2, H - 8, o.caption, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 25) inequality number line ═══════════════ */
  /* o = { min, max, at, dir: 'left' | 'right', closed, label, caption, w, light } */
  function ineqLine(o) {
    o = o || {};
    var min = o.min == null ? -10 : o.min, max = o.max == null ? 10 : o.max;
    var W = o.w || 420, H = o.h || (o.caption ? 116 : 96), pad = 30, y = 56;
    function X(v) { return pad + (v - min) / (max - min) * (W - pad * 2); }
    var s = '<line x1="' + X(min) + '" y1="' + y + '" x2="' + X(max) + '" y2="' + y + '" stroke="' + AXIS + '" stroke-width="2"/>';
    var span = max - min, every = span > 16 ? 2 : 1;
    for (var v = min; v <= max; v++) {
      s += '<line x1="' + X(v) + '" y1="' + (y - 5) + '" x2="' + X(v) + '" y2="' + (y + 5) + '" stroke="' + AXIS + '"/>';
      if ((v - min) % every === 0) s += txt(X(v), y + 22, num(v), { size: 11, fill: MUT, anchor: 'middle' });
    }
    if (o.at != null && o.point) {
      var px = X(o.at);
      s += '<circle cx="' + px + '" cy="' + y + '" r="6.5" fill="' + GOLD + '" stroke="' + GOLD + '" stroke-width="2"/>';
      s += txt(px, y - 16, o.label || ('x = ' + num(o.at)), { size: 12.5, fill: GOLDHI, anchor: 'middle', weight: '700' });
    } else if (o.at != null) {
      var ax = X(o.at), dir = o.dir || 'right';
      var x2 = dir === 'left' ? X(min) : X(max);
      s += '<line x1="' + ax + '" y1="' + (y - 14) + '" x2="' + x2 + '" y2="' + (y - 14) + '" stroke="' + TEAL + '" stroke-width="4"/>';
      s += '<polygon points="' + x2 + ',' + (y - 14) + ' ' + (x2 + (dir === 'left' ? 11 : -11)) + ',' + (y - 20) + ' ' + (x2 + (dir === 'left' ? 11 : -11)) + ',' + (y - 8) + '" fill="' + TEAL + '"/>';
      s += '<circle cx="' + ax + '" cy="' + y + '" r="6.5" fill="' + (o.closed ? GOLD : '#141210') + '" stroke="' + GOLD + '" stroke-width="2.2"/>';
      s += txt(ax, y - 26, o.label || num(o.at), { size: 12.5, fill: GOLDHI, anchor: 'middle', weight: '700' });
    }
    if (o.caption) s += txt(W / 2, H - 10, o.caption, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 26) balance (an equation, or an inequality as a tipped scale) ═══════════════ */
  /* An equation sits level. An inequality tips: the greater side hangs lower, so the
     picture says "not equal - this side is heavier", which is what < and > mean.
     o = { left, right, op, caption, w, h } */
  function balance(o) {
    o = o || {};
    var op = o.op || '=';
    var tipped = /[<>\u2264\u2265]/.test(op);
    var W = o.w || 420, H = o.h || (o.caption ? 168 : 154);
    var cx = W / 2, beamY = 40, hx = 70, panDrop = 44, panW = 58;
    var tilt = tipped ? 14 : 0;
    var leftLower = op.charAt(0) === '>' || op === '\u2265';
    var dl = tilt ? (leftLower ? tilt : -tilt) : 0, dr = -dl;
    var s = '';
    /* post and base */
    s += '<line x1="' + cx + '" y1="' + beamY + '" x2="' + cx + '" y2="' + (H - 26) + '" stroke="' + AXIS + '" stroke-width="2"/>';
    s += '<path d="M' + (cx - 40) + ',' + (H - 18) + ' L' + (cx + 40) + ',' + (H - 18) + ' L' + (cx + 26) + ',' + (H - 28) + ' L' + (cx - 26) + ',' + (H - 28) + ' Z" fill="' + GRID + '" stroke="' + AXIS + '"/>';
    /* beam (level for = , tipped for an inequality) with a pivot under it */
    s += '<line x1="' + hx + '" y1="' + (beamY + dl) + '" x2="' + (W - hx) + '" y2="' + (beamY + dr) + '" stroke="' + GOLD + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<polygon points="' + cx + ',' + (beamY - 2) + ' ' + (cx - 10) + ',' + (beamY + 12) + ' ' + (cx + 10) + ',' + (beamY + 12) + '" fill="' + GOLD + '"/>';
    /* the relation, in a badge above the pivot */
    s += '<circle cx="' + cx + '" cy="14" r="12" fill="' + (tipped ? 'rgba(207,127,101,.28)' : 'rgba(210,164,77,.22)') + '" stroke="' + (tipped ? BAD : GOLD) + '" stroke-width="1.6"/>';
    s += txt(cx, 19, op, { size: 15, fill: tipped ? BAD : GOLDHI, anchor: 'middle', weight: '700' });
    /* the two pans: hanger line from the beam end, a shallow bowl, the label above it */
    [[hx, dl, o.left], [W - hx, dr, o.right]].forEach(function (p) {
      var x = p[0], d = p[1], label = p[2], panY = beamY + d + panDrop;
      s += '<line x1="' + x + '" y1="' + (beamY + d) + '" x2="' + x + '" y2="' + panY + '" stroke="' + MUT + '" stroke-width="1.4"/>';
      s += '<path d="M' + (x - panW) + ',' + panY + ' L' + (x + panW) + ',' + panY + ' L' + (x + panW - 18) + ',' + (panY + 20) + ' L' + (x - panW + 18) + ',' + (panY + 20) + ' Z" fill="rgba(210,164,77,.18)" stroke="' + GOLD + '" stroke-width="1.4"/>';
      s += txt(x, panY - 9, label == null ? '?' : String(label), { size: 16, fill: INK, anchor: 'middle', weight: '700' });
    });
    if (o.caption) s += txt(W / 2, H - 4, o.caption, { size: 10.5, fill: MUT, anchor: 'middle' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 26) light theme for printed sheets ═══════════════ */
  /* Printed study guides are white paper, so a figure can be asked for in
     light colours with { light: true } — same drawing, print-safe palette. */
  var LIGHTMAP = [
    [/#efe6d2/g, '#231d13'], [/#ecc87e/g, '#7a570f'], [/#d2a44d/g, '#9a6f14'],
    [/#a6997e/g, '#6d6455'], [/#cf7f65/g, '#a8442a'], [/#2dd4bf/g, '#0d8578'],
    [/#7fb2d9/g, '#1f6b9c'], [/#b39ddb/g, '#6b4fa0'], [/#90c98a/g, '#3f7a38'],
    [/rgba\(214,190,140,\.20\)/g, 'rgba(120,100,60,.25)'],
    [/rgba\(214,190,140,\.55\)/g, 'rgba(90,75,40,.65)'],
    [/#141210/g, '#ffffff'],
    [/rgba\(255,255,255,\.05\)/g, 'rgba(120,100,60,.10)'],
    [/rgba\(255,255,255,\.03\)/g, 'rgba(210,164,77,.12)'],
    [/rgba\(255,255,255,\.02\)/g, 'rgba(120,100,60,.06)'],
    [/rgba\(210,164,77,\.34\)/g, 'rgba(210,164,77,.42)'],
    [/rgba\(210,164,77,\.30\)/g, 'rgba(210,164,77,.36)'],
    [/rgba\(210,164,77,\.18\)/g, 'rgba(210,164,77,.20)'],
    [/rgba\(210,164,77,\.16\)/g, 'rgba(210,164,77,.24)'],
    [/rgba\(210,164,77,\.14\)/g, 'rgba(210,164,77,.26)'],
    [/rgba\(45,212,191,\.22\)/g, 'rgba(13,133,120,.18)'],
    [/rgba\(45,212,191,\.06\)/g, 'rgba(13,133,120,.08)'],
    [/rgba\(207,127,101,\.20\)/g, 'rgba(168,68,42,.16)'],
    [/rgba\(207,127,101,\.18\)/g, 'rgba(168,68,42,.14)']
  ];
  function toLight(html) {
    for (var i = 0; i < LIGHTMAP.length; i++) html = html.replace(LIGHTMAP[i][0], LIGHTMAP[i][1]);
    return html;
  }

  function regularPoly(o) {
    o = o || {};
    var W = o.w || 300, H = o.h || 230, n = Math.max(3, Math.min(12, o.sides || 5));
    var cx = W / 2, cy = H / 2 + 4, r = 86, s = '', pts = [];
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    s += '<polygon points="' + pts.join(' ') + '" fill="rgba(210,164,77,.10)" stroke="' + GOLD + '" stroke-width="2"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="' + MUT + '"/>';
    if (o.label) s += txt(cx, cy + r + 30, o.label, { size: 13, fill: INK, anchor: 'middle', weight: '600' });
    return svg(W, H, s, o.extra);
  }

  /* ═══════════════ 29) solid with its cutting plane (cross sections) ═══════════════ */
  /* Added for lesson 8-7. Draws the solid with the existing renderer, then
     lays the cutting plane on top, so the solid itself is unchanged. */
  function slice(o) {
    o = o || {};
    var shape = o.shape || 'cylinder';
    var mode = o.mode || 'parallel';
    var face = 'rgba(210,164,77,.30)', edge = GOLDHI, dash = 'stroke-dasharray="6 5" opacity=".8"';
    var base = solid({ shape: shape });
    var s = '';
    var band = function (y0, y1) {
      return '<rect x="144" y="' + y0 + '" width="12" height="' + (y1 - y0) + '" fill="rgba(236,200,126,.28)"'
        + ' stroke="' + edge + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    };
    if (shape === 'cylinder') {
      if (mode === 'vertical') { s += band(36, 190); }
      else {
        s += '<line x1="40" y1="115" x2="260" y2="115" stroke="' + edge + '" stroke-width="1.4" ' + dash + '/>';
        s += '<ellipse cx="150" cy="115" rx="62" ry="18" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      }
    } else if (shape === 'cone') {
      if (mode === 'vertical') { s += band(30, 186); }
      else {
        s += '<line x1="40" y1="110" x2="260" y2="110" stroke="' + edge + '" stroke-width="1.4" ' + dash + '/>';
        s += '<ellipse cx="150" cy="110" rx="29.5" ry="8.6" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      }
    } else if (shape === 'pyramid') {
      if (mode === 'vertical') { s += band(30, 192); }
      else {
        s += '<line x1="40" y1="120" x2="260" y2="120" stroke="' + edge + '" stroke-width="1.4" ' + dash + '/>';
        s += '<polygon points="98.6,120 201.4,120 184.3,97.1 115.7,97.1" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      }
    } else if (shape === 'cube') {
      if (mode === 'corner') {
        s += '<polygon points="205,65 185,115 155,85" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      } else if (mode === 'vertical') {
        s += band(30, 200);
      } else {
        s += '<line x1="40" y1="140" x2="256" y2="140" stroke="' + edge + '" stroke-width="1.4" ' + dash + '/>';
        s += '<polygon points="75,140 185,140 225,100 115,100" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      }
    } else {
      if (mode === 'vertical') { s += band(26, 186); }
      else {
        s += '<line x1="40" y1="125" x2="256" y2="125" stroke="' + edge + '" stroke-width="1.4" ' + dash + '/>';
        s += '<polygon points="60,125 190,125 236,79 106,79" fill="' + face + '" stroke="' + edge + '" stroke-width="2.5"/>';
      }
    }
    s += txt(150, 212, 'cross section', { size: 11, fill: edge, anchor: 'middle' });
    return base.replace(/<\/svg>\s*$/, s + '</svg>');
  }

  window.G7Fig = {
    grid: grid, numberLine: numberLine, table: table, bars: bars, pie: pie,
    lineChart: lineChart, histogram: histogram, dotPlot: dotPlot, boxPlot: boxPlot,
    angles: angles, circle: circle, spinner: spinner, shape2d: shape2d,
    solid: solid, net: net, regularPoly: regularPoly, scaleMap: scaleMap, probScale: probScale, anglePair: anglePair,
    pctBar: pctBar, hundredGrid: hundredGrid, doubleLine: doubleLine, tape: tape,
    areaModel: areaModel, tiles: tiles, ineqLine: ineqLine, balance: balance,
    txt: txt, svg: svg, num: num
  };

  /* every drawing accepts { light: true } for the printed sheets */
  ['grid', 'numberLine', 'table', 'bars', 'pie', 'lineChart', 'histogram', 'dotPlot',
   'boxPlot', 'angles', 'circle', 'spinner', 'shape2d', 'solid', 'net', 'regularPoly', 'scaleMap',
   'probScale', 'anglePair', 'pctBar', 'hundredGrid', 'doubleLine', 'tape',
   'areaModel', 'tiles', 'ineqLine', 'balance'].forEach(function (k) {
    var draw = window.G7Fig[k];
    window.G7Fig[k] = function (o) {
      var out = draw(o || {});
      return (o && o.light) ? toLight(out) : out;
    };
  });

  /* 8-7 cross sections: the solid with its cutting plane drawn on it.
     Assigned after the wrapper above so the printed sheets get light mode too. */
  window.G7Fig.slice = function (o) {
    var out = slice(o || {});
    return (o && o.light) ? toLight(out) : out;
  };
})();
