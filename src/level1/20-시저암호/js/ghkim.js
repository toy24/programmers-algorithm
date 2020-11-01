function solution(s, n) {
    n %= 26;

    if (n === 0) {
        return s;
    }

    var answer = '';
    s.split('').forEach(element => {
        var originNum = element.charCodeAt();
        var newNum = originNum + n;

        if (originNum === 32 ) {
            newNum = 32;
        } else if (originNum <= 90) {
            if (newNum > 90) {
                newNum -= 26;
            }
        } else {
            if (newNum > 122) {
                newNum -= 26;
            }
        }
        answer+=String.fromCharCode(newNum);
    });

    return answer;
}