function solution(arr) {
  let answer = [];
  const arrayLength = arr.length;
  let last = null;
  for (let i = 0; i < arrayLength; i++) {
    if (last !== arr[i]) {
      last = arr[i];
      answer.push(arr[i]);
    }
  }

  return answer;
}

module.exports = solution;
