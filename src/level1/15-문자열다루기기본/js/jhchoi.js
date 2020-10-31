function solution(s) {
    return ((parseInt(s, 10) == s) && ((s.length === 4) || s.length === 6));
}

module.exports = solution;