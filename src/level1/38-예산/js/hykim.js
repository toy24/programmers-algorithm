function solution(d, budget) {
  let answer = 0;
  d = d.sort((a,b) => { return a - b});
  const maxLength = d.length;
  for(let i=0 ;i <maxLength ;i++) {
      if(budget < d[i]) {
          return answer;
      }
      budget = budget - d[i];
      answer++;
  }
  
  return answer;
}

module.exports = solution;
