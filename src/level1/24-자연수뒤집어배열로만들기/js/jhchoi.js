function solution(n) {
    return String(n).split('').reverse().map((value) => value * 1);
}

module.exports = solution;