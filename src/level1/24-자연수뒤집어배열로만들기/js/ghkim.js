function solution(n) {
    return String(n).split('').reverse().map(x => x*1);
}

module.exports = solution;