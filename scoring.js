/* Cognify Snapshot — scoring engine.
 * Pure, dependency-free, deterministic. Works in the browser (window.Cognify)
 * and in Node (module.exports) so the same code can be unit-tested.
 *
 * Model
 * -----
 * 15 questions, each offering exactly one option per dimension, so every
 * dimension can score 0–15. A dimension's percentage is score / 15 * 100.
 *
 * Two axes place the person on a map (each −100 … +100):
 *   processing = (analytical − creative) / (analytical + creative)
 *   working    = (structured − adaptive) / (structured + adaptive)
 * The side of each axis selects one of four cognitive archetypes.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) { module.exports = api; }
  root.Cognify = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DIMS = ['analytical', 'creative', 'structured', 'adaptive'];
  var TOTAL_QUESTIONS = 15;
  var MAX_PER_DIM = TOTAL_QUESTIONS; // one option per dimension per question

  var DIM_LABELS = {
    analytical: 'Analytical',
    creative: 'Creative',
    structured: 'Structured',
    adaptive: 'Adaptive'
  };

  var ARCHETYPES = {
    architect: {
      key: 'architect',
      name: 'The Architect',
      tagline: 'You build the map before you take the steps.',
      quadrant: 'analytical + structured'
    },
    signal_hunter: {
      key: 'signal_hunter',
      name: 'The Signal Hunter',
      tagline: 'You find the one detail that changes the whole picture.',
      quadrant: 'analytical + adaptive'
    },
    cartographer: {
      key: 'cartographer',
      name: 'The Cartographer',
      tagline: 'You turn scattered ideas into something people can walk through.',
      quadrant: 'creative + structured'
    },
    explorer: {
      key: 'explorer',
      name: 'The Explorer',
      tagline: 'You think best at the edge of the map.',
      quadrant: 'creative + adaptive'
    }
  };

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  function pickArchetype(processingSide, workingSide) {
    if (processingSide === 'analytical' && workingSide === 'structured') { return ARCHETYPES.architect; }
    if (processingSide === 'analytical' && workingSide === 'adaptive') { return ARCHETYPES.signal_hunter; }
    if (processingSide === 'creative' && workingSide === 'structured') { return ARCHETYPES.cartographer; }
    return ARCHETYPES.explorer;
  }

  /**
   * @param {string[]} answers array of 15 dimension keys, in question order
   * @returns {object} result or {ok:false, reason, ...}
   */
  function score(answers) {
    if (!Array.isArray(answers)) {
      return { ok: false, reason: 'not_an_array' };
    }
    if (answers.length !== TOTAL_QUESTIONS) {
      return { ok: false, reason: 'incomplete', answered: answers.length, required: TOTAL_QUESTIONS };
    }
    var counts = { analytical: 0, creative: 0, structured: 0, adaptive: 0 };
    for (var i = 0; i < answers.length; i++) {
      var d = answers[i];
      if (DIMS.indexOf(d) === -1) {
        return { ok: false, reason: 'invalid_answer', index: i, value: d };
      }
      counts[d] += 1;
    }

    var percents = {};
    var ranking = [];
    for (var j = 0; j < DIMS.length; j++) {
      var key = DIMS[j];
      percents[key] = round1((counts[key] / MAX_PER_DIM) * 100);
      ranking.push({ key: key, label: DIM_LABELS[key], count: counts[key], percent: percents[key] });
    }
    // Strongest first; ties keep the fixed dimension order (stable, deterministic).
    ranking.sort(function (a, b) {
      if (b.count !== a.count) { return b.count - a.count; }
      return DIMS.indexOf(a.key) - DIMS.indexOf(b.key);
    });

    /* Axes are computed within their own pair, so a lean is not diluted by the
     * other pair: processing = (analytical − creative) / (analytical + creative),
     * working = (structured − adaptive) / (structured + adaptive), each −100…+100.
     * When a pair is empty the value is 0 and the side follows the person's
     * strongest dimension: analytical/structured together, creative/adaptive
     * together (the same pairings the four archetypes use). */
    var a = counts.analytical, c = counts.creative, s = counts.structured, ad = counts.adaptive;
    var creativeFamily = (ranking[0].key === 'creative' || ranking[0].key === 'adaptive');

    var processingSide = (a !== c) ? (a > c ? 'analytical' : 'creative')
                                  : (creativeFamily ? 'creative' : 'analytical');
    var workingSide = (s !== ad) ? (s > ad ? 'structured' : 'adaptive')
                                 : (creativeFamily ? 'adaptive' : 'structured');

    var processing = (a + c) > 0 ? round1(((a - c) / (a + c)) * 100) : 0;
    var working = (s + ad) > 0 ? round1(((s - ad) / (s + ad)) * 100) : 0;
    var archetype = pickArchetype(processingSide, workingSide);
    var dominant = ranking[0];
    var secondary = ranking[1];

    return {
      ok: true,
      answered: TOTAL_QUESTIONS,
      counts: counts,
      percents: percents,
      ranking: ranking,
      axes: {
        processing: processing, // −100 fully creative … +100 fully analytical
        working: working,       // −100 fully adaptive … +100 fully structured
        processingSide: processingSide,
        workingSide: workingSide
      },
      dominant: dominant,
      secondary: secondary,
      archetype: archetype
    };
  }

  function describeAxes(result) {
    if (!result || !result.ok) { return ''; }
    var p = result.axes.processing;
    var w = result.axes.working;
    return (
      (p >= 0 ? 'Analytical' : 'Intuitive') + ' ' + Math.abs(p) + '% · ' +
      (w >= 0 ? 'Structured' : 'Adaptive') + ' ' + Math.abs(w) + '%'
    );
  }

  return {
    DIMS: DIMS,
    DIM_LABELS: DIM_LABELS,
    TOTAL_QUESTIONS: TOTAL_QUESTIONS,
    MAX_PER_DIM: MAX_PER_DIM,
    ARCHETYPES: ARCHETYPES,
    score: score,
    describeAxes: describeAxes,
    clamp: clamp,
    round1: round1
  };
});
