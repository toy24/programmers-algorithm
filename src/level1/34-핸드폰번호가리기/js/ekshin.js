const solution = (s) => {
  if (!(4 <= s.length && s.length <= 20)) {
    throw new TypeError();
  }

  return '*'.repeat(s.length - 4) + s.slice(-4);
};

module.exports = solution;
