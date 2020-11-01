const ANSWER_PATTERN_1 = [1, 2, 3, 4, 5];
const ANSWER_PATTERN_2 = [2, 1, 2, 3, 2, 4, 2, 5];
const ANSWER_PATTERN_3 = [3, 3, 1, 1, 2, 2, 4, 4, 5, 5];

// 배열 반복을 위한 나누기 연산
const divide = (dividend, divider) => {
  return [Math.floor(dividend / divider), dividend % divider];
};

// 답안지와 찍는 패턴을 같게 연산
const getMathHaterAnswers = (mathHaterAnswers, answers) => {
  const [quotient, remainder] = divide(answers.length, mathHaterAnswers.length);

  if (quotient === 0) {
    return mathHaterAnswers.slice(0, remainder);
  }

  return Array.from({ length: quotient }, () => mathHaterAnswers)
    .flat()
    .concat(mathHaterAnswers.slice(0, remainder));
};

const getCorrectAnswerCount = (mathHaterAnswers, answers) => {
  return mathHaterAnswers.reduce((state, current, i) => {
    if (current === answers[i]) {
      state = state + 1;
    }

    return state;
  }, 0);
};

const solution = (answers) => {
  if (answers.length > 10000) {
    throw new TypeError();
  }

  if (answers.some((answer) => ![1, 2, 3, 4, 5].includes(answer))) {
    throw new TypeError();
  }

  const answer = [];
  const count1 = getCorrectAnswerCount(
    getMathHaterAnswers(ANSWER_PATTERN_1, answers),
    answers
  );
  const count2 = getCorrectAnswerCount(
    getMathHaterAnswers(ANSWER_PATTERN_2, answers),
    answers
  );
  const count3 = getCorrectAnswerCount(
    getMathHaterAnswers(ANSWER_PATTERN_3, answers),
    answers
  );

  const maxCount = Math.max(count1, count2, count3);

  if (count1 === maxCount) {
    answer.push(1);
  }

  if (count2 === maxCount) {
    answer.push(2);
  }

  if (count3 === maxCount) {
    answer.push(3);
  }

  return answer;
};

module.exports = solution;
