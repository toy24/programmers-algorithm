function solution(x, n) {
  let answer = [];
  for (let index=1; index <= n; index++) {
      answer.push(x * index);
  }
  return answer;
}

module.exports = solution;
