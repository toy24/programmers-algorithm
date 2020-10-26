function solution(numbers, hand) {
    var answer = '';
    var leftPoition = 10;
    var rightPoition = 12;
    numbers.forEach(number => {
        var temp =number === 0 ? 11 : number;
        if (temp % 3 === 2 ) {
            var numberX = Math.floor((temp -1)/3); 
            var numberY = Math.floor((temp -1)%3); 
            var rightX = Math.floor((rightPoition -1)/3); 
            var rightY = Math.floor((rightPoition -1)%3); 
            var leftX = Math.floor((leftPoition -1)/3); 
            var leftY = Math.floor((leftPoition -1)%3); 
            var leftDistance = Math.abs(numberX - leftX) + Math.abs(numberY - leftY) ;
            var rightDistance = Math.abs(numberX - rightX) + Math.abs(numberY - rightY); 
            if (leftDistance === rightDistance) {
                answer += hand === 'right' ? 'R' : 'L';
            } else if (leftDistance < rightDistance) {
                answer +='L';
            } else {
                answer +='R';
            }
        } else if (temp % 3 === 1)  {
            answer += 'L';
        } else {
            answer += 'R';
        } 
        if (answer.substr(answer.length-1, 1) === 'R' ) {
            rightPoition = temp;
        } else {
            leftPoition = temp;
        } 
    });
    return answer;
}

module.exports = solution;