function solution(n) {
    return parseInt(String(n)
        .split('')
        .sort((a,b) => {return b-a})
        .join(''));
}

module.exports = solution;