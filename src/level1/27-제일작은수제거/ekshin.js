const solution = (arr) => {
  if (arr.length === 0) {
    throw new RangeError();
  }

  const min = Math.min(...arr);
  const answers = arr.filter((item) => item !== min);
  return answers.length === 0 ? [-1] : answers;
};

module.exports = solution;
