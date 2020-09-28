function solution(n, lost, reserve) {
  var answer = 0;

  // 여벌이 있어도 잃어버리면 자신의 여벌을 써야하므로 제거
  let newReserve = reserve.sort().filter((val) => {
    return !lost.includes(val);
  });

  // 전체 인원 수 - 빌리지 못한 사람의 수
  answer =
    n -
    lost
      .filter((val) => {
        // 잃어버려서 자신의 여벌로 대체하는 경우 제외
        return !reserve.includes(val);
      })
      .sort()
      .filter((a) => {
        let isNotFound = true;
        newReserve.forEach((v, k) => {
          if (a === v - 1 || a === v + 1) {
            // 여벌이 있어서 빌려준 사람을 제거
            delete newReserve[k];
            isNotFound = false;
            return false;
          }
        });
        return isNotFound;
      }).length;

  return answer;
}

module.exports = solution;
