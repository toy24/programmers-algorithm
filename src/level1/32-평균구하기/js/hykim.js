function solution(arr) {
    let answer = 0;
    answer = arr.reduce((sum,next) => {
        return sum + next;
    });
    return answer / arr.length;
  }
  
  module.exports = solution