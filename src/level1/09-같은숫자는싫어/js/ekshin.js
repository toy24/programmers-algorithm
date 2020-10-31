const solution = (arr) => {
  const answer = [];
  for (let i = 0; i < arr.length; i = i + 1) {
    if (i === 0) {
      answer.push(arr[i]);
      continue;
    }

    const current = arr[i];
    const previous = arr[i - 1];
    if (previous === current) {
      continue;
    } else {
      answer.push(arr[i]);
    }
  }

  return answer;
};

module.exports = solution;
