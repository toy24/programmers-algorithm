function solution(n) {
  if (!(1 <= n && n <= 100_000_000)) {
      throw TypeError();
  }
  
  return parseInt(n.toString(3).split('').reverse().join(''), 3);
}

module.exports = solution;
