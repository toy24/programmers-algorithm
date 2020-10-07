function solution(n) {
  const repeatCount = Math.round(n / 2);
  return '수박'.repeat(repeatCount).substr(0, n);
}

module.exports = solution;
