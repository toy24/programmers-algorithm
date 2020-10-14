function solution(n) {
  if (n <= 1) {
    return n;
  }

  return n
    .toString()
    .split('')
    .reduce((a, b) => {
      return parseInt(a) + parseInt(b);
    });
}

module.exports = solution;
