const solution = (n) => {
  if (!(1 <= n && n <= 8_000_000_000)) {
    throw new TypeError();
  }

  return +n
    .toString()
    .split('')
    .sort((current, next) => next - current)
    .join('');
};

module.exports = solution;
