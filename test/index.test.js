const test = require('node:test');
const assert = require('node:assert');
const { generateMatrix, findMinRow, analyze } = require('../src/index');

const hasTriple = (row) => row.some((v, i) => i >= 2
  && Math.sign(v) !== 0
  && Math.sign(v) === Math.sign(row[i - 1])
  && Math.sign(v) === Math.sign(row[i - 2]));

// Reference solution: try every way to replace elements with -1, 0 or 1.
function bruteForceChanges(row) {
  let best = row.length;
  const walk = (i, current, changes) => {
    if (changes >= best || hasTriple(current)) return;
    if (i === row.length) {
      best = changes;
      return;
    }
    walk(i + 1, [...current, row[i]], changes);
    [-1, 0, 1].forEach((v) => {
      if (v !== row[i]) walk(i + 1, [...current, v], changes + 1);
    });
  };
  walk(0, [], 0);
  return best;
}

test('generateMatrix respects size and inclusive bounds', () => {
  const matrix = generateMatrix(20, 30, -2, 2);
  assert.strictEqual(matrix.length, 20);
  matrix.forEach((row) => assert.strictEqual(row.length, 30));
  const values = new Set(matrix.flat());
  assert.deepStrictEqual([...values].sort((a, b) => a - b), [-2, -1, 0, 1, 2]);
});

test('findMinRow returns the first row holding the global minimum', () => {
  assert.strictEqual(findMinRow([[1, 2], [-5, 9], [0, -5]]), 1);
});

test('analyze finds the smallest positive number or null', () => {
  assert.strictEqual(analyze([-3, 0, 7, 2]).minP, 2);
  assert.strictEqual(analyze([-3, 0]).minP, null);
});

test('analyze counts replacements for fixed rows', () => {
  assert.strictEqual(analyze([1, 2, 3]).changes, 1);
  assert.strictEqual(analyze([-1, -1, -1, -1, -1, -1]).changes, 2);
  assert.strictEqual(analyze([1, 1, 0, 1, 1]).changes, 0);
  assert.strictEqual(analyze([1, 1, -1, -1, 1, 1]).changes, 0);
});

test('analyze matches brute force on every sign pattern up to length 7', () => {
  for (let length = 1; length <= 7; length += 1) {
    for (let code = 0; code < 3 ** length; code += 1) {
      const row = Array.from({ length }, (_, i) => (Math.floor(code / 3 ** i) % 3) - 1);
      assert.strictEqual(analyze(row).changes, bruteForceChanges(row), row.join(' '));
    }
  }
});
