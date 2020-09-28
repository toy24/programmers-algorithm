function solution(numbers) {
    var answer = new Set();
    for (var  firstIndex= 0; firstIndex < numbers.length; firstIndex++) {
        for (var secondIndex = firstIndex +1; secondIndex < numbers.length; secondIndex++) {
            answer.add(numbers[firstIndex] + numbers[secondIndex]);
        }
    }
    answer = [...answer];
    answer.sort((a,b) => a-b);
    return answer;
}

module.exports = solution;
