function solution(s) {
    var wordHalfLength = s.length / 2;
    return (s.length % 2 === 1) ? s.slice(wordHalfLength, wordHalfLength + 1) : s.slice(wordHalfLength - 1, wordHalfLength+1);
}

module.exports = solution;