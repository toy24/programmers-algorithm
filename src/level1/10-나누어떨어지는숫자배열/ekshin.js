const solution = (arr, divisor) => {
  if (arr.length < 1 || arr.some((num) => num < 1)) {
    throw new TypeError();
  }

  if (divisor < 1) {
    throw new TypeError();
  }

  const answer = arr
    .filter((num) => num % divisor === 0)
    .sort((current, next) => current - next);
  return answer.length === 0 ? [-1] : answer;
};

module.exports = solution;
