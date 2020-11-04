function solution(N, stages) {
  let stageMap = new Map();
  const stageLength = stages.length;
  for (let stage=1; stage <= N; stage++) {
      let total = 0;
      let fail = 0;
      for (let stageIndex=0; stageIndex < stageLength; stageIndex++) {
          if (stage <= stages[stageIndex]) {
              total += 1
          }
          if (stage === stages[stageIndex]) {
              fail += 1;
          }
      }
      if (total > 0) {
          stageMap.set(stage, fail/ total);
      } else {
          stageMap.set(stage, 0);
      }
  }
  const values = new Map([...stageMap].sort((a, b) => (a[1] < b[1] && 1) || (a[1] === b[1] && a[0] > b[0] ? 0 : -1)));
  return [...values.keys()];
}

module.exports = solution;
