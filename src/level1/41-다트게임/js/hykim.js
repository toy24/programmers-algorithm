function solution(dartResult) {
  let answer = 0;
  const round = dartResult.match(/[0-9]+[SDT]+[\*\#]?/g);
  const roundLength = round.length;

  const powMatcher = {
    S: 1,
    D: 2,
    T: 3,
  };
  let lastScore = 0;
  for (let i = 0; i < roundLength; i++) {
    let [_, score, pow, option] = round[i].match(
      /([0-9]{1,2})+([SDT])+([\*\#]?)/
    );
    score = Math.pow(score, powMatcher[pow]);
    if (option === '*') {
      const optionScore = lastScore;
      lastScore = score * 2;
      score = optionScore + lastScore;
    } else if (option === '#') {
      lastScore = score * -1;
      score = lastScore;
    } else {
      lastScore = score;
    }
    answer += score;
  }
  return answer;
}

module.exports = solution;
