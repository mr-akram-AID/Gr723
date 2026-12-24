/* ============================================================
   AID Mathematics Academy · Grade 7 — engine.js
   Core engine: 20-question quizzes · 3-level hint ladder ·
   per-answer diagnostics · Checkpoints + Final · results ·
   sounds · progress. Content files (t1.js / t4.js / t5.js)
   register their topics here.
   ============================================================ */
var G7 = (function () {
  'use strict';

  /* ═══════════════ helpers ═══════════════ */
  function $(id) { return document.getElementById(id); }
  function qsAll(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* answer mask: digits become ● and letters ▢ — the student shapes the final answer */
  function mask(s) {
    return String(s).replace(/[0-9]/g, '●').replace(/[a-zA-Z]/g, '▢');
  }
  function fmtT(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ═══════════════ event bus (for sheet7 / print7) ═══════════════ */
  var EV = {};
  function on(k, fn) { (EV[k] = EV[k] || []).push(fn); }
  function emit(k, d) {
    var list = EV[k] || [];
    for (var i = 0; i < list.length; i++) { try { list[i](d); } catch (e) {} }
  }

  /* ═══════════════ topic registry ═══════════════ */
  var TOPICS = [];
  function registerTopic(t) {
    if (!t || !t.id || !t.lessons || !t.lessons.length) return;
    t.lessons.forEach(function (L) { L._tn = t.num; L._topic = t; });
    TOPICS.push(t);
    if ($('scr-home').classList.contains('active')) renderHome();
  }
  function topicCount() { return TOPICS.length; }
  function allLessons() {
    var out = [], i, j;
    for (i = 0; i < TOPICS.length; i++)
      for (j = 0; j < TOPICS[i].lessons.length; j++)
        out.push(TOPICS[i].lessons[j]);
    return out;
  }
  function lessonById(id) {
    var all = allLessons();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  /* ═══════════════ state (localStorage) ═══════════════ */
  var LSKEY = 'G7V2';
  var ST = { name: '', sound: true, coins: 0, badges: {}, lessons: {}, exams: {} };
  function save() { try { localStorage.setItem(LSKEY, JSON.stringify(ST)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(LSKEY);
      if (!raw && localStorage.getItem('G7V1')) raw = localStorage.getItem('G7V1');
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.name !== undefined) {
          /* copy into the same object — G7.state stays a live reference */
          var k;
          for (k in ST) { if (Object.prototype.hasOwnProperty.call(ST, k)) delete ST[k]; }
          for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) ST[k] = o[k]; }
          ST.badges = ST.badges || {};
        }
      }
    } catch (e) {}
  }

  function lessonRec(id) { ST.lessons[id] = ST.lessons[id] || { easy: {}, medium: {} }; return ST.lessons[id]; }
  function bestStars(id) {
    var r = ST.lessons[id]; if (!r) return 0;
    var a = r.easy ? (r.easy.stars || 0) : 0, b = r.medium ? (r.medium.stars || 0) : 0;
    return Math.max(a, b);
  }
  function lessonsCompleted() {
    var all = allLessons(), n = 0;
    for (var i = 0; i < all.length; i++) if (bestStars(all[i].id) > 0) n++;
    return n;
  }

  /* ═══════════════ sounds (Web Audio) ═══════════════ */
  var AC = null;
  function ac() {
    if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  function tone(f, dur, type, delay, vol) {
    if (!ST.sound) return;
    var c = ac(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.value = f;
      var t0 = c.currentTime + (delay || 0);
      g.gain.setValueAtTime(vol || 0.12, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  var sfx = {
    ok:   function () { tone(660, .12); tone(880, .16, 'sine', .1); },
    bad:  function () { tone(196, .22, 'sawtooth', 0, .08); },
    hint: function () { tone(520, .09, 'triangle'); },
    coin: function () { tone(988, .08, 'square', 0, .06); tone(1319, .12, 'square', .07, .06); },
    win:  function () { tone(523, .14, 'triangle', 0, .1); tone(659, .14, 'triangle', .12, .1); tone(784, .14, 'triangle', .24, .1); tone(1047, .22, 'triangle', .36, .12); }
  };

  /* ═══════════════ screen navigation ═══════════════ */
  function show(id) {
    qsAll('.screen').forEach(function (s) { s.classList.remove('active'); });
    $(id).classList.add('active');
    window.scrollTo(0, 0);
  }

  /* ═══════════════ toast + modal ═══════════════ */
  var toastTO = null;
  function toast(msg) {
    var t = $('toast');
    t.innerHTML = msg; t.classList.remove('hidden');
    if (toastTO) clearTimeout(toastTO);
    toastTO = setTimeout(function () { t.classList.add('hidden'); }, 3200);
  }
  var modalYes = null;
  function confirmBox(txt, onYes) {
    $('modal-txt').innerHTML = txt;
    modalYes = onYes;
    $('modal').classList.remove('hidden');
  }

  /* ═══════════════ exams — cut on topic boundaries, never mid-topic ═══════════════ */
  var CHECKS = [
    { id: 'cp1', ico: '🎯', title: 'Checkpoint 1', topics: [1, 2], perLesson: 2, sub: 'Topic 1 + Topic 2 · Rational Numbers and Proportional Relationships' },
    { id: 'cp2', ico: '🎯', title: 'Checkpoint 2', topics: [3, 4], perLesson: 2, sub: 'Topic 3 + Topic 4 · Percent Problems and Equivalent Expressions' },
    { id: 'cp3', ico: '🎯', title: 'Checkpoint 3', topics: [5, 6], perLesson: 2, sub: 'Topic 5 + Topic 6 · Equations, Inequalities and Sampling' },
    { id: 'cp4', ico: '🎯', title: 'Checkpoint 4', topics: [7, 8], perLesson: 2, sub: 'Topic 7 + Topic 8 · Probability and Geometry' },
    { id: 'fin', ico: '🏆', title: 'Final Exam', topics: [], perLesson: 2, sub: 'The whole course · 30 questions' }
  ];
  var EXAMS = [];
  function buildExams() {
    var all = allLessons();
    EXAMS = CHECKS.map(function (c) {
      var from = 0, len = 0, need = all.length;
      if (c.topics.length) {
        var idx = [];
        all.forEach(function (L, i) { if (c.topics.indexOf(L._tn) >= 0) idx.push(i); });
        if (idx.length) { from = idx[0]; len = idx[idx.length - 1] - idx[0] + 1; need = from + len; }
        else { from = 0; len = 0; need = 0; }
      }
      return { id: c.id, ico: c.ico, title: c.title, sub: c.sub, from: from, len: len, need: need, perLesson: c.perLesson };
    });
  }

  /* ═══════════════ badges (a gift for every lesson) ═══════════════ */
  var BADGES = {
    t1l1: { ico: '⚡', name: 'Sign Master' },
    t1l2: { ico: '✖️', name: 'Fraction Forger' },
    t1l3: { ico: '➗', name: 'Division Dynamo' },
    t1l4: { ico: '🎯', name: 'Rational Ranger' },
    t1l5: { ico: '🧠', name: 'Problem Slayer' },
    t2l1: { ico: '🏁', name: 'Speed Scout' },
    t2l2: { ico: '🌀', name: 'Flip Master' },
    t2l3: { ico: '⚖️', name: 'Balance Keeper' },
    t2l4: { ico: '🔑', name: 'Key Finder' },
    t2l5: { ico: '📈', name: 'Line Rider' },
    t3l1: { ico: '💯', name: 'Percent Pro' },
    t3l2: { ico: '🔗', name: 'Cross-Product Champ' },
    t3l3: { ico: '🧮', name: 'Equation Ace' },
    t3l4: { ico: '📊', name: 'Change Chaser' },
    t3l5: { ico: '🏷️', name: 'Deal Hunter' },
    t3l6: { ico: '🏦', name: 'Interest Idol' },
    t4l1: { ico: '✍️', name: 'Expression Writer' },
    t4l2: { ico: '🔄', name: 'Equivalent Expert' },
    t4l3: { ico: '🧹', name: 'Simplifier' },
    t4l4: { ico: '💥', name: 'Expander' },
    t4l5: { ico: '🔍', name: 'Factor Detective' },
    t4l6: { ico: '➕', name: 'The Collector' },
    t4l7: { ico: '➖', name: 'The Subtractor' },
    t4l8: { ico: '🕵️', name: 'Proof Master' },
    t5l1: { ico: '📝', name: 'Equation Architect' },
    t5l2: { ico: '🔓', name: 'The Unlocker' },
    t5l3: { ico: '📦', name: 'The Distributor' },
    t5l4: { ico: '⛓️', name: 'Inequality Starter' },
    t5l5: { ico: '🔀', name: 'Flip Guardian' },
    t5l6: { ico: '🎚️', name: 'Range Master' },
    t5l7: { ico: '🏆', name: 'Final Solver' }
  };
  function badgeOf(L) { return BADGES[L.id] || { ico: '🏅', name: L.code + ' Champion' }; }
  function badgeCount() {
    var n = 0, k;
    for (k in ST.badges) { if (Object.prototype.hasOwnProperty.call(ST.badges, k)) n++; }
    return n;
  }
  function fmtDate() {
    var d = new Date();
    return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }

  /* ═══════════════ splash + name ═══════════════ */
  function initLogin() {
    show('scr-splash');
    $('btn-begin').onclick = function () {
      sfx.ok();
      if (ST.name) { goHome(); return; }
      show('scr-login');
    };
    $('btn-start').onclick = function () {
      var n = $('inp-name').value.trim();
      if (n.length < 2) {
        $('name-err').textContent = 'Please write your full name, champion.';
        $('inp-name').classList.add('shake');
        setTimeout(function () { $('inp-name').classList.remove('shake'); }, 400);
        return;
      }
      $('name-err').textContent = '';
      ST.name = n; save(); goHome();
      toast('Welcome, ' + esc(n) + '! 🌟');
    };
    $('inp-name').onkeydown = function (e) { if (e.key === 'Enter') $('btn-start').click(); };
  }

  /* ═══════════════ home ═══════════════ */
  function goHome() { SES = killTimer(SES); renderHome(); show('scr-home'); }

  function renderHome() {
    $('topics-hello').textContent = 'Welcome, ' + ST.name;
    $('btn-sound').textContent = ST.sound ? 'Sound · On' : 'Sound · Off';

    var box = $('topics-list'); box.innerHTML = '';

    TOPICS.forEach(function (t) {
      var done = 0, total = t.lessons.length, pct;
      t.lessons.forEach(function (L) { if (bestStars(L.id) > 0) done++; });
      pct = total ? Math.round(done / total * 100) : 0;

      var card = el('div', 'topic-card');
      card.innerHTML =
        '<div class="tc-head">' +
          '<div class="tc-num">' + t.icon + '</div>' +
          '<div class="tc-info">' +
            '<div class="tc-title">Topic ' + t.num + ' · ' + esc(t.title) + '</div>' +
            '<div class="tc-sub">' + esc(t.sub) + ' — ' + total + ' lessons</div>' +
          '</div>' +
          '<div class="lr-stars">' + starsHTML(pct) + '</div>' +
        '</div>' +
        '<div class="tc-prog"><div class="pbar"><div style="width:' + pct + '%"></div></div>' +
        '<div class="tc-pct">' + done + '/' + total + ' complete</div></div>';
      card.onclick = function () { openTopic(t); };
      box.appendChild(card);
    });

    /* locked Topic 5 card — disappears by itself once t5.js loads */
    var has5 = TOPICS.some(function (t) { return t.num === 5; });
    if (!has5) {
      var lk = el('div', 'topic-card locked');
      lk.innerHTML =
        '<div class="tc-head">' +
          '<div class="tc-num">🔒</div>' +
          '<div class="tc-info">' +
            '<div class="tc-title">Topic 5 · Solve Problems Using Equations</div>' +
            '<div class="tc-sub">Coming soon — the next part of the platform</div>' +
          '</div>' +
        '</div>';
      box.appendChild(lk);
    }

    renderExams();

    var all = allLessons(), comp = lessonsCompleted();
    $('topics-progress').innerHTML = 'Course progress · <b>' + comp + '/' + all.length +
      '</b> lessons completed · <b>🎁 ' + badgeCount() + '</b> badges earned · <b>' + ST.coins + '</b> coins';
  }

  function starsHTML(pct) {
    var n = pct >= 90 ? 3 : (pct >= 70 ? 2 : (pct >= 50 ? 1 : 0));
    var s = '';
    for (var i = 0; i < 3; i++) s += i < n ? '⭐' : '☆';
    return s;
  }

  function renderExams() {
    var box = $('exams-list'); box.innerHTML = '';
    var comp = lessonsCompleted();
    buildExams();
    EXAMS.forEach(function (ex) {
      var unlocked = comp >= ex.need;
      var best = ST.exams[ex.id] ? ST.exams[ex.id].best : 0;
      var card = el('div', 'exam-card' + (unlocked ? '' : ' locked'));
      card.innerHTML =
        '<div class="exam-ico">' + ex.ico + '</div>' +
        '<div class="exam-info">' +
          '<b>' + esc(ex.title) + '</b>' +
          '<span>' + esc(ex.sub) +
            (unlocked ? (best ? ' · <span class="exam-best">Best: ' + best + '%</span>' : '') : '') +
          '</span>' +
        '</div>' +
        (unlocked
          ? '<button class="btn primary">Start</button>'
          : '<span class="lock-note">Locked · ' + (ex.need - comp) + ' more lessons</span>');
      if (unlocked) {
        card.querySelector('button').onclick = function () { startExam(ex); };
      }
      box.appendChild(card);
    });
  }

  /* ═══════════════ topic screen ═══════════════ */
  var CURT = null;
  function openTopic(t) {
    CURT = t;
    $('tp-title').textContent = 'Topic ' + t.num + ' · ' + t.title;
    $('tp-sub').textContent = t.sub;
    var box = $('lessons-list'); box.innerHTML = '';

    var done = 0;
    t.lessons.forEach(function (L) { if (bestStars(L.id) > 0) done++; });

    t.lessons.forEach(function (L) {
      var row = el('div', 'lesson-row');
      var st = bestStars(L.id);
      var got = !!ST.badges[L.id];
      row.innerHTML =
        '<div class="lr-head">' +
          '<span class="lr-code">' + esc(L.code) + '</span>' +
          '<div class="lr-mid">' +
            '<div class="lr-title">' + esc(L.title) + '</div>' +
            '<div class="lr-sub">' + esc(L.sub) + '</div>' +
          '</div>' +
          '<span class="lr-side">' +
            (got ? '<span class="lr-badge" title="' + esc(badgeOf(L).name) + '">' + badgeOf(L).ico + '</span>' : '') +
            '<span class="lr-stars">' + (st ? '⭐'.repeat(st) : '') + '</span>' +
          '</span>' +
        '</div>' +
        '<div class="lr-btns">' +
          '<button class="btn ghost lvl easy">🌱 Easy</button>' +
          '<button class="btn ghost lvl med">🔥 Medium</button>' +
          (L.video ? '<button class="btn gold lvl watch">▶ Watch</button>' : '') +
          '<button class="btn ghost lvl guide">📖 Guide</button>' +
        '</div>';
      var btns = row.querySelectorAll('button');
      btns[0].onclick = function () { startLesson(L, 'easy'); };
      btns[1].onclick = function () { startLesson(L, 'medium'); };
      var gi = 2;
      if (L.video) { btns[2].onclick = function () { openVideo(L); }; gi = 3; }
      btns[gi].onclick = function () {
        if (G7.printStudyGuide) G7.printStudyGuide(L.id);
        else toast('Print module did not load.');
      };
      box.appendChild(row);
    });

    $('tp-progress').innerHTML = 'Topic progress · <b>' + done + '/' + t.lessons.length +
      '</b> lessons completed · <b>🎁 ' + t.lessons.filter(function (L) { return !!ST.badges[L.id]; }).length +
      '</b> badges · <b>' + ST.coins + '</b> coins earned';
    show('scr-topic');
  }

  /* ═══════════════ build session questions ═══════════════ */
  /* ==VARIETY-BEGIN==
     A lesson answers from a list of ideas: gen[level] plus the optional
     gen[level + 'X'] — extra generators for other ideas at the same level.
     The 20-question set is drawn so that every idea is used before any idea
     repeats, and two questions in a row never come from the same idea.
     An idea is either the question's own tag (q.idea) or the shape of its
     wording with the numbers and the everyday context words taken out —
     so "x: 2, 4 · y: 6, 12" and "x: 5, 9 · y: 15, 27" count as one idea. */
  var CTXW = ('egp pound pounds dollar dollars cent cents kg kgs gram grams km kms cm mm meter meters metre metres ' +
    'inch inches mile miles foot feet yard yards liter liters litre litres ml cup cups quart gallon ' +
    'minute minutes hour hours day days week weeks month months year years student students teacher ' +
    'class classes school gym town city shop store price prices cost costs sell sells sold buy buys ' +
    'bought pay pays paid spend spent money bag bags box boxes basket pool diver temperature recipe ' +
    'juice milk water oil flour sugar honey syrup lemon rice tea coffee pen pens pencil pencils book ' +
    'books ticket tickets marker markers marble marbles cube cubes coin coins card cards spinner ' +
    'spinners gold golds silver red blue green yellow girl girls boy boys people person friend ' +
    'friends tree trees plant plants seed seeds sleep score scores game games player trip bus car ' +
    'cars train phone bottle vase jacket shirt shirts hat hats table chair door window field pond ' +
    'river road map maps page pages car garden bike ball balls stick stones').split(' ');
  var STOPW = ('the and for are was that this with from you not its has can one two all any many does did will use ' +
    'out get when then there their them more than into have been were only some such also she her his him ' +
    'they what which how who why is it of in on to a an at as be by do if or so we he me my no up us very ' +
    'much each every about between before after below above now same other new old too just still even again ' +
    'once most least first last next three two one four five six seven eight nine ten hundred what whats ' +
    'would should could must may might here where while because both other another own same such').split(' ');
  var CTXSET = {}, STOPSET = {};
  (function () { var i; for (i = 0; i < CTXW.length; i++) CTXSET[CTXW[i]] = 1; for (i = 0; i < STOPW.length; i++) STOPSET[STOPW[i]] = 1; })();

  function qShape(q) {
    var s = String(q == null ? '' : q).replace(/<[^>]*>/g, ' ').toLowerCase();
    s = s.replace(/[−-]?\d+(?:\.\d+)?(?:\s*\/\s*\d+)?/g, ' # ');
    var w = s.replace(/[^a-z#]+/g, ' ').split(' '), keep = [], i, t;
    for (i = 0; i < w.length; i++) {
      t = w[i];
      if (!t) continue;
      if (t === '#') { keep.push('#'); continue; }
      if (STOPSET[t] || CTXSET[t]) continue;
      if (t.length < 2) continue;
      keep.push(t);
    }
    return keep.join(' ');
  }
  /* a task is the authored generator that produced the question, so one big
     generator cannot fill a quiz; an explicit `idea` label wins, because a
     single generator may deliberately carry several different tasks */
  function ideaOf(q, gi) { return (q && q.idea) ? ('i:' + q.idea) : qShape(q && q.q); }

  function ideaFns(L, level) {
    var out = [], g = L && L.gen, i, x;
    if (!g) return out;
    if (typeof g[level] === 'function') out.push(g[level]);
    x = g[level + 'X'];
    if (x && x.length) for (i = 0; i < x.length; i++) if (typeof x[i] === 'function') out.push(x[i]);
    return out;
  }

  /* a question is new when the wording OR the drawing is new — two table
     questions with the same sentence but different tables are different */
  function qKey(q) { return String(q.q) + '|' + (q.fig || ''); }

  function drawOne(fns, i) {
    var q = null;
    try { q = fns[i % fns.length](); } catch (e) { q = null; }
    if (!q || !q.q || q.ok == null) return null;
    q._idea = ideaOf(q, i % fns.length);
    return q;
  }

  function buildQs(L, level, n, strict) {
    var fns = ideaFns(L, level);
    if (!fns.length) return [];
    var want = Math.min(Math.max(n * 4, 20), 90);
    var perFn = Math.max(10, Math.ceil(want / fns.length));
    var groups = {}, order = [], seenTxt = {}, i, k;
    for (i = 0; i < fns.length; i++) {
      var got = 0, tries = 0;
      while (got < perFn && tries < perFn * 8) {
        tries++;
        var q = drawOne(fns, i);
        if (!q || seenTxt[qKey(q)]) continue;
        seenTxt[qKey(q)] = 1;
        got++;
        k = q._idea;
        q._shape = qShape(q.q) + (q.fig ? '|fig' : '');
        if (!groups[k]) { groups[k] = []; order.push(k); }
        groups[k].push(q);
      }
    }
    if (!order.length) return [];
    /* how many times one idea may appear in a set: never twice back to back,
       and never so often that the set looks like one or two ideas repeated.
       If a lesson does not have enough ideas for a full set at that cap, the
       set gets shorter instead of repeating (the floor is 15). */
    /* Mr. Akram's rule: one question per idea in a set. If a lesson does not
       have enough different ideas for a full set, the set is shorter — it is
       never padded by repeating an idea. */
    var out = pickSpread(order, groups, n, 1);
    return out;
  }

  /* pick n questions so the ideas are spread: always the idea used least so
     far, never the same idea twice in a row, random tie-break so two students
     do not get the same paper */
  function pickSpread(order, groups, n, maxPer) {
    var out = [], counts = {}, shp = {}, last = '', lastShape = '', guard = 0;
    while (out.length < n && guard < n * 60) {
      guard++;
      var best = -1, bestScore = -1e9, i, k, c, sc, cand, cs, bestShape = '';
      for (i = 0; i < order.length; i++) {
        k = order[i];
        if (k === last) continue;
        c = counts[k] || 0;
        if (c >= groups[k].length || c >= maxPer) continue;
        cand = groups[k][c];
        cs = qShape(cand.q);
        if ((shp[cs] || 0) >= maxPer) continue;
        if (cs === lastShape && order.length > 2) continue;
        sc = -(c * 100) - (shp[cs] || 0) * 30 + Math.random();
        if (sc > bestScore) { bestScore = sc; best = i; bestShape = cs; }
      }
      if (best < 0) break;
      var kk = order[best];
      var q2 = groups[kk][counts[kk] || 0];
      counts[kk] = (counts[kk] || 0) + 1;
      shp[bestShape] = (shp[bestShape] || 0) + 1;
      last = kk; lastShape = bestShape;
      out.push(finalizeQ(q2));
    }
    return out;
  }

  /* ==VARIETY-END== */
  /* one place that fixes how numbers are printed on screen:
     a real minus sign instead of a hyphen, and no raw floating-point
     tails such as 1.3333333333333333 or -23.333333333333332 */
  /* a "<" that is a maths sign, not the start of a tag: < 6, <3, (< or >).
     Without this the browser swallows everything up to the next ">" and the
     comparison disappears from the question. */
  function escLt(s) {
    return String(s).replace(/<(?!\/?[a-zA-Z])/g, '&lt;');
  }
  function tidyTxt(s) {
    var t = String(s);
    t = t.replace(/(^|[^0-9A-Za-z])-(\d)/g, '$1\u2212$2');
    t = t.replace(/(\d+\.\d{4,})/g, function (m) {
      return String(Math.round(parseFloat(m) * 1000) / 1000);
    });
    /* a coefficient of 1 is not written: 1x -> x, −1x -> −x */
    t = t.replace(/(^|[^0-9.\u2212\-])1([a-zA-Z])\b/g, '$1$2');
    t = t.replace(/\u22121([a-zA-Z])\b/g, '\u2212$1');
    return t;
  }

  /* the correct answer often carries words the wrong choices do not
     ("EGP 12 in the account" vs "-EGP 12"), which hands the answer to a student
     who just picks the longest line. Give bare-number choices the same
     trailing words so the choice is about the maths. */
  var NUMISH = /^[\u2212\-]?\s*(EGP|USD|\$)?\s*[\d.,]+(\s*\/\s*\d+)?\s*(%|\u00b0C|\u00b0|cm|mm|km|m|kg|g|ml|l|cups?|servings?|hours?|minutes?|seconds?|students?|people|pages?|points|items|tickets?|marbles?|beads?|eggs?|parts?|turns?)?$/i;
  function okTail(okTxt) {
    var m = String(okTxt).match(/^(\S+)\s+(.{8,})$/);
    if (!m) return '';
    return NUMISH.test(m[1]) ? m[2] : '';
  }
  function finalizeQ(q) {
    var okTxt = tidyTxt(q.ok);
    var tail = okTail(okTxt);
    var texts = [okTxt], diag = {}, seen = {};
    seen[okTxt] = 1;
    (q.wrong || []).forEach(function (w) {
      var raw = String(w.t), t = tidyTxt(raw);
      if (tail && NUMISH.test(t.trim())) t = t + ' ' + tail;
      if (seen[t]) t = raw;      /* tidying must never collapse two options into one */
      if (seen[t]) return;
      seen[t] = 1;
      texts.push(t);
      var reason = tidyTxt(w.d);
      /* every wrong-choice reason must state the student's own number */
      if (reason && !/[0-9]/.test(reason)) { reason = 'You picked ' + t + '. ' + reason; }
      diag[t] = reason;
    });
    var arr = shuffle(texts);
    var a = arr.indexOf(okTxt);
    var steps = (q.steps || []).map(tidyTxt);
    /* every worked solution must end by stating the answer */
    var flat = function (x) { return String(x).toLowerCase().replace(/\s+/g, ''); };
    if (!steps.length) {
      steps.push('Answer: ' + okTxt);
    } else if (steps.join(' ').toLowerCase().replace(/\s+/g, '').indexOf(flat(okTxt)) < 0) {
      steps.push('Answer: ' + okTxt);
    }
    return { q: escLt(tidyTxt(q.q)), choices: arr.map(escLt), a: a, diag: diag, steps: steps.map(escLt), ok: okTxt,
             fig: q.fig || '', inter: q.inter || null, help: q.help || '' };
  }

  /* ═══════════════ session ═══════════════ */
  var SES = null;
  var LASTBADGE = null; /* badge earned in the run that just finished */

  function startLesson(L, level) {
    /* buildQs already decides the set size: 20 when the lesson has enough
       different ideas, 15 when it does not. It never pads the set with a
       repeated idea, so there is nothing to top up here. */
    var qs = buildQs(L, level, 20, true);
    if (!qs.length) { toast('This lesson is still being prepared.'); return; }

    SES = {
      kind: 'lesson', lesson: L, level: level, qs: qs,
      i: 0, correct: 0, streak: 0, coins: 0, hints: 0, mistakes: 0,
      wrongs: [], t0: Date.now(), pausedMs: 0, pausedAt: null,
      locked: false, hintLv: 0, timer: null
    };
    quizHead(L.code + ' · ' + L.title, level === 'easy' ? '🌱 Easy' : '🔥 Medium', L);
    startTimer();
    renderQ();
    show('scr-quiz');
  }

  function startExam(ex) {
    var all = allLessons();
    var win = ex.len ? all.slice(ex.from, ex.from + ex.len) : all.slice(0);
    var qs = [];
    win.forEach(function (L) {
      var per = Math.min(ex.perLesson, ex.id === 'fin' ? 2 : 3);
      var strictQs = buildQs(L, 'easy', 1, true);
      qs = qs.concat(strictQs);
      var med = buildQs(L, 'medium', per - 1, true);
      qs = qs.concat(med);
    });
    if (!qs.length) { toast('The exam is still being prepared.'); return; }
    qs = shuffle(qs);
    if (ex.id === 'fin' && qs.length > 30) qs = qs.slice(0, 30);

    SES = {
      kind: 'exam', exam: ex, lesson: null, level: 'mix', qs: qs,
      i: 0, correct: 0, streak: 0, coins: 0, hints: 0, mistakes: 0,
      wrongs: [], t0: Date.now(), pausedMs: 0, pausedAt: null,
      locked: false, hintLv: 0, timer: null
    };
    quizHead(ex.ico + ' ' + ex.title, 'Exam · ' + qs.length + ' questions', null);
    startTimer();
    renderQ();
    show('scr-quiz');
  }

  function quizHead(title, sub, L) {
    $('qz-title').textContent = title;
    $('qz-sub').textContent = sub;
    var cc = $('calc-chip');
    if (L && L.calc) { cc.classList.remove('hidden'); } else { cc.classList.add('hidden'); }
    var lad = $('hint-ladder');
    if (SES && SES.kind === 'exam') lad.classList.add('hidden'); else lad.classList.remove('hidden');
    var ts = $('qz-timer'); ts.textContent = '0:00';
    var subEl = $('qz-count'); subEl.textContent = '1/' + (SES ? SES.qs.length : 20);
    var vb = $('qz-video');
    if (vb) {
      if (L && L.video) { vb.classList.remove('hidden'); vb.onclick = function () { openVideo(L); }; }
      else vb.classList.add('hidden');
    }
  }

  /* timer */
  function startTimer() {
    killTimer(SES);
    if (!SES) return;
    SES.timer = setInterval(function () {
      if (!SES || SES.pausedAt) return;
      $('qz-timer').textContent = fmtT(elapsed());
    }, 500);
  }
  function killTimer(s) {
    if (s && s.timer) { clearInterval(s.timer); s.timer = null; }
    return null;
  }
  function elapsed() {
    if (!SES) return 0;
    return Math.max(0, Math.round((Date.now() - SES.t0 - SES.pausedMs) / 1000));
  }
  function pauseTimer() { if (SES && !SES.pausedAt) SES.pausedAt = Date.now(); }
  function resumeTimer() {
    if (SES && SES.pausedAt) { SES.pausedMs += Date.now() - SES.pausedAt; SES.pausedAt = null; }
  }

  /* ═══════════════ lesson video (embedded, never leaves the platform) ═══════════════ */
  function openVideo(L) {
    if (!L || !L.video) return;
    var ov = $('vid-ov');
    if (!ov) { toast('The video player did not load.'); return; }
    $('vid-title').textContent = 'Lesson ' + L.code + ' · ' + L.title;
    $('vid-frame').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + L.video +
      '?rel=0&modestbranding=1&playsinline=1" title="Lesson ' + esc(L.code) + '" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    ov.classList.remove('hidden');
    if (SES && !SES.pausedAt) pauseTimer();
  }
  function closeVideo() {
    var ov = $('vid-ov');
    if (!ov) return;
    ov.classList.add('hidden');
    $('vid-frame').innerHTML = '';
    if (SES && SES.pausedAt) resumeTimer();
  }

  /* ═══════════════ render question ═══════════════ */
  function renderQ() {
    var q = SES.qs[SES.i];
    SES.locked = false; SES.hintLv = 0; SES.inter = null; SES.interTries = 0;

    $('qz-count').textContent = (SES.i + 1) + '/' + SES.qs.length;
    $('qz-pfill').style.width = (SES.i / SES.qs.length * 100) + '%';
    $('qz-num').textContent = 'Question ' + (SES.i + 1);
    $('qz-q').innerHTML = q.q;

    var fh = $('qz-fig');
    if (fh) fh.innerHTML = q.fig ? '<div class="qfig">' + q.fig + '</div>' : '';

    var box = $('qz-choices'); box.innerHTML = '';
    var ih = $('qz-inter'), chk = $('btn-check-inter'), ifb = $('inter-fb');
    if (ih) { ih.innerHTML = ''; ih.classList.add('hidden'); }
    if (chk) chk.classList.add('hidden');
    if (ifb) { ifb.textContent = ''; ifb.classList.add('hidden'); }

    if (q.inter && window.G7Inter) {
      var ctl = G7Inter.mount(q.inter, ih);
      if (ctl) {
        SES.inter = ctl;
        box.classList.add('hidden');
        ih.classList.remove('hidden');
        chk.classList.remove('hidden');
        chk.textContent = 'Check my answer';
      } else { box.classList.remove('hidden'); }
    } else { box.classList.remove('hidden'); }

    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    q.choices.forEach(function (txt, i) {
      var b = el('button', 'choice');
      b.innerHTML = '<span class="letter">' + letters[i] + '</span><span class="ctext">' + txt + '</span>';
      b.onclick = function () { answer(i, b); };
      box.appendChild(b);
    });

    var hb = $('hint-box'); hb.classList.add('hidden'); hb.innerHTML = '';
    var fb = $('fb-box'); fb.classList.add('hidden'); fb.innerHTML = '';
    $('btn-next').classList.add('hidden');

    var ladBtns = qsAll('.lad-btn');
    for (var i = 0; i < ladBtns.length; i++) { ladBtns[i].disabled = false; }
    updCoins();
  }

  /* ═══════════════ answer + diagnosis ═══════════════ */
  function answer(idx, btn) {
    if (!SES || SES.locked) return;
    SES.locked = true;
    SES.answered = (SES.answered || 0) + 1;
    var q = SES.qs[SES.i];
    var btns = qsAll('#qz-choices .choice');
    var okk = idx === q.a;
    var i;

    /* hints close after answering */
    var lads = qsAll('.lad-btn');
    for (i = 0; i < lads.length; i++) { lads[i].disabled = true; }

    for (i = 0; i < btns.length; i++) {
      btns[i].classList.remove('dim');
      if (i === q.a) btns[i].classList.add('correct');
      else if (i === idx) btns[i].classList.add('wrong');
      else btns[i].classList.add('dim');
    }

    if (okk) {
      SES.correct++; SES.streak++;
      SES.coins += 10 + (SES.streak >= 3 ? 5 : 0);
      sfx.ok(); if (SES.streak >= 3) sfx.coin();
    } else {
      SES.streak = 0; SES.mistakes++;
      SES.wrongs.push({
        q: q.q, picked: q.choices[idx], right: q.ok,
        diag: q.diag[q.choices[idx]], steps: q.steps
      });
      sfx.bad();
    }
    updCoins();
    showFeedback(okk, okk ? null : q.choices[idx], okk ? null : q.diag[q.choices[idx]], q);
  }

  /* interactive question: two honest tries, then it is marked */
  function checkInter() {
    if (!SES || SES.locked || !SES.inter) return;
    var q = SES.qs[SES.i];
    var r = SES.inter.check() || { ok: false, msg: '' };
    if (r.ok) {
      SES.locked = true;
      SES.answered = (SES.answered || 0) + 1;
      SES.correct++; SES.streak++; SES.coins += 12;
      sfx.ok(); updCoins();
      showFeedback(true, null, null, q);
      return;
    }
    SES.interTries = (SES.interTries || 0) + 1;
    if (SES.interTries < 2) {
      var ifb = $('inter-fb');
      if (ifb) { ifb.innerHTML = '👣 ' + (r.msg || 'Not yet — look again and adjust your answer.'); ifb.classList.remove('hidden'); }
      sfx.hint();
      return;
    }
    SES.locked = true;
    SES.answered = (SES.answered || 0) + 1;
    SES.streak = 0; SES.mistakes++;
    SES.wrongs.push({ q: q.q, picked: 'your drawing', right: q.ok, diag: r.msg || '', steps: q.steps });
    sfx.bad(); updCoins();
    showFeedback(false, 'your drawing', r.msg || '', q);
  }

  function showFeedback(okk, picked, diag, q) {
    var fb = $('fb-box');
    var i;
    var html = '<div class="fb-head">' + (okk
      ? '✅ Correct' + (SES.streak >= 3 ? ' — streak of ' + SES.streak + '! 🔥' : '!')
      : '❌ Not this one — here is exactly where you slipped:') + '</div>';

    if (!okk) {
      if (diag) html += '<div class="diag"><b>🎯 Exactly Where You Slipped:</b> ' + diag + '</div>';
      html += '<div class="diag" style="border-left:3px solid var(--good); padding-left:.8rem; margin-top:.6rem"><b>✅ The right answer:</b> ' + q.ok + '</div>';
    }
    if (q.steps && q.steps.length) {
      html += '<div class="stepsbox"><div class="st-t">The right way, step by step:</div><ol>';
      for (i = 0; i < q.steps.length; i++) html += '<li>' + q.steps[i] + '</li>';
      html += '</ol></div>';
    }
    fb.innerHTML = html;
    fb.className = 'fb ' + (okk ? 'okk' : 'badd');
    fb.classList.remove('hidden');

    $('btn-next').innerHTML = (SES.i + 1 >= SES.qs.length) ? '🏁 See your result' : 'Next Question &#8594;';
    $('btn-next').classList.remove('hidden');
    $('btn-next').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function updCoins() { if (SES) $('qz-coins').textContent = '🪙 ' + SES.coins; }

  /* ═══════════════ hint ladder 🧭👣🗺️ ═══════════════ */
  function hint(lv) {
    if (!SES || SES.locked || SES.kind === 'exam') return;
    var ladder = qsAll('.lad-btn');
    if (ladder[lv] && ladder[lv].disabled) return;
    if (ladder[lv]) ladder[lv].disabled = true;
    SES.hints++;
    sfx.hint();

    var L = SES.lesson, txt = '';
    if (lv === 0) txt = (L && L.hintA) || '🧭 Read the question slowly and identify exactly what is asked first.';
    if (lv === 1) txt = (L && L.hintB) || '👣 Carry out the steps in order — one at a time.';
    if (lv === 2) {
      txt = (L && L.hintC) ||
        ('🗺️ The answer looks like this: <b>' + mask(SES.qs[SES.i].ok) + '</b> — find it among the choices.');
    }
    var hb = $('hint-box');
    hb.innerHTML += '<div class="h-row"><span class="h-lvl">Hint ' + (lv + 1) + '</span>' + txt + '</div>';
    hb.classList.remove('hidden');
  }

  /* ═══════════════ next question + game break ═══════════════ */
  function nextQ() {
    if (!SES) return;
    SES.i++;
    if (SES.i >= SES.qs.length) { finish(); return; }

    /* game break: after every 5 questions in lessons only — games are embedded, not a separate zone */
    if (SES.kind === 'lesson' && SES.i % 5 === 0 && window.Breaks) {
      pauseTimer();
      window.Breaks.go(SES.lesson, function (earned) {
        if (earned > 0) { SES.coins += earned; updCoins(); }
        resumeTimer();
        renderQ();
      });
      return;
    }
    renderQ();
  }

  /* ═══════════════ session end ═══════════════ */
  function finish(partial) {
    if (SES._done) return;   /* a double-click on End Early must not pay out twice */
    SES._done = true;
    killTimer(SES);
    var secs = elapsed();
    var total = partial ? Math.max(1, SES.answered || 0) : SES.qs.length;
    var pct = Math.round(SES.correct / total * 100);
    SES.partial = !!partial;
    var stars = pct >= 90 ? 3 : (pct >= 70 ? 2 : (pct >= 50 ? 1 : 0));

    if (SES.kind === 'lesson') {
      var rec = lessonRec(SES.lesson.id)[SES.level];
      rec.best = Math.max(rec.best || 0, pct);
      rec.stars = Math.max(rec.stars || 0, stars);
      rec.plays = (rec.plays || 0) + 1;

      /* 🎁 badge gift — earned on a real pass (70%+) over at least half a quiz */
      LASTBADGE = null;
      if (pct >= 70 && (!partial || total >= 10)) {
        var bd = ST.badges[SES.lesson.id];
        if (!bd) {
          LASTBADGE = badgeOf(SES.lesson);
          ST.badges[SES.lesson.id] = { d: fmtDate(), pct: pct, level: SES.level };
          ST.coins += 50; /* gift bonus coins */
        } else {
          bd.pct = Math.max(bd.pct || 0, pct);
          bd.level = SES.level;
        }
      }

      emit('sendResult', {
        student: ST.name, coach: 'Mr. Akram', mode: (partial ? 'Lesson (ended early)' : 'Lesson'),
        item: SES.lesson.code + ' · ' + (SES.level === 'easy' ? 'Easy' : 'Medium'),
        score: SES.correct, total: total, percent: pct,
        hints: SES.hints, seconds: secs, mistakes: SES.mistakes
      });
    } else {
      var er = ST.exams[SES.exam.id] = ST.exams[SES.exam.id] || {};
      er.best = Math.max(er.best || 0, pct);
      er.plays = (er.plays || 0) + 1;
      emit('sendResult', {
        student: ST.name, coach: 'Mr. Akram', mode: SES.exam.title + (partial ? ' (ended early)' : ''),
        item: SES.exam.sub, score: SES.correct, total: total, percent: pct,
        hints: SES.hints, seconds: secs, mistakes: SES.mistakes
      });
    }

    ST.coins += SES.coins;
    save();
    if (pct >= 70) sfx.win(); else sfx.ok();
    renderResult(pct, stars, secs, total);
    if (partial) {
      var rm = $('res-msg');
      if (rm) rm.innerHTML = '<div class="ended-note">You ended early after <b>' + total + '</b> of ' + SES.qs.length +
        ' questions. Everything you answered is kept, and the result goes to Mr. Akram.</div>' + rm.innerHTML;
    }
    show('scr-result');
  }

  /* End Early keeps the run: partial score, the real mistakes, and a row to the sheet */
  function endEarly() {
    if (!SES) { goHome(); return; }
    if (!(SES.answered > 0)) { goHome(); return; }
    finish(true);
  }

  function renderResult(pct, stars, secs, total) {
    var ring = $('res-ring');
    ring.style.setProperty('--p', pct);
    $('res-pct').textContent = pct + '%';

    var sh = '';
    for (var i = 0; i < 3; i++) {
      sh += '<span class="st" style="animation-delay:' + (i * 0.18) + 's">' + (i < stars ? '⭐' : '☆') + '</span>';
    }
    $('res-stars').innerHTML = sh;

    /* 🎁 gift card — a new badge was unlocked this run */
    var gift = $('res-gift');
    if (LASTBADGE) {
      gift.innerHTML =
        '<div class="g-ico">' + LASTBADGE.ico + '</div>' +
        '<div class="g-mid">' +
          '<div class="g-l1">New gift unlocked!</div>' +
          '<div class="g-l2">' + esc(LASTBADGE.name) + ' — Lesson ' + esc(SES.lesson.code) + ' badge</div>' +
          '<div class="g-l3">🪙 +50 gift coins · see it in My Statistics</div>' +
        '</div>';
      gift.classList.remove('hidden');
    } else {
      gift.classList.add('hidden');
    }

    var passed = pct >= 70;
    var msg = pct === 100 ? 'Flawless — a perfect run! 🌟'
      : pct >= 90 ? 'Outstanding performance! 🔥'
      : pct >= 70 ? 'Excellent — you passed!'
      : pct >= 50 ? 'Good effort — you are almost there 💪'
      : 'Keep training — you will master it 💪';
    if (SES.kind === 'exam') msg += (passed ? ' — Exam result: <b style="color:var(--good)">PASS</b>' : ' — Exam result: <b style="color:var(--bad)">try again</b>');
    $('res-msg').innerHTML = msg;

    $('res-nums').innerHTML =
      '<div class="rn"><b>' + SES.correct + '/' + total + '</b>Correct</div>' +
      '<div class="rn"><b>🪙 +' + SES.coins + '</b>Coins earned</div>' +
      '<div class="rn"><b>' + fmtT(secs) + '</b>Time</div>' +
      '<div class="rn"><b>🧭 ' + SES.hints + '</b>Hints used</div>' +
      '<div class="rn"><b>💡 ' + SES.mistakes + '</b>Mistakes</div>';

    /* mistakes review */
    var rev = $('res-review'); rev.innerHTML = '';
    if (!SES.wrongs.length) {
      $('rev-title').classList.add('hidden');
    } else {
      $('rev-title').classList.remove('hidden');
      $('rev-title').textContent = 'Exactly Where You Slipped (' + SES.wrongs.length + ')';
      SES.wrongs.forEach(function (w) {
        var it = el('div', 'rev-item');
        var h = '<div class="rq">' + w.q + '</div>' +
          '<div class="rp">❌ You picked: ' + w.picked + (w.diag ? ' — <i>' + w.diag + '</i>' : '') + '</div>' +
          '<div class="ra">✅ The right answer: ' + w.right + '</div>';
        if (w.steps && w.steps.length) {
          h += '<div class="stepsbox"><div class="st-t">The right way:</div><ol>';
          for (var k = 0; k < w.steps.length; k++) h += '<li>' + w.steps[k] + '</li>';
          h += '</ol></div>';
        }
        it.innerHTML = h;
        rev.appendChild(it);
      });
    }

    /* buttons */
    var retry = $('btn-retry'), nextl = $('btn-next-l'), sheet = $('btn-sheet'), certl = $('btn-cert-l');
    retry.onclick = function () {
      if (SES.kind === 'lesson') startLesson(SES.lesson, SES.level);
      else startExam(SES.exam);
    };
    if (SES.kind === 'lesson') {
      var all = allLessons(), idx = -1;
      for (var j = 0; j < all.length; j++) if (all[j].id === SES.lesson.id) { idx = j; break; }
      var nxt = idx >= 0 ? all[idx + 1] : null;
      nextl.classList.remove('hidden');
      nextl.onclick = function () {
        if (!nxt) { toast('All available lessons complete! The next part is coming.'); goHome(); return; }
        openTopic(topicOf(nxt));
      };
      sheet.classList.remove('hidden');
      sheet.onclick = function () {
        if (G7.printWorksheet) G7.printWorksheet(SES.lesson.id, SES.level);
        else toast('Print module did not load.');
      };
      /* 🎓 per-lesson certificate — reveals on screen, printable, signed by Mr. Akram */
      if (passed) {
        var cinfo = { pct: pct, score: SES.correct, total: total, level: SES.level };
        certl.classList.remove('hidden');
        certl.onclick = function () {
          if (G7.showLessonCert) G7.showLessonCert(SES.lesson.id, cinfo);
          else if (G7.printLessonCert) G7.printLessonCert(SES.lesson.id, cinfo);
          else toast('Print module did not load.');
        };
        /* the celebration moment — the certificate rises on its own */
        setTimeout(function () {
          if ($('scr-result').classList.contains('active') && G7.showLessonCert) {
            G7.showLessonCert(SES.lesson.id, cinfo);
          }
        }, 1600);
      } else {
        certl.classList.add('hidden');
        certl.onclick = null;
      }
    } else {
      nextl.classList.add('hidden');
      sheet.classList.add('hidden');
      certl.classList.add('hidden');
      certl.onclick = null;
    }
  }

  function topicOf(lesson) {
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i].lessons.indexOf(lesson) >= 0) return TOPICS[i];
    }
    return TOPICS[0];
  }

  /* ═══════════════ print center ═══════════════ */
  function openPrint() {
    var box = $('print-lessons'); box.innerHTML = '';
    allLessons().forEach(function (L) {
      var row = el('div', 'pl-row');
      row.innerHTML =
        '<div class="pl-title">' + esc(L.code) + ' · ' + esc(L.title) +
        '<small>' + esc(L.sub) + '</small></div>' +
        '<button class="btn ghost print">📖 Study Guide</button>' +
        '<button class="btn ghost print">📝 Easy Sheet</button>' +
        '<button class="btn ghost print">📝 Medium Sheet</button>';
      var btns = row.querySelectorAll('button');
      btns[0].onclick = function () {
        if (G7.printStudyGuide) G7.printStudyGuide(L.id); else toast('Print module did not load.');
      };
      btns[1].onclick = function () {
        if (G7.printWorksheet) G7.printWorksheet(L.id, 'easy'); else toast('Print module did not load.');
      };
      btns[2].onclick = function () {
        if (G7.printWorksheet) G7.printWorksheet(L.id, 'medium'); else toast('Print module did not load.');
      };
      box.appendChild(row);
    });

    /* certificate */
    var all = allLessons(), done = 0;
    all.forEach(function (L) { if (bestStars(L.id) > 0) done++; });
    var hint = $('cert-hint');
    if (done >= all.length && all.length >= 13) {
      hint.textContent = 'Every lesson is complete — your certificate is ready!';
      $('btn-cert').disabled = false;
    } else {
      hint.textContent = 'The certificate unlocks when all lessons are complete — ' + (all.length - done) + ' to go.';
      $('btn-cert').disabled = true;
    }
    show('scr-print');
  }

  /* ═══════════════ stats screen ═══════════════ */
  function openStats() {
    var box = $('stats-body'); box.innerHTML = '';
    var all = allLessons(), comp = lessonsCompleted();

    var g = el('div', 'stat-grid');
    g.innerHTML =
      '<div class="stat-card"><div class="sv">' + ST.coins + '</div><div class="sl">🪙 Coins earned</div></div>' +
      '<div class="stat-card"><div class="sv">' + comp + '/' + all.length + '</div><div class="sl">📚 Lessons completed</div></div>' +
      '<div class="stat-card"><div class="sv">' + badgeCount() + '/' + all.length + '</div><div class="sl">🎁 Badges earned</div></div>';
    box.appendChild(g);

    /* 🎁 badge gallery — one gift for every lesson in the course */
    var bh = el('div', 'bdg-head');
    bh.innerHTML = '<div class="eyebrow">My Badge Collection</div>' +
      '<h2 style="margin-bottom:.6rem">Gifts from Mr. Akram 🎁</h2>' +
      '<p class="muted" style="font-size:.85rem;margin-bottom:1rem">Pass any lesson with 70% or more to unlock its badge — plus 50 gift coins.</p>';
    box.appendChild(bh);
    var grid = el('div', 'badge-grid');
    allLessons().forEach(function (L) {
      var got = ST.badges[L.id];
      var bd = badgeOf(L);
      var cell = el('div', 'bdg' + (got ? '' : ' off'));
      cell.innerHTML =
        '<div class="b-ico">' + bd.ico + '</div>' +
        '<div class="b-nm">' + esc(bd.name) + '</div>' +
        '<div class="b-cd">' + esc(L.code) + (got ? ' · ' + got.pct + '%' : ' · locked') + '</div>';
      grid.appendChild(cell);
    });
    box.appendChild(grid);

    TOPICS.forEach(function (t) {
      var done = 0;
      t.lessons.forEach(function (L) { if (bestStars(L.id) > 0) done++; });
      var w = el('div', 'topic-card');
      w.style.cursor = 'default';
      w.innerHTML =
        '<div class="tc-head"><div class="tc-num">' + t.icon + '</div>' +
        '<div class="tc-info"><div class="tc-title">Topic ' + t.num + '</div>' +
        '<div class="tc-sub">' + done + '/' + t.lessons.length + ' lessons</div></div></div>' +
        '<div class="tc-prog"><div class="pbar"><div style="width:' + Math.round(done / t.lessons.length * 100) + '%"></div></div></div>';
      box.appendChild(w);
    });

    all.forEach(function (L) {
      var r = el('div', 'st-lesson');
      var s = bestStars(L.id);
      var ss = '';
      for (var i = 0; i < 3; i++) ss += i < s ? '⭐' : '·';
      r.innerHTML = '<span class="slc">' + esc(L.code) + '</span><span class="sln">' + esc(L.title) + '</span><span class="sls">' + ss + '</span>';
      box.appendChild(r);
    });
    show('scr-stats');
  }

  /* ═══════════════ boot ═══════════════ */
  function boot() {
    load();

    $('btn-sound').onclick = function () {
      ST.sound = !ST.sound; save();
      $('btn-sound').textContent = ST.sound ? 'Sound · On' : 'Sound · Off';
      if (ST.sound) sfx.ok();
    };
    $('btn-stats').onclick = openStats;
    $('btn-print').onclick = openPrint;
    $('btn-logout').onclick = function () {
      confirmBox('Change the student name? Progress stays saved on this device.', function () {
        ST.name = ''; save(); initLogin();
      });
    };
    $('btn-back-home').onclick = goHome;
    $('btn-stats-back').onclick = goHome;
    $('btn-print-back').onclick = goHome;
    $('btn-home2').onclick = goHome;

    $('btn-quit').onclick = function () {
      if (!SES) { goHome(); return; }
      if (!(SES.answered > 0)) { goHome(); return; }
      confirmBox('End the session here? Your <b>' + SES.answered + '</b> answered question(s) are kept, and the result is sent to Mr. Akram.', endEarly);
    };
    if ($('vid-close')) $('vid-close').onclick = closeVideo;
    if ($('btn-check-inter')) $('btn-check-inter').onclick = checkInter;
    $('btn-next').onclick = nextQ;

    qsAll('.lad-btn').forEach(function (b) {
      b.onclick = function () { hint(parseInt(b.getAttribute('data-l'), 10)); };
    });

    $('modal-yes').onclick = function () {
      $('modal').classList.add('hidden');
      if (modalYes) { var f = modalYes; modalYes = null; f(); }
    };
    $('modal-no').onclick = function () { $('modal').classList.remove('hidden'); modalYes = null; };

    $('btn-cert').onclick = function () {
      if (G7.printCertificate) G7.printCertificate(); else toast('Print module did not load.');
    };

    initLogin();

    /* The correct answer is never exposed to the page.
       (The old ?coach=1 switch that returned it has been removed.)
       Mr. Akram can see every answer in the printed answer key. */
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }

  /* ═══════════════ public interface ═══════════════ */
  return {
    booted: true,
    on: on, emit: emit,
    registerTopic: registerTopic,
    ideaFns: ideaFns,
    buildQs: buildQs,
    qShape: qShape,
    topicCount: topicCount,
    allLessons: allLessons,
    lessonById: lessonById,
    lessonsCompleted: lessonsCompleted,
    bestStars: bestStars,
    badgeOf: badgeOf,
    state: ST,
    save: save,
    show: show,
    toast: toast,
    confirmBox: confirmBox,
    sfx: sfx,
    esc: esc
  };
})();
