function solution(s) {
  var answer = '';
  const length = s.length;
  const index = Math.round(s.length / 2) - 1;
  answer = s.charAt(index);
  if (s.length % 2 === 0) {
    answer += s.charAt(index + 1);
  }
  return answer;
}

module.exports = solution;
