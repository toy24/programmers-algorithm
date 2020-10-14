const solution = (n) => {
  if (!(1 <= n && n <= 10_000_000_000)) {
    throw new TypeError();
  }

  return n
    .toString()
    .split('')
    .map((s) => Number(s))
    .reverse();
};

module.exports = solution;
