function solution(d, budget) {
    var answer = 0;
    d.sort((a,b) => a-b).forEach(element => {
        if ( budget - element >= 0) {
            answer ++;
            budget -= element; 
        }
    });
    return answer;
}

module.exports = solution;