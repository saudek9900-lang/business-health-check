// Run: node --test tests/*.js      (no packages needed)
const test = require('node:test'), assert = require('node:assert');
const Health = require('../calc.js'), { QUESTIONS, AREAS, POINTS, EXAMPLE } = require('../questions.js');
const check = a => Health.check(a, QUESTIONS, AREAS, POINTS);

test('all weakest answers score 0 and all best score 100', () => {
  assert.equal(check(Array(10).fill(0)).score, 0);
  const best = check(Array(10).fill(3));
  assert.equal(best.score, 100);
  assert.equal(best.fixes.length, 0);
});
test('no score until every question is answered', () => assert.equal(check([1, 1, 1, 1, 1, null, 1, 1, 1, 1]), null));
test('the lowest answer is fixed first, and cash wins a tie', () => {
  const r = check([1, 3, 1, 3, 3, 0, 3, 3, 3, 1]);
  assert.deepEqual(r.fixes.map(f => f.i), [5, 0, 2, 9]);
});
test('the example scores 40', () => assert.equal(check(EXAMPLE).score, 40));
test('the word changes at 40, 70 and 90', () => assert.deepEqual([39, 40, 69, 70, 89, 90].map(Health.band), ['Needs attention', 'Steady, with gaps', 'Steady, with gaps', 'Healthy', 'Healthy', 'Strong']));
