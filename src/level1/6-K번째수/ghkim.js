function solution(array, commands) {
    var answer = [];
    commands.forEach(elements => {
        var i = elements[0];
        var j = elements[1];
        var k = elements[2];
        if (i === j) {
            answer.push(array[i-1]);
        } else {
            answer.push(array.slice(i-1,j).sort((a,b) => a-b)[k-1]);
        }
    });
    return answer;
}
module.exports = solution;
