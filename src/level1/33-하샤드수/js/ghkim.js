function solution(x) {
    x = x/String(x).split('').reduce((a,b) => a*1+b*1)
    return x === Math.floor(x);
}
module.exports = solution;