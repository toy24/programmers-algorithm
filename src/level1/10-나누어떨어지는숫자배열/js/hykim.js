function solution(arr, divisor) {
  var answer = [];
  answer = arr.filter((val) => {
    return val % divisor === 0;
  });

  if (answer.length === 0) {
    return [-1];
  }

  answer.sort((a, b) => {
    return a - b;
  });
  return answer;
}

module.exports = solution;
