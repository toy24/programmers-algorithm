function solution(dartResult) {
    var isTen = false;
    var answer = [];
    dartResult.split(/(?=10|[0-9])/).forEach( (result, index) => {
        if (result == '1') {
            isTen = true;
        } else  {
            var temp = 0;
            result.split('').forEach( (a, i)=> {
                if (i == 0) {
                    if (isTen) {
                        a = 10;
                        isTen = false; 
                    }
                    temp = temp + (a*1);    
                } else if (i == 1) {
                    temp = a === 'D' ? temp * temp : ( a === 'T' ? temp * temp * temp  : temp)
                } else {
                    if (a === '*') {
                        if (index > 0) {
                            answer[index-1] *= 2;
                        }
                        temp *= 2;
                    } else {
                        temp = temp * -1;
                    }
                }
            });
            answer.push(temp);
        }
    });
    return answer.reduce((a,b) => a+b);
}

module.exports = solution;