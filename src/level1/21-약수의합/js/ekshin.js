const solution = (n) => {
  if (!(0 <= n && n <= 3000)) {
    throw new TypeError();
  }

  const answers = [];
  for (let i = 1; i <= Math.sqrt(n); i = i + 1) {
    if (n % i === 0) {
      if (n / i === i) {
        answers.push(i);
      } else {
        answers.push(i, n / i);
      }
    }
  }

  return answers.reduce((state, current) => state + current, 0);
};

module.exports = solution;
