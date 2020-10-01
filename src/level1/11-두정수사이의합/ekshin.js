const solution = (a, b) => {
  if (
    !(-10_000_000 <= a && a <= 10_000_000) ||
    !(-10_000_000 <= b && b <= 10_000_000)
  ) {
    throw new TypeError();
  }

  const start = Math.min(a, b);
  const end = Math.max(a, b);

  let answer = 0;
  for (let i = start; i <= end; i = i + 1) {
    answer = answer + i;
  }

  return answer;
};

module.exports = solution;
