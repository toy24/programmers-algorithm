function solution(n) {
  let answer = '';
  const nums = ['4', '1', '2'];

  while (n > 0) {
    const index = n % 3;
    answer = nums[index] + answer;
    n = Math.floor(n / 3);
    if (index === 0) {
      n = n - 1;
    }
  }

  return answer;
}

module.exports = solution;
