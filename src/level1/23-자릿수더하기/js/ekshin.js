const solution = (n) => {
  if (!(1 <= n && n <= 100_000_000)) {
    throw new TypeError();
  }

  return n
    .toString()
    .split('')
    .reduce((state, current) => state + Number(current), 0);
};

module.exports = solution;
