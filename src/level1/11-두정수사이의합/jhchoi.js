function solution(a, b) { 
    var [x, y] = a > b ? [b, a] : [a, b];
    // n * {(2 * a) + (n - 1) * d} / 2 => 등차수열의합
    //ex) 3 * ((2 * x) + (3- 1) * 1)/ 2
    return ((y - x + 1) * ((2 * x) + (y - x) * 1) / 2);
}

module.exports = solution;