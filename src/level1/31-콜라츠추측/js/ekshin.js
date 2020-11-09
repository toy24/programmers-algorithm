const solution = (num) => {
  if (!(1 <= num && num <= 8_000_000)) {
    throw new TypeError();
  }

  let answer = 0;

  while (num !== 1) {
    if (num % 2 === 0) {
      num = num / 2;
    } else {
      num = num * 3 + 1;
    }

    if (answer > 500) {
      return -1;
    }

    answer = answer + 1;
  }

  return answer;
};

module.exports = solution;
