// The scoring. Three rules, and nothing hidden.
const Health = (() => {
  // answers: ten numbers from 0 (weakest answer) to 3 (best), or null where not answered yet
  function check(answers, questions, areas, points) {
    const done = answers.length === questions.length && answers.every(a => Number.isInteger(a) && a >= 0 && a < points.length);
    if (!done) return null;
    const rows = questions.map((q, i) => ({ i, q, points: points[answers[i]], answer: q.answers[answers[i]] }));
    // 1. The score is the points added up.
    const score = rows.reduce((t, r) => t + r.points, 0);
    // 2. Each area is its own two questions, out of 20.
    const areaScores = areas.map(name => ({ name, points: rows.filter(r => r.q.area === name).reduce((t, r) => t + r.points, 0), of: 20 }));
    // 3. Fix the lowest answer first. Cash comes before the rest when points are equal.
    const fixes = rows.filter(r => r.points < 10).sort((a, b) => a.points - b.points || a.i - b.i);
    return { score, band: band(score), rows, areaScores, fixes };
  }
  function band(score) {
    if (score < 40) return 'Needs attention';
    if (score < 70) return 'Steady, with gaps';
    if (score < 90) return 'Healthy';
    return 'Strong';
  }
  return { check, band };
})();
if (typeof module !== 'undefined') module.exports = Health;
