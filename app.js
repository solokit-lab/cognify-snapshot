/* Cognify Snapshot — app controller.
 * Screens: intro → quiz (15) → result → pre-checkout.
 * No network calls, no tracking, no external libraries.
 */
(function () {
  'use strict';

  var CONTENT = window.COGNIFY_CONTENT;
  var ENGINE = window.Cognify;

  /* ── Configure the paid listing here ─────────────────────────────────
     Replace with the live Gumroad product URL once the $4.99 listing is
     published. The pre-checkout screen is shown first, so this link is
     only reached after the buyer has seen the price and the disclaimer. */
  var CHECKOUT_URL = 'https://solokitlab.gumroad.com/l/cognify-full-report';

  var $ = function (id) { return document.getElementById(id); };
  var questions = CONTENT.questions;
  var state = { index: 0, answers: [] };
  var lastResult = null;

  /* ── Screen switching ─────────────────────────────────────────────── */
  var SCREENS = ['screen-intro', 'screen-quiz', 'screen-result', 'screen-checkout'];

  function show(id) {
    SCREENS.forEach(function (s) {
      var el = $(s);
      if (el) { el.hidden = (s !== id); }
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(function () { t.hidden = true; }, 2400);
  }

  /* ── Quiz ─────────────────────────────────────────────────────────── */
  function start() {
    state = { index: 0, answers: [] };
    show('screen-quiz');
    renderQuestion();
  }

  function renderQuestion() {
    var q = questions[state.index];
    var total = questions.length;
    $('progress-label').textContent = 'Question ' + (state.index + 1) + ' of ' + total;
    $('progress-pct').textContent = Math.round(((state.index + 1) / total) * 100) + '%';
    var bar = $('progress-bar');
    bar.style.width = (((state.index + 1) / total) * 100) + '%';
    var prog = document.querySelector('.progress');
    prog.setAttribute('aria-valuenow', String(state.index + 1));

    var title = $('q-title');
    title.textContent = q.prompt;

    var box = $('options');
    box.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    q.options.forEach(function (opt, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.setAttribute('data-dim', opt.dim);
      if (state.answers[state.index] === opt.dim) { btn.classList.add('is-selected'); }
      btn.innerHTML = '<span class="key" aria-hidden="true">' + letters[i] + '</span><span class="opt-text"></span>';
      btn.querySelector('.opt-text').textContent = opt.text;
      btn.addEventListener('click', function () { choose(opt.dim); });
      box.appendChild(btn);
    });

    $('back-btn').disabled = state.index === 0;
    $('back-btn').style.visibility = state.index === 0 ? 'hidden' : 'visible';

    try { title.focus({ preventScroll: true }); } catch (e) { /* older browsers */ }
  }

  function choose(dim) {
    state.answers[state.index] = dim;
    if (state.index === questions.length - 1) {
      finish();
      return;
    }
    state.index += 1;
    renderQuestion();
  }

  function back() {
    if (state.index > 0) {
      state.index -= 1;
      renderQuestion();
    }
  }

  function finish() {
    var result = ENGINE.score(state.answers);
    if (!result.ok) {
      toast('Please answer all ' + questions.length + ' questions.');
      return;
    }
    lastResult = result;
    renderResult(result);
    show('screen-result');
  }

  /* ── Result rendering ─────────────────────────────────────────────── */
  function pctText(n) { return Math.round(n) + '%'; }

  function leanWord(diff) {
    var d = Math.abs(diff);
    if (d === 0) { return 'balanced'; }
    if (d >= 40) { return 'strong'; }
    if (d >= 20) { return 'clear'; }
    return 'slight';
  }

  function renderResult(result) {
    var a = CONTENT.archetypes[result.archetype.key];
    var p = result.percents;

    $('arch-name').textContent = a.name;
    document.title = 'You are ' + a.name + ' — Cognify Snapshot';
    $('arch-tagline').textContent = '"' + a.tagline + '"';
    $('arch-summary').textContent = a.summary;
    $('radar-note').textContent = a.radarNote;

    $('radar').innerHTML = radarSVG(result);

    var legend = $('legend');
    legend.innerHTML = '';
    result.ranking.forEach(function (d) {
      var li = document.createElement('li');
      li.innerHTML = '<span></span><b></b>';
      li.querySelector('span').textContent = d.label;
      li.querySelector('b').textContent = pctText(d.percent);
      legend.appendChild(li);
    });

    // Processing axis: analytical (left) ↔ intuitive/creative (right)
    var proc = result.axes.processing;           // + analytical, − creative
    var work = result.axes.working;              // + structured, − adaptive
    placePin('axis-processing', proc);
    placePin('axis-working', work);

    $('axis-processing-caption').textContent =
      'Analytical ' + pctText(p.analytical) + ' · Intuitive ' + pctText(p.creative) +
      ' — ' + leanWord(proc) + ' ' + (proc >= 0 ? 'analytical' : 'intuitive') + ' lean';
    $('axis-working-caption').textContent =
      'Structured ' + pctText(p.structured) + ' · Adaptive ' + pctText(p.adaptive) +
      ' — ' + leanWord(work) + ' ' + (work >= 0 ? 'structured' : 'adaptive') + ' lean';

    $('dominant-dim').textContent = result.dominant.label + ' · ' + pctText(result.dominant.percent);
    $('secondary-dim').textContent = result.secondary.label + ' · ' + pctText(result.secondary.percent);

    fillList('works-list', a.works);
    fillList('watch-list', a.watch);
    $('try-this').textContent = a.tryThis;
    $('report-hook').textContent = a.reportHook;

    var inc = $('includes-list');
    inc.innerHTML = '';
    CONTENT.copy.includes.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      inc.appendChild(li);
    });

    var coInc = $('checkout-includes');
    coInc.innerHTML = '';
    CONTENT.copy.includes.slice(0, 4).forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      coInc.appendChild(li);
    });

    $('co-arch').textContent = a.name;
    $('co-sub').textContent = 'Built around your result: ' + a.name;
    $('checkout-continue').setAttribute('href', CHECKOUT_URL);
  }

  function placePin(prefix, value) {
    // value −100 (left) … +100 (right) on a 0–100% track
    var pos = 50 - value / 2;
    $(prefix + '-pin').style.left = pos + '%';
    var fill = $(prefix + '-fill');
    var left = Math.min(50, pos);
    fill.style.left = left + '%';
    fill.style.width = Math.abs(50 - pos) + '%';
  }

  function fillList(id, items) {
    var ul = $(id);
    ul.innerHTML = '';
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      ul.appendChild(li);
    });
  }

  /* ── Radar chart (4 axes, hand-drawn SVG) ─────────────────────────── */
  function radarSVG(result) {
    var W = 340, H = 316, cx = 170, cy = 154, R = 104;
    var order = ['analytical', 'creative', 'adaptive', 'structured'];
    var label = { analytical: 'Analytical', creative: 'Creative', adaptive: 'Adaptive', structured: 'Structured' };
    var angle = {
      analytical: -Math.PI / 2,
      creative: 0,
      adaptive: Math.PI / 2,
      structured: Math.PI
    };
    var pct = result.percents;

    function pt(dim, r) {
      return [cx + Math.cos(angle[dim]) * r, cy + Math.sin(angle[dim]) * r];
    }
    function poly(r) {
      return order.map(function (d) { var q = pt(d, r); return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
    }

    var grid = '';
    [0.25, 0.5, 0.75, 1].forEach(function (k, i) {
      grid += '<polygon points="' + poly(R * k) + '" fill="none" stroke="#e6e8ec" stroke-width="1"' +
        (i === 3 ? ' stroke="#dcdfe5"' : '') + '/>';
    });

    var axes = '';
    order.forEach(function (d) {
      var e = pt(d, R);
      axes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) +
        '" stroke="#eceef2" stroke-width="1"/>';
    });

    var pts = order.map(function (d) { return pt(d, (R * Math.max(pct[d], 2)) / 100); });
    var valuePoints = pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
    var dots = pts.map(function (q) {
      return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) +
        '" r="3.6" fill="#fff" stroke="#4f46e5" stroke-width="2"/>';
    }).join('');

    var labels = '';
    order.forEach(function (d) {
      var e = pt(d, R + 20);
      var anchor = d === 'analytical' ? 'middle' : d === 'adaptive' ? 'middle' : d === 'creative' ? 'start' : 'end';
      var dy = d === 'analytical' ? -8 : d === 'adaptive' ? 14 : 4;
      labels += '<text x="' + e[0].toFixed(1) + '" y="' + (e[1] + dy).toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#2b3038">' + label[d] + '</text>';
      labels += '<text x="' + e[0].toFixed(1) + '" y="' + (e[1] + dy + 14).toFixed(1) + '" text-anchor="' + anchor +
        '" font-family="Inter, sans-serif" font-size="10.5" fill="#8b93a1">' + Math.round(pct[d]) + '%</text>';
    });

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Style map: ' +
      order.map(function (d) { return label[d] + ' ' + Math.round(pct[d]) + ' percent'; }).join(', ') + '">' +
      grid + axes +
      '<polygon id="radar-shape" points="' + valuePoints + '" fill="rgba(79,70,229,0.16)" stroke="#4f46e5" stroke-width="2" stroke-linejoin="round"/>' +
      dots + labels +
      '</svg>';
  }

  /* ── Share ────────────────────────────────────────────────────────── */
  function shareResult() {
    if (!lastResult) { return; }
    var a = CONTENT.archetypes[lastResult.archetype.key];
    var p = lastResult.percents;
    var text = 'My Cognify Snapshot: ' + a.name + ' — ' + a.tagline + '\n' +
      'Analytical ' + Math.round(p.analytical) + '% · Creative ' + Math.round(p.creative) +
      '% · Structured ' + Math.round(p.structured) + '% · Adaptive ' + Math.round(p.adaptive) + '%\n' +
      'Free, 3-minute cognitive style snapshot (for self-reflection & entertainment).';
    var done = function () { toast('Copied to clipboard'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed — select the text manually'); }
    document.body.removeChild(ta);
  }

  /* ── Wiring ───────────────────────────────────────────────────────── */
  function bind() {
    $('start-btn').addEventListener('click', start);
    $('back-btn').addEventListener('click', back);
    $('unlock-btn').addEventListener('click', function () {
      $('checkout-continue').setAttribute('href', CHECKOUT_URL);
      show('screen-checkout');
    });
    $('checkout-back').addEventListener('click', function () { show('screen-result'); });
    $('restart-btn').addEventListener('click', function () {
      state = { index: 0, answers: [] };
      show('screen-intro');
      document.title = 'Cognify Snapshot — A 3-minute cognitive style test';
    });
    $('share-btn').addEventListener('click', shareResult);

    document.addEventListener('keydown', function (e) {
      if ($('screen-quiz').hidden) { return; }
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) {
        var opts = $('options').querySelectorAll('.option');
        if (opts[n - 1]) { opts[n - 1].click(); }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  // Exposed for QA / E2E only.
  window.CognifyApp = {
    getState: function () { return { index: state.index, answers: state.answers.slice() }; },
    configure: function (url) { CHECKOUT_URL = url; }
  };
})();
