function solution(a, b) {
  var answer = 0;
  if (a === b) {
    return a;
  }
  let count = Math.abs(a - b) + 1;
  return (count * (a + b)) / 2;
}

module.exports = solution;
