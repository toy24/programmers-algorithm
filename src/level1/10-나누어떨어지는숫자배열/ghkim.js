function solution(arr, divisor) {
    var answer = [];
    if (divisor !== 1) {
        arr.forEach(element => {
            if  (Number.isInteger(element/divisor)) {
                answer.push(element);
            }
        });    
    } else {
        answer = arr;
    }

    if (answer.length === 0) {
        answer.push(-1);
    }
    answer.sort((a,b) => a-b);

    return answer;
}