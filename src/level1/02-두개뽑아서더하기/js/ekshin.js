const solution = (numbers) => {
  if (!(numbers.length >= 2 && numbers.length <= 100)) {
    throw new TypeError();
  }

  if (numbers.some((num) => !(num >= 0 && num <= 100))) {
    throw new TypeError();
  }

  const numberSet = new Set();
  const length = numbers.length;
  for (let i = 0; i < length; i = i + 1) {
    const base = numbers[i];

    for (let j = i + 1 ; j < length; j = j + 1) {
      const sum = base + numbers[j];
      numberSet.add(sum);
    }
  }

  const answer = [...numberSet].sort((current, next) => current - next);
  return answer;
};

module.exports = solution;