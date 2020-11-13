function solution(d, budget) {
    var answer = 0;
    var sum = 0;
    
    d = d.sort((a, b) => a - b);
    for (var i = 0; i < d.length; i++) {
        if (sum + d[i] > budget) {
            break;
        } 
        sum += d[i];
        answer++;
    }

    return answer;
}

module.exports = solution;