const solution = (x, n) => {
  if (!(-10_000_000 <= x && x <= 10_000_000)) {
    throw new TypeError();
  }

  if (!(1 <= n && n <= 1_000)) {
    throw new TypeError();
  }

  return Array.from({ length: n }, (_, i) => x * (i + 1));
};

module.exports = solution;
