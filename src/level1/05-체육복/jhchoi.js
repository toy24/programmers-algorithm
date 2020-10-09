function solution(n, lost, reserve) {
    var students = Array(n).fill(1);

    for (var i =0; i < reserve.length; i++) {
        var index = lost.indexOf(reserve[i]);
        if (index < 0) {
            students[reserve[i] - 1] += 1;
        } else {
            lost.splice(index, 1);
        }
    }

    var answer = n - lost.length;
    for (var i = 0; i < lost.length; i++) {
        var index = lost[i] - 1;
        
        if (index < n && students[index + 1] === 2) {
            // 오른쪽부터 주자
            students[index + 1]--;
            answer++;
        } else if (index > 0 && students[index - 1] === 2) {
            // 왼쪽주자
            students[index - 1]--;
            answer++;
        }
    }
    
    return answer;
}
module.exports = solution;
  