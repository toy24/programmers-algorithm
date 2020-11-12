function solution(x, n) {    
    return Array.from({length: n}, (value, i) => (i + 1) * x);
}

module.exports = solution;