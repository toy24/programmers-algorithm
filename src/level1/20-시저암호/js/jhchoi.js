function solution(s, n) {
    var answer = '';
    for (var i = 0; i < s.length; i++) {
        var code = s[i].charCodeAt(0);
        if (code === 32) {
            answer += ' ';
            continue;
        }
        var moveCode = code + n;
        
        if ((code <= 90 && moveCode > 90) || (code > 96 && moveCode > 122)) {
            moveCode -= 26;
        }
        answer += String.fromCharCode(moveCode);
    }
    return answer;
}

module.exports = solution;