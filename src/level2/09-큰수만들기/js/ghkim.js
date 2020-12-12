function solution(number, k) {
    var answer = '';
    var answerLength = number.length - k;
    
    var startIndex = 0;
    for (var i = 0; i < answerLength; i++) {
        var currentLegth = answer.length;
        var maxValue = 0;
        var indexOfMax = 0;
        var loopCount = number.length-(answerLength - currentLegth);
        if (loopCount === 0) {
               return answer +=number;
        }
        
        for (var j = 0; j <= loopCount; j ++){
            if (maxValue < number[j]) {
                maxValue = number[j];
                indexOfMax = j;
                if (number[j] > 8) {
                    break;
                }
            }
        }; 
        number = number.slice(indexOfMax+1);
        answer += maxValue;

    }
    
    return answer;
}