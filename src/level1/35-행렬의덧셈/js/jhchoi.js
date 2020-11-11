function solution(arr1, arr2) {
    return (arr1.map((arr, i) => arr.map((value, j) => arr2[i][j] + value)));
}

module.exports = solution;