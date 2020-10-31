function solution(n) {
    var answer =0;
    var sqrt = Math.sqrt(n);
    for (var i = 1; i <= sqrt; i++) {
        if (n%i === 0 ){
            answer += i;
            if (sqrt !== i) {
                answer += n/i;
            }
        }
    }
    return answer;
}

module.exports = solution;