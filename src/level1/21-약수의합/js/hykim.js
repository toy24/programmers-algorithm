function solution(n) {
  let answer = 0;
  const sqrt = Math.sqrt(n);
  if (n <= 1) {
    return n;
  }
  for (let i = 1; i <= sqrt; i++) {
    if (n % i === 0) {
      const divisor = n / i;
      answer += i;

      if (i !== divisor) {
        // 나누는 값과 몫이 같지 않을때 (n=25, i=5)
        answer += divisor;
      }
    }
  }
  return answer;
}

module.exports = solution;
