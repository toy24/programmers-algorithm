function solution(num) {
  let count = 0;
  while (num !== 1) {
      if (count === 500) {
          break;
      }
      
      if (num % 2 === 0){ // 짝수
          num = num / 2;
      } else { // 홀수
          num = num * 3 + 1;
      }
      
      count++;
  }
  
  return (count === 500) ? -1 : count;
}

module.exports = solution;