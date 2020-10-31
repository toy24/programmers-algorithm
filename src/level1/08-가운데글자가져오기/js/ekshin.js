const solution = (s) => {
  if (!(1 <= s.length && s.length <= 100)) {
    throw new TypeError();
  }

  const midIdx = Math.floor(s.length / 2);
  if (s.length % 2 === 0) {
    return s[midIdx - 1] + s[midIdx];
  } else {
    return s[midIdx];
  }
};

module.exports = solution;
