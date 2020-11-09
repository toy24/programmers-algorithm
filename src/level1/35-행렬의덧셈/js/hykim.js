function solution(arr1, arr2) {
  return arr1.map((innerValue, x) => {
    return innerValue.map((value, y) => {
      return value + arr2[x][y];
    });
  });
}

module.exports = solution;
