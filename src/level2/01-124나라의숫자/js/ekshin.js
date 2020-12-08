const BASE = [1, 2, 4];
const solution = (n) => {
  if (n > 500_000_000) {
    throw new TypeError();
  }

  let answer = '';
  while (n > 0) {
    n = n - 1;
    answer = BASE[n % 3] + answer;
    n = Math.floor(n / 3);
  }

  return answer;
};

module.exports = solution;
