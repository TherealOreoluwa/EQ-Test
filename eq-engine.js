/**
 * EQ Engine – scoring and result generation (35-item, style-based model).
 *
 * Scoring follows the questionnaire's scoring key:
 *   - Add up the points (1–5) for each of the 7 style groups.
 *   - The DOMINANT style is the group scored highest.
 *   - A close second suggests a BLEND of two styles.
 *   - There is no reverse-scoring.
 *
 * Note on group sizes: the groups have different numbers of questions
 * (from 3 to 7), so comparing raw totals would favor larger groups.
 * To rank styles fairly, each group is scored by its percentage of its
 * own maximum (total / max). Raw totals are still reported for reference.
 */

var EQEngine = (function () {
  'use strict';

  // A second style counts as a "blend" when its score is within this
  // fraction of the dominant style's score.
  var BLEND_THRESHOLD = 0.9;

  /**
   * Calculate results from answers.
   * @param {Array} answers - Array of { questionIndex, value } objects.
   * @param {Array} questions - The EQ_QUESTIONS array.
   * @param {Array} categories - The EQ_CATEGORIES array.
   * @returns {Object} Results object.
   */
  function calculateResults(answers, questions, categories) {
    // Sum points per group.
    var scores = {};
    categories.forEach(function (cat) {
      scores[cat.id] = { total: 0, count: 0, max: 0 };
    });

    // Count the number of questions per group so max is correct even if
    // some questions were left unanswered.
    questions.forEach(function (q) {
      if (scores[q.category]) scores[q.category].max += 5;
    });

    answers.forEach(function (ans) {
      var q = questions[ans.questionIndex];
      if (!q || !scores[q.category]) return;
      scores[q.category].total += ans.value;
      scores[q.category].count += 1;
    });

    var groups = categories.map(function (cat) {
      var s = scores[cat.id];
      var pct = s.max > 0 ? Math.round((s.total / s.max) * 100) : 0;
      return {
        id: cat.id,
        letter: cat.letter,
        name: cat.name,
        color: cat.color,
        icon: cat.icon,
        description: cat.description,
        total: s.total,
        max: s.max,
        pct: pct,
      };
    });

    // Rank by percentage of each group's own max, so groups of different
    // sizes are compared fairly. Ties broken by raw total.
    var ranked = groups.slice().sort(function (a, b) {
      if (b.pct !== a.pct) return b.pct - a.pct;
      return b.total - a.total;
    });

    var topPct = ranked.length ? ranked[0].pct : 0;

    // Bar fill shows each group's percentage of its own maximum.
    ranked.forEach(function (g, i) {
      g.rank = i + 1;
      g.barPct = g.pct;
    });

    var dominant = ranked[0] || null;
    var second = ranked[1] || null;
    var blend = null;
    if (dominant && second && topPct > 0 &&
        second.pct / topPct >= BLEND_THRESHOLD) {
      blend = second;
    }

    var insights = buildInsights(dominant, blend, ranked);

    return {
      groups: ranked,
      dominant: dominant,
      blend: blend,
      insights: insights,
    };
  }

  function buildInsights(dominant, blend, ranked) {
    var insights = [];
    if (!dominant) return insights;

    insights.push({
      icon: dominant.icon,
      title: 'Your dominant style: ' + dominant.name,
      text: dominant.description,
    });

    if (blend) {
      insights.push({
        icon: blend.icon,
        title: 'A strong blend of ' + blend.name,
        text: 'Your ' + blend.name + ' total is close behind, so your profile blends two styles. ' + blend.description,
      });
    }

    var lowest = ranked[ranked.length - 1];
    if (lowest && lowest.id !== dominant.id) {
      insights.push({
        icon: '🌱',
        title: lowest.name + ' is your quietest style',
        text: 'This style scored lowest for you. It may be an area you rely on less — or an opportunity to develop.',
      });
    }

    return insights;
  }

  return { calculateResults: calculateResults };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EQEngine;
}
