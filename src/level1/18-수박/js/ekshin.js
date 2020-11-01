const solution = (n) => {
  if (!(1 <= n && n <= 10_000)) {
    throw new TypeError();
  }

  return '수박'.repeat(n).substr(0, n);
};

module.exports = solution;
