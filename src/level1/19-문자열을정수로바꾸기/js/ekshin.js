const solution = (s) => {
  if (!(1 <= s.length && s.length <= 5)) {
    throw new TypeError();
  }

  if (!/^[+-]?\d+$/.test(s)) {
    throw new TypeError();
  }

  return Number(s);
};

module.exports = solution;
