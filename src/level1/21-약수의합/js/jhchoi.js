function solution(n) {
    var answer =0;
    
    for (var i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            answer += i;
            if (i !== Math.sqrt(n)) {
                answer += n / i;
            }
        }
    }
    
    return answer;
}

module.exports = solution;