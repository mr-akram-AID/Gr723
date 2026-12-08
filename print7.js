/* ============================================================
   AID Mathematics Academy · Grade 7 — print7.js
   الطباعة العالمية:
   · دليل مراجعة ملون (صفحتين) زي كتاب الشغل بالظبط
   · ورقة تدريب 20 سؤال بمكان للحل + ورقة فقاعات + مفتاح إجابات
   · شهادة إنجاز
   ملف مستقل: لو حذفته المنصة تشتغل من غير طباعة.
   ============================================================ */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function shuffle(arr) {
    var a = arr.slice(), i, j, t;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function today() {
    var d = new Date();
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  function doPrint(html) {
    var area = $('print-area');
    area.innerHTML = html;
    setTimeout(function () { try { window.print(); } catch (e) {} }, 200);
  }

  function head(meta) {
    return '<div class="ws-head">' +
      '<div class="ws-brand">AID MATHEMATICS ACADEMY<small>Grade 7 · Savvas enVision · Mr. Akram</small></div>' +
      '<div class="ws-meta">' + (meta || 'Name: ____________<br>Class: ________ Date: ________') + '</div>' +
    '</div>';
  }

  /* توليد 20 سؤال زي المحرك بالظبط (نسخة محلية مستقلة) */
  function genSheet(lesson, level) {
    var out = [], seen = {}, guard = 0;
    /* نفس الأفكار اللي في المحرك: gen[level] + gen[level+'X'] بالتبادل */
    var fns = (window.G7 && G7.ideaFns) ? G7.ideaFns(lesson, level) : [lesson.gen[level]];
    if (!fns.length) fns = [lesson.gen[level]];
    while (out.length < 20 && guard < 600) {
      guard++;
      var q = null;
      try { q = fns[(out.length + guard) % fns.length](); } catch (e) { q = null; }
      if (!q || !q.q || !q.ok) continue;
      if (seen[q.q]) continue;
      seen[q.q] = 1;
      var okTxt = String(q.ok);
      var texts = [okTxt];
      (q.wrong || []).forEach(function (w) { texts.push(w.t); });
      var arr = shuffle(texts);
      out.push({
        q: q.q, choices: arr, a: arr.indexOf(okTxt),
        steps: q.steps || [], ok: okTxt
      });
    }
    return out;
  }

  /* ═══════════════ 1) دليل المراجعة (صفحتين) ═══════════════ */
  function printStudyGuide(lessonId) {
    var L = G7.lessonById(lessonId);
    if (!L || !L.guide) { G7.toast('This lesson has no study guide yet.'); return; }
    var g = L.guide;

    var rules = '';
    (g.rules || []).forEach(function (r) {
      rules += '<div class="sg-rule"><h4>' + r.h + '</h4><p>' + r.b + '</p></div>';
    });

    var steps = '';
    (g.steps || []).forEach(function (s, i) {
      steps += '<div class="sg-step"><span class="n">' + (i + 1) + '</span><p>' + s + '</p></div>';
    });

    var exs = '';
    (g.ex || []).forEach(function (x) {
      var li = '';
      (x.s || []).forEach(function (st) { li += '<li>' + st + '</li>'; });
      exs += '<div class="sg-ex"><h4>EXAMPLE · ' + x.t + '</h4><ol>' + li + '</ol></div>';
    });

    var tries = '';
    (g.try || []).forEach(function (t, i) { tries += '<div class="tryi">(' + String.fromCharCode(97 + i) + ') ' + t + '</div>'; });
    var ans = (g.tryAns || []).join(' · ');

    var html =
      '<div class="pg-sheet">' +
        head('Name: ____________<br>Class: ________ Date: ________') +
        '<div class="ws-title">STUDY GUIDE · Lesson ' + L.code + '</div>' +
        '<div class="ws-sub">' + L.title + ' — ' + L.sub + '</div>' +
        '<div class="sg-key"><b>KEY IDEA</b> — ' + g.key + '</div>' +
        (g.fig ? '<div class="sg-fig">' + g.fig + '</div>' : '') +
        (rules ? '<div class="sg-rules">' + rules + '</div>' : '') +
        (steps ? '<div class="sg-steps">' + steps + '</div>' : '') +
      '</div>' +
      '<div class="pg-sheet">' +
        head('') +
        '<div class="ws-title">Worked Examples · ' + L.code + '</div>' +
        exs +
        '<div class="sg-try"><h4>TRY IT YOURSELF</h4>' + tries +
        (ans ? '<div class="sg-ans">Check yourself: ' + ans + '</div>' : '') +
        '</div>' +
      '</div>';
    doPrint(html);
  }

  /* ═══════════════ 2) ورقة التدريب + فقاعات + مفتاح ═══════════════ */
  function printWorksheet(lessonId, level) {
    var L = G7.lessonById(lessonId);
    if (!L) return;
    var qs = genSheet(L, level);
    if (!qs.length) { G7.toast('No questions available for this lesson yet.'); return; }

    var letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    /* صفحات الأسئلة — 10 أسئلة في الصفحة */
    var qPages = '';
    for (var p = 0; p < Math.ceil(qs.length / 10); p++) {
      var grid = '';
      for (var i = p * 10; i < Math.min((p + 1) * 10, qs.length); i++) {
        var q = qs[i];
        grid += '<div class="ws-q">' +
          '<div class="wq"><span class="qn">' + (i + 1) + '</span>' + q.q + '</div>' +
          '<div class="ws-ws"></div>' +
          '<div class="ws-ans"><span>Answer:</span><i>' + letters[q.a] + '</i></div>' +
        '</div>';
      }
      qPages += '<div class="pg-sheet">' +
        head(p === 0 ? 'Name: ____________<br>Class: ________ Date: ________' : '') +
        (p === 0
          ? '<div class="ws-title">PRACTICE WORKSHEET · ' + L.code + ' ' + L.title + '</div>' +
            '<div class="ws-sub">' + L.sub + ' — Level: ' + (level === 'easy' ? 'Basic' : 'Practice') + ' · 20 Questions</div>'
          : '') +
        '<div class="ws-qgrid">' + grid + '</div>' +
      '</div>';
    }

    /* ورقة الفقاعات */
    var bub = '';
    for (var b = 0; b < qs.length; b++) {
      var row = '<span class="bub-n">' + (b + 1) + '</span>';
      for (var c = 0; c < qs[b].choices.length; c++) {
        row += '<span class="bub">' + letters[c] + '</span>';
      }
      bub += '<div class="bub-row">' + row + '</div>';
    }
    var bubSheet = '<div class="pg-sheet">' +
      head('Name: ____________<br>') +
      '<div class="bub-head">BUBBLE SHEET — ' + L.code + ' ( shade the letter of your answer )</div>' +
      '<div class="bub-grid">' + bub + '</div>' +
    '</div>';

    /* مفتاح الإجابات */
    var key = '';
    qs.forEach(function (q, i) {
      key += '<div class="key-cell"><b>' + (i + 1) + '.</b> ' + letters[q.a] + ' — ' + q.ok + '</div>';
    });
    var keySheet = '<div class="pg-sheet">' +
      head('') +
      '<div class="bub-head">ANSWER KEY — ' + L.code + ' ' + L.title + '</div>' +
      '<div class="key-grid">' + key + '</div>' +
    '</div>';

    doPrint(qPages + bubSheet + keySheet);
  }

  /* ═══════════════ 3) الشهادات ═══════════════ */

  function escTxt(s) {
    s = String(s == null ? '' : s);
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function starsOf(pct) { return pct >= 90 ? 3 : (pct >= 70 ? 2 : 1); }
  function starsStr(n) { var s = ''; for (var i = 0; i < n; i++) s += '⭐'; return s; }

  /* 🎓 شهادة تقدير بعد كل درس — تظهر على الشاشة فورًا + نسخة طباعة */
  function showLessonCert(lessonId, info) {
    var L = G7.lessonById(lessonId);
    if (!L) { G7.toast('Lesson not found.'); return; }
    var st = G7.state;
    info = info || {};
    var pct = info.pct != null ? info.pct : 100;
    var level = info.level === 'medium' ? 'Medium' : 'Easy';
    var bd = G7.badgeOf ? G7.badgeOf(L) : { ico: '🏅', name: L.code + ' Champion' };

    /* golden confetti */
    var conf = '';
    var CI = ['✨', '⭐', '🎉', '🏅', '✨', '💫', '🏆'];
    for (var c = 0; c < 18; c++) {
      conf += '<i style="left:' + (2 + (c * 5.4)).toFixed(1) + '%;animation-delay:' + (c * 0.22).toFixed(2) +
        's;animation-duration:' + (2.4 + (c % 5) * 0.45).toFixed(2) + 's">' + CI[c % CI.length] + '</i>';
    }

    var html = '<div class="cs-card">' +
      '<div class="cs-conf">' + conf + '</div>' +
      '<div class="cs-inner">' +
        '<div class="cs-eyebrow">Aid Mathematics Academy · Grade 7</div>' +
        '<h2 class="cs-title">Certificate of Appreciation</h2>' +
        '<div class="cs-seal">akram</div>' +
        '<div class="cs-line">This certificate is proudly presented to</div>' +
        '<div class="cs-name">' + escTxt(st.name) + '</div>' +
        '<div class="cs-line">for outstanding effort and success in</div>' +
        '<div class="cs-lesson">Lesson ' + escTxt(L.code) + ' · ' + escTxt(L.title) + '</div>' +
        '<div class="cs-sub">' + escTxt(L.sub) + '</div>' +
        '<div class="cs-score"><b>' + pct + '%</b> &nbsp;·&nbsp; ' + (info.score || 0) + '/' + (info.total || 20) +
          ' questions &nbsp;·&nbsp; ' + level + ' level</div>' +
        '<div class="cs-stars">' + starsStr(starsOf(pct)) + '</div>' +
        '<div class="cs-award">' + bd.ico + ' ' + escTxt(bd.name) + ' — badge earned, keep collecting them all!</div>' +
        '<div class="cs-foot">' +
          '<div class="cs-sig"><span class="cs-mono">akram</span>' +
            '<span class="sig"><b>Mr. Akram</b><i>Founder &amp; Mathematics Coach</i></span></div>' +
          '<div class="cs-sig"><span class="sig"><b>' + today() + '</b><i>Date</i></span></div>' +
        '</div>' +
      '</div>' +
    '</div>';

    var ov = $('cert-ov');
    $('cert-ov-body').innerHTML = html;
    ov.classList.remove('hidden');
    $('cert-ov-close').onclick = function () { ov.classList.add('hidden'); };
    $('cert-ov-print').onclick = function () { printLessonCert(lessonId, info); };
    if (G7.sfx) { try { G7.sfx.win(); } catch (e) {} }
  }

  /* نسخة الطباعة — A4 موقعة من مستر اكرم */
  function printLessonCert(lessonId, info) {
    var L = G7.lessonById(lessonId);
    if (!L) { G7.toast('Lesson not found.'); return; }
    var st = G7.state;
    info = info || {};
    var pct = info.pct != null ? info.pct : 100;
    var level = info.level === 'medium' ? 'Medium' : 'Easy';
    var bd = G7.badgeOf ? G7.badgeOf(L) : { name: 'Lesson ' + L.code + ' Champion' };

    var html = '<div class="pg-sheet"><div class="cert lc">' +
      '<div class="c-seal">A<span>ID</span></div>' +
      '<div class="c-brand">AID MATHEMATICS ACADEMY</div>' +
      '<div class="c-eyebrow">GRADE 7 · MR. AKRAM\'S CLASS</div>' +
      '<div class="c-t">CERTIFICATE OF APPRECIATION</div>' +
      '<div class="c-line">This certificate is proudly presented to</div>' +
      '<div class="c-name">' + escTxt(st.name) + '</div>' +
      '<div class="c-line">for outstanding effort and success in</div>' +
      '<div class="c-lesson">Lesson ' + escTxt(L.code) + ' · ' + escTxt(L.title) + '</div>' +
      '<div class="c-sub">' + escTxt(L.sub) + '</div>' +
      '<div class="c-line">Passed with a score of <b>' + pct + '%</b> (' + (info.score || 0) + '/' + (info.total || 20) +
        ' questions · ' + level + ' level)</div>' +
      '<div class="c-stars">' + starsStr(starsOf(pct)) + '</div>' +
      '<div class="c-award">🏅 Badge earned: ' + escTxt(bd.name) + ' — keep collecting them all!</div>' +
      '<div class="c-foot">' +
        '<div class="c-sig"><div class="c-mono">akram</div><div class="sigline"><b>Mr. Akram</b><br>Founder &amp; Mathematics Coach</div></div>' +
        '<div class="c-sig"><div class="sigline"><b>' + today() + '</b><br>Date</div></div>' +
      '</div>' +
    '</div></div>';
    doPrint(html);
  }

  /* شهادة الكورس كله — بعد إكمال كل الدروس */
  function printCertificate() {
    var st = G7.state;
    var all = G7.allLessons(), done = 0, stars = 0;
    all.forEach(function (L) {
      if (G7.bestStars(L.id) > 0) done++;
      stars += G7.bestStars(L.id);
    });
    if (done < all.length || all.length < 13) {
      G7.toast('The certificate unlocks after completing every lesson — ' + (all.length - done) + ' to go.');
      return;
    }
    var st2 = '';
    for (var i = 0; i < Math.min(10, Math.round(stars / 3)); i++) st2 += '⭐';

    var html = '<div class="pg-sheet"><div class="cert">' +
      '<div class="c-brand">AID MATHEMATICS ACADEMY</div>' +
      '<div class="c-t">CERTIFICATE OF ACHIEVEMENT</div>' +
      '<div class="c-line">This certificate is proudly presented to</div>' +
      '<div class="c-name">' + st.name + '</div>' +
      '<div class="c-line">for outstanding dedication and mastery of<br><b>Grade 7 Mathematics · Topics 1–5</b><br>(Rational Numbers · Proportional Relationships · Percent Problems · Equivalent Expressions · Equations & Inequalities)</div>' +
      '<div class="c-stars">' + st2 + '</div>' +
      '<div class="c-line">Completed ' + done + ' lessons · Final Exam Passed · Badges earned: ' + (st.badges ? Object.keys(st.badges).length : 0) + ' · Coins earned: ' + st.coins + '</div>' +
      '<div class="c-foot">' +
        '<div class="c-sig"><div class="c-mono">akram</div><div class="sigline"><b>Mr. Akram</b><br>Founder & Mathematics Coach</div></div>' +
        '<div class="c-sig"><div class="sigline"><b>' + today() + '</b><br>Date</div></div>' +
      '</div>' +
    '</div></div>';
    doPrint(html);
  }

  /* التسجيل على المحرك */
  function hook() {
    if (!window.G7 || !G7.on) { setTimeout(hook, 120); return; }
    G7.printStudyGuide = printStudyGuide;
    G7.printWorksheet = printWorksheet;
    G7.printLessonCert = printLessonCert;
    G7.printCertificate = printCertificate;
    G7.showLessonCert = showLessonCert;
  }
  hook();
})();
