function solution(dartResult) {
    var answer = 0;
    var bonusMapping = {
        'S': 1,
        'D': 2,
        'T': 3
    };

    var words =  dartResult.match(/[0-9]+[SDT]+[\*\#]?/g);
    var beforeNumber = 0;
    for (var i = 0; i < words.length; i++) {
        var [, number, bonus, option] = words[i].match(/([0-9]{1,2})+([SDT])+([\*\#]?)/);
        number = Math.pow(number, bonusMapping[bonus]);
        if (option === '*') {
            const temp = beforeNumber;
            beforeNumber = number * 2;
            number = temp + beforeNumber;
        } else if (option === '#') {
            number *= -1;
            beforeNumber = number;
        } else {
            beforeNumber = number;
        }
        answer += number;
    }
    
    return answer;
}

module.exports = solution;