const solution = (n) => {
  if (n < 2 || n > 10_000_000) {
    throw new TypeError();
  }

  const primes = new Array(n + 1).fill(true);
  primes[0] = false;
  primes[1] = false;

  for (let i = 2; i <= Math.sqrt(n); i = i + 1) {
    if (primes[i] === true) {
      let nextNumber = i * i;

      while (nextNumber <= n) {
        primes[nextNumber] = false;
        nextNumber += i;
      }
    }
  }

  return primes.filter(Boolean).length;
};

module.exports = solution;