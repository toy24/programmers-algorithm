const solution = (n) => {
  if (!(1 <= n && n <= 50_000_000_000_000)) {
    throw new TypeError();
  }

  const sqrtN = Math.sqrt(n);
  if (sqrtN % 1 === 0) {
    return Math.pow(sqrtN + 1, 2);
  }

  return -1;
};

module.exports = solution;
