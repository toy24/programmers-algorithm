const euclidean = (num1, num2) => {
  let a = Math.abs(num1);
  let b = Math.abs(num2);

  while (a && b && a !== b) {
    [a, b] = a > b ? [a - b, b] : [a, b - a];
  }

  return a || b;
};

const solution = (n, m) => {
  const gcm = euclidean(n, m);
  return [gcm, Math.abs(n * m) / gcm];
};

module.exports = solution;
