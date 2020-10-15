function solution(n) {
    var sqrt_n = Math.sqrt(n);
    return Math.round(sqrt_n) === sqrt_n ?  (sqrt_n+1) * (sqrt_n+1) : -1;
}

module.exports = solution;