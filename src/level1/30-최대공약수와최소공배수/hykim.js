function solution(n, m) {
  if (n > m) {
    let temp = n;
    n = m;
    m = temp;
  }

  let gcd = 1;

  while (n > 1) {
    let find = false;
    for (let i = 2; i <= m; i++) {
      if (n % i === 0 && m % i === 0) {
        find = true;
        n = n / i;
        m = m / i;
        gcd = gcd * i;
        break;
      }
    }

    if (find === false) {
      break;
    }
  }

  return [gcd, gcd * n * m];
}

module.exports = solution;
