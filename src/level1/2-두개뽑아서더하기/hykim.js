function solution(numbers) {
  let answer = [];

  // data push
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      const value = parseInt(numbers[i]) + parseInt(numbers[j]);
      if (answer.indexOf(value) > -1) {
        // 중복값 무시
        continue;
      }
      answer.push(value);
    }
  }

  // sort
  answer.sort((a, b) => {
    return a - b;
  });

  return answer;
}

module.exports = solution;
