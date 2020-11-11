function solution(n)
{
    var answer = 0;
    String(n).split('').map((value) => answer += (value * 1));
    return answer;
}

module.exports = solution;