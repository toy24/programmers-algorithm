function solution(n) {
  var answer = 0;
  let a = [];
  for (let i = 2; i <= n; i++) {
    const sqrt = Math.sqrt(i);
    let find = false;
    const aLength = a.length;
    for (let j = 0; j <= aLength; j++) {
      if (a[j] > sqrt) {
        break;
      }
      if (i % a[j] === 0) {
        find = true;
        break;
      }
    }
    if (find === false) {
      a.push(i);
      answer++;
    }
  }
  return answer;
}

module.exports = solution;
