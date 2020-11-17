function solution(N, stages) {
    var answer = [];
    var failRate = [];
    for (var i = 1; i <= N; i++) {
        var rest = stages.filter((value) => value >= i).length;
        var fail = stages.filter((value) => value === i).length;
        if (fail === 0) {
            failRate.push(0);
        } else {
            failRate.push(fail / rest);    
        }
    }

    for (var i = 0; i < failRate.length; i++) {
        var index = failRate.indexOf(Math.max(...failRate));
        answer.push(index + 1);
        failRate[index] = -1;
    }
    
    return answer;
}

module.exports = solution;