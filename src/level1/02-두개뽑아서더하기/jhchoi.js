function solution(numbers) {
    var answer = [];
    
    for (let i = 0; i < numbers.length - 1; i++) {
        for (let j = i + 1; j < numbers.length; j++) {
            answer.push(numbers[i] + numbers[j]);
        }
    }
    
    answer = Array.from(new Set(answer));
    answer.sort(function(a, b) {
        return a - b;
    });
    
    return answer;
}

module.exports = solution