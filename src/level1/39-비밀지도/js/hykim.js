function solution(n, arr1, arr2) {
  let answer = [];
  for (let i = 0; i < n; i++) {
    let binary = arr1[i] | arr2[i];
    answer.push(
      binary.toString(2).padStart(n).replace(/1/g, '#').replace(/0/g, ' ')
    );
  }
  return answer;
}

module.exports = solution;
