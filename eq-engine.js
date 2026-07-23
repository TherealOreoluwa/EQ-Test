/**
 * EQ Engine – scoring and result generation (35-item, style-based model).
 *
 * Relative (ipsative) scoring:
 *   - Each group's average answer (1–5) is compared to the respondent's
 *     OWN overall average across all questions.
 *   - The DOMINANT style is the group you rated highest relative to your
 *     personal baseline (`lean = groupAvg − overallAvg`).
 *   - A close second suggests a BLEND of two styles.
 *   - If your answers are too uniform to reveal a preference, no dominant
 *     style is declared (a "balanced" profile).
 *   - There is no reverse-scoring.
 *
 * Why relative? Most items are positively worded, so people tend to agree
 * with everything. Absolute point totals then cluster together and the
 * biggest group always wins on a tie-break. Centering each group on the
 * respondent's own average removes that "agree with everything" bias and
 * surfaces the styles they genuinely lean toward.
 */

var EQEngine = (function () {
  'use strict';

  // A style is only "dominant" if its average sits at least this far above
  // the respondent's overall average (on the 1–5 scale). Below this, the
  // answers are treated as too balanced to name a single dominant style.
  var LEAN_THRESHOLD = 0.25;

  // A second style counts as a "blend" when its lean is within this fraction
  // of the dominant style's lean (and itself clearly positive).
  var BLEND_THRESHOLD = 0.7;

  /**
   * Calculate results from answers.
   * @param {Array} answers - Array of { questionIndex, value } objects.
   * @param {Array} questions - The EQ_QUESTIONS array.
   * @param {Array} categories - The EQ_CATEGORIES array.
   * @returns {Object} Results object.
   */
  function calculateResults(answers, questions, categories) {
    var scores = {};
    categories.forEach(function (cat) {
      scores[cat.id] = { total: 0, count: 0, max: 0 };
    });

    questions.forEach(function (q) {
      if (scores[q.category]) scores[q.category].max += 5;
    });

    var answeredTotal = 0;
    var answeredCount = 0;
    answers.forEach(function (ans) {
      var q = questions[ans.questionIndex];
      if (!q || !scores[q.category]) return;
      scores[q.category].total += ans.value;
      scores[q.category].count += 1;
      answeredTotal += ans.value;
      answeredCount += 1;
    });

    // Respondent's personal baseline (average of every answer they gave).
    var overallAvg = answeredCount > 0 ? answeredTotal / answeredCount : 0;

    var groups = categories.map(function (cat) {
      var s = scores[cat.id];
      var avg = s.count > 0 ? s.total / s.count : 0;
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
        avg: avg,
        lean: avg - overallAvg, // how far above/below personal baseline
      };
    });

    // Rank by lean (relative preference). Ties broken by percentage, then by
    // name so it's deterministic and never biased toward the biggest group.
    var ranked = groups.slice().sort(function (a, b) {
      if (b.lean !== a.lean) return b.lean - a.lean;
      if (b.pct !== a.pct) return b.pct - a.pct;
      return a.name.localeCompare(b.name);
    });

    ranked.forEach(function (g, i) {
      g.rank = i + 1;
      g.barPct = g.pct;
    });

    var top = ranked[0] || null;
    var second = ranked[1] || null;

    // Only declare a dominant style if the top lean is meaningful.
    var hasDominant = !!(top && top.lean >= LEAN_THRESHOLD);
    var dominant = hasDominant ? top : null;

    var blend = null;
    if (hasDominant && second && second.lean >= LEAN_THRESHOLD &&
        second.lean >= BLEND_THRESHOLD * top.lean) {
      blend = second;
    }

    var insights = buildInsights(dominant, blend, ranked, hasDominant);

    return {
      groups: ranked,
      dominant: dominant,
      blend: blend,
      balanced: !hasDominant,
      insights: insights,
    };
  }

  function buildInsights(dominant, blend, ranked, hasDominant) {
    var insights = [];

    if (!hasDominant) {
      insights.push({
        icon: '⚖️',
        title: 'A balanced profile',
        text: 'You rated the styles fairly evenly, so no single one stands out. Answering with more contrast (stronger agree/disagree) will reveal a clearer dominant style.',
      });
      return insights;
    }

    insights.push({
      icon: dominant.icon,
      title: 'Your dominant style: ' + dominant.name,
      text: dominant.description,
    });

    if (blend) {
      insights.push({
        icon: blend.icon,
        title: 'A strong blend of ' + blend.name,
        text: 'You leaned almost as strongly toward ' + blend.name + ', so your profile blends two styles. ' + blend.description,
      });
    }

    var lowest = ranked[ranked.length - 1];
    if (lowest && lowest.id !== dominant.id && (!blend || lowest.id !== blend.id)) {
      insights.push({
        icon: '🌱',
        title: lowest.name + ' is your quietest style',
        text: 'You leaned away from this style relative to the others. It may be an area you rely on less — or an opportunity to develop.',
      });
    }

    return insights;
  }

  return { calculateResults: calculateResults };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EQEngine;
}
