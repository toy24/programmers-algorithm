const solution = (num) => {
  if (!Number.isSafeInteger(num)) {
    throw new TypeError();
  }

  return num % 2 === 0 ? 'Even' : 'Odd';
};

module.exports = solution;
