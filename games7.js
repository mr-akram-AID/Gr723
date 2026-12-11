/* ============================================================
   AID Mathematics Academy · Grade 7 — games7.js
   Brain-break games worth playing. The break fires after every 5
   questions and now runs itself: one game is picked at random, it gets
   its own countdown, and when the countdown ends (or the game is won)
   the overlay closes by itself and the questions carry on.
   Nothing to choose, nothing to press. No lose screen, silent on failure.
   Standalone file: delete it and the break simply does not open.
   ============================================================ */
(function () {
  'use strict';

  var GOLD = '#d2a44d', INK = '#efe6d2', MUT = '#a6997e', TEAL = '#2dd4bf';

  var CSS = '' +
    '#gm-ov{position:fixed;inset:0;z-index:9990;background:rgba(8,11,20,.95);display:flex;align-items:center;justify-content:center;padding:10px;overflow:auto}' +
    '#gm-ov .gm-panel{width:100%;max-width:430px;background:#141b2c;border:1px solid #2b3550;border-radius:16px;padding:13px 13px 11px;box-shadow:0 18px 50px rgba(0,0,0,.55)}' +
    '#gm-ov .gm-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}' +
    '#gm-ov .gm-title{font:700 15px/1.2 system-ui,sans-serif;color:' + GOLD + ';flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#gm-ov .gm-chip{font:600 11px/1 system-ui,sans-serif;color:' + INK + ';background:rgba(210,164,77,.16);border:1px solid rgba(210,164,77,.45);border-radius:999px;padding:5px 9px;white-space:nowrap}' +
    '#gm-ov .gm-sub{font:400 12px/1.45 system-ui,sans-serif;color:' + MUT + ';margin:0 0 10px}' +
    '#gm-ov .gm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 8px}' +
    '#gm-ov .gm-cell{aspect-ratio:1/1;display:flex;align-items:center;justify-content:center;font:800 38px/1 Georgia,serif;color:' + INK + ';background:#1b2438;border:1px solid #33405f;border-radius:12px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '#gm-ov .gm-cell:active{background:#22304a}' +
    '#gm-ov .gm-cell.x{color:' + GOLD + '}#gm-ov .gm-cell.o{color:' + TEAL + '}' +
    '#gm-ov .gm-cell.win{background:rgba(210,164,77,.22);border-color:' + GOLD + '}' +
    '#gm-ov .gm-say{min-height:19px;font:600 13px/1.35 system-ui,sans-serif;color:' + INK + ';text-align:center;margin:2px 0 9px}' +
    '#gm-ov .gm-row{display:flex;gap:8px;margin-top:4px}' +
    '#gm-ov .gm-btn{flex:1;font:600 13px/1 system-ui,sans-serif;padding:11px 8px;border-radius:10px;border:1px solid #33405f;background:#1b2438;color:' + INK + ';cursor:pointer}' +
    '#gm-ov .gm-btn.pri{background:rgba(210,164,77,.18);border-color:' + GOLD + ';color:' + GOLD + '}' +
    '#gm-ov .gm-btn.sm{flex:0 0 auto;padding:9px 12px;font-size:12px}' +
        '#gm-ov .gm-clock{font:700 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:' + GOLD + ';background:rgba(210,164,77,.12);border:1px solid rgba(210,164,77,.38);border-radius:999px;padding:6px 9px;min-width:48px;text-align:center;white-space:nowrap}' +
    '#gm-ov .gm-clock.low{color:#e08a6a;border-color:rgba(224,138,106,.65);background:rgba(224,138,106,.15)}' +
    '#gm-ov .gm-note{font:600 12px/1.4 system-ui,sans-serif;color:' + MUT + ';text-align:center;margin-top:9px}' +
    '#gm-ov .c4-top{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:4px}' +
    '#gm-ov .c4-drop{height:26px;border-radius:8px;border:1px solid #33405f;background:#1b2438;color:' + GOLD + ';font:700 15px/1 system-ui;cursor:pointer}' +
    '#gm-ov .c4-b{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;background:#101728;border:1px solid #2b3550;border-radius:10px;padding:4px}' +
    '#gm-ov .c4-c{aspect-ratio:1/1;border-radius:50%;background:#1b2438;border:1px solid #2a3450}' +
    '#gm-ov .c4-c.x{background:' + GOLD + ';border-color:' + GOLD + '}' +
    '#gm-ov .c4-c.o{background:' + TEAL + ';border-color:' + TEAL + '}' +
    '#gm-ov .c4-c.win{box-shadow:0 0 0 3px #efe6d2 inset}' +
    '#gm-ov .mem-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:4px 0 8px}' +
    '#gm-ov .mem-card{min-height:66px;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px;border-radius:11px;border:1px solid #33405f;background:#1b2438;color:#5b6a8a;font:700 15px/1.2 Georgia,serif;cursor:pointer}' +
    '#gm-ov .mem-card.up{background:#22304a;color:' + INK + '}' +
    '#gm-ov .mem-card.done{background:rgba(210,164,77,.18);border-color:' + GOLD + ';color:' + GOLD + ';cursor:default}' +
    '#gm-ov .tgt-chips{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin:6px 0 10px}' +
    '#gm-ov .tgt-chip{min-width:56px;padding:11px 10px;border-radius:11px;border:1px solid #33405f;background:#1b2438;color:' + INK + ';font:800 17px/1 Georgia,serif;cursor:pointer}' +
    '#gm-ov .tgt-chip.sel{border-color:' + GOLD + ';background:rgba(210,164,77,.22);color:' + GOLD + '}' +
    '#gm-ov .tgt-ops{display:flex;gap:7px;justify-content:center;margin:0 0 10px}' +
    '#gm-ov .tgt-op{width:48px;padding:10px 0;border-radius:10px;border:1px solid #33405f;background:#1b2438;color:' + INK + ';font:700 16px/1 system-ui;cursor:pointer}' +
    '#gm-ov .tgt-op.sel{border-color:' + GOLD + ';color:' + GOLD + ';background:rgba(210,164,77,.18)}' +
    '#gm-ov .tgt-target{text-align:center;font:800 26px/1 Georgia,serif;color:' + GOLD + ';margin:2px 0 4px}' +
    '#gm-ov .tgt-lab{text-align:center;font:600 11px/1 system-ui,sans-serif;color:' + MUT + ';letter-spacing:.08em;text-transform:uppercase;margin-bottom:6px}' +
    '@media (max-width:380px){#gm-ov .gm-cell{font-size:30px}#gm-ov .mem-card{min-height:58px;font-size:12px}}';

  var GAMES = [
    { id: 'xo', ico: '✕', title: 'X-O', sub: 'Three in a row against the machine. Beat it and it sharpens up.', dur: 45, open: openXO },
    { id: 'c4', ico: '▣', title: 'Connect Four', sub: 'Four in a line, any direction. The machine looks ahead.', dur: 75, open: openC4 },
    { id: 'mem', ico: '❖', title: 'Memory Match', sub: 'Turn two cards: an expression and its value from this lesson.', dur: 60, open: openMem },
    { id: 'tgt', ico: '✦', title: 'Make the Target', sub: 'Four numbers, one target. Reach it with + − × ÷.', dur: 60, open: openTarget },
    { id: 'air', ico: '●', title: 'Air Hockey', sub: 'Drag your paddle, first to 3. Quick hands, no clock.', dur: 60, open: openAir }
  ];

  var ov = null, opts = null, earned = 0, cleanup = null;
  var lastPick = null, clockId = null, clockEnd = 0, overId = null, closing = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function style() {
    if (document.getElementById('gm-css')) return;
    var s = el('style'); s.id = 'gm-css'; s.textContent = CSS; document.head.appendChild(s);
  }
  function st() { var S = (window.G7 && G7.state) || {}; if (!S.games) S.games = {}; return S.games; }
  function save() { try { if (window.G7 && G7.save) G7.save(); } catch (e) {} }
  function sfx(k) { try { if (window.G7 && G7.sfx && G7.sfx[k]) G7.sfx[k](); } catch (e) {} }
  function strip(s) { return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function open(o) {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    opts = o || {}; earned = 0; style(); closing = false;
    ov = el('div'); ov.id = 'gm-ov'; document.body.appendChild(ov);
    launch();
  }
  function close() {
    if (closing) return;
    closing = true;
    stopClock();
    if (overId) { clearTimeout(overId); overId = null; }
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    ov = null;
    var cb = opts && opts.onDone, e = earned;
    opts = null;
    if (cb) cb(e);
  }
  function panel(title, chip) {
    ov.innerHTML = '';
    var p = el('div', 'gm-panel'), h = el('div', 'gm-head');
    h.appendChild(el('div', 'gm-title', title));
    if (chip) h.appendChild(el('div', 'gm-chip', chip));
    var ck = el('div', 'gm-clock', '0:00'); ck.id = 'gm-clock';
    h.appendChild(ck);
    p.appendChild(h); ov.appendChild(p);
    return p;
  }
  function backRow(p, againFn) {
    var row = el('div', 'gm-row');
    var b = el('button', 'gm-btn', 'Back to the questions →'); b.type = 'button'; b.onclick = close;
    row.appendChild(b); p.appendChild(row);
  }
  /* ═══════════════ the break runs itself ═══════════════ */
  function launch() {
    var pool = GAMES.filter(function (g) { return g.id !== lastPick; });
    if (!pool.length) pool = GAMES;
    var g = pool[Math.floor(Math.random() * pool.length)];
    lastPick = g.id;
    g.open();
    startClock(g.dur || 60);
  }
  function clockEl() { return document.getElementById('gm-clock'); }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function startClock(sec) {
    stopClock();
    clockEnd = Date.now() + sec * 1000;
    var c = clockEl(); if (c) { c.textContent = fmt(sec); c.className = 'gm-clock'; }
    clockId = setInterval(function () {
      var left = (clockEnd - Date.now()) / 1000, c2 = clockEl();
      if (c2) { c2.textContent = fmt(left); c2.className = 'gm-clock' + (left <= 10 ? ' low' : ''); }
      if (left <= 0) timeUp();
    }, 200);
  }
  function stopClock() { if (clockId) { clearInterval(clockId); clockId = null; } }
  function note(t) {
    if (!ov) return;
    var n = ov.querySelector('.gm-note');
    if (!n) {
      n = el('div', 'gm-note');
      var p = ov.querySelector('.gm-panel');
      if (p) p.appendChild(n); else return;
    }
    n.textContent = t;
  }
  /* the game's own clock ran out */
  function timeUp() {
    stopClock();
    var c = clockEl(); if (c) { c.textContent = '0:00'; c.className = 'gm-clock low'; }
    note('Time is up. Back to the lesson…');
    if (!overId) overId = setTimeout(close, 1100);
  }
  /* the game finished on its own */
  function gameOver() {
    stopClock();
    note('Back to the lesson in a moment…');
    if (!overId) overId = setTimeout(close, 2400);
  }

  /* ═══════════════════ 1) X-O ═══════════════════ */
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var BLUNDER = [0.55, 0.40, 0.28, 0.15, 0.06];

  function xoWinner(b) {
    for (var i = 0; i < LINES.length; i++) {
      var L = LINES[i];
      if (b[L[0]] && b[L[0]] === b[L[1]] && b[L[1]] === b[L[2]]) return { who: b[L[0]], line: L };
    }
    return b.indexOf('') < 0 ? { who: 'D', line: null } : null;
  }
  function xoScore(b, me, turn, depth) {
    var w = xoWinner(b);
    if (w) return w.who === 'D' ? 0 : (w.who === me ? 10 - depth : depth - 10);
    var best = turn === me ? -99 : 99;
    for (var i = 0; i < 9; i++) {
      if (b[i]) continue;
      b[i] = turn;
      var v = xoScore(b, me, turn === 'X' ? 'O' : 'X', depth + 1);
      b[i] = '';
      if (turn === me) { if (v > best) best = v; } else if (v < best) best = v;
    }
    return best;
  }
  function xoMove(b, me, blunder) {
    var free = [];
    for (var i = 0; i < 9; i++) if (!b[i]) free.push(i);
    if (!free.length) return -1;
    if (Math.random() < blunder) return free[Math.floor(Math.random() * free.length)];
    var best = -99, move = free[0];
    for (var k = 0; k < free.length; k++) {
      var c = free[k];
      b[c] = me;
      var v = xoScore(b, me, me === 'X' ? 'O' : 'X', 1);
      b[c] = '';
      if (v > best) { best = v; move = c; }
    }
    return move;
  }
  function openXO() {
    var G = st();
    if (!G.xo) G.xo = { wins: 0, played: 0 };
    var level = Math.min(BLUNDER.length - 1, G.xo.wins);
    var p = panel('X-O · you are X', 'Level ' + (level + 1) + '/5');
    p.appendChild(el('div', 'gm-sub', level === 0 ? 'The machine is generous today. Beat it and it wakes up.' : 'It has woken up a little. Still beatable.'));
    var grid = el('div', 'gm-grid'), cells = [];
    for (var i = 0; i < 9; i++) {
      (function (idx) {
        var c = el('div', 'gm-cell');
        c.onclick = function () { tap(idx); };
        cells.push(c); grid.appendChild(c);
      })(i);
    }
    p.appendChild(grid);
    var say = el('div', 'gm-say', 'Your move.');
    p.appendChild(say);
    backRow(p, openXO);
    var b = ['', '', '', '', '', '', '', '', ''], over = false, busy = false;
    function paint() {
      for (var i = 0; i < 9; i++) {
        cells[i].textContent = b[i] || '';
        cells[i].className = 'gm-cell' + (b[i] === 'X' ? ' x' : b[i] === 'O' ? ' o' : '');
      }
    }
    function finish(w) {
      over = true;
      G.xo.played = (G.xo.played || 0) + 1; earned += 2;
      if (w.who === 'X') {
        G.xo.wins++; earned += 4; sfx('win');
        (w.line || []).forEach(function (i) { cells[i].className += ' win'; });
        say.innerHTML = (Math.min(4, G.xo.wins) > level) ? 'You got it. The machine just got sharper — still beatable.' : 'You got it. Rematch?';
      } else if (w.who === 'D') {
        say.innerHTML = 'A draw. Nobody gave an inch.';
      } else {
        (w.line || []).forEach(function (i) { cells[i].className += ' win'; });
        say.innerHTML = 'The machine found a line. Have another go — it slips sometimes.';
      }
      save(); paint(); gameOver();
    }
    function machine() {
      busy = true; say.textContent = 'Machine thinking…';
      setTimeout(function () {
        var m = xoMove(b, 'O', BLUNDER[level]);
        if (m >= 0) b[m] = 'O';
        paint(); busy = false;
        var w = xoWinner(b);
        if (w) finish(w); else say.textContent = 'Your move.';
      }, 300);
    }
    function tap(i) {
      if (over || busy || b[i]) return;
      b[i] = 'X'; paint();
      var w = xoWinner(b);
      if (w) { finish(w); return; }
      machine();
    }
    paint();
  }

  /* ═══════════════════ 2) Connect Four ═══════════════════ */
  var C4C = 7, C4R = 6;
  function c4Drop(b, c) { for (var r = C4R - 1; r >= 0; r--) if (!b[r * C4C + c]) return r * C4C + c; return -1; }
  function c4Win(b) {
    var dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < C4R; r++) for (var c = 0; c < C4C; c++) {
      var v = b[r * C4C + c];
      if (!v) continue;
      for (var d = 0; d < 4; d++) {
        var dr = dirs[d][0], dc = dirs[d][1];
        var er = r + dr * 3, ec = c + dc * 3;
        if (er < 0 || er >= C4R || ec < 0 || ec >= C4C) continue;
        var cells = [];
        for (var k = 0; k < 4; k++) cells.push((r + dr * k) * C4C + (c + dc * k));
        if (b[cells[0]] === v && b[cells[1]] === v && b[cells[2]] === v && b[cells[3]] === v) return { who: v, cells: cells };
      }
    }
    return b.indexOf('') < 0 ? { who: 'D', cells: [] } : null;
  }
  function c4Heur(b, me) {
    var you = me === 'X' ? 'O' : 'X', sc = 0, dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < C4R; r++) for (var c = 0; c < C4C; c++) for (var d = 0; d < 4; d++) {
      var dr = dirs[d][0], dc = dirs[d][1];
      var er = r + dr * 3, ec = c + dc * 3;
      if (er < 0 || er >= C4R || ec < 0 || ec >= C4C) continue;
      var a = 0, o = 0;
      for (var k = 0; k < 4; k++) {
        var v = b[(r + dr * k) * C4C + (c + dc * k)];
        if (v === me) a++; else if (v === you) o++;
      }
      if (a && o) continue;
      if (a === 3) sc += 60; else if (a === 2) sc += 12; else if (a === 1) sc += 2;
      if (o === 3) sc -= 70; else if (o === 2) sc -= 14; else if (o === 1) sc -= 2;
    }
    for (var rr = 0; rr < C4R; rr++) { var mid = b[rr * C4C + 3]; if (mid === me) sc += 6; else if (mid === you) sc -= 6; }
    return sc;
  }
  function c4Search(b, me, turn, depth, alpha, beta) {
    var w = c4Win(b);
    if (w) return w.who === 'D' ? 0 : (w.who === me ? 10000 - depth : depth - 10000);
    if (depth === 0) return c4Heur(b, me);
    var order = [3, 2, 4, 1, 5, 0, 6], best = turn === me ? -1e9 : 1e9;
    for (var i = 0; i < 7; i++) {
      var c = order[i], idx = c4Drop(b, c);
      if (idx < 0) continue;
      b[idx] = turn;
      var v = c4Search(b, me, turn === 'X' ? 'O' : 'X', depth - 1, alpha, beta);
      b[idx] = '';
      if (turn === me) { if (v > best) best = v; if (best > alpha) alpha = best; }
      else { if (v < best) best = v; if (best < beta) beta = best; }
      if (beta <= alpha) break;
    }
    return best;
  }
  function c4Move(b, me, blunder) {
    var order = [3, 2, 4, 1, 5, 0, 6], opts2 = [];
    for (var i = 0; i < 7; i++) if (c4Drop(b, order[i]) >= 0) opts2.push(order[i]);
    if (!opts2.length) return -1;
    if (Math.random() < blunder) return opts2[Math.floor(Math.random() * opts2.length)];
    var best = -1e9, move = opts2[0];
    for (var k = 0; k < opts2.length; k++) {
      var c = opts2[k], idx = c4Drop(b, c);
      b[idx] = me;
      var v = c4Search(b, me, me === 'X' ? 'O' : 'X', 4, -1e9, 1e9);
      b[idx] = '';
      if (v > best) { best = v; move = c; }
    }
    return move;
  }
  function openC4() {
    var G = st();
    if (!G.c4) G.c4 = { wins: 0, played: 0 };
    var level = Math.min(BLUNDER.length - 1, G.c4.wins);
    var blunder = BLUNDER[level] * 0.8;
    var p = panel('Connect Four · you are gold', 'Level ' + (level + 1) + '/5');
    p.appendChild(el('div', 'gm-sub', 'Drop a disc: four in a line wins. The machine is looking a few moves ahead.'));
    var top = el('div', 'c4-top');
    var board = el('div', 'c4-b'), cells = [];
    for (var r = 0; r < C4R; r++) for (var c = 0; c < C4C; c++) { var cc = el('div', 'c4-c'); cells.push(cc); board.appendChild(cc); }
    for (var c2 = 0; c2 < C4C; c2++) {
      (function (col) {
        var b = el('button', 'c4-drop', '▾');
        b.type = 'button';
        b.onclick = function () { drop(col); };
        top.appendChild(b);
      })(c2);
    }
    p.appendChild(top); p.appendChild(board);
    var say = el('div', 'gm-say', 'Your move — pick a column.');
    p.appendChild(say);
    backRow(p, openC4);
    var bd = new Array(C4R * C4C).join('.').split('.'), over = false, busy = false;
    function paint() {
      for (var i = 0; i < bd.length; i++) cells[i].className = 'c4-c' + (bd[i] === 'X' ? ' x' : bd[i] === 'O' ? ' o' : '');
    }
    function finish(w) {
      over = true; G.c4.played = (G.c4.played || 0) + 1; earned += 2;
      if (w.who === 'X') {
        G.c4.wins++; earned += 4; sfx('win');
        (w.cells || []).forEach(function (i) { cells[i].className += ' win'; });
        say.innerHTML = (Math.min(4, G.c4.wins) > level) ? 'Four in a line. The machine is paying attention now.' : 'Four in a line. Rematch?';
      } else if (w.who === 'D') say.innerHTML = 'The board filled up. Nobody cracked it.';
      else { (w.cells || []).forEach(function (i) { cells[i].className += ' win'; }); say.innerHTML = 'The machine connected four. Go again — it slips sometimes.'; }
      save(); gameOver();
    }
    function machine() {
      busy = true; say.textContent = 'Machine thinking…';
      setTimeout(function () {
        var c = c4Move(bd, 'O', blunder);
        if (c >= 0) { var idx = c4Drop(bd, c); if (idx >= 0) bd[idx] = 'O'; }
        paint(); busy = false;
        var w = c4Win(bd);
        if (w) finish(w); else say.textContent = 'Your move — pick a column.';
      }, 340);
    }
    function drop(c) {
      if (over || busy) return;
      var idx = c4Drop(bd, c);
      if (idx < 0) return;
      bd[idx] = 'X'; paint();
      var w = c4Win(bd);
      if (w) { finish(w); return; }
      machine();
    }
    paint();
  }

  /* ═══════════════════ 3) Memory match on this lesson's math ═══════════════════ */
  var FALLBACK = [
    { a: '25% of 80', b: '20' }, { a: '10% of 50', b: '5' }, { a: '50% of 18', b: '9' },
    { a: '2 + 3 × 4', b: '14' }, { a: '6²', b: '36' }, { a: '−4 + 9', b: '5' }
  ];
  function pairsFromLesson(L) {
    var out = [], guard = 0, seen = {};
    if (!L || !L.gen) return out;
    var lv = L.gen.easy ? 'easy' : 'medium';
    var fns = (window.G7 && G7.ideaFns) ? G7.ideaFns(L, lv) : [L.gen[lv]];
    if (!fns.length) fns = [L.gen[lv]];
    while (out.length < 6 && guard < 500) {
      guard++;
      var q = null;
      try { q = fns[(out.length + guard) % fns.length](); } catch (e) { q = null; }
      if (!q || !q.q || q.ok == null) continue;
      var a = strip(q.q), b = strip(q.ok);
      if (!a || a.length > 24 || b.length > 12) continue;
      if (/[?]/.test(a) || /[?]/.test(b)) continue;
      if (seen[a]) continue;
      seen[a] = 1;
      out.push({ a: a, b: b });
    }
    return out;
  }
  function openMem() {
    var pairs = pairsFromLesson(opts && opts.lesson);
    var used = pairs.length;
    if (pairs.length < 6) {
      var extra = shuffle(FALLBACK.slice());
      for (var i = 0; pairs.length < 6 && i < extra.length; i++) pairs.push(extra[i]);
    }
    var p = panel('Memory Match', used + ' from this lesson');
    p.appendChild(el('div', 'gm-sub', 'Turn two cards: an expression and its value. Match them all.'));
    var deck = [];
    pairs.forEach(function (pr, i) { deck.push({ p: i, t: pr.a }); deck.push({ p: i, t: pr.b }); });
    shuffle(deck);
    var grid = el('div', 'mem-grid'), cards = [], open1 = -1, open2 = -1, done = 0, lock = false;
    deck.forEach(function (d, idx) {
      (function (k) {
        var c = el('div', 'mem-card', '?');
        c.onclick = function () { flip(k); };
        cards.push(c); grid.appendChild(c);
      })(idx);
    });
    p.appendChild(grid);
    var say = el('div', 'gm-say', 'Find a pair.');
    p.appendChild(say);
    backRow(p, openMem);
    function flip(k) {
      if (lock || cards[k].classList.contains('done') || k === open1) return;
      cards[k].classList.add('up'); cards[k].textContent = deck[k].t;
      if (open1 < 0) { open1 = k; return; }
      open2 = k;
      if (deck[open1].p === deck[open2].p) {
        cards[open1].classList.add('done'); cards[open2].classList.add('done');
        cards[open1].textContent = deck[open1].t; cards[open2].textContent = deck[open2].t;
        done++; earned += 1; sfx('ok');
        say.textContent = done === pairs.length ? 'All matched. Nicely done.' : 'Matched. ' + (pairs.length - done) + ' to go.';
        open1 = open2 = -1;
        if (done === pairs.length) { earned += 3; sfx('win'); save(); gameOver(); }
        return;
      }
      lock = true;
      say.textContent = 'Not a pair — look again.';
      setTimeout(function () {
        cards[open1].classList.remove('up'); cards[open1].textContent = '?';
        cards[open2].classList.remove('up'); cards[open2].textContent = '?';
        open1 = open2 = -1; lock = false;
        say.textContent = 'Find a pair.';
      }, 750);
    }
  }

  /* ═══════════════════ 4) Make the Target ═══════════════════ */
  function makeTargetPuzzle() {
    for (var tries = 0; tries < 60; tries++) {
      var nums = [];
      for (var i = 0; i < 4; i++) nums.push(2 + Math.floor(Math.random() * 8));
      var work = nums.slice(), steps = [], ok = true;
      while (work.length > 1) {
        var i1 = Math.floor(Math.random() * work.length), a = work[i1];
        work.splice(i1, 1);
        var i2 = Math.floor(Math.random() * work.length), b = work[i2];
        work.splice(i2, 1);
        var cands = [];
        cands.push({ r: a + b, s: a + ' + ' + b });
        if (a !== b) cands.push({ r: a * b, s: a + ' × ' + b });
        var hi = Math.max(a, b), lo = Math.min(a, b);
        if (hi - lo > 0) cands.push({ r: hi - lo, s: hi + ' − ' + lo });
        if (lo !== 0 && hi % lo === 0 && hi / lo > 1) cands.push({ r: hi / lo, s: hi + ' ÷ ' + lo });
        cands = cands.filter(function (c) { return c.r > 0 && c.r <= 99; });
        if (!cands.length) { ok = false; break; }
        var pickC = cands[Math.floor(Math.random() * cands.length)];
        steps.push(pickC.s);
        work.push(pickC.r);
      }
      if (ok && work.length === 1 && work[0] >= 4 && work[0] <= 60) return { nums: nums, target: work[0], steps: steps };
    }
    return { nums: [3, 4, 5, 6], target: 24, steps: ['3 × 4 = 12', '5 − 6 → no'] };
  }
  function openTarget() {
    var pz = makeTargetPuzzle();
    var G = st();
    if (!G.tgt) G.tgt = { solved: 0 };
    var p = panel('Make the Target', 'Solved ' + G.tgt.solved);
    p.appendChild(el('div', 'gm-sub', 'Tap two numbers and an operation. Combine until one number is left — make it the target.'));
    var tlab = el('div', 'tgt-lab', 'target');
    var tval = el('div', 'tgt-target', String(pz.target));
    p.appendChild(tlab); p.appendChild(tval);
    var chips = el('div', 'tgt-chips');
    p.appendChild(chips);
    var ops = el('div', 'tgt-ops');
    p.appendChild(ops);
    var say = el('div', 'gm-say', 'Pick a number, then an operation, then another number.');
    p.appendChild(say);
    var tools = el('div', 'gm-row');
    var undoB = el('button', 'gm-btn sm', 'Undo'); undoB.type = 'button';
    var hintB = el('button', 'gm-btn sm', 'Hint'); hintB.type = 'button';
    var resetB = el('button', 'gm-btn sm', 'Restart'); resetB.type = 'button';
    tools.appendChild(undoB); tools.appendChild(hintB); tools.appendChild(resetB);
    p.appendChild(tools);
    backRow(p, openTarget);

    var cur = pz.nums.slice(), hist = [], sel = -1, op = '', over = false;
    undoB.onclick = function () { if (!hist.length || over) return; var h = hist.pop(); cur = h.cur; sel = -1; op = ''; render(); say.textContent = 'Stepped back.'; };
    resetB.onclick = function () { cur = pz.nums.slice(); hist = []; sel = -1; op = ''; over = false; render(); say.textContent = 'Fresh start.'; };
    hintB.onclick = function () {
      if (over) return;
      if (!pz.steps.length) { say.textContent = 'No hint left — you can do this one.'; return; }
      say.innerHTML = 'Hint: one way in is <b>' + pz.steps[0] + '</b>';
      earned = Math.max(0, earned - 1);
    };
    ['+', '−', '×', '÷'].forEach(function (o) {
      var b = el('button', 'tgt-op', o); b.type = 'button';
      b.onclick = function () { op = o; render(); };
      ops.appendChild(b);
    });
    function render() {
      chips.innerHTML = '';
      cur.forEach(function (v, i) {
        (function (idx) {
          var c = el('button', 'tgt-chip' + (sel === idx ? ' sel' : ''), String(v));
          c.type = 'button';
          c.onclick = function () { tapNum(idx); };
          chips.appendChild(c);
        })(i);
      });
      Array.prototype.slice.call(ops.children).forEach(function (b) { b.className = 'tgt-op' + (b.textContent === op ? ' sel' : ''); });
    }
    function tapNum(i) {
      if (over) return;
      if (sel < 0) { sel = i; render(); return; }
      if (sel === i) { sel = -1; render(); return; }
      if (!op) { sel = i; render(); say.textContent = 'Now pick an operation.'; return; }
      var a = cur[sel], b = cur[i], res = null;
      if (op === '+') res = a + b;
      else if (op === '−') res = a - b;
      else if (op === '×') res = a * b;
      else if (op === '÷') res = (b !== 0 && a % b === 0) ? a / b : null;
      if (res === null || res < 0 || res > 999) { say.textContent = op === '÷' ? 'That division is not exact — try another pair.' : 'That goes below zero — try another pair.'; sel = -1; op = ''; render(); return; }
      hist.push({ cur: cur.slice() });
      var lo2 = Math.min(sel, i), hi2 = Math.max(sel, i);
      var next = cur.slice();
      next[lo2] = res;
      next.splice(hi2, 1);
      cur = next; sel = -1; op = '';
      render();
      if (cur.length === 1) {
        over = true;
        if (cur[0] === pz.target) {
          G.tgt.solved++; earned += 5; sfx('win'); save();
          say.innerHTML = 'You made <b>' + pz.target + '</b>. Perfect.';
          gameOver();
        } else {
          say.innerHTML = 'You made <b>' + cur[0] + '</b>, not ' + pz.target + '. Undo a step and try again.';
          over = false;
        }
        return;
      }
      say.textContent = 'Now ' + cur[0] + '… keep going, or pick the next pair.';
    }
    render();
  }


  /* ═══════════════════ 5) Air hockey ═══════════════════ */
  function openAir() {
    var G = st();
    if (!G.air) G.air = { wins: 0, played: 0 };
    var p = panel('Air Hockey · you are gold', 'Won ' + G.air.wins);
    p.appendChild(el('div', 'gm-sub', 'Drag anywhere on the table to move your paddle. First to 3.'));
    var wrap = el('div');
    wrap.style.cssText = 'position:relative;margin:2px 0 8px';
    var cv = el('canvas');
    cv.width = 360; cv.height = 470;
    cv.style.cssText = 'width:100%;height:auto;display:block;border-radius:12px;background:#101728;border:1px solid #2b3550;touch-action:none';
    wrap.appendChild(cv); p.appendChild(wrap);
    var say = el('div', 'gm-say', 'Your serve — drag to move.');
    p.appendChild(say);
    backRow(p, openAir);

    var W = 360, H = 470, GW = 124, gx = (W - GW) / 2;
    var cx2 = cv.getContext('2d');
    var you = { x: W / 2, y: H - 60, r: 20 };
    var cpu = { x: W / 2, y: 60, r: 20 };
    var puck = { x: W / 2, y: H / 2, vx: 0, vy: -3.2, r: 9 };
    var score = { you: 0, cpu: 0 }, over = false, raf = 0, last = 0;

    function serve(dir) {
      puck.x = W / 2 + (Math.random() * 60 - 30);
      puck.y = H / 2;
      puck.vx = (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.random() * 1.2);
      puck.vy = dir * 3.0;
    }
    function draw() {
      cx2.clearRect(0, 0, W, H);
      cx2.fillStyle = '#101728'; cx2.fillRect(0, 0, W, H);
      cx2.strokeStyle = '#2b3550'; cx2.lineWidth = 2;
      cx2.beginPath(); cx2.moveTo(0, H / 2); cx2.lineTo(W, H / 2); cx2.stroke();
      cx2.beginPath(); cx2.arc(W / 2, H / 2, 46, 0, Math.PI * 2); cx2.stroke();
      cx2.fillStyle = 'rgba(210,164,77,.22)'; cx2.fillRect(gx, 0, GW, 8); cx2.fillRect(gx, H - 8, GW, 8);
      cx2.strokeStyle = '#d2a44d'; cx2.strokeRect(gx, 0, GW, 8); cx2.strokeRect(gx, H - 8, GW, 8);
      cx2.fillStyle = '#d2a44d'; cx2.beginPath(); cx2.arc(you.x, you.y, you.r, 0, Math.PI * 2); cx2.fill();
      cx2.fillStyle = '#2dd4bf'; cx2.beginPath(); cx2.arc(cpu.x, cpu.y, cpu.r, 0, Math.PI * 2); cx2.fill();
      cx2.fillStyle = '#efe6d2'; cx2.beginPath(); cx2.arc(puck.x, puck.y, puck.r, 0, Math.PI * 2); cx2.fill();
      cx2.fillStyle = '#efe6d2'; cx2.font = '700 15px system-ui,sans-serif'; cx2.textAlign = 'center';
      cx2.fillText(score.cpu + ' : ' + score.you, W / 2, 30);
    }
    function hit(pad) {
      var dx = puck.x - pad.x, dy = puck.y - pad.y, d = Math.sqrt(dx * dx + dy * dy), min = pad.r + puck.r;
      if (d >= min || d === 0) return;
      var nx = dx / d, ny = dy / d;
      puck.x = pad.x + nx * min; puck.y = pad.y + ny * min;
      var speed = Math.max(3.2, Math.sqrt(puck.vx * puck.vx + puck.vy * puck.vy));
      puck.vx = nx * speed; puck.vy = ny * speed;
      if (pad === you && puck.vy > 0) puck.vy = -Math.abs(puck.vy);
      if (pad === cpu && puck.vy < 0) puck.vy = Math.abs(puck.vy);
      sfx('ok');
    }
    function goal(who) {
      if (who === 'you') { score.you++; sfx('coin'); } else score.cpu++;
      if (score.you >= 3 || score.cpu >= 3) { finish(); return; }
      say.textContent = who === 'you' ? 'Goal! ' + score.you + ' : ' + score.cpu + '. Their serve.' : 'They scored. ' + score.you + ' : ' + score.cpu + '. Your serve.';
      serve(who === 'you' ? 1 : -1);
    }
    function finish() {
      over = true;
      G.air.played = (G.air.played || 0) + 1; earned += 2;
      if (score.you > score.cpu) { G.air.wins++; earned += 5; sfx('win'); say.innerHTML = 'You took it ' + score.you + ' : ' + score.cpu + '. Rematch?'; }
      else say.innerHTML = 'They took this one ' + score.cpu + ' : ' + score.you + '. You were close — rematch?';
      save(); gameOver();
    }
    function step(ts) {
      if (!last) last = ts;
      var dt = Math.min(2.4, (ts - last) / 16.67); last = ts;
      if (!over) {
        puck.x += puck.vx * dt; puck.y += puck.vy * dt;
        puck.vx *= 0.996; puck.vy *= 0.996;
        if (puck.x < puck.r) { puck.x = puck.r; puck.vx = Math.abs(puck.vx); }
        if (puck.x > W - puck.r) { puck.x = W - puck.r; puck.vx = -Math.abs(puck.vx); }
        if (puck.y < puck.r) {
          if (puck.x > gx && puck.x < gx + GW) { goal('cpu'); }
          else { puck.y = puck.r; puck.vy = Math.abs(puck.vy); }
        }
        if (puck.y > H - puck.r) {
          if (puck.x > gx && puck.x < gx + GW) { goal('you'); }
          else { puck.y = H - puck.r; puck.vy = -Math.abs(puck.vy); }
        }
        var want = puck.y < H / 2 ? Math.max(40, puck.y - 6) : 60;
        var tx = puck.x + puck.vx * 3;
        var sp = 2.1 + Math.min(2.4, (G.air.wins || 0) * 0.4);
        if (Math.abs(tx - cpu.x) > 3) cpu.x += Math.sign(tx - cpu.x) * Math.min(sp, Math.abs(tx - cpu.x));
        if (Math.abs(want - cpu.y) > 3) cpu.y += Math.sign(want - cpu.y) * Math.min(sp, Math.abs(want - cpu.y));
        cpu.x = Math.max(cpu.r, Math.min(W - cpu.r, cpu.x));
        cpu.y = Math.max(cpu.r, Math.min(H / 2 - 8, cpu.y));
        hit(you); hit(cpu);
        if (Math.abs(puck.vx) < 0.6 && Math.abs(puck.vy) < 0.6) serve(-1);
      }
      draw();
      raf = requestAnimationFrame(step);
    }
    function point(ev) {
      var r = cv.getBoundingClientRect();
      var px = (ev.clientX - r.left) * (W / r.width);
      var py = (ev.clientY - r.top) * (H / r.height);
      you.x = Math.max(you.r, Math.min(W - you.r, px));
      you.y = Math.max(H / 2 + 8, Math.min(H - you.r, py));
    }
    var dragging = false;
    function down(ev) { dragging = true; point(ev); ev.preventDefault(); }
    function move(ev) { if (dragging) { point(ev); ev.preventDefault(); } }
    function up() { dragging = false; }
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    cleanup = function () {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointerup', up);
    };
    draw();
    raf = requestAnimationFrame(step);
  }

  window.Games7 = { open: open, games: GAMES };
})();
