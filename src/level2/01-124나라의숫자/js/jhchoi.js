function solution(n) {
    var answer = '';
    var array = ['4', '1', '2'];
    
    while (n > 0) {
        var nam = n % 3;
        n = parseInt(n / 3);
        answer = array[nam] + answer;
        if (nam === 0) {
            n = n - 1; 
        }
    }
    
    return answer;
}

module.exports = solution;