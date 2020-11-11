function solution(numbers, hand) {
    var answer = '';
    
    var leftArray = [1, 4, 7];
    var rightArray = [3, 6, 9];
    
    var currentLeft = 10;
    var currentRight = 12;
    
    for (var i = 0; i < numbers.length; i++) {
        if (numbers[i] === 0) {
            numbers[i] = 11;
        }
        if (leftArray.includes(numbers[i]) === true) {
            currentLeft = numbers[i];
            answer += 'L';
        } else if (rightArray.includes(numbers[i]) === true) {
            currentRight = numbers[i];
            answer += 'R';
        } else {
            var absLeft = Math.abs(currentLeft - numbers[i]);
            var absRight = Math.abs(currentRight - numbers[i]);
            var distanceLeft = parseInt(absLeft / 3) + absLeft % 3;
            var distanceRight = parseInt(absRight / 3) + absRight % 3;

            if (distanceLeft < distanceRight) {
                currentLeft = numbers[i];
                answer += 'L';
            } else if (distanceLeft > distanceRight){
                currentRight = numbers[i];
                answer += 'R';
            } else{
                if (hand === 'left') {
                    currentLeft = numbers[i];
                    answer += 'L';
                } else {
                    currentRight = numbers[i];
                    answer += 'R';
                }
            }
        }
    }
    
    return answer;
}


module.exports = solution;