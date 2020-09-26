function solution(n, lost, reserve) {
  var answer = 0;
  const lostLength = lost.length;
  const reserveLength = reserve.length;
  answer = n - lostLength;
  lost.sort();
  reserve.sort();

  for (let i = 0; i < reserveLength; i++) {
    const reserveIndex = reserve.indexOf(lost[i]);
    if (reserveIndex > -1) {
      answer++;
      delete reserve[reserveIndex];
      delete lost[i];
      continue;
    }
  }

  lost.sort();
  for (let i = 0; i < reserveLength; i++) {
    const smaller = reserve[i] - 1;
    const lostSmallerIndex = lost.indexOf(smaller);
    if (lostSmallerIndex > -1) {
      answer++;
      delete lost[lostSmallerIndex];
      continue;
    }

    const bigger = reserve[i] + 1;
    const lostBiggerIndex = lost.indexOf(bigger);
    if (lostBiggerIndex > -1) {
      answer++;
      delete lost[lostBiggerIndex];
    }
  }

  return answer;
}

module.exports = solution;