function solution(n) {
    var answer = '';
    n = n.toString(3).split("").reverse();
    n.forEach((element,index) => {
        element = element * 1;
        if (element === -1) {
            element = 2;
            n[index+1] = n[index+1] -1;
        }

        if (element === 0) {
            if (n.length !== index +1) {
                n[index+1] = n[index+1] -1;
                answer = '4' + answer; 
            }
        }else {
            answer = element.toString() + answer;
        }
    });
    return answer;
}

module.exports = solution;