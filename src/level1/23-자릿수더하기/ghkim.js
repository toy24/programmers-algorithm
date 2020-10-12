function solution(n)
{
    var answer = 0;
    String(n).split('').forEach (x => {
        answer += x *1; 
    });
    return answer;
}

module.exports = solution;