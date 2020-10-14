function solution(arr)
{
    var answer = [];
    var arrLength = arr.length;
    for (var i = 0; i < arrLength; i++) {
        if (answer[answer.length - 1] !== arr[i]) {
            answer.push(arr[i]);
        }
    }
    
    return answer;
}

module.exports = solution;