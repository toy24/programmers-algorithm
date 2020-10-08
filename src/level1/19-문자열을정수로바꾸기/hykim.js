function solution(s) {
  if (s.length < 1 || s.length > 5) {
    return false;
  }

  return parseInt(s);
}

module.exports = solution;
