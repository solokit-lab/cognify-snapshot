/* Cognify Snapshot — app controller.
 * Screens: intro → quiz (15) → result → pre-checkout.
 * Bilingual (English / 한국어) with an instant switch in the header.
 * No network calls, no tracking, no external libraries.
 */
(function () {
  'use strict';

  var CONTENT_ALL = window.COGNIFY_CONTENT;
  var ENGINE = window.Cognify;

  /* ── Configure the paid listing here ─────────────────────────────────
     Replace with the live Gumroad product URL once the $4.99 listing is
     published. The pre-checkout screen is shown first, so this link is
     only reached after the buyer has seen the price and the disclaimer. */
  var CHECKOUT_URL = 'https://solokitlab.gumroad.com/l/cognify-full-report?utm_source=cognify-snapshot&utm_medium=webapp&utm_campaign=cognify-full-report';

  var $ = function (id) { return document.getElementById(id); };
  var state = { index: 0, answers: [] };
  var lastResult = null;
  var lang = window.COGNIFY_LANG || 'en';

  /* ── Language content helpers ─────────────────────────────────────── */
  function C() { return CONTENT_ALL[lang] || CONTENT_ALL.en; }
  function T(key) {
    var bundle = C();
    if (bundle.ui && bundle.ui[key] !== undefined) { return bundle.ui[key]; }
    if (CONTENT_ALL.en.ui[key] !== undefined) { return CONTENT_ALL.en.ui[key]; }
    return '';
  }
  function fmt(template, vars) {
    return String(template).replace(/\{(\w+)\}/g, function (m, k) {
      return (vars[k] !== undefined && vars[k] !== null) ? String(vars[k]) : m;
    });
  }

  /* ── Screen switching ─────────────────────────────────────────────── */
  var SCREENS = ['screen-intro', 'screen-quiz', 'screen-result', 'screen-checkout'];

  function currentScreen() {
    for (var i = 0; i < SCREENS.length; i++) {
      var el = $(SCREENS[i]);
      if (el && !el.hidden) { return SCREENS[i]; }
    }
    return 'screen-intro';
  }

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

  /* ── Static interface strings ─────────────────────────────────────── */
  function applyStatic() {
    document.documentElement.lang = lang;

    var title = $('screen-result').hidden ? T('docTitle')
      : fmt(T('resultDocTitle'), { name: (lastResult ? C().archetypes[lastResult.archetype.key].name : '') });
    document.title = title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) { desc.setAttribute('content', T('metaDescription')); }
    var ogT = document.querySelector('meta[property="og:title"]');
    if (ogT) { ogT.setAttribute('content', T('ogTitle')); }
    var ogD = document.querySelector('meta[property="og:description"]');
    if (ogD) { ogD.setAttribute('content', T('ogDescription')); }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = T(key);
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hkey = htmlNodes[j].getAttribute('data-i18n-html');
      /* Our own strings only — never user or remote input. */
      htmlNodes[j].innerHTML = fmt(T(hkey), { price: C().copy.price });
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      ariaNodes[k].setAttribute('aria-label', T(ariaNodes[k].getAttribute('data-i18n-aria')));
    }

    var copyNodes = document.querySelectorAll('[data-i18n-copy]');
    for (var m = 0; m < copyNodes.length; m++) {
      copyNodes[m].textContent = C().copy[copyNodes[m].getAttribute('data-i18n-copy')];
    }

    var buttons = document.querySelectorAll('.lang-btn');
    for (var n = 0; n < buttons.length; n++) {
      var on = buttons[n].getAttribute('data-lang') === lang;
      buttons[n].setAttribute('aria-pressed', on ? 'true' : 'false');
      buttons[n].classList.toggle('is-active', on);
    }
  }

  /* Re-render whatever the visitor is looking at, in the current language. */
  function refreshDynamic() {
    var screen = currentScreen();
    if (screen === 'screen-quiz') {
      renderQuestion();
    } else if (screen === 'screen-result' || screen === 'screen-checkout') {
      if (lastResult) { renderResult(lastResult); }
    }
  }

  function setLang(next, opts) {
    var clean = (/^ko/i.test(next || '')) ? 'ko' : 'en';
    if (clean === lang && !(opts && opts.force)) { return; }
    lang = clean;
    window.COGNIFY_LANG = lang;
    applyStatic();
    refreshDynamic();
    if (!(opts && opts.skipUrl)) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* file:// or old browser — the switch still works */ }
    }
  }

  /* ── Quiz ─────────────────────────────────────────────────────────── */
  function start() {
    state = { index: 0, answers: [] };
    show('screen-quiz');
    applyStatic();
    renderQuestion();
  }

  function renderQuestion() {
    var questions = C().questions;
    var q = questions[state.index];
    var total = questions.length;
    $('progress-label').textContent = fmt(T('progressLabel'), { n: state.index + 1, total: total });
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
    if (state.index === C().questions.length - 1) {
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
      toast(fmt(T('toastAnswerAll'), { n: C().questions.length }));
      return;
    }
    lastResult = result;
    renderResult(result);
    show('screen-result');
    document.title = fmt(T('resultDocTitle'), { name: C().archetypes[result.archetype.key].name });
  }

  /* ── Result rendering ─────────────────────────────────────────────── */
  function pctText(n) { return Math.round(n) + '%'; }

  function leanKey(diff) {
    var d = Math.abs(diff);
    if (d >= 40) { return 'leanStrong'; }
    if (d >= 20) { return 'leanClear'; }
    return 'leanSlight';
  }

  function axisCaption(diff, leftLabel, lPct, rightLabel, rPct, leftSideKey, rightSideKey) {
    var vars = { left: leftLabel, lpct: pctText(lPct), right: rightLabel, rpct: pctText(rPct) };
    if (Math.abs(diff) < 0.05) { return fmt(T('axisBalanced'), vars); }
    vars.lean = T(leanKey(diff));
    vars.side = T(diff >= 0 ? leftSideKey : rightSideKey);
    return fmt(T('axisCaption'), vars);
  }

  function renderResult(result) {
    var a = C().archetypes[result.archetype.key];
    var p = result.percents;
    var ui = C().ui;

    $('arch-name').textContent = a.name;
    $('arch-tagline').textContent = '"' + a.tagline + '"';
    $('arch-summary').textContent = a.summary;
    $('radar-note').textContent = a.radarNote;

    $('radar').innerHTML = radarSVG(result);

    var legend = $('legend');
    legend.innerHTML = '';
    result.ranking.forEach(function (d) {
      var li = document.createElement('li');
      li.innerHTML = '<span></span><b></b>';
      li.querySelector('span').textContent = ui.dims[d.key] || d.label;
      li.querySelector('b').textContent = pctText(d.percent);
      legend.appendChild(li);
    });

    // Processing axis: analytical (left) ↔ intuitive/creative (right)
    var proc = result.axes.processing;           // + analytical, − creative
    var work = result.axes.working;              // + structured, − adaptive
    placePin('axis-processing', proc);
    placePin('axis-working', work);

    $('axis-processing-caption').textContent =
      axisCaption(proc, ui.axisAnalytical, p.analytical, ui.axisIntuitive, p.creative,
        'leanSideAnalytical', 'leanSideIntuitive');
    $('axis-working-caption').textContent =
      axisCaption(work, ui.axisStructured, p.structured, ui.axisAdaptive, p.adaptive,
        'leanSideStructured', 'leanSideAdaptive');

    $('dominant-dim').textContent = (ui.dims[result.dominant.key] || result.dominant.label) + ' · ' + pctText(result.dominant.percent);
    $('secondary-dim').textContent = (ui.dims[result.secondary.key] || result.secondary.label) + ' · ' + pctText(result.secondary.percent);

    fillList('works-list', a.works);
    fillList('watch-list', a.watch);
    $('try-this').textContent = a.tryThis;
    $('report-hook').textContent = a.reportHook;

    var inc = $('includes-list');
    inc.innerHTML = '';
    C().copy.includes.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      inc.appendChild(li);
    });

    var coInc = $('checkout-includes');
    coInc.innerHTML = '';
    C().copy.includes.slice(0, 4).forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      coInc.appendChild(li);
    });

    $('co-arch').textContent = a.name;
    $('co-sub').textContent = fmt(T('coSub'), { arch: a.name });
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
    var ui = C().ui;
    var W = 340, H = 316, cx = 170, cy = 154, R = 104;
    var order = ['analytical', 'creative', 'adaptive', 'structured'];
    var label = ui.dims;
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

    var ariaItems = order.map(function (d) {
      return fmt(ui.radarItem, { label: label[d], pct: Math.round(pct[d]) });
    }).join(', ');

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' +
      fmt(ui.radarAria, { items: ariaItems }) + '">' +
      grid + axes +
      '<polygon id="radar-shape" points="' + valuePoints + '" fill="rgba(79,70,229,0.16)" stroke="#4f46e5" stroke-width="2" stroke-linejoin="round"/>' +
      dots + labels +
      '</svg>';
  }

  /* ── Share ────────────────────────────────────────────────────────── */
  function shareResult() {
    if (!lastResult) { return; }
    var a = C().archetypes[lastResult.archetype.key];
    var p = lastResult.percents;
    var text = fmt(T('shareText'), {
      name: a.name,
      tagline: a.tagline,
      ap: Math.round(p.analytical),
      cp: Math.round(p.creative),
      sp: Math.round(p.structured),
      adp: Math.round(p.adaptive)
    });
    var done = function () { toast(T('toastCopied')); };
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
    try { document.execCommand('copy'); done(); } catch (e) { toast(T('toastCopyFail')); }
    document.body.removeChild(ta);
  }

  /* ── Wiring ───────────────────────────────────────────────────────── */
  function bind() {
    $('start-btn').addEventListener('click', start);
    $('back-btn').addEventListener('click', back);
    $('unlock-btn').addEventListener('click', function () {
      $('checkout-continue').setAttribute('href', CHECKOUT_URL);
      show('screen-checkout');
      applyStatic();
      document.title = T('docTitle');
    });
    $('checkout-back').addEventListener('click', function () {
      show('screen-result');
      if (lastResult) {
        document.title = fmt(T('resultDocTitle'), { name: C().archetypes[lastResult.archetype.key].name });
      }
    });
    $('restart-btn').addEventListener('click', function () {
      state = { index: 0, answers: [] };
      show('screen-intro');
      applyStatic();
    });
    $('share-btn').addEventListener('click', shareResult);

    var langButtons = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].addEventListener('click', function (e) {
        setLang(e.currentTarget.getAttribute('data-lang'));
      });
    }

    document.addEventListener('keydown', function (e) {
      if ($('screen-quiz').hidden) { return; }
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 4) {
        var opts = $('options').querySelectorAll('.option');
        if (opts[n - 1]) { opts[n - 1].click(); }
      }
    });

    applyStatic();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  // Exposed for QA / E2E only.
  window.CognifyApp = {
    getState: function () { return { index: state.index, answers: state.answers.slice() }; },
    getLang: function () { return lang; },
    setLang: function (next) { setLang(next); },
    configure: function (url) { CHECKOUT_URL = url; }
  };
})();
