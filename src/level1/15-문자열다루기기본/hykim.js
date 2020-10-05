function solution(s) {
  const regexp = /^(\d{4}|\d{6})$/g;
  return regexp.test(s);
}

module.exports = solution;
