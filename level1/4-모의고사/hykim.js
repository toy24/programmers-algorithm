function solution(answers) {
  var answer = [];
  const pattern = [
    [1, 2, 3, 4, 5],
    [2, 1, 2, 3, 2, 4, 2, 5],
    [3, 3, 1, 1, 2, 2, 4, 4, 5, 5],
  ];
  const size = answers.length;
  const answerCount = [0, 0, 0];

  for (let i = 0; i < size; i++) {
    if (answers[i] === pattern[0][i % 5]) answerCount[0]++;
    if (answers[i] === pattern[1][i % 8]) answerCount[1]++;
    if (answers[i] === pattern[2][i % 10]) answerCount[2]++;
  }

  for (let i = 0; i < 3; i++) {
    const user = i + 1;
    const bigCountUserIndex = answer[0] - 1;
    if (
      answer.length === 0 ||
      answerCount[bigCountUserIndex] === answerCount[i]
    ) {
      answer.push(user);
    } else if (answerCount[bigCountUserIndex] < answerCount[i]) {
      answer = [user];
    }
  }

  return answer;
}

module.exports = solution;
